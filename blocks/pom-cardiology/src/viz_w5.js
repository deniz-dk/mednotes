/* ================= WEEK 5 VISUALS: heart failure ================= */
Object.assign(VTXT,{
c5cycle:['The neurohormonal vicious cycle, and where each drug cuts it','Pick a drug to see which arm of the loop it blocks (red ×), helps (green ✓) or stirs up (amber !). Arrows leaving a blocked step go quiet.','Low output is read as low blood pressure, so the SNS, RAAS and vasopressin fire; they retain salt and water and squeeze the arteries, which loads the failing heart further. ACEi/ARB/ARNI, β-blockers and MRAs each cut one arm; diuretics only drain the congestion and stir the hormones up.'],
c5lv:['Ejection fraction in a normal, dilated and stiff ventricle','Pick a ventricle, or drag end-diastolic volume, end-systolic volume and heart rate. Watch the cross-section beat and the EF, stroke volume and cardiac output update.','EF = (EDV − ESV)/EDV. The dilated ventricle on the slide (400/340 mL) has an EF of only 15% yet keeps cardiac output at 5.4 L/min by holding more blood and beating faster; a stiff ventricle keeps a normal EF while filling too little.'],
c5stage:['One patient: NYHA class goes up and down, stage only goes forward','Pick a step in the story. The top track is the ACC/AHA stage; the bottom track is the NYHA functional class.','NYHA class waxes and wanes with symptom control, so a treated patient can return to class I. The stage records how far the disease has progressed and never moves back: once symptomatic, always at least stage C.'],
c5prof:['Warm or cold, wet or dry: the bedside profile','Tap the findings you have on exam: congestion findings make the patient wet, low-perfusion findings make them cold. For a cold-wet patient, pick the systolic BP.','Two questions sort acute HF: is the patient congested, and are they perfused? Warm-dry has the best outlook and cold-wet the worst; the profile picks the treatment (diuretics and vasodilators when wet and warm, fluid then inotropes when cold and dry, inotropes or support when cold and wet with low BP).']
});
SIDE.add('c5prof');

const c5cl=(v,a,z)=>Math.min(z,Math.max(a,isNaN(v)?a:v));

/* ---- neurohormonal cycle with drug sites ---- */
V.c5cycle=el=>{
 const b=frame(el,{t:'The neurohormonal vicious cycle, and where each drug cuts it'});
 const N={lv:[240,24,'Failing LV|↓ cardiac output'],baro:[240,80,'Baroreceptor|dysfunction'],avp:[90,140,'↑ Vasopressin|(ADH)'],ang:[240,140,'↑ Renin → Ang II|vasoconstriction'],sns:[390,140,'↑ Sympathetic|drive'],h2o:[90,200,'Water|reabsorption'],ald:[240,200,'↑ Aldosterone|Na+ kept, K+ lost'],hr:[390,200,'↑ HR, inotropy|vasoconstriction'],cong:[90,264,'Congestion|edema, effusions'],np:[240,264,'ANP/BNP brake|neprilysin breaks down'],work:[390,264,'↑ Afterload|remodeling, fibrosis']};
 const W=136,H=36;
 const E=[['lv','baro'],['baro','avp'],['baro','ang'],['baro','sns'],['sns','ang'],['avp','h2o'],['ang','ald'],['sns','hr'],['h2o','cong'],['ald','cong'],['ald','work'],['hr','work']];
 const DR=[
  {n:'Untreated',x:[],ok:[],w:[],tx:'Each arrow is the body defending blood pressure. Together they keep arterial flow up at the cost of congestion (preload) and vasoconstriction (afterload), and the extra load and fibrosis remodel the ventricle, so the cycle turns again.'},
  {n:'ACE inhibitor',x:['ang'],ok:[],w:[],tx:'Blocks ACE (angiotensin I → II), so less vasoconstriction and less aldosterone; bradykinin is also spared (more vasodilation, and the cause of ACEi cough). First line for nearly all HFrEF; contraindicated with prior angioedema or bilateral renal artery stenosis.'},
  {n:'ARB',x:['ang'],ok:[],w:[],tx:'Blocks angiotensin II at the AT1 receptor (including angiotensin II made by non-ACE pathways). First line with a β-blocker if the ACEi is not tolerated (e.g. cough).'},
  {n:'ARNI',x:['ang'],ok:['np'],w:[],tx:'Sacubitril/valsartan: valsartan blocks AT1, and sacubitril (via LBQ657) inhibits neprilysin, so the natriuretic peptides that brake the cycle last longer. Replaces the ACEi/ARB in patients still symptomatic (36 h washout from an ACEi).'},
  {n:'β-blocker',x:['sns','hr'],ok:[],w:[],tx:'Antagonises sympathetic drive: slower HR, less contractile force, lower BP, and less myocyte hypertrophy, death and arrhythmia. Start low in stable patients; benefit takes 3-6 months.'},
  {n:'MRA',x:['ald'],ok:[],w:[],tx:'Spironolactone or eplerenone block the aldosterone receptor: diuresis, lower BP, K+ kept, and less fibrosis and LVH. Watch for hyperkalemia (stop at K+ ≥6.0).'},
  {n:'SGLT2i',x:[],ok:['h2o','cong','lv'],w:[],tx:'Dapagliflozin or empagliflozin: natriuresis and diuresis ease retention and congestion; better cardiac energy metabolism, less inflammation and better kidney function help the heart. Benefit with or without diabetes.'},
  {n:'Loop diuretic',x:[],ok:['cong'],w:['ang','sns'],tx:'Furosemide drains the congestion and relieves symptoms fast, but the volume loss increases neurohormonal activation and can drop Na+ and K+: a "necessary evil", given at the lowest dose that keeps the patient dry.'},
  {n:'Ivabradine',x:['hr'],ok:[],w:[],tx:'Blocks the If current in the sinus node, slowing HR only. For symptomatic HFrEF on GDMT with resting HR >70 in sinus rhythm and an HF admission within 12 months.'}];
 let d=0;
 b.innerHTML=`<div class="vctl">${pills(DR.map(x=>x.n),d,'pd')}</div><svg viewBox="0 0 480 290" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const edge=(a,c)=>{const A=N[a],C=N[c];let x1=A[0],y1=A[1]+H/2,x2=C[0],y2=C[1]-H/2;
  if(A[1]===C[1]){y1=A[1];y2=C[1];x1=A[0]+(C[0]>A[0]?W/2:-W/2);x2=C[0]+(C[0]>A[0]?-W/2:W/2);}
  return [x1,y1,x2,y2];};
 const draw=()=>{
  const D=DR[d];
  let g=`<defs><marker id="c5ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--mute)"/></marker></defs>`;
  E.forEach(([a,c])=>{const [x1,y1,x2,y2]=edge(a,c);const off=D.x.includes(a);
   g+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--mute)" stroke-width="1.8" marker-end="url(#c5ah)" ${off?'opacity=".18"':'stroke-dasharray="6 6" class="flow"'}/>`;});
  // return limbs back to the LV
  g+=`<path d="M22 264 H12 V24 H172" fill="none" stroke="var(--saf)" stroke-width="2" marker-end="url(#c5ah)" stroke-dasharray="6 6" class="flow"/>`;
  g+=`<path d="M458 264 H470 V24 H308" fill="none" stroke="var(--saf)" stroke-width="2" marker-end="url(#c5ah)" stroke-dasharray="6 6" class="flow"/>`;
  g+=`<line x1="${N.np[0]-W/2}" y1="264" x2="${N.cong[0]+W/2+2}" y2="264" stroke="var(--ok)" stroke-width="1.8" stroke-dasharray="3 4" marker-end="url(#c5ah)"/>`;
  g+=T(18,14,'↑ preload',{s:10.5,c:'var(--saf)',w:700})+T(464,14,'↑ afterload',{s:10.5,c:'var(--saf)',a:'end',w:700});
  Object.entries(N).forEach(([k,[x,y,l]])=>{
   const bx=D.x.includes(k),ok=D.ok.includes(k),wn=D.w.includes(k);
   const st=bx?'var(--bad)':ok?'var(--ok)':wn?'var(--iod)':(k==='lv'?'var(--saf)':k==='np'?'var(--ok)':'var(--line)');
   const fl=bx?'var(--bad-bg)':ok?'var(--ok-bg)':wn?'var(--iod-bg)':'var(--panel)';
   const w=W;
   g+=`<rect x="${x-w/2}" y="${y-H/2}" width="${w}" height="${H}" rx="8" fill="${fl}" stroke="${st}" stroke-width="${bx||ok||wn?2.4:1.4}" class="tr"/>`;
   const ls=l.split('|');
   if(ls.length===1)g+=T(x,y+4,ls[0],{a:'middle',s:10.5,w:700});
   else g+=T(x,y-3,ls[0],{a:'middle',s:10.5,w:700})+T(x,y+11,ls[1],{a:'middle',s:9,c:'var(--mute)'});
   if(bx||ok||wn){const cx=x+w/2-4,cy=y-H/2+2,c=bx?'var(--bad)':ok?'var(--ok)':'var(--iod)';
    g+=`<circle cx="${cx}" cy="${cy}" r="9" fill="${c}"/>`+T(cx,cy+4,bx?'×':ok?'✓':'!',{a:'middle',s:12,w:800,c:'var(--panel)'});}
  });
  sv.innerHTML=g;
  info.innerHTML=`<b>${D.n}.</b> ${D.tx}`;
 };
 b.querySelectorAll('.pd .pill').forEach(p=>p.onclick=()=>{d=+p.dataset.i;setPills(b.querySelector('.pd'),d);draw();});
 draw();
};

/* ---- beating ventricle: EF, SV, CO ---- */
V.c5lv=el=>{
 const b=frame(el,{t:'Ejection fraction in a normal, dilated and stiff ventricle'});
 const TY=[{n:'Normal',edv:180,esv:80,hr:60,wall:2600,c:'var(--ok)',tx:'Slide example: EDV 180 mL, ESV 80 mL, HR 60.'},
  {n:'Dilated (HFrEF)',edv:400,esv:340,hr:90,wall:2300,c:'var(--bad)',tx:'Slide example: a dilated, thin-walled ventricle (eccentric remodeling). EDV 400 mL, ESV 340 mL, HR 90.'},
  {n:'Stiff (HFpEF)',edv:110,esv:45,hr:75,wall:5200,c:'var(--iod)',tx:'Illustrative numbers (not from the slides): a thick, stiff ventricle (concentric hypertrophy) with a small cavity. EF stays normal, but it fills little, so stroke volume is low.'}];
 let t=0,edv=180,esv=80,hr=60,wall=2600,ph=0;
 b.innerHTML=`<div class="vctl"><span class="small">Ventricle:</span>${pills(TY.map(x=>x.n),t,'pt')}</div>
 <div class="vctl" style="flex-direction:column;align-items:stretch;gap:0"><label class="small">End-diastolic volume: <b class="ev"></b> mL</label><input type="range" min="60" max="450" step="5" class="rng2 re" aria-label="End-diastolic volume">
 <label class="small">End-systolic volume: <b class="sv2"></b> mL</label><input type="range" min="20" max="420" step="5" class="rng2 rs" aria-label="End-systolic volume">
 <label class="small">Heart rate: <b class="hv"></b> bpm</label><input type="range" min="40" max="140" step="1" class="rng2 rh" aria-label="Heart rate"></div>
 <svg viewBox="0 0 480 200" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const rE=b.querySelector('.re'),rS=b.querySelector('.rs'),rH=b.querySelector('.rh');
 const R=v=>Math.sqrt(v)*3.4; // cavity radius from volume (display scale)
 let lastSpan=null;
 const render=()=>{
  const vol=esv+(edv-esv)*(0.5+0.5*Math.cos(ph*2*Math.PI));
  const ri=R(vol),ro=Math.sqrt(ri*ri+wall/Math.PI*1.2);
  const ef=Math.round((edv-esv)/edv*100),svv=edv-esv,co=(svv*hr/1000);
  const cls=ef<=40?['HFrEF range (≤40%)','var(--bad)']:ef<50?['HFmrEF range (41-49%)','var(--iod)']:['Preserved (≥50%)','var(--ok)'];
  const cx=110,cy=100;
  let g=T(cx,14,'LV cross-section',{a:'middle',s:11.5,w:700});
  g+=`<circle cx="${cx}" cy="${cy}" r="${ro.toFixed(1)}" fill="var(--rose-bg)" stroke="var(--rose)" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="${ri.toFixed(1)}" fill="var(--bad-bg)" stroke="var(--bad)" stroke-width="1.2"/>`;
  g+=T(cx,192,`${Math.round(vol)} mL now`,{a:'middle',s:10.5,c:'var(--mute)'});
  // bars
  const X0=232,BW=180,mx=450,bar=(y,l,v,c)=>`<rect x="${X0}" y="${y}" width="${BW}" height="16" rx="4" fill="var(--soft)"/><rect x="${X0}" y="${y}" width="${(v/mx*BW).toFixed(1)}" height="16" rx="4" fill="${c}"/>`+T(X0-6,y+12,l,{a:'end',s:10.5,w:700})+T(X0+BW+6,y+12,v+' mL',{s:10.5,c:'var(--mute)'});
  g+=bar(24,'EDV',edv,'var(--sky)')+bar(48,'ESV',esv,'var(--sla)')+bar(72,'SV',svv,'var(--vio)');
  // EF gauge
  const gx=X0,gy=118,gw=BW;
  g+=T(X0-6,gy+12,'EF',{a:'end',s:10.5,w:700});
  g+=`<rect x="${gx}" y="${gy}" width="${gw*0.40}" height="16" fill="var(--bad-bg)"/><rect x="${gx+gw*0.40}" y="${gy}" width="${gw*0.10}" height="16" fill="var(--iod-bg)"/><rect x="${gx+gw*0.50}" y="${gy}" width="${gw*0.50}" height="16" fill="var(--ok-bg)"/>`;
  g+=`<line x1="${gx+gw*ef/100}" x2="${gx+gw*ef/100}" y1="${gy-4}" y2="${gy+20}" stroke="${cls[1]}" stroke-width="3"/>`+T(gx+gw*ef/100,gy+34,ef+'%',{a:'middle',s:13,w:800,c:cls[1],h:1});
  [40,50].forEach(v=>{g+=T(gx+gw*v/100,gy-6,v,{a:'middle',s:9.5,c:'var(--mute)'});});
  g+=T(X0,186,`CO = ${svv} mL × ${hr} bpm = ${co.toFixed(1)} L/min`,{s:11.5,w:700});
  sv.innerHTML=g;
  const key=`${edv}|${esv}|${hr}|${t}`;
  if(key!==lastSpan){lastSpan=key;
   info.innerHTML=`<b>EF = (${edv} − ${esv}) / ${edv} = ${ef}%</b>, <span style="color:${cls[1]};font-weight:700">${cls[0]}</span>. Stroke volume ${svv} mL; cardiac output ${co.toFixed(1)} L/min.<div class="rx">${TY[t].tx}</div>`;}
 };
 const sync=()=>{if(esv>edv-10)esv=Math.max(20,edv-10);rE.value=edv;rS.value=esv;rH.value=hr;b.querySelector('.ev').textContent=edv;b.querySelector('.sv2').textContent=esv;b.querySelector('.hv').textContent=hr;render();};
 const setT=i=>{t=i;const Y=TY[i];edv=Y.edv;esv=Y.esv;hr=Y.hr;wall=Y.wall;setPills(b.querySelector('.pt'),i);sync();};
 b.querySelectorAll('.pt .pill').forEach(p=>p.onclick=()=>setT(+p.dataset.i));
 rE.oninput=e=>{edv=c5cl(+e.target.value,60,450);sync();};
 rS.oninput=e=>{esv=c5cl(+e.target.value,20,420);sync();};
 rH.oninput=e=>{hr=c5cl(+e.target.value,40,140);sync();};
 loop(el,s=>{ph=s*hr/60;render();});
 setT(0);
};

/* ---- stage vs NYHA timeline ---- */
V.c5stage=el=>{
 const b=frame(el,{t:'One patient: NYHA class goes up and down, stage only goes forward'});
 const ST=[
  {lab:'Risk factors',st:0,ny:0,tx:'55 years old with hypertension and diabetes; heart structurally normal, no symptoms.',why:'At high risk, no structural disease or symptoms: stage A. NYHA does not apply yet.',rx:'Healthy lifestyle; prevent vascular disease; ACEi or ARB for vascular disease or diabetes; statins.'},
  {lab:'Anterior MI',st:1,ny:1,tx:'An anterior MI; echo afterwards shows LVEF 35%. Feels well.',why:'Structural heart disease without signs or symptoms of HF: stage B, NYHA I.',rx:'ACEi or ARB and β-blocker; in selected patients ICD, revascularisation or valve surgery.'},
  {lab:'Breathless on stairs',st:2,ny:2,tx:'A year later: breathless climbing stairs, ankles swollen by evening; fine at rest.',why:'Symptoms with structural disease: stage C. Slight limitation with ordinary activity: NYHA II.',rx:'HFrEF: diuretics for congestion, ACEi (or ARB), β-blocker, MRA, titrated to target; then ARNI, ivabradine, SGLT2i as eligible.'},
  {lab:'Admitted',st:2,ny:4,tx:'Admitted breathless at rest with edema after stopping HF medications.',why:'Still stage C (symptoms, structural disease), but now NYHA IV: symptoms at rest.',rx:'Decongest, then restart and up-titrate GDMT; stopping HF medications predicts a bad 1-year prognosis.'},
  {lab:'On GDMT',st:2,ny:1,tx:'Six months on full therapy: walks the dog and does housework with no symptoms.',why:'NYHA has fallen to I, but the stage stays C: stages never go backwards.',rx:'Continue GDMT; reassess LVEF; ICD/CRT if NYHA I-III and LVEF ≤35%.'},
  {lab:'Refractory',st:3,ny:4,tx:'Two admissions this year despite GDMT; SBP 85, cannot up-titrate, symptoms at rest.',why:'Refractory HF needing specialised intervention: stage D, NYHA IV (I NEED HELP criteria met).',rx:'Refer for advanced therapy: inotropes as bridge or palliation, VAD, transplant; palliative care.'}];
 let k=0;
 b.innerHTML=`<div class="vctl">${pills(ST.map((x,i)=>(i+1)+'. '+x.lab),k,'ps')}</div><svg viewBox="0 0 480 230" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const X=i=>70+i*76;
 const draw=()=>{
  let g=T(8,16,'ACC/AHA stage',{s:11.5,w:700})+T(8,128,'NYHA class',{s:11.5,w:700});
  const SY=i=>96-i*22,NY=i=>212-i*18;
  ['A','B','C','D'].forEach((s,i)=>{g+=`<line x1="58" x2="460" y1="${SY(i)}" y2="${SY(i)}" stroke="var(--line)"/>`+T(50,SY(i)+4,s,{a:'end',s:10.5,w:700,c:'var(--mute)'});});
  ['none','I','II','III','IV'].forEach((s,i)=>{g+=`<line x1="58" x2="460" y1="${NY(i)}" y2="${NY(i)}" stroke="var(--line)"/>`+T(50,NY(i)+4,s,{a:'end',s:10.5,w:700,c:'var(--mute)'});});
  let ps='',pn='';
  ST.forEach((s,i)=>{if(i>k)return;ps+=i?` H${X(i)} V${SY(s.st)}`:`M${X(0)} ${SY(s.st)}`;pn+=(i?' L':'M')+X(i)+' '+NY(s.ny);});
  g+=`<path d="${ps}" fill="none" stroke="var(--vio)" stroke-width="3" stroke-linejoin="round"/>`;
  g+=`<path d="${pn}" fill="none" stroke="var(--sky)" stroke-width="3" stroke-linejoin="round"/>`;
  ST.forEach((s,i)=>{const on=i===k,past=i<=k;
   g+=`<circle cx="${X(i)}" cy="${SY(s.st)}" r="${on?7:5}" fill="${past?'var(--vio)':'var(--panel)'}" stroke="var(--vio)" stroke-width="2" opacity="${past?1:.35}"/>`;
   g+=`<circle cx="${X(i)}" cy="${NY(s.ny)}" r="${on?7:5}" fill="${past?'var(--sky)':'var(--panel)'}" stroke="var(--sky)" stroke-width="2" opacity="${past?1:.35}"/>`;
   g+=T(X(i),116,i+1,{a:'middle',s:10.5,c:on?'var(--ink)':'var(--mute)',w:on?800:400});});
  sv.innerHTML=g;
  const S=ST[k];
  info.innerHTML=`<b>${k+1}. ${S.tx}</b> ${S.why}<div class="rx">Management: ${S.rx}</div>`;
 };
 b.querySelectorAll('.ps .pill').forEach(p=>p.onclick=()=>{k=+p.dataset.i;setPills(b.querySelector('.ps'),k);draw();});
 draw();
};

/* ---- warm/cold, wet/dry ---- */
V.c5prof=el=>{
 const b=frame(el,{t:'Warm or cold, wet or dry: the bedside profile'});
 const WET=['Orthopnea / PND','Raised JVP','Peripheral edema','Ascites or congested liver','Hepatojugular reflux','Pulmonary rales'];
 const COLD=['Narrow pulse pressure','Cool, sweaty extremities','Sleepy or confused','Oliguria','Low serum sodium','Worsening renal function'];
 const on=new Set(),SB=['SBP < 90','SBP ≥ 90'];let sb=1;
 b.innerHTML=`<div class="vctl"><span class="small">Congestion (wet):</span>${pills(WET,-1,'pw')}</div><div class="vctl"><span class="small">Low perfusion (cold):</span>${pills(COLD,-1,'pc')}</div><div class="vctl pbr"><span class="small">Cold and wet, systolic BP:</span>${pills(SB,sb,'pb')}</div><svg viewBox="0 0 300 258" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const PR={
  A:{n:'A · Warm and dry',m:'Adequately perfused and haemodynamically compensated: adjust oral therapy.',c:'var(--ok)'},
  B:{n:'B · Warm and wet',m:'Congested but well perfused: diuretics and vasodilators (vasodilators first if hypertension predominates; ultrafiltration if diuretic resistant).',c:'var(--iod)'},
  L:{n:'L · Cold and dry',m:'Hypoperfused and hypovolemic: consider a fluid challenge, then inotropes if still hypoperfused.',c:'var(--sky)'},
  C:{n:'C · Cold and wet',m:'',c:'var(--bad)'}};
 const draw=()=>{
  const w=WET.some((x,i)=>on.has('w'+i)),c=COLD.some((x,i)=>on.has('c'+i));
  const p=c?(w?'C':'L'):(w?'B':'A');
  b.querySelectorAll('.pw .pill').forEach(x=>x.classList.toggle('on',on.has('w'+x.dataset.i)));
  b.querySelectorAll('.pc .pill').forEach(x=>x.classList.toggle('on',on.has('c'+x.dataset.i)));
  b.querySelectorAll('.pb .pill').forEach(x=>{x.style.opacity=p==='C'?1:.45;});
  const Q={A:[70,40],B:[180,40],L:[70,140],C:[180,140]};
  let g=T(180,20,'Congestion at rest',{a:'middle',s:11.5,w:700})+T(125,36,'No (dry)',{a:'middle',s:10.5,c:'var(--mute)'})+T(235,36,'Yes (wet)',{a:'middle',s:10.5,c:'var(--mute)'});
  g+=`<text x="16" y="140" transform="rotate(-90 16 140)" text-anchor="middle" fill="var(--ink)" style="font-size:calc(11.5px + var(--fb,0px))" font-weight="700">Low perfusion at rest</text>`;
  g+=T(60,95,'No',{a:'end',s:10.5,c:'var(--mute)'})+T(60,195,'Yes',{a:'end',s:10.5,c:'var(--mute)'});
  g+=T(60,107,'(warm)',{a:'end',s:9.5,c:'var(--mute)'})+T(60,207,'(cold)',{a:'end',s:9.5,c:'var(--mute)'});
  Object.entries(Q).forEach(([k,[x,y]])=>{const P=PR[k],sel=k===p;
   g+=`<rect x="${x}" y="${y+4}" width="104" height="94" rx="10" fill="${sel?P.c:'var(--soft)'}" opacity="${sel?.9:1}" stroke="${P.c}" stroke-width="${sel?3:1.2}" class="tr"/>`;
   g+=T(x+52,y+48,k,{a:'middle',s:26,w:800,c:sel?'var(--panel)':P.c});
   g+=T(x+52,y+72,P.n.split('· ')[1],{a:'middle',s:10.5,w:700,c:sel?'var(--panel)':'var(--mute)'});});
  g+=T(180,252,'Survival: A best → C worst',{a:'middle',s:10.5,c:'var(--mute)'});
  sv.innerHTML=g;
  const P=PR[p];
  const m=p==='C'?(sb===0?'Congested and hypoperfused with SBP <90: inotropic agent, vasopressor if hypotension is refractory, diuretics, mechanical circulatory support if drug refractory.':'Congested and hypoperfused with SBP >90: vasodilators and diuretics; inotropes in refractory cases.'):P.m;
  const nw=WET.filter((x,i)=>on.has('w'+i)),nc=COLD.filter((x,i)=>on.has('c'+i));
  info.innerHTML=`<b style="color:${P.c}">Profile ${P.n}.</b> ${m}<div class="rx">${nw.length||nc.length?`Wet: ${nw.length?nw.join(', '):'none'}. Cold: ${nc.length?nc.join(', '):'none'}.`:'No findings selected yet: tap the findings above.'}${p==='C'?' Cold-wet carries the worst prognosis.':''} Hypoperfusion is not the same as hypotension.</div>`;
 };
 b.querySelectorAll('.pw .pill').forEach(x=>x.onclick=()=>{const k='w'+x.dataset.i;on.has(k)?on.delete(k):on.add(k);draw();});
 b.querySelectorAll('.pc .pill').forEach(x=>x.onclick=()=>{const k='c'+x.dataset.i;on.has(k)?on.delete(k):on.add(k);draw();});
 b.querySelectorAll('.pb .pill').forEach(x=>x.onclick=()=>{sb=+x.dataset.i;setPills(b.querySelector('.pb'),sb);draw();});
 draw();
};

VMAPX['c5-hfphys']=Object.assign(VMAPX['c5-hfphys']||{},{'The neurohormonal response in HFrEF':['c5cycle']});
VMAPX['c5-hfcause']=Object.assign(VMAPX['c5-hfcause']||{},{'Functional class versus stage':['c5stage']});
VMAPX['c5-hfclin']=Object.assign(VMAPX['c5-hfclin']||{},{'Congestion and perfusion profiles':['c5prof'],'Ejection fraction and finding the cause':['c5lv']});
