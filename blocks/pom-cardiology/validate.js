// Check block data files. Usage: node validate.js [week ...]   (no args = all weeks)
const fs=require('fs'),vm=require('vm'),path=require('path');
const D=path.join(__dirname,'src');const weeks=process.argv.slice(2).length?process.argv.slice(2):(process.env.WEEKS||'1,2,3,4,5').split(',');
const BK={weeks:[],cal:{},story:{},gloss:[],sheets:{},charts:[],figs:{}};const ctx=vm.createContext({BK});
let err=0;const bad=m=>{err++;console.log('ERROR:',m);};
for(const w of weeks)for(const x of ['','x'])for(const f of [`w${w}${x}.js`,`exam_w${w}${x}.js`,`story_w${w}${x}.js`,`gloss_w${w}${x}.js`,`sheet_w${w}${x}.js`]){
 const p=path.join(D,f);if(!fs.existsSync(p)){if(!x)bad('missing '+f);continue;}
 const s=fs.readFileSync(p,'utf8');if(s.includes('</script'))bad(f+' contains </script');
 try{vm.runInContext(s,ctx,{filename:f});}catch(e){bad(f+': '+e.message);}
}
const ids=new Set();let nl=0,ns=0,nc=0;
for(const wk of BK.weeks){
 if(!weeks.includes(String(wk.n)))bad('week n='+wk.n+' unexpected');
 for(const k of ['n','title','blurb','groups'])if(wk[k]==null)bad(`week ${wk.n} missing ${k}`);
 for(const g of wk.groups){if(!g.name)bad('group without name');for(const l of g.lectures){nl++;
  const L=l.id||'?';if(ids.has(L))bad('duplicate id '+L);ids.add(L);
  for(const k of ['id','title','who','y','mins','big','los','secs','rr','cards'])if(l[k]==null)bad(`${L} missing ${k}`);
  if(![1,2,3].includes(l.y))bad(L+' y must be 1-3');
  (l.secs||[]).forEach((s,i)=>{ns++;if(!s.t||!s.h||!['H','M','L'].includes(s.y))bad(`${L} sec ${i} needs t,h,y(H/M/L)`);
   (s.lo||[]).forEach(x=>{if(!(x>=1&&x<=l.los.length))bad(`${L} "${s.t}" lo ${x} out of range`);});
   const o=(s.h.match(/<(table|tr|td|th|ul|ol|li|p|div|details)\b/g)||[]).length,c=(s.h.match(/<\/(table|tr|td|th|ul|ol|li|p|div|details)>/g)||[]).length;if(o!==c)bad(`${L} "${s.t}" unbalanced tags (${o} open, ${c} close)`);});
  (l.cards||[]).forEach((c,i)=>{nc++;if(!Array.isArray(c)||c.length!==2)bad(`${L} card ${i} must be [q,a]`);});
  if(!BK.cal[L]||!BK.cal[L].exam)bad(L+' has no exam card');else{const e=BK.cal[L].exam;for(const k of ['ask','know','recog','skip'])if(e[k]==null)bad(`${L} exam missing ${k}`);}
  if(!BK.story[L])bad(L+' has no story');
 }}
}
Object.keys(BK.cal).forEach(k=>{if(!ids.has(k))bad('exam card for unknown id '+k);});
Object.keys(BK.story).forEach(k=>{if(!ids.has(k))bad('story for unknown id '+k);});
for(const w of weeks){const s=BK.sheets[w];if(!s){bad('no sheet for week '+w);continue;}
 if(!s.center||!s.sub||!Array.isArray(s.branches))bad('sheet '+w+' needs center, sub, branches');
 (s.branches||[]).forEach((b,i)=>{if(!b.t||!b.q||!Array.isArray(b.n))bad(`sheet ${w} branch ${i} needs t,q,n`);(b.n||[]).forEach(x=>{if(!Array.isArray(x)||x.length!==2)bad(`sheet ${w} branch ${i} node must be [label,text]`);});
  if(b.img&&!fs.existsSync(path.join(__dirname,b.img)))bad(`sheet ${w} branch ${i} image ${b.img} not found (run figs_extract.py first)`);});
 if((s.branches||[]).length!==6)console.log(`note: sheet ${w} has ${(s.branches||[]).length} branches (6 expected)`);}
BK.gloss.forEach((g,i)=>{if(!Array.isArray(g)||g.length<2||typeof g[0]!=='string'||typeof g[1]!=='string')bad('gloss entry '+i+' malformed');});
// figure picks
for(const w0 of weeks)for(const x of ['','x']){const w=w0+x;const p=path.join(__dirname,`figs_w${w}.json`);if(!fs.existsSync(p)){if(!x)bad('missing figs_w'+w+'.json');continue;}
 let F;try{F=JSON.parse(fs.readFileSync(p,'utf8'));}catch(e){bad('figs_w'+w+'.json: '+e.message);continue;}
 F.forEach(([lid,sec,fn,cap],i)=>{const l=BK.weeks.flatMap(x=>x.groups.flatMap(g=>g.lectures)).find(x=>x.id===lid);
  if(!l)bad(`fig ${i}: unknown lecture ${lid}`);else if(!l.secs.some(s=>s.t===sec))bad(`fig ${i}: ${lid} has no section titled "${sec}"`);
  if(!fs.existsSync(path.join(__dirname,'ref/slides/img',fn)))bad(`fig ${i}: no crop file ${fn}`);if(!cap)bad(`fig ${i}: no caption`);});}
if(process.argv.length<=2){const fp=path.join(D,'flow.js');try{vm.runInContext(fs.readFileSync(fp,'utf8'),ctx,{filename:'flow.js'});}catch(e){bad('flow.js: '+e.message);}
 const KINDS=new Set(['tell','bug','test','do','watch','trap']);const tb=h=>{const o=(h.match(/<span/g)||[]).length,c=(h.match(/<\/span>/g)||[]).length;return o===c;};
 for(const c of BK.charts){for(const k of ['id','title','q','sum','br'])if(c[k]==null)bad(`chart ${c.id} missing ${k}`);
  for(const s of c.sum||[])if(!tb(s))bad(`chart ${c.id} sum tag balance`);
  for(const b of c.br||[]){for(const l of b.l||[])if(!ids.has(l))bad(`chart ${c.id}/${b.n} unknown lecture ${l}`);
   for(const [k,h] of b.r||[]){if(!KINDS.has(k))bad(`chart ${c.id}/${b.n} bad kind ${k}`);if(!tb(h))bad(`chart ${c.id}/${b.n} tag balance: ${h.slice(0,60)}`);}}}
 console.log(BK.charts.length+' flowcharts');}
console.log(`${nl} lectures, ${ns} sections, ${nc} flashcards, ${BK.gloss.length} glossary terms. ${err?err+' error(s)':'OK'}`);process.exit(err?1:0);
