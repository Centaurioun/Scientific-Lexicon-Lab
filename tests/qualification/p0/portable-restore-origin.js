const TRUSTED_PARENT='http://127.0.0.1:8128';
function validate(p){
  if(p?.format!=='termforge-p0-json'||p.version!==1)throw Error('unsupported envelope');
  for(const s of ['concepts','expressions','batches','stage'])if(!Array.isArray(p[s]))throw Error('missing '+s);
  const ids=new Set(p.concepts.map((x)=>x.id));if(p.expressions.some((x)=>!ids.has(x.conceptId)))throw Error('broken reference');
}
window.addEventListener('message',async(e)=>{
  if(e.origin!==TRUSTED_PARENT)return;
  const p=e.data;
  try{
    validate(p);
    const r=indexedDB.open('TermForgeP0PortableImport',1);
    r.onupgradeneeded=()=>{const d=r.result;d.createObjectStore('concepts',{keyPath:'id'});d.createObjectStore('expressions',{keyPath:'id'});d.createObjectStore('batches',{keyPath:'id'});d.createObjectStore('stage',{keyPath:'id'});};
    r.onerror=()=>parent.postMessage({type:'portable-result',ok:false,error:r.error?.name},TRUSTED_PARENT);
    r.onsuccess=()=>{const d=r.result,t=d.transaction(['concepts','expressions','batches','stage'],'readwrite');for(const s of ['concepts','expressions','batches','stage'])for(const x of p[s])t.objectStore(s).put(x);t.oncomplete=()=>{const q=d.transaction(['concepts','expressions'],'readonly');const a=q.objectStore('concepts').count(),b=q.objectStore('expressions').count();q.oncomplete=()=>{d.close();parent.postMessage({type:'portable-result',ok:true,concepts:a.result,expressions:b.result},TRUSTED_PARENT);};};t.onabort=()=>{d.close();parent.postMessage({type:'portable-result',ok:false,error:'transaction-abort'},TRUSTED_PARENT);};};
  }catch(err){parent.postMessage({type:'portable-result',ok:false,error:String(err)},TRUSTED_PARENT);}
});
