/* ================= WEEK 8 VISUALS: pharmacology and prescribing ================= */
Object.assign(VTXT,{
w8dr:['Agonists and antagonists on one curve','Pick the drug at the receptor, then add an antagonist and slide its concentration up. Watch which way the curve moves.','A competitive antagonist shifts the curve to the right (EC50 rises, Emax unchanged) and is overcome by more agonist. A non-competitive antagonist lowers Emax and no amount of agonist rescues it. A partial agonist has a ceiling however high the dose.'],
w8ti:['Therapeutic index and window','Drag the two curves apart or together, or pick a real drug. The shaded band is the window you can prescribe in.','Therapeutic index = TD50 / ED50. A wide window (penicillin, aspirin) means a standard dose is safe; a narrow one (warfarin, digoxin, phenytoin) means titrating and monitoring, because the dose that works is close to the dose that harms.'],
w8conc:['Steady state, half-life and the loading dose','Change the dose, the interval and the half-life, and switch the loading dose on. The dashed lines are the minimum effective and toxic concentrations.','Steady state arrives after 3 to 5 half-lives whatever the dose: a bigger dose raises the plateau, it does not get there sooner. A loading dose (target concentration × Vd) fills the volume of distribution at once. Shorter intervals flatten the peak-to-trough swing.'],
w8order:['First-order or zero-order elimination','Raise the dose and compare the two curves. First-order clears a constant fraction; zero-order clears a constant amount because the enzyme is saturated.','First-order elimination gives a straight line on a log scale and a half-life that does not change with dose. Zero-order (ethanol, phenytoin, high-dose aspirin) has no fixed half-life: once the enzyme saturates, a small dose increase produces a large, dangerous rise in concentration.'],
w8ddi:['What an inhibitor or inducer does','Add a perpetrator drug and watch the victim drug\'s curve. Switch the victim to a prodrug to reverse everything.','Inhibition raises the concentration and causes toxicity: erythromycin raises felodipine exposure by 250%. Induction lowers it and causes silent treatment failure: rifampin cuts simvastatin exposure by 87%. For a prodrug the consequences swap, because the drug needs metabolism to work.']
});
SIDE.add('w8dr');SIDE.add('w8conc');

/* ---- graded dose-response with antagonists ---- */
V.w8dr=el=>{
 const b=frame(el,{t:'Agonists and antagonists on one curve'});
 const AG=[['Full agonist',1],['Partial agonist',0.55]];
 const AN=[['No antagonist','none'],['Competitive','comp'],['Non-competitive','non']];
 let ag=0,an=0,conc=0;
 b.innerHTML=pills(AG.map(a=>a[0]),0,'ag')+pills(AN.map(a=>a[0]),0,'an')+
  `<div class="vctl"><label class="small">Antagonist concentration <input type="range" class="rng2" min="0" max="100" value="0"></label></div>
   <svg viewBox="0 0 480 250" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo'),rng=b.querySelector('input');
 const X0=52,X1=452,Y0=36,Y1=206;
 const px=l=>X0+(l+1)/4*(X1-X0), py=r=>Y1-r/100*(Y1-Y0);
 const draw=()=>{
  const emaxBase=AG[ag][1]*100, k=AN[an][1], f=conc/100;
  const shift=k==='comp'?1+9*f:1;            // dose ratio up to 10
  const emax=k==='non'?emaxBase*(1-0.7*f):emaxBase;
  const ec50=1*shift;                         // in arbitrary units, log10 = 0 at baseline
  const pts=[],base=[];
  for(let l=-1;l<=3;l+=0.05){
   const c=Math.pow(10,l);
   pts.push(`${px(l).toFixed(1)},${py(emax*c/(c+ec50)).toFixed(1)}`);
   base.push(`${px(l).toFixed(1)},${py(emaxBase*c/(c+1)).toFixed(1)}`);
  }
  const half=emax/2, lec=Math.log10(ec50);
  sv.innerHTML=
   `<line x1="${X0}" y1="${Y1}" x2="${X1}" y2="${Y1}" stroke="var(--line)"/><line x1="${X0}" y1="${Y0}" x2="${X0}" y2="${Y1}" stroke="var(--line)"/>`+
   [0,25,50,75,100].map(r=>`<line x1="${X0}" y1="${py(r)}" x2="${X1}" y2="${py(r)}" stroke="var(--line)" stroke-dasharray="2 4" opacity=".5"/>`+T(X0-6,py(r)+4,r,{a:'end',s:10,c:'var(--mute)'})).join('')+
   [-1,0,1,2,3].map(l=>T(px(l),Y1+16,l===-1?'0.1':l===0?'1':l===1?'10':l===2?'100':'1000',{a:'middle',s:10,c:'var(--mute)'})).join('')+
   T(240,Y1+34,'Agonist concentration (log scale, arbitrary units)',{a:'middle',s:11,c:'var(--mute)'})+
   T(14,120,'Response (% of maximum)',{a:'middle',s:11,c:'var(--mute)',cl:'',w:''}).replace('<text','<text transform="rotate(-90 14 120)"')+
   (conc>0?`<polyline points="${base.join(' ')}" fill="none" stroke="var(--mute)" stroke-width="1.5" stroke-dasharray="4 3" opacity=".7"/>`:'')+
   `<polyline points="${pts.join(' ')}" fill="none" stroke="var(--sky)" stroke-width="2.5" class="tr"/>`+
   `<line x1="${X0}" y1="${py(emax)}" x2="${X1}" y2="${py(emax)}" stroke="var(--rose)" stroke-dasharray="3 3"/>`+
   T(X1-2,py(emax)-6,'Emax '+Math.round(emax)+'%',{a:'end',s:11,c:'var(--rose)',h:1})+
   `<line x1="${px(lec)}" y1="${py(half)}" x2="${px(lec)}" y2="${Y1}" stroke="var(--vio)" stroke-dasharray="3 3"/><circle cx="${px(lec)}" cy="${py(half)}" r="4" fill="var(--vio)"/>`+
   T(px(lec)+6,py(half)-6,'EC50',{s:11,c:'var(--vio)',h:1});
  const msg=AN[an][1]==='none'?(ag?'A partial agonist cannot reach the full maximum however much you give. In the presence of a full agonist it competes for the same receptors and <b>reduces</b> the response.':'A full agonist reaches the maximum response of the system.')
   :AN[an][1]==='comp'?`Competitive antagonist: EC50 has risen <b>${shift.toFixed(1)}-fold</b> while Emax is unchanged. The curve moves right in parallel and more agonist still gets you all the way (surmountable). Naloxone in opioid overdose works this way.`
   :`Non-competitive antagonist: Emax has fallen to <b>${Math.round(emax)}%</b> while EC50 is unchanged. No amount of agonist restores the maximum (insurmountable).`;
  info.innerHTML=`<div class="rx">${msg}</div><p class="small">Potency is read sideways (EC50) and efficacy upwards (Emax). Mixing them up is the commonest error on this curve: a potent drug works at a small dose, an efficacious one produces a big effect.</p>`;
 };
 b.querySelector('.pills.ag').addEventListener('click',e=>{const t=e.target.closest('.pill');if(!t)return;ag=+t.dataset.i;setPills(b.querySelector('.pills.ag'),ag);draw();});
 b.querySelector('.pills.an').addEventListener('click',e=>{const t=e.target.closest('.pill');if(!t)return;an=+t.dataset.i;setPills(b.querySelector('.pills.an'),an);draw();});
 rng.addEventListener('input',()=>{conc=+rng.value;draw();});
 draw();
};

/* ---- quantal curves, therapeutic index and window ---- */
V.w8ti=el=>{
 const b=frame(el,{t:'Therapeutic index and window'});
 const D=[['Set it yourself',null],['Penicillin',40],['Aspirin',16],['Digoxin',2.4],['Warfarin',2.0]];
 let di=0,sep=46;
 b.innerHTML=pills(D.map(d=>d[0]),0)+
  `<div class="vctl"><label class="small">Separation of the toxic curve <input type="range" class="rng2" min="12" max="90" value="46"></label></div>
   <svg viewBox="0 0 480 240" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo'),rng=b.querySelector('input');
 const X0=52,X1=452,Y0=30,Y1=190;
 const px=l=>X0+(l+0.5)/3*(X1-X0), py=p=>Y1-p/100*(Y1-Y0);
 const curve=(mid,col,w)=>{const p=[];for(let l=-0.5;l<=2.5;l+=0.03){p.push(`${px(l).toFixed(1)},${py(100/(1+Math.pow(10,-(l-mid)*2.2))).toFixed(1)}`);}return `<polyline points="${p.join(' ')}" fill="none" stroke="${col}" stroke-width="${w}" class="tr"/>`;};
 const draw=()=>{
  const ti=D[di][1]!==null?D[di][1]:Math.pow(10,(sep-12)/78*1.9+0.08);
  const ed=0.1, td=ed+Math.log10(ti);
  sv.innerHTML=
   `<rect x="${px(ed)}" y="${Y0}" width="${Math.max(0,px(td)-px(ed))}" height="${Y1-Y0}" fill="var(--mint-bg)"/>`+
   `<line x1="${X0}" y1="${Y1}" x2="${X1}" y2="${Y1}" stroke="var(--line)"/><line x1="${X0}" y1="${Y0}" x2="${X0}" y2="${Y1}" stroke="var(--line)"/>`+
   [0,50,100].map(p=>T(X0-6,py(p)+4,p,{a:'end',s:10,c:'var(--mute)'})).join('')+
   curve(ed,'var(--ok)',2.5)+curve(td,'var(--bad)',2.5)+
   `<line x1="${px(ed)}" y1="${py(50)}" x2="${px(ed)}" y2="${Y1}" stroke="var(--ok)" stroke-dasharray="3 3"/><circle cx="${px(ed)}" cy="${py(50)}" r="4" fill="var(--ok)"/>`+
   `<line x1="${px(td)}" y1="${py(50)}" x2="${px(td)}" y2="${Y1}" stroke="var(--bad)" stroke-dasharray="3 3"/><circle cx="${px(td)}" cy="${py(50)}" r="4" fill="var(--bad)"/>`+
   T(px(ed),Y1+16,'ED50',{a:'middle',s:11,c:'var(--ok)'})+T(px(td),Y1+16,'TD50',{a:'middle',s:11,c:'var(--bad)'})+
   T(240,Y1+34,'Dose (log scale) · curves show the % of the population responding',{a:'middle',s:11,c:'var(--mute)'})+
   T(px(ed)+6,Y0+14,'therapeutic',{s:10,c:'var(--mute)'})+T(px(ed)+6,Y0+26,'window',{s:10,c:'var(--mute)'})+
   T(X1,Y0+14,'TI = '+(ti>=10?Math.round(ti):ti.toFixed(1)),{a:'end',s:13,c:'var(--ink)',w:600});
  const narrow=ti<10;
  info.innerHTML=`<div class="rx">Therapeutic index <b>${ti>=10?Math.round(ti):ti.toFixed(1)}</b>: ${narrow?'a <b>narrow</b> window. Start low, titrate to effect, and monitor concentrations or a marker of effect (INR for warfarin, levels for digoxin and phenytoin).':'a <b>wide</b> window. A standard dose is safe for most people and routine monitoring is not needed.'}</div><p class="small">These are quantal curves: the vertical axis counts the proportion of a population responding, not the size of one person's response. LD50 would sit further right again. Being inside the window still does not guarantee an effect in a given patient.</p>`;
 };
 b.querySelector('.pills').addEventListener('click',e=>{const t=e.target.closest('.pill');if(!t)return;di=+t.dataset.i;setPills(b.querySelector('.pills'),di);rng.disabled=di>0;draw();});
 rng.addEventListener('input',()=>{sep=+rng.value;di=0;setPills(b.querySelector('.pills'),0);rng.disabled=false;draw();});
 draw();
};

/* ---- repeated dosing, steady state and the loading dose ---- */
V.w8conc=el=>{
 const b=frame(el,{t:'Steady state, half-life and the loading dose'});
 let dose=50,ivl=8,thalf=8,load=0;
 b.innerHTML=`<div class="vctl">
   <label class="small">Dose <input type="range" class="rng2" data-k="dose" min="20" max="100" step="5" value="50"></label>
   <label class="small">Interval <input type="range" class="rng2" data-k="ivl" min="4" max="24" step="2" value="8"></label>
   <label class="small">Half-life <input type="range" class="rng2" data-k="thalf" min="2" max="24" step="1" value="8"></label>
   <button class="pill" data-k="load">Loading dose: off</button></div>
  <svg viewBox="0 0 480 230" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const X0=46,X1=462,Y0=26,Y1=186,TMAX=96;
 const px=t=>X0+t/TMAX*(X1-X0), py=c=>Y1-Math.min(c,200)/200*(Y1-Y0);
 const draw=()=>{
  const k=Math.LN2/thalf, ss=dose/(1-Math.exp(-k*ivl)); // peak at steady state
  const pts=[],STEP=0.25,per=Math.round(ivl/STEP);
  let conc=load?ss:dose;
  for(let i=0;i*STEP<=TMAX;i++){
   if(i>0&&i%per===0) conc+=dose;
   pts.push(`${px(i*STEP).toFixed(1)},${py(conc).toFixed(1)}`);
   conc*=Math.exp(-k*STEP);
  }
  const MEC=40,MTC=150,avg=ss*(1-Math.exp(-k*ivl))/(k*ivl);
  const t95=Math.round(4.3*thalf);
  sv.innerHTML=
   `<rect x="${X0}" y="${py(MTC)}" width="${X1-X0}" height="${py(MEC)-py(MTC)}" fill="var(--mint-bg)"/>`+
   `<line x1="${X0}" y1="${Y1}" x2="${X1}" y2="${Y1}" stroke="var(--line)"/><line x1="${X0}" y1="${Y0}" x2="${X0}" y2="${Y1}" stroke="var(--line)"/>`+
   `<line x1="${X0}" y1="${py(MTC)}" x2="${X1}" y2="${py(MTC)}" stroke="var(--bad)" stroke-dasharray="4 3"/>`+
   `<line x1="${X0}" y1="${py(MEC)}" x2="${X1}" y2="${py(MEC)}" stroke="var(--ok)" stroke-dasharray="4 3"/>`+
   T(X1-2,py(MTC)-5,'toxic concentration',{a:'end',s:10,c:'var(--bad)',h:1})+
   T(X1-2,py(MEC)+13,'minimum effective concentration',{a:'end',s:10,c:'var(--ok)',h:1})+
   `<polyline points="${pts.join(' ')}" fill="none" stroke="var(--sky)" stroke-width="2" class="tr"/>`+
   (load?'':`<line x1="${px(Math.min(t95,TMAX))}" y1="${Y0}" x2="${px(Math.min(t95,TMAX))}" y2="${Y1}" stroke="var(--vio)" stroke-dasharray="3 3"/>`+T(px(Math.min(t95,TMAX))+5,Y0+12,'~5 half-lives',{s:10,c:'var(--vio)',h:1}))+
   [0,24,48,72,96].map(t=>T(px(t),Y1+16,t+' h',{a:'middle',s:10,c:'var(--mute)'})).join('')+
   T(240,Y1+34,'Time after the first dose',{a:'middle',s:11,c:'var(--mute)'});
  const high=ss>MTC,low=ss*Math.exp(-k*ivl)<MEC;
  info.innerHTML=`<div class="rx">Half-life ${thalf} h → steady state in about <b>${Math.round(3*thalf)} to ${Math.round(5*thalf)} h</b>. Peak at steady state <b>${Math.round(ss)}</b>, trough <b>${Math.round(ss*Math.exp(-k*ivl))}</b>, average <b>${Math.round(avg)}</b>. ${high?'The peak is above the toxic line: lower the dose or shorten nothing, because a bigger dose only raises the plateau.':low?'The trough falls below the minimum effective concentration: shorten the interval rather than raising the dose.':'Both peak and trough sit inside the therapeutic window.'}</div><p class="small">Raising the dose raises the plateau but <b>not</b> the time to reach it, which depends only on half-life. Splitting the same daily amount into more frequent doses flattens the swing; a loading dose fills the volume of distribution so you start at the plateau.</p>`;
 };
 b.querySelector('.vctl').addEventListener('input',e=>{const t=e.target;if(t.dataset.k==='dose')dose=+t.value;if(t.dataset.k==='ivl')ivl=+t.value;if(t.dataset.k==='thalf')thalf=+t.value;draw();});
 b.querySelector('[data-k="load"]').addEventListener('click',e=>{load=load?0:1;e.target.textContent='Loading dose: '+(load?'on':'off');e.target.classList.toggle('on',!!load);draw();});
 draw();
};

/* ---- first-order vs zero-order elimination ---- */
V.w8order=el=>{
 const b=frame(el,{t:'First-order or zero-order elimination'});
 let dose=60,logy=0;
 b.innerHTML=pills(['Linear scale','Log scale'],0)+
  `<div class="vctl"><label class="small">Dose given <input type="range" class="rng2" min="20" max="160" step="10" value="60"></label></div>
   <svg viewBox="0 0 480 230" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo'),rng=b.querySelector('input');
 const X0=46,X1=462,Y0=26,Y1=186,TMAX=24,CMAX=180,RATE=6,THALF=4;
 const px=t=>X0+t/TMAX*(X1-X0);
 const py=c=>logy?Y1-(Math.log10(Math.max(c,1))/Math.log10(CMAX))*(Y1-Y0):Y1-Math.min(c,CMAX)/CMAX*(Y1-Y0);
 const draw=()=>{
  const k=Math.LN2/THALF,f=[],z=[];
  for(let t=0;t<=TMAX;t+=0.1){
   f.push(`${px(t).toFixed(1)},${py(dose*Math.exp(-k*t)).toFixed(1)}`);
   const c=Math.max(0,dose-RATE*t); z.push(`${px(t).toFixed(1)},${py(c).toFixed(1)}`);
  }
  const zt=dose/RATE;
  sv.innerHTML=
   `<line x1="${X0}" y1="${Y1}" x2="${X1}" y2="${Y1}" stroke="var(--line)"/><line x1="${X0}" y1="${Y0}" x2="${X0}" y2="${Y1}" stroke="var(--line)"/>`+
   `<polyline points="${f.join(' ')}" fill="none" stroke="var(--sky)" stroke-width="2.5" class="tr"/>`+
   `<polyline points="${z.join(' ')}" fill="none" stroke="var(--rose)" stroke-width="2.5" class="tr"/>`+
   T(X0+8,Y0+14,'First order: constant fraction per hour',{s:11,c:'var(--sky)',w:600})+
   T(X0+8,Y0+30,'Zero order: constant amount per hour',{s:11,c:'var(--rose)',w:600})+
   [0,6,12,18,24].map(t=>T(px(t),Y1+16,t+' h',{a:'middle',s:10,c:'var(--mute)'})).join('')+
   T(240,Y1+34,'Time after a single dose'+(logy?' · concentration on a log scale':''),{a:'middle',s:11,c:'var(--mute)'});
  info.innerHTML=`<div class="rx">After a dose of <b>${dose}</b>: first order halves every ${THALF} h whatever the dose, so it is at <b>${Math.round(dose/8)}</b> by 12 h. Zero order removes ${RATE} units an hour and is empty only at <b>${zt.toFixed(1)} h</b>: doubling the dose doubles that time.</div><p class="small">${logy?'On a log scale the first-order curve is a straight line, which is how you recognise it from real data. ':''}Zero-order kinetics means the eliminating enzyme is saturated: ethanol, phenytoin and high-dose aspirin. There is no half-life to quote, and a small dose increase can push the concentration into the toxic range.</p>`;
 };
 b.querySelector('.pills').addEventListener('click',e=>{const t=e.target.closest('.pill');if(!t)return;logy=+t.dataset.i;setPills(b.querySelector('.pills'),logy);draw();});
 rng.addEventListener('input',()=>{dose=+rng.value;draw();});
 draw();
};

/* ---- inhibitors, inducers and prodrugs ---- */
V.w8ddi=el=>{
 const b=frame(el,{t:'What an inhibitor or inducer does'});
 const P=[['No perpetrator',1,''],['Erythromycin (inhibitor)',3.5,'Inhibits intestinal and hepatic CYP3A4. Felodipine exposure rises 2.5-fold (AUC +250%), with admissions for hypotension.'],['Rifampin (inducer)',0.13,'Induces CYP enzymes. Simvastatin exposure falls by 87% (AUC −87%), so the statin stops working.'],['Grapefruit juice (inhibitor)',2.2,'Destroys CYP3A4 in the gut wall. Oral drugs only, one serving is enough, and the effect lasts up to 3 days.'],['St John\'s wort (inducer)',0.3,'A potent CYP3A4 inducer: warfarin, contraceptives and transplant drugs all lose effect.']];
 let pi=0,pro=0;
 b.innerHTML=pills(P.map(p=>p[0]),0,'pp')+pills(['Ordinary drug','Prodrug'],0,'kind')+
  `<svg viewBox="0 0 480 220" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const X0=46,X1=462,Y0=26,Y1=180,TMAX=24;
 const px=t=>X0+t/TMAX*(X1-X0), py=c=>Y1-Math.min(c,260)/260*(Y1-Y0);
 const draw=()=>{
  let r=P[pi][1]; if(pro&&r!==1) r=1/r;
  const ka=1.2, base=t=>80*(Math.exp(-0.18*t)-Math.exp(-ka*t))/(1-0.18/ka);
  const a=[],bl=[];
  for(let t=0;t<=TMAX;t+=0.1){a.push(`${px(t).toFixed(1)},${py(base(t)*r).toFixed(1)}`);bl.push(`${px(t).toFixed(1)},${py(base(t)).toFixed(1)}`);}
  const MEC=25,MTC=140;
  sv.innerHTML=
   `<rect x="${X0}" y="${py(MTC)}" width="${X1-X0}" height="${py(MEC)-py(MTC)}" fill="var(--mint-bg)"/>`+
   `<line x1="${X0}" y1="${Y1}" x2="${X1}" y2="${Y1}" stroke="var(--line)"/><line x1="${X0}" y1="${Y0}" x2="${X0}" y2="${Y1}" stroke="var(--line)"/>`+
   `<line x1="${X0}" y1="${py(MTC)}" x2="${X1}" y2="${py(MTC)}" stroke="var(--bad)" stroke-dasharray="4 3"/>`+
   `<line x1="${X0}" y1="${py(MEC)}" x2="${X1}" y2="${py(MEC)}" stroke="var(--ok)" stroke-dasharray="4 3"/>`+
   T(X1-2,py(MTC)-5,'toxic',{a:'end',s:10,c:'var(--bad)',h:1})+T(X1-2,py(MEC)+13,'minimum effective',{a:'end',s:10,c:'var(--ok)',h:1})+
   (pi?`<polyline points="${bl.join(' ')}" fill="none" stroke="var(--mute)" stroke-width="1.5" stroke-dasharray="4 3" opacity=".7"/>`:'')+
   `<polyline points="${a.join(' ')}" fill="none" stroke="var(--sky)" stroke-width="2.5" class="tr"/>`+
   [0,6,12,18,24].map(t=>T(px(t),Y1+16,t+' h',{a:'middle',s:10,c:'var(--mute)'})).join('')+
   T(240,Y1+34,'Plasma concentration of the victim drug after one dose',{a:'middle',s:11,c:'var(--mute)'});
  const up=r>1.05,down=r<0.95;
  info.innerHTML=`<div class="rx">${P[pi][2]||'Baseline: the victim drug alone, sitting inside its therapeutic window.'}${pi?`<br>Exposure is now <b>${r>=1?('×'+r.toFixed(1)):('×'+r.toFixed(2))}</b> of baseline${pro?' <i>(reversed, because this is a prodrug)</i>':''}: ${up?'accumulation and <b>toxicity</b>.':down?'subtherapeutic levels and <b>treatment failure</b>, which nothing on a blood test flags.':''}`:''}</div><p class="small">${pro?'A prodrug must be metabolised to become active, so an inhibitor causes treatment failure and an inducer causes toxicity: codeine is the standard example, needing CYP2D6 to become morphine.':'For an ordinary drug, inhibition means toxicity and induction means silent treatment failure.'} Highest risk: narrow therapeutic range, one major elimination pathway, a prodrug, or a potent perpetrator on the list.</p>`;
 };
 b.querySelector('.pills.pp').addEventListener('click',e=>{const t=e.target.closest('.pill');if(!t)return;pi=+t.dataset.i;setPills(b.querySelector('.pills.pp'),pi);draw();});
 b.querySelector('.pills.kind').addEventListener('click',e=>{const t=e.target.closest('.pill');if(!t)return;pro=+t.dataset.i;setPills(b.querySelector('.pills.kind'),pro);draw();});
 draw();
};

VMAPX['w8-pd']=Object.assign(VMAPX['w8-pd']||{},{'Antagonists: competitive and non-competitive':['w8dr'],'Quantal curves, therapeutic index and window':['w8ti']});
VMAPX['w8-pk']=Object.assign(VMAPX['w8-pk']||{},{'First-order vs zero-order kinetics':['w8order']});
VMAPX['w8-clinpk']=Object.assign(VMAPX['w8-clinpk']||{},{'Steady state, loading and maintenance doses':['w8conc']});
VMAPX['w8-rx2']=Object.assign(VMAPX['w8-rx2']||{},{'Pharmacokinetic drug-drug interactions':['w8ddi']});
