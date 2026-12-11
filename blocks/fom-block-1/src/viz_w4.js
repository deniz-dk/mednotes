/* ================= WEEK 4 VISUALS: children, teens and immunity ================= */
Object.assign(VTXT,{
w4adhd:['Does this child meet DSM-5 criteria for ADHD?','Pick Jack, Jill or Jamie from the lecture, or set your own child with the sliders and boxes. Each row lights green when its criterion is met.','All five criteria must be met: at least 6 symptoms in a domain for more than 6 months beyond developmental level (A), some before age 12 (B), in 2 or more settings (C), with clear impairment (D), not better explained by something else (E). Symptoms in one setting only, or without impairment, is not ADHD.'],
w4herd:['Herd immunity threshold and R0','Pick a disease from the lecture table or drag R0. Then set vaccine coverage, and how well the vaccine works, to see whether the population crosses the threshold.','The more transmissible the disease (higher R0), the larger the share of people who must be immune: threshold = 1 − 1/R0. A vaccine that is not 100% effective pushes the coverage needed higher still, which is why measles (R0 12–18) needs at least 95% coverage.'],
w4psconj:['Polysaccharide versus conjugate vaccine','Choose the vaccine type and the age of the person. Follow the path from the vaccine to the B cell and see what comes out.','A plain polysaccharide cross-links B-cell receptors without T-cell help: mostly IgM and IgG2, no memory, and no useful response under age 2. Linking it to a carrier protein lets the B cell present peptides to helper T cells, giving class-switched IgG, memory B cells, booster responses and herd immunity.'],
w4pep:['Post-exposure prophylaxis: vaccine or immunoglobulin?','Choose the disease, then the exposed person, then drag the days since exposure. The box shows what the lecture recommends and whether the window is still open.','Vaccine (active) is preferred when the person can safely receive it and the window is open: measles within 72 hours, varicella within 3–5 days, hepatitis A within 2 weeks. Immunoglobulin (passive) is for people who cannot be vaccinated or respond poorly, within its own window: measles 6 days, varicella 96 hours, hepatitis A 2 weeks.']
});
SIDE.add('w4adhd');SIDE.add('w4pep');

/* ---- ADHD criteria checker ---- */
V.w4adhd=el=>{
 const b=frame(el,{t:'Does this child meet DSM-5 criteria for ADHD?'});
 const PRE=[
  {n:'Jack, 10',ia:9,hi:0,mo:12,on:1,st:1,im:1,ex:0,x:'Jack shows every inattentive symptom, but only at school; he is fine at home and with his baseball coaches. One setting does not meet criterion C. Think about the school environment (bullying), anxiety away from home, or a specific learning disorder.'},
  {n:'Jill, 9',ia:0,hi:9,mo:12,on:1,st:1,im:1,ex:0,x:'Jill\'s mother endorses all 9 hyperactive-impulsive symptoms at home, but the teacher\'s SNAP-IV and report cards show none. One setting is insufficient: explore other settings, home stressors, structure and the parent-child relationship.'},
  {n:'Jamie, 13',ia:7,hi:7,mo:24,on:1,st:2,im:1,ex:0,x:'Jamie has had more than 6 symptoms in both domains for 2 years, starting in kindergarten, at home and at school, with impairment and a normal medical history: ADHD, combined presentation.'},
  {n:'Your own child',ia:6,hi:3,mo:8,on:1,st:2,im:0,ex:0,x:''}];
 let p=0,s=Object.assign({},PRE[0]);
 b.innerHTML=pills(PRE.map(x=>x.n),p,'sm')+`<svg viewBox="0 0 480 236" class="vz"></svg>
 <div><label class="small" style="display:block;margin-top:4px">Inattentive symptoms: <b class="v1"></b> of 9</label><input type="range" min="0" max="9" step="1" class="rng2 r1" aria-label="Number of inattentive symptoms">
 <label class="small" style="display:block">Hyperactive-impulsive symptoms: <b class="v2"></b> of 9</label><input type="range" min="0" max="9" step="1" class="rng2 r2" aria-label="Number of hyperactive-impulsive symptoms">
 <label class="small" style="display:block">Duration: <b class="v3"></b> months</label><input type="range" min="1" max="36" step="1" class="rng2 r3" aria-label="Duration of symptoms in months">
 <label class="small" style="display:block">Settings with symptoms: <b class="v4"></b></label><input type="range" min="1" max="3" step="1" class="rng2 r4" aria-label="Number of settings with symptoms">
 <label class="small" style="display:block"><input type="checkbox" class="c1"> Some symptoms before age 12</label>
 <label class="small" style="display:block"><input type="checkbox" class="c2"> Clear impairment of social, school or work function</label>
 <label class="small" style="display:block"><input type="checkbox" class="c3"> Better explained by another condition</label></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo'),q=c=>b.querySelector(c);
 const sync=()=>{q('.r1').value=s.ia;q('.r2').value=s.hi;q('.r3').value=s.mo;q('.r4').value=s.st;q('.c1').checked=!!s.on;q('.c2').checked=!!s.im;q('.c3').checked=!!s.ex;};
 const draw=()=>{
  setPills(b.querySelector('.pills'),p);
  q('.v1').textContent=s.ia;q('.v2').textContent=s.hi;q('.v3').textContent=s.mo;q('.v4').textContent=s.st===3?'3 or more':s.st;
  const ina=s.ia>=6,hyp=s.hi>=6;
  const rows=[
   ['A','≥6 symptoms in a domain for >6 months',(ina||hyp)&&s.mo>6,`inattentive ${s.ia}, hyperactive-impulsive ${s.hi}; ${s.mo} months`],
   ['B','Some symptoms before age 12',!!s.on,s.on?'yes':'no'],
   ['C','Present in 2 or more settings',s.st>=2,s.st+(s.st===1?' setting':' settings')],
   ['D','Clear functional impairment',!!s.im,s.im?'yes':'no'],
   ['E','Not better explained by another condition',!s.ex,s.ex?'another cause fits better':'no better explanation']];
  let g='';
  rows.forEach((r,i)=>{const y=14+i*40,c=r[2]?'var(--ok)':'var(--bad)',bg=r[2]?'var(--ok-bg)':'var(--bad-bg)';
   g+=`<rect x="8" y="${y}" width="464" height="32" rx="7" fill="${bg}" stroke="${c}" class="tr"/>`;
   g+=`<circle cx="28" cy="${y+16}" r="11" fill="${c}"/>`+T(28,y+20,r[0],{a:'middle',s:12,w:800,c:'var(--panel)'});
   g+=T(48,y+14,r[1],{s:11.5,w:700})+T(48,y+27,r[3],{s:10.5,c:'var(--mute)'});
   g+=T(462,y+21,r[2]?'met':'not met',{a:'end',s:11.5,w:800,c:c});});
  const all=rows.every(r=>r[2]);
  const pres=ina&&hyp?'combined':ina?'predominantly inattentive':'predominantly hyperactive-impulsive';
  g+=T(240,228,all?'Meets criteria: ADHD, '+pres+' presentation':'Does not meet criteria',{a:'middle',s:13,w:800,c:all?'var(--ok)':'var(--bad)'});
  sv.innerHTML=g;
  const miss=rows.filter(r=>!r[2]).map(r=>r[0]);
  let t=all?`All five criteria are met: <b>ADHD, ${pres} presentation</b>.`:`Criteria not met: <b>${miss.join(', ')}</b>.`;
  if(!s.im&&rows[0][2]&&s.st>=2)t+=' Without impairment there is no diagnosis, however many symptoms.';
  if(s.st===1&&(ina||hyp))t+=' Symptoms in one setting only point to something about that setting.';
  info.innerHTML=(PRE[p].x&&p<3?PRE[p].x+'<div class="rx">'+t+'</div>':t)+'<div class="rx">Before diagnosing, rule out mimics: sleep apnea, absence seizures, thyroid disease, anemia, hearing or vision loss, drugs, trauma, anxiety, autism, intellectual or learning disability, depression.</div>';};
 const custom=()=>{if(p<3){p=3;}draw();};
 q('.r1').oninput=e=>{s.ia=+e.target.value;custom();};
 q('.r2').oninput=e=>{s.hi=+e.target.value;custom();};
 q('.r3').oninput=e=>{s.mo=+e.target.value;custom();};
 q('.r4').oninput=e=>{s.st=+e.target.value;custom();};
 q('.c1').onchange=e=>{s.on=e.target.checked?1:0;custom();};
 q('.c2').onchange=e=>{s.im=e.target.checked?1:0;custom();};
 q('.c3').onchange=e=>{s.ex=e.target.checked?1:0;custom();};
 b.querySelectorAll('.pills .pill').forEach(x=>x.onclick=()=>{p=+x.dataset.i;if(p<3)s=Object.assign({},PRE[p]);sync();draw();});
 sync();draw();
};

/* ---- Herd immunity threshold vs R0 ---- */
V.w4herd=el=>{
 const b=frame(el,{t:'Herd immunity threshold and R0'});
 const DIS=[['Measles',15,'12–18'],['Chickenpox',11,'10–12'],['Polio',11,'10–12'],['HIV/AIDS',3.5,'2–5'],['Common cold',2.5,'2–3'],['Ebola',1.7,'1.56–1.9'],['SARS',0.6,'0.19–1.08'],['MERS',0.55,'0.3–0.8']];
 let d=0,r0=15,cov=90,eff=100;
 b.innerHTML=pills(DIS.map(x=>x[0]),d,'sm')+`<svg viewBox="0 0 480 220" class="vz"></svg>
 <div><label class="small" style="display:block;margin-top:4px">R0: <b class="vr"></b></label><input type="range" min="0.5" max="20" step="0.1" value="${r0}" class="rng2 rr" aria-label="Basic reproduction number">
 <label class="small" style="display:block">Vaccine coverage: <b class="vc"></b>%</label><input type="range" min="0" max="100" step="1" value="${cov}" class="rng2 rc" aria-label="Vaccine coverage percent">
 <label class="small" style="display:block">Vaccine effectiveness (assumed): <b class="ve"></b>%</label><input type="range" min="50" max="100" step="1" value="${eff}" class="rng2 re" aria-label="Vaccine effectiveness percent"></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const X=r=>50+r/20*410,Y=f=>190-f*170;
 const th=r=>r<=1?0:1-1/r;
 const draw=()=>{
  setPills(b.querySelector('.pills'),d);
  b.querySelector('.vr').textContent=r0.toFixed(1);b.querySelector('.vc').textContent=cov;b.querySelector('.ve').textContent=eff;
  let g='';
  [0,.25,.5,.75,1].forEach(f=>{g+=`<line x1="50" x2="460" y1="${Y(f)}" y2="${Y(f)}" stroke="var(--line)"/>`+T(44,Y(f)+4,Math.round(f*100)+'%',{a:'end',s:10,c:'var(--mute)'});});
  [0,5,10,15,20].forEach(r=>{g+=T(X(r),206,r,{a:'middle',s:10,c:'var(--mute)'});});
  g+=T(255,218,'R0 (basic reproduction number)',{a:'middle',s:10.5,c:'var(--mute)'});
  let pth='';for(let r=0.5;r<=20.01;r+=0.1)pth+=(pth?'L':'M')+X(r).toFixed(1)+' '+Y(th(r)).toFixed(1);
  g+=`<path d="${pth}" fill="none" stroke="var(--vio)" stroke-width="2.5"/>`+T(X(19.5),Y(th(19.5))-8,'threshold = 1 − 1/R0',{a:'end',s:10.5,w:700,c:'var(--vio)'});
  DIS.forEach((x,i)=>{g+=`<circle cx="${X(x[1])}" cy="${Y(th(x[1]))}" r="${i===d?6:3.5}" fill="${i===d?'var(--saf)':'var(--mute)'}"/>`;});
  const imm=cov/100*eff/100,t=th(r0),ok=imm>=t;
  g+=`<line x1="50" x2="460" y1="${Y(imm)}" y2="${Y(imm)}" stroke="${ok?'var(--ok)':'var(--bad)'}" stroke-width="2" stroke-dasharray="5 4"/>`+T(56,Y(imm)-5,'immune share '+Math.round(imm*100)+'%',{s:10.5,w:800,c:ok?'var(--ok)':'var(--bad)',h:1});
  g+=`<line x1="${X(r0)}" x2="${X(r0)}" y1="20" y2="190" stroke="var(--saf)" stroke-width="1.5"/>`+`<circle cx="${X(r0)}" cy="${Y(t)}" r="6" fill="none" stroke="var(--saf)" stroke-width="2.5"/>`;
  sv.innerHTML=g;
  const need=t/(eff/100);
  const dd=DIS.find(x=>Math.abs(x[1]-r0)<0.05);
  let s=(dd?`<b>${dd[0]}</b>: median R0 ${dd[2]} (lecture table). `:'')+`At R0 ${r0.toFixed(1)}, about <b>${Math.round(t*100)}%</b> of people must be immune.`;
  s+=r0<=1?' With R0 at or below 1, each case infects fewer than one other person, so outbreaks die out on their own.':need>1?` With a vaccine ${eff}% effective, even 100% coverage can't reach the threshold.`:` With a vaccine ${eff}% effective, coverage must be at least <b>${Math.ceil(need*100)}%</b>.`;
  s+=ok?' <span style="color:var(--ok)"><b>This population is above the threshold.</b></span>':' <span style="color:var(--bad)"><b>This population is below the threshold: outbreaks can spread.</b></span>';
  info.innerHTML=s+'<div class="rx">Lecture quiz: polio and chickenpox need similar coverage (similar R0); an HIV vaccine would not need the highest coverage (lower R0 than measles); Ebola could be controlled well below 95%. Measles needs at least 95%.</div>';};
 b.querySelector('.rr').oninput=e=>{r0=+e.target.value;d=DIS.findIndex(x=>Math.abs(x[1]-r0)<0.05);draw();};
 b.querySelector('.rc').oninput=e=>{cov=+e.target.value;draw();};
 b.querySelector('.re').oninput=e=>{eff=+e.target.value;draw();};
 b.querySelectorAll('.pills .pill').forEach(x=>x.onclick=()=>{d=+x.dataset.i;r0=DIS[d][1];b.querySelector('.rr').value=r0;draw();});
 draw();
};

/* ---- Polysaccharide vs conjugate ---- */
V.w4psconj=el=>{
 const b=frame(el,{t:'Polysaccharide versus conjugate vaccine'});
 let k=0,age=0;
 b.innerHTML=pills(['Polysaccharide (e.g. Pneu-P-23)','Conjugate (e.g. Hib, Pneu-C-20)'],k,'sm')+`<div class="vctl">`+pills(['Infant under 2','Age 2 and older'],age,'sm ag')+`</div><svg viewBox="0 0 480 220" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const box=(x,y,w,h,t,c,bg,on,sub)=>`<g class="tr" opacity="${on?1:.22}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${bg}" stroke="${c}" stroke-width="1.5"/>`+T(x+w/2,y+(sub?h/2-2:h/2+4),t,{a:'middle',s:11.5,w:800,c:c})+(sub?T(x+w/2,y+h/2+12,sub,{a:'middle',s:10,c:'var(--mute)'}):'')+`</g>`;
 const ar=(x1,y1,x2,y2,on)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--mute)" stroke-width="2" opacity="${on?1:.22}" marker-end="url(#w4ah)"/>`;
 const draw=()=>{
  const PP=b.querySelectorAll('.pills');setPills(PP[0],k);setPills(PP[1],age);
  const conj=k===1,inf=age===0,ok=conj||!inf;
  let g=`<defs><marker id="w4ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--mute)"/></marker></defs>`;
  g+=box(10,20,120,46,conj?'PS + carrier protein':'Polysaccharide','var(--vio)','var(--vio-bg)',1,conj?'conjugate':'capsule sugar only');
  g+=ar(130,43,170,43,1);
  g+=box(172,20,130,46,'B cell','var(--sky)','var(--sky-bg)',1,conj?'takes up, presents carrier':'BCR cross-linking');
  g+=ar(237,66,237,96,conj);
  g+=box(160,98,154,44,'Helper T cell','var(--saf)','var(--saf-bg)',conj,conj?'CD40L, cytokines (MHC II)':'not recruited');
  g+=ar(302,43,340,43,ok);
  g+=box(342,10,128,40,'Plasma cells','var(--ok)','var(--ok-bg)',ok,conj?'IgG (class-switched)':'IgM, IgG2');
  g+=ar(314,120,340,120,conj);
  g+=box(342,98,128,44,'Memory B cells','var(--ok)','var(--ok-bg)',conj,conj?'boosters work':'none; pool depleted');
  g+=box(342,58,128,32,'Herd immunity','var(--ok)','var(--ok-bg)',conj,'');
  if(!ok)g+=T(240,176,'Under age 2: no useful antibody response',{a:'middle',s:13,w:800,c:'var(--bad)'});
  else g+=T(240,176,conj?'T-dependent: works in infants, memory, boosters, less carriage':'T-independent: short-lived IgM/IgG2, no memory',{a:'middle',s:12.5,w:800,c:conj?'var(--ok)':'var(--iod)'});
  g+=T(240,200,conj?'Examples: Hib, pneumococcal 15/20-valent, meningococcal C and ACYW':'Examples: pneumococcal 23-valent (being phased out), typhoid',{a:'middle',s:11,c:'var(--mute)'});
  sv.innerHTML=g;
  const rows=[['T-cell-dependent','No','Yes'],['Immune memory','No','Yes'],['Hyporesponsiveness','Yes','No'],['Booster effect','No','Yes'],['Persistent protection','No','Yes'],['Herd immunity','No','Yes'],['Reduces carriage','No','Yes']];
  info.innerHTML=(conj?'The B cell binds the polysaccharide, takes in the whole conjugate and shows carrier-protein peptides on MHC class II. Helper T cells answer with CD40L and cytokines: <b>class switching, affinity maturation, plasma cells and memory B cells</b>.':(inf?'Infants under 2 cannot mount a useful T-independent response to polysaccharide, which is why plain polysaccharide vaccines fail the children most at risk of meningitis.':'Cross-linked B-cell receptors drive plasma cells making <b>IgM and IgG2</b>, but no new memory B cells form and the memory pool is depleted, so later doses give weaker responses.'))
   +`<table class="tbl" style="margin-top:6px"><tr><th></th><th>PS</th><th>Conj.</th></tr>${rows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</table>`;};
 const P=b.querySelectorAll('.pills');
 P[0].querySelectorAll('.pill').forEach(x=>x.onclick=()=>{k=+x.dataset.i;draw();});
 P[1].querySelectorAll('.pill').forEach(x=>x.onclick=()=>{age=+x.dataset.i;draw();});
 draw();
};

/* ---- PEP decision helper ---- */
V.w4pep=el=>{
 const b=frame(el,{t:'Post-exposure prophylaxis: vaccine or immunoglobulin?'});
 // each host: [label, fn(days) -> [tone, headline, detail]]
 const OPEN='ok',LATE='bad',NONE='mute';
 const DZ=[
  {n:'Measles',max:10,note:'Exposure = same airspace (room, ward, class, home) as a case. Vaccine window 72 hours; IG window 6 days.',h:[
   ['Unvaccinated, healthy, 12 months or older',d=>d<=3?[OPEN,'MMR vaccine now','Within 72 hours, vaccine is the PEP for unvaccinated immunocompetent people.']:[LATE,'Past the 72-hour vaccine window','The NACI table still lists the MMR vaccine series for this group after 72 hours.']],
   ['Healthy infant 6–11 months',d=>d<=3?[OPEN,'MMR vaccine now','Healthy 6–11-month-olds can take vaccine if under 3 days (preferred).']:d<=6?[OPEN,'Immunoglobulin (IMIg 0.5 mL/kg)','4–6 days after exposure it is too late for vaccine; give IG.']:[LATE,'Past both windows','IG must be given within 6 days.']],
   ['Healthy infant under 6 months',d=>d<=6?[OPEN,'Immunoglobulin (IMIg 0.5 mL/kg)','Too young to vaccinate; IG within 6 days.']:[LATE,'Past the 6-day IG window','']],
   ['Immunosuppressed (any age)',d=>d<=6?[OPEN,'Immunoglobulin (IVIg 400 mg/kg or IMIg)','Can\'t receive live vaccine; IG gives immediate passive protection within 6 days.']:[LATE,'Past the 6-day IG window','']],
   ['Pregnant, not immune',d=>d<=6?[OPEN,'Immunoglobulin (IVIg 400 mg/kg or IMIg)','Live vaccine is contraindicated in pregnancy; IG within 6 days.']:[LATE,'Past the 6-day IG window','']],
   ['Immune (2 documented MMR doses)',d=>[NONE,'No intervention','Confirmed immunity needs no PEP.']]]},
  {n:'Varicella',max:10,note:'Exposure = same airspace as chickenpox or multidermatomal shingles, or direct contact with lesions. Vaccine window 3–5 days; VarIG window 96 hours.',h:[
   ['Not immune, healthy, over 1 year',d=>d<=5?[OPEN,'Varicella vaccine now','Vaccine PEP within 3–5 days for immunocompetent people over 1 year.']:[LATE,'Past the vaccine window','']],
   ['Immunosuppressed (e.g. transplant, steroids + JAK inhibitor)',d=>d<=4?[OPEN,'Varicella immunoglobulin (VarIG)','Give within 96 hours to prevent disseminated disease; contact their doctor.']:[LATE,'Past the 96-hour VarIG window','']],
   ['Neonate, mother not immune',d=>d<=4?[OPEN,'Varicella immunoglobulin (VarIG)','Neonates get VarIG within 96 hours unless the mother was immune after 28 weeks.']:[LATE,'Past the 96-hour VarIG window','']],
   ['Neonate, mother immune after 28 weeks',d=>[NONE,'No VarIG needed','Transferred maternal antibody protects.']],
   ['Pregnant, not immune',d=>d<=4?[OPEN,'Varicella immunoglobulin (VarIG)','Live vaccine is contraindicated in pregnancy; VarIG within 96 hours.']:[LATE,'Past the 96-hour VarIG window','']],
   ['Immune',d=>[NONE,'No intervention','']]]},
  {n:'Hepatitis A',max:21,note:'Spread by contact. Both vaccine and IG work only within 2 weeks of exposure.',h:[
   ['Healthy, 6 months to 40 years',d=>d<=14?[OPEN,'Hepatitis A vaccine','Vaccine PEP within 2 weeks for immunocompetent people 6 months and older.']:[LATE,'Past the 2-week window','']],
   ['Infant under 6 months',d=>d<=14?[OPEN,'Immunoglobulin','Too young for vaccine; IG within 2 weeks.']:[LATE,'Past the 2-week window','']],
   ['Over 40, chronic liver disease, or immunosuppressed',d=>d<=14?[OPEN,'Vaccine, with immunoglobulin','The lecture lists these groups for vaccine and for IG within 2 weeks.']:[LATE,'Past the 2-week window','']]]},
  {n:'Rabies',max:10,note:'Exposure = high-risk bite or scratch, or any bat exposure. The lecture gives no time cut-off: start as soon as possible.',h:[
   ['Never vaccinated',d=>[OPEN,'Vaccine (4-dose series) + rabies IG','Rabies IG is needed in unvaccinated people with a high-risk exposure.']],
   ['Never vaccinated, immunosuppressed',d=>[OPEN,'Vaccine (5 doses) + rabies IG','Add a 5th vaccine dose when immunosuppressed.']],
   ['Previously vaccinated',d=>[OPEN,'2 vaccine boosters, no IG','Rabies IG is not indicated after previous vaccination.']]]}];
 let z=0,h=0,days=2;
 b.innerHTML=pills(DZ.map(x=>x.n),z,'sm')+`<div class="vctl hostp"></div><svg viewBox="0 0 480 120" class="vz"></svg>
 <div><label class="small" style="display:block;margin-top:4px">Days since exposure: <b class="vd"></b></label><input type="range" min="0" max="21" step="1" value="${days}" class="rng2 rd" aria-label="Days since exposure"></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo'),hp=b.querySelector('.hostp'),rd=b.querySelector('.rd');
 const hosts=()=>{hp.innerHTML=pills(DZ[z].h.map(x=>x[0]),h,'sm');hp.querySelectorAll('.pill').forEach(x=>x.onclick=()=>{h=+x.dataset.i;draw();});};
 const draw=()=>{
  setPills(b.querySelector('.pills'),z);setPills(hp,h);
  const D=DZ[z];if(h>=D.h.length)h=0;rd.max=D.max;if(days>D.max)days=D.max;rd.value=days;
  b.querySelector('.vd').textContent=days+(days===1?' day':' days');
  const X=d=>30+d/D.max*420;
  const wins=z===0?[['Vaccine',3,'var(--ok)'],['IG',6,'var(--sky)']]:z===1?[['Vaccine',5,'var(--ok)'],['VarIG',4,'var(--sky)']]:z===2?[['Vaccine or IG',14,'var(--ok)']]:[];
  let g='';
  wins.forEach((w,i)=>{const y=14+i*28;g+=`<rect x="${X(0)}" y="${y}" width="${X(w[1])-X(0)}" height="20" rx="5" fill="${w[2]}" opacity=".3"/>`+T(X(0)+6,y+14,w[0]+' ≤ '+w[1]+(w[1]===4&&z===1?' days (96 h)':' days'),{s:11,w:800,c:w[2]});});
  if(!wins.length)g+=T(240,40,'No time cut-off given: start immediately',{a:'middle',s:12.5,w:800,c:'var(--saf)'});
  for(let d=0;d<=D.max;d+=(D.max>10?3:1))g+=T(X(d),86,d,{a:'middle',s:10,c:'var(--mute)'});
  g+=`<line x1="${X(0)}" x2="${X(D.max)}" y1="72" y2="72" stroke="var(--line)" stroke-width="2"/>`;
  g+=`<line x1="${X(days)}" x2="${X(days)}" y1="8" y2="76" stroke="var(--saf)" stroke-width="2.5"/>`+`<circle cx="${X(days)}" cy="72" r="6" fill="var(--saf)"/>`;
  g+=T(240,108,'days since exposure',{a:'middle',s:10.5,c:'var(--mute)'});
  sv.innerHTML=g;
  const r=D.h[h][1](days),col=r[0]===OPEN?'var(--ok)':r[0]===LATE?'var(--bad)':'var(--mute)';
  info.innerHTML=`<div style="font-weight:800;color:${col};font-size:1.05em">${r[1]}</div>${r[2]?'<p>'+r[2]+'</p>':''}<div class="rx">${D.note}</div>`;};
 b.querySelector('.pills').querySelectorAll('.pill').forEach(x=>x.onclick=()=>{z=+x.dataset.i;h=0;hosts();draw();});
 rd.oninput=e=>{days=+e.target.value;draw();};
 hosts();draw();
};

VMAPX['w4-adhd']=Object.assign(VMAPX['w4-adhd']||{},{'The DSM-5 criteria':['w4adhd']});
VMAPX['w4-vacc']=Object.assign(VMAPX['w4-vacc']||{},{'Herd immunity and R0':['w4herd'],'Polysaccharide versus conjugate vaccines':['w4psconj'],'Post-exposure prophylaxis: measles':['w4pep']});
