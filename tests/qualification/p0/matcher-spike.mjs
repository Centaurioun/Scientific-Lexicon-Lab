// Synthetic matcher qualification spike; candidate packages are external to the repo.
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const modules=process.env.TERMFORGE_QUAL_NODE_MODULES ?? '/tmp/termforge-p0-npm/node_modules';
const AhoCorasick = require(`${modules}/ahocorasick`);
const Trie = (() => {
  try { return require(`${modules}/@jimtkelly/aho-corasick`); }
  catch (e) { return null; }
})();

// Symbols adjacent to another '+' remain part of the scientific notation token;
// hyphen stays a separator for compound spellings, pending domain policy review.
const word = /[\p{L}\p{M}\p{N}_+]/u;
function cpBefore(s, i) {
  if (i <= 0) return '';
  const c = s.charCodeAt(i - 1);
  return c >= 0xdc00 && c <= 0xdfff && i > 1 ? s.slice(i - 2, i) : s[i - 1];
}
function cpAt(s, i) { return i >= s.length ? '' : String.fromCodePoint(s.codePointAt(i)); }
function permitted(text, start, end) {
  return !word.test(cpBefore(text, start)) && !word.test(cpAt(text, end));
}
function oracle(text, forms) {
  const out=[];
  for (const form of forms) {
    if (!form) throw new Error('empty key');
    for (let at=0; (at=text.indexOf(form, at)) >= 0; at++) {
      const end=at+form.length;
      if (permitted(text,at,end)) out.push([form,at,end]);
    }
  }
  return out.sort((a,b)=>a[1]-b[1]||b[2]-a[2]||a[0].localeCompare(b[0]));
}
function aho(text, forms) {
  if (forms.some((x)=>!x)) throw new Error('empty key');
  const raw=new AhoCorasick([...new Set(forms)]).search(text), out=[];
  for (const [endInclusive, keys] of raw) for (const key of keys) {
    const end=endInclusive+1, start=end-key.length;
    if (permitted(text,start,end)) out.push([key,start,end]);
  }
  return out.sort((a,b)=>a[1]-b[1]||b[2]-a[2]||a[0].localeCompare(b[0]));
}
const c=(name,text,forms,expected)=>({name,text,forms,expected});
const cases=[
 c('overlap-IL','IL-11 IL-1',['IL-1','IL-11'],['IL-11','IL-1']),
 c('plus','CD4++ and CD4+',['CD4+','CD4++'],['CD4++','CD4+']),
 c('gene-family','HLA-B27 HLA-B',['HLA-B','HLA-B27'],['HLA-B27','HLA-B']),
 c('hyphen-boundary','x-TNF-α TNF-αx TNF-α',['TNF-α'],['TNF-α','TNF-α']),
 c('underscore-boundary','_PD PD_ PD',['PD'],['PD']),
 c('punctuation','(PD), PD; PD.',['PD'],['PD','PD','PD']),
 c('ligature-literal','ﬃ ffi',['ffi'],['ffi']),
 c('canonical-literal','e\u0301 é',['e\u0301'],['e\u0301']),
 c('turkish-I','I İ ı i',['I','İ','ı'],['I','İ','ı']),
 c('greek','αTNF-α TNF-αβ TNF-α',['TNF-α'],['TNF-α']),
 c('emoji-offset','🧪 IL-1',['IL-1'],['IL-1']),
 c('nested','periodontal ligament stem cell',['periodontal ligament','periodontal ligament stem cell'],['periodontal ligament stem cell','periodontal ligament']),
 c('repeat-homograph','PD and PD',['PD'],['PD','PD']),
];
let fixturePass=0;
for(const t of cases){
  const expected=oracle(t.text,t.forms);
  const expForms=expected.map(x=>x[0]);
  if(JSON.stringify(expForms)!==JSON.stringify(t.expected)) throw Error(`oracle fixture mismatch ${t.name}: ${JSON.stringify(expForms)}`);
  const got=aho(t.text,t.forms);
  if(JSON.stringify(got)!==JSON.stringify(expected)) throw Error(`Aho mismatch ${t.name}: ${JSON.stringify(got)} != ${JSON.stringify(expected)}`);
  if(got.some(([form,start,end])=>t.text.slice(start,end)!==form)) throw Error(`bad UTF-16 span ${t.name}`);
  fixturePass++; console.log(`PASS ${t.name}`);
}
let rejected=false; try { aho('x',['']); } catch { rejected=true; }
if(!rejected) throw Error('empty pattern not rejected');
console.log(`PASS empty-key-rejected; ${fixturePass}/${cases.length} package parity fixtures passed`);
const ambiguous=aho('PD',['PD']).map((hit)=>({...hit,candidates:['concept-a','concept-b']}));
if(ambiguous.length!==1||ambiguous[0].candidates.length!==2) throw Error('homograph candidate association lost');
console.log('PASS same-span-two-concepts');
console.log(`R21 published entry: ${Trie ? 'loadable' : 'FAIL (declared index.js missing from npm tarball)'}`);

// Bench dictionary construction and scanning separately. Synthetic text consists only
// of deterministic IDs, never real terminology. The scanner's filtering contract is
// shared; build is excluded from each scan timing.
const median=(xs)=>xs.slice().sort((a,b)=>a-b)[Math.floor(xs.length/2)];
const bench=[];
for(const size of [10,1000,10000,100000]){
  const forms=Array.from({length:size},(_,i)=>`T${i.toString().padStart(6,'0')}X`);
  const text=Array.from({length:Math.min(size,1000)},(_,i)=>` ${forms[(i*97)%size]} `).join('');
  const b0=process.memoryUsage().heapUsed, t0=performance.now();
  const ac=new AhoCorasick(forms); const buildMs=performance.now()-t0;
  const buildHeapDelta=process.memoryUsage().heapUsed-b0;
  const expected=oracle(text,forms);
  const actual=aho(text,forms);
  if(JSON.stringify(actual)!==JSON.stringify(expected)) throw Error(`benchmark parity ${size}`);
  const oracleTimes=[], ahoTimes=[];
  oracle(text,forms); aho(text,forms); // warmup
  for(let i=0;i<5;i++){
    let s=performance.now(); oracle(text,forms); oracleTimes.push(performance.now()-s);
    s=performance.now();
    const raw=ac.search(text), out=[];
    for(const [last,keys] of raw) for(const key of keys){const end=last+1,start=end-key.length;if(permitted(text,start,end))out.push([key,start,end]);}
    ahoTimes.push(performance.now()-s);
  }
  bench.push({size,textCodeUnits:text.length,expectedHits:expected.length,buildMs:+buildMs.toFixed(3),buildHeapDeltaBytes:buildHeapDelta,oracleMedianMs:+median(oracleTimes).toFixed(3),ahoScanMedianMs:+median(ahoTimes).toFixed(3)});
  console.log(`BENCH ${JSON.stringify(bench.at(-1))}`);
}
console.log('BENCH_ENV '+JSON.stringify({node:process.version,platform:process.platform,arch:process.arch,cpus:require('node:os').cpus().length}));
