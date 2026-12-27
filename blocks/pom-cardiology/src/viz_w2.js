/* ================= WEEK 2 VISUALS: heart rhythm ================= */
Object.assign(VTXT,{
c2avb:['AV block on a rhythm strip','Pick a rhythm. P waves are marked in teal and QRS complexes in red; PR intervals are labelled in ms and non-conducted P waves are circled.','First degree only lengthens the PR. Mobitz I lengthens the PR until a beat drops (AV node, usually benign); Mobitz II drops a beat with a fixed PR (infranodal, pacemaker). In complete block P waves and QRSs march independently and a slow escape keeps the ventricles going.'],
c2reentry:['How a re-entry circuit starts','Pick a beat, then watch the impulse (the moving dot) run through the two limbs. The β limb has the longer refractory period; red means refractory, green means ready.','A sinus beat runs down both limbs and the waves cancel. An early beat blocks in the β limb; only if the α limb conducts slowly enough does β recover in time, so the impulse turns back up β and loops: re-entry. Each lap sends a beat to the ventricle.'],
c2wct:['Fast heart rate: what to do first','Pick the patient\'s state, then the QRS width and the rhythm. The path through the ACLS-style decision lights up with the likely rhythms and first treatment from the slides.','Stable → drugs, unstable → electricity, pulseless → CPR, shocks and drugs. A narrow regular rhythm gets vagal manoeuvres or adenosine; a wide one is VT until proven otherwise, and an IV calcium channel blocker is never given for it.'],
c2vw:['Vaughan Williams classes on the action potential','Pick a drug class. The dashed line shows how it changes the ventricular action potential (top) or the pacemaker cell (bottom), and the ECG strip shows what you would see.','Class I slows phase 0 and widens the QRS; Class III lengthens the plateau and the QT; Classes II and IV act on pacemaker cells, slowing the sinus rate and AV node. Adenosine and digoxin sit outside the classes but also block the AV node.'],
c2chads:['CHADS-65: who needs an anticoagulant in AF','Tick what applies to the patient. The pathway is worked top to bottom and stops at the first yes.','Age 65 or more, or any CHADS2 factor (stroke/TIA, hypertension, CHF, diabetes), means an oral anticoagulant, DOAC preferred. Under 65 with only coronary or peripheral arterial disease means ASA 81 mg. Mechanical valves and moderate-severe mitral stenosis are outside the algorithm and get warfarin.']
});
SIDE.add('c2chads');SIDE.add('c2wct');

/* ---- AV block strip ---- */
V.c2avb=el=>{
 const b=frame(el,{t:'AV block on a rhythm strip'});
 const R=[
  {n:'Normal',pp:800,mk:i=>({c:true,pr:160}),tx:'Sinus rhythm: every P is followed by a QRS at a normal PR (120-200 ms).',v:'Normal.',vc:'var(--ok)'},
  {n:'1st degree',pp:800,mk:i=>({c:true,pr:280}),tx:'PR longer than 200 ms, but every P wave is conducted. Usually delay in the AV node; influenced by autonomic tone.',v:'No treatment: always asymptomatic.',vc:'var(--ok)'},
  {n:'Mobitz I',pp:800,mk:i=>{const k=i%4;return k===3?{c:false}:{c:true,pr:[160,250,310][k]};},tx:'Wenckebach: the PR gets longer with each beat until a P wave is not conducted; the beat after the drop has the shortest PR. QRSs come in groups (group beating).',v:'Usually AV node: often benign; pacemaker only if symptomatic.',vc:'var(--iod)'},
  {n:'Mobitz II',pp:800,mk:i=>(i%4===3?{c:false}:{c:true,pr:170}),tx:'The PR is fixed before and after the dropped beat; a P wave suddenly fails to conduct.',v:'Likely infranodal; high risk of complete block: pacemaker usually indicated.',vc:'var(--bad)'},
  {n:'2:1',pp:700,mk:i=>(i%2===1?{c:false}:{c:true,pr:170}),tx:'Every second P wave is not conducted, so there are no two PRs in a row to compare: it cannot be called type I or II.',v:'AV nodal or infranodal: pacemaker likely indicated.',vc:'var(--bad)'},
  {n:'3rd (nodal)',pp:700,av:1300,wide:false,tx:'Complete block in the AV node: P waves march through at their own rate, QRSs are regular and narrow (junctional escape, faster than 40 bpm), PR varies: AV dissociation.',v:'Pacemaker even if asymptomatic (sudden death risk).',vc:'var(--bad)'},
  {n:'3rd (infranodal)',pp:700,av:1750,wide:true,tx:'Complete block below the AV node: a slow wide ventricular escape (under 40 bpm) with P waves unrelated to the QRSs.',v:'Pacemaker even if asymptomatic; slow rates also lengthen the QT (torsade risk).',vc:'var(--bad)'}];
 let k=2;
 b.innerHTML=`<div class="vctl">${pills(R.map(r=>r.n),k,'pr')}</div><svg viewBox="0 0 480 200" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const W=6000,X=t=>20+t/W*440,Y0=112;
 const g=(t,c,w,a)=>a*Math.exp(-((t-c)*(t-c))/(2*w*w));
 const draw=()=>{
  const r=R[k];const P=[],Q=[];
  for(let i=0,t=150;t<W;i++,t+=r.pp){
   if(r.av){P.push({t,c:null});}
   else{const m=r.mk(i);P.push({t,c:m.c,pr:m.pr});if(m.c)Q.push({t:t+m.pr,w:false});}
  }
  if(r.av){for(let t=500;t<W;t+=r.av)Q.push({t,w:r.wide});}
  const v=t=>{let s=0;P.forEach(p=>{s+=g(t,p.t,35,7);});Q.forEach(q=>{if(q.w){s+=g(t,q.t+30,40,38)+g(t,q.t+110,30,-16)+g(t,q.t+380,70,-12);}else{s+=g(t,q.t-22,9,-4)+g(t,q.t,11,48)+g(t,q.t+24,10,-11)+g(t,q.t+300,55,12);}});return s;};
  let gr='';for(let t=0;t<=W;t+=200)gr+=`<line x1="${X(t)}" x2="${X(t)}" y1="30" y2="180" stroke="var(--line)" stroke-width="${t%1000?0.5:1.2}"/>`;
  for(let y=30;y<=180;y+=25)gr+=`<line x1="20" x2="460" y1="${y}" y2="${y}" stroke="var(--line)" stroke-width="0.5"/>`;
  let d='';for(let t=0;t<=W;t+=5)d+=(t?'L':'M')+X(t).toFixed(1)+' '+(Y0-v(t)).toFixed(1);
  let m='';
  P.forEach(p=>{m+=`<line x1="${X(p.t)}" x2="${X(p.t)}" y1="38" y2="48" stroke="var(--sky)" stroke-width="2.5"/>`;
   if(p.c===false)m+=`<circle cx="${X(p.t)}" cy="${Y0-4}" r="11" fill="none" stroke="var(--bad)" stroke-width="2"/>`;
   if(p.c)m+=`<line x1="${X(p.t)}" x2="${X(p.t+p.pr)}" y1="150" y2="150" stroke="var(--vio)" stroke-width="2"/>`+T((X(p.t)+X(p.t+p.pr))/2,166,p.pr,{a:'middle',s:10.5,w:700,c:'var(--vio)'});});
  Q.forEach(q=>{m+=`<line x1="${X(q.t)}" x2="${X(q.t)}" y1="172" y2="182" stroke="var(--bad)" stroke-width="2.5"/>`;});
  const hr=r.av?Math.round(60000/r.av):Math.round(60000/r.pp*Q.length/P.length);
  sv.innerHTML=T(20,18,'P waves',{s:10.5,w:700,c:'var(--sky)'})+T(90,18,'QRS',{s:10.5,w:700,c:'var(--bad)'})+T(460,18,`atrial ${Math.round(60000/r.pp)} · ventricular ≈${hr} bpm`,{a:'end',s:10.5,c:'var(--mute)'})+gr+`<path d="${d}" fill="none" stroke="var(--ink)" stroke-width="1.6"/>`+m+(r.av?T(240,166,'PR varies: AV dissociation',{a:'middle',s:10.5,w:700,c:'var(--vio)'}):'');
  info.innerHTML=`<b>${r.n}.</b> ${r.tx}<div class="rx" style="color:${r.vc}">${r.v}</div>`;
 };
 b.querySelectorAll('.pr .pill').forEach(p=>p.onclick=()=>{k=+p.dataset.i;setPills(b.querySelector('.pr'),k);draw();});
 draw();
};

/* ---- re-entry circuit ---- */
V.c2reentry=el=>{
 const b=frame(el,{t:'How a re-entry circuit starts'});
 const S=[{n:'Sinus beat',tx:'The impulse divides and runs down both limbs. The two wavefronts meet and cancel at the far side, and one beat goes on to the ventricle.'},
  {n:'Early beat, normal speed',tx:'A premature beat finds the β limb (long refractory period) still refractory and blocks there. It runs down α at normal speed, but when it reaches the bottom of β, β is still refractory: the impulse dies. Not enough slowing, no re-entry.'},
  {n:'Early beat + slow α',tx:'The premature beat blocks in β (uni-directional block) and creeps slowly down α. By the time it reaches the bottom, β has recovered, so it travels back up β and re-enters α, which has also recovered. The loop keeps going, firing the ventricle on every lap: tachycardia.'}];
 let k=2,beats=0,lastLap=-1;
 b.innerHTML=`<div class="vctl">${pills(S.map(s=>s.n),k,'rs')}</div><svg viewBox="0 0 480 230" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const cx=240,cy=118,rr=58;
 // limb position: f 0 = top junction, 1 = bottom junction
 const A=f=>{const th=-Math.PI/2-f*Math.PI;return [cx+rr*Math.cos(th),cy+rr*Math.sin(th)];};
 const B=f=>{const th=-Math.PI/2+f*Math.PI;return [cx+rr*Math.cos(th),cy+rr*Math.sin(th)];};
 const arc=(fn,a0,a1)=>{let d='';for(let i=0;i<=30;i++){const p=fn(a0+(a1-a0)*i/30);d+=(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1);}return d;};
 let zig='';for(let i=0;i<=40;i++){const f=i/40,th=-Math.PI/2-f*Math.PI,rad=rr+(i%2?6:-6)*(f>0.2&&f<0.8?1:0);zig+=(i?'L':'M')+(cx+rad*Math.cos(th)).toFixed(1)+' '+(cy+rad*Math.sin(th)).toFixed(1);}
 const frameAt=t=>{
  const s=k;let dots=[],bRef=false,aRef=false,blocks=[],msg='';
  if(s===0){const T0=t%3;
   if(T0<0.5)dots.push([cx,10+T0/0.5*(cy-rr-10)]);
   else if(T0<1.5){const f=(T0-0.5);dots.push(A(f),B(f));}
   else if(T0<2.1){dots.push([cx,cy+rr+(T0-1.5)/0.6*(222-cy-rr)]);msg='beat to ventricle';}
   aRef=bRef=T0>0.6&&T0<2.6;}
  else if(s===1){const T0=t%3.5;
   if(T0<0.4)dots.push([cx,10+T0/0.4*(cy-rr-10)]);
   else if(T0<1.4){dots.push(A(T0-0.4));}
   else if(T0<1.9){dots.push([cx,cy+rr+(T0-1.4)/0.5*(222-cy-rr)]);}
   bRef=T0<2.4;aRef=T0>0.5&&T0<2.6;
   if(T0>0.4)blocks.push(B(0.06));if(T0>1.4&&T0<3)blocks.push(B(0.94));msg=T0>1.4?'β still refractory: impulse dies':'';}
  else{ // initiation then laps
   if(t<0.4){dots.push([cx,10+t/0.4*(cy-rr-10)]);bRef=true;}
   else if(t<2.4){dots.push(A((t-0.4)/2));bRef=t<2.1;aRef=true;blocks.push(B(0.06));}
   else{const u=(t-2.4)%3,lap=Math.floor((t-2.4)/3);
    if(lap!==lastLap){lastLap=lap;beats=lap+1;}
    if(u<1){dots.push(B(1-u));bRef=true;aRef=u>0.7;}else{dots.push(A((u-1)/2));aRef=true;bRef=u<2.6;}
    if(u<0.5)dots.push([cx,cy+rr+u/0.5*(222-cy-rr)]);
    msg=`re-entry: ${beats} ventricular beat${beats>1?'s':''} from the loop`;}
  }
  let g=`<path d="M${cx} 8 L${cx} ${cy-rr}" stroke="var(--line)" stroke-width="10" stroke-linecap="round"/><path d="M${cx} ${cy+rr} L${cx} 224" stroke="var(--line)" stroke-width="10" stroke-linecap="round"/>`;
  g+=`<path d="${arc(A,0,1)}" fill="none" stroke="${aRef?'var(--bad)':'var(--ok)'}" stroke-width="10" opacity=".35"/><path d="${arc(B,0,1)}" fill="none" stroke="${bRef?'var(--bad)':'var(--ok)'}" stroke-width="10" opacity=".35"/>`;
  if(s===2)g+=`<path d="${zig}" fill="none" stroke="var(--ink)" stroke-width="1.4"/>`;
  g+=`<circle cx="${cx}" cy="${cy}" r="24" fill="var(--ink)"/>`;
  g+=T(cx-rr-14,cy+4,'α',{a:'end',s:18,w:800})+T(cx+rr+14,cy+4,'β',{s:18,w:800});
  g+=T(cx-rr-14,cy+22,s===2?'slow':'fast',{a:'end',s:10.5,c:'var(--mute)'})+T(cx+rr+14,cy+22,'long refractory',{s:10.5,c:'var(--mute)'});
  g+=T(cx+10,20,s===0?'Sinus beat':'Premature beat',{s:11.5,w:700});
  blocks.forEach(p=>{g+=`<line x1="${p[0]-9}" x2="${p[0]+9}" y1="${p[1]}" y2="${p[1]}" stroke="var(--bad)" stroke-width="4"/>`;});
  dots.forEach(p=>{g+=`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="7" fill="var(--saf)" stroke="var(--ink)" stroke-width="1.2"/>`;});
  if(msg)g+=T(470,222,msg,{a:'end',s:10.5,w:700,c:s===2?'var(--bad)':'var(--mute)'});
  sv.innerHTML=g;
 };
 const L=loop(el,t=>frameAt(t));
 const set=()=>{info.innerHTML=`<b>${S[k].n}.</b> ${S[k].tx}<div class="rx">Requirements: two limbs, different refractoriness, slow conduction, uni-directional block.</div>`;};
 b.querySelectorAll('.rs .pill').forEach(p=>p.onclick=()=>{k=+p.dataset.i;beats=0;lastLap=-1;L.reset();setPills(b.querySelector('.rs'),k);set();frameAt(RM?3:0);});
 set();
};

/* ---- tachycardia decision ---- */
V.c2wct=el=>{
 const b=frame(el,{t:'Fast heart rate: what to do first'});
 let st=0,wd=0,rg=0;
 b.innerHTML=`<div class="vctl"><span class="small">Patient:</span>${pills(['Stable','Unstable','No pulse'],st,'q1')}</div>
 <div class="vctl"><span class="small">QRS:</span>${pills(['Narrow','Wide (≥0.12 s)'],wd,'q2')}</div>
 <div class="vctl"><span class="small">Rhythm:</span>${pills(['Regular','Irregular'],rg,'q3')}</div>
 <svg viewBox="0 0 420 250" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const OUT={
  dead:['Pulseless (VF or pulseless VT)','CPR, defibrillation, then drugs: epinephrine every 3-5 min and amiodarone (or lidocaine) for refractory VF/pVT; more CPR and shocks.','If torsade de pointes: after return of circulation check the QT, give Mg2+, correct K+ slowly and stop QT-prolonging drugs.'],
  unst:['Unstable (low BP, altered mental status, shock, ischemic chest pain, acute heart failure)','Synchronized cardioversion (electricity). If it is a regular narrow complex rhythm, adenosine can be considered while preparing.','Drugs that lower BP or act slowly (beta-blockers, CCBs, digoxin) are the wrong first move.'],
  nr:['Narrow regular: SVT (sinus tachycardia, atrial tachycardia, flutter, AVNRT, AVRT)','Vagal manoeuvre, then adenosine 6 mg then 12 mg rapid IV; then beta-blocker or calcium channel blocker. Long term: ablation.','Adenosine stops AVNRT and AVRT (AV node dependent) and only briefly slows atrial tachycardia, flutter or AF, which helps diagnosis. Sinus tachycardia: treat the cause.'],
  ni:['Narrow irregular: atrial fibrillation (or flutter with variable block)','Rate control with a beta-blocker, diltiazem/verapamil or digoxin; anticoagulate by CHADS-65.','Cardiovert without anticoagulation only if the AF started less than 48 hours ago. Adenosine will not convert AF.'],
  wr:['Wide regular: VT until proven otherwise (or SVT with aberrancy or over an accessory pathway)','Adenosine only if regular and monomorphic (to help diagnosis); IV procainamide or amiodarone (lidocaine for ischemic VT); expert help.','Never give an IV calcium channel blocker unless you are sure it is not VT. Cardioversion is always appropriate if the patient deteriorates or you are unsure.'],
  wi:['Wide irregular: polymorphic VT (torsade, ischemia) or AF with BBB or with an accessory pathway','Polymorphic VT usually presents as syncope or cardiac arrest rather than palpitations. Torsade: Mg2+, correct K+ slowly, stop QT drugs.','In WPW with conduction down the accessory pathway, a calcium channel blocker may speed the ventricular rate. Get expert help.']};
 const draw=()=>{
  const key=st===2?'dead':st===1?'unst':(wd?'w':'n')+(rg?'i':'r');
  const on=c=>`var(--${c})`;
  const box=(x,y,w,h,t1,lit,col)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${lit?on(col+'-bg'):'var(--panel)'}" stroke="${lit?on(col):'var(--line)'}" stroke-width="${lit?2.2:1}"/>`+T(x+w/2,y+h/2+4,t1,{a:'middle',s:11.5,w:lit?800:500,c:lit?'var(--ink)':'var(--mute)'});
  const ln=(x1,y1,x2,y2,lit)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${lit?'var(--vio)':'var(--line)'}" stroke-width="${lit?2.5:1.2}"/>`;
  let g='';
  g+=box(150,6,120,30,'Tachycardia',true,'vio');
  g+=ln(210,36,60,62,st===2)+ln(210,36,210,62,st===1)+ln(210,36,350,62,st===0);
  g+=box(10,62,100,30,'No pulse',st===2,'bad')+box(160,62,100,30,'Unstable',st===1,'iod')+box(300,62,110,30,'Stable',st===0,'ok');
  g+=box(10,104,100,40,'CPR + shock',st===2,'bad')+ln(60,92,60,104,st===2);
  g+=box(160,104,100,40,'Cardiovert',st===1,'iod')+ln(210,92,210,104,st===1);
  const s0=st===0;
  g+=ln(355,92,300,150,s0&&!wd)+ln(355,92,395,150,s0&&wd);
  g+=box(250,150,90,28,'Narrow',s0&&!wd,'sky')+box(350,150,64,28,'Wide',s0&&wd,'bad');
  g+=ln(295,178,250,200,s0&&!wd&&!rg)+ln(295,178,304,200,s0&&!wd&&rg)+ln(382,178,350,200,s0&&wd&&!rg)+ln(382,178,396,200,s0&&wd&&rg);
  g+=box(222,200,56,40,'SVT',key==='nr','sky')+box(282,200,44,40,'AF',key==='ni','sky')+box(330,200,40,40,'VT',key==='wr','bad')+box(374,200,44,40,'PVT',key==='wi','bad');
  g+=T(12,176,'Then: regular or irregular?',{s:10.5,c:'var(--mute)'});
  sv.innerHTML=g;
  const O=OUT[key];
  info.innerHTML=`<b>${O[0]}.</b><div class="rx">${O[1]}</div><p class="small" style="margin:6px 0 0">${O[2]}</p>`;
  b.querySelectorAll('.q2 .pill,.q3 .pill').forEach(p=>{p.style.opacity=st===0?1:.45;});
 };
 const hook=(c,f)=>b.querySelectorAll('.'+c+' .pill').forEach(p=>p.onclick=()=>{f(+p.dataset.i);setPills(b.querySelector('.'+c),+p.dataset.i);draw();});
 hook('q1',i=>st=i);hook('q2',i=>wd=i);hook('q3',i=>rg=i);
 draw();
};

/* ---- Vaughan Williams on the action potential ---- */
V.c2vw=el=>{
 const b=frame(el,{t:'Vaughan Williams classes on the action potential'});
 const C=[
  {n:'Class I',my:{up:14},ecg:{qrs:1.6},hl:'my',d:'Procainamide (IA), lidocaine (IB), flecainide/propafenone (IC)',tx:'Na+ channel block slows phase 0, so conduction slows and the QRS widens. Procainamide also prolongs the action potential (its metabolite NAPA prolongs QT).',use:'Procainamide: SVT and VT. Lidocaine: ventricular only (ischemic VT, refractory VF).'},
  {n:'Class II',pm:{slope:0.55},ecg:{rate:0.7,pr:1.3},hl:'pm',d:'Beta-blockers (metoprolol)',tx:'Block sympathetic drive: the pacemaker slope (phase 4) is flatter, so the sinus rate slows; AV node conduction and refractoriness lengthen.',use:'AF rate control, AV node re-entry, stress-triggered rhythms; the only class that lowers mortality in HF and IHD.'},
  {n:'Class III',my:{pl:1.4},ecg:{qt:1.35},hl:'my',d:'Amiodarone, sotalol, ibutilide',tx:'K+ channel block delays repolarization: the plateau and phase 3 lengthen, so the action potential, refractory period and QT lengthen.',use:'Supraventricular and ventricular arrhythmias. Sotalol and ibutilide can cause torsade; amiodarone rarely does.'},
  {n:'Class IV',pm:{slope:0.75,th:6},ecg:{rate:0.8,pr:1.5},hl:'pm',d:'Verapamil, diltiazem (non-dihydropyridine)',tx:'Block the slow Ca2+ channel that drives nodal cells: slower phase 4 and a higher threshold, so the sinus rate slows and AV node conduction and refractoriness lengthen.',use:'SVT and AF/flutter rate control. Not for ventricular arrhythmias; never IV in wide complex tachycardia.'},
  {n:'Adenosine',pm:{mdp:-12},ecg:{block:true},hl:'pm',d:'Outside the classes',tx:'A1 receptors open K+ channels and hyperpolarize nodal cells (more negative starting point), blocking the AV node for a few seconds.',use:'Ends AVNRT/AVRT; transiently slows AF or flutter for diagnosis; useless in VT.'},
  {n:'Digoxin',pm:{slope:0.85},ecg:{pr:1.35,rate:0.9},hl:'pm',d:'Outside the classes',tx:'Na+/K+ ATPase block raises intracellular Ca2+ (mild inotropy); an indirect vagal effect slows the AV node. In toxicity, Ca2+ overload causes delayed afterdepolarizations.',use:'AF rate control (not conversion), useful with heart failure; renal clearance, narrow therapeutic index.'}];
 let k=0;
 b.innerHTML=`<div class="vctl">${pills(C.map(c=>c.n),k,'vw')}</div><svg viewBox="0 0 480 300" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const myAP=(o={})=>{const up=o.up||2,pl=(o.pl||1)*230;return t=>{if(t<0)return -90;if(t<up)return -90+110*t/up;if(t<up+12)return 20-15*(t-up)/12;if(t<up+12+pl)return 5-15*(t-up-12)/pl;const r=t-up-12-pl;if(r<110)return -10-80*(1-Math.cos(Math.PI*r/110))/2;return -90;};};
 const pmAP=(o={})=>{const s=(o.slope||1)*0.045,th=-40+(o.th||0),mdp=-60+(o.mdp||0);return t=>{const v=mdp;let tt=t;for(let n=0;n<6;n++){const d4=(th-mdp)/s;if(tt<d4)return mdp+s*tt;tt-=d4;if(tt<60)return th+50*Math.sin(Math.PI/2*tt/60);tt-=60;if(tt<150)return 10-(10-mdp)*tt/150;tt-=150;}return v;};};
 const draw=()=>{
  const c=C[k],base=myAP(),drug=myAP(c.my||{}),pb=pmAP(),pd=pmAP(c.pm||{});
  const Xm=t=>40+t*0.9,Ym=v=>20+(25-v)*0.9;
  const Xp=t=>40+t*0.25,Yp=v=>150+(20-v)*0.9;
  let g=T(40,14,'Ventricular myocyte',{s:11.5,w:700,c:c.hl==='my'?'var(--vio)':'var(--mute)'})+T(40,142,'Pacemaker (nodal) cell',{s:11.5,w:700,c:c.hl==='pm'?'var(--vio)':'var(--mute)'});
  let d1='',d2='';for(let t=-10;t<=440;t+=3){d1+=(t>-10?'L':'M')+Xm(t).toFixed(1)+' '+Ym(base(t)).toFixed(1);d2+=(t>-10?'L':'M')+Xm(t).toFixed(1)+' '+Ym(drug(t)).toFixed(1);}
  g+=`<g opacity="${c.hl==='my'?1:.45}"><line x1="40" x2="440" y1="${Ym(-90)}" y2="${Ym(-90)}" stroke="var(--line)"/>`+T(36,Ym(-90)+4,'−90',{a:'end',s:9.5,c:'var(--mute)'})+T(36,Ym(20)+4,'+20',{a:'end',s:9.5,c:'var(--mute)'})+`<path d="${d1}" fill="none" stroke="var(--sla)" stroke-width="2"/>`+(c.my?`<path d="${d2}" fill="none" stroke="var(--bad)" stroke-width="2.2" stroke-dasharray="6 4"/>`:'')+T(Xm(4)-6,Ym(-40),'0',{a:'end',s:12,w:800,c:'var(--mute)',h:1})+T(Xm(120),Ym(10),'2',{s:12,w:800,c:'var(--mute)',h:1})+T(Xm(290),Ym(-55),'3',{s:12,w:800,c:'var(--mute)',h:1})+T(Xm(400),Ym(-84),'4',{s:12,w:800,c:'var(--mute)',h:1})+`</g>`;
  // pacemaker panel at x from 40, width ~400 over 1600 ms
  let p1='',p2='';for(let t=0;t<=1600;t+=8){p1+=(t?'L':'M')+Xp(t).toFixed(1)+' '+Yp(pb(t)).toFixed(1);p2+=(t?'L':'M')+Xp(t).toFixed(1)+' '+Yp(pd(t)).toFixed(1);}
  g+=`<g opacity="${c.hl==='pm'?1:.45}"><line x1="40" x2="440" y1="${Yp(-40)}" y2="${Yp(-40)}" stroke="var(--line)" stroke-dasharray="3 3"/>`+T(440,Yp(-40)-4,'threshold',{a:'end',s:10.5,c:'var(--mute)'})+`<path d="${p1}" fill="none" stroke="var(--sla)" stroke-width="2"/>`+(c.pm?`<path d="${p2}" fill="none" stroke="var(--bad)" stroke-width="2.2" stroke-dasharray="6 4"/>`:'')+`</g>`;
  // ECG strip
  const e=c.ecg||{},Y0=268,rate=e.rate||1,rr=800/rate,pr=160*(e.pr||1),qw=(e.qrs||1),qt=(e.qt||1);
  const gs=(t,m,w,a)=>a*Math.exp(-((t-m)*(t-m))/(2*w*w));
  const beatsOf=mod=>{const r0=mod?rr:800,out=[];for(let t=80;t<2000;t+=r0)out.push(t);return out;};
  const ecg=(t,mod)=>{let s=0;beatsOf(mod).forEach((b0,i)=>{const P=mod?pr:160,q=mod?qw:1,Q=mod?qt:1;s+=gs(t,b0,30,5);if(mod&&e.block&&i>0)return;s+=gs(t,b0+P,9*q,30)+gs(t,b0+P+22*q,9*q,-7)+gs(t,b0+P+260*Q,45*Q,8);});return s;};
  let e1='',e2='';const Xe=t=>40+t*0.2;for(let t=0;t<=2000;t+=5){e1+=(t?'L':'M')+Xe(t).toFixed(1)+' '+(Y0-ecg(t,false)).toFixed(1);e2+=(t?'L':'M')+Xe(t).toFixed(1)+' '+(Y0-ecg(t,true)).toFixed(1);}
  g+=T(40,234,'ECG: baseline (grey) vs drug (red)',{s:11.5,w:700})+`<path d="${e1}" fill="none" stroke="var(--sla)" stroke-width="1.5" opacity=".7"/><path d="${e2}" fill="none" stroke="var(--bad)" stroke-width="1.8"/>`;
  sv.innerHTML=g;
  const ecgTx=e.qrs?'wider QRS':e.qt?'longer QT':e.block?'P waves with no QRS for a few seconds (transient AV block)':'slower rate and longer PR';
  info.innerHTML=`<b>${c.n}: ${c.d}.</b> ${c.tx}<div class="rx">ECG: ${ecgTx}.</div><p class="small" style="margin:6px 0 0">${c.use}</p>`;
 };
 b.querySelectorAll('.vw .pill').forEach(p=>p.onclick=()=>{k=+p.dataset.i;setPills(b.querySelector('.vw'),k);draw();});
 draw();
};

/* ---- CHADS-65 ---- */
V.c2chads=el=>{
 const b=frame(el,{t:'CHADS-65: who needs an anticoagulant in AF'});
 const F=[['age','Age 65 or older'],['stroke','Prior stroke or TIA'],['htn','Hypertension'],['chf','Congestive heart failure'],['dm','Diabetes'],['cad','Coronary or peripheral arterial disease'],['valve','Mechanical valve or moderate-severe mitral stenosis']];
 const s={};
 b.innerHTML=`<div class="vctl" style="flex-direction:column;align-items:flex-start;gap:2px">${F.map(([id,l])=>`<label class="small" style="display:block"><input type="checkbox" data-id="${id}"> ${l}</label>`).join('')}</div><svg viewBox="0 0 420 230" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const draw=()=>{
  const ch=s.stroke||s.htn||s.chf||s.dm;
  let step=s.valve?0:s.age?1:ch?2:s.cad?3:4;
  const rows=[['1','Age ≥65?','Oral anticoagulant (DOAC preferred over warfarin)','ok'],['2','&lt;65: stroke/TIA, HTN, CHF or diabetes?','Oral anticoagulant (DOAC preferred)','ok'],['3','&lt;65, no CHADS2 factor: CAD or PAD?','Antiplatelet: ASA 81 mg','sky'],['4','Otherwise','No antithrombotic therapy','sla']];
  let g='';
  rows.forEach((r,i)=>{const y=8+i*52,lit=step===i+1,past=step>i+1&&step!==0;
   g+=`<rect x="8" y="${y}" width="404" height="44" rx="9" fill="${lit?`var(--${r[3]}-bg)`:'var(--panel)'}" stroke="${lit?`var(--${r[3]})`:'var(--line)'}" stroke-width="${lit?2.2:1}" opacity="${past?.5:1}"/>`;
   g+=`<circle cx="30" cy="${y+22}" r="13" fill="${lit?`var(--${r[3]})`:'var(--line)'}"/>`+T(30,y+27,r[0],{a:'middle',s:13,w:800,c:lit?'var(--panel)':'var(--ink)'});
   g+=T(52,y+18,r[1],{s:12,w:700,c:lit?'var(--ink)':'var(--mute)'})+T(52,y+35,(lit?'Yes → ':'')+r[2],{s:11.5,w:lit?800:400,c:lit?'var(--ink)':'var(--mute)'});
   if(past)g+=T(400,y+27,'no',{a:'end',s:11,c:'var(--mute)'});});
  if(step===0)g+=`<rect x="8" y="8" width="404" height="200" rx="9" fill="var(--iod-bg)" stroke="var(--iod)" stroke-width="2" opacity=".92"/>`+T(210,100,'Valvular AF: outside the algorithm',{a:'middle',s:14,w:800})+T(210,124,'Warfarin (not a DOAC)',{a:'middle',s:13,w:700,c:'var(--iod)'});
  sv.innerHTML=g;
  const R=step===0?'Mechanical valve or moderate-severe mitral stenosis: warfarin, not a DOAC.':step===1?'Age ≥65 alone is enough: oral anticoagulant, DOAC preferred.':step===2?'Under 65 but with a CHADS2 risk factor: oral anticoagulant, DOAC preferred.':step===3?'Under 65 with only coronary or peripheral arterial disease: ASA 81 mg.':'Under 65 with no risk factor and no vascular disease: no antithrombotic therapy.';
  info.innerHTML=`<b>${R}</b><div class="rx">Stop at the first yes.</div><p class="small" style="margin:6px 0 0">Example from the slides: a 42-year-old with hypertension (CHADS = 1) needs an oral anticoagulant, such as apixaban 5 mg bid.</p>`;
 };
 b.querySelectorAll('input[type=checkbox]').forEach(x=>x.onchange=()=>{s[x.dataset.id]=x.checked;draw();});
 draw();
};

VMAPX['c2-brady']=Object.assign(VMAPX['c2-brady']||{},{'AV block: first and second degree':['c2avb']});
VMAPX['c2-mech']=Object.assign(VMAPX['c2-mech']||{},{'Reentry: refractoriness and the circuit':['c2reentry']});
VMAPX['c2-svtvt']=Object.assign(VMAPX['c2-svtvt']||{},{'Narrow vs wide: why the distinction matters':['c2wct']});
VMAPX['c2-antiarr']=Object.assign(VMAPX['c2-antiarr']||{},{'Vaughan Williams classification':['c2vw']});
VMAPX['c2-af']=Object.assign(VMAPX['c2-af']||{},{'Stroke prevention: CHADS-65':['c2chads']});
