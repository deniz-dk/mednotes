{
/* ---------- index ---------- */
const LEC=[];const BY={};
B4.weeks.forEach(w=>w.groups.forEach(g=>g.lectures.forEach(l=>{l.week=w;l.group=g;LEC.push(l);BY[l.id]=l;})));
const MAPS=(B4.maps||[]).map(m=>{const flows=parseFlows(m.f);const lecs=new Set();flows.forEach(x=>x.lecs.forEach(v=>lecs.add(v)));return {...m,flows,lecs};});
LEC.forEach(l=>{l.story=(B4.story||{})[l.id]||'';l.maps=MAPS.filter(m=>m.lecs.has(l.id));});
LEC.forEach(l=>{const c=(B4.cal||{})[l.id];if(!c)return;l.exam=c.exam;l.secs.forEach(s=>{if(c.tier&&c.tier[s.t])s.y=c.tier[s.t];if(c.why&&c.why[s.t])s.w=c.why[s.t];});if(c.q&&c.q.length)l.quiz=c.q.concat(l.quiz);});
const WK={};B4.weeks.forEach(w=>WK['w'+w.n]=w);
const $=s=>document.querySelector(s);
const main=$('#main'),side=$('#side');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const strip=h=>h.replace(/<[^>]+>/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
const YL={H:'Must know · often tested',M:'Good to know · sometimes tested',L:'Background · rarely tested'};
const stars=n=>'★'.repeat(n)+'<span style="opacity:.3">'+'★'.repeat(3-n)+'</span>';
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};

const VMAP={
'w13-class':{"Why you're learning bugs at all":['gram'],'Viral replication cycle (7 steps)':['viral']},
'w13-microbiome':{'Compartments: normal flora → disease':['microbiome']},
'w13-transmission':{'Chain of infection (6 links)':['chain'],'Modes of transmission':['spread']},
'w13-ipac':{'Donning & doffing order':['ppe'],'Additional precautions by route':['precaution']},
'w13-outbreak':{'Epidemic curves':['epicurve']},
'w13-interp':{'Blood cultures: pathogen or contaminant?':['bloodcx'],'CSF & meningitis':['csf','menage'],'Susceptibility: S, I, R':['mic']},
'w13-abx':{'Classes by target':['abx'],'β-lactam spectrum ladder':['spectrum']},
'w13-afav':{'Antifungal targets':['fungal']},
'w14-acute':{'Cardinal signs & why they happen':['extrav'],'The 4 pathologic types':['inftypes']},
'w14-chronic':{'Granulomas':['granuloma']},
'w14-thermo':{'The feedback loop':['thermo']},
'w14-fever':{'Fever vs hyperthermia':['fever']},
'w14-immcomp':{'Step-by-step management':['neutro']},
'w14-sepsis':{'Septic shock':['shock'],'Recognising sepsis':['qsofa'],'The 4 links in the chain of survival':['sepsisdelay']},
'w14-immdef':{'Quick pattern table':['igg'],'HIV':['hiv']},
'w14-rash':{'Primary lesions':['morph'],'Arrangement (configuration)':['config']},
'w15-allergy':{'Gell & Coombs hypersensitivity':['gell'],'Anaphylaxis: treat it':['epi'],'Allergic rhinitis':['pollen'],'Food reactions & food allergy pathogenesis':['dual'],'Venom (stinging insect) allergy':['venom']},
'w15-testing':{'Likelihood ratios (concept, not calculation)':['lr'],'Skin testing':['spt']},
'w15-autoimm':{'Tolerance':['central','signal'],'Clinical autoimmunity: who gets it':['hla']},
'w15-aefi':{'Vaccine-specific effects & timing':['aefi']},
'w15-hesitancy':{'Definition & spectrum':['hes']}};
/* ---------- storage (best-effort) ---------- */
const KEY='b4-study-v1';
let S={los:{},quiz:{},cards:{},rr:{},set:{hy:false,rc:false}};
try{const t=localStorage.getItem(KEY);if(t){const o=JSON.parse(t);S=Object.assign(S,o);S.set=Object.assign({hy:false,rc:false},o.set||{});}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}};

/* ---------- progress ---------- */
const loFrac=l=>{const a=S.los[l.id]||[];return a.filter(Boolean).length/l.los.length;};
const pct=l=>Math.round(((loFrac(l))+((S.quiz[l.id]||0)/100))/2*100);
const wkPct=w=>{const ls=[];w.groups.forEach(g=>ls.push(...g.lectures));return Math.round(ls.reduce((s,l)=>s+pct(l),0)/ls.length);};
const ring=(p,c)=>{const r=6.5,C=2*Math.PI*r;return `<svg class="ring" viewBox="0 0 16 16" aria-label="${p}% done"><circle cx="8" cy="8" r="${r}" fill="none" stroke="var(--line)" stroke-width="2.5"/>${p>0?`<circle cx="8" cy="8" r="${r}" fill="none" stroke="${c}" stroke-width="2.5" stroke-dasharray="${C*p/100} ${C}" transform="rotate(-90 8 8)" stroke-linecap="round"/>`:''}</svg>`;};
const wc=n=>`var(--w${n})`;

/* ---------- sidebar ---------- */
function drawSide(cur){
 let h=`<a class="nback" href="../../../">‹ All courses</a><a class="nhome ${cur==='home'?'on':''}" href="#home">⌂ Home & how to study</a><a class="nhome ${cur==='glossary'?'on':''}" href="#glossary">Aa Glossary</a><a class="nhome ${cur==='flowcharts'?'on':''}" href="#flowcharts">⇄ Concept flowcharts</a>`;
 B4.weeks.forEach(w=>{
  const id='w'+w.n;
  h+=`<div class="nweek" data-wk="${w.n}"><a class="nwk ${cur===id?'on':''}" href="#${id}"><span class="tab" style="background:${wc(w.n)}"></span>Week ${w.n}<span class="bar"><i style="width:${wkPct(w)}%;background:${wc(w.n)}"></i></span></a>`;
  w.groups.forEach(g=>{
   h+=`<div class="ngrp">${esc(g.name)}</div>`;
   g.lectures.forEach(l=>{h+=`<a class="nlec ${cur===l.id?'on':''}" href="#${l.id}">${ring(pct(l),wc(w.n))}<span>${esc(l.title)}</span><span class="st" title="Lecture priority">${'★'.repeat(l.y)}</span></a>`;});
  });
  h+='</div>';
 });
 side.innerHTML=h;
}

/* ---------- home ---------- */
function plate(){
 // agar plate: three sectors, each fills with colonies proportional to week progress
 const cx=180,cy=180,R=150;let s=`<svg class="plate" viewBox="0 0 360 360" role="img" aria-label="Progress plate: one sector per week">`;
 s+=`<defs><radialGradient id="ag" cx="40%" cy="35%"><stop offset="0" stop-color="light-dark(#fffaf0,#222a33)"/><stop offset="1" stop-color="light-dark(#f3ece0,#1a2029)"/></radialGradient></defs>`;
 s+=`<ellipse cx="${cx}" cy="${cy+12}" rx="${R+14}" ry="${R+8}" fill="rgb(20 10 40/.08)"/>`;
 s+=`<circle cx="${cx}" cy="${cy}" r="${R+12}" fill="var(--panel)" stroke="var(--line)" stroke-width="3"/>`;
 s+=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#ag)"/>`;
 B4.weeks.forEach((w,i)=>{
  const a0=-90+i*120,a1=a0+120,p=wkPct(w);
  const rad=a=>a*Math.PI/180;
  const x0=cx+R*Math.cos(rad(a0)),y0=cy+R*Math.sin(rad(a0)),x1=cx+R*Math.cos(rad(a1)),y1=cy+R*Math.sin(rad(a1));
  s+=`<path d="M${cx},${cy} L${x0},${y0} A${R},${R} 0 0 1 ${x1},${y1} Z" fill="${wc(w.n)}" opacity=".07"/>`;
  // colonies: deterministic positions
  const n=6+Math.round(p*0.34);let seed=w.n*97;
  const rnd=()=>{seed=(seed*9301+49297)%233280;return seed/233280;};
  for(let k=0;k<40;k++){
   const ang=rad(a0+8+rnd()*104),rr=24+rnd()*(R-38),x=cx+rr*Math.cos(ang),y=cy+rr*Math.sin(ang),sz=3+rnd()*7;
   if(k<n){
    if(w.n===13){s+=`<g fill="${wc(w.n)}"><circle cx="${x}" cy="${y}" r="${sz*.55}"/><circle cx="${x+sz*.7}" cy="${y+sz*.2}" r="${sz*.5}"/><circle cx="${x+sz*.3}" cy="${y-sz*.6}" r="${sz*.45}"/></g>`;}
    else if(w.n===14){s+=`<rect x="${x}" y="${y}" width="${sz*1.9}" height="${sz*.7}" rx="${sz*.35}" fill="${wc(w.n)}" transform="rotate(${rnd()*180} ${x} ${y})"/>`;}
    else{s+=`<circle cx="${x}" cy="${y}" r="${sz*.8}" fill="${wc(w.n)}" opacity=".85"/><circle cx="${x-sz*.25}" cy="${y-sz*.25}" r="${sz*.25}" fill="#fff" opacity=".45"/>`;}
   }
  }
  const lx=cx+(R*.62)*Math.cos(rad(a0+60)),ly=cy+(R*.62)*Math.sin(rad(a0+60));
  s+=`<text x="${lx}" y="${ly-4}" text-anchor="middle" font-family="Inter Tight" font-weight="800" font-size="20" fill="var(--ink)">W${w.n}</text><text x="${lx}" y="${ly+15}" text-anchor="middle" font-family="Inter Tight" font-weight="700" font-size="14" fill="${wc(w.n)}">${p}%</text>`;
 });
 [0,1,2].forEach(i=>{const a=(-90+i*120)*Math.PI/180;s+=`<line x1="${cx}" y1="${cy}" x2="${cx+R*Math.cos(a)}" y2="${cy+R*Math.sin(a)}" stroke="var(--line)" stroke-width="2"/>`;});
 s+=`<ellipse cx="${cx-55}" cy="${cy-80}" rx="46" ry="16" fill="#fff" opacity=".18" transform="rotate(-35 ${cx-55} ${cy-80})"/></svg>`;
 return s;
}
function viewHome(){
 const nL=LEC.length,nC=LEC.reduce((s,l)=>s+l.cards.length,0),nQ=LEC.reduce((s,l)=>s+l.quiz.length,0);
 let h=`<section class="hero"><div><div class="crumb"><a href="../../../">Courses</a> › <a href="../">Foundations of Medicine</a> · Weeks 13–15</div><h1>Block 4: Immunity &amp; Infection</h1><p>${nL} lectures rebuilt around their learning objectives, with notes grouped under each objective. Every lecture starts with a plain-English <b>Learn it first</b> walkthrough, jargon is tap-to-define, and <b>concept flowcharts</b> tie the lectures together. ${nC} flashcards and ${nQ} exam-style questions, many taken from the lecturers' own slide questions.</p>
 <div class="row" style="margin-top:16px"><a class="btn pri" href="#w13">Start Week 13</a><a class="btn" href="#flowcharts">Concept flowcharts</a><a class="btn" href="#glossary">Glossary</a><button class="btn" data-mix="all">Mixed block quiz (25 Q)</button></div></div>${plate()}</section>`;
 h+=`<div class="wks">`+B4.weeks.map(w=>{const n=w.groups.reduce((s,g)=>s+g.lectures.length,0);return `<a class="card wk" href="#w${w.n}" style="--c:${wc(w.n)}"><span class="crumb" style="margin:0">Week ${w.n} · ${n} lectures</span><h3>${esc(w.title)}</h3><p>${esc(w.blurb)}</p><div class="pbar"><i style="width:${wkPct(w)}%"></i></div></a>`;}).join('')+`</div>`;
 h+=`<h2 class="h2">How to use this in the least time</h2><div class="how">
 <div class="card"><h4>1 · Learn by objective</h4><p>Each lecture opens with its learning objectives. Notes are grouped under each objective. Start with the <b>Must know</b> sections; “Skim” ones start collapsed. Tick an objective when you can explain it without looking.</p></div>
 <div class="card"><h4>2 · Recall, don't reread</h4><p>Turn on <b>Recall mode</b>: key facts are hidden until you tap them. Then do the <b>Rapid review</b>, the 60-second must-know list.</p></div>
 <div class="card"><h4>3 · Test yourself</h4><p>Flashcards (mark <b>Again</b> and they come back) and a quiz with explanations. Your best score fills the ring beside each lecture.</p></div></div>`;
 h+=`<div class="card legend"><b class="tt">How sections are labelled</b><span><span class="yl yH">Must know</span> core exam material</span><span><span class="yl yM">Good to know</span> supporting detail</span><span><span class="yl yL">Skim</span> context; starts collapsed</span><span><span class="stars">★★★</span> how exam-heavy the lecture is</span><span><b>Bold</b> = key fact (hidden in Recall mode)</span></div>`;
 h+=`<p class="small">Progress is saved in this browser only. Content is condensed from your Week 13–15 slides; where a slide was image-only, standard values matching the slide were filled in and flagged in small print.</p>`;
 main.innerHTML=h;
 main.querySelector('[data-mix]').onclick=()=>mixQuiz(LEC,'Block 4 · Mixed quiz',25,'#home');
}

/* ---------- week ---------- */
function viewWeek(w){
 const ls=[];w.groups.forEach(g=>ls.push(...g.lectures));
 let h=`<div class="crumb"><a href="#home">Home</a> › Week ${w.n}</div><div class="wkhead" style="--c:${wc(w.n)}"><h1>Week ${w.n}: ${esc(w.title)}</h1><p>${esc(w.blurb)}</p></div>
 <div class="row"><button class="btn pri" id="wq">Week quiz (20 mixed Q)</button><button class="btn" id="wf">Week flashcards (${ls.reduce((s,l)=>s+l.cards.length,0)})</button><button class="btn" id="wr">Week rapid review sheet</button></div>`;
 w.groups.forEach(g=>{
  h+=`<div class="gh">${esc(g.name)}</div><div class="lgrid">`+g.lectures.map(l=>`<a class="card lc" href="#${l.id}"><div class="row" style="justify-content:space-between"><span class="stars">${stars(l.y)}</span>${ring(pct(l),wc(w.n))}</div><h4>${esc(l.title)}</h4><p>${esc(l.big)}</p><div class="meta"><span>~${l.mins} min</span><span>${l.los.length} objectives</span>${(()=>{const n=Object.values(VMAP[l.id]||{}).flat().length;return n?`<span style="color:var(--vio)">◆ ${n} visual${n>1?'s':''}</span>`:'';})()}${S.quiz[l.id]!=null?`<span>Quiz best ${S.quiz[l.id]}%</span>`:''}</div></a>`).join('')+`</div>`;
 });
 main.innerHTML=h;
 $('#wq').onclick=()=>mixQuiz(ls,`Week ${w.n} · Mixed quiz`,20,'#w'+w.n);
 $('#wf').onclick=()=>{main.innerHTML=`<div class="crumb"><a href="#home">Home</a> › <a href="#w${w.n}">Week ${w.n}</a> › Flashcards</div><h1 style="font-size:32px;margin-bottom:12px">Week ${w.n} flashcards</h1><div id="pane"></div>`;cards($('#pane'),ls.flatMap(l=>l.cards.map(c=>({q:c[0],a:c[1],t:l.title}))),null);scrollTo(0,0);};
 $('#wr').onclick=()=>{main.innerHTML=`<div class="crumb"><a href="#home">Home</a> › <a href="#w${w.n}">Week ${w.n}</a> › Rapid review</div><h1 style="font-size:32px">Week ${w.n} rapid review</h1><p class="small">Every lecture's must-know list on one page. Read it aloud, then cover each line and recall it.</p><div class="rrw">`+ls.map(l=>`<h3><a href="#${l.id}">${esc(l.title)}</a> <span class="stars">${stars(l.y)}</span></h3><div class="card"><ol class="rr">${l.rr.map(r=>`<li>${esc(r)}</li>`).join('')}</ol></div>`).join('')+`</div>`;scrollTo(0,0);};
}

/* ---------- lecture ---------- */
let curTab='learn';
function viewLecture(l,tab){
 curTab=tab||'learn';
 const i=LEC.indexOf(l),prev=LEC[i-1],next=LEC[i+1];
 main.innerHTML=`<div class="crumb"><a href="#home">Home</a> › <a href="#w${l.week.n}">Week ${l.week.n}</a> › ${esc(l.group.name)}</div>
 <div class="lh"><h1>${esc(l.title)}</h1><div class="meta"><span>${esc(l.who)}</span><span>~${l.mins} min read</span><span>Exam priority: <b class="pri${l.y}">${['','low','medium','high'][l.y]}</b></span>${S.quiz[l.id]!=null?`<span>Best quiz score: ${S.quiz[l.id]}%</span>`:''}</div></div>
 <div class="tabs" role="tablist">${[['learn','Learn'],['flow',`Flowcharts (${l.maps.length})`],['rr','Rapid review'],['cards',`Flashcards (${l.cards.length})`],['quiz',`Quiz (${l.quiz.length})`]].map(([k,t])=>`<button role="tab" data-t="${k}" class="${k===curTab?'on':''}">${t}</button>`).join('')}</div>
 <div id="pane"></div>
 <div class="pn">${prev?`<a class="btn" href="#${prev.id}">← ${esc(prev.title)}</a>`:'<span></span>'}${next?`<a class="btn" href="#${next.id}">${esc(next.title)} →</a>`:''}</div>`;
 main.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{curTab=b.dataset.t;main.querySelectorAll('.tabs button').forEach(x=>x.classList.toggle('on',x===b));pane(l);});
 pane(l);
}
function pane(l){
 stopAllViz();const p=$('#pane');main.classList.toggle('wide',curTab==='flow');
 if(curTab==='learn')learn(p,l);
 else if(curTab==='flow')flows(p,l);
 else if(curTab==='rr')rapid(p,l);
 else if(curTab==='cards')cards(p,l.cards.map(c=>({q:c[0],a:c[1]})),l);
 else quiz(p,l.quiz.map(q=>({q:q[0],o:q[1],a:q[2],e:q[3]})),l,null);
}
function learn(p,l){
 const done=S.los[l.id]||[],vm=VMAP[l.id]||{};
 const G=l.los.map((o,i)=>({o,i,secs:[]}));
 l.secs.forEach((s,k)=>{(G[(s.lo[0]||1)-1]||G[0]).secs.push([s,k]);});
 const nd=done.filter(Boolean).length;
 const hidden=l.secs.filter(s=>s.y!=='H').length;
 let h=`<div class="big"><span>The big idea</span>${esc(l.big)}</div>
 ${l.story?`<details class="story card" open><summary><b>Learn it first</b><span class="small">A plain-English walkthrough · ~2 min · read this before the details</span></summary><div class="stb">${l.story}</div>${l.maps.length?`<button class="btn" data-jump="flow">See how this fits the big picture (${l.maps.length} concept flowchart${l.maps.length>1?'s':''}) →</button>`:''}</details>`:''}
 <div class="legend"><span><span class="kd">Highlighted ★</span> = has been on past exams</span><span><span class="gl-demo">Dotted underline</span> = tap for a plain-English definition</span><span><span class="yl yH">Must know</span> <span class="yl yM">Good to know</span> <span class="yl yL">Background</span> = how often it's tested</span></div>
 ${l.exam?(()=>{const e=l.exam,li=x=>(x||[]).filter(t=>t&&t!=='—').map(t=>`<li>${esc(t)}</li>`).join('');return `<section class="exam card"><div class="exh"><b>How this shows up on the exam</b><span class="small">From the QBank and last year's exam</span></div><p class="exa">${esc(e.ask)}</p><div class="exg"><div class="exk"><h5>Know cold</h5><ul>${li(e.know)}</ul></div>${li(e.recog)?`<div class="exr"><h5>Recognise if you see it</h5><ul>${li(e.recog)}</ul></div>`:''}</div>${e.skip&&e.skip!=='—'?`<p class="exs"><b>Don't spend time on:</b> ${esc(e.skip)}</p>`:''}${e.note?`<p class="exn"><b>Heads-up:</b> ${esc(e.note)}</p>`:''}<p class="exl"><span class="kd">Highlighted</span> text in the notes = tested on past exams. Turn on Recall mode to hide it and quiz yourself.</p></section>`;})():''}
 <nav class="toc card"><div class="toch"><b>What you need to be able to do</b><span>${nd} of ${l.los.length} ticked</span></div><ol>${G.map(g=>`<li class="${done[g.i]?'done':''}"><a href="#" data-go="${g.i}">${esc(g.o)}</a></li>`).join('')}</ol>
 <div class="tocf"><span>Each objective below has its notes underneath. Tick it when you can explain it without looking.</span><span><button class="lnk" data-ex="1">Expand all</button> · <button class="lnk" data-ex="0">Collapse all</button></span></div></nav>`;
 if(S.set.hy&&hidden)h+=`<p class="note">Showing <b>must-know</b> sections only (${hidden} hidden). Turn off “Must-know only” at the top to see everything.</p>`;
 G.forEach(g=>{
  h+=`<section class="obj ${done[g.i]?'done':''}" id="${l.id}-o${g.i}"><header class="objh"><span class="onum">${g.i+1}</span><h2>${esc(g.o)}</h2><label class="mast"><input type="checkbox" data-i="${g.i}" ${done[g.i]?'checked':''}><span>I can explain this</span></label></header>`;
  if(!g.secs.length){const k=l.secs.findIndex(s=>s.lo.includes(g.i+1));const pg=k>-1?l.secs[k].lo[0]:1;h+=`<p class="note">Covered in the notes under objective ${pg}.</p>`;}
  h+=g.secs.map(([s,k])=>{const vz=(vm[s.t]||[]).map(v=>`<div data-v="${v}"></div>`).join('');return `<details class="sec y${s.y}" id="${l.id}-s${k}" data-lo="${s.lo.join(',')}" ${s.y!=='L'?'open':''}><summary><h3>${esc(s.t)}</h3><span class="yl y${s.y}">${YL[s.y]}</span></summary><div class="sb">${s.w?`<p class="why">${esc(s.w)}</p>`:''}${vz}${s.h}${figHTML(l.id,s.t)}</div></details>`;}).join('');
  h+='</section>';
 });
 h+=`<div class="endbox"><b>Finished reading?</b><span>Lock it in with the 60-second review, then test yourself.</span><div class="row"><button class="btn saf" data-jump="rr">Rapid review →</button><button class="btn" data-jump="cards">Flashcards</button><button class="btn" data-jump="quiz">Quiz</button></div></div>`;
 p.innerHTML=h;
 p.querySelectorAll('.sb b').forEach(b=>{if(b.closest('th,h5,.k,.exam'))return;let f=b.parentElement.firstChild;while(f&&f.nodeType===3&&!f.textContent.trim())f=f.nextSibling;if(f===b)return;b.replaceWith(...b.childNodes);});
 p.querySelectorAll('table.tbl').forEach(t=>{if(!t.parentElement.classList.contains('tw')){const d=document.createElement('div');d.className='tw';t.replaceWith(d);d.appendChild(t);}});
 stopAllViz();mountViz(p);
 glossify(p,'.sb, .stb, .exam');
 p.querySelectorAll('[data-ex]').forEach(x=>x.onclick=()=>p.querySelectorAll('.sec').forEach(d=>d.open=x.dataset.ex==='1'));
 p.querySelectorAll('.mast input').forEach(c=>c.onchange=()=>{const a=S.los[l.id]||Array(l.los.length).fill(false);a[+c.dataset.i]=c.checked;S.los[l.id]=a;save();c.closest('.obj').classList.toggle('done',c.checked);const li=p.querySelectorAll('.toc li')[+c.dataset.i];li&&li.classList.toggle('done',c.checked);p.querySelector('.toch span').textContent=`${a.filter(Boolean).length} of ${l.los.length} ticked`;drawSide(l.id);});
 p.querySelectorAll('[data-go]').forEach(b=>b.onclick=e=>{e.preventDefault();const o=document.getElementById(`${l.id}-o${b.dataset.go}`);if(o)o.scrollIntoView({behavior:'smooth',block:'start'});});
 p.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>{curTab=b.dataset.jump;main.querySelectorAll('.tabs button').forEach(x=>x.classList.toggle('on',x.dataset.t===curTab));pane(l);$('.tabs').scrollIntoView({behavior:'smooth'});});
}
function rapid(p,l){
 p.innerHTML=`${l.exam?`<div class="card exam" style="margin-bottom:14px"><div class="exh"><b>Know cold for the exam</b></div><ul class="rr">${l.exam.know.map(r=>`<li>${esc(r)}</li>`).join('')}</ul></div>`:''}<p class="small">The full must-know list. Read once, then cover each line and say it out loud.</p><div class="card"><ol class="rr">${l.rr.map(r=>`<li>${esc(r)}</li>`).join('')}</ol></div>
 <div class="row" style="margin-top:14px"><button class="btn pri" id="rrd">${S.rr[l.id]?'✓ Reviewed':'Mark as reviewed'}</button><button class="btn" id="toc">Flashcards →</button></div>`;
 $('#rrd').onclick=e=>{S.rr[l.id]=!S.rr[l.id];save();e.target.textContent=S.rr[l.id]?'✓ Reviewed':'Mark as reviewed';};
 $('#toc').onclick=()=>{curTab='cards';main.querySelectorAll('.tabs button').forEach(x=>x.classList.toggle('on',x.dataset.t==='cards'));pane(l);};
}

/* ---------- flashcards ---------- */
let keyH=null;
function cards(p,list,l){
 let deck=list.map((c,i)=>i),known=0,again=0,flipped=false,round=1;
 const total=list.length;
 const draw=()=>{
  if(!deck.length){
   if(l){S.cards[l.id]=Math.round(known/total*100);save();}
   p.innerHTML=`<div class="card qz" style="text-align:center"><div class="score">${known}/${total}</div><p>known on first try. ${again?`You marked ${again} card${again>1?'s':''} “Again” — they were repeated until you got them.`:'Perfect run.'}</p><div class="row" style="justify-content:center"><button class="btn pri" id="re">Restart (shuffled)</button>${l?'<button class="btn" id="gq">Take the quiz →</button>':''}</div></div>`;
   $('#re').onclick=()=>cards(p,shuffle(list),l);
   if(l)$('#gq').onclick=()=>{curTab='quiz';main.querySelectorAll('.tabs button').forEach(x=>x.classList.toggle('on',x.dataset.t==='quiz'));pane(l);};
   keyH=null;return;
  }
  const c=list[deck[0]];flipped=false;
  p.innerHTML=`<div class="prog"><span>Left: <b>${deck.length}</b></span><span>Known: <b>${known}</b></span><span>Again: <b>${again}</b></span></div>
  <div class="fc" id="fc"><div class="fci"><div class="face front">${c.t?`<span class="tag">${esc(c.t)}</span>`:''}<div class="q">${esc(c.q)}</div><span class="hint">Tap or press Space to flip</span></div><div class="face back"><div class="a">${esc(c.a)}</div><span class="hint">1 = Again · 2 = Got it</span></div></div></div>
  <div class="fcbar"><button class="btn" id="fA">↺ Again</button><button class="btn pri" id="fF">Flip</button><button class="btn saf" id="fK">✓ Got it</button><button class="btn" id="fS" title="Shuffle remaining">Shuffle</button></div>`;
  const fc=$('#fc');
  const flip=()=>{flipped=!flipped;fc.classList.toggle('fl',flipped);};
  const rate=ok=>{const i=deck.shift();if(ok){if(!list[i]._miss)known++;}else{again+=list[i]._miss?0:1;list[i]._miss=true;deck.splice(Math.min(deck.length,3),0,i);}draw();};
  fc.onclick=flip;$('#fF').onclick=flip;$('#fA').onclick=()=>rate(false);$('#fK').onclick=()=>rate(true);
  $('#fS').onclick=()=>{deck=shuffle(deck);draw();};
  keyH=e=>{if(e.target.tagName==='INPUT')return;if(e.code==='Space'){e.preventDefault();flip();}else if(e.key==='1')rate(false);else if(e.key==='2')rate(true);};
 };
 list=list.map(c=>Object.assign({},c,{_miss:false}));
 draw();
}

/* ---------- quiz ---------- */
function quiz(p,qs,l,title,back){
 let i=0,right=0;const wrong=[];
 const L='ABCDEF';
 const draw=()=>{
  if(i>=qs.length){
   const sc=Math.round(right/qs.length*100);
   if(l){S.quiz[l.id]=Math.max(S.quiz[l.id]||0,sc);save();drawSide(l.id);}
   p.innerHTML=`<div class="card qz"><div style="text-align:center"><div class="score">${sc}%</div><p>${right} of ${qs.length} correct${l?` · best ${S.quiz[l.id]}%`:''}</p></div>
   ${wrong.length?`<h3 style="margin-top:12px">Review what you missed</h3>`+wrong.map(w=>`<div class="exp" style="margin-bottom:10px"><b>${esc(w.q)}</b>${w.t?`<div class="small">${esc(w.t)}</div>`:''}<div style="margin-top:6px">✓ <b>${esc(w.o[w.a])}</b></div><div class="small" style="margin-top:4px">${esc(w.e)}</div></div>`).join(''):'<p style="text-align:center">Clean sweep. Come back in a few days to lock it in.</p>'}
   <div class="row" style="justify-content:center;margin-top:12px"><button class="btn pri" id="qr">Retake (shuffled)</button>${back?`<a class="btn" href="${back}">Back</a>`:''}</div></div>`;
   $('#qr').onclick=()=>quiz(p,shuffle(qs),l,title,back);keyH=null;return;
  }
  const q=qs[i];let answered=false;
  p.innerHTML=`<div class="qbar"><i style="width:${i/qs.length*100}%"></i></div><div class="card qz"><div class="qn"><span>Question ${i+1} of ${qs.length}</span>${q.t?`<span>${esc(q.t)}</span>`:`<span>Score ${right}/${i}</span>`}</div><h3>${esc(q.q)}</h3>
  ${q.o.map((o,k)=>`<button class="opt" data-k="${k}"><span class="l">${L[k]}</span><span>${esc(o)}</span></button>`).join('')}<div id="ex"></div></div>`;
  const pick=k=>{if(answered)return;answered=true;const ok=k===q.a;if(ok)right++;else wrong.push(q);
   p.querySelectorAll('.opt').forEach(b=>{const n=+b.dataset.k;b.disabled=true;if(n===q.a)b.classList.add('right');else if(n===k)b.classList.add('wrong');});
   $('#ex').innerHTML=`<div class="exp"><b style="color:${ok?'var(--ok)':'var(--bad)'}">${ok?'Correct.':'Not quite.'}</b> ${esc(q.e)}</div><div class="row" style="margin-top:12px;justify-content:flex-end"><button class="btn pri" id="qn">${i+1<qs.length?'Next →':'See results'}</button></div>`;
   $('#qn').onclick=()=>{i++;draw();};$('#qn').focus({preventScroll:true});};
  p.querySelectorAll('.opt').forEach(b=>b.onclick=()=>pick(+b.dataset.k));
  keyH=e=>{if(e.target.tagName==='INPUT')return;const n='123456abcdef'.indexOf(e.key.toLowerCase());if(n>-1&&!answered){const k=n%6;if(k<q.o.length)pick(k);}else if(e.key==='Enter'&&answered){i++;draw();}};
 };
 draw();
}
function mixQuiz(ls,title,n,back){
 const pool=shuffle(ls.flatMap(l=>l.quiz.map(q=>({q:q[0],o:q[1],a:q[2],e:q[3],t:l.title})))).slice(0,n);
 main.innerHTML=`<div class="crumb"><a href="#home">Home</a> › ${esc(title)}</div><h1 style="font-size:32px;margin-bottom:14px">${esc(title)}</h1><div id="pane"></div>`;
 quiz($('#pane'),pool,null,title,back);scrollTo(0,0);
}

/* ---------- search ---------- */
const IDX=[];LEC.forEach(l=>{l.secs.forEach((s,i)=>IDX.push({l,i,t:s.t,y:s.y,x:strip(s.h)}));l.cards.forEach(c=>IDX.push({l,i:-1,t:'Flashcard: '+c[0],y:'',x:c[0]+' — '+c[1]}));});
function viewSearch(q){
 const terms=q.toLowerCase().split(/\s+/).filter(Boolean);
 const hits=IDX.filter(r=>{const s=(r.t+' '+r.x+' '+r.l.title).toLowerCase();return terms.every(t=>s.includes(t));}).slice(0,60);
 const hl=s=>{let o=esc(s);terms.forEach(t=>{o=o.replace(new RegExp('('+t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','gi'),'<mark>$1</mark>');});return o;};
 const snip=x=>{const lx=x.toLowerCase();const j=Math.max(0,lx.indexOf(terms[0])-60);return (j>0?'…':'')+x.slice(j,j+200)+(x.length>j+200?'…':'');};
 main.innerHTML=`<h1 style="font-size:30px;margin-bottom:6px">Search: “${esc(q)}”</h1><p class="small">${hits.length} result${hits.length===1?'':'s'}${hits.length===60?' (showing first 60)':''}</p><div class="card">${hits.map((r,k)=>`<a class="res" href="#${r.l.id}" data-s="${r.i}"><small>Week ${r.l.week.n} · ${esc(r.l.title)} ${r.y?`· <span class="badge b${r.y}">${YL[r.y]}</span>`:''}</small><div><b>${hl(r.t)}</b></div><p>${hl(snip(r.x))}</p></a>`).join('')||'<p style="padding:14px">No matches. Try a drug, bug or term (e.g. “ESBL”, “Kawasaki”, “droplet”).</p>'}</div>`;
 main.querySelectorAll('.res').forEach(a=>a.onclick=()=>{pendingSec=+a.dataset.s;$('#q').value='';});
}
let pendingSec=-1;

/* ---------- toggles ---------- */
function setHY(v){S.set.hy=v;save();document.body.classList.toggle('hy-only',v);$('#hyT').setAttribute('aria-pressed',v);const sm=main.querySelector('.big');if(sm&&curTab==='learn'){const l=BY[location.hash.slice(1)];if(l)learn($('#pane'),l);}}
function setRC(v){S.set.rc=v;save();document.body.classList.toggle('recall',v);$('#rcT').setAttribute('aria-pressed',v);}
$('#hyT').onclick=()=>setHY(!S.set.hy);
$('#rcT').onclick=()=>setRC(!S.set.rc);
const mqD=matchMedia('(prefers-color-scheme: dark)');
function setTheme(t){try{localStorage.setItem('mednotes-theme',t)}catch(e){}document.documentElement.dataset.theme=t;}
$('#thT').onclick=()=>{const cur=document.documentElement.dataset.theme||(mqD.matches?'dark':'light');setTheme(cur==='dark'?'light':'dark');};

document.addEventListener('click',e=>{const k=e.target.closest('.k');if(k&&document.body.classList.contains('recall')){k.classList.toggle('rev');}});
document.addEventListener('keydown',e=>{if(keyH)keyH(e);});

/* ---------- router ---------- */

/* ---------- flowcharts (swimlane) ---------- */
function splitMeta(s){let k=false,src='';s=s.trim();if(/\s\*$/.test(s)){k=true;s=s.replace(/\s*\*$/,'');}const m=s.match(/\s*\{([\w-]+)\}\s*$/);if(m){src=m[1];s=s.slice(0,m.index);}if(/\s\*$/.test(s)){k=true;s=s.replace(/\s*\*$/,'');}return {s:s.trim(),k,src};}
function parseBox(raw){const {s,k,src}=splitMeta(raw);const [t,rest]=s.split(/\s\|\s?|\|$/);const b=(rest||'').split(/;\s+/).map(x=>x.trim()).filter(Boolean);return {t:(t||'').trim(),b,k,src};}
function parseFlows(src){
 const out=[];let c=null,col=null,grp=null;
 src.split('\n').forEach(line=>{
  const L=line.trim();if(!L)return;
  if(L.startsWith('@')){c={t:L.slice(1).trim(),lines:[],rows:[],cols:[],groups:[],lecs:new Set()};out.push(c);col=null;grp=null;return;}
  if(!c)return;
  if(L.startsWith('!')){c.lines.push(L.slice(1).trim());return;}
  if(L.startsWith('rows:')){c.rows=L.slice(5).split('|').map(x=>{const [k,l]=x.split('=');return {k:k.trim(),l:(l||k).trim()};});return;}
  if(L==='##.'){grp=null;return;}
  if(L.startsWith('##')){const [t,sub]=L.slice(2).split('|');grp={t:t.trim(),sub:(sub||'').trim(),start:c.cols.length,span:0};c.groups.push(grp);return;}
  if(L.startsWith('#')){const m=splitMeta(L.slice(1));const [t,sub]=m.s.split('|');col={t:t.trim(),sub:(sub||'').trim(),k:m.k,src:m.src,cells:{},grp};if(grp)grp.span++;c.cols.push(col);if(m.src)c.lecs.add(m.src);return;}
  const mm=L.match(/^([A-Z]+):\s*(.*)$/);
  if(mm&&col){const boxes=mm[2].split(/\s;;\s/).map(parseBox);boxes.forEach(b=>b.src&&c.lecs.add(b.src));col.cells[mm[1]]=boxes;}
 });
 return out;
}
const ROWKIND=k=>/^(TELL|HOW|LAB|STORY|FOUND|TIME|CSF|USE)$/.test(k)?'tell':/^(AVOID|TRAP|LIMIT|NOT|WATCH)$/.test(k)?'avoid':/^(DO|CHOOSE|TREAT|WEAR|NEXT|ACT)$/.test(k)?'do':/^(WORRY)$/.test(k)?'warn':'info';
function boxHTML(b,here,cs){
 const sl=b.src&&b.src!==cs&&BY[b.src]?`<a class="fsrc" href="#${b.src}" title="From: ${esc(BY[b.src].title)}">${esc(BY[b.src].title)}</a>`:'';
 return `<div class="bx${b.k?' fk':''}${here&&b.src===here?' fhere':''}">${b.t&&b.t!=='—'?`<b class="bxt">${esc(b.t)}</b>`:''}${b.b.length?`<ul>${b.b.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}${b.k?'<span class="bxstar" title="Tested on past exams">★</span>':''}${sl?`<span class="fmeta">${sl}</span>`:''}</div>`;
}
function flowCard(c,i,here){
 const N=c.cols.length,R=c.rows.length,hasG=c.groups.length>0;
 const rowStart=hasG?4:3;let h='';
 h+=`<div class="slbus" style="grid-row:1;grid-column:2/-1"></div>`;
 c.cols.forEach((col,ci)=>{
  const gc=ci+2,cc='c'+(ci%7);
  if(hasG){const g=c.groups.find(g=>g.start===ci);if(g)h+=`<div class="slgrp" style="grid-row:2;grid-column:${gc}/span ${g.span}"><b>${esc(g.t)}</b>${g.sub?`<span>${esc(g.sub)}</span>`:''}</div>`;else if(!col.grp)h+=`<div class="slgrp blank" style="grid-row:2;grid-column:${gc}"></div>`;}
  h+=`<div class="slch ${cc}${col.k?' fk':''}${here&&col.src===here?' fhere':''}" style="grid-row:${rowStart-1};grid-column:${gc}"><b>${esc(col.t)}</b>${col.sub?`<span>${esc(col.sub)}</span>`:''}${col.src&&BY[col.src]?`<a class="slsrc" href="#${col.src}">${esc(BY[col.src].title)}</a>`:''}</div>`;
  let prev=true;
  c.rows.forEach((r,ri)=>{
   const bx=col.cells[r.k];const last=ri===R-1;
   h+=`<div class="slc ${cc} r-${ROWKIND(r.k)}${bx?(prev?' arr':''):' empty'}${last?' last':''}" data-row="${esc(r.l)}" style="grid-row:${rowStart+ri};grid-column:${gc}">${bx?`<span class="rowtag">${esc(r.l)}</span>`:''}${bx?(bx.length>1?`<div class="split">${bx.map(b=>boxHTML(b,here,col.src)).join('')}</div>`:boxHTML(bx[0],here,col.src)):''}</div>`;
   if(bx)prev=true;
  });
 });
 c.rows.forEach((r,ri)=>{h+=`<div class="slrl r-${ROWKIND(r.k)}" style="grid-row:${rowStart+ri};grid-column:1"><span>${esc(r.l)}</span></div>`;});
 return `<section class="sl card"><div class="slhd"><b>${esc(c.t)}</b>${c.lines.map(x=>`<span>${esc(x)}</span>`).join('')}</div><div class="slwrap"><div class="slg" style="--n:${N};grid-template-columns:34px repeat(${N},minmax(${N>5?172:190}px,1fr))">${h}</div></div></section>`;
}
const FHELP=`<p class="small fhelp">Each chart starts with a dark summary box: the overall logic and key rules. Every <b>column</b> is one branch of the decision. The <b>row labels</b> on the left are the questions every column answers, top to bottom. <span class="lgd tell">Blue</span> = how you tell, <span class="lgd do">green</span> = what to do, <span class="lgd avoid">red</span> = traps to avoid. <span class="fstar">★</span> = on past exams. Each column header links to its main lecture; grey tags mark boxes from a different lecture. Dotted words = tap for a definition.</p>`;
function fitTrees(root){requestAnimationFrame(()=>root.querySelectorAll('.slwrap').forEach(t=>{if(t.scrollWidth>t.clientWidth+4){if(!t.previousElementSibling||!t.previousElementSibling.classList.contains('fscroll')){const h=document.createElement('p');h.className='fscroll';h.textContent='↔ Wide chart: scroll sideways to see every column.';t.before(h);}}}));}
function flows(p,l){
 if(!l.maps.length){p.innerHTML='<p class="note">This lecture isn\'t part of a concept flowchart yet.</p>';return;}
 p.innerHTML=`<p class="lead">Flowcharts here are organised by <b>concept</b>, not by lecture, so you can see how this lecture connects to the rest of the block. Steps from <b>this lecture</b> are outlined in colour.</p>`+FHELP+
  l.maps.map(m=>{const fs=m.flows.filter(f=>f.lecs.has(l.id));return `<div class="mapgrp"><div class="maph"><div><span class="kick">Concept</span><h2>${esc(m.title)}</h2><p>${esc(m.blurb)}</p></div><a class="btn" href="#map-${m.id}">Open the whole concept (${m.flows.length} charts) →</a></div>${fs.map((f,i)=>flowCard(f,i,l.id)).join('')}</div>`;}).join('')+
  `<div class="endbox"><b>Can you redraw these from memory?</b><span>Cover a chart, sketch it on paper, then compare. That's the fastest way to organise this in your head.</span><div class="row"><a class="btn" href="#flowcharts">All concept flowcharts</a><button class="btn saf" data-jump="quiz">Quiz yourself →</button></div></div>`;
 glossify(p,'.bx, .slhd span, .maph p');fitTrees(p);
 p.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>{curTab=b.dataset.jump;main.querySelectorAll('.tabs button').forEach(x=>x.classList.toggle('on',x.dataset.t===curTab));pane(l);$('.tabs').scrollIntoView({behavior:'smooth'});});
}
function viewMaps(){
 main.innerHTML=`<div class="crumb"><a href="#home">Home</a> › Flowcharts</div><div class="lh"><h1>Concept flowcharts</h1><div class="meta"><span>${MAPS.length} concepts · ${MAPS.reduce((a,m)=>a+m.flows.length,0)} charts</span><span>Organised by how you'd think about a patient, not by lecture</span></div></div>
 <p class="lead">Use these to organise the whole block in your head. Each concept pulls steps from several lectures; the tags on each step show where it came from.</p>
 <div class="mapgrid">${MAPS.map(m=>`<a class="card mapc" href="#map-${m.id}"><span class="kick">${m.flows.length} charts · ${m.lecs.size} lectures</span><h3>${esc(m.title)}</h3><p>${esc(m.blurb)}</p></a>`).join('')}</div>`;
}
function viewMap(m){
 const i=MAPS.indexOf(m),prev=MAPS[i-1],next=MAPS[i+1];
 main.classList.add('wide');main.innerHTML=`<div class="crumb"><a href="#home">Home</a> › <a href="#flowcharts">Flowcharts</a> › ${esc(m.title)}</div><div class="lh"><h1>${esc(m.title)}</h1><div class="meta"><span>${m.flows.length} charts</span><span>Draws on: ${[...m.lecs].filter(x=>BY[x]).map(x=>`<a href="#${x}">${esc(BY[x].title)}</a>`).join(', ')}</span></div></div>
 <p class="lead">${esc(m.blurb)}</p>${FHELP}<nav class="toc card"><b>Charts in this concept</b><ol>${m.flows.map((f,k)=>`<li><a href="#" data-fk="${k}">${esc(f.t)}</a></li>`).join('')}</ol></nav>
 ${m.flows.map((f,k)=>`<div id="mf${k}">${flowCard(f,k,null)}</div>`).join('')}
 <div class="pn">${prev?`<a class="btn" href="#map-${prev.id}">← ${esc(prev.title)}</a>`:'<span></span>'}${next?`<a class="btn" href="#map-${next.id}">${esc(next.title)} →</a>`:''}</div>`;
 glossify(main,'.bx, .slhd span, .lead');fitTrees(main);
 main.querySelectorAll('[data-fk]').forEach(a=>a.onclick=e=>{e.preventDefault();document.getElementById('mf'+a.dataset.fk).scrollIntoView({behavior:'smooth'});});
}
/* ---------- glossary ---------- */
const GL=new Map();const GLT=[];
(B4.gloss||[]).forEach(([t,d,al])=>{const e={t,d};[t,...(al||[])].forEach(x=>{GL.set(x.toLowerCase(),e);GLT.push(x);});});
GLT.sort((a,b)=>b.length-a.length);
const reEsc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const isAcr=x=>/^[A-Z0-9₂+\-−()]+$/.test(x)&&x.length<=6;
const GRE_I=new RegExp('(?<![\\w-])('+GLT.filter(x=>!isAcr(x)).map(reEsc).join('|')+')(?![\\w-])','gi');
const GRE_S=new RegExp('(?<![\\w-])('+GLT.filter(isAcr).map(reEsc).join('|')+')(?![\\w-])','g');
function glossify(root,sel){
 root.querySelectorAll(sel).forEach(box=>{
  const seen=new Set();
  const w=document.createTreeWalker(box,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest('a,button,.gl,h3,summary,.fstar,.yl,script,style,svg,.lfigs')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
  const nodes=[];while(w.nextNode())nodes.push(w.currentNode);
  nodes.forEach(tn=>{
   const txt=tn.nodeValue;const hits=[];
   for(const re of [GRE_I,GRE_S]){re.lastIndex=0;let m;while((m=re.exec(txt))){hits.push([m.index,m[0]]);}}
   if(!hits.length)return;
   hits.sort((a,b)=>a[0]-b[0]||b[1].length-a[1].length);
   const frag=document.createDocumentFragment();let pos=0,used=false;
   hits.forEach(([i,w])=>{
    if(i<pos)return;const e=GL.get(w.toLowerCase());if(!e||seen.has(e.t))return;seen.add(e.t);
    frag.append(txt.slice(pos,i));const b=document.createElement('button');b.className='gl';b.type='button';b.dataset.g=e.t;b.textContent=w;frag.append(b);pos=i+w.length;used=true;
   });
   if(!used)return;frag.append(txt.slice(pos));tn.replaceWith(frag);
  });
 });
}
const pop=document.createElement('div');pop.className='glpop';pop.setAttribute('role','tooltip');document.body.appendChild(pop);
function showGl(b){const e=GL.get(b.dataset.g.toLowerCase());if(!e)return;pop.innerHTML=`<b>${esc(e.t)}</b><span>${esc(e.d)}</span><a href="#glossary">Open glossary →</a>`;pop.classList.add('on');
 const r=b.getBoundingClientRect(),pw=Math.min(340,innerWidth-24);pop.style.width=pw+'px';let x=r.left+r.width/2-pw/2;x=Math.max(12,Math.min(x,innerWidth-pw-12));
 const below=r.bottom+8+pop.offsetHeight<innerHeight;pop.style.left=x+'px';pop.style.top=(below?r.bottom+8:r.top-8-pop.offsetHeight)+'px';}
document.addEventListener('click',e=>{const b=e.target.closest('.gl');if(b){e.preventDefault();showGl(b);return;}if(!e.target.closest('.glpop'))pop.classList.remove('on');});
document.addEventListener('mouseover',e=>{const b=e.target.closest('.gl');if(b&&matchMedia('(hover:hover)').matches)showGl(b);});
document.addEventListener('mouseout',e=>{const b=e.target.closest('.gl');if(b&&matchMedia('(hover:hover)').matches&&!e.relatedTarget?.closest?.('.glpop'))pop.classList.remove('on');});
addEventListener('scroll',()=>pop.classList.remove('on'),{passive:true});
function viewGlossary(){
 const items=[...new Map((B4.gloss||[]).map(g=>[g[0],g])).values()].sort((a,b)=>a[0].localeCompare(b[0],undefined,{sensitivity:'base'}));
 const L=[...new Set(items.map(g=>g[0][0].toUpperCase().replace(/[^A-Z]/,'#')))];
 main.innerHTML=`<div class="crumb"><a href="#home">Home</a> › Glossary</div><div class="lh"><h1>Glossary</h1><div class="meta"><span>${items.length} terms in plain English</span></div></div>
 <input class="glf" id="glf" placeholder="Filter terms…" aria-label="Filter glossary"><nav class="gll">${L.map(c=>`<a href="#" data-l="${c}">${c}</a>`).join('')}</nav>
 <dl class="gld">${items.map(([t,d,al])=>`<div data-k="${esc((t+' '+(al||[]).join(' ')+' '+d).toLowerCase())}" data-l="${t[0].toUpperCase().replace(/[^A-Z]/,'#')}"><dt>${esc(t)}${al&&al.length?` <span class="small">(${esc(al.slice(0,3).join(', '))})</span>`:''}</dt><dd>${esc(d)}</dd></div>`).join('')}</dl>`;
 $('#glf').oninput=e=>{const v=e.target.value.toLowerCase();main.querySelectorAll('.gld>div').forEach(x=>x.hidden=v&&!x.dataset.k.includes(v));};
 main.querySelectorAll('[data-l]').forEach(a=>{if(a.tagName==='A')a.onclick=ev=>{ev.preventDefault();const t=main.querySelector(`.gld>div[data-l="${a.dataset.l}"]`);t&&t.scrollIntoView({behavior:'smooth'});};});
}
function route(){
 const id=(location.hash||'#home').slice(1);
 keyH=null;closeSide();stopAllViz();main.classList.remove('wide');
 if(BY[id]){main.dataset.wk=BY[id].week.n;viewLecture(BY[id]);drawSide(id);
  if(pendingSec>-1){const s=document.getElementById(id+'-s'+pendingSec);pendingSec=-1;if(s){if(getComputedStyle(s).display==='none')setHY(false);const s2=document.getElementById(s.id);s2.open=true;setTimeout(()=>{s2.scrollIntoView({block:'start'});s2.classList.add('flash');},30);return;}}
 }
 else if(WK[id]){main.dataset.wk=WK[id].n;viewWeek(WK[id]);drawSide(id);}
 else if(id==='glossary'){delete main.dataset.wk;viewGlossary();drawSide('glossary');}
 else if(id==='flowcharts'){delete main.dataset.wk;viewMaps();drawSide('flowcharts');}
 else if(id.startsWith('map-')&&MAPS.find(m=>'map-'+m.id===id)){delete main.dataset.wk;viewMap(MAPS.find(m=>'map-'+m.id===id));drawSide('flowcharts');}
 else{delete main.dataset.wk;viewHome();drawSide('home');}
 scrollTo(0,0);
}
let st;$('#q').addEventListener('input',e=>{clearTimeout(st);const v=e.target.value.trim();st=setTimeout(()=>{if(v.length>=2){keyH=null;viewSearch(v);}else if(!v)route();},180);});
const closeSide=()=>{side.classList.remove('open');$('#bd').classList.remove('open');};
$('#menu').onclick=()=>{side.classList.toggle('open');$('#bd').classList.toggle('open');};
$('#bd').onclick=closeSide;
window.addEventListener('hashchange',route);
const hdr=$('.top');const setTH=()=>document.documentElement.style.setProperty('--th',hdr.offsetHeight+'px');
const hro=new ResizeObserver(setTH);hro.observe(hdr);setTH();
setHY(S.set.hy);setRC(S.set.rc);
route();
function figHTML(lid,t){const fs=(B4.figs&&B4.figs[lid]&&B4.figs[lid][t])||[];if(!fs.length)return '';
return `<div class="lfigs n${Math.min(fs.length,3)}"><div class="lfhd">From the lecture</div>${fs.map(g=>`<figure class="lfig"><button class="lfbtn" data-full="${g.f}" aria-label="Enlarge: ${esc(g.c)}"><img loading="lazy" src="${g.f}" alt="${esc(g.c)}"></button><figcaption>${esc(g.c)}<span>${esc(g.s)}</span></figcaption></figure>`).join('')}</div>`;}
document.addEventListener('click',e=>{const b=e.target.closest('.lfbtn');if(b){const f=b.closest('.lfig');const d=document.createElement('div');d.className='lbox';d.innerHTML=`<figure><img src="${b.dataset.full}" alt=""><figcaption>${f.querySelector('figcaption').innerHTML}</figcaption></figure><button class="lbx" aria-label="Close">✕</button>`;document.body.appendChild(d);document.body.style.overflow='hidden';return;}
const lb=e.target.closest('.lbox');if(lb&&!e.target.closest('.lbox img')){lb.remove();document.body.style.overflow='';}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const lb=document.querySelector('.lbox');if(lb){lb.remove();document.body.style.overflow='';}}});
}
