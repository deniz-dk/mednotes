/* ================= WEEK 1 VISUALS: the normal heart ================= */
Object.assign(VTXT,{
c1ap:['Action potentials and their channels','Pick a cell type, then a phase. The trace highlights that phase and the panel shows which channels are open and which way the ions move.','Ventricular cells rest at about −90 mV (K+ leak). Phase 0 is fast Na+ in, phase 2 is the plateau where slow Ca2+ in balances K+ out, phase 3 is K+ out. SA node cells rest at −55 to −60 mV and leak positive ions in until they fire at about −40 mV; skeletal muscle has the Na+ spike but no plateau.'],
c1ecg:['ECG paper: rate, intervals and ST changes','Pick a pattern to see how ischemia and infarction change the complex, then an interval to measure on the first complex. Drag the slider to change the gap between beats (in large boxes).','Small box 40 ms, large box 0.2 s: HR = 300 ÷ large boxes = 60 ÷ RR (s). Normal PR 120-200 ms, QRS 80-120 ms, QTc ≤ 440 (male) or ≤ 460 (female). ST elevation = transmural infarction, ST depression = subendocardial ischemia, T inversion = ischemia or evolving infarct, Q waves = completed infarct.'],
c1wig:['The cardiac cycle, one phase at a time','Pick a phase, or let it play. The shaded band marks that phase on the pressure, volume, ECG and heart-sound traces; the panel lists valves and markers.','All four valves are closed in isovolumetric contraction and relaxation. S1 (AV valves close) starts isovolumetric contraction; S2 (aortic and pulmonary close) starts isovolumetric relaxation, at the dicrotic notch. The ECG comes slightly before the mechanical event it triggers.'],
c1pv:['Pressure-volume loop: preload, afterload, contractility','Pick a preset or drag the sliders. The grey loop is normal for comparison; the dashed lines are the filling (diastolic) curve and the end-systolic line.','The loop runs counter-clockwise and its width is the stroke volume. Systolic failure (weak contractility) shifts the loop right with a low EF; diastolic failure (stiff ventricle) keeps the EF but needs a much higher filling pressure, which backs up into the lungs.'],
c1fs:['Frank-Starling curves and afterload','Pick a heart (normal, failing or more contractile), then drag preload (EDV) and switch afterload to high.','More stretch gives more stroke volume until the curve flattens. The failing heart\'s curve is low and flat, so extra volume mostly adds congestion; more contractility lifts the curve. A normal heart barely notices a rise in afterload, but the failing heart\'s stroke volume falls sharply.']
});

const c1cl=(v,a,z)=>Math.min(z,Math.max(a,isNaN(v)?a:v));
const c1path=(pts,X,Y)=>pts.map((p,i)=>(i?'L':'M')+X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1)).join('');
const c1lerp=(pts,t)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const a=pts[i-1],b=pts[i],u=(t-a[0])/((b[0]-a[0])||1);return a[1]+(b[1]-a[1])*u;}}return pts[pts.length-1][1];};
const c1smooth=(pts,t)=>{for(let i=1;i<pts.length;i++){if(t<=pts[i][0]){const a=pts[i-1],b=pts[i],u=(t-a[0])/((b[0]-a[0])||1);return a[1]+(b[1]-a[1])*(1-Math.cos(Math.PI*u))/2;}}return pts[pts.length-1][1];};
const c1seg=(pts,t0,t1)=>{const o=[[t0,c1lerp(pts,t0)]];pts.forEach(p=>{if(p[0]>t0&&p[0]<t1)o.push(p);});o.push([t1,c1lerp(pts,t1)]);return o;};

/* ---- cardiac, nodal and skeletal action potentials ---- */
V.c1ap=el=>{
 const b=frame(el,{t:'Action potentials and their channels'});
 const OPEN='var(--ok)',SHUT='var(--mute)',INACT='var(--bad)';
 const M=[
  {n:'Ventricular muscle',pts:[[0,-90],[40,-90],[44,22],[50,10],[60,4],[150,1],[230,-7],[250,-18],[270,-42],[290,-70],[305,-85],[320,-90],[400,-90]],
   ph:[
    {n:'4',at:[360,-80],t:'Phase 4: resting potential',r:[[0,40],[320,400]],ch:[['Na+ (fast)','closed, ready',SHUT,''],['Ca2+ (slow)','closed',SHUT,''],['K+ (leak)','open',OPEN,'out']],tx:'K+ leak channels (and the Na+/K+ pump) hold the cell at about −90 mV, negative inside.'},
    {n:'0',at:[42,30],t:'Phase 0: depolarization',r:[[40,44]],ch:[['Na+ (fast)','OPEN',OPEN,'in'],['Ca2+ (slow)','starting to open',SHUT,''],['K+','mostly closed',SHUT,'']],tx:'At threshold the fast voltage-gated Na+ channels open and Na+ rushes in: the rapid upstroke.'},
    {n:'1',at:[52,20],t:'Phase 1: early repolarization',r:[[44,60]],ch:[['Na+ (fast)','inactivated',INACT,''],['Ca2+ (slow)','opening',SHUT,''],['K+','open',OPEN,'out']],tx:'The fast Na+ channels close (inactivate) and K+ channels open, so K+ leaves: a small notch.'},
    {n:'2',at:[150,14],t:'Phase 2: plateau',r:[[60,240]],ch:[['Na+ (fast)','inactivated',INACT,''],['Ca2+ (slow)','OPEN',OPEN,'in'],['K+','open',OPEN,'out']],tx:'Slow Ca2+ channels let Ca2+ in at the same rate K+ leaves, so the voltage stays flat. This plateau is what skeletal muscle lacks, and its Ca2+ triggers contraction.'},
    {n:'3',at:[283,-48],t:'Phase 3: late repolarization',r:[[240,320]],ch:[['Na+ (fast)','recovering',SHUT,''],['Ca2+ (slow)','closed',SHUT,''],['K+','open',OPEN,'out']],tx:'The Ca2+ channels close while K+ keeps flowing out, so the cell returns to −90 mV.'}]},
  {n:'SA node',pts:[[0,-60],[60,-57],[150,-51],[220,-44],[240,-40],[255,-28],[270,-10],[285,3],[295,6],[305,3],[320,-10],[340,-30],[355,-48],[370,-58],[385,-60],[400,-59]],
   ph:[
    {n:'4',at:[130,-64],t:'Phase 4: pacemaker drift',r:[[0,240],[370,400]],ch:[['Na+/Ca2+ leak','open',OPEN,'in'],['Ca2+ (voltage-gated)','closed',SHUT,''],['K+','closing',SHUT,'']],tx:'No true rest: starting near −55 to −60 mV, a leak of Na+ and Ca2+ into the cell makes the voltage drift up toward threshold (about −40 mV). This is rhythmicity.'},
    {n:'0',at:[252,-10],t:'Phase 0: nodal upstroke',r:[[240,295]],ch:[['Na+/Ca2+ leak','open',OPEN,'in'],['Ca2+ (voltage-gated)','OPEN',OPEN,'in'],['K+','closed',SHUT,'']],tx:'At about −40 mV voltage-gated Ca2+ channels open and fire the action potential; the upstroke is slower than in muscle.'},
    {n:'3',at:[350,-24],t:'Phase 3: repolarization',r:[[295,370]],ch:[['Na+/Ca2+ leak','reduced',SHUT,''],['Ca2+ (voltage-gated)','closed',SHUT,''],['K+','open',OPEN,'out']],tx:'Inward channels close and voltage-gated K+ channels open, returning the cell toward −60 mV, and the drift starts again.'}]},
  {n:'Skeletal muscle',pts:[[0,-90],[40,-90],[41.5,30],[43,5],[45,-78],[48,-93],[56,-90],[400,-90]],
   ph:[
    {n:'Rest',at:[200,-80],t:'Resting',r:[[0,40],[56,400]],ch:[['Na+ (fast)','closed, ready',SHUT,''],['Ca2+','none at the membrane',SHUT,''],['K+ (leak)','open',OPEN,'out']],tx:'Rests near −90 mV like cardiac muscle.'},
    {n:'Depol',at:[46,24,'start'],t:'Depolarization',r:[[40,41.5]],ch:[['Na+ (fast)','OPEN',OPEN,'in'],['Ca2+','no plateau channel',SHUT,''],['K+','closed',SHUT,'']],tx:'The same fast Na+ spike as cardiac muscle...'},
    {n:'Repol',at:[52,-58,'start'],t:'Repolarization',r:[[41.5,56]],ch:[['Na+ (fast)','inactivated',INACT,''],['Ca2+','no plateau channel',SHUT,''],['K+','open',OPEN,'out']],tx:'...but repolarization follows at once: no plateau, so the action potential lasts only a few milliseconds.'}]}];
 let m=0,p=0;
 b.innerHTML=`<div class="vctl"><span class="small">Cell:</span>${pills(M.map(x=>x.n),0,'pm')}</div><div class="vctl pph"></div><svg viewBox="0 0 480 220" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo'),pp=b.querySelector('.pph');
 const X=t=>40+t/400*290,Y=v=>195-(v+100)/140*175;
 const drawPills=()=>{pp.innerHTML='<span class="small">Phase:</span>'+pills(M[m].ph.map(x=>m===2?x.t:x.n),p,'pq');pp.querySelectorAll('.pill').forEach(q=>q.onclick=()=>{p=+q.dataset.i;setPills(pp,p);draw();});};
 const draw=()=>{
  const C=M[m],P=C.ph[p];
  let g=T(40,12,'Membrane potential (mV)',{s:11.5,w:700});
  [-90,-60,-40,0,20].forEach(v=>{g+=`<line x1="40" x2="330" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)" ${v===-40&&m===1?'stroke-dasharray="5 4"':''}/>`+T(35,Y(v)+4,v,{a:'end',s:9.5,c:'var(--mute)'});});
  if(m===1)g+=T(328,Y(-40)-4,'threshold ≈ −40',{a:'end',s:10.5,c:'var(--mute)'});
  g+=T(185,214,'Time (one cardiac beat; the skeletal spike lasts a few ms)',{a:'middle',s:10.5,c:'var(--mute)'});
  g+=`<path d="${c1path(C.pts,X,Y)}" fill="none" stroke="var(--line)" stroke-width="3"/>`;
  P.r.forEach(r=>{g+=`<path d="${c1path(c1seg(C.pts,r[0],r[1]),X,Y)}" fill="none" stroke="var(--vio)" stroke-width="4.5" stroke-linecap="round"/>`;});
  C.ph.forEach(q=>{g+=T(X(q.at[0]),Y(q.at[1]),q.n,{a:q.at[2]||'middle',s:12,w:800,c:'var(--mute)',h:1});});
  // channel panel
  g+=T(405,12,'Channels',{a:'middle',s:11.5,w:700});
  P.ch.forEach((c,i)=>{const y0=30+i*58;
   g+=`<rect x="342" y="${y0}" width="128" height="50" rx="9" fill="var(--panel)" stroke="${c[2]}" stroke-width="2"/>`;
   g+=T(406,y0+17,c[0],{a:'middle',s:11.5,w:800});
   g+=T(406,y0+33,c[1],{a:'middle',s:10.5,c:c[2],w:700});
   if(c[3])g+=T(406,y0+46,c[3]==='in'?'↓ ions flow IN':'↑ ions flow OUT',{a:'middle',s:10,c:'var(--saf)',w:700});});
  sv.innerHTML=g;
  info.innerHTML=`<b>${C.n} · ${P.t}.</b> ${P.tx}`;
 };
 b.querySelectorAll('.pm .pill').forEach(q=>q.onclick=()=>{m=+q.dataset.i;p=Math.min(p,M[m].ph.length-1);setPills(b.querySelector('.pm'),m);drawPills();draw();});
 drawPills();draw();
};

/* ---- ECG paper, rate and ST patterns ---- */
V.c1ecg=el=>{
 const b=frame(el,{t:'ECG paper: rate, intervals and ST changes'});
 const MORPH=[{n:'Normal',tx:'A normal complex: flat ST segment and upright T.'},
  {n:'ST elevation',tx:'<b>ST elevation</b> = transmural infarction (look for it in the leads of one territory).'},
  {n:'ST depression',tx:'<b>ST depression</b> = subendocardial ischemia, not necessarily infarction.'},
  {n:'T inversion',tx:'<b>T wave inversion</b> = ischemia, or evolving changes after an infarction.'},
  {n:'Q waves',tx:'<b>Q waves</b> = a completed transmural infarction; they persist on later ECGs.'}];
 const INT=[{n:'None'},{n:'PR',a:0,z:160,txt:'PR 160 ms (4 small boxes): normal 120-200 ms'},{n:'QRS',a:160,z:260,txt:'QRS 100 ms (2.5 small boxes): normal 80-120 ms'},{n:'QT',a:160,z:520,txt:'QT 360 ms: corrected QT normal ≤ 440 (male), ≤ 460 (female)'}];
 let boxes=4,mo=0,iv=0;
 b.innerHTML=`<div class="vctl"><span class="small">Pattern:</span>${pills(MORPH.map(x=>x.n),0,'pmo')}</div><div class="vctl"><span class="small">Measure:</span>${pills(INT.map(x=>x.n),0,'piv')}</div>
 <div class="vctl" style="flex-direction:column;align-items:stretch;gap:0"><label class="small">Large boxes between beats: <b class="bxv"></b></label><input type="range" min="2.75" max="7" step="0.25" value="${boxes}" class="rng2 rbx" aria-label="Large boxes between beats"></div>
 <svg viewBox="0 0 480 196" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const SB=6,x0=14,base=128,MV=10*SB; // 1 small box = 6 px; 1 mV = 10 mm
 const msX=ms=>x0+40+ms/40*SB; // calibration pulse takes the first ~40 px
 const complex=(t,k)=>{ // t ms from P onset; returns mV
  let v=0;const st=k===1?0.22:k===2?-0.16:0;
  if(t>=0&&t<100)v+=0.15*Math.sin(Math.PI*t/100);
  if(t>=160&&t<260){const q=k===4?-0.45:-0.1,r=k===4?0.55:1.2,s=-0.3;
   const pts=[[160,0],[175,q],[200,r],[230,s],[260,st]];v+=c1lerp(pts,t);}
  if(t>=260&&t<340)v+=st;
  if(t>=340&&t<520){const amp=k===3?-0.32:0.32;const u=(t-340)/180;v+=st*(1-u)+amp*Math.sin(Math.PI*u);}
  if(k===1&&t>=260&&t<420)v+=0.08*Math.sin(Math.PI*(t-260)/160);
  return v;};
 const draw=()=>{
  const RR=boxes*200,hr=60000/RR,W=456;let g='';
  for(let i=0;i<=W/SB;i++){const x=x0+i*SB;g+=`<line x1="${x}" x2="${x}" y1="20" y2="188" stroke="var(--rose-bg)" stroke-width="${i%5?0.6:1.4}"/>`;}
  for(let j=0;j<=28;j++){const y=20+j*SB;g+=`<line x1="${x0}" x2="${x0+W}" y1="${y}" y2="${y}" stroke="var(--rose-bg)" stroke-width="${j%5?0.6:1.4}"/>`;}
  g+=`<path d="M${x0} ${base} L${x0+6} ${base} L${x0+6} ${base-MV} L${x0+18} ${base-MV} L${x0+18} ${base} L${x0+40} ${base}" fill="none" stroke="var(--ink)" stroke-width="1.6"/>`+T(x0+12,base-MV-5,'1 mV',{a:'middle',s:9.5,c:'var(--mute)'});
  const I=INT[iv];
  if(iv){g+=`<rect x="${msX(I.a)}" y="22" width="${msX(I.z)-msX(I.a)}" height="164" fill="var(--vio-bg)" opacity=".85"/>`+T((msX(I.a)+msX(I.z))/2,34,I.n,{a:'middle',s:12,w:800,c:'var(--vio)',h:1});}
  let d='';const tmax=(W-40)/SB*40;
  for(let t=0;t<=tmax;t+=4){const tb=t%RR,v=complex(tb,mo);d+=(t?'L':'M')+msX(t).toFixed(1)+' '+(base-v*MV).toFixed(1);}
  g+=`<path d="${d}" fill="none" stroke="var(--ink)" stroke-width="1.8"/>`;
  // RR marker between first two R waves
  const r1=msX(200),r2=msX(200+RR);
  if(r2<x0+W-4){g+=`<line x1="${r1}" x2="${r2}" y1="176" y2="176" stroke="var(--vio)" stroke-width="2"/><line x1="${r1}" x2="${r1}" y1="170" y2="182" stroke="var(--vio)" stroke-width="2"/><line x1="${r2}" x2="${r2}" y1="170" y2="182" stroke="var(--vio)" stroke-width="2"/>`+T((r1+r2)/2,172,'RR = '+boxes+' large boxes',{a:'middle',s:10.5,w:700,c:'var(--vio)',h:1});}
  g+=T(x0,14,'25 mm/s · small box 40 ms, 0.1 mV · large box 0.2 s',{s:11.5,w:700});
  sv.innerHTML=g;
  b.querySelector('.bxv').textContent=boxes;
  info.innerHTML=`<b>RR = ${boxes} large boxes = ${(RR/1000).toFixed(2)} s → HR = 60 ÷ ${(RR/1000).toFixed(2)} = ${Math.round(hr)} bpm</b> (300 ÷ ${boxes}).<div class="rx">${MORPH[mo].tx}</div>${iv?`<p class="small" style="margin:6px 0 0">${I.txt}</p>`:''}`;
 };
 b.querySelector('.rbx').oninput=e=>{boxes=c1cl(+e.target.value,2.75,7);draw();};
 b.querySelectorAll('.pmo .pill').forEach(q=>q.onclick=()=>{mo=+q.dataset.i;setPills(b.querySelector('.pmo'),mo);draw();});
 b.querySelectorAll('.piv .pill').forEach(q=>q.onclick=()=>{iv=+q.dataset.i;setPills(b.querySelector('.piv'),iv);draw();});
 draw();
};

/* ---- the cardiac cycle (Wiggers-style) ---- */
V.c1wig=el=>{
 const b=frame(el,{t:'The cardiac cycle, one phase at a time'});
 const TT=0.85;
 const LV=[[0,4],[0.05,4.5],[0.09,8],[0.13,10],[0.18,80],[0.27,120],[0.42,100],[0.49,4],[0.62,2.5],[0.85,4]];
 const AO=[[0,84],[0.18,79],[0.27,118],[0.42,98],[0.435,92],[0.46,97],[0.85,84]];
 const LA=[[0,5],[0.05,5.5],[0.09,10],[0.13,5],[0.16,8],[0.21,3],[0.46,12],[0.58,4],[0.85,5]];
 const VOL=[[0,108],[0.05,110],[0.13,122],[0.18,122],[0.29,68],[0.42,52],[0.49,52],[0.62,98],[0.85,108]];
 const ecg=t=>{let v=0;if(t<0.07)v+=0.15*Math.sin(Math.PI*t/0.07);if(t>=0.11&&t<0.15)v+=c1lerp([[0.11,0],[0.115,-0.1],[0.125,1],[0.135,-0.25],[0.15,0]],t);if(t>=0.30&&t<0.40)v+=0.3*Math.sin(Math.PI*(t-0.30)/0.10);return v;};
 const PH=[
  {s:'1. Atrial systole',n:'Atrial systole',r:[[0.05,0.13]],av:'open',sl:'closed',tx:'The atria contract and top up the ventricle (a small share at rest, more with fast rates or a stiff ventricle). Lost in atrial fibrillation.',mk:'P wave just before; <b>a</b> wave; S4 if the ventricle is stiff'},
  {s:'2. Isovol. contraction',n:'Isovolumetric contraction',r:[[0.13,0.18]],av:'closed',sl:'closed',tx:'The ventricle contracts with <b>all valves closed</b>: pressure shoots up, volume stays at the end-diastolic volume (about 120 mL).',mk:'QRS; AV valves close = <b>S1</b>; <b>c</b> wave'},
  {s:'3. Rapid ejection',n:'Rapid ejection',r:[[0.18,0.29]],av:'closed',sl:'open',tx:'LV pressure exceeds aortic pressure, the aortic valve opens and most of the stroke volume leaves; LV and aortic pressures are almost equal.',mk:'Atria filling behind closed AV valves'},
  {s:'4. Reduced ejection',n:'Reduced ejection',r:[[0.29,0.42]],av:'closed',sl:'open',tx:'Ejection slows and the ventricles repolarize; volume falls toward the end-systolic volume (about 50 mL).',mk:'T wave; <b>v</b> wave building'},
  {s:'5. Isovol. relaxation',n:'Isovolumetric relaxation',r:[[0.42,0.49]],av:'closed',sl:'closed',tx:'Aortic pressure is now above LV pressure, so the aortic valve shuts; with <b>all valves closed</b> the ventricle relaxes (an active, energy-using step) at constant volume.',mk:'Aortic and pulmonary valves close = <b>S2</b>; dicrotic notch'},
  {s:'6. Rapid filling',n:'Rapid filling',r:[[0.49,0.62]],av:'open',sl:'closed',tx:'LV pressure falls below atrial pressure, the mitral valve opens and the full atrium empties quickly into the ventricle.',mk:'S3 if the ventricle is dilated; y descent'},
  {s:'7. Diastasis',n:'Reduced filling (diastasis)',r:[[0.62,0.85],[0,0.05]],av:'open',sl:'closed',tx:'Slow filling with a gradual rise in ventricular pressure; then the cycle starts again with atrial systole.',mk:'Quiet: no sounds'}];
 let ph=1;
 b.innerHTML=`<div class="vctl">${pills(PH.map(x=>x.s),ph,'pw')}</div><svg viewBox="0 0 480 300" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const X=t=>62+t/TT*404,YP=p=>150-p*0.98,YV=v=>222-(v-50)*0.72,YE=v=>262-v*22;
 const line=(pts,Y,f)=>{let d='';for(let i=0;i<=170;i++){const t=i/170*TT;d+=(i?'L':'M')+X(t).toFixed(1)+' '+Y(f(pts,t)).toFixed(1);}return d;};
 const draw=()=>{
  const P=PH[ph];let g='';
  P.r.forEach(r=>{g+=`<rect x="${X(r[0])}" y="16" width="${X(r[1])-X(r[0])}" height="280" fill="var(--vio-bg)"/>`;});
  [0,40,80,120].forEach(v=>{g+=`<line x1="62" x2="466" y1="${YP(v)}" y2="${YP(v)}" stroke="var(--line)"/>`+T(57,YP(v)+4,v,{a:'end',s:9.5,c:'var(--mute)'});});
  g+=T(4,24,'mmHg',{s:11.5,w:700})+T(4,170,'mL',{s:11.5,w:700});
  [60,90,120].forEach(v=>{g+=`<line x1="62" x2="466" y1="${YV(v)}" y2="${YV(v)}" stroke="var(--line)" stroke-dasharray="2 4"/>`+T(57,YV(v)+4,v,{a:'end',s:9.5,c:'var(--mute)'});});
  g+=`<path d="${line(AO,YP,c1smooth)}" fill="none" stroke="var(--bad)" stroke-width="2.2"/>`;
  g+=`<path d="${line(LV,YP,c1smooth)}" fill="none" stroke="var(--ink)" stroke-width="2.2"/>`;
  g+=`<path d="${line(LA,YP,c1smooth)}" fill="none" stroke="var(--sky)" stroke-width="2"/>`;
  g+=`<path d="${line(VOL,YV,c1smooth)}" fill="none" stroke="var(--vio)" stroke-width="2.2"/>`;
  let d='';for(let i=0;i<=340;i++){const t=i/340*TT;d+=(i?'L':'M')+X(t).toFixed(1)+' '+YE(ecg(t)).toFixed(1);}
  g+=`<path d="${d}" fill="none" stroke="var(--saf)" stroke-width="1.8"/>`;
  g+=T(470,YP(86),'Aorta',{a:'end',s:10.5,w:700,c:'var(--bad)',h:1})+T(X(0.25),YP(124),'LV',{a:'middle',s:10.5,w:700,c:'var(--ink)',h:1})+T(470,YP(9),'LA',{a:'end',s:10.5,w:700,c:'var(--sky)',h:1})+T(470,YV(112),'LV volume',{a:'end',s:10.5,w:700,c:'var(--vio)',h:1})+T(470,YE(0.55),'ECG',{a:'end',s:10.5,w:700,c:'var(--saf)',h:1});
  [['S4',0.11,1],['S1',0.16,0],['S2',0.425,0],['S3',0.53,1]].forEach(s=>{const x=X(s[1]);g+=`<line x1="${x}" x2="${x}" y1="282" y2="297" stroke="var(--mute)" stroke-width="${s[2]?1.2:2.4}" ${s[2]?'stroke-dasharray="2 2"':''}/>`+T(x,280,s[0],{a:'middle',s:10.5,w:800,c:s[2]?'var(--mute)':'var(--ink)'});});
  [['a',0.09,10],['c',0.16,8],['v',0.46,12]].forEach(w=>{g+=T(X(w[1]),YP(w[2])-5,w[0],{a:'middle',s:10,w:800,c:'var(--sky)',h:1});});
  g+=T(X(0.435)+4,YP(104),'notch',{s:10.5,c:'var(--bad)',h:1});
  sv.innerHTML=g;
  const st=(v,n)=>`<b style="color:${v==='open'?'var(--ok)':'var(--bad)'}">${n} ${v}</b>`;
  info.innerHTML=`<b>${P.n}.</b> ${P.tx}<div style="margin-top:4px">${st(P.av,'AV (mitral, tricuspid)')} · ${st(P.sl,'semilunar (aortic, pulmonary)')}</div><div class="rx">${P.mk}</div>`;
 };
 const pause=ticker(el,2600,()=>{ph=(ph+1)%PH.length;setPills(b.querySelector('.pw'),ph);draw();});
 b.querySelectorAll('.pw .pill').forEach(q=>q.onclick=()=>{pause();ph=+q.dataset.i;setPills(b.querySelector('.pw'),ph);draw();});
 draw();
};

/* ---- pressure-volume loop ---- */
V.c1pv=el=>{
 const b=frame(el,{t:'Pressure-volume loop: preload, afterload, contractility'});
 const PRE=[{n:'Normal',edv:120,ao:80,ees:2.5,A:0.6,k:0.03,tx:'Normal: EDV about 120 mL, ESV about 50 mL, EF about 60%.'},
  {n:'Systolic failure (HFrEF)',edv:165,ao:75,ees:0.9,A:0.6,k:0.03,tx:'Systolic failure: weak contractility (flat end-systolic line), so the ventricle dilates (↑EDV, ↑ESV), EDP rises and SV and EF fall.'},
  {n:'Diastolic failure (HFpEF)',edv:112,ao:85,ees:2.6,A:1.0,k:0.04,tx:'Diastolic failure: a stiff ventricle (steep filling curve) needs a much higher EDP for the same volume; SV and EF are preserved.'}];
 let s=Object.assign({},PRE[0]),pi=0;const V0=10,VD=40;
 b.innerHTML=`<div class="vctl"><span class="small">Preset:</span>${pills(PRE.map(x=>x.n),0,'ppv')}</div>
 <div class="vctl" style="flex-direction:column;align-items:stretch;gap:0"><label class="small">Preload (EDV): <b class="pv1"></b> mL</label><input type="range" min="80" max="200" step="1" class="rng2 r1" aria-label="End-diastolic volume">
 <label class="small">Afterload (aortic pressure when the valve opens): <b class="pv2"></b> mmHg</label><input type="range" min="50" max="130" step="1" class="rng2 r2" aria-label="Afterload">
 <label class="small">Contractility (end-systolic slope): <b class="pv3"></b></label><input type="range" min="0.6" max="4" step="0.1" class="rng2 r3" aria-label="Contractility"></div>
 <svg viewBox="0 0 480 240" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const X=v=>50+(v-0)/230*410,Y=p=>215-p/170*200;
 const edp=(v,q)=>Math.max(0,q.A*(Math.exp(q.k*(v-VD))-1));
 const loop=q=>{const esp=q.ao+20;let esv=V0+esp/q.ees;esv=Math.min(esv,q.edv-5);const sv_=q.edv-esv;const pts=[];
  for(let i=0;i<=24;i++){const v=esv+(q.edv-esv)*i/24;pts.push([v,edp(v,q)]);}
  const P1=edp(q.edv,q);for(let i=1;i<=8;i++)pts.push([q.edv,P1+(q.ao-P1)*i/8]);
  for(let i=1;i<=24;i++){const u=i/24;pts.push([q.edv-sv_*u,q.ao+(esp-q.ao)*u+22*Math.sin(Math.PI*u)]);}
  const P0=edp(esv,q);for(let i=1;i<=8;i++)pts.push([esv,esp+(P0-esp)*i/8]);
  return {pts,esv,sv:sv_,ef:sv_/q.edv,edpv:P1,esp};};
 const draw=()=>{
  const L=loop(s),N=loop(PRE[0]);let g='';
  [0,50,100,150].forEach(p=>{g+=`<line x1="50" x2="460" y1="${Y(p)}" y2="${Y(p)}" stroke="var(--line)"/>`+T(45,Y(p)+4,p,{a:'end',s:9.5,c:'var(--mute)'});});
  [50,100,150,200].forEach(v=>{g+=T(X(v),230,v,{a:'middle',s:9.5,c:'var(--mute)'});});
  g+=T(255,240,'LV volume (mL)',{a:'middle',s:10.5,c:'var(--mute)'})+T(50,12,'LV pressure (mmHg)',{s:11.5,w:700});
  let d='';for(let v=VD;v<=215;v+=3){const p=edp(v,s);if(p>165)break;d+=(d?'L':'M')+X(v).toFixed(1)+' '+Y(p).toFixed(1);}
  g+=`<path d="${d}" fill="none" stroke="var(--sky)" stroke-width="1.5" stroke-dasharray="5 4"/>`;
  const vE=Math.min(215,V0+165/s.ees);g+=`<line x1="${X(V0)}" y1="${Y(0)}" x2="${X(vE)}" y2="${Y((vE-V0)*s.ees)}" stroke="var(--bad)" stroke-width="1.5" stroke-dasharray="5 4"/>`;
  if(pi||s.edv!==120||s.ao!==80||s.ees!==2.5)g+=`<path d="${c1path(N.pts,X,Y)}Z" fill="none" stroke="var(--mute)" stroke-width="1.5" opacity=".6"/>`;
  g+=`<path d="${c1path(L.pts,X,Y)}Z" fill="var(--vio-bg)" stroke="var(--vio)" stroke-width="2.6"/>`;
  g+=T((X(L.esv)+X(s.edv))/2,Y(L.esp+30)-4,'SV '+Math.round(L.sv)+' mL',{a:'middle',s:11.5,w:800,c:'var(--saf)',h:1});
  g+=T(X(s.edv)+5,Y(L.edpv)-4,'EDV',{s:10.5,w:700,c:'var(--vio)',h:1})+T(X(L.esv)-5,Y(L.esp)-4,'ESV',{a:'end',s:10.5,w:700,c:'var(--vio)',h:1});
  sv.innerHTML=g;
  b.querySelector('.pv1').textContent=s.edv;b.querySelector('.pv2').textContent=s.ao;b.querySelector('.pv3').textContent=s.ees.toFixed(1);
  b.querySelector('.r1').value=s.edv;b.querySelector('.r2').value=s.ao;b.querySelector('.r3').value=s.ees;
  const hi=L.edpv>2.2*edp(120,PRE[0]);
  info.innerHTML=`<b>EDV ${s.edv} mL · ESV ${Math.round(L.esv)} mL · SV ${Math.round(L.sv)} mL · EF ${Math.round(L.ef*100)}% · EDP ${L.edpv.toFixed(0)} mmHg</b><div class="rx">${pi>=0?PRE[pi].tx:'Custom settings.'}${hi?' The high filling pressure is transmitted back to the lungs (pulmonary edema).':''}</div>`;
 };
 const set=k=>e=>{s[k]=+e.target.value;pi=-1;setPills(b.querySelector('.ppv'),-1);draw();};
 b.querySelector('.r1').oninput=set('edv');b.querySelector('.r2').oninput=set('ao');b.querySelector('.r3').oninput=set('ees');
 b.querySelectorAll('.ppv .pill').forEach(q=>q.onclick=()=>{pi=+q.dataset.i;s=Object.assign({},PRE[pi]);setPills(b.querySelector('.ppv'),pi);draw();});
 draw();
};

/* ---- Frank-Starling curves ---- */
V.c1fs=el=>{
 const b=frame(el,{t:'Frank-Starling curves and afterload'});
 const H=[{n:'Normal heart',mx:120,tau:65,af:0.93,c:'var(--ok)'},{n:'Failing heart',mx:55,tau:50,af:0.6,c:'var(--bad)'},{n:'↑ Contractility',mx:150,tau:60,af:0.95,c:'var(--vio)'}];
 let edv=120,h=0,hiA=0;
 b.innerHTML=`<div class="vctl"><span class="small">Heart:</span>${pills(H.map(x=>x.n),0,'ph')}</div><div class="vctl"><span class="small">Afterload:</span>${pills(['Normal','High'],0,'pa')}</div>
 <div class="vctl" style="flex-direction:column;align-items:stretch;gap:0"><label class="small">Preload (EDV): <b class="fv"></b> mL</label><input type="range" min="70" max="240" step="1" value="${edv}" class="rng2 rf" aria-label="Preload"></div>
 <svg viewBox="0 0 480 232" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const X=v=>50+(v-60)/190*400,Y=s=>200-s/160*180;
 const SV=(q,v)=>Math.max(0,q.mx*(1-Math.exp(-(v-60)/q.tau)))*(hiA?q.af:1);
 const draw=()=>{
  let g=`<rect x="${X(185)}" y="18" width="${X(250)-X(185)}" height="182" fill="var(--bad-bg)" opacity=".7"/>`+T((X(185)+X(250))/2,182,'congestion',{a:'middle',s:10.5,w:700,c:'var(--bad)'})+T((X(185)+X(250))/2,195,'(high filling pressure)',{a:'middle',s:10.5,c:'var(--bad)'});
  [0,40,80,120,160].forEach(s=>{g+=`<line x1="50" x2="450" y1="${Y(s)}" y2="${Y(s)}" stroke="var(--line)"/>`+T(45,Y(s)+4,s,{a:'end',s:9.5,c:'var(--mute)'});});
  [80,120,160,200,240].forEach(v=>{g+=T(X(v),214,v,{a:'middle',s:9.5,c:'var(--mute)'});});
  g+=T(50,12,'Stroke volume (mL)',{s:11.5,w:700})+T(250,230,'Preload: EDV (mL)',{a:'middle',s:10.5,c:'var(--mute)'});
  H.forEach((q,i)=>{let d='';for(let v=60;v<=250;v+=4)d+=(v>60?'L':'M')+X(v).toFixed(1)+' '+Y(SV(q,v)).toFixed(1);g+=`<path d="${d}" fill="none" stroke="${q.c}" stroke-width="${i===h?3.2:1.6}" opacity="${i===h?1:.45}"/>`;g+=T(X(244),Y(SV(q,244))-6,q.n,{a:'end',s:10.5,w:700,c:q.c,h:1});});
  const q=H[h],y=SV(q,edv);
  g+=`<line x1="${X(edv)}" x2="${X(edv)}" y1="${Y(0)}" y2="${Y(y)}" stroke="var(--mute)" stroke-dasharray="3 3"/><circle cx="${X(edv)}" cy="${Y(y)}" r="6" fill="${q.c}" stroke="var(--panel)" stroke-width="2"/>`;
  sv.innerHTML=g;b.querySelector('.fv').textContent=edv;
  const gain=SV(q,Math.min(250,edv+20))-y;
  let tx=h===1?'The failing heart sits on a low, flat curve: ':'';
  tx+=gain>8?'still on the rising part: more filling gives a clear rise in stroke volume.':'on the flat part: more filling adds little stroke volume.';
  if(edv>185)tx+=' At this preload filling pressures are high, so fluid backs up (pulmonary edema).';
  if(hiA)tx+=h===1?' <b>High afterload</b> cuts the failing heart\'s stroke volume sharply.':' <b>High afterload</b> barely changes a normal heart\'s stroke volume.';
  info.innerHTML=`<b>${q.n}: EDV ${edv} mL → SV ${Math.round(y)} mL</b> (+20 mL of filling would add ${Math.round(gain)} mL).<div class="rx">${tx}</div>`;
 };
 b.querySelector('.rf').oninput=e=>{edv=c1cl(+e.target.value,70,240);draw();};
 b.querySelectorAll('.ph .pill').forEach(p=>p.onclick=()=>{h=+p.dataset.i;setPills(b.querySelector('.ph'),h);draw();});
 b.querySelectorAll('.pa .pill').forEach(p=>p.onclick=()=>{hiA=+p.dataset.i;setPills(b.querySelector('.pa'),hiA);draw();});
 draw();
};

VMAPX['c1-ephys']=Object.assign(VMAPX['c1-ephys']||{},{'The five phases and their channels':['c1ap']});
VMAPX['c1-ecg']=Object.assign(VMAPX['c1-ecg']||{},{'Reading the paper: time, voltage, rate':['c1ecg']});
VMAPX['c1-phys']=Object.assign(VMAPX['c1-phys']||{},{'The cardiac cycle, phase by phase':['c1wig'],'Pressure-volume loops':['c1pv']});
VMAPX['c1-pump']=Object.assign(VMAPX['c1-pump']||{},{'Preload and the Frank-Starling mechanism':['c1fs']});
