/* ================= WEEK 3 (second half) VISUALS: hypertension and the pericardium ================= */
Object.assign(VTXT,{
c3xdx:['Is it hypertension? Walk the diagnostic pathway','Pick the office method and the out-of-office test, then drag the two readings. The boxes on the path you took light up.','A very high office reading (≥180/110) makes the diagnosis at once. Otherwise a high office reading only triggers out-of-office measurement (ABPM preferred): daytime ABPM or HBPM ≥135/85, or 24-hour ABPM ≥130/80, confirms hypertension; a normal result means white coat hypertension.'],
c3xlever:['Which lever does each drug pull?','Pick a first drug, then a second (or none). The four levers show what each class does to heart rate, volume/preload, afterload and contractility, and the verdict says whether the pair is one the slides recommend.','BP = CO × TPR. Most classes lower afterload; beta blockers instead slow the heart and raise afterload. Effective pairs take one drug that stimulates the RAS (diuretic, CCB) and one that inhibits it (ACEi, ARB, BB); adding a second class beats doubling one.'],
c3xperi:['Pericarditis, tamponade or constriction?','Pick a syndrome. The drawing shows what the pericardium is doing, the trace shows the JVP, and the panel lists the signature findings.','Inflammation gives pain, a rub and diffuse ST elevation with a normal JVP. Fluid under pressure (tamponade) stops filling: Beck\'s triad, pulsus paradoxus, blunted y descent, electrical alternans. A rigid shell (constriction) gives a high JVP with a prominent y descent, Kussmaul\'s sign and a knock.']
});
SIDE.add('c3xperi');

const c3xcl=(v,a,z)=>Math.min(z,Math.max(a,isNaN(v)?a:v));

/* ---- diagnostic pathway for hypertension ---- */
V.c3xdx=el=>{
 const b=frame(el,{t:'Is it hypertension? Walk the diagnostic pathway'});
 const METH=['AOBP (automated office)','OBPM (manual office)'];
 const OUT=['Daytime ABPM or HBPM','24-hour ABPM','Repeat office visits'];
 let m=0,o=0,os=150,od=92,xs=142,xd=88;
 b.innerHTML=`<div class="vctl"><span class="small">Office method:</span>${pills(METH,m,'pm')}</div><div class="vctl"><span class="small">Out-of-office test:</span>${pills(OUT,o,'po')}</div>
 
 <div class="vctl" style="flex-direction:column;align-items:stretch;gap:0"><label class="small">Office reading: <b class="ov"></b> mmHg</label><input type="range" min="110" max="200" step="1" value="${os}" class="rng2 ros" aria-label="Office systolic"><input type="range" min="60" max="125" step="1" value="${od}" class="rng2 rod" aria-label="Office diastolic">
 <label class="small xl">Out-of-office reading: <b class="xv"></b> mmHg</label><input type="range" min="100" max="190" step="1" value="${xs}" class="rng2 rxs" aria-label="Out-of-office systolic"><input type="range" min="55" max="120" step="1" value="${xd}" class="rng2 rxd" aria-label="Out-of-office diastolic"></div>
 <svg viewBox="0 0 480 250" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const box=(x,y,w,h,t1,t2,on,col)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${on?col+'-bg)':'var(--panel)'}" stroke="${on?col+')':'var(--line)'}" stroke-width="${on?2:1}" class="tr"/>`+T(x+w/2,y+(t2?17:h/2+4),t1,{a:'middle',s:11.5,w:800,c:on?col+')':'var(--mute)'})+(t2?T(x+w/2,y+32,t2,{a:'middle',s:10.5,c:'var(--mute)'}):'');
 const arr=(x1,y1,x2,y2,on)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${on?'var(--ink)':'var(--line)'}" stroke-width="${on?2:1.2}"/>`;
 const draw=()=>{
  if(od>=os-15)od=os-15;if(xd>=xs-15)xd=xs-15;
  b.querySelector('.rod').value=od;b.querySelector('.rxd').value=xd;
  b.querySelector('.ov').textContent=os+'/'+od;b.querySelector('.xv').textContent=xs+'/'+xd;
  b.querySelector('.xl').firstChild.textContent=o===2?'Repeat office readings (visits 2-5): ':'Out-of-office reading: ';
  const thr=m===0?[135,85]:[140,90];
  const severe=os>=180||od>=110, high=os>=thr[0]||od>=thr[1];
  let res,why,col,step;
  if(severe){res='Hypertension (visit 1)';col='var(--bad';step=1;why=`${os}/${od} is at or above 180/110, so the diagnosis is made at the first hypertension visit.`;}
  else if(!high){res='No hypertension';col='var(--ok';step=2;why=`${os}/${od} is below the ${m===0?'AOBP threshold of 135/85':'OBPM threshold of 140/90'}. Recheck BP yearly.`;}
  else if(o<2){const t=o===0?[135,85]:[130,80];const pos=xs>=t[0]||xd>=t[1];step=3;
   if(pos){res='Hypertension (visit 2)';col='var(--bad';why=`${OUT[o]} of ${xs}/${xd} is at or above ${t[0]}/${t[1]}: hypertension confirmed within a month.`;}
   else{res='White coat hypertension';col='var(--iod';why=`Office BP was high but ${OUT[o]} of ${xs}/${xd} is below ${t[0]}/${t[1]}. ${o===0?'If this was HBPM, confirm with ABPM or repeat HBPM. ':''}No hypertension; annual measurement.`;}}
  else{step=4;
   if(xs>=160||xd>=100){res='Hypertension (visit 3)';col='var(--bad';why=`Repeat office readings of ${xs}/${xd} are at or above 160/100 at visit 3.`;}
   else if(xs>=140||xd>=90){res='Hypertension (visits 4-5)';col='var(--bad';why=`Below 160/100 at visit 3, but still at or above 140/90 at visits 4-5.`;}
   else{res='No hypertension';col='var(--ok';why=`Repeat office readings of ${xs}/${xd} fall below 140/90. Annual measurement.`;}}
  let g='';
  g+=box(110,6,260,30,'Elevated reading: office, home or pharmacy','',true,'var(--sky');
  g+=arr(240,36,240,48,true);
  g+=box(130,48,220,40,'Visit 1: history, exam, tests',`${METH[m].split(' ')[0]} ${os}/${od}`,true,'var(--sky');
  g+=arr(350,68,362,68,step===1)+box(362,50,112,36,'≥180/110: HTN','',step===1,'var(--bad');
  g+=arr(130,68,118,68,step===2)+box(6,50,112,36,`&lt; ${thr[0]}/${thr[1]}: none`,'',step===2,'var(--ok');
  const oo=step>=3;
  g+=arr(240,88,240,104,oo)+box(120,104,240,36,o===2?'Office visits 2-5':'Out-of-office: '+(o===0?'daytime ABPM/HBPM':'24-h ABPM'),'',oo,'var(--sky');
  if(o<2){const t=o===0?'135/85':'130/80';const pos=step===3&&res.startsWith('Hyper');const wc=step===3&&!pos;
   g+=arr(240,140,330,170,pos)+arr(240,140,150,170,wc);
   g+=box(300,170,170,40,`≥ ${t}: hypertension`,'visit 2, within 1 month',pos,'var(--bad');
   g+=box(10,170,170,40,`&lt; ${t}: white coat HTN`,'annual BP measurement',wc,'var(--iod');}
  else{const v3=step===4&&res.includes('visit 3'),v45=step===4&&res.includes('4-5'),no=step===4&&!v3&&!v45;
   g+=arr(240,140,85,170,v3)+arr(240,140,240,170,v45)+arr(240,140,395,170,no);
   g+=box(10,170,150,40,'≥160/100','HTN at visit 3',v3,'var(--bad');
   g+=box(165,170,150,40,'≥140/90','HTN at visits 4-5',v45,'var(--bad');
   g+=box(320,170,150,40,'&lt;140/90','no hypertension',no,'var(--ok');}
  g+=T(240,240,res,{a:'middle',s:15,w:800,c:col+')',h:1});
  sv.innerHTML=g;
  info.innerHTML=`<b>${res}.</b> ${why}<div class="rx">${m===1?'Manual office BP is the less accurate method; AOBP thresholds are 5 mmHg lower.':'ABPM is the preferred out-of-office test; night-time ABPM predicts CV risk best.'}</div>`;
 };
 b.querySelectorAll('.pm .pill').forEach(p=>p.onclick=()=>{m=+p.dataset.i;setPills(b.querySelector('.pm'),m);draw();});
 b.querySelectorAll('.po .pill').forEach(p=>p.onclick=()=>{o=+p.dataset.i;setPills(b.querySelector('.po'),o);draw();});
 b.querySelector('.ros').oninput=e=>{os=c3xcl(+e.target.value,110,200);draw();};
 b.querySelector('.rod').oninput=e=>{od=c3xcl(+e.target.value,60,125);draw();};
 b.querySelector('.rxs').oninput=e=>{xs=c3xcl(+e.target.value,100,190);draw();};
 b.querySelector('.rxd').oninput=e=>{xd=c3xcl(+e.target.value,55,120);draw();};
 draw();
};

/* ---- drug classes on the BP levers ---- */
V.c3xlever=el=>{
 const b=frame(el,{t:'Which lever does each drug pull?'});
 const D=[{n:'Diuretic',e:['↔','↓','↓','↔'],r:'s'},{n:'ACE inhibitor',e:['↔','↓','↓','↔'],r:'i'},{n:'ARB',e:['↔','↓','↓','↔'],r:'i'},
  {n:'CCB',e:['↓ or ↔','↓ or ↔','↓','↓'],r:'s'},{n:'Beta blocker',e:['↓','↔ or ↓','↑','↓'],r:'i'},{n:'Alpha blocker',e:['↔','↔','↓','↓'],r:''}];
 const L=['Heart rate','Volume/preload','Afterload','Contractility'];
 const SPC=[[1,3],[2,3],[1,0],[2,0]];
 let a=0,c=6;
 b.innerHTML=`<div class="vctl"><span class="small">First drug:</span>${pills(D.map(x=>x.n),a,'pa')}</div><div class="vctl"><span class="small">Second drug:</span>${pills(D.map(x=>x.n).concat(['None']),c,'pc')}</div><svg viewBox="0 0 480 220" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const col=s=>s==='↑'?'var(--bad)':s==='↔'?'var(--mute)':'var(--sky)';
 const ras=r=>r==='s'?['stimulates the RAS','var(--iod)']:r==='i'?['inhibits the RAS','var(--vio)']:['not in either column','var(--mute)'];
 const draw=()=>{
  let g=T(240,18,'BP = cardiac output × total peripheral resistance',{a:'middle',s:11.5,w:700});
  g+=T(240,36,'CO = heart rate × stroke volume (preload, contractility); TPR ≈ afterload',{a:'middle',s:10.5,c:'var(--mute)'});
  const ds=c<6&&c!==a?[a,c]:[a];
  L.forEach((l,i)=>{const x=10+i*118;
   g+=`<rect x="${x}" y="50" width="108" height="${ds.length>1?104:78}" rx="10" fill="var(--panel)" stroke="var(--line)"/>`+T(x+54,68,l,{a:'middle',s:11.5,w:700});
   ds.forEach((d,j)=>{const s=D[d].e[i];g+=T(x+54,96+j*36,s,{a:'middle',s:s.length>2?14:22,w:800,c:col(s)})+T(x+54,110+j*36,D[d].n,{a:'middle',s:10.5,c:'var(--mute)'});});});
  const y0=ds.length>1?176:150;
  ds.forEach((d,j)=>{const R=ras(D[d].r);g+=`<rect x="${10+j*240}" y="${y0}" width="220" height="26" rx="13" fill="var(--soft)" stroke="${R[1]}"/>`+T(120+j*240,y0+17,`${D[d].n} ${R[0]}`,{a:'middle',s:11.5,w:700,c:R[1]});});
  sv.innerHTML=g;
  const A=D[a];let v,rx;
  if(c===6){v=`<b>${A.n} alone.</b> ${A.n==='Beta blocker'?'Slows the heart and reduces contractility but raises afterload; not first line at age 60 and over without angina or CHF.':A.n==='Alpha blocker'?'Lowers afterload; it is not one of the first-line classes on the slides.':A.n==='CCB'?'Lowers afterload (and contractility); use a long-acting one. One of the six first-line options.':'Lowers volume/preload and afterload without changing heart rate or contractility. One of the six first-line options.'}`;rx='Half the maximum dose already gives about 80% of the effect: if BP is not at target, add a second class rather than doubling.';}
  else if(c===a){v=`<b>${A.n} + ${A.n} = doubling the dose.</b> Doubling adds only about 20% of the expected extra lowering.`;rx='Combining a second class adds the full expected effect.';}
  else{const C=D[c],sp=SPC.some(([x,y])=>(x===a&&y===c)||(x===c&&y===a));
   if(!A.r||!C.r){v=`<b>${A.n} + ${C.n}.</b> Alpha blockers are not in either column of the combination slide and are not first line.`;}
   else if(A.r!==C.r){v=`<b>${A.n} + ${C.n}: an effective pair.</b> One stimulates the RAS and the other blocks it, so their effects add.${sp?' It is also a recommended single-pill combination.':' It is not one of the recommended single-pill combinations (ACEI or ARB with a CCB or diuretic).'}`;}
   else if(A.r==='s'){v=`<b>${A.n} + ${C.n}.</b> Both stimulate the RAS, so this is not one of the column pairs; most patients need both plus a RAS inhibitor as the three-drug cocktail.`;}
   else{v=`<b>${A.n} + ${C.n}.</b> Both inhibit the RAS, so this is not an effective pair on the slide; add a diuretic or long-acting CCB instead.`;}
   rx='Plan for most patients: RAAS inhibitor + long-acting diuretic + dihydropyridine CCB.';}
  info.innerHTML=v+`<div class="rx">${rx}</div>`;
 };
 b.querySelectorAll('.pa .pill').forEach(p=>p.onclick=()=>{a=+p.dataset.i;setPills(b.querySelector('.pa'),a);draw();});
 b.querySelectorAll('.pc .pill').forEach(p=>p.onclick=()=>{c=+p.dataset.i;setPills(b.querySelector('.pc'),c);draw();});
 draw();
};

/* ---- pericardial syndromes with the JVP ---- */
V.c3xperi=el=>{
 const b=frame(el,{t:'Pericarditis, tamponade or constriction?'});
 const S=[
  {n:'Normal',jvp:[[0,12],[40,40],[85,4],[140,32],[185,10],[240,16]],off:0,lab:'Normal JVP: a, x, v, y',
   f:[['Pericardium','Thin sac, about 50 mL of fluid'],['JVP','a wave (atrial contraction), x descent (atrial emptying), v wave (ventricular contraction), y descent (ventricular filling)']]},
  {n:'Acute pericarditis',jvp:[[0,12],[40,40],[85,4],[140,32],[185,10],[240,16]],off:0,lab:'JVP usually normal',
   f:[['Symptoms','Sharp pleuritic pain, worse supine, better leaning forward'],['Exam','Triphasic scratchy friction rub'],['ECG','Widespread concave-up STE, PR depression, PR elevation in aVR'],['Diagnosis','2 of: pain, rub, ECG changes, effusion'],['Treatment','NSAIDs 1-2 weeks + colchicine 3 months; no exercise 3 months']]},
  {n:'Tamponade',jvp:[[0,12],[40,42],[90,-6],[145,30],[190,24],[240,24]],off:26,lab:'High JVP: prominent x, blunted y',
   f:[['Exam','Beck\'s triad: low BP, high JVP, muffled heart sounds; pulsus paradoxus >10-12 mmHg'],['ECG','Electrical alternans (low voltage if large)'],['CXR and echo','Big silhouette if >250 mL; effusion with signs of tamponade'],['Key point','Fast 200-300 mL can do it; slow up to 2 L tolerated'],['Treatment','IV fluids or pressors, then drain (pericardiocentesis or window)']]},
  {n:'Constriction',jvp:[[0,14],[40,40],[80,12],[140,36],[165,-8],[195,22],[240,24]],off:26,lab:'High JVP, prominent y (Kussmaul)',
   f:[['Symptoms','Right and left heart failure, fatigue, ↓ exercise tolerance'],['Exam','Prominent y descent, Kussmaul\'s sign, pericardial knock, ascites, edema'],['Imaging','Septal bounce, plethoric IVC, normal systolic function; calcification on CXR/CT'],['Catheter','Equalised pressures in all four chambers, square root sign'],['Treatment','Diuretics, low salt, anti-inflammatories; early pericardiectomy']]}];
 let k=0;
 b.innerHTML=`<div class="vctl">${pills(S.map(x=>x.n),k,'pk')}</div><svg viewBox="0 0 480 230" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const path=(pts,x0,y0,sx,sy)=>{const P=pts.map(([x,y])=>[x0+x*sx,y0-y*sy]);let d='M'+P[0][0].toFixed(1)+' '+P[0][1].toFixed(1);
  for(let i=1;i<P.length;i++){const p0=P[Math.max(0,i-2)],p1=P[i-1],p2=P[i],p3=P[Math.min(P.length-1,i+1)];
   const c1=[p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6],c2=[p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6];
   d+=` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;}
  return d;};
 const draw=()=>{
  const s=S[k],cx=100,cy=110;let g=T(cx,16,'Pericardium',{a:'middle',s:11.5,w:700});
  if(k===2){g+=`<circle cx="${cx}" cy="${cy}" r="80" fill="var(--sky-bg)" stroke="var(--sla)" stroke-width="2"/>`+T(cx,cy-66,'fluid',{a:'middle',s:10.5,c:'var(--sky)'})+`<circle cx="${cx}" cy="${cy}" r="44" fill="var(--rose-bg)" stroke="var(--rose)" stroke-width="2"/>`;}
  else if(k===3){g+=`<circle cx="${cx}" cy="${cy}" r="66" fill="none" stroke="var(--sla)" stroke-width="10"/>`;for(let i=0;i<10;i++){const t=i/10*Math.PI*2;g+=`<circle cx="${(cx+66*Math.cos(t)).toFixed(1)}" cy="${(cy+66*Math.sin(t)).toFixed(1)}" r="3" fill="var(--ink)"/>`;}g+=`<circle cx="${cx}" cy="${cy}" r="58" fill="var(--rose-bg)" stroke="var(--rose)" stroke-width="2"/>`+T(cx,cy+92,'thick, stiff, calcified',{a:'middle',s:10.5,c:'var(--mute)'});}
  else{g+=`<circle cx="${cx}" cy="${cy}" r="66" fill="none" stroke="${k===1?'var(--bad)':'var(--sla)'}" stroke-width="${k===1?4:2}" ${k===1?'stroke-dasharray="5 3"':''}/><circle cx="${cx}" cy="${cy}" r="62" fill="var(--rose-bg)" stroke="var(--rose)" stroke-width="2"/>`+T(cx,cy+92,k===1?'inflamed (rub)':'thin, ~50 mL fluid',{a:'middle',s:10.5,c:k===1?'var(--bad)':'var(--mute)'});}
  g+=`<line x1="${cx}" y1="${cy-(k===2?40:54)}" x2="${cx}" y2="${cy+(k===2?40:54)}" stroke="var(--rose)" stroke-width="2"/>`+T(cx-(k===2?20:28),cy+4,'RV',{a:'middle',s:11,w:700,c:'var(--rose)'})+T(cx+(k===2?20:28),cy+4,'LV',{a:'middle',s:11,w:700,c:'var(--rose)'});
  const x0=215,base=170,sx=1.05,sy=1.4,yb=base-s.off;
  g+=T(x0,16,'JVP',{s:11.5,w:700})+T(x0+36,16,s.lab,{s:10.5,c:'var(--mute)'});
  g+=`<line x1="${x0}" x2="${x0+255}" y1="${base}" y2="${base}" stroke="var(--line)"/>`+T(x0+255,base+14,'normal level',{a:'end',s:10.5,c:'var(--mute)'});
  if(s.off)g+=`<line x1="${x0}" x2="${x0+255}" y1="${yb}" y2="${yb}" stroke="var(--line)" stroke-dasharray="4 3"/>`+T(x0+255,yb-4,'raised',{a:'end',s:10.5,c:'var(--bad)'});
  g+=`<path d="${path(s.jvp,x0,yb-20,sx,sy)}" fill="none" stroke="${k>=2?'var(--bad)':'var(--vio)'}" stroke-width="2.6"/>`;
  const lab=[[1,'a'],[2,'x'],[3,'v'],[4,'y']];
  lab.forEach(([i,t])=>{const [x,y]=s.jvp[i];const up=t==='a'||t==='v';g+=T(x0+x*sx,yb-20-y*sy+(up?-6:15),t,{a:'middle',s:12,w:800,c:((k===2&&(t==='x'||t==='y'))||(k===3&&t==='y'))?'var(--bad)':'var(--ink)'});});
  sv.innerHTML=g;
  info.innerHTML=`<b>${s.n}.</b><table class="tbl" style="margin-top:6px">${s.f.map(([a,b2])=>`<tr><td><b>${a}</b></td><td>${b2}</td></tr>`).join('')}</table>`;
 };
 b.querySelectorAll('.pk .pill').forEach(p=>p.onclick=()=>{k=+p.dataset.i;setPills(b.querySelector('.pk'),k);draw();});
 draw();
};

VMAPX['c3-htnphys']=Object.assign(VMAPX['c3-htnphys']||{},{'Diagnosing hypertension':['c3xdx']});
VMAPX['c3-htntx']=Object.assign(VMAPX['c3-htntx']||{},{'Combine, don\'t double':['c3xlever']});
VMAPX['c3-pericard']=Object.assign(VMAPX['c3-pericard']||{},{'Constrictive pericarditis: mechanism and signs':['c3xperi']});
