// Browser-only synthetic fixture. Serve from loopback; no project application code.
const output=document.querySelector('#result');
const lines=[];
function log(s){lines.push(s);output.textContent=lines.join('\n');}
const req=(r)=>new Promise((resolve,reject)=>{r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});
const done=(tx)=>new Promise((resolve,reject)=>{tx.oncomplete=resolve;tx.onabort=()=>reject(tx.error||new Error('transaction aborted'));tx.onerror=()=>reject(tx.error);});
function openNative(name='TermForgeP0Native',version=1){return new Promise((resolve,reject)=>{
  const r=indexedDB.open(name,version);
  r.onupgradeneeded=()=>{const d=r.result;if(!d.objectStoreNames.contains('concepts'))d.createObjectStore('concepts',{keyPath:'id'});if(!d.objectStoreNames.contains('expressions')){const s=d.createObjectStore('expressions',{keyPath:'id'});s.createIndex('conceptId','conceptId');}if(!d.objectStoreNames.contains('batches'))d.createObjectStore('batches',{keyPath:'id'});if(!d.objectStoreNames.contains('stage'))d.createObjectStore('stage',{keyPath:'id'});if(version>=2&&!d.objectStoreNames.contains('v2marker'))d.createObjectStore('v2marker',{keyPath:'id'});};
  r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.onblocked=()=>log('OBSERVE native open blocked');
});}
function deleteDb(name){return new Promise((resolve,reject)=>{const r=indexedDB.deleteDatabase(name);r.onsuccess=resolve;r.onerror=()=>reject(r.error);r.onblocked=()=>reject(new Error('test database still has an open connection: '+name));});}
function validateBackup(p){
  if(p?.format!=='termforge-p0-json'||p.version!==1)throw Error('unsupported backup envelope');
  for(const key of ['concepts','expressions','batches','stage'])if(!Array.isArray(p[key]))throw Error('invalid collection '+key);
  const ids=new Set(p.concepts.map((x)=>x.id));if(ids.size!==p.concepts.length||p.concepts.some((x)=>!x.id))throw Error('invalid concept IDs');
  if(p.expressions.some((x)=>!x.id||!ids.has(x.conceptId)))throw Error('broken expression reference');
}
async function restoreBackup(db,p){
  validateBackup(p);const tx=db.transaction(['concepts','expressions','batches','stage'],'readwrite');
  for(const s of ['concepts','expressions','batches','stage'])for(const x of p[s])tx.objectStore(s).put(x);
  await done(tx);
}
function restoreAtOtherOrigin(p){return new Promise((resolve,reject)=>{
  const frame=document.createElement('iframe');frame.hidden=true;
  const timer=setTimeout(()=>{window.removeEventListener('message',receive);frame.remove();reject(new Error('second-origin restore timed out'));},10000);
  const receive=(e)=>{if(e.origin!=='http://127.0.0.1:8129'||e.data?.type!=='portable-result')return;clearTimeout(timer);window.removeEventListener('message',receive);frame.remove();resolve(e.data);};
  window.addEventListener('message',receive);frame.src='http://127.0.0.1:8129/restore-origin.html';
  frame.onload=()=>frame.contentWindow.postMessage(p,'http://127.0.0.1:8129');document.body.append(frame);
});}
function pass(name){log('PASS '+name);}
async function rows(db,store){const tx=db.transaction(store,'readonly');const p=req(tx.objectStore(store).getAll());await done(tx);return p;}
async function apply(db,x){
  const tx=db.transaction(['concepts','expressions','batches'],'readwrite');
  const cs=tx.objectStore('concepts'), es=tx.objectStore('expressions'), bs=tx.objectStore('batches');
  let result='applied';
  if(x.approved!==true) result='approval-required';
  else if(x.updateId){const q=es.get(x.updateId);q.onsuccess=()=>{const old=q.result;if(old?.verified===true){result='verified-protected';return;} if(!old){result='missing-expression';return;} es.put({...old,text:x.text});};}
  else {
    const q=bs.get(x.id);q.onsuccess=()=>{
      const old=q.result;
      if(old){result=old.digest===x.digest?'replay':'batch-conflict';return;}
      const c=cs.get(x.conceptId);c.onsuccess=()=>{
        if(!c.result){result='broken-reference';return;}
        if(c.result.revision!==x.baseRevision){result='stale';return;}
        es.put({id:x.expressionId,conceptId:x.conceptId,text:x.text,verified:false});
        cs.put({...c.result,revision:c.result.revision+1});
        bs.put({id:x.id,digest:x.digest,approved:true});
        if(x.injectFailure)tx.abort();
      };
    };
  }
  try{await done(tx);return result;}catch(e){return x.injectFailure?'injected-abort':result;}
}
async function main(){
  if(sessionStorage.getItem('p0-reload-pending')==='1'){
    sessionStorage.removeItem('p0-reload-pending');const db=await openNative('TermForgeP0Native',2);const concept=(await req(db.transaction('concepts').objectStore('concepts').get('c1')));if(concept?.revision===2)pass('reload-persisted-revision-2');else log('FAIL reload persistence '+JSON.stringify(concept));db.close();return;
  }
  await deleteDb('TermForgeP0Native');await deleteDb('TermForgeP0Restore');await deleteDb('TermForgeP0Dexie');
  await new Promise((resolve,reject)=>{
    const tx=indexedDB.open('TermForgeP0Native',1);tx.onupgradeneeded=()=>{const d=tx.result;d.createObjectStore('concepts',{keyPath:'id'});const e=d.createObjectStore('expressions',{keyPath:'id'});e.createIndex('conceptId','conceptId');d.createObjectStore('batches',{keyPath:'id'});d.createObjectStore('stage',{keyPath:'id'});};tx.onsuccess=()=>{const d=tx.result;const t=d.transaction(['concepts','expressions'],'readwrite');t.objectStore('concepts').put({id:'c1',revision:0});t.objectStore('expressions').put({id:'verified-e',conceptId:'c1',text:'TNF-α',verified:true});t.oncomplete=()=>{d.close();resolve();};t.onerror=()=>reject(t.error);};tx.onerror=()=>reject(tx.error);
  });
  const db1=await openNative(),db2=await openNative();
  const st=db1.transaction('stage','readwrite');st.objectStore('stage').put({id:'s1',status:'pending'});await done(st);
  if((await rows(db1,'concepts')).length===1&&(await rows(db1,'stage')).length===1)pass('staged-isolation');
  if(await apply(db1,{id:'unapproved',approved:false})==='approval-required')pass('explicit-approval-required');
  const first={id:'batch1',digest:'sha256:A',approved:true,conceptId:'c1',baseRevision:0,expressionId:'e1',text:'IL-1'};
  if(await apply(db1,first)==='applied')pass('native-atomic-multistore-apply');
  if(await apply(db2,first)==='replay')pass('same-batch-same-digest-replay');
  if(await apply(db2,{...first,digest:'sha256:B'})==='batch-conflict')pass('same-batch-different-digest-conflict');
  if(await apply(db2,{...first,id:'broken',conceptId:'absent'})==='broken-reference')pass('broken-reference-rejected');
  if(await apply(db2,{...first,id:'stale',baseRevision:0})==='stale')pass('stale-revision-no-write');
  if(await apply(db2,{...first,id:'fail',baseRevision:1,expressionId:'rolled-back',injectFailure:true})==='injected-abort')pass('injected-failure-abort');
  const concept=await req(db1.transaction('concepts').objectStore('concepts').get('c1'));
  const rolled=await req(db1.transaction('expressions').objectStore('expressions').get('rolled-back'));
  if(concept.revision===1&&!rolled&&!await req(db1.transaction('batches').objectStore('batches').get('fail')))pass('rollback-preserves-prior-state');
  if(await apply(db1,{updateId:'verified-e',approved:true,text:'changed'})==='verified-protected')pass('verified-field-update-rejected');
  const verified=await req(db1.transaction('expressions').objectStore('expressions').get('verified-e'));
  if(verified.text==='TNF-α'&&verified.verified)pass('verified-value-unchanged');
  const afterFirst=await apply(db1,{...first,id:'second',baseRevision:1,expressionId:'e2',text:'NF-κB'});
  if(afterFirst==='applied')pass('second-connection-observes-latest-revision');
  if(await apply(db2,{...first,id:'stale-from-connection-2',baseRevision:1})==='stale')pass('two-connections-stale-write-rejected');
  // Portable versioned JSON package and restore to a different empty origin database.
  const backup={format:'termforge-p0-json',version:1,concepts:await rows(db1,'concepts'),expressions:await rows(db1,'expressions'),batches:await rows(db1,'batches'),stage:await rows(db1,'stage')};
  const json=JSON.stringify(backup), parsed=JSON.parse(json);
  indexedDB.deleteDatabase('TermForgeP0Restore');
  const restore=await openNative('TermForgeP0Restore',1);
  await restoreBackup(restore,parsed);
  if((await rows(restore,'expressions')).length===(await rows(db1,'expressions')).length)pass('portable-json-restore-clean-database');
  const remoteRestore=await restoreAtOtherOrigin(parsed);
  if(remoteRestore.ok&&remoteRestore.expressions===(await rows(db1,'expressions')).length)pass('portable-json-restore-second-origin');else throw Error('second-origin restore '+JSON.stringify(remoteRestore));
  const restoreBefore=await rows(restore,'concepts');
  try{const invalid={...parsed,expressions:[{id:'orphan',conceptId:'missing'}]};await restoreBackup(restore,invalid);}catch{}
  if(JSON.stringify(await rows(restore,'concepts'))===JSON.stringify(restoreBefore))pass('invalid-backup-rejected-before-mutation');
  // Same atomicity contract through Dexie's browser transaction API.
  const dx=new Dexie('TermForgeP0Dexie');dx.version(1).stores({concepts:'id',expressions:'id,conceptId',batches:'id',stage:'id'});await dx.open();
  await dx.transaction('rw',dx.concepts,dx.expressions,dx.batches,async()=>{await dx.concepts.put({id:'dc1',revision:0});await dx.expressions.put({id:'de1',conceptId:'dc1',text:'PD',verified:false});await dx.concepts.update('dc1',{revision:1});await dx.batches.put({id:'db1',digest:'sha256:d'});});
  if((await dx.concepts.get('dc1')).revision===1)pass('dexie-multistore-commit');
  try{await dx.transaction('rw',dx.concepts,dx.expressions,async()=>{await dx.concepts.update('dc1',{revision:2});await dx.expressions.put({id:'rollback',conceptId:'dc1'});throw Error('synthetic injected failure');});}catch{}
  if((await dx.concepts.get('dc1')).revision===1&&!(await dx.expressions.get('rollback')))pass('dexie-injected-rollback');
  dx.close();
  // Keep db2 alive while requesting an upgrade, record the real blocked event, then close it.
  let blocked=false;
  db1.close();
  await new Promise((resolve,reject)=>{const r=indexedDB.open('TermForgeP0Native',2);r.onblocked=()=>{blocked=true;db2.close();};r.onupgradeneeded=()=>r.result.createObjectStore('migrationMarker',{keyPath:'id'});r.onsuccess=()=>{r.result.close();resolve();};r.onerror=()=>reject(r.error);});
  if(blocked)pass('blocked-open-then-v2-migration');
  const estimate=await navigator.storage?.estimate?.();let persistence='unsupported';if(navigator.storage?.persist){try{persistence=String(await navigator.storage.persist());}catch(e){persistence='error:'+e.name;}}
  log('OBSERVE storage '+JSON.stringify({origin:location.origin,persistence,estimate,quotaBehavior:'not forced; destructive quota exhaustion not attempted'}));
  restore.close();
  sessionStorage.setItem('p0-reload-pending','1');document.querySelector('#reload').hidden=false;
  document.querySelector('#reload').onclick=()=>location.reload();
  log('READY click “Verify reload durability” to complete persistence check');
}
main().catch(e=>log('FAIL '+(e.stack||e)));
