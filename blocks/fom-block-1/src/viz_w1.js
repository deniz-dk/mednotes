/* ================= WEEK 1 VISUALS: the physician's tasks ================= */
Object.assign(VTXT,{
w1pretest:['Same test, different patient: pre-test probability and PPV','Pick a patient (or drag the pre-test slider), then move the cut-off. The curves show test results in people without (green) and with (red) the disease; the bar shows who is behind the positive results.','When few patients have the disease, most positive results come from the large healthy group, so a positive test is often a false positive: low pre-test probability means low PPV. Ask "how will this change my management?" before ordering.'],
w1rose:['Truncate the tail or shift the curve: Rose\'s two strategies','Pick a strategy. Grey is the population before; the coloured curve is after. The tiles show who has to change and what the slide says the community gains.','The high-risk strategy finds and treats the tail (above about 140 mmHg). The population strategy moves everyone a little: a 5 mmHg fall in average systolic BP cuts stroke deaths by 14%, yet each person gains little (the prevention paradox).'],
w1fourp:['Build Ms. AB\'s 4P matrix','Tap a fact from the case, then tap the cell where it belongs. Some facts fit more than one cell. "Show slide answer" fills in the grid from the slide.','Predisposing = why me (past vulnerability), precipitating = why now (the trigger), perpetuating = why it continues (keeps it going), protective = what can I rely on (strengths), each split into biological, psychological and social.'],
w1models:['Four models of the physician-patient relationship','Tap a model to see how it treats the patient\'s values, the doctor\'s duty, autonomy and the doctor\'s role. Then try "Which model?" below.','Informative = technical expert, interpretive = counsellor, deliberative = friend or teacher, paternalistic = guardian. Only in the paternalistic model does the doctor decide regardless of the patient\'s current preferences.'],
w1delib:['From intuition to deliberation: the six-step framework','Compare the two routes from a moral dilemma to a judgment. On the deliberative route, step through the six stages with Back and Next.','Intuition jumps to a judgment and finds reasons afterwards (fast but error prone). Deliberation works through recognition, designation and evaluation (identify the problem), then clarification, determination and implementation (resolve the dilemma).']
});
SIDE.add('w1models');SIDE.add('w1delib');

/* ---- shared: normal curve helpers ---- */
const W1N={
 pdf:(x,m,s)=>Math.exp(-((x-m)**2)/(2*s*s))/(s*Math.sqrt(2*Math.PI)),
 cdf:(x,m,s)=>{const z=(x-m)/(s*Math.SQRT2),t=1/(1+0.3275911*Math.abs(z));
  const y=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-0.284496736)*t+0.254829592)*t*Math.exp(-z*z);
  return 0.5*(1+(z<0?-y:y));}
};

/* ---- Pre-test probability and PPV ---- */
V.w1pretest=el=>{
 const b=frame(el,{t:'Same test, different patient: pre-test probability and PPV'});
 const MH=0.36,MD=0.64,SD=0.11;
 const PRE=[['Very low risk',2],['Some clues',20],['High suspicion',60]];
 let p=2,cut=0.5;
 b.innerHTML=pills(PRE.map(x=>x[0]),0)+`<svg viewBox="0 0 480 250" class="vz"></svg>
 <div><label class="small" style="display:block;margin-top:4px">Pre-test probability: <b class="pv"></b>%</label><input type="range" min="1" max="90" step="1" value="${p}" class="rng2 rp" aria-label="Pre-test probability"><label class="small" style="display:block">Cut-off: <b class="cv"></b> (results above it are called positive)</label><input type="range" min="0.2" max="0.8" step="0.01" value="${cut}" class="rng2 rc" aria-label="Cut-off"></div>
 <div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const X=v=>30+v*430,Y0=150;
 const area=(m,w,sc,a,z,fill,op)=>{ // filled region under a weighted curve between a and z
  let d=`M${X(a)} ${Y0}`;for(let v=a;v<=z+1e-9;v+=0.005)d+=` L${X(v).toFixed(1)} ${(Y0-w*W1N.pdf(v,m,SD)*sc).toFixed(1)}`;
  return `<path d="${d} L${X(z)} ${Y0} Z" fill="${fill}" opacity="${op}" class="tr"/>`;};
 const line=(m,w,sc,col)=>{let d='';for(let v=0;v<=1.0001;v+=0.005)d+=(d?' L':'M')+X(v).toFixed(1)+' '+(Y0-w*W1N.pdf(v,m,SD)*sc).toFixed(1);return `<path d="${d}" fill="none" stroke="${col}" stroke-width="2"/>`;};
 const draw=()=>{
  const q=p/100,pk=W1N.pdf(0,0,SD),sc=118/(Math.max(q,1-q)*pk);
  const tp=1000*q*(1-W1N.cdf(cut,MD,SD)),fn=1000*q-tp,fp=1000*(1-q)*(1-W1N.cdf(cut,MH,SD)),tn=1000*(1-q)-fp;
  const ppv=tp+fp>0?tp/(tp+fp):0;
  b.querySelector('.pv').textContent=p;b.querySelector('.cv').textContent=cut.toFixed(2);
  setPills(b.querySelector('.pills'),PRE.findIndex(x=>x[1]===p));
  let g='';
  g+=area(MH,1-q,sc,0,cut,'var(--ok)',.28)+area(MH,1-q,sc,cut,1,'var(--saf)',.75);
  g+=area(MD,q,sc,cut,1,'var(--bad)',.55)+area(MD,q,sc,0,cut,'var(--vio)',.75);
  g+=line(MH,1-q,sc,'var(--ok)')+line(MD,q,sc,'var(--bad)');
  g+=`<line x1="30" x2="460" y1="${Y0}" y2="${Y0}" stroke="var(--line)" stroke-width="2"/>`;
  [0,0.5,1].forEach(v=>{g+=T(X(v),Y0+14,v.toFixed(1),{a:'middle',s:10.5,c:'var(--mute)'});});
  g+=T(245,Y0+28,'test result',{a:'middle',s:11,c:'var(--mute)'});
  g+=`<line x1="${X(cut)}" x2="${X(cut)}" y1="14" y2="${Y0}" stroke="var(--ink)" stroke-width="2" stroke-dasharray="5 4"/>`+T(X(cut),10,'cut-off',{a:'middle',s:11,w:700});
  g+=T(X(cut)-6,28,'← negative',{a:'end',s:11,c:'var(--mute)'})+T(X(cut)+6,28,'positive →',{s:11,c:'var(--mute)'});
  g+=T(X(MH),Y0-(1-q)*pk*sc-6,`no disease (${1000-Math.round(q*1000)})`,{a:'middle',s:11,w:700,c:'var(--ok)',h:1});
  g+=T(X(MD),Math.min(Y0-q*pk*sc-6,Y0-14),`disease (${Math.round(q*1000)})`,{a:'middle',s:11,w:700,c:'var(--bad)',h:1});
  // positives bar
  const pos=tp+fp,bx=30,bw=430,by=200;
  g+=T(30,by-8,`Of 1000 patients, ${Math.round(pos)} test positive:`,{s:12,w:700});
  g+=`<rect x="${bx}" y="${by}" width="${bw}" height="22" rx="6" fill="var(--panel)" stroke="var(--line)"/>`;
  if(pos>0){const wt=bw*tp/pos;
   g+=`<rect x="${bx}" y="${by}" width="${wt}" height="22" fill="var(--bad)" class="tr"/><rect x="${bx+wt}" y="${by}" width="${bw-wt}" height="22" fill="var(--saf)" class="tr"/>`;
   if(wt>70)g+=T(bx+wt/2,by+15,`${Math.round(tp)} true +`,{a:'middle',s:11,w:800,c:'#fff'});
   if(bw-wt>70)g+=T(bx+wt+(bw-wt)/2,by+15,`${Math.round(fp)} false +`,{a:'middle',s:11,w:800,c:'#fff'});}
  g+=T(460,by+40,`PPV ${Math.round(ppv*100)}%`,{a:'end',s:13,w:800,c:ppv<0.5?'var(--bad)':'var(--ok)'});
  g+=T(30,by+40,'Illustrative numbers',{s:10.5,c:'var(--mute)'});
  sv.innerHTML=g;
  const verdict=ppv<0.3?'Most positives are <b>false positives</b>: the result would worry the patient and lead to more tests rather than answer the question.':ppv<0.7?'A positive result is a coin toss or a little better.':'A positive result is now usually right.';
  info.innerHTML=`<b>Pre-test probability ${p}%: PPV ${Math.round(ppv*100)}%.</b> Of ${Math.round(tp+fp)} positive results, ${Math.round(tp)} are true and ${Math.round(fp)} are false. ${verdict}<div class="rx">Missed (false negatives): ${Math.round(fn)} of ${Math.round(q*1000)} with disease. Lower the cut-off to miss fewer, and watch the false positives grow.</div>`;
 };
 b.querySelectorAll('.pills .pill').forEach(x=>x.onclick=()=>{p=PRE[+x.dataset.i][1];b.querySelector('.rp').value=p;draw();});
 b.querySelector('.rp').oninput=e=>{p=+e.target.value;draw();};
 b.querySelector('.rc').oninput=e=>{cut=+e.target.value;draw();};
 draw();
};

/* ---- Rose: high-risk vs population strategy ---- */
V.w1rose=el=>{
 const b=frame(el,{t:'Truncate the tail or shift the curve: Rose\'s two strategies'});
 const M0=132,S=17,CUT=140;
 const MODES=[
  {n:'Before',d:0},{n:'High-risk strategy',d:0,hr:1},{n:'Population: −2 mmHg',d:2,m:['−6%','−4%','−3%']},{n:'−3 mmHg',d:3,m:['−8%','−5%','−4%']},{n:'−5 mmHg',d:5,m:['−14%','−9%','−7%']}];
 let k=1;
 b.innerHTML=pills(MODES.map(x=>x.n),k)+`<svg viewBox="0 0 480 230" class="vz"></svg><div class="tiles" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:6px"></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),tiles=b.querySelector('.tiles'),info=b.querySelector('.vinfo');
 const X=v=>30+(v-80)/120*430,Y0=170,SC=120/W1N.pdf(0,0,S);
 const curve=(m,a,z)=>{let d='';for(let v=a;v<=z+1e-9;v+=1)d+=(d?' L':'M')+X(v).toFixed(1)+' '+(Y0-W1N.pdf(v,m,S)*SC).toFixed(1);return d;};
 const draw=()=>{
  const md=MODES[k],m1=M0-md.d;let g='';
  setPills(b.querySelector('.pills'),k);
  // before (grey)
  g+=`<path d="${curve(M0,80,200)} L${X(200)} ${Y0} L${X(80)} ${Y0} Z" fill="var(--sla-bg)" opacity=".7"/><path d="${curve(M0,80,200)}" fill="none" stroke="var(--sla)" stroke-width="2"/>`;
  if(md.hr){
   g+=`<path d="${curve(M0,CUT,200)} L${X(200)} ${Y0} L${X(CUT)} ${Y0} Z" fill="var(--bad)" opacity=".55" class="tr"/>`;
   g+=`<path d="${curve(M0,80,CUT)}" fill="none" stroke="var(--vio)" stroke-width="3"/>`;
   g+=T(X(165),Y0-46,'high-risk individuals',{a:'middle',s:11.5,w:800,c:'var(--bad)',h:1})+T(X(165),Y0-32,'identified and treated',{a:'middle',s:11,c:'var(--bad)',h:1});
  }else if(md.d){
   g+=`<path d="${curve(m1,80,200)}" fill="none" stroke="var(--vio)" stroke-width="3" class="tr"/>`;
   g+=`<path d="${curve(m1,CUT,200)} L${X(200)} ${Y0} L${X(CUT)} ${Y0} Z" fill="var(--vio)" opacity=".3"/>`;
   g+=`<path d="M${X(M0)} 40 H${X(m1)-2}" stroke="var(--vio)" stroke-width="2.5"/><path d="M${X(m1)-2} 40 l7 -5 v10 z" fill="var(--vio)"/>`+T(X(M0)+6,36,`shift the distribution ${md.d} mmHg`,{s:11.5,w:800,c:'var(--vio)'});
  }
  g+=`<line x1="${X(CUT)}" x2="${X(CUT)}" y1="52" y2="${Y0}" stroke="var(--bad)" stroke-width="2" stroke-dasharray="${md.hr?'':'5 4'}"/>`+T(X(CUT)+4,64,'140',{s:11,w:700,c:'var(--bad)'});
  g+=`<line x1="30" x2="460" y1="${Y0}" y2="${Y0}" stroke="var(--line)" stroke-width="2"/>`;
  [80,100,120,140,160,180,200].forEach(v=>{g+=T(X(v),Y0+15,v,{a:'middle',s:10.5,c:'var(--mute)'});});
  g+=T(245,Y0+30,'systolic BP (mmHg)',{a:'middle',s:11,c:'var(--mute)'});
  g+=T(30,Y0+50,'Illustrative population; mortality figures are the slide\'s (Hypertension 2006)',{s:10.5,c:'var(--mute)'});
  sv.innerHTML=g;
  const above0=1-W1N.cdf(CUT,M0,S),above1=md.hr?0:1-W1N.cdf(CUT,m1,S);
  const tile=(h,v,c)=>`<div style="background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:8px 10px"><div class="small" style="color:var(--mute)">${h}</div><div style="font:800 15px 'Inter Tight';color:${c||'var(--ink)'}">${v}</div></div>`;
  const who=k===0?'nobody':md.hr?`~${Math.round(above0*100)}% (the tail)`:'everyone';
  tiles.innerHTML=tile('Who has to change',who,md.hr?'var(--bad)':md.d?'var(--vio)':'')+tile('Above 140 mmHg',`${Math.round(above1*100)}%`+(k?` (was ${Math.round(above0*100)}%)`:''))+tile('Stroke / CHD / total deaths',md.m?md.m.join(' / '):md.hr?'not given on slide':'baseline',md.m?'var(--ok)':'');
  info.innerHTML=k===0?'<b>Before:</b> the whole population has its own spread of systolic BP. Rose\'s point: London civil servants and Kenyan nomads differ because the <b>whole curve</b> sits in a different place, not just the tail.'
   :md.hr?'<b>High-risk strategy</b> (the traditional medical approach): find the susceptible individuals and protect them, <b>truncating</b> the tail. It suits the individual, motivates patient and doctor, and is cost-effective, but it is palliative and temporary, medicalises prevention and leaves incidence in everyone else untouched.<div class="rx">Limited potential for the population: incidence in everyone below the line is untouched.</div>'
   :`<b>Population strategy</b> (the public health approach): control the causes of incidence so the <b>whole distribution shifts</b> ${md.d} mmHg. Nobody notices much, yet stroke deaths fall ${md.m[0].slice(1)}.<div class="rx">Prevention paradox: many must change, only a few benefit, and you can't predict who, yet the community gains a lot.</div>`;
 };
 b.querySelectorAll('.pills .pill').forEach(x=>x.onclick=()=>{k=+x.dataset.i;draw();});
 draw();
};

/* ---- 4P matrix for Ms. AB ---- */
V.w1fourp=el=>{
 const b=frame(el,{t:'Build Ms. AB\'s 4P matrix'});
 const R=[['Predisposing','Why me?'],['Precipitating','Why now?'],['Perpetuating','Why does it continue?'],['Protective','What can I rely on?']];
 const C=['Biological','Psychological','Social'];
 const ANS=[ // the slide's answer grid
  ['Genetic vulnerability, antenatal exposure, birth complications, traumatic brain injury','Attachment style, personality, isolation, insecurities, fear of abandonment','Domestic violence, poverty, unstable home life, divorce'],
  ['Poor sleep, substance use','Recent loss, stress, re-experienced abandonment fears','Loss of home, loss of relationship, financial stress'],
  ['Poor response to medication, chronic illness (pain)','Personality traits, coping, sense of self, others and the world','Poor finances, ongoing transition, grief'],
  ['Diet, sleep, genes, resilience','Insightful','Community, family and faith support']];
 const F=[
  ['Family history of anxiety and depression',[[0,0]],'Genetic vulnerability: inherited, present long before the illness.'],
  ['Mother used substances in pregnancy',[[0,0]],'Antenatal exposure: a biological vulnerability from before birth.'],
  ['NICU stay for a few weeks',[[0,0]],'Birth complications: biological and predisposing.'],
  ['Multiple hockey concussions',[[0,0]],'Traumatic brain injury: a past biological vulnerability.'],
  ['Parents separated at 3; raised by a single mother',[[0,2]],'Divorce and an unstable home life: a predisposing social factor.'],
  ['Bullied in elementary school',[[0,1],[0,2]],'An adverse childhood event, long before this episode, so predisposing (the slide lists adverse childhood events as predisposing; its grid does not place bullying in a column).'],
  ['Relationship break-up 5 months ago',[[1,1],[1,2]],'The trigger: recent loss (psychological) and loss of the relationship (social).'],
  ['Alcohol use up in the last month',[[1,0]],'Substance use as a trigger: precipitating, biological.'],
  ['Quit university; financial stress',[[1,2],[2,2]],'Financial stress triggered this episode; ongoing poor finances and transition keep it going.'],
  ['Poor response to 6 months of antidepressants',[[2,0]],'Poor response to medication keeps the illness going: perpetuating, biological.'],
  ['Chronic back pain since a car accident at 15',[[2,0]],'Chronic illness (pain) is a current factor that keeps her unwell: perpetuating, biological.'],
  ['Very insightful',[[3,1]],'Insight is her psychological strength: protective.'],
  ['Supportive grandparents',[[3,2]],'Family support: protective, social.'],
  ['Supportive GP',[[3,2]],'Support from her community and care team: protective, social.']];
 let sel=null,placed={},reveal=false,msg='Tap a fact, then a cell.';
 b.innerHTML=`<div class="facts" style="display:flex;flex-wrap:wrap;gap:5px"></div><div class="grid" style="margin-top:8px;overflow-x:auto"></div><div class="vctl"><button class="pill rv">Show slide answer</button><button class="pill rs">Reset</button></div><div class="vinfo"></div>`;
 const fx=b.querySelector('.facts'),gr=b.querySelector('.grid'),info=b.querySelector('.vinfo');
 const draw=()=>{
  fx.innerHTML=F.map((f,i)=>placed[i]!=null?'':`<button class="pill ${sel===i?'on':''}" data-i="${i}" style="border-radius:10px;font-size:12.5px;padding:5px 10px;min-height:32px">${f[0]}</button>`).join('')||'<span class="small">All facts placed.</span>';
  fx.querySelectorAll('.pill').forEach(x=>x.onclick=()=>{sel=+x.dataset.i;msg=`<b>${F[sel][0]}</b>: where does it go?`;draw();});
  let h=`<table class="tbl" style="font-size:12.5px;margin:0"><tr><th></th>${C.map(c=>`<th>${c}</th>`).join('')}</tr>`;
  R.forEach((r,ri)=>{h+=`<tr><td><b>${r[0]}</b><br><span class="small">${r[1]}</span></td>`;
   C.forEach((c,ci)=>{const here=Object.keys(placed).filter(i=>placed[i][0]===ri&&placed[i][1]===ci).map(i=>`<div style="background:var(--ok-bg);border-radius:6px;padding:2px 6px;margin:2px 0">${F[i][0]}</div>`).join('');
    h+=`<td class="cell" data-r="${ri}" data-c="${ci}" style="cursor:${sel!=null?'pointer':'default'};vertical-align:top;min-width:96px;${sel!=null?'outline:1px dashed var(--vio);outline-offset:-3px':''}">${here}${reveal?`<div class="small" style="color:var(--mute)">${ANS[ri][ci]}</div>`:''}</td>`;});
   h+='</tr>';});
  gr.innerHTML=h+'</table>';
  gr.querySelectorAll('.cell').forEach(td=>td.onclick=()=>{if(sel==null)return;const r=+td.dataset.r,c=+td.dataset.c,f=F[sel];
   if(f[1].some(([a,z])=>a===r&&z===c)){placed[sel]=[r,c];msg=`<b>Yes: ${R[r][0].toLowerCase()}, ${C[c].toLowerCase()}.</b> ${f[2]}`;sel=null;}
   else msg=`<b>Not ${R[r][0].toLowerCase()} / ${C[c].toLowerCase()}.</b> Ask: ${f[1][0][0]===0?'is it from her past, making her vulnerable (why me)?':f[1][0][0]===1?'did it set off this episode (why now)?':f[1][0][0]===2?'is it keeping the illness going (why does it continue)?':'is it a strength she can rely on?'}`;
   draw();});
  const n=Object.keys(placed).length;
  info.innerHTML=`${msg}<div class="rx">${n} of ${F.length} facts placed.</div>`;
 };
 b.querySelector('.rv').onclick=e=>{reveal=!reveal;e.target.classList.toggle('on',reveal);e.target.textContent=reveal?'Hide slide answer':'Show slide answer';draw();};
 b.querySelector('.rs').onclick=()=>{placed={};sel=null;msg='Tap a fact, then a cell.';draw();};
 draw();
};

/* ---- Four models of the physician-patient relationship ---- */
V.w1models=el=>{
 const b=frame(el,{t:'Four models of the physician-patient relationship'});
 const M=[
  {n:'Informative',r:'Competent technical expert',v:'Defined, fixed and known to the patient',o:'Provide the relevant facts; implement the intervention the patient selects',a:'Choice of, and control over, medical care',c:'var(--sky)'},
  {n:'Interpretive',r:'Counsellor or advisor',v:'Inchoate and conflicting, needing elucidation',o:'Elucidate and interpret the patient\'s values; inform; implement the patient\'s choice',a:'Self-understanding relevant to medical care',c:'var(--ok)'},
  {n:'Deliberative',r:'Friend or teacher',v:'Open to development and revision through moral discussion',o:'Articulate and persuade toward the most admirable values; inform; implement the patient\'s choice',a:'Moral self-development relevant to medical care',c:'var(--saf)'},
  {n:'Paternalistic',r:'Guardian',v:'Objective and shared by physician and patient',o:'Promote the patient\'s well-being regardless of current preferences',a:'Assenting to objective values',c:'var(--bad)'}];
 const Q=[
  ['The doctor lays out the facts on each option, offers no view, and does whichever the patient picks.',0],
  ['The patient is torn between what they value. The doctor helps them work out what matters most, then carries out their choice.',1],
  ['The doctor argues that one option reflects the more admirable values and tries to persuade, but carries out the patient\'s own decision.',2],
  ['The doctor decides what is best for the patient, whatever the patient currently prefers.',3],
  ['The doctor acts like a teacher, inviting moral discussion so the patient\'s values can develop.',2],
  ['The doctor treats the right values as objective and shared, and expects the patient to assent.',3],
  ['The doctor\'s aim is the patient\'s self-understanding; the doctor acts as a counsellor.',1],
  ['Autonomy here means choice and control: the doctor is a competent technical expert.',0]];
 let m=0,qi=0,ans=null;
 b.innerHTML=pills(M.map(x=>x.n),m)+`<svg viewBox="0 0 480 120" class="vz"></svg><div class="quiz" style="background:var(--soft);border-radius:12px;padding:10px 12px;margin-top:6px"></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),qz=b.querySelector('.quiz'),info=b.querySelector('.vinfo'),mp=b.querySelector('.pills');
 const drawQ=()=>{const q=Q[qi];
  qz.innerHTML=`<b style="font:800 13px 'Inter Tight'">Which model? (${qi+1}/${Q.length})</b><p style="margin:4px 0 6px">${q[0]}</p><div style="display:flex;flex-wrap:wrap;gap:5px">${M.map((x,i)=>`<button class="pill ${ans===i?'on':''}" data-i="${i}" style="font-size:12.5px;min-height:32px;padding:4px 11px">${x.n}</button>`).join('')}<button class="pill nx" style="font-size:12.5px;min-height:32px;padding:4px 11px">Next ›</button></div>${ans!=null?`<p class="small" style="margin:6px 0 0;color:${ans===q[1]?'var(--ok)':'var(--bad)'};font-weight:700">${ans===q[1]?'Correct: ':'No, it is '}${M[q[1]].n} (${M[q[1]].r.toLowerCase()}).</p>`:''}`;
  qz.querySelectorAll('.pill[data-i]').forEach(x=>x.onclick=()=>{ans=+x.dataset.i;m=Q[qi][1];draw();});
  qz.querySelector('.nx').onclick=()=>{qi=(qi+1)%Q.length;ans=null;drawQ();};};
 const draw=()=>{
  setPills(mp,m);
  let g=T(30,16,'patient\'s values drive the decision',{s:11,c:'var(--mute)'})+T(450,16,'physician\'s view drives it',{a:'end',s:11,c:'var(--mute)'});
  g+=`<defs><linearGradient id="w1mg" x1="0" x2="1"><stop offset="0" stop-color="var(--sky)"/><stop offset="1" stop-color="var(--bad)"/></linearGradient></defs><rect x="30" y="26" width="420" height="10" rx="5" fill="url(#w1mg)" opacity=".45"/>`;
  M.forEach((x,i)=>{const cx=60+i*120,on=i===m;
   g+=`<circle cx="${cx}" cy="31" r="${on?10:6}" fill="${x.c}" stroke="var(--panel)" stroke-width="2" class="tr"/>`;
   g+=`<rect x="${cx-55}" y="50" width="110" height="56" rx="12" fill="${on?x.c:'var(--panel)'}" stroke="${x.c}" stroke-width="2" class="tr"/>`;
   g+=T(cx,72,x.n,{a:'middle',s:12.5,w:800,c:on?'#fff':'var(--ink)'})+T(cx,90,x.r.replace('Competent technical expert','Technical expert').replace('Counsellor or advisor','Counsellor').replace('Friend or teacher','Friend / teacher'),{a:'middle',s:11,w:600,c:on?'#fff':'var(--mute)'});});
  sv.innerHTML=g;
  const x=M[m];
  info.innerHTML=`<b style="color:${x.c}">${x.n}: ${x.r.toLowerCase()}</b><div style="margin-top:4px"><b>Patient's values:</b> ${x.v}.</div><div><b>Physician's obligation:</b> ${x.o}.</div><div><b>Autonomy means:</b> ${x.a}.</div><div class="rx">${m<3?'The patient\'s own choice is implemented.':'The only model in which the doctor decides regardless of the patient\'s current preferences.'}</div>`;
  drawQ();
 };
 mp.querySelectorAll('.pill').forEach(x=>x.onclick=()=>{m=+x.dataset.i;draw();});
 draw();
};

/* ---- Intuition vs deliberation, and the six-step framework ---- */
V.w1delib=el=>{
 const b=frame(el,{t:'From intuition to deliberation: the six-step framework'});
 const S=[
  {n:'Recognition',d:'Gather and manage the appropriate data, considering the relevant values.',q:'What are the facts ("is"), and whose values ("ought") are in play: personal, professional, organizational, patient/family, community?'},
  {n:'Designation',d:'Clarify the goals and describe the ethical conflict.',q:'What are we trying to achieve, and what pulls against what? Slide example: a family should be told of a serious condition vs the patient\'s autonomy and privacy.'},
  {n:'Evaluation',d:'Explain why this problem exists, distinguish the cause, and highlight the ethical issues.',q:'Why has this become a dilemma, and which ethical issues does it raise?'},
  {n:'Clarification',d:'Evaluate the feasible options and identify the implications.',q:'What can realistically be done, and what follows from each option? Theories are lenses here: consequences (utilitarianism), duties (deontology), balancing principles (principlism).'},
  {n:'Determination',d:'Decide the "best" solution to the problem.',q:'Which option is best justified, and can you explain why?'},
  {n:'Implementation',d:'Take action, with an established evaluation process.',q:'Who does what, and how will you check whether it worked?'}];
 let route=1,st=0;
 b.innerHTML=pills(['Intuition','Deliberation'],route)+`<svg viewBox="0 0 480 232" class="vz"></svg><div class="vctl st"></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),ctl=b.querySelector('.st'),info=b.querySelector('.vinfo'),rp=b.querySelector('.pills');
 const chev=(x,y,w,txt,fill,tc)=>`<path d="M${x} ${y} h${w-12} l12 16 l-12 16 h${-(w-12)} l12 -16 z" fill="${fill}" class="tr"/>`+T(x+w/2+4,y+20,txt,{a:'middle',s:11.5,w:800,c:tc||'#fff'});
 const draw=()=>{
  setPills(rp,route);
  let g='';
  if(!route){
   g+=chev(20,30,140,'Moral dilemma','var(--sla)')+chev(166,30,140,'Moral judgment','var(--bad)')+chev(312,30,150,'Reasons afterwards','var(--saf)');
   g+=T(20,92,'Social intuitionism: the judgment comes first;',{s:12,w:700})+T(20,108,'reasoning ("rationalism") is built to defend it.',{s:12,w:700});
   ['Fast','Unconscious','Automatic','Error prone'].forEach((w,i)=>{g+=`<rect x="${20+i*112}" y="132" width="104" height="30" rx="15" fill="var(--bad-bg)" stroke="var(--bad)"/>`+T(72+i*112,151,w,{a:'middle',s:12,w:700,c:'var(--bad)'});});
   g+=T(20,190,'Heuristics like this suit everyday decisions.',{s:11.5,c:'var(--mute)'});
   ctl.innerHTML='';
  }else{
   g+=chev(10,8,120,'Moral dilemma','var(--sla)')+chev(136,8,190,'Rational deliberation','var(--vio)')+chev(332,8,138,'Moral judgment','var(--ok)');
   [['Identify the problem',0],['Resolve the dilemma',3]].forEach(([lab,o],r)=>{const y=62+r*88;
    g+=T(14,y-10,lab,{s:11.5,w:800,c:'var(--mute)'});
    for(let j=0;j<3;j++){const i=o+j,cx=60+j*150,on=i===st,done=i<st;
     if(j<2)g+=`<path d="M${cx+34} ${y+18} H${cx+112}" stroke="var(--line)" stroke-width="2"/><path d="M${cx+112} ${y+18} l-7 -5 v10 z" fill="var(--line)"/>`;
     g+=`<circle cx="${cx}" cy="${y+18}" r="${on?22:18}" fill="${on?'var(--vio)':done?'var(--vio-bg)':'var(--panel)'}" stroke="var(--vio)" stroke-width="2" class="tr"/>`+T(cx,y+23,i+1,{a:'middle',s:14,w:800,c:on?'#fff':'var(--vio)'});
     g+=T(cx+28,y+48,S[i].n,{a:'middle',s:11.5,w:on?800:600,c:on?'var(--vio)':'var(--ink)',h:1});}});
   g+=`<path d="M394 80 C450 80 450 124 360 124 H100 C60 124 60 132 60 144" stroke="var(--line)" stroke-width="1.5" fill="none" stroke-dasharray="4 4"/>`;
   g+=T(20,224,'Slow, conscious, effortful, reliable: for complex decisions.',{s:11.5,c:'var(--mute)'});
   ctl.innerHTML=`<button class="pill bk">‹ Back</button>${S.map((x,i)=>`<button class="pill ${i===st?'on':''}" data-s="${i}">${i+1}</button>`).join('')}<button class="pill nx">Next ›</button>`;
   ctl.querySelector('.bk').onclick=()=>{st=Math.max(0,st-1);draw();};
   ctl.querySelector('.nx').onclick=()=>{st=Math.min(5,st+1);draw();};
   ctl.querySelectorAll('[data-s]').forEach(x=>x.onclick=()=>{st=+x.dataset.s;draw();});
  }
  sv.innerHTML=g;
  info.innerHTML=route?`<b>Step ${st+1}, ${S[st].n}</b> (${st<3?'identify the problem':'resolve the dilemma'}): ${S[st].d}<div class="rx">Ask: ${S[st].q}</div>`
   :'<b>Intuition:</b> a moral dilemma triggers a gut moral judgment, and the reasons are found afterwards. Morals work this way: personal, intuitive and hard to argue or debate.<div class="rx">Ethics is the rational, deliberative alternative: switch to Deliberation.</div>';
 };
 rp.querySelectorAll('.pill').forEach(x=>x.onclick=()=>{route=+x.dataset.i;draw();});
 draw();
};

VMAPX['w1-dx']=Object.assign(VMAPX['w1-dx']||{},{'Pre-test probability and predictive value':['w1pretest']});
VMAPX['w1-pophealth']=Object.assign(VMAPX['w1-pophealth']||{},{'High-risk vs population strategy':['w1rose']});
VMAPX['w1-bps']=Object.assign(VMAPX['w1-bps']||{},{'Worked case: Ms. AB':['w1fourp']});
VMAPX['w1-ethics']=Object.assign(VMAPX['w1-ethics']||{},{'Four models of the physician-patient relationship':['w1models'],'A six-step ethical decision-making framework':['w1delib']});
