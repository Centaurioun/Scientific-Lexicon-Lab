// Synthetic local-only Wink qualification; packages live in /tmp, not this repository.
import { createRequire } from 'node:module';
const require=createRequire(import.meta.url);
const modules=process.env.TERMFORGE_QUAL_NODE_MODULES ?? '/tmp/termforge-p0-npm/node_modules';
const memoryBefore=process.memoryUsage();
const winkNLP=require(`${modules}/wink-nlp`);
const model=require(`${modules}/wink-eng-lite-web-model`);
const its=require(`${modules}/wink-nlp/src/its.js`);
const nlp=winkNLP(model);
const text='🧪 TNF-α binds NF-κB in CD4+ cells. Loss of heterozygosity and Gram staining may inform p53 studies.';
const doc=nlp.readDoc(text);
const values=doc.tokens().out(its.value), spaces=doc.tokens().out(its.precedingSpaces);
const toks=[]; let cursor=0;
for(let i=0;i<values.length;i++){
  cursor+=spaces[i].length;
  const value=values[i], start=cursor, end=start+value.length;
  const source=text.slice(start,end);
  if(source!==value) throw Error(`offset reconstruction failed token ${i}: ${JSON.stringify({source,value,start,end})}`);
  toks.push({value,pos:doc.tokens().itemAt(i).out(its.pos),start,end}); cursor=end;
}
const gold=['TNF-α','NF-κB','CD4+','Loss of heterozygosity','Gram staining','p53'];
const goldSpans=gold.map((surface)=>{
  const start=text.indexOf(surface); if(start<0) throw Error(`missing synthetic label ${surface}`);
  return `${start}:${start+surface.length}`;
});
const lexical=new Set(['NOUN','PROPN','ADJ']);
const extendedLexical=new Set(['NOUN','PROPN','ADJ','X']);
const connector=(t)=>t.pos==='ADP'&&['of','and'].includes(t.value.toLowerCase());
const op=(t)=>['PUNCT','SYM'].includes(t.pos)&&['-','+','/','α','β','κ'].includes(t.value);
function candidates(allowed, scientific){
  const found=new Set();
  for(let a=0;a<toks.length;a++) for(let b=a;b<toks.length&&b<a+9;b++){
    const slice=toks.slice(a,b+1);
    if(!allowed.has(slice[0].pos)||(!allowed.has(slice.at(-1).pos)&&!(scientific&&op(slice.at(-1))))) continue;
    let ok=true;
    for(let j=0;j<slice.length;j++){
      const t=slice[j]; if(allowed.has(t.pos)) continue;
      if(connector(t)&&j>0&&j<slice.length-1) continue;
      if(scientific&&op(t)&&j>0&&slice[j-1].end===t.start&&(j===slice.length-1||t.end===slice[j+1].start)) continue;
      ok=false; break;
    }
    if(!ok) continue;
    if(slice.length===1||slice.some((t)=>connector(t)||op(t))) found.add(`${slice[0].start}:${slice.at(-1).end}`);
    else if(slice.length>=2) found.add(`${slice[0].start}:${slice.at(-1).end}`);
  }
  return found;
}
function score(pred){let tp=0; for(const s of pred) if(goldSpans.includes(s))tp++; return {tp,predicted:pred.size,gold:goldSpans.length,precision:+(tp/pred.size||0).toFixed(3),recall:+(tp/goldSpans.length).toFixed(3)};}
const baseline=candidates(lexical,false), winkCandidates=candidates(extendedLexical,true);
const expectedTokens=['TNF','-','α','binds','NF','-','κ','B','in','CD4','+','cells'];
if(JSON.stringify(values.slice(1,13))!==JSON.stringify(expectedTokens)) throw Error(`unexpected symbol tokenization ${JSON.stringify(values)}`);
console.log('PASS imports-and-offline-model-load');
console.log('TOKENS '+JSON.stringify(toks));
console.log('SENTENCES '+JSON.stringify(doc.sentences().out()));
console.log('POS '+JSON.stringify(toks.map((t)=>[t.value,t.pos])));
console.log('OFFSETS PASS all '+toks.length+' tokens reconstructed exactly in UTF-16');
console.log('ANNOTATED_FIXTURE '+JSON.stringify({gold,candidateGrammar:score(baseline),winkExtendedGrammar:score(winkCandidates),missedGold:gold.filter((g)=>!winkCandidates.has(`${text.indexOf(g)}:${text.indexOf(g)+g.length}`)),candidateTexts:[...winkCandidates].map((s)=>text.slice(...s.split(':').map(Number))),knownDictionarySize:0,unknownDiscoveryCandidates:[...winkCandidates].map((s)=>text.slice(...s.split(':').map(Number))).filter((x)=>!gold.includes(x)).slice(0,20)}));
console.log('MODEL_BYTES '+JSON.stringify({packageDirectoryBytes:require('node:fs').statSync(`${modules}/wink-eng-lite-web-model/dist/model.js`).size,heapBefore:memoryBefore.heapUsed,heapAfter:process.memoryUsage().heapUsed,heapDelta:process.memoryUsage().heapUsed-memoryBefore.heapUsed,rssBefore:memoryBefore.rss,rssAfter:process.memoryUsage().rss}));
