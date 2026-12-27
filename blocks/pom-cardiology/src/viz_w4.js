/* ================= WEEK 4 VISUALS (first half): ischemia and MI ================= */
Object.assign(VTXT,{
c4ecg:['STEMI territory map: leads to arteries','Pick an infarct territory. The 12-lead (plus posterior V7-V9 and right-sided V4R) shows which leads lift the ST segment (red) and which show ST depression (teal); the LV cross-section lights up the wall and names the artery.','Contiguous leads look at one wall: II, III, aVF = inferior (RCA); V1-V3 = anterior (LAD); I, aVL, V4-V6 = lateral (circumflex). The posterior wall has no standard lead, so a posterior STEMI shows as tall R waves and ST depression in V1-V2; confirm with V7-V9. An inferior MI should prompt V4R for RV involvement.'],
c4trop:['After the artery blocks: biomarkers, ECG and the value of reperfusion','Pick a time since onset, or drag the slider. Read the troponin and CK-MB curves (shapes read from the lecture graph), the ECG stage, the benefit of reperfusion at that moment and what the muscle looks like.','Biomarkers are not detectable for several hours, so STEMI is diagnosed from the history and ECG and treated without waiting. Troponin stays raised for about a week; CK-MB is back near baseline by about day 3. Reperfusion within 1 hour may abort the infarct; after 24 hours there is generally no benefit.'],
c4comp:['MI complications by site and timing','Pick an infarct type to light up the complications it predicts, then tap any complication for its clue, test and treatment. Early complications are on the left, late ones on the right.','Inferior MI (RCA): RV infarct, bradycardia and reversible AV block, acute MR from the posteromedial papillary muscle. Anterior MI (LAD): pump failure and shock, Mobitz II needing a pacemaker, LV aneurysm. Large transmural MI with late presentation: the ruptures (septum, free wall, pseudoaneurysm).']
});
SIDE.add('c4comp');

const c4cl=(v,a,z)=>Math.min(z,Math.max(a,isNaN(v)?a:v));

/* ---- STEMI territory map ---- */
V.c4ecg=el=>{
 const b=frame(el,{t:'STEMI territory map: leads to arteries'});
 const TER=[
  {n:'Anterior',art:'LAD',wall:'ant',up:['V1','V2','V3'],dn:[],tall:[],tx:'ST elevation in V1-V3; a large LAD MI often spreads to V4-V6. Anterior MIs are often tachycardic (sympathetic) and are the ones that cause pump failure and shock.'},
  {n:'Lateral',art:'Circumflex',wall:'lat',up:['I','aVL','V4','V5','V6'],dn:[],tall:[],tx:'ST elevation in the lateral leads I, aVL and V4-V6. The circumflex supplies the lateral wall.'},
  {n:'Inferior',art:'RCA',wall:'inf',up:['II','III','aVF'],dn:['aVL'],tall:[],tx:'ST elevation in II, III and aVF with reciprocal ST depression in aVL (as on the lecture ECG). Often bradycardic (parasympathetic); check V4R for RV involvement.'},
  {n:'Posterior',art:'Circumflex',wall:'post',up:['V7','V8','V9'],dn:['V1','V2'],tall:['V1','V2'],tx:'No standard lead faces the posterior wall: V1-V2 show tall R waves and ST depression, the mirror image of Q waves and ST elevation. Posterior leads V7-V9 show the ST elevation (15-lead ECG).'},
  {n:'Right ventricle',art:'Proximal RCA',wall:'rv',up:['V4R','II','III','aVF'],dn:[],tall:[],tx:'RV infarction comes with an inferior MI from a proximal RCA occlusion: ST elevation in V4R. Triad of hypotension, JVD and clear lungs; give IV fluids and avoid nitroglycerin.'}];
 let k=2;
 const GRID=[['I','aVR','V1','V4'],['II','aVL','V2','V5'],['III','aVF','V3','V6'],['V7','V8','V9','V4R']];
 b.innerHTML=`<div class="vctl">${pills(TER.map(x=>x.n),k,'pt')}</div><svg viewBox="0 0 480 250" class="vz" role="img" aria-label="12-lead ECG and LV cross-section"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const BP={n:[[0,0],[8,0],[11,-2],[14,0],[19,0],[21,2],[24,-14],[27,5],[30,0],[38,0],[44,-4],[50,0],[60,0]],
  e:[[0,0],[8,0],[11,-2],[14,0],[19,0],[21,2],[24,-14],[27,2],[30,-7],[38,-8],[44,-10],[50,0],[60,0]],
  d:[[0,0],[8,0],[11,-2],[14,0],[19,0],[21,2],[24,-14],[27,6],[30,5],[38,5],[44,2],[50,0],[60,0]],
  r:[[0,0],[8,0],[11,-2],[14,0],[19,0],[21,2],[24,-22],[27,6],[30,5],[38,5],[44,2],[50,0],[60,0]]};
 const beat=(x,y,w,t)=>{ // t: n normal, e ST elevation, d ST depression, r tall R + ST depression
  const s=w/60;
  return `<path d="${BP[t].map((q,i)=>(i?'L':'M')+(x+q[0]*s).toFixed(1)+' '+(y+q[1]).toFixed(1)).join(' ')}" fill="none" stroke="${t==='e'?'var(--bad)':t==='n'?'var(--mute)':'var(--sky)'}" stroke-width="${t==='n'?1.4:2.2}"/>`;
 };
 const draw=()=>{
  const X=TER[k];let g='';
  const cw=68,ch=50,x0=8,y0=18;
  g+=T(x0,12,'Leads',{s:11.5,w:700});
  GRID.forEach((row,r)=>row.forEach((ld,c)=>{
   const x=x0+c*cw,y=y0+r*ch+(r===3?10:0);
   const t=X.tall.includes(ld)?'r':X.up.includes(ld)?'e':X.dn.includes(ld)?'d':'n';
   const on=t!=='n';
   g+=`<rect x="${x}" y="${y}" width="${cw-4}" height="${ch-6}" rx="6" fill="${t==='e'?'var(--bad-bg)':on?'var(--sky-bg)':'var(--panel)'}" stroke="${on?(t==='e'?'var(--bad)':'var(--sky)'):'var(--line)'}"/>`;
   g+=T(x+5,y+13,ld,{s:10.5,w:700,c:on?'var(--ink)':'var(--mute)'});
   g+=beat(x+4,y+32,cw-12,t);
  }));
  g+=T(x0,y0+3*ch+6,'Extra leads (15-lead ECG and right-sided):',{s:10.5,c:'var(--mute)'});
  // LV cross-section (short axis): segments as arcs
  const cx=380,cy=112,ro=58,ri=34;
  const seg=(a0,a1,col,sw)=>{const P=(a,r)=>[cx+r*Math.cos(a*Math.PI/180),cy+r*Math.sin(a*Math.PI/180)];const [x1,y1]=P(a0,ro),[x2,y2]=P(a1,ro),[x3,y3]=P(a1,ri),[x4,y4]=P(a0,ri);const L=(a1-a0)>180?1:0;return `<path d="M${x1} ${y1} A${ro} ${ro} 0 ${L} 1 ${x2} ${y2} L${x3} ${y3} A${ri} ${ri} 0 ${L} 0 ${x4} ${y4}Z" fill="${col}" stroke="var(--panel)" stroke-width="${sw}"/>`;};
  const W={ant:[-135,-45],lat:[-45,45],inf:[45,135],sept:[135,225]};
  const hot=(X.wall==='post'||X.wall==='rv')?'inf':X.wall;
  g+=T(cx,14,'LV short axis',{a:'middle',s:11.5,w:700});
  // RV crescent on the left
  g+=`<path d="M${cx-48} ${cy-48} Q${cx-104} ${cy} ${cx-48} ${cy+48} Q${cx-74} ${cy} ${cx-48} ${cy-48}Z" fill="${X.wall==='rv'?'var(--bad)':'var(--rose-bg)'}" stroke="var(--rose)" class="tr"/>`;
  Object.entries(W).forEach(([w,[a0,a1]])=>{g+=seg(a0,a1,w===hot?'var(--bad)':'var(--rose-bg)',2);});
  g+=T(cx,cy-ro-6,'anterior',{a:'middle',s:10.5,c:'var(--mute)'})+T(cx+ro+4,cy+4,'lateral',{s:10.5,c:'var(--mute)'})+T(cx,cy+ro+14,X.wall==='post'?'posterior':'inferior/posterior',{a:'middle',s:10.5,c:'var(--mute)'})+T(cx-ro+2,cy+4,'septal',{s:10.5,c:'var(--mute)',a:'start',h:1});
  g+=T(cx-92,cy+4,'RV',{s:10.5,w:700,c:'var(--mute)'});
  g+=T(cx,cy+4,X.art,{a:'middle',s:12.5,w:800,c:'var(--bad)'});
  g+=T(300,236,'■ ST elevation',{s:10.5,w:700,c:'var(--bad)'})+T(392,236,'■ ST depression',{s:10.5,w:700,c:'var(--sky)'});
  sv.innerHTML=g;
  info.innerHTML=`<b>${X.n} STEMI → ${X.art}.</b> ${X.tx}<div class="rx">STEMI criteria: ≥1 mm ST elevation in 2 contiguous leads (2 mm in V2-V3), or new LBBB, with an ACS presentation.</div>`;
 };
 b.querySelectorAll('.pt .pill').forEach(p=>p.onclick=()=>{k=+p.dataset.i;setPills(b.querySelector('.pt'),k);draw();});
 draw();
};

/* ---- biomarker time course ---- */
V.c4trop=el=>{
 const b=frame(el,{t:'After the artery blocks: biomarkers, ECG and the value of reperfusion'});
 // control points [days, multiple of cut-off], read approximately from the lecture graph
 const TL=[[0,0.05],[0.12,0.4],[0.3,3],[0.6,20],[1.0,45],[1.25,50],[1.6,35],[2,18],[3,5],[4,1.8],[5,1.0],[6,0.7],[8,0.62]];
 const CK=[[0,0.05],[0.2,0.08],[0.4,1],[0.7,3.2],[0.85,3.5],[1.1,2.6],[1.5,1.3],[2,0.7],[3,0.33],[4,0.22],[6,0.18]];
 const TS=[[0,0.05],[0.15,0.6],[0.5,0.82],[1,0.72],[2,0.66],[4,0.62],[8,0.6]];
 const CUT=0.55;
 const lerp=(P,d)=>{if(d<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(d<=P[i][0]){const [a,va]=P[i-1],[z,vz]=P[i];const f=(d-a)/(z-a);return Math.exp(Math.log(va)+(Math.log(vz)-Math.log(va))*f);}return P[P.length-1][1];};
 const PRE=[['1 h',1],['6 h',6],['12 h',12],['1 day',24],['2 days',48],['4 days',96],['1 week',168]];
 let h=6;
 b.innerHTML=`<div class="vctl"><span class="small">Preset:</span>${pills(PRE.map(x=>x[0]),1,'pp')}</div>
 <div class="vctl" style="flex-direction:column;align-items:stretch;gap:0"><label class="small">Time since onset: <b class="hv"></b></label><input type="range" min="0" max="192" step="1" value="${h}" class="rng2 rh" aria-label="Hours since onset"></div>
 <svg viewBox="0 0 480 220" class="vz" role="img" aria-label="Troponin and CK-MB over time"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const x0=46,w=330,y0=186,hgt=160,LMIN=Math.log(0.05),LMAX=Math.log(60);
 const X=d=>x0+d/8*w,Y=v=>y0-(Math.log(Math.max(v,0.05))-LMIN)/(LMAX-LMIN)*hgt;
 const path=P=>{let d='';for(let i=0;i<=160;i++){const t=i/160*8;d+=(i?'L':'M')+X(t).toFixed(1)+' '+Y(lerp(P,t)).toFixed(1);}return d;};
 const ecg=hh=>hh<1?['Acute','ST elevation with peaked (not inverted) T waves']:hh<24?['Hours','ST elevation, R wave falling, Q wave beginning']:hh<72?['Day 1-2','T wave inversion, Q wave deeper']:hh<168?['Days later','ST back to baseline, T still inverted']:['Weeks later','ST and T normal; the Q wave persists (permanent)'];
 const rep=hh=>hh<=1?['Maximal','may abort the necrosis','var(--ok)']:hh<=6?['Significant','reduces the amount of necrosis','var(--ok)']:hh<=12?['Moderate','may reduce the amount of necrosis','var(--iod)']:hh<=24?['Mild','may help prognosis, case by case','var(--iod)']:['Generally none','','var(--bad)'];
 const path2=hh=>hh<0.5?'Ischemic but still reversible (irreversible after about ½ hour)':hh<24?'Wave front of necrosis spreading from the subendocardium toward the epicardium; coagulation necrosis makes membranes leaky':hh<96?'Coagulation necrosis with neutrophils (maximal at about 2-3 days)':'Macrophages clear dead muscle, then granulation tissue and finally a collagen scar (muscle does not regenerate)';
 const draw=()=>{
  const d=h/24;
  b.querySelector('.hv').textContent=h<48?h+' h':(d.toFixed(1)+' days ('+h+' h)');
  let g=T(x0,14,'Multiples of the MI cut-off (log scale)',{s:11.5,w:700});
  [0.1,0.5,1,2,5,10,20,50].forEach(v=>{g+=`<line x1="${x0}" x2="${x0+w}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/>`+T(x0-5,Y(v)+4,v,{a:'end',s:9.5,c:'var(--mute)'});});
  for(let i=0;i<=8;i++)g+=T(X(i),y0+14,i,{a:'middle',s:9.5,c:'var(--mute)'});
  g+=T(x0+w/2,y0+28,'Days after onset',{a:'middle',s:10.5,c:'var(--mute)'});
  g+=`<line x1="${x0}" x2="${x0+w}" y1="${Y(CUT)}" y2="${Y(CUT)}" stroke="var(--mute)" stroke-dasharray="5 4"/>`+T(x0+w+4,Y(CUT)+4,'99th %ile',{s:10.5,c:'var(--mute)'});
  g+=`<path d="${path(TL)}" fill="none" stroke="var(--bad)" stroke-width="2.4"/><path d="${path(CK)}" fill="none" stroke="var(--sky)" stroke-width="2.2"/><path d="${path(TS)}" fill="none" stroke="var(--vio)" stroke-width="2" stroke-dasharray="2 3"/>`;
  g+=T(X(1.7),Y(40),'Troponin (large MI)',{s:10.5,w:700,c:'var(--bad)',h:1})+T(X(1.15),Y(3.6),'CK-MB',{s:10.5,w:700,c:'var(--sky)',h:1})+T(X(5.2),Y(0.95),'Troponin (small MI)',{s:10.5,w:700,c:'var(--vio)',h:1});
  const xt=X(Math.min(d,8));
  g+=`<line x1="${xt}" x2="${xt}" y1="${y0}" y2="${y0-hgt}" stroke="var(--vio)" stroke-width="2"/>`;
  const vt=lerp(TL,d),vc=lerp(CK,d);
  g+=`<circle cx="${xt}" cy="${Y(vt)}" r="4.5" fill="var(--bad)"/><circle cx="${xt}" cy="${Y(vc)}" r="4" fill="var(--sky)"/>`;
  const E=ecg(h),R=rep(h);
  g+=T(x0+w+8,30,'Detectable?',{s:11.5,w:700})+T(x0+w+8,46,vt>CUT?'Troponin: yes':'Troponin: not yet',{s:10.5,c:vt>CUT?'var(--bad)':'var(--mute)'})+T(x0+w+8,61,vc>CUT?'CK-MB: yes':'CK-MB: no',{s:10.5,c:vc>CUT?'var(--sky)':'var(--mute)'});
  g+=T(x0+w+8,86,'Reperfusion',{s:11.5,w:700})+T(x0+w+8,101,R[0],{s:10.5,w:800,c:R[2]});
  sv.innerHTML=g;
  const lv=v=>v<CUT?'below the 99th percentile line':v<2*CUT?'just above the line':v<10?'clearly raised':'very high';
  info.innerHTML=`<b>${h<48?h+' hours':d.toFixed(1)+' days'} after onset.</b> Troponin (large MI): ${lv(vt)}; CK-MB: ${lv(vc)}.<div class="rx">ECG (${E[0]}): ${E[1]}.</div><div class="rx">Reperfusion benefit: ${R[0]}${R[1]?' ('+R[1]+')':''}.</div><div class="rx">Myocardium: ${path2(h)}.</div><p class="small" style="margin:6px 0 0">Curve shapes are approximate, read from the lecture's biomarker graph; values are multiples of the MI cut-off, not lab units.</p>`;
  const pi=PRE.findIndex(p=>p[1]===h);setPills(b.querySelector('.pp'),pi);
 };
 b.querySelector('.rh').oninput=e=>{h=c4cl(+e.target.value,0,192);draw();};
 b.querySelectorAll('.pp .pill').forEach(p=>p.onclick=()=>{h=PRE[+p.dataset.i][1];b.querySelector('.rh').value=h;draw();});
 draw();
};

/* ---- complications by site and timing ---- */
V.c4comp=el=>{
 const b=frame(el,{t:'MI complications by site and timing'});
 const F=['All','Inferior MI (RCA)','Anterior MI (LAD)','Large transmural, late presentation'];
 // s: site tags i=inferior, a=anterior, t=large transmural/late; w: early (e) or late (l)
 const C=[
  {n:'Pulmonary edema / cardiogenic shock',w:'e',s:'at',g:'Mechanical',c:'Large MI, >⅓ of LV, often proximal LAD; Killip III-IV (shock: SBP <90, cold extremities).',t:'Early cath and revascularisation; IV furosemide, IV nitroglycerin.'},
  {n:'RV infarction',w:'e',s:'i',g:'Ischemic',c:'Proximal RCA with inferior MI; hypotension, JVD, clear lungs; ST elevation in V4R.',t:'IV fluids, avoid nitroglycerin, PCI of the RCA; RV recovers in 2-3 days.'},
  {n:'Sinus bradycardia, AV block',w:'e',s:'i',g:'Arrhythmic',c:'Inferior MI: Mobitz I, II or third degree; stable and reversible after PCI.',t:'Usually no temporary pacemaker.'},
  {n:'Mobitz II AV block',w:'e',s:'a',g:'Arrhythmic',c:'Anterior MI: unstable, irreversible.',t:'Temporary pacemaker, often permanent.'},
  {n:'VT / VF',w:'e',s:'',g:'Arrhythmic',c:'Acute ventricular arrhythmia (AIVR after reperfusion is the most common and harmless one).',t:'Electrical cardioversion; beta-blocker or amiodarone. Late scar VT: ablation or ICD.'},
  {n:'Acute mitral regurgitation',w:'e',s:'i',g:'Mechanical',c:'Inferior MI: posteromedial papillary muscle (PDA) ischemia or rupture; soft pansystolic murmur at the apex; large V wave on PCWP.',t:'Echo; IABP and urgent cardiac surgery.'},
  {n:'Ventricular septal rupture',w:'e',s:'t',g:'Mechanical',c:'Large transmural MI, late presentation; harsh pansystolic murmur at the left sternal edge; O2 step-up in the RV; CHF or shock.',t:'Echo/angiography; IABP or mechanical support, urgent surgery or closure device.'},
  {n:'LV free wall rupture / tamponade',w:'e',s:'t',g:'Mechanical',c:'Large transmural MI, late presentation; hemopericardium and tamponade; usually fatal.',t:'STAT echo, STAT pericardiocentesis, STAT surgical repair.'},
  {n:'LV pseudoaneurysm',w:'e',s:'t',g:'Mechanical',c:'Contained rupture: only the pericardium intact, narrow neck; tamponade risk; fatal if it ruptures.',t:'Echo or cardiac MRI; surgical repair.'},
  {n:'Early pericarditis',w:'e',s:'t',g:'Other',c:'Within 5 days, over a transmural MI; pleuritic pain, rub.',t:'ASA, NSAIDs, colchicine.'},
  {n:'Heart failure',w:'l',s:'a',g:'Mechanical',c:'Loss of working muscle; mortality rises steeply as EF falls below about 45%.',t:'Post-MI therapy: ACE inhibitor, beta-blocker, eplerenone if EF ≤40% with HF or diabetes.'},
  {n:'LV aneurysm',w:'l',s:'at',g:'Ischemic',c:'Large transmural MI, anterior > inferior; all 3 layers scarred, wide neck, systolic bulge; LV thrombus, CHF, VT.',t:'Contrast echo/MRI/CT; warfarin 3-6 months; aneurysmectomy or patch.'},
  {n:'Post-MI ischemia',w:'l',s:'',g:'Ischemic',c:'Untreated multivessel CAD, stent thrombosis, graft occlusion.',t:'Repeat cath, PCI or CABG.'},
  {n:'Dressler syndrome',w:'l',s:'',g:'Other',c:'Late, immunological pericarditis.',t:'High-dose ASA and colchicine.'}];
 let f=0,sel=1;
 b.innerHTML=`<div class="vctl">${pills(F,f,'pf')}</div><div class="c4grid" style="display:grid;grid-template-columns:1fr 1fr;gap:10px"></div><div class="vinfo"></div>`;
 const grid=b.querySelector('.c4grid'),info=b.querySelector('.vinfo');
 const tag=['','i','a','t'];
 const draw=()=>{
  const col=w=>`<div><div class="small" style="font-weight:700;margin-bottom:4px">${w==='e'?'Early (first days)':'Late (weeks on)'}</div><div style="display:flex;flex-direction:column;gap:5px">${C.map((x,i)=>x.w!==w?'':`<button class="pill c4c${i===sel?' on':''}" data-c="${i}" style="text-align:left;border-radius:10px;${f&&x.s.includes(tag[f])?'border-color:var(--bad);border-width:2px;':''}${f&&!x.s.includes(tag[f])&&i!==sel?'opacity:.45;':''}">${x.n}</button>`).join('')}</div></div>`;
  grid.innerHTML=col('e')+col('l');
  const X=C[sel];
  info.innerHTML=`<b>${X.n}.</b> <span class="small">(${X.g}${X.w==='e'?', early':', late'})</span><div style="margin-top:4px">${X.c}</div><div class="rx">${X.t}</div>`;
  grid.querySelectorAll('.c4c').forEach(p=>p.onclick=()=>{sel=+p.dataset.c;draw();});
 };
 b.querySelectorAll('.pf .pill').forEach(p=>p.onclick=()=>{f=+p.dataset.i;setPills(b.querySelector('.pf'),f);const m=C.findIndex(x=>f&&x.s.includes(tag[f]));if(m>=0&&!(C[sel].s.includes(tag[f])))sel=m;draw();});
 draw();
};

VMAPX['c4-mi']=Object.assign(VMAPX['c4-mi']||{},{'ECG: STEMI vs NSTEMI':['c4ecg'],'Cardiac biomarkers':['c4trop']});
VMAPX['c4-micomp']=Object.assign(VMAPX['c4-micomp']||{},{'Pericarditis and the early/late timeline':['c4comp']});
