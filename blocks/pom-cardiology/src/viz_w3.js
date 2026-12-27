/* ================= WEEK 3 VISUALS: heart sounds and valve lesions ================= */
Object.assign(VTXT,{
c3timing:['Where each murmur sits in the cardiac cycle','Pick a sound or a lesion: the phonocardiogram shows S1, S2, any extra sound and the murmur across two beats, with a playhead. Press Listen for a rough synthetic version (turn the volume down first). "Compare four" stacks AS, MR, AR and MS.','Systolic murmurs sit between S1 and S2 (AS rises and falls, MR fills all of systole, MVP starts after a click); diastolic murmurs sit after S2 (AR is a high-pitched decrescendo, MS a low rumble after an opening snap). S3 follows S2; S4 comes just before S1.'],
c3schema:['Name the murmur in four steps','Step 1: choose when the murmur happens. Step 2: tap where it is loudest on the chest. Step 3: the three possibilities appear. Step 4: tap the findings you have; lesions that do not fit fade out.','When → where → three possibilities → one clue. Inspiration separates TR at the border, the S2 separates AS and ASD at the base, the click and character separate MR and MVP at the apex, and location, pitch and opening snap separate AR from MS.'],
c3as:['Grading aortic stenosis','Drag the valve area. The pressure tracing shows the LV-aortic gradient (grey), the phonocardiogram shows the murmur peak and A2, and the panel gives the echo grade. Then pick a symptom to see the prognosis and plan.','As the valve narrows the gradient grows, the murmur peaks later and A2 fades. Severe AS is a valve area under 1.0 cm² or a mean gradient over 40 mmHg. Symptoms, not numbers alone, set the clock: 50% survival 5 years with angina, 3 with syncope, 2 with dyspnea, so symptomatic severe AS needs valve replacement.']
});
SIDE.add('c3schema');

const c3cl=(v,a,z)=>Math.min(z,Math.max(a,isNaN(v)?a:v));

/* ---- shared: synthetic heart sound player (Web Audio, built in; no files) ---- */
let c3ctx=null,c3src=null;
function c3play(ev,beats,dur){
 // ev: function(phase 0-1) returning {amp, f} for murmur noise; beats: list of [phase, gain, freq] for clicks/sounds
 try{
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
  if(!c3ctx)c3ctx=new AC();
  if(c3ctx.state==='suspended')c3ctx.resume();
  if(c3src){try{c3src.stop();}catch(e){}}
  const sr=c3ctx.sampleRate,beat=1.0,n=Math.floor(sr*beat*dur),buf=c3ctx.createBuffer(1,n,sr),d=buf.getChannelData(0);
  // band-pass biquad state (RBJ), retuned every 256 samples to follow the murmur's pitch
  let x1=0,x2=0,y1=0,y2=0,b0=0,b1=0,b2=0,a1=0,a2=0,lastF=-1;
  const tune=f=>{const w=2*Math.PI*f/sr,q=1.2,al=Math.sin(w)/(2*q),a0=1+al;b0=al/a0;b1=0;b2=-al/a0;a1=-2*Math.cos(w)/a0;a2=(1-al)/a0;};
  tune(ev(0.25).f||300);
  for(let i=0;i<n;i++){
   const t=i/sr,ph=(t/beat)%1;
   let s=0;
   const m=ev(ph);
   if(m.amp>0){
    const x=Math.random()*2-1,y=b0*x+b1*x1+b2*x2-a1*y1-a2*y2;x2=x1;x1=x;y2=y1;y1=y;s+=y*m.amp*2.2;}
   for(const [p,g,f] of beats){let dt=ph-p;if(dt<0)dt+=1;const tt=dt*beat;if(tt<0.07)s+=g*Math.sin(2*Math.PI*f*tt)*Math.exp(-tt*55);}
   d[i]=Math.max(-1,Math.min(1,s*0.45));
  }
  c3src=c3ctx.createBufferSource();c3src.buffer=buf;const gn=c3ctx.createGain();gn.gain.value=0.5;c3src.connect(gn).connect(c3ctx.destination);c3src.start();
  return true;
 }catch(e){console.error(e);return false;}
}

/* ---- 1. murmur timing on the cardiac cycle ---- */
V.c3timing=el=>{
 const b=frame(el,{t:'Where each murmur sits in the cardiac cycle'});
 const S2=0.38; // systole ends here (fraction of the beat)
 const tri=(p,a,pk,z)=>p<a||p>z?0:(p<pk?(p-a)/(pk-a):(z-p)/(z-pk));
 // each entry: n name, s sounds [[phase,height,label,freq,gain]], m(phase)→amp, f pitch, c colour, tx info
 const L=[
  {n:'Normal',s:[[0,1,'S1',110,1],[S2,0.85,'S2',140,0.85]],m:()=>0,f:0,c:'var(--mute)',tx:'<b>Normal:</b> S1 (mitral and tricuspid close) starts systole; S2 (aortic and pulmonary close) ends it. Diastole is the longer gap.'},
  {n:'S3',s:[[0,1,'S1',110,1],[S2,0.85,'S2',140,0.85],[0.49,0.55,'S3',75,0.7]],m:()=>0,f:0,c:'var(--sky)',tx:'<b>S3 ("Ken-tuc-ky"):</b> early diastole, just after S2. <b>Volume-loaded ventricle</b>; in the schema with MR and AR (AR once in CHF).'},
  {n:'S4',s:[[0.93,0.55,'S4',75,0.7],[0,1,'S1',110,1],[S2,0.85,'S2',140,0.85]],m:()=>0,f:0,c:'var(--sky)',tx:'<b>S4 ("Ten-nes-see"):</b> late diastole, just before S1. <b>Stiff, non-compliant ventricle</b>; with AS and HCM.'},
  {n:'AS',s:[[0,1,'S1',110,1],[S2,0.45,'S2 soft',140,0.4],[0.93,0.5,'S4',75,0.6]],m:p=>0.95*tri(p,0.04,0.2,0.35),f:320,c:'var(--bad)',tx:'<b>Aortic stenosis:</b> systolic <b>ejection (crescendo-decrescendo)</b> murmur at the base, radiating to the <b>carotids</b>; S2 soft or single; ± S4; sustained apex; pulsus parvus et tardus. The later it peaks, the more severe.'},
  {n:'MR',s:[[0,0.9,'S1',110,0.9],[S2,0.85,'S2',140,0.85],[0.49,0.55,'S3',75,0.7]],m:p=>p>0.02&&p<S2?0.7:0,f:520,c:'var(--vio)',tx:'<b>Mitral regurgitation:</b> <b>holosystolic</b>, high-pitched, blowing murmur at the <b>apex</b>, radiating to the <b>axilla</b>; ± S3; displaced apex; normal carotid upstroke. Loudest in left lateral decubitus.'},
  {n:'MVP',s:[[0,1,'S1',110,1],[0.19,0.5,'click',320,0.55],[S2,0.85,'S2',140,0.85]],m:p=>p>0.21&&p<S2?0.25+0.6*(p-0.21)/(S2-0.21):0,f:480,c:'var(--vio)',tx:'<b>Mitral valve prolapse:</b> <b>mid-systolic click</b> then a <b>late-peaking</b> systolic murmur at the apex (± axilla); normal apex beat.'},
  {n:'AR',s:[[0,1,'S1',110,1],[S2,0.85,'S2',140,0.85]],m:p=>p>S2+0.01&&p<0.78?0.75*Math.pow(1-(p-S2-0.01)/(0.78-S2-0.01),1.3):0,f:650,c:'var(--saf)',tx:'<b>Aortic regurgitation:</b> soft, <b>high-pitched decrescendo diastolic</b> murmur starting at S2, at the <b>border</b> (3rd ICS), best leaning forward at end-expiration; displaced apex; ± S3. Its <b>length</b>, not loudness, tracks severity.'},
  {n:'MS',s:[[0,1.15,'S1 loud',110,1.2],[S2,0.95,'S2 (P2)',150,0.95],[0.46,0.55,'OS',260,0.6]],m:p=>p>0.48&&p<0.88?0.55*(1-0.55*(p-0.48)/0.4):0,f:85,c:'var(--ok)',tx:'<b>Mitral stenosis:</b> <b>opening snap</b> after S2, then a low-pitched diastolic <b>rumble</b> at the <b>apex</b>; S1 loud early; loud P2 with pulmonary hypertension; apex hard to feel.'},
  {n:'Rub',s:[[0,0.8,'S1',110,0.8],[S2,0.7,'S2',140,0.7]],m:p=>tri(p,0.05,0.18,0.32)*0.6+tri(p,0.43,0.52,0.62)*0.5+tri(p,0.8,0.88,0.97)*0.5,f:900,c:'var(--iod)',tx:'<b>Pericardial rub:</b> <b>triphasic, scratchy</b> sound in both systole and diastole, loudest at the <b>border</b>.'}
 ];
 const CMP=[3,4,6,7];
 let cur=3,cmp=false;
 b.innerHTML=`<div class="pills pk">${L.map((x,i)=>`<button class="pill ${i===cur?'on':''}" data-i="${i}">${x.n}</button>`).join('')}<button class="pill cm" data-i="99">Compare four</button></div>
 <svg viewBox="0 0 480 230" class="vz"></svg>
 <div class="vctl"><button class="pill lis" aria-label="Play synthetic heart sounds">▶ Listen</button></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const x0=30,W=430,BEATS=2,PX=p=>x0+p/BEATS*W;
 const row=(Lx,y0,h,lab)=>{
  let g='';
  for(let k=0;k<BEATS;k++){
   g+=`<rect x="${PX(k)}" y="${y0-h}" width="${PX(k+S2)-PX(k)}" height="${h+6}" fill="var(--rose-bg)" opacity=".55"/>`;
   // murmur as phonocardiogram bars
   for(let i=0;i<=100;i++){const p=i/100,a=Lx.m(p);if(a>0.02){const x=PX(k+p),hh=a*h*0.8;g+=`<line x1="${x.toFixed(1)}" x2="${x.toFixed(1)}" y1="${(y0-hh).toFixed(1)}" y2="${(y0+hh*0.25).toFixed(1)}" stroke="${Lx.c}" stroke-width="2.2" opacity=".75"/>`;}}
   for(const [p,ht,lb] of Lx.s){const x=PX(k+p),hh=ht*h;g+=`<rect x="${(x-3).toFixed(1)}" y="${(y0-hh).toFixed(1)}" width="6" height="${(hh+4).toFixed(1)}" rx="1.5" fill="var(--ink)"/>`;if(k===0)g+=T(x,y0+18,lb,{a:'middle',s:10.5,w:700,c:'var(--mute)'});}
  }
  g+=`<line x1="${x0}" x2="${x0+W}" y1="${y0+4}" y2="${y0+4}" stroke="var(--line)"/>`;
  if(lab)g+=T(x0-4,y0-h/2,lab,{a:'end',s:11,w:800,c:Lx.c});
  return g;
 };
 let ph=0;
 const draw=()=>{
  let g='';
  if(!cmp){
   g+=T(PX(S2/2),16,'systole',{a:'middle',s:11,c:'var(--mute)'})+T(PX(S2+(1-S2)/2),16,'diastole',{a:'middle',s:11,c:'var(--mute)'});
   g+=row(L[cur],150,95,'');
   info.innerHTML=L[cur].tx;
  }else{
   CMP.forEach((ix,j)=>{g+=row(L[ix],58+j*50,30,L[ix].n);});
   g+=T(PX(S2/2),14,'systole',{a:'middle',s:11,c:'var(--mute)'})+T(PX(S2+(1-S2)/2),14,'diastole',{a:'middle',s:11,c:'var(--mute)'});
   info.innerHTML='<b>Compare:</b> <span style="color:var(--bad)">AS</span> rises and falls in systole; <span style="color:var(--vio)">MR</span> fills all of systole; <span style="color:var(--saf)">AR</span> falls away after S2; <span style="color:var(--ok)">MS</span> rumbles after the opening snap. Systolic lesions: AS (base) and MR (apex). Diastolic: AR (border) and MS (apex).';
  }
  g+=`<line class="ph" x1="${PX(ph)}" x2="${PX(ph)}" y1="24" y2="222" stroke="var(--vio)" stroke-width="1.5" opacity=".7"/>`;
  sv.innerHTML=g;
 };
 loop(el,t=>{ph=(t%BEATS);const l=sv.querySelector('.ph');if(l){const x=PX(ph).toFixed(1);l.setAttribute('x1',x);l.setAttribute('x2',x);}});
 b.querySelectorAll('.pk .pill').forEach(p=>p.onclick=()=>{const i=+p.dataset.i;if(i===99){cmp=true;b.querySelectorAll('.pk .pill').forEach(q=>q.classList.toggle('on',q===p));}else{cmp=false;cur=i;b.querySelectorAll('.pk .pill').forEach(q=>q.classList.toggle('on',+q.dataset.i===i));}draw();});
 b.querySelector('.lis').onclick=()=>{
  const Lx=cmp?L[3]:L[cur];
  const ok=c3play(p=>({amp:Lx.m(p),f:Lx.f||300}),Lx.s.map(s=>[s[0],s[4],s[3]]),4);
  if(!ok)info.insertAdjacentHTML('beforeend','<div class="rx">Sound is not available in this browser.</div>');
 };
 draw();
};

/* ---- 2. the four-step murmur schema ---- */
V.c3schema=el=>{
 const b=frame(el,{t:'Name the murmur in four steps'});
 const SITES={
  border:{n:'Systolic murmur at the border',dx:['Tricuspid regurgitation','Ventricular septal defect','Hypertrophic cardiomyopathy'],rows:[['Change with inspiration',['Increases','No change','No change']],['Palpation of precordium',['RV heave','Parasternal thrill','Triple apex beat']]]},
  base:{n:'Systolic murmur at the base',dx:['Aortic stenosis','Atrial septal defect','Hypertrophic cardiomyopathy'],rows:[['Radiation',['Carotids','None','Border, apex']],['Palpation of apex',['Sustained','Normal','Triple apex beat']],['S2',['Single S2','Wide, fixed S2','Normal']],['Extra sounds',['± S4','None','± S4']]]},
  apex:{n:'Systolic murmur at the apex',dx:['Mitral regurgitation','Mitral valve prolapse','Hypertrophic cardiomyopathy'],rows:[['Radiation',['Axilla','± axilla','Base, border']],['Character',['Holosystolic','Late peaking','Holosystolic']],['Extra sounds',['± S3','Mid-systolic click','± S4']],['Palpation of apex',['Displaced','Normal','Triple apex beat']]]},
  dia:{n:'Diastolic murmur',dx:['Aortic regurgitation','Mitral stenosis'],rows:[['Location',['Border','Apex']],['Character',['High pitched','Rumble']],['Palpation of apex',['Displaced','Difficult to palpate']],['Extra sounds',['± S3','Opening snap']]]},
  both:{n:'Systolic and diastolic',dx:['Pericardial rub'],rows:[['Timing',['Triphasic']],['Character',['Scratchy']],['Location',['Loudest at border']]]}
 };
 const WHEN=['Systolic','Diastolic','Systolic + diastolic'];
 let w=0,site='base',pick={};
 b.innerHTML=`<div class="pills pw">${WHEN.map((x,i)=>`<button class="pill ${i===w?'on':''}" data-i="${i}">1 · ${x}</button>`).join('')}</div>
 <svg viewBox="0 0 220 180" class="vz chest" style="max-height:190px"></svg><div class="tblw"></div><div class="vinfo"></div>`;
 const sv=b.querySelector('.chest'),tw=b.querySelector('.tblw'),info=b.querySelector('.vinfo');
 const SPOT={base:[96,52,'Base'],border:[104,100,'Border'],apex:[150,128,'Apex']};
 const drawChest=()=>{
  let g=`<path d="M40 20 Q110 0 180 20 L190 170 L30 170 Z" fill="var(--panel)" stroke="var(--line)" stroke-width="2"/><rect x="100" y="22" width="20" height="110" rx="6" fill="var(--soft)" stroke="var(--line)"/>`;
  g+=T(110,16,'2 · tap where it is loudest',{a:'middle',s:10.5,c:'var(--mute)'});
  if(w===0){Object.entries(SPOT).forEach(([k,[x,y,lb]])=>{const on=k===site;g+=`<g class="spot" data-k="${k}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="${on?13:10}" fill="${on?'var(--vio)':'var(--vio-bg)'}" stroke="var(--vio)" stroke-width="2"/>${T(x+(k==='apex'?0:-18),y+(k==='apex'?28:4),lb,{a:k==='apex'?'middle':'end',s:11,w:800,c:on?'var(--vio)':'var(--ink)',h:1})}</g>`;});}
  else g+=T(110,95,w===1?'AR at the border, MS at the apex':'Rub: loudest at the border',{a:'middle',s:11,w:700,c:'var(--mute)',h:1});
  sv.innerHTML=g;
  sv.querySelectorAll('.spot').forEach(s=>s.onclick=()=>{site=s.dataset.k;pick={};render();});
 };
 const render=()=>{
  drawChest();
  const S=SITES[w===0?site:(w===1?'dia':'both')];
  const alive=S.dx.map((_,j)=>Object.entries(pick).every(([r,v])=>S.rows[r][1][j]===v));
  let h=`<p class="small" style="margin:6px 0 4px"><b>3 · ${S.n}:</b> possibilities. <b>4 ·</b> tap the findings you have.</p><table class="tbl"><tr><th></th>${S.dx.map((d,j)=>`<th style="opacity:${alive[j]?1:.3}">${d}</th>`).join('')}</tr>`;
  S.rows.forEach(([lab,vals],r)=>{h+=`<tr><td><b>${lab}</b></td>${vals.map((v,j)=>`<td><button class="pill cl ${pick[r]===v?'on':''}" data-r="${r}" data-v="${v}" style="opacity:${alive[j]?1:.35}">${v}</button></td>`).join('')}</tr>`;});
  h+='</table>';
  tw.innerHTML=h;
  tw.querySelectorAll('.cl').forEach(c=>c.onclick=()=>{const r=c.dataset.r,v=c.dataset.v;if(pick[r]===v)delete pick[r];else pick[r]=v;render();});
  const left=S.dx.filter((_,j)=>alive[j]);
  info.innerHTML=!Object.keys(pick).length?`<b>${S.n}.</b> ${S.dx.length>1?`Possibilities: ${S.dx.join(', ')}. Pick a finding to narrow it down.`:'Only one possibility here.'}`:left.length===1?`<b>Most likely: ${left[0]}.</b><div class="rx">${Object.entries(pick).map(([r,v])=>S.rows[r][0]+': '+v).join(' · ')}</div>`:left.length?`<b>Still possible:</b> ${left.join(', ')}. Add another finding.`:'<b>No lesion fits that combination.</b> Clear a finding (tap it again).';
 };
 b.querySelectorAll('.pw .pill').forEach(p=>p.onclick=()=>{w=+p.dataset.i;setPills(b.querySelector('.pw'),w);pick={};render();});
 render();
};

/* ---- 3. grading aortic stenosis ---- */
V.c3as=el=>{
 const b=frame(el,{t:'Grading aortic stenosis'});
 // illustrative mean gradient at normal flow, drawn through the slide's grading cut-offs
 const PTS=[[0.5,70],[0.6,60],[1.0,40],[1.5,25],[3.0,5],[4.0,3]];
 const grad=a=>{for(let i=0;i<PTS.length-1;i++){const [a0,g0]=PTS[i],[a1,g1]=PTS[i+1];if(a<=a1)return g0+(g1-g0)*(a-a0)/(a1-a0);}return 3;};
 const SYM=[{n:'No symptoms',tx:'Asymptomatic AS: survival similar to the general population, sudden death under 1%. <b>Follow for symptoms</b>; no clear benefit of medical or surgical treatment.'},
  {n:'Angina',tx:'Angina: <b>50% survival at 5 years</b> without surgery; sudden death about 10% per year. Severe AS with symptoms → <b>valve replacement</b>.'},
  {n:'Syncope',tx:'Exertional syncope: <b>50% survival at 3 years</b>. Severe AS with symptoms → <b>valve replacement</b>.'},
  {n:'Dyspnea (CHF)',tx:'Dyspnea / heart failure: <b>50% survival at 2 years</b>, the worst prognosis. Severe AS with symptoms → <b>valve replacement</b>.'}];
 let area=1.2,sy=0;
 b.innerHTML=`<svg viewBox="0 0 480 236" class="vz"></svg>
 <div><label class="small" style="display:block;margin-top:4px">Aortic valve area: <b class="av"></b> cm²</label><input type="range" min="0.5" max="4" step="0.05" value="${area}" class="rng2 ra" aria-label="Aortic valve area"></div>
 <div class="vctl"><span class="small">Symptoms:</span>${pills(SYM.map(s=>s.n),sy,'ps')}</div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const draw=()=>{
  const g0=grad(area),gm=Math.round(g0);
  b.querySelector('.av').textContent=area.toFixed(2);
  const cat=area>=3?['Normal','var(--ok)']:area>1.5?['Mild','var(--ok)']:area>=1.0?['Moderate','var(--iod)']:area>=0.6?['Severe','var(--bad)']:['Critical','var(--bad)'];
  // pressure tracing (top): ejection window fixed; aorta ~120/80; LV = aorta + gradient (sine-shaped, its mean = mean gradient)
  const x0=36,w=400,Y=v=>118-v/240*100,E0=0.12,E1=0.45,gPk=g0*Math.PI/2;
  const aoE=q=>76+44*Math.sin(Math.PI*q*0.85),aoEnd=aoE(1);
  const P=p=>{ // returns [lv, ao]
   if(p>=E0&&p<=E1){const q=(p-E0)/(E1-E0);const ao=aoE(q);return [ao+gPk*Math.sin(Math.PI*q)+3*Math.sin(Math.PI*q),ao];}
   const dd=p>E1?p-E1:p+1-E1,ao=aoEnd-(aoEnd-76)*dd/(1-(E1-E0));
   let lv=8;if(p>=0.06&&p<E0)lv=8+(76-8)*(p-0.06)/(E0-0.06);else if(p>E1&&p<0.53)lv=aoEnd-(aoEnd-8)*(p-E1)/(0.53-E1);
   return [lv,ao];};
  let lv='',ao='',up=[],dn=[],lvPk=0;
  for(let i=0;i<=160;i++){const p=i/160,[l,o]=P(p),x=(x0+p*w).toFixed(1);lvPk=Math.max(lvPk,l);
   lv+=(i?'L':'M')+x+' '+Y(l).toFixed(1);ao+=(i?'L':'M')+x+' '+Y(o).toFixed(1);
   if(p>=E0&&p<=E1){up.push(x+' '+Y(l).toFixed(1));dn.unshift(x+' '+Y(o).toFixed(1));}}
  let g=T(x0,12,'Pressure (mmHg)',{s:11.5,w:700})+T(x0+w,12,`LV peak ≈ ${Math.round(lvPk)}, aortic peak ≈ 120`,{a:'end',s:11,c:'var(--mute)'});
  [0,100,200].forEach(v=>{g+=`<line x1="${x0}" x2="${x0+w}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/>`+T(x0-5,Y(v)+4,v,{a:'end',s:10,c:'var(--mute)'});});
  if(up.length)g+=`<path d="M${up.join(' L')} L${dn.join(' L')} Z" fill="var(--mute)" opacity=".28"/>`;
  g+=`<path d="${lv}" fill="none" stroke="var(--bad)" stroke-width="2.2"/><path d="${ao}" fill="none" stroke="var(--ok)" stroke-width="2.2"/>`;
  g+=T(x0+w*0.22,Y(Math.min(lvPk,230))+2,'LV',{a:'end',s:11,w:800,c:'var(--bad)',h:1})+T(x0+w*0.75,Y(90)-6,'Aorta',{a:'middle',s:11,w:800,c:'var(--ok)',h:1});
  // phonocardiogram (bottom): peak later as area falls; A2 softer and later
  const sev=c3cl((3.0-area)/2.5,0,1),pk=0.3+0.45*sev,y0=212,h=48;
  const PX=p=>x0+p*w;
  g+=T(x0,152,'Phonocardiogram',{s:11.5,w:700});
  for(let i=0;i<=80;i++){const p=0.06+i/80*0.8,a=p<pk?(p-0.06)/(pk-0.06):(0.86-p)/(0.86-pk);const hh=Math.max(0,a)*h*(0.45+0.55*sev);g+=`<line x1="${PX(p*0.62+0.04).toFixed(1)}" x2="${PX(p*0.62+0.04).toFixed(1)}" y1="${(y0-hh).toFixed(1)}" y2="${(y0+hh*0.25).toFixed(1)}" stroke="var(--bad)" stroke-width="2.2" opacity=".7"/>`;}
  const a2x=PX(0.62+0.06*sev),a2h=h*(1-0.75*sev),p2x=PX(0.64);
  g+=`<rect x="${PX(0.02)-3}" y="${y0-h}" width="6" height="${h+4}" fill="var(--ink)"/>`+T(PX(0.02),y0+16,'S1',{a:'middle',s:10.5,w:700,c:'var(--mute)'});
  g+=`<rect x="${p2x-2}" y="${y0-h*0.55}" width="4" height="${h*0.55+4}" fill="var(--sky)"/>`+`<rect x="${a2x-3}" y="${y0-a2h}" width="6" height="${a2h+4}" fill="var(--saf)" class="tr"/>`;
  g+=T(a2x+(sev>0.5?8:-8),y0+16,'A2',{a:sev>0.5?'start':'end',s:10.5,w:800,c:'var(--saf)'})+T(p2x+(sev>0.5?-6:6),y0+16,'P2',{a:sev>0.5?'end':'start',s:10.5,w:800,c:'var(--sky)'});
  g+=`<line x1="${x0}" x2="${x0+w}" y1="${y0+4}" y2="${y0+4}" stroke="var(--line)"/>`;
  sv.innerHTML=g;
  info.innerHTML=`<b style="color:${cat[1]}">${cat[0]} AS</b>: valve area ${area.toFixed(2)} cm², mean gradient about ${gm} mmHg (illustrative, at normal flow).<br>Cut-offs: mild &gt; 1.5 cm² / &lt; 25 mmHg; moderate 1.0-1.5 / 25-40; <b>severe &lt; 1.0 / &gt; 40</b>; critical &lt; 0.6 cm².<div class="rx">${SYM[sy].tx}${sy>0&&area>=1.0?' (Valve replacement is for severe AS; this valve is not yet severe, so look for another cause and follow closely.)':''}</div>`;
 };
 b.querySelector('.ra').oninput=e=>{area=c3cl(+e.target.value,0.5,4);draw();};
 b.querySelectorAll('.ps .pill').forEach(p=>p.onclick=()=>{sy=+p.dataset.i;setPills(b.querySelector('.ps'),sy);draw();});
 draw();
};

VMAPX['c3-murmurs']=Object.assign(VMAPX['c3-murmurs']||{},{'What a murmur is and how to describe it':['c3timing'],'Systolic murmur at the border':['c3schema']});
VMAPX['c3-as']=Object.assign(VMAPX['c3-as']||{},{'Diagnosis and grading severity':['c3as']});
