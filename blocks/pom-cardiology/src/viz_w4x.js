/* ================= WEEK 4 (second half) VISUALS: congenital lesions, ABI, AAA decisions ================= */
Object.assign(VTXT,{
c4xshunt:['Where does the blood go? Congenital lesions one by one','Pick a lesion. Red arrows carry oxygenated blood left to right, teal arrows deoxygenated blood right to left; the face shows pink or blue and the meter shows pulmonary blood flow.','Holes shunt left to right (higher left pressures, PVR far below SVR), so ASD, VSD, PDA and AVSD are pink with increased PBF. A baby is blue only when deoxygenated blood reaches the body: right to left past an obstruction (Fallot, tricuspid atresia: decreased PBF), mixing (TAPVR, truncus) or parallel circuits (TGA).'],
c4xabi:['Ankle-brachial index interpreter','Pick a patient, or drag the ankle and arm systolic pressures. The marker shows the ABI on the slide\'s bands and what it means clinically.','ABI = ankle systolic ÷ arm systolic. About 0.9-1.0 is normal; claudication sits in the mild to moderate range; below 0.5 means ischemic rest pain and below 0.3 tissue loss or gangrene: critical limb ischemia, the clear indication to revascularise.'],
c4xaaa:['AAA: aneurysm or not, rupture risk and when to repair','Pick the sex and the type of aneurysm, then drag the diameter. The aorta redraws, and the panel shows the classification, annual rupture risk and the decision the slides teach.','An infrarenal aorta is aneurysmal at 3 cm (50% above its normal 2 cm). Degenerative AAAs are repaired at 5.5 cm in men and 5 cm in women (or with growth over 1 cm a year, symptoms or saccular shape), because rupture risk climbs steeply with size; mycotic and pseudoaneurysms are repaired at any size.']
});
SIDE.add('c4xabi');SIDE.add('c4xaaa');

const c4xcl=(v,a,z)=>Math.min(z,Math.max(a,isNaN(v)?a:v));

/* ---- congenital lesion explorer ---- */
V.c4xshunt=el=>{
 const b=frame(el,{t:'Where does the blood go? Congenital lesions one by one'});
 // a: arrows [x1,y1,x2,y2,colour]; o: outlet labels [under RV, under LV] or 'trunk'
 const L=[
  {n:'ASD',blue:0,pbf:2,a:[[222,62,198,62,'r']],o:['PA → lungs','Ao → body'],sh:'Left to right across the atrial septum (more compliant RA, higher LA pressure): increased <b>flow</b>.',f:'<b>Wide fixed split S2</b>, RV heave, blowing SEM at the LUSB. Usually no symptoms in childhood; most common CHD found in adults.',tx:'May close by 2 years; if significant, closed around 5 years (patch or device).'},
  {n:'VSD',blue:0,pbf:2,a:[[222,145,198,145,'r']],o:['PA → lungs','Ao → body'],sh:'Left to right across the ventricular septum, <b>in systole only</b> (pressures match in diastole).',f:'<b>Pansystolic murmur</b>; large VSD: SEM, single S2, congestion at 6-12 weeks.',tx:'May close in 1-2 years, but may need surgery earlier.'},
  {n:'PDA',blue:0,pbf:2,a:[[222,214,198,214,'r']],o:['PA → lungs','Ao → body'],sh:'Aorta to pulmonary artery in <b>systole and diastole</b>.',f:'<b>Continuous murmur</b>, left infraclavicular, radiating to the back; bounding pulses, wide pulse pressure.',tx:'Up to 80% of very premature babies; symptoms depend on size.'},
  {n:'AVSD',blue:0,pbf:2,a:[[222,62,198,62,'r'],[222,145,198,145,'r']],o:['PA → lungs','Ao → body'],sh:'Endocardial cushion defect: atrial <b>and</b> ventricular shunts (not just ASD + VSD).',f:'Universal AV valve abnormality; <b>common in Down syndrome</b>.',tx:'Hemodynamics depend on the shunts and valve function.'},
  {n:'Coarctation',blue:0,pbf:1,a:[],coarc:1,o:['PA → lungs','Ao'],sh:'No shunt: the aorta narrows <b>where the ductus inserted</b>.',f:'<b>Weak femoral pulses, leg BP below arm BP</b>.',tx:'Critical: heart failure as a neonate. Less critical: murmur and hypertension in an older child.'},
  {n:'Fallot',blue:1,pbf:0,a:[[198,145,222,145,'b']],rvot:1,o:['PA (narrowed)','Ao (overriding)'],sh:'RV outflow obstruction pushes RV blood <b>right to left</b> across the VSD into the overriding aorta.',f:'Harsh SEM; cyanosis tracks the obstruction; <b>tet spells</b>; boot-shaped heart on CXR. Most common cyanotic CHD.',tx:'Surgery at 4-6 months (close VSD, open RVOT); prostaglandin if severely blue as a newborn.'},
  {n:'TGA',blue:1,pbf:2,a:[],o:['Ao → body','PA → lungs'],par:1,sh:'Circuits in <b>parallel</b>: RV → aorta → body → RA, LV → PA → lungs → LA. Red blood reaches the body only through fetal shunts.',f:'<b>Profound cyanosis in the first day</b>, little respiratory distress for the sats, little or no murmur.',tx:'Arterial switch in the first week of life.'},
  {n:'Tricuspid atresia',blue:1,pbf:0,a:[[198,62,222,62,'b'],[222,145,198,145,'v']],tva:1,o:['PA → lungs','Ao → body'],sh:'No tricuspid valve: all venous blood crosses an <b>ASD</b>; the lungs get blood only through a VSD or PDA.',f:'Hypoplastic RV: a <b>single ventricle</b> lesion; usually decreased PBF.',tx:'<b>No curative surgery</b>: 2-3 palliative operations in the first 5 years.'},
  {n:'TAPVR',blue:1,pbf:2,a:[[198,62,222,62,'b']],tapvr:1,o:['PA → lungs','Ao → body'],sh:'Pulmonary veins drain to a systemic vein, so <b>all blood mixes in the RA</b>; some crosses an ASD, much returns to the lungs.',f:'Unobstructed: like a big ASD + mild cyanosis (snowman CXR). <b>Obstructed</b>: severe cyanosis, pulmonary edema, small heart.',tx:'Re-route the veins at 2-3 months; <b>emergency surgery if obstructed</b>.'},
  {n:'Truncus',blue:1,pbf:2,a:[[222,145,198,145,'v']],o:'trunk',sh:'One trunk over a large VSD gives the aorta and pulmonary arteries; blood <b>mixes as it leaves</b>, and the lungs take flow from the organs.',f:'Cyanosis, pulmonary congestion, then end-organ ischemia (coronary, gut).',tx:'Surgery in the first 1-2 weeks (patch VSD, conduit RV → PAs).'}];
 let c=0;
 b.innerHTML=`<div class="vctl">${pills(L.map(x=>x.n),c,'pl')}</div><svg viewBox="0 0 480 250" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const COL={r:'var(--bad)',b:'var(--sky)',v:'var(--vio)'};
 const box=(x,y,w,h,t,fill,st)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}" stroke="${st}" stroke-width="2"/>`+T(x+w/2,y+h/2+5,t,{a:'middle',s:11.5,w:700});
 const draw=()=>{
  const X=L[c];
  let g=`<defs>${['r','b','v'].map(k=>`<marker id="c4xm${k}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="${COL[k]}"/></marker>`).join('')}</defs>`;
  g+=box(100,30,100,70,'RA','var(--sky-bg)','var(--sky)')+box(220,30,100,70,'LA','var(--rose-bg)','var(--rose)');
  g+=box(100,110,100,70,'RV','var(--sky-bg)','var(--sky)')+box(220,110,100,70,'LV','var(--rose-bg)','var(--rose)');
  if(X.o==='trunk'){g+=box(100,200,220,28,'Truncus → aorta + pulmonary arteries','var(--vio-bg)','var(--vio)');}
  else{
   const narrow=X.rvot?`<rect x="135" y="200" width="30" height="28" rx="6" fill="var(--sky-bg)" stroke="var(--sky)" stroke-width="2"/>`+T(150,244,'obstructed',{a:'middle',s:10.5,c:'var(--bad)',w:700}):'';
   g+=X.rvot?narrow+T(118,219,'PA',{a:'middle',s:11.5,w:700}):box(100,200,100,28,X.o[0],X.par?'var(--rose-bg)':'var(--sky-bg)',X.par?'var(--rose)':'var(--sky)');
   g+=box(220,200,100,28,X.o[1],X.par?'var(--sky-bg)':'var(--rose-bg)',X.par?'var(--sky)':'var(--rose)');
   if(X.coarc)g+=`<rect x="300" y="196" width="12" height="36" fill="var(--panel)"/><path d="M300 200 Q306 214 300 228 M312 200 Q306 214 312 228" stroke="var(--bad)" stroke-width="3" fill="none"/>`+T(306,246,'coarctation',{a:'middle',s:10.5,c:'var(--bad)',w:700});
  }
  if(X.tva)g+=`<path d="M140 98 L160 112 M160 98 L140 112" stroke="var(--bad)" stroke-width="4"/>`+T(92,108,'no TV',{a:'end',s:10.5,c:'var(--bad)',w:700});
  if(X.tapvr)g+=`<path d="M300 14 Q220 4 160 28" fill="none" stroke="var(--bad)" stroke-width="2.5" stroke-dasharray="5 3" marker-end="url(#c4xmr)"/>`+T(308,18,'pulmonary veins',{s:10.5,c:'var(--bad)',w:700});
  if(X.par)g+=T(210,195,'parallel circuits',{a:'middle',s:10.5,c:'var(--vio)',w:700});
  X.a.forEach(([x1,y1,x2,y2,k])=>{g+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${COL[k]}" stroke-width="4" marker-end="url(#c4xm${k})"/>`;});
  // baby colour and PBF meter
  const fc=X.blue?'var(--sky)':'var(--rose)';
  g+=`<circle cx="410" cy="62" r="28" fill="${X.blue?'var(--sky-bg)':'var(--rose-bg)'}" stroke="${fc}" stroke-width="3"/><circle cx="400" cy="56" r="3" fill="var(--ink)"/><circle cx="420" cy="56" r="3" fill="var(--ink)"/><path d="M398 72 Q410 80 422 72" stroke="var(--ink)" stroke-width="2" fill="none"/>`+T(410,108,X.blue?'Blue (cyanotic)':'Pink (acyanotic)',{a:'middle',s:11.5,w:800,c:fc});
  const lab=['↓ PBF','normal','↑ PBF'];
  g+=T(410,132,'Pulmonary blood flow',{a:'middle',s:11.5,w:700});
  lab.forEach((t,i)=>{const y=140+i*26,on=(2-i)===X.pbf;g+=`<rect x="370" y="${y}" width="80" height="22" rx="6" fill="${on?'var(--iod-bg)':'var(--soft)'}" stroke="${on?'var(--iod)':'var(--line)'}" stroke-width="${on?2.5:1}"/>`+T(410,y+15,lab[2-i],{a:'middle',s:10.5,w:on?800:400,c:on?'var(--ink)':'var(--mute)'});});
  sv.innerHTML=g;
  info.innerHTML=`<b>${X.n}.</b> ${X.blue?'Blue':'Pink'}, ${['decreased','normal','increased'][X.pbf]} PBF.<div style="margin-top:6px">${X.sh}</div><div style="margin-top:6px">${X.f}</div><div class="rx">${X.tx}</div>`;
 };
 b.querySelectorAll('.pl .pill').forEach(p=>p.onclick=()=>{c=+p.dataset.i;setPills(b.querySelector('.pl'),c);draw();});
 draw();
};

/* ---- ankle-brachial index ---- */
V.c4xabi=el=>{
 const b=frame(el,{t:'Ankle-brachial index interpreter'});
 const P=[{n:'Healthy',a:128,r:125},{n:'Claudicant',a:96,r:140},{n:'Rest pain',a:62,r:150},{n:'Gangrene',a:38,r:150}];
 let an=128,ar=125,cur=0;
 b.innerHTML=`<div class="vctl"><span class="small">Patient:</span>${pills(P.map(x=>x.n),cur,'pp')}</div>
 <div class="vctl" style="flex-direction:column;align-items:stretch;gap:0"><label class="small">Ankle systolic: <b class="anv"></b> mmHg</label><input type="range" min="20" max="200" step="1" value="${an}" class="rng2 ran" aria-label="Ankle systolic pressure"><label class="small">Arm (brachial) systolic: <b class="arv"></b> mmHg</label><input type="range" min="90" max="200" step="1" value="${ar}" class="rng2 rar" aria-label="Arm systolic pressure"></div>
 <svg viewBox="0 0 480 170" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const x0=30,w=420,MAX=1.3,X=v=>x0+Math.min(v,MAX)/MAX*w;
 const BANDS=[[0,0.3,'var(--bad)','severe'],[0.3,0.5,'var(--saf)','severe'],[0.5,0.7,'var(--iod)','moderate'],[0.7,0.9,'var(--mint)','mild'],[0.9,1.3,'var(--ok)','normal']];
 const read=v=>{
  if(v<0.3)return['Severe ischemia: tissue loss, gangrene','var(--bad)','Critical limb ischemia: revascularise (bypass or endovascular) unless saving the limb would threaten life; keep up medical therapy.'];
  if(v<0.5)return['Severe arterial insufficiency: ischemic rest pain','var(--saf)','Critical limb ischemia: rest pain (usually in the foot) is a clear indication for intervention.'];
  if(v<0.7)return['Moderate arterial insufficiency','var(--iod)','Claudication range: medical management first (ABCDE\'S); intervene only for disabling claudication.'];
  if(v<0.9)return['Mild arterial insufficiency','var(--mint)','Claudication range: medical management first (ABCDE\'S).'];
  return['Normal','var(--ok)','No arterial insufficiency by ABI.'];};
 const draw=()=>{
  b.querySelector('.anv').textContent=an;b.querySelector('.arv').textContent=ar;
  const v=an/ar,r=read(v);
  let g=T(x0,18,'ABI = ankle systolic ÷ arm systolic',{s:11.5,w:700});
  BANDS.forEach(([a,z,col,t])=>{g+=`<rect x="${X(a)}" y="40" width="${X(z)-X(a)}" height="34" fill="${col}" opacity=".28"/>`+T((X(a)+X(z))/2,62,t,{a:'middle',s:10.5,w:700});});
  [0,0.3,0.5,0.7,0.9,1.0,1.3].forEach(t=>{g+=`<line x1="${X(t)}" x2="${X(t)}" y1="74" y2="80" stroke="var(--mute)"/>`+T(X(t),94,t===1.3?'1.3+':t.toFixed(1),{a:'middle',s:9.5,c:'var(--mute)'});});
  g+=`<line x1="${X(v)}" x2="${X(v)}" y1="32" y2="82" stroke="var(--ink)" stroke-width="3"/><circle cx="${X(v)}" cy="32" r="6" fill="${r[1]}" stroke="var(--ink)"/>`;
  g+=T(Math.min(Math.max(X(v),70),410),124,'ABI '+v.toFixed(2),{a:'middle',s:15,w:800,c:r[1],h:1});
  g+=T(x0,152,'tissue loss',{s:10.5,c:'var(--bad)'})+T(X(0.4),152,'rest pain',{a:'middle',s:10.5,c:'var(--saf)'})+T(X(0.7),152,'claudication',{a:'middle',s:10.5,c:'var(--iod)'})+T(X(1.1),152,'normal',{a:'middle',s:10.5,c:'var(--ok)'});
  sv.innerHTML=g;
  let note='';
  if(v>=0.6&&v<0.9)note='<p class="small" style="margin:6px 0 0">The slide\'s mild (0.7-0.9) and moderate (0.6-0.8) bands overlap here.</p>';
  else if(v>=0.5&&v<0.6)note='<p class="small" style="margin:6px 0 0">The slide gives no band for 0.5-0.6; shown here as moderate.</p>';
  else if(v>1.0)note='<p class="small" style="margin:6px 0 0">The slide\'s normal range stops at 1.0.</p>';
  info.innerHTML=`<b>${an} ÷ ${ar} = ${v.toFixed(2)}: <span style="color:${r[1]}">${r[0]}</span>.</b><div class="rx">${r[2]}</div>${note}`;
 };
 const setP=i=>{cur=i;an=P[i].a;ar=P[i].r;b.querySelector('.ran').value=an;b.querySelector('.rar').value=ar;setPills(b.querySelector('.pp'),i);draw();};
 b.querySelector('.ran').oninput=e=>{an=c4xcl(+e.target.value,20,200);draw();};
 b.querySelector('.rar').oninput=e=>{ar=c4xcl(+e.target.value,90,200);draw();};
 b.querySelectorAll('.pp .pill').forEach(p=>p.onclick=()=>setP(+p.dataset.i));
 draw();
};

/* ---- AAA size, rupture risk and repair ---- */
V.c4xaaa=el=>{
 const b=frame(el,{t:'AAA: aneurysm or not, rupture risk and when to repair'});
 let d=4.5,sx=0,ty=0;
 const TY=['Degenerative, fusiform','Degenerative, saccular','Mycotic or pseudoaneurysm'];
 b.innerHTML=`<div class="vctl"><span class="small">Patient:</span>${pills(['Man','Woman'],sx,'ps')}</div><div class="vctl"><span class="small">Type:</span>${pills(TY,ty,'pt')}</div>
 <div class="vctl" style="flex-direction:column;align-items:stretch;gap:0"><label class="small">Infrarenal aortic diameter: <b class="dv"></b> cm</label><input type="range" min="1.5" max="8" step="0.1" value="${d}" class="rng2 rd" aria-label="Aortic diameter"></div>
 <svg viewBox="0 0 480 210" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const risk=x=>x<5?['under 1% a year','var(--ok)']:x<5.5?['not given on the slide (between the under 1% and 5-10% bands)','var(--iod)']:x<6?['5-10% a year','var(--saf)']:x<6.5?['10-15% a year','var(--bad)']:x<7?['15-20% a year','var(--bad)']:['about 30% a year','var(--bad)'];
 const draw=()=>{
  b.querySelector('.dv').textContent=d.toFixed(1);
  const cls=d<3?(d>2.05?['Ectasia (enlarged, under 50% above the normal 2 cm)','var(--iod)']:['Normal size (about 2 cm)','var(--ok)']):['Aneurysm (at least 50% above normal: 3 cm or more)','var(--bad)'];
  const thr=sx?5:5.5,rk=risk(d);
  let dec,dc;
  if(d<3){dec='Not an aneurysm.';dc='var(--ok)';}
  else if(ty===2){dec='<b>Repair regardless of size</b>: mycotic and pseudoaneurysms grow faster and rupture at smaller sizes.';dc='var(--bad)';}
  else if(d>=thr){dec=`<b>Repair</b> (threshold ${thr} cm in ${sx?'women':'men'}) if fit: EVAR if the anatomy suits, otherwise open repair.`;dc='var(--bad)';}
  else if(ty===1){dec='<b>Repair</b>: saccular morphology is an indication below the size threshold.';dc='var(--bad)';}
  else{dec=`<b>Watch</b>: below ${thr} cm there is no survival benefit from repair. Treat CV risk (CV events, not rupture, are the main cause of death); repair if it grows over 1 cm in a year or becomes symptomatic.`;dc='var(--ok)';}
  // aorta drawing: 24 px per cm of diameter; the neck is a normal 2 cm aorta
  const cx=100,top=26,bot=196,neck=24,R=Math.max(neck,d*12),mid=108,h=60;
  const sac=ty===1&&d>=3;
  let path;
  if(sac){path=`M${cx-neck} ${top} L${cx-neck} ${bot} L${cx+neck} ${bot} L${cx+neck} ${mid+h/2} Q${cx+neck+2*(R-neck)} ${mid+h/2+6} ${cx+neck+2*(R-neck)} ${mid} Q${cx+neck+2*(R-neck)} ${mid-h/2-6} ${cx+neck} ${mid-h/2} L${cx+neck} ${top} Z`;}
  else{path=`M${cx-neck} ${top} L${cx-neck} ${mid-h} Q${cx-R} ${mid-h/2} ${cx-R} ${mid} Q${cx-R} ${mid+h/2} ${cx-neck} ${mid+h} L${cx-neck} ${bot} L${cx+neck} ${bot} L${cx+neck} ${mid+h} Q${cx+R} ${mid+h/2} ${cx+R} ${mid} Q${cx+R} ${mid-h/2} ${cx+neck} ${mid-h} L${cx+neck} ${top} Z`;}
  let g=`<path d="${path}" fill="var(--rose-bg)" stroke="var(--rose)" stroke-width="2.5"/>`;
  g+=`<line x1="${cx-50}" x2="${cx-neck}" y1="${top+14}" y2="${top+14}" stroke="var(--rose)" stroke-width="4"/><line x1="${cx+neck}" x2="${cx+50}" y1="${top+14}" y2="${top+14}" stroke="var(--rose)" stroke-width="4"/>`+T(cx,top-6,'renal arteries',{a:'middle',s:10.5,c:'var(--mute)'});
  // scale bar
  const sx0=282,sw=185,S=v=>sx0+(v-1.5)/(8-1.5)*sw;
  g+=T(sx0,26,'Diameter (cm)',{s:11.5,w:700});
  [[1.5,3,'var(--ok)'],[3,thr,'var(--iod)'],[thr,8,'var(--bad)']].forEach(([a,z,col])=>{g+=`<rect x="${S(a)}" y="36" width="${S(z)-S(a)}" height="16" fill="${col}" opacity=".3"/>`;});
  [2,3,4,5,6,7,8].forEach(t=>{g+=`<line x1="${S(t)}" x2="${S(t)}" y1="52" y2="58" stroke="var(--mute)"/>`+T(S(t),70,t,{a:'middle',s:9.5,c:'var(--mute)'});});
  g+=`<line x1="${S(thr)}" x2="${S(thr)}" y1="30" y2="58" stroke="var(--bad)" stroke-width="2" stroke-dasharray="4 3"/>`+T(S(thr),86,'repair '+thr,{a:'middle',s:10.5,c:'var(--bad)',w:700});
  g+=`<circle cx="${S(d)}" cy="44" r="7" fill="var(--ink)"/>`;
  g+=T(sx0,118,d.toFixed(1)+' cm',{s:15,w:800});
  g+=T(sx0,140,cls[0].split(' (')[0],{s:12.5,w:800,c:cls[1]});
  g+=T(sx0,162,'Rupture risk:',{s:10.5,c:'var(--mute)'})+T(sx0,180,d>=3?rk[0].split(' (')[0]:'not applicable',{s:12.5,w:700,c:d>=3?rk[1]:'var(--mute)'});
  sv.innerHTML=g;
  info.innerHTML=`<b style="color:${cls[1]}">${cls[0]}.</b><div style="margin-top:6px">Annual rupture risk: <b>${d>=3?rk[0]:'not applicable'}</b>.</div><div class="rx" style="color:${dc}">${dec}</div><p class="small" style="margin:6px 0 0">Degenerative AAAs never regress and grow about 1-3 mm a year, faster when larger.</p>`;
 };
 b.querySelector('.rd').oninput=e=>{d=c4xcl(+e.target.value,1.5,8);draw();};
 b.querySelectorAll('.ps .pill').forEach(p=>p.onclick=()=>{sx=+p.dataset.i;setPills(b.querySelector('.ps'),sx);draw();});
 b.querySelectorAll('.pt .pill').forEach(p=>p.onclick=()=>{ty=+p.dataset.i;setPills(b.querySelector('.pt'),ty);draw();});
 draw();
};

VMAPX['c4-chd']=Object.assign(VMAPX['c4-chd']||{},{'The approach: pink or blue, and pulmonary blood flow':['c4xshunt']});
VMAPX['c4-pvd']=Object.assign(VMAPX['c4-pvd']||{},{'Chronic disease: claudication and the ABI':['c4xabi']});
VMAPX['c4-aneur']=Object.assign(VMAPX['c4-aneur']||{},{'Rupture risk and when to repair':['c4xaaa']});
