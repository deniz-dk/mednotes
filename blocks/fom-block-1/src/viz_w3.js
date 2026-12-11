/* ================= WEEK 3 VISUALS: genes, growth and nutrition ================= */
Object.assign(VTXT,{
w3dq:['Corrected age and the developmental quotient','Pick a case from the lectures, or drag the sliders: age now, gestational age at birth, and the developmental age the milestones fit. Watch which age the DQ divides by.','DQ = developmental age ÷ chronological age. For a baby born preterm, divide by the corrected age (chronological age minus the weeks born early) until 24 months. A DQ above 0.7 is typical; below 0.7 is a significant delay.'],
w3ped:['Three pedigrees, three patterns','Choose a pattern. Tap any person in the pedigree to see why they are shaded (or not).','Autosomal dominant: every generation, both sexes, male-to-male transmission. Autosomal recessive: one sibship of unaffected carrier parents, often with consanguinity. X-linked: affected males linked through carrier females, never male to male.'],
w3prenatal:['Prenatal screening and diagnosis by gestational week','Drag the gestational age and choose the risk level. Lit bars are the tests available that week; the box lists what each one offers.','Screening (eFTS 11–13+6 weeks, anatomy scan 18–20 weeks, NIPT after 9 weeks for higher risk) gives a risk; only fetal tissue (CVS 11–13 weeks, amniocentesis 15–20 weeks) gives a diagnosis.'],
w3tests:['Which test can see it?','Pick a finding. The marker shows its size on the resolution scale; the tiles show whether each test detects it.','Choose the test by the size of the change: karyotype for whole chromosomes and structure (>5 Mb), FISH for one region you already suspect, microarray for copy-number changes down to about 10 kb, QF-PCR for a fast count of 13, 18, 21, X and Y, and sequencing for single-base changes.'],
w3dri:['EAR and RDA: whose needs does an intake meet?','Drag the intake along the curve of individual requirements, or jump to a reference value. The shaded area is the share of people whose requirement is met.','Requirements vary between people in a roughly normal curve. The EAR is the median requirement (meets 50% of people); the RDA is EAR + 2 SD (meets about 97.5%), so it is the target used to judge an individual diet.']
});
SIDE.add('w3ped');SIDE.add('w3tests');

/* ---- Corrected age and DQ ---- */
V.w3dq=el=>{
 const b=frame(el,{t:'Corrected age and the developmental quotient'});
 const PRE=[
  {n:'George, 16 mo, term',ca:16,ga:40,da:9,x:'Pulls to stand and cruises, sits, pincer grasp, object permanence, consonant babble: developmental age about 9 months (8–10 acceptable). His ASQ-3 had four areas in the black zone: global developmental delay, refer.'},
  {n:'6 mo, born at 32 wk',ca:6,ga:32,da:4,x:'Meets the 4-month Nipissing items and only some 6-month ones. Born 8 weeks (2 months) early, so his corrected age is 4 months: on track and starting to catch up. Not worrying.'},
  {n:'3 mo, term (video)',ca:3,ga:40,da:2.5,x:'Head control, tracks, coos, hands mostly open: developmental age 2–3 months. On track.'}];
 let ca=16,ga=40,da=9,p=0;
 b.innerHTML=pills(PRE.map(x=>x.n),p,'sm')+`<svg viewBox="0 0 480 196" class="vz"></svg>
 <div><label class="small" style="display:block;margin-top:4px">Chronological age: <b class="cav"></b> months</label><input type="range" min="1" max="36" step="1" value="${ca}" class="rng2 rca" aria-label="Chronological age in months">
 <label class="small" style="display:block">Gestational age at birth: <b class="gav"></b> weeks</label><input type="range" min="24" max="40" step="1" value="${ga}" class="rng2 rga" aria-label="Gestational age at birth in weeks">
 <label class="small" style="display:block">Developmental age (milestones met): <b class="dav"></b> months</label><input type="range" min="0.5" max="36" step="0.5" value="${da}" class="rng2 rda" aria-label="Developmental age in months"></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const X=m=>40+m/36*420,G=q=>40+Math.min(q,1.5)/1.5*420;
 const draw=()=>{
  setPills(b.querySelector('.pills'),p);
  b.querySelector('.cav').textContent=ca;b.querySelector('.gav').textContent=ga;b.querySelector('.dav').textContent=da;
  const wp=40-ga,pre=ga<37,corr=pre&&ca<24,mp=wp/4,ref=corr?Math.max(0.5,ca-mp):ca,dq=da/ref,low=dq<0.7;
  let g=T(40,18,'Age in months',{s:12,w:700});
  g+=`<line x1="40" x2="460" y1="60" y2="60" stroke="var(--line)" stroke-width="3" stroke-linecap="round"/>`;
  for(let m=0;m<=36;m+=6)g+=`<line x1="${X(m)}" x2="${X(m)}" y1="55" y2="65" stroke="var(--mute)"/>`+T(X(m),80,m,{a:'middle',s:10.5,c:'var(--mute)'});
  g+=`<line x1="${X(24)}" x2="${X(24)}" y1="20" y2="66" stroke="var(--mute)" stroke-dasharray="3 3"/>`+T(X(24)+4,26,'24 mo: stop correcting',{s:10,c:'var(--mute)'});
  if(pre&&ca>mp)g+=`<rect x="${X(0)}" y="52" width="${X(mp)-X(0)}" height="16" rx="4" fill="var(--saf-bg)" stroke="var(--saf)"/>`+T(40,32,'shaded: born '+wp+' wk early',{s:10,w:700,c:'var(--saf)'});
  const mk=(m,lab,c,up)=>`<circle cx="${X(Math.min(36,m))}" cy="60" r="6.5" fill="${c}" stroke="var(--panel)" stroke-width="2" class="tr"/>`+T(X(Math.min(36,m)),up?44:98,lab,{a:'middle',s:11,w:800,c,h:1});
  g+=mk(ca,'CA '+ca,'var(--ink)',true);
  if(corr)g+=mk(ref,'corrected '+(Math.round(ref*10)/10),'var(--saf)',false);
  g+=`<path d="M${X(Math.min(36,da))} 112 l-6 -9 h12 z" fill="var(--vio)"/>`+T(X(Math.min(36,da)),124,'DA '+da,{a:'middle',s:11,w:800,c:'var(--vio)',h:1});
  // DQ gauge
  g+=T(40,148,'DQ = DA ÷ '+(corr?'corrected age':'CA'),{s:12,w:700})+T(460,148,'DQ '+dq.toFixed(2),{a:'end',s:13,w:800,c:low?'var(--bad)':'var(--ok)'});
  g+=`<rect x="40" y="158" width="420" height="16" rx="8" fill="var(--ok-bg)" stroke="var(--line)"/><rect x="40" y="158" width="${G(0.7)-40}" height="16" rx="8" fill="var(--bad-bg)"/>`;
  g+=`<rect x="40" y="161" width="${Math.max(4,G(dq)-40)}" height="10" rx="5" fill="${low?'var(--bad)':'var(--ok)'}" class="tr"/>`;
  g+=`<line x1="${G(0.7)}" x2="${G(0.7)}" y1="154" y2="178" stroke="var(--ink)" stroke-width="2"/>`+T(G(0.7),190,'0.7',{a:'middle',s:11,c:'var(--mute)'})+T(G(1),190,'1.0',{a:'middle',s:11,c:'var(--mute)'});
  sv.innerHTML=g;
  const how=corr?`Born at ${ga} weeks = ${wp} weeks (${mp} months) early. Corrected age = ${ca} − ${mp} = <b>${Math.round(ref*10)/10} months</b>. DQ = ${da} ÷ ${Math.round(ref*10)/10} = <b>${dq.toFixed(2)}</b>.`
   :pre?`Born at ${ga} weeks, but now ${ca} months old: past 24 months most preterm children have caught up, so use chronological age. DQ = ${da} ÷ ${ca} = <b>${dq.toFixed(2)}</b>.`
   :`${ga>=37?'Born at term: no correction.':''} DQ = ${da} ÷ ${ca} = <b>${dq.toFixed(2)}</b>.`;
  info.innerHTML=(p>=0?`<b>${PRE[p].n}:</b> ${PRE[p].x}<div style="margin-top:6px">${how}</div>`:how)+`<div class="rx">${low?'DQ below 0.7: significant delay. Confirm with a standardized screening tool and refer.':'DQ 0.7 or above: within the typical range. The DQ is only an estimate; confirm with a screening tool.'}</div>`;};
 const bind=(c,f)=>{b.querySelector(c).oninput=e=>{f(+e.target.value);p=-1;draw();};};
 bind('.rca',v=>ca=v);bind('.rga',v=>ga=v);bind('.rda',v=>da=v);
 b.querySelectorAll('.pills .pill').forEach(q=>q.onclick=()=>{p=+q.dataset.i;const P=PRE[p];ca=P.ca;ga=P.ga;da=P.da;
  b.querySelector('.rca').value=ca;b.querySelector('.rga').value=ga;b.querySelector('.rda').value=da;draw();});
 draw();
};

/* ---- Pedigree patterns ---- */
V.w3ped=el=>{
 const b=frame(el,{t:'Three pedigrees, three patterns'});
 const Y=[40,120,200];
 const PAT=[
  {n:'Autosomal dominant',
   P:[['a1',0,200,'m','A','Affected grandfather. He passes the variant to a son and a daughter.'],['a2',0,280,'f','N','Unaffected grandmother.'],
      ['b2',1,90,'m','A','Affected son of an affected father: male-to-male transmission, which rules out X-linked inheritance.'],['b1',1,150,'f','N','Unaffected spouse, from outside the family.'],
      ['b3',1,240,'f','N','Unaffected daughter: she did not inherit the variant.'],['b5',1,330,'m','N','Unaffected spouse.'],['b4',1,390,'f','A','Affected daughter: both sexes are affected about equally.'],
      ['c1',2,80,'m','A','Affected grandson: the condition appears in every generation (vertical pattern).'],['c2',2,160,'f','N','Unaffected granddaughter.'],
      ['c3',2,320,'f','A','Affected granddaughter, through her affected mother.'],['c4',2,400,'m','N','Unaffected grandson.']],
   C:[['a1','a2',['b2','b3','b4']],['b2','b1',['c1','c2']],['b5','b4',['c3','c4']]],
   clue:['Affected people in <b>every generation</b> (vertical)','Males and females affected about equally','All forms of transmission, including <b>male to male</b>','A single affected child of unaffected parents can be a new dominant variant'],
   risk:'Each child of an affected parent has a 1 in 2 chance of inheriting the variant.'},
  {n:'Autosomal recessive',
   P:[['a1',0,200,'m','C','Grandfather: an unaffected carrier. Carriers usually go unnoticed for generations.'],['a2',0,280,'f','N','Unaffected grandmother.'],
      ['b2',1,120,'m','C','Unaffected carrier son.'],['b1',1,180,'f','C','His partner is a relative (double line = consanguinity) and, like him, a carrier. Relatives are more likely to share the same variant.'],
      ['b4',1,300,'m','N','Unaffected spouse.'],['b3',1,360,'f','N','Unaffected daughter (her carrier status is unknown).'],
      ['c1',2,60,'m','N','Unaffected son.'],['c2',2,120,'f','A','Affected daughter: two copies, one from each carrier parent.'],['c3',2,180,'m','A','Affected son: affected children cluster in one sibship (horizontal pattern).'],['c4',2,240,'f','C','Unaffected carrier daughter.'],
      ['c5',2,310,'f','N','Unaffected cousin.'],['c6',2,370,'m','N','Unaffected cousin.']],
   C:[['a1','a2',['b2','b3']],['b2','b1',['c1','c2','c3','c4'],1],['b4','b3',['c5','c6']]],
   clue:['Affected people usually in <b>one sibship</b>, one generation (horizontal)','Males and females affected about equally','Parents are <b>unaffected carriers</b>','<b>Consanguinity</b> increases the number affected'],
   risk:'Each child of two carrier parents: 1 in 4 affected, 1 in 2 carrier.'},
  {n:'X-linked',
   P:[['a1',0,200,'m','A','Affected grandfather. He gives his X to every daughter and his Y to every son.'],['a2',0,280,'f','N','Unaffected grandmother.'],
      ['b1',1,40,'m','N','Unaffected spouse.'],['b2',1,100,'f','X','Obligate carrier: every daughter of an affected man carries his X. Usually unaffected, but skewed X-inactivation can make a carrier mildly or fully affected.'],
      ['b3',1,210,'m','N','Unaffected son: he received his father\'s Y, not the X. No male-to-male transmission.'],['b4',1,270,'f','N','Unaffected spouse.'],
      ['b6',1,380,'m','N','Unaffected spouse.'],['b5',1,440,'f','X','Obligate carrier daughter.'],
      ['c1',2,40,'f','N','Unaffected granddaughter.'],['c2',2,100,'m','A','Affected grandson: the condition passed from an affected man through his carrier daughter to her son.'],
      ['c3',2,210,'f','N','Unaffected: the son of an affected man cannot pass it on.'],['c4',2,270,'m','N','Unaffected: no male-to-male transmission.'],
      ['c5',2,380,'f','N','Unaffected granddaughter (she may be a carrier).'],['c6',2,440,'m','N','Unaffected grandson: a son of a carrier may or may not inherit her affected X.']],
   C:[['a1','a2',['b2','b3','b5']],['b1','b2',['c1','c2']],['b3','b4',['c3','c4']],['b6','b5',['c5','c6']]],
   clue:['Affected <b>males almost exclusively</b>','Passed from carrier females to sons','<b>No male-to-male transmission</b>','Carrier females may be mildly or fully affected (skewed X-inactivation)'],
   risk:'Each son of a carrier mother has a 1 in 2 chance of being affected; every daughter of an affected man is a carrier and none of his sons is affected.'}];
 let s=0,sel=null;
 b.innerHTML=pills(PAT.map(x=>x.n),s)+`<svg viewBox="0 0 480 262" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const sym=(q,on)=>{const [id,gn,x,sx,st]=q,y=Y[gn],sk=on?'var(--saf)':'var(--ink)',sw=on?3:1.6;let g='';
  const fill=st==='A'?'var(--vio)':'var(--panel)';
  if(sx==='m'){g+=`<rect x="${x-11}" y="${y-11}" width="22" height="22" fill="${fill}" stroke="${sk}" stroke-width="${sw}"/>`;if(st==='C')g+=`<rect x="${x}" y="${y-11}" width="11" height="22" fill="var(--vio)"/><rect x="${x-11}" y="${y-11}" width="22" height="22" fill="none" stroke="${sk}" stroke-width="${sw}"/>`;}
  else{g+=`<circle cx="${x}" cy="${y}" r="11.5" fill="${fill}" stroke="${sk}" stroke-width="${sw}"/>`;if(st==='C')g+=`<path d="M${x} ${y-11.5} A11.5 11.5 0 0 1 ${x} ${y+11.5} Z" fill="var(--vio)"/><circle cx="${x}" cy="${y}" r="11.5" fill="none" stroke="${sk}" stroke-width="${sw}"/>`;
   if(st==='X')g+=`<circle cx="${x}" cy="${y}" r="3.6" fill="var(--vio)"/>`;}
  return `<g data-id="${id}" style="cursor:pointer">${g}<rect x="${x-16}" y="${y-16}" width="32" height="32" fill="transparent"/></g>`;};
 const draw=()=>{const P=PAT[s],by={};P.P.forEach(q=>by[q[0]]=q);setPills(b.querySelector('.pills'),s);
  let g='';['I','II','III'].forEach((r,k)=>{g+=T(6,Y[k]+4,r,{s:12,w:700,c:'var(--mute)'});});
  P.C.forEach(([m,f,kids,cons])=>{const A=by[m],B=by[f],y=Y[A[1]],x1=Math.min(A[2],B[2])+11,x2=Math.max(A[2],B[2])-11,mid=(A[2]+B[2])/2;
   g+=cons?`<line x1="${x1}" x2="${x2}" y1="${y-2.5}" y2="${y-2.5}" stroke="var(--ink)" stroke-width="1.6"/><line x1="${x1}" x2="${x2}" y1="${y+2.5}" y2="${y+2.5}" stroke="var(--ink)" stroke-width="1.6"/>`+T(mid,y-18,'relatives',{a:'middle',s:10,c:'var(--mute)'})
     :`<line x1="${x1}" x2="${x2}" y1="${y}" y2="${y}" stroke="var(--ink)" stroke-width="1.6"/>`;
   const ky=y+40,xs=kids.map(k=>by[k][2]),lo=Math.min(mid,...xs),hi=Math.max(mid,...xs);
   g+=`<line x1="${mid}" x2="${mid}" y1="${y+(cons?2.5:0)}" y2="${ky}" stroke="var(--ink)" stroke-width="1.6"/><line x1="${lo}" x2="${hi}" y1="${ky}" y2="${ky}" stroke="var(--ink)" stroke-width="1.6"/>`;
   xs.forEach(x=>{g+=`<line x1="${x}" x2="${x}" y1="${ky}" y2="${Y[A[1]+1]-11.5}" stroke="var(--ink)" stroke-width="1.6"/>`;});});
  P.P.forEach(q=>{g+=sym(q,sel===q[0]);});
  // legend
  const lx=[20,150,290];
  g+=`<rect x="${lx[0]}" y="238" width="14" height="14" fill="var(--vio)" stroke="var(--ink)"/>`+T(lx[0]+20,250,'affected',{s:11});
  if(s===1)g+=`<rect x="${lx[1]}" y="238" width="14" height="14" fill="var(--panel)" stroke="var(--ink)"/><rect x="${lx[1]+7}" y="238" width="7" height="14" fill="var(--vio)"/>`+T(lx[1]+20,250,'carrier (half-shaded)',{s:11});
  if(s===2)g+=`<circle cx="${lx[1]+7}" cy="245" r="7.5" fill="var(--panel)" stroke="var(--ink)"/><circle cx="${lx[1]+7}" cy="245" r="2.6" fill="var(--vio)"/>`+T(lx[1]+20,250,'carrier female (dot)',{s:11});
  g+=T(lx[2],250,'tap a person',{s:11,c:'var(--mute)'});
  sv.innerHTML=g;
  sv.querySelectorAll('g[data-id]').forEach(n=>n.onclick=()=>{sel=n.dataset.id;draw();});
  const who=sel&&by[sel];
  info.innerHTML=(who?`<b>${['I','II','III'][who[1]]}, ${who[3]==='m'?'male':'female'}:</b> ${who[5]}<div style="margin-top:8px"></div>`:'')+`<b>${P.n} clues</b><ul style="margin:4px 0 0 18px;padding:0">${P.clue.map(c=>`<li>${c}</li>`).join('')}</ul><div class="rx">${P.risk}</div>`;};
 b.querySelectorAll('.pills .pill').forEach(q=>q.onclick=()=>{s=+q.dataset.i;sel=null;draw();});
 draw();
};

/* ---- Prenatal timeline ---- */
V.w3prenatal=el=>{
 const b=frame(el,{t:'Prenatal screening and diagnosis by gestational week'});
 const R=[
  {n:'NIPT',s:9,e:24.01,c:'var(--sky)',inv:0,x:hi=>`Cell-free DNA in maternal blood, mostly from the placenta. &gt;99% detection of T21, 1% false positive; also T13, T18, X and Y. No miscarriage risk. ${hi?'Publicly funded at higher risk (previous trisomy, age ≥40, NT &gt;3.5 mm, positive eFTS, twins).':'Low risk: not funded (can pay privately) and not first line in Ontario.'}`},
  {n:'NT ultrasound',s:11,e:14,c:'var(--sky)',inv:0,x:()=>'Nuchal translucency alone: 69–75% T21 detection, 5–8.1% false positive; also T13, T18, Turner. NT &gt;3.5 mm: higher risk of aneuploidy, heart defect, skeletal dysplasia, Noonan syndrome.'},
  {n:'eFTS',s:11,e:14,c:'var(--sky)',inv:0,x:()=>'Enhanced first trimester screen: NT + PAPP-A, hCG, PlGF, AFP. 85–90% T21 detection, 3–6% false positive. Positive if risk &gt;1 in 350. Screens T18, not T13.'},
  {n:'Anatomy scan',s:18,e:21,c:'var(--sky)',inv:0,x:()=>'Fetal anatomy ultrasound at 18–20 weeks: neural tube, abdominal wall, major heart defects, skeletal dysplasia.'},
  {n:'CVS',s:11,e:14,c:'var(--rose)',inv:1,x:()=>'Diagnostic. Chorionic villi (placenta), usually through the cervix under ultrasound. Miscarriage 1/400 (0.25%). Confined placental mosaicism possible. QF-PCR in 2 days, final result 2–3 weeks.'},
  {n:'Amniocentesis',s:15,e:21,ext:24.01,c:'var(--rose)',inv:1,x:()=>'Diagnostic. Amniotic fluid by needle through the abdomen, 15–20 weeks or later. Miscarriage 1/800 (0.125%). QF-PCR in 2 days, final result 3–4 weeks.'}];
 let w=12,hi=0;
 b.innerHTML=pills(['Low risk','Higher risk'],hi,'sm')+`<svg viewBox="0 0 480 236" class="vz"></svg><div><label class="small" style="display:block;margin-top:4px">Gestational age: <b class="wv"></b> weeks</label><input type="range" min="6" max="24" step="1" value="${w}" class="rng2 rw" aria-label="Gestational age in weeks"></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const X=v=>130+(Math.min(24,v)-6)/18*330;
 const on=(r,v)=>v>=r.s&&v<(r.ext||r.e);
 const draw=()=>{setPills(b.querySelector('.pills'),hi);b.querySelector('.wv').textContent=w;
  let g=T(8,16,'Screening (risk)',{s:11,w:800,c:'var(--sky)'})+T(8,146,'Diagnosis (fetal tissue)',{s:11,w:800,c:'var(--rose)'});
  R.forEach((r,k)=>{const y=22+k*28+(r.inv?18:0),a=on(r,w);
   g+=T(8,y+15,r.n,{s:12,w:700,c:a?'var(--ink)':'var(--mute)'});
   g+=`<rect x="130" y="${y+3}" width="330" height="16" rx="8" fill="var(--panel)" stroke="var(--line)"/>`;
   if(r.ext)g+=`<rect x="${X(r.e)}" y="${y+3}" width="${X(r.ext)-X(r.e)}" height="16" rx="8" fill="${r.c}" opacity=".25"/>`;
   const lowNipt=r.n==='NIPT'&&!hi;
   g+=`<rect x="${X(r.s)}" y="${y+3}" width="${X(r.e)-X(r.s)}" height="16" rx="8" fill="${r.c}" opacity="${a?(lowNipt?.5:.95):.3}" ${lowNipt?'stroke-dasharray="4 3" stroke="var(--ink)"':''} class="tr"/>`;});
  for(let v=6;v<=24;v+=2)g+=T(X(v),214,v,{a:'middle',s:10.5,c:'var(--mute)'});
  g+=T(X(15),229,'weeks of gestation',{a:'middle',s:10.5,c:'var(--mute)'});
  g+=`<line x1="${X(w)}" x2="${X(w)}" y1="20" y2="202" stroke="var(--saf)" stroke-width="2.5"/>`+T(X(w),12,w+' wk',{a:'middle',s:12,w:800,c:'var(--saf)',h:1});
  sv.innerHTML=g;
  const av=R.filter(r=>on(r,w));
  info.innerHTML=(av.length?av.map(r=>`<div style="margin-bottom:6px"><b>${r.n}:</b> ${r.x(hi)}</div>`).join(''):`<b>${w} weeks:</b> too early for any of these tests. Take the history, review risk factors, discuss the options to come, and confirm folic acid.`)+
   `<div class="rx">Ontario: offer every woman screening → if high risk, offer NIPT → if positive, offer CVS or amniocentesis. Termination, if chosen, before 24 weeks.</div>`;};
 b.querySelector('.rw').oninput=e=>{w=+e.target.value;draw();};
 b.querySelectorAll('.pills .pill').forEach(q=>q.onclick=()=>{hi=+q.dataset.i;draw();});
 draw();
};

/* ---- Which test can see it? ---- */
V.w3tests=el=>{
 const b=frame(el,{t:'Which test can see it?'});
 const TS=['Karyotype','FISH','Microarray','QF-PCR','Sequencing'];
 const F=[
  {n:'Trisomy 21 (free)',sz:3e7,lab:'whole chromosome',r:[[2,'47,+21: counts the chromosomes and shows they are free (nondisjunction).'],[2,'A chromosome 21 probe shows three signals, even in non-dividing cells.'],[2,'Extra copy of chromosome 21, but cannot say whether it is free or translocated.'],[2,'Three peaks 1:1:1 or two peaks 2:1 in 48 h. Confirm with a karyotype.'],[0,'Not a sequence change.']]},
  {n:'Robertsonian T21',sz:3e7,lab:'whole-arm rearrangement',r:[[2,'Shows the extra 21 attached to a 14: der(14;21). The only routine test that shows the structure, so parents can be tested.'],[1,'Copy number shows trisomy; a whole-chromosome paint can show the rearrangement if you ask.'],[1,'Sees the extra 21q but not that it is translocated.'],[1,'Sees the trisomy only: needs a karyotype to rule out a translocation (recurrence risk).'],[0,'Not a sequence change.']]},
  {n:'Balanced carrier parent',sz:3e7,lab:'balanced rearrangement',r:[[2,'45 chromosomes with a 14;21 fusion: healthy carrier at high risk of an unbalanced pregnancy.'],[1,'Only a paint or targeted probe set would show the fusion.'],[0,'No gain or loss of unique genes (only repetitive p-arm DNA is lost), so nothing to see.'],[0,'Counts are normal.'],[0,'Not a sequence change.']]},
  {n:'Mosaic trisomy 21',sz:3e7,lab:'whole chromosome, some cells',r:[[2,'Counts many cells: 46,XY[20]/47,XY,+21[10].'],[1,'Interphase FISH can count signals in many cells.'],[1,'Copy number is averaged over all the cells sampled.'],[1,'Tissue culture is needed to rule out mosaicism.'],[0,'Not a sequence change.']]},
  {n:'22q11.2 deletion',sz:2.5e6,lab:'microdeletion',r:[[0,'Too small: the G-banded karyotype is normal.'],[2,'HIRA probe: one chromosome 22 shows only the green control signal. 46,XY.ish del(22)(q11.2q11.2)(HIRA-).'],[2,'Deletion detected genome-wide without having to suspect it.'],[0,'Only looks at 13, 18, 21, X and Y.'],[0,'Not designed to look for a multi-gene deletion.']]},
  {n:'17p11.2 dup, 3.8 Mb',sz:3.8e6,lab:'3.8 Mb duplication',r:[[0,'Below the ~5 Mb resolution of G-banding.'],[1,'Only if you already suspected this region and probed it.'],[2,'17p11.2(16,590,716–20,441,358)x3: three copies = duplication (Potocki-Lupski in Noah).'],[0,'Only looks at 13, 18, 21, X and Y.'],[0,'Not a sequence change.']]},
  {n:'Missense variant',sz:1,lab:'1 base pair',r:[[0,'Far below karyotype resolution.'],[0,'No probe sees one base.'],[0,'Resolution only down to about 10 kb.'],[0,'Counts chromosomes only.'],[2,'Sanger sequencing of one gene, a panel or the exome reads base by base. A negative result does not rule the disease out.']]}];
 let f=0;
 b.innerHTML=pills(F.map(x=>x.n),f,'sm')+`<svg viewBox="0 0 480 150" class="vz"></svg><div class="tiles" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(118px,1fr));gap:6px;margin-top:8px"></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),tl=b.querySelector('.tiles'),info=b.querySelector('.vinfo');
 const X=v=>40+Math.log10(Math.max(1,v))/8*420;
 const BARS=[['Karyotype',5e6,1e8,'var(--sky)'],['Microarray',1e4,1e8,'var(--vio)'],['Single-gene tests',1,1e4,'var(--ok)']];
 const VD=[['not detected','var(--bad)','var(--bad-bg)'],['partly / only if targeted','var(--iod)','var(--iod-bg)'],['detects it','var(--ok)','var(--ok-bg)']];
 const draw=()=>{const Fd=F[f];setPills(b.querySelector('.pills'),f);
  let g=T(40,14,'Smallest change each test can see',{s:12,w:700});
  BARS.forEach(([n,a,z,c],k)=>{const y=24+k*24,hit=Fd.sz>=a;g+=`<rect x="${X(a)}" y="${y}" width="${X(z)-X(a)}" height="16" rx="8" fill="${c}" opacity="${hit?.9:.25}" class="tr"/>`+T(X(a)+(k===2?4:6),y+12.5,n,{s:11,w:700,c:hit?'#fff':'var(--ink)'});});
  g+=`<line x1="40" x2="460" y1="102" y2="102" stroke="var(--line)" stroke-width="2"/>`;
  [[1,'1 bp'],[1e3,'1 kb'],[1e4,'10 kb'],[1e6,'1 Mb'],[5e6,'5 Mb'],[1e8,'100 Mb']].forEach(([v,l])=>{g+=`<line x1="${X(v)}" x2="${X(v)}" y1="98" y2="106" stroke="var(--mute)"/>`+T(X(v),118,l,{a:'middle',s:10.5,c:'var(--mute)'});});
  g+=`<line x1="${X(Fd.sz)}" x2="${X(Fd.sz)}" y1="20" y2="104" stroke="var(--saf)" stroke-width="2.5" stroke-dasharray="5 3"/><path d="M${X(Fd.sz)} 106 l-6 9 h12 z" fill="var(--saf)"/>`+T(Math.min(400,Math.max(70,X(Fd.sz))),138,Fd.lab,{a:'middle',s:12,w:800,c:'var(--saf)',h:1});
  sv.innerHTML=g;
  tl.innerHTML=TS.map((t,k)=>{const [v]=Fd.r[k],D=VD[v];return `<div style="border:1.5px solid ${D[1]};background:${D[2]};border-radius:10px;padding:7px 9px"><b style="font:700 13px 'Inter Tight';display:block">${t}</b><span style="font-size:12px;font-weight:700;color:${D[1]}">${D[0]}</span></div>`;}).join('');
  info.innerHTML=`<b>${Fd.n}</b><ul style="margin:4px 0 0 18px;padding:0">${TS.map((t,k)=>`<li><b>${t}:</b> ${Fd.r[k][1]}</li>`).join('')}</ul>`;};
 b.querySelectorAll('.pills .pill').forEach(q=>q.onclick=()=>{f=+q.dataset.i;draw();});
 draw();
};

/* ---- EAR and RDA ---- */
V.w3dri=el=>{
 const b=frame(el,{t:'EAR and RDA: whose needs does an intake meet?'});
 const erf=x=>{const s=x<0?-1:1;x=Math.abs(x);const t=1/(1+0.3275911*x);const y=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-0.284496736)*t+0.254829592)*t*Math.exp(-x*x);return s*y;};
 const cdf=z=>0.5*(1+erf(z/Math.SQRT2)),pdf=z=>Math.exp(-z*z/2);
 const JUMP=[['1 SD below EAR',-1],['At the EAR',0],['At the RDA',2]];
 let z=0,j=1;
 b.innerHTML=pills(JUMP.map(x=>x[0]),j,'sm')+`<svg viewBox="0 0 480 196" class="vz"></svg><div><label class="small" style="display:block;margin-top:4px">Intake: <b class="zv"></b></label><input type="range" min="-3" max="3" step="0.1" value="${z}" class="rng2 rz" aria-label="Intake in standard deviations from the EAR"></div><div class="vinfo"></div><p class="small">The slides round the RDA to 97.5% of the population (the 2.5% tail above +2 SD); the exact normal-curve value is 97.7%.</p>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const X=v=>40+(v+3.5)/7*400,Yb=150,H=110,Yc=v=>Yb-H*pdf(v);
 const curve=(a,c)=>{let d=`M${X(a)} ${Yb}`;for(let v=a;v<=c+1e-9;v+=0.05)d+=` L${X(v).toFixed(1)} ${Yc(v).toFixed(1)}`;return d+` L${X(c)} ${Yb} Z`;};
 const draw=()=>{setPills(b.querySelector('.pills'),j);const pc=cdf(z)*100,lab=z===0?'EAR':z===2?'RDA':(z>0?'EAR + ':'EAR − ')+Math.abs(z).toFixed(1)+' SD';
  b.querySelector('.zv').textContent=lab;
  let g=T(40,16,'Individual requirements for a nutrient',{s:12,w:700});
  g+=`<path d="${curve(-3.5,3.5)}" fill="var(--panel)" stroke="var(--line)" stroke-width="1.5"/>`;
  g+=`<path d="${curve(-3.5,z)}" fill="var(--ok)" opacity=".55"/>`;
  g+=`<path d="${curve(-3.5,3.5).replace(/ Z$/,'')}" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
  [-3,-2,-1,0,1,2,3].forEach(v=>{g+=`<line x1="${X(v)}" x2="${X(v)}" y1="${Yb}" y2="${Yb+5}" stroke="var(--mute)"/>`+T(X(v),Yb+18,v===0?'mean':(v>0?'+':'−')+Math.abs(v)+' SD',{a:'middle',s:10.5,c:'var(--mute)'});});
  [[0,'EAR'],[2,'RDA']].forEach(([v,l])=>{g+=`<line x1="${X(v)}" x2="${X(v)}" y1="${Yc(v)-14}" y2="${Yb}" stroke="var(--vio)" stroke-width="1.5" stroke-dasharray="3 3"/>`+T(X(v),Yc(v)-18,l,{a:'middle',s:11.5,w:800,c:'var(--vio)'});});
  g+=`<line x1="${X(z)}" x2="${X(z)}" y1="26" y2="${Yb+2}" stroke="var(--saf)" stroke-width="2.5"/>`+T(X(z),Yb+36,'intake',{a:'middle',s:12,w:800,c:'var(--saf)',h:1});
  g+=T(460,34,pc.toFixed(1)+'% met',{a:'end',s:12,w:800,c:'var(--ok)'})+T(460,50,(100-pc).toFixed(1)+'% need more',{a:'end',s:12,w:800,c:'var(--bad)'});
  sv.innerHTML=g;
  const tx=z===0?'At the <b>EAR</b> (Estimated Average Requirement): the median requirement. It meets the needs of half the population and must be set first, from research evidence.'
   :z===2?'At the <b>RDA</b> (Recommended Dietary Allowance) = EAR + 2 SD: meets the needs of about 97.5% of people; only about 2.5% need more. Used to judge the quality of a diet.'
   :`An intake at ${lab} meets the requirement of about ${pc.toFixed(0)}% of people.`;
  info.innerHTML=tx+`<div class="rx">No EAR (not enough evidence)? Use the AI (Adequate Intake). The UL is the highest daily intake unlikely to harm almost anyone.</div>`;};
 b.querySelector('.rz').oninput=e=>{z=Math.round(+e.target.value*10)/10;j=JUMP.findIndex(x=>x[1]===z);draw();};
 b.querySelectorAll('.pills .pill').forEach(q=>q.onclick=()=>{j=+q.dataset.i;z=JUMP[j][1];b.querySelector('.rz').value=z;draw();});
 draw();
};

VMAPX['w3-milestones']=Object.assign(VMAPX['w3-milestones']||{},{'Developmental age, corrected age and DQ':['w3dq']});
VMAPX['w3-pedigree']=Object.assign(VMAPX['w3-pedigree']||{},{'Recognizing patterns of inheritance':['w3ped']});
VMAPX['w3-screening']=Object.assign(VMAPX['w3-screening']||{},{'Prenatal screening options':['w3prenatal']});
VMAPX['w3-testing']=Object.assign(VMAPX['w3-testing']||{},{'Molecular tests: sequencing, panels and exome':['w3tests']});
VMAPX['w3-nutrition']=Object.assign(VMAPX['w3-nutrition']||{},{'Dietary Reference Intakes':['w3dri']});
