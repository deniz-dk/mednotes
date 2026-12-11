/* ================= WEEK 7 VISUALS: the older adult ================= */
Object.assign(VTXT,{
w7moca:['Score a MoCA','Set each item as the patient did it. Serial 7s takes the number of correct subtractions and fluency the number of F words; the scorer converts them to points. Then set the education.','The MoCA is out of 30 and 26 or more is normal. Add 1 point for 12 or fewer years of education (total still capped at 30). Memory trials earn nothing; only uncued delayed recall scores.'],
w7spectrum:['Normal aging, MCI, dementia or delirium?','Answer the questions for your patient. The verdict on the right changes as you go.','Subjective change alone is normal aging; add an objective change and it is MCI; add a loss of daily function and it is dementia. An acute, fluctuating change in attention is delirium, which you must rule out first.'],
w7risk:['How much dementia could be prevented?','Tap a risk factor to remove it from the population. The bar adds up the share of dementia cases that would go, using the Lancet Commission 2024 figures.','Fourteen modifiable risk factors together account for up to 45% of dementia. The biggest single ones are midlife hearing loss and high LDL (7% each), then less education and late-life social isolation (5% each).'],
w7gds:['Geriatric Depression Scale (GDS-15)','Answer each question yes or no as a patient might. Answers that point to depression light up and are counted.','Each answer in the depressive direction scores 1. The slide gives a cut-off of 6 (sensitivity 94%, specificity 85% in community-dwelling adults). Note that five items score on a No, so read the direction of every question.'],
w7localize:['Where is the weakness coming from?','First pick the signs (UMN or LMN), then the pattern of weakness. The level along the motor chain lights up.','UMN signs (spasticity, brisk reflexes, Babinski) mean the brain or spinal cord; LMN signs (atrophy, low reflexes, fasciculations) mean the anterior horn cell outward. The distribution of weakness then narrows the level.']
});
SIDE.add('w7spectrum');SIDE.add('w7localize');

/* ---- MoCA scorer ---- */
V.w7moca=el=>{
 const b=frame(el,{t:'Score a MoCA'});
 const R=[
  {s:'Visuospatial / executive',n:'Trail (1-A-2-B…, no crossing)',max:1},
  {s:'',n:'Cube copy',max:1},
  {s:'',n:'Clock: contour, numbers, hands',max:3},
  {s:'Naming',n:'Lion, rhinoceros, camel',max:3},
  {s:'Attention',n:'Digits forward + backward',max:2},
  {s:'',n:'Letter tapping (points if ≤1 error)',max:1},
  {s:'',n:'Serial 7s: correct subtractions',max:5,raw:1,f:v=>v>=4?3:v>=2?2:v},
  {s:'Language',n:'Sentence repetition (exact)',max:2},
  {s:'',n:'Fluency: F words in 60 s',max:20,raw:1,f:v=>v>=11?1:0},
  {s:'Abstraction',n:'Train–bicycle, watch–ruler',max:2},
  {s:'Delayed recall',n:'Words recalled with no cue',max:5},
  {s:'Orientation',n:'Date, month, year, day, place, city',max:6}];
 const val=R.map(r=>r.raw?(r.max===5?5:12):r.max);let edu=1;
 b.innerHTML=pills(['More than 12 years of education','12 years or fewer'],0)+`<div class="mrows" style="display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:3px 8px;align-items:center;margin-top:8px"></div>
 <svg viewBox="0 0 480 64" class="vz" style="margin-top:8px"></svg><div class="vinfo"></div>`;
 const rows=b.querySelector('.mrows'),sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 rows.innerHTML=R.map((r,i)=>`<div class="small">${r.s?`<b>${r.s}</b><br>`:''}${r.n}</div><div><button class="pill" data-d="-1" data-i="${i}" aria-label="less">−</button> <b class="mv${i}" style="display:inline-block;min-width:1.6em;text-align:center"></b> <button class="pill" data-d="1" data-i="${i}" aria-label="more">+</button></div><div class="small mp${i}" style="min-width:3.2em;text-align:right"></div>`).join('');
 const pts=i=>R[i].raw?R[i].f(val[i]):val[i];
 const draw=()=>{
  R.forEach((r,i)=>{b.querySelector('.mv'+i).textContent=val[i];b.querySelector('.mp'+i).textContent=r.raw?pts(i)+' pt'+(pts(i)===1?'':'s'):'/'+r.max;});
  const raw=R.reduce((a,_,i)=>a+pts(i),0),bonus=edu===2&&raw<30?1:0,tot=raw+bonus,ok=tot>=26;
  const x=v=>20+v*14.6;
  sv.innerHTML=`<rect x="20" y="22" width="438" height="16" rx="4" fill="var(--soft)"/><rect x="20" y="22" width="${x(tot)-20}" height="16" rx="4" fill="${ok?'var(--ok)':'var(--bad)'}" class="tr"/>`+
   `<line x1="${x(26)}" y1="16" x2="${x(26)}" y2="44" stroke="var(--ink)" stroke-dasharray="3 2"/>`+T(x(26),12,'26 = normal',{a:'middle',s:11,c:'var(--mute)'})+
   [0,10,20,30].map(v=>T(x(v),58,v,{a:'middle',s:10,c:'var(--mute)'})).join('');
  info.innerHTML=`<div class="rx">Total <b>${tot}/30</b>${bonus?' (includes +1 for education)':''}: ${ok?'normal range (26 or more).':'below 26, suggests cognitive impairment.'}</div><p class="small">A screen, not a diagnosis. Next questions: is daily function affected (MCI vs dementia), and could this be delirium or depression?</p>`;
 };
 rows.addEventListener('click',e=>{const t=e.target.closest('[data-d]');if(!t)return;const i=+t.dataset.i;val[i]=Math.max(0,Math.min(R[i].max,val[i]+ +t.dataset.d));draw();});
 b.querySelector('.pills').addEventListener('click',e=>{const t=e.target.closest('.pill');if(!t)return;edu=+t.dataset.i+1;setPills(b.querySelector('.pills'),+t.dataset.i);draw();});
 draw();
};

/* ---- cognitive spectrum ---- */
V.w7spectrum=el=>{
 const b=frame(el,{t:'Normal aging, MCI, dementia or delirium?'});
 const Q=[['acute','Did it start over hours to days, fluctuate, and impair attention?'],['subj','Does the patient or family report a change in cognition?'],['obj','Does a test (MoCA, MMSE) show an objective change?'],['fn','Is daily function (BADLs or IADLs) affected by the cognitive change?']];
 const a={acute:0,subj:1,obj:0,fn:0};
 b.innerHTML=`<div class="qs"></div><svg viewBox="0 0 480 120" class="vz" style="margin-top:6px"></svg><div class="vinfo"></div>`;
 const qs=b.querySelector('.qs'),sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const D=[
  {k:'Normal aging',c:'var(--ok)',t:'Subjective concern only. Expected: slight slowing of processing speed, attention and learning new information.'},
  {k:'MCI',c:'var(--saf)',t:'Subjective and objective change, function preserved. About 10% a year progress to dementia; more than half stay stable or return to normal. Control vascular risk, exercise, Mediterranean diet; no drugs.'},
  {k:'Dementia',c:'var(--bad)',t:'Subjective, objective and functional change (DSM-5 major neurocognitive disorder). Rule out mimickers: send CBC, TSH, electrolytes, calcium, glucose, B12; image if BRAIN criteria apply.'},
  {k:'Delirium',c:'var(--vio)',t:'Acute, fluctuating disturbance of attention: think delirium first. Screen with the 4-AT, find and treat the triggers. Don\'t label dementia during delirium.'}];
 const draw=()=>{
  qs.innerHTML=Q.map(([k,q])=>`<div style="display:flex;gap:8px;align-items:center;justify-content:space-between;margin:3px 0"><span class="small">${q}</span><span style="white-space:nowrap"><button class="pill ${a[k]?'on':''}" data-k="${k}" data-v="1">Yes</button><button class="pill ${a[k]?'':'on'}" data-k="${k}" data-v="0">No</button></span></div>`).join('');
  const v=a.acute?3:a.subj&&a.obj&&a.fn?2:a.subj&&a.obj?1:0;
  const odd=!a.acute&&((a.obj&&!a.subj)||(a.fn&&!a.obj));
  sv.innerHTML=D.map((d,i)=>{const x=8+i*118,on=i===v;return `<g class="tr" opacity="${on?1:.35}"><rect x="${x}" y="20" width="110" height="60" rx="8" fill="${on?d.c:'var(--soft)'}" stroke="${d.c}" stroke-width="2"/>${T(x+55,55,d.k,{a:'middle',s:14,w:700,c:on?'var(--panel)':'var(--ink)'})}</g>`;}).join('')+
   T(126,104,'subjective → + objective → + function',{a:'start',s:11,c:'var(--mute)'});
  info.innerHTML=`<div class="rx"><b>${D[v].k}.</b> ${D[v].t}</div>`+(odd?'<p class="small">This combination doesn\'t fit the usual sequence. Recheck: a loss of function without an objective change may come from pain, mobility, hearing or vision rather than cognition; get a collateral history.</p>':'');
 };
 qs.addEventListener('click',e=>{const t=e.target.closest('[data-k]');if(!t)return;a[t.dataset.k]=+t.dataset.v;draw();});
 draw();
};

/* ---- Lancet 2024 modifiable risk factors ---- */
V.w7risk=el=>{
 const b=frame(el,{t:'How much dementia could be prevented?'});
 const F=[['Less education',5,0],['Hearing loss',7,1],['High LDL cholesterol',7,1],['Depression',3,1],['Traumatic brain injury',3,1],['Physical inactivity',2,1],['Diabetes',2,1],['Smoking',2,1],['Hypertension',2,1],['Obesity',1,1],['Excessive alcohol',1,1],['Social isolation',5,2],['Air pollution',3,2],['Visual loss',2,2]];
 const L=['Early life','Midlife','Late life'],C=['var(--mint)','var(--saf)','var(--sky)'];
 const off=F.map(()=>0);
 b.innerHTML=`<div class="fx"></div><svg viewBox="0 0 480 70" class="vz" style="margin-top:8px"></svg><div style="margin-top:4px"><button class="pill all">Remove all</button> <button class="pill none">Reset</button></div><div class="vinfo"></div>`;
 const fx=b.querySelector('.fx'),sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const draw=()=>{
  fx.innerHTML=L.map((l,g)=>`<div style="margin:4px 0"><b class="small">${l}</b><br>`+F.map((f,i)=>f[2]===g?`<button class="pill ${off[i]?'on':''}" data-i="${i}">${f[0]} ${f[1]}%</button>`:'').join(' ')+'</div>').join('');
  let x=20,s='';const k=438/45;
  F.forEach((f,i)=>{if(off[i]){const w=f[1]*k;s+=`<rect x="${x}" y="20" width="${w-1}" height="20" fill="${C[f[2]]}" class="tr"><title>${f[0]}</title></rect>`;x+=w;}});
  const tot=F.reduce((a,f,i)=>a+(off[i]?f[1]:0),0);
  sv.innerHTML=`<rect x="20" y="20" width="438" height="20" rx="3" fill="none" stroke="var(--line)"/>`+s+T(20,14,'0%',{s:10,c:'var(--mute)'})+T(458,14,'45% (all 14)',{a:'end',s:10,c:'var(--mute)'})+T(20,60,`Removed: ${tot}% of dementia cases`,{s:13,w:700});
  const n=off.filter(Boolean).length;
  info.innerHTML=`<div class="rx">${n} of 14 factors removed: about <b>${tot}%</b> of dementia could be prevented or delayed.</div><p class="small">Added in 2024: high LDL cholesterol and visual loss. Non-modifiable risks (age, family history) are not on this chart. The slide's percentages are rounded and are shown here as simple sums.</p>`;
 };
 fx.addEventListener('click',e=>{const t=e.target.closest('[data-i]');if(!t)return;off[+t.dataset.i]^=1;draw();});
 b.querySelector('.all').onclick=()=>{off.fill(1);draw();};b.querySelector('.none').onclick=()=>{off.fill(0);draw();};
 draw();
};

/* ---- GDS-15 ---- */
V.w7gds=el=>{
 const b=frame(el,{t:'Geriatric Depression Scale (GDS-15)'});
 const G=[['Are you basically satisfied with your life?',0],['Have you dropped many of your activities and interests?',1],['Do you feel that your life is empty?',1],['Do you often get bored?',1],['Are you in good spirits most of the time?',0],['Are you afraid that something bad is going to happen to you?',1],['Do you feel happy most of the time?',0],['Do you often feel helpless?',1],['Do you prefer to stay at home, rather than going out and doing new things?',1],['Do you feel you have more problems with memory than most?',1],['Do you think it is wonderful to be alive now?',0],['Do you feel pretty worthless the way you are now?',1],['Do you feel full of energy?',0],['Do you feel that your situation is hopeless?',1],['Do you think that most people are better off than you are?',1]];
 const ans=G.map(g=>1-g[1]);
 b.innerHTML=`<div class="gq"></div><svg viewBox="0 0 480 56" class="vz" style="margin-top:6px"></svg><div class="vinfo"></div>`;
 const gq=b.querySelector('.gq'),sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const draw=()=>{
  gq.innerHTML=G.map((g,i)=>{const dep=ans[i]===g[1];return `<div style="display:flex;gap:8px;align-items:center;justify-content:space-between;padding:2px 6px;border-radius:6px;${dep?'background:var(--rose-bg)':''}"><span class="small">${i+1}. ${g[0]}</span><span style="white-space:nowrap"><button class="pill ${ans[i]===1?'on':''}" data-i="${i}" data-v="1">Yes</button><button class="pill ${ans[i]===0?'on':''}" data-i="${i}" data-v="0">No</button></span></div>`;}).join('');
  const sc=G.reduce((a,g,i)=>a+(ans[i]===g[1]?1:0),0),pos=sc>=6,x=v=>20+v*29.2;
  sv.innerHTML=`<rect x="20" y="16" width="438" height="16" rx="4" fill="var(--soft)"/><rect x="20" y="16" width="${x(sc)-20}" height="16" rx="4" fill="${pos?'var(--bad)':'var(--ok)'}" class="tr"/><line x1="${x(6)}" y1="10" x2="${x(6)}" y2="38" stroke="var(--ink)" stroke-dasharray="3 2"/>`+T(x(6),50,'cut-off 6',{a:'middle',s:11,c:'var(--mute)'})+T(458,50,'15',{a:'end',s:10,c:'var(--mute)'});
  info.innerHTML=`<div class="rx">Score <b>${sc}/15</b>: ${pos?'at or above the cut-off of 6, screen positive; assess for depression.':'below the cut-off of 6.'}</div><p class="small">Self-rated, for older adults without significant dementia. With dementia, use the Cornell scale (caregiver and patient interviews).</p>`;
 };
 gq.addEventListener('click',e=>{const t=e.target.closest('[data-i]');if(!t)return;ans[+t.dataset.i]=+t.dataset.v;draw();});
 draw();
};

/* ---- localization along the motor chain ---- */
V.w7localize=el=>{
 const b=frame(el,{t:'Where is the weakness coming from?'});
 const LV=['Brain','Brainstem','Spinal cord','Anterior horn cell','Root','Peripheral nerve','NMJ','Muscle'];
 const P=[
  {n:'One side of body + face',u:1,h:[0],t:'Hemibody weakness with face or cranial nerve involvement: the brain (contralateral hemisphere). Look for cortical features such as language loss or neglect.'},
  {n:'One side of body, face spared',u:1,h:[2],t:'Hemibody weakness without face or cranial nerves: the spinal cord.'},
  {n:'All four limbs',u:1,h:[2],t:'Quadriparesis: the cervical spinal cord. Ask about bladder symptoms too. Image the cervical spine, not the head.'},
  {n:'Both legs',u:2,h:[2,4],t:'Paraparesis: thoracic cord (UMN signs) or lumbar roots (LMN signs). The cord ends at L1: above it UMN, below it LMN.'},
  {n:'One myotome',u:0,h:[4],t:'Weakness in the muscles of one root: a radiculopathy.'},
  {n:'One or several nerves',u:0,h:[5],t:'Weakness in a single nerve territory (mononeuropathy) or several nerves.'},
  {n:'Eyes and swallowing',u:0,h:[6],t:'Weakness of the eye and swallowing muscles: the neuromuscular junction.'},
  {n:'Generalized, proximal',u:0,h:[7],t:'Symmetric proximal weakness: muscle (myopathy).'}];
 let sg=0,pi=0;
 b.innerHTML=pills(['UMN signs','LMN signs'],sg)+`<div class="pp" style="margin-top:6px"></div><svg viewBox="0 0 480 150" class="vz"></svg><div class="vinfo"></div>`;
 const pp=b.querySelector('.pp'),sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const draw=()=>{
  const ok=P.map(p=>p.u===2||(p.u===1)===(sg===0));
  if(!ok[pi])pi=ok.indexOf(true);
  pp.innerHTML=P.map((p,i)=>`<button class="pill ${i===pi?'on':''}" data-i="${i}" ${ok[i]?'':'disabled style="opacity:.35"'}>${p.n}</button>`).join(' ');
  let h=P[pi].h;if(pi===3)h=sg===0?[2]:[4];
  sv.innerHTML=`<rect x="4" y="44" width="${3*58+4}" height="60" rx="8" fill="var(--sky-bg)"/><rect x="${4+3*58+6}" y="44" width="${5*58-8}" height="60" rx="8" fill="var(--saf-bg)"/>`+
   T(90,36,'CNS: UMN signs',{a:'middle',s:12,w:700,c:'var(--sky)'})+T(330,36,'PNS: LMN signs',{a:'middle',s:12,w:700,c:'var(--saf)'})+
   LV.map((l,i)=>{const x=10+i*58,on=h.includes(i);const w=l.split(' ');return `<g class="tr"><rect x="${x}" y="54" width="52" height="40" rx="6" fill="${on?'var(--bad)':'var(--panel)'}" stroke="var(--line)"/>${w.map((s,j)=>T(x+26,72+j*12-(w.length-1)*6,s,{a:'middle',s:10,w:on?700:400,c:on?'var(--panel)':'var(--ink)'})).join('')}</g>`+(i<7?`<line x1="${x+52}" y1="74" x2="${x+58}" y2="74" stroke="var(--mute)"/>`:'');}).join('')+
   T(240,128,sg===0?'Spasticity · brisk reflexes · Babinski · no atrophy':'Atrophy · normal tone · low or absent reflexes · fasciculations',{a:'middle',s:11,c:'var(--mute)'});
  info.innerHTML=`<div class="rx">${P[pi].t}</div><p class="small">No weakness at all but slow, stiff movement or incoordination points to the basal ganglia or cerebellum. Then use the time course: hyperacute (stroke), subacute (tumour, inflammation, infection), chronic (degenerative).</p>`;
 };
 b.querySelector('.pills').addEventListener('click',e=>{const t=e.target.closest('.pill');if(!t)return;sg=+t.dataset.i;setPills(b.querySelector('.pills'),sg);draw();});
 pp.addEventListener('click',e=>{const t=e.target.closest('[data-i]');if(!t||t.disabled)return;pi=+t.dataset.i;draw();});
 draw();
};

VMAPX['w7-cogtest']=Object.assign(VMAPX['w7-cogtest']||{},{'MoCA: the domains and points':['w7moca']});
VMAPX['w7-cogdecline']=Object.assign(VMAPX['w7-cogdecline']||{},{'The spectrum: normal aging, MCI and dementia':['w7spectrum'],'Risk factors for dementia':['w7risk']});
VMAPX['w7-mood']=Object.assign(VMAPX['w7-mood']||{},{'Screening: PHQ-9, GDS and Cornell':['w7gds']});
VMAPX['w7-neuro']=Object.assign(VMAPX['w7-neuro']||{},{'Localizing a lesion':['w7localize']});
