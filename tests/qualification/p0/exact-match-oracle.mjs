// Independent exact-match oracle. No upstream code or package is used.
// JS offsets are half-open UTF-16. Case-sensitive literal forms only.
const word = /[\p{L}\p{M}\p{N}_]/u;
const prev = (s,i) => Array.from(s.slice(0,i)).at(-1) ?? '';
const next = (s,i) => Array.from(s.slice(i))[0] ?? '';
function scan(text, rows) {
  const hits=[];
  for (const [id,concept,form] of rows) {
    if (!form) throw Error('empty pattern');
    for(let at=0;(at=text.indexOf(form,at))>=0;at++) {
      const end=at+form.length;
      if(word.test(prev(text,at))||word.test(next(text,end))) continue;
      hits.push({id,concept,start:at,end,text:text.slice(at,end)});
    }
  }
  return hits.sort((a,b)=>a.start-b.start||b.end-a.end||a.id.localeCompare(b.id));
}
const rows=[['a','tnf','TNF-α'],['b','tnf','TNF-alpha'],['c','tnf','TNFα'],['d','il1','IL-1'],['e','il11','IL-11'],['f','pd1','PD'],['g','pd2','PD'],['h','pdl','periodontal ligament'],['i','pdlsc','periodontal ligament stem cell'],['j','cd4','CD4+'],['k','p53','p53'],['l','turkish','İ'],['m','turkish2','ı'],['n','greek','NF-κB'],['o','accent','e\u0301'],['p','atp','Na+/K+-ATPase'],['q','eponym','Gram staining'],['r','loh','loss of heterozygosity']];
const cases=[
 ['aliases','TNF-α TNF-alpha TNFα',['a','b','c']],
 ['digits','IL-11 IL-1',['e','d']],
 ['ambiguity','PD',['f','g']],
 ['nested','periodontal ligament stem cell',['i','h']],
 ['symbols','CD4+ p53 NF-κB Na+/K+-ATPase',['j','k','n','p']],
 ['case','P53 p53',['k']],
 ['turkish-boundary','İ ışık ı İŞ',['l','m']],
 ['greek-boundary','αTNF-α TNF-αβ TNF-α',['a']],
 ['combining','e\u0301 é',['o']],
 ['surrogate','🧪 TNF-α',['a']],
 ['internal-words','loss of heterozygosity; Gram staining',['r','q']],
 ['empty-library','a novel term',[]],
];
let pass=0;
for(const [name,text,expected] of cases){const h=scan(text,name==='empty-library'?[]:rows);if(JSON.stringify(h.map(x=>x.id))!==JSON.stringify(expected)||h.some(x=>text.slice(x.start,x.end)!==x.text))throw Error(name+JSON.stringify(h));if(name==='surrogate'&&h[0].start!==3)throw Error('utf16');console.log('PASS '+name);pass++;}
console.log(`${pass}/${cases.length} exact-match oracle cases passed`);
