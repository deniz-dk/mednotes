/* ================= WEEK 2 VISUALS: building blocks ================= */
Object.assign(VTXT,{
w2ap:['One way down the axon: unmyelinated vs myelinated','Pick an axon type and watch the impulse travel from the soma end to the terminal. Green = depolarized, blue = repolarizing (refractory), peach = resting. Press Restart to fire again.','Positive charge in the depolarized patch spreads to the next resting patch (local current). The patch behind cannot fire again because its Na⁺ channels are inactivated and extra K⁺ channels are open, so the impulse only goes forward. With myelin, Na⁺ enters only at the nodes of Ranvier and the impulse jumps node to node: much faster.'],
w2sarc:['Sliding filaments: which bands shorten?','Drag the slider (or tap Relaxed / Contracted) to contract the sarcomere. The bars underneath compare each band with its resting length.','The A band (length of the thick filaments) never changes. The I band and H zone shrink because the thin filaments slide toward the M line; no filament gets shorter, the overlap just increases.'],
w2ecc:['Excitation-contraction coupling in ten steps','Step through with Next and Back, or tap a step number. The highlighted part of the drawing is what acts in that step; green dots are Ca²⁺.','Nerve → sarcolemma and T-tubule → voltage sensor → SR Ca²⁺ channel → Ca²⁺ on troponin → crossbridges pull. Relaxation needs the SR Ca²⁺-ATPase to pump Ca²⁺ back.'],
w2abdo:['Quadrants and regions of the abdomen','Choose 4 quadrants or 9 regions and tap an area to name it. In the quiz, tap an organ, then the quadrant where most of it lies (the slide\'s drag-and-drop).','Quadrants are cut by vertical and horizontal lines through the umbilicus; the nine regions by the midclavicular, subcostal and transtubercular planes. The patient\'s right is on your left. Liver and gallbladder RUQ, stomach and spleen LUQ, appendix RLQ.'],
w2img:['What colour is it? Tissues across the four modalities','Pick a modality to see how each tissue appears, darkest to brightest, and its reading convention.','X-ray and CT grade tissues by how much they block X-rays (air black, bone and metal white). MRI depends on the weighting (T2: fluid bright). Ultrasound depends on echoes (fluid black, dense tissue white).']
});
SIDE.add('w2ecc');SIDE.add('w2img');SIDE.add('w2abdo');

/* ---- Action potential propagation ---- */
V.w2ap=el=>{
 const b=frame(el,{t:'One way down the axon'});
 let mode=0;
 b.innerHTML=pills(['Unmyelinated','Myelinated'],mode)+`<svg viewBox="0 0 480 210" class="vz"></svg><div class="vctl"><button class="pill rs">Restart</button></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo'),mp=b.querySelector('.pills');
 const X0=40,X1=450,Y=96,H=34,DEP=46,REF=90;
 const NODES=[40,108,176,244,312,380,448];
 const V0=70,DT=0.32; // px per s (unmyelinated); s per node jump (myelinated)
 const tEnd=()=>mode?DT*(NODES.length-1):(X1-X0)/V0;
 const col=s=>s===1?'var(--ok)':s===2?'var(--sky)':'var(--rose-bg)';
 const stateAt=d=>d<0?0:d<DEP?1:d<DEP+REF?2:0; // d = distance behind the front (px) or time-equivalent
 let t0=0;
 const draw=t=>{
  const tt=Math.max(0,t-t0);
  let g='';
  g+=T(X0,22,'soma end',{s:11,c:'var(--mute)'})+T(X1,22,'axon terminal',{a:'end',s:11,c:'var(--mute)'});
  g+=`<path d="M${X0} 34 H${X1-8}" stroke="var(--mute)" stroke-width="2"/><path d="M${X1-8} 29 l10 5 l-10 5 z" fill="var(--mute)"/>`+T(245,48,'direction of travel',{a:'middle',s:10.5,c:'var(--mute)'});
  let front;
  if(!mode){
   front=X0+tt*V0;
   for(let x=X0;x<X1;x+=6){const s=stateAt(front-x);g+=`<rect x="${x}" y="${Y-H/2}" width="6.5" height="${H}" fill="${col(s)}"/>`;}
   g+=`<rect x="${X0}" y="${Y-H/2}" width="${X1-X0}" height="${H}" fill="none" stroke="var(--line)" stroke-width="2"/>`;
   if(front<X1+DEP){const fx=Math.min(front,X1);
    g+=`<path d="M${fx-18} ${Y-4} q 18 -16 34 0" fill="none" stroke="var(--ink)" stroke-width="1.6"/><path d="M${fx+16} ${Y-4} l-6 -1 l3 -5 z" fill="var(--ink)"/>`;
    g+=T(fx+2,Y+H/2+16,'local current',{a:'middle',s:10.5,w:700,c:'var(--ink)',h:1});}
  }else{
   const k=Math.floor(tt/DT); // index of most recently fired node
   front=k>=NODES.length-1?X1:NODES[Math.min(k,NODES.length-1)];
   for(let i=0;i<NODES.length-1;i++){const a=NODES[i],z=NODES[i+1];
    g+=`<rect x="${a}" y="${Y-H/2}" width="${z-a}" height="${H}" fill="var(--rose-bg)" stroke="var(--line)"/>`;
    g+=`<rect x="${a+7}" y="${Y-H/2-12}" width="${z-a-14}" height="12" rx="6" fill="var(--iod)" opacity=".75"/><rect x="${a+7}" y="${Y+H/2}" width="${z-a-14}" height="12" rx="6" fill="var(--iod)" opacity=".75"/>`;}
   NODES.forEach((x,i)=>{const since=tt-i*DT,s=since<0?0:since<DT*1.2?1:since<DT*3.2?2:0;
    g+=`<rect x="${x-6}" y="${Y-H/2}" width="12" height="${H}" fill="${col(s)}" stroke="var(--line)" class="tr"/>`;
    if(s===1)g+=T(x,Y-H/2-18,'Na⁺',{a:'middle',s:11,w:800,c:'var(--ok)',h:1});});
   if(k<NODES.length-1){const a=NODES[Math.max(0,k)],z=NODES[Math.max(0,k)+1];
    g+=`<path d="M${a+6} ${Y} Q ${(a+z)/2} ${Y-12} ${z-8} ${Y}" fill="none" stroke="var(--ink)" stroke-width="1.6" stroke-dasharray="4 3"/><path d="M${z-8} ${Y} l-7 -4 l1 7 z" fill="var(--ink)"/>`;}
   g+=T(NODES[1],Y+H/2+28,'myelin',{a:'middle',s:10.5,w:700,c:'var(--iod)',h:1})+T(NODES[2],Y+H/2+28,'node of Ranvier ↑',{s:10.5,w:700,c:'var(--mute)',h:1});
  }
  // legend
  [['resting',0],['depolarized',1],['repolarizing (refractory)',2]].forEach(([n,s],i)=>{const lx=X0+i*130;
   g+=`<rect x="${lx}" y="160" width="14" height="14" rx="3" fill="${col(s)}" stroke="var(--line)"/>`+T(lx+20,171,n,{s:11});});
  const done=tt>=tEnd();
  g+=T(X0,198,`time: ${tt.toFixed(1)} s${done?` · reached the terminal at ${tEnd().toFixed(1)} s`:''}`,{s:11.5,w:700,c:done?'var(--ok)':'var(--ink)'})+T(X1,198,'illustrative timing',{a:'end',s:10.5,c:'var(--mute)'});
  sv.innerHTML=g;
  if(tt>tEnd()+3)t0=t; // loop
 };
 let tNow=0;
 const L=loop(el,t=>{tNow=t;draw(t);});
 const setInfo=()=>{info.innerHTML=mode?`<b>Myelinated axon.</b> The myelin insulates the internodes, so Na⁺ enters only at the <b>nodes of Ranvier</b>. The voltage pulse spreads under the myelin and is <b>regenerated at the next node</b> (saltatory conduction). Here it reaches the terminal in ${(DT*(NODES.length-1)).toFixed(1)} s instead of ${((X1-X0)/V0).toFixed(1)} s.<div class="rx">Lose the myelin (MS in the CNS) and conduction slows or fails.</div>`:`<b>Unmyelinated axon.</b> The depolarized patch (+ inside) pulls charge from the resting patch ahead and brings it to threshold, so the wave creeps along every bit of membrane. Behind it the membrane is <b>repolarizing</b>: Na⁺ channels inactivated, extra K⁺ channels open, so it cannot fire again.<div class="rx">That refractory wake is why action potentials are unidirectional.</div>`;};
 mp.querySelectorAll('.pill').forEach(x=>x.onclick=()=>{mode=+x.dataset.i;setPills(mp,mode);t0=tNow;setInfo();draw(tNow);});
 b.querySelector('.rs').onclick=()=>{t0=tNow;draw(tNow);};
 setInfo();
};

/* ---- Sliding filaments ---- */
V.w2sarc=el=>{
 const b=frame(el,{t:'Sliding filaments'});
 let c=0;
 b.innerHTML=pills(['Relaxed','Contracted'],0)+`<svg viewBox="0 0 480 250" class="vz"></svg><div><label class="small" style="display:block;margin-top:4px">Contraction: <b class="cv"></b></label><input type="range" min="0" max="1" step="0.01" value="0" class="rng2" aria-label="Contraction"></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo'),rg=b.querySelector('.rng2'),mp=b.querySelector('.pills');
 const M=240,A=170,TH=128,S0=400,S1=300;
 const zig=x=>`<path d="M${x} 52 l-7 12 l14 14 l-14 14 l14 14 l-14 14 l14 14 l-7 10" fill="none" stroke="var(--bad)" stroke-width="3"/>`;
 const draw=()=>{
  const S=S0-(S0-S1)*c,zl=M-S/2,zr=M+S/2,t1=zl+TH,t2=zr-TH,a1=M-A/2,a2=M+A/2;
  const I=(a1-zl)*2,Hz=Math.max(0,t2-t1),I0=(M-A/2-(M-S0/2))*2,H0=(M+S0/2-TH)-(M-S0/2+TH);
  let g='';
  // band brackets
  const br=(x1,x2,y,lab,colr)=>x2-x1<2?'':`<path d="M${x1} ${y+6} V${y} H${x2} V${y+6}" fill="none" stroke="${colr}" stroke-width="2"/>`+T((x1+x2)/2,y-4,lab,{a:'middle',s:11,w:800,c:colr,h:1});
  g+=br(zl,a1,22,'½ I','var(--saf)')+br(a2,zr,22,'½ I','var(--saf)')+br(a1,a2,22,'A band','var(--vio)');
  if(Hz>18)g+=br(t1,t2,40,'H zone','var(--sky)');else g+=T(M,36,'H zone (narrow)',{a:'middle',s:10.5,w:700,c:'var(--sky)',h:1});
  g+=zig(zl)+zig(zr);
  g+=`<line x1="${M}" x2="${M}" y1="50" y2="172" stroke="var(--vio)" stroke-width="2.5"/>`;
  // titin
  [88,136].forEach(y=>{let d=`M${zl} ${y}`;const n=8,w=(a1-zl)/n;for(let i=0;i<n;i++)d+=` q ${w/4} -5 ${w/2} 0 q ${w/4} 5 ${w/2} 0`;
   let d2=`M${a2} ${y}`;const w2=(zr-a2)/n;for(let i=0;i<n;i++)d2+=` q ${w2/4} -5 ${w2/2} 0 q ${w2/4} 5 ${w2/2} 0`;
   g+=`<path d="${d}" fill="none" stroke="var(--ok)" stroke-width="1.6"/><path d="${d2}" fill="none" stroke="var(--ok)" stroke-width="1.6"/>`;});
  // thin filaments
  [64,112,160].forEach(y=>{g+=`<line x1="${zl}" x2="${t1}" y1="${y}" y2="${y}" stroke="var(--saf)" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 7"/><line x1="${zl}" x2="${t1}" y1="${y}" y2="${y}" stroke="var(--saf)" stroke-width="2"/>`;
   g+=`<line x1="${t2}" x2="${zr}" y1="${y}" y2="${y}" stroke="var(--saf)" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 7"/><line x1="${t2}" x2="${zr}" y1="${y}" y2="${y}" stroke="var(--saf)" stroke-width="2"/>`;});
  // thick filaments with heads
  [88,136].forEach(y=>{g+=`<rect x="${a1}" y="${y-5}" width="${A}" height="10" rx="5" fill="var(--vio)" opacity=".85"/>`;
   for(let x=a1+10;x<a2-8;x+=14){if(Math.abs(x-M)<12)continue;const dir=x<M?-1:1;
    g+=`<path d="M${x} ${y-5} l${dir*5} -9 M${x} ${y+5} l${dir*5} 9" stroke="var(--vio)" stroke-width="2.2" stroke-linecap="round"/>`;}});
  g+=T(zl,190,'Z',{a:'middle',s:12,w:800,c:'var(--bad)'})+T(zr,190,'Z',{a:'middle',s:12,w:800,c:'var(--bad)'})+T(M,190,'M',{a:'middle',s:12,w:800,c:'var(--vio)'});
  // length bars
  const bars=[['A band',A,A,'var(--vio)'],['I band',I,I0,'var(--saf)'],['H zone',Hz,H0,'var(--sky)'],['Sarcomere',S,S0,'var(--ink)']];
  bars.forEach(([n,v,v0,colr],i)=>{const x=30+i*112,w=96,p=v/v0;
   g+=T(x,210,n,{s:11,w:700})+`<rect x="${x}" y="216" width="${w}" height="10" rx="5" fill="var(--panel)" stroke="var(--line)"/><rect x="${x}" y="216" width="${(w*p).toFixed(1)}" height="10" rx="5" fill="${colr}" class="tr"/>`+T(x+w,240,Math.round(p*100)+'% of rest',{a:'end',s:10.5,c:p<0.999?'var(--bad)':'var(--ok)',w:700});});
  sv.innerHTML=g;
  b.querySelector('.cv').textContent=c<0.02?'relaxed':c>0.98?'fully contracted':Math.round(c*100)+'%';
  setPills(mp,c<0.5?0:1);
  info.innerHTML=c<0.02?`<b>Relaxed.</b> Ca²⁺ is back in the SR, tropomyosin covers the myosin-binding sites, and the thin filaments (orange) overlap the thick filaments (purple) only a little. Titin (green) anchors the thick filaments to the Z lines.`:`<b>Contracting.</b> Ca²⁺ on troponin uncovers the binding sites; myosin heads pull the thin filaments toward the <b>M line</b>. The Z lines move closer: the sarcomere is ${Math.round(S/S0*100)}% of its resting length. The <b>A band is unchanged</b>; the <b>I band (${Math.round(I/I0*100)}%) and H zone (${Math.round(Hz/H0*100)}%) shrink</b>.<div class="rx">Filaments slide; they do not shorten.</div>`;
 };
 rg.oninput=()=>{c=+rg.value;draw();};
 mp.querySelectorAll('.pill').forEach(x=>x.onclick=()=>{c=+x.dataset.i;rg.value=c;draw();});
 draw();
};

/* ---- Excitation-contraction coupling ---- */
V.w2ecc=el=>{
 const b=frame(el,{t:'Excitation-contraction coupling'});
 const S=[
  ['Neurotransmitter release','The action potential reaches the axon terminal at the NMJ and synaptic vesicles release acetylcholine into the cleft.','term'],
  ['Action potential on the muscle','The muscle membrane depolarizes and the action potential spreads along the sarcolemma and down the T-tubule.','tt'],
  ['Voltage sensor','A voltage sensor in the T-tubule membrane detects the depolarization.','vs'],
  ['SR Ca²⁺ channel opens','The sensor is linked to a Ca²⁺ channel in the SR membrane, which opens.','ch'],
  ['Ca²⁺ binds troponin','Ca²⁺ floods out of the SR and binds troponin, which moves tropomyosin off the myosin-binding sites on actin.','tn'],
  ['Crossbridges form','Myosin heads bind actin and perform the powerstroke.','my'],
  ['Thin filament pulled','The thin filaments, and the Z line they are anchored to, are pulled toward the centre: contraction.','z'],
  ['Ca²⁺-ATPase pumps','The Ca²⁺-ATPase in the SR membrane pumps Ca²⁺ back into the SR (this costs ATP).','pump'],
  ['Ca²⁺ leaves troponin','As cytosolic Ca²⁺ falls, Ca²⁺ comes off troponin and tropomyosin covers the binding sites again.','tn'],
  ['Relaxation','Myosin heads detach and the thin filaments slide back out: the muscle relaxes.','z']];
 let st=0;
 b.innerHTML=pills(S.map((x,i)=>i+1),0,'sm')+`<svg viewBox="0 0 480 260" class="vz"></svg><div class="vctl"><button class="pill bk">‹ Back</button><button class="pill nx">Next ›</button></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo'),mp=b.querySelector('.pills');
 const hl=(k)=>S[st][2]===k;
 const draw=()=>{
  setPills(mp,st);
  const s=st+1,caOut=s>=5&&s<=8,shift=(s===7||s===8)?-22:(s===6?-8:0),apOn=s===2||s===3,tt=s>=2&&s<=4;
  let g='';
  // sarcolemma + cytosol
  g+=`<rect x="10" y="70" width="460" height="185" rx="10" fill="var(--soft)"/>`;
  g+=`<path d="M10 70 H132 V180 Q142 192 152 180 V70 H470" fill="none" stroke="${hl('tt')?'var(--bad)':'var(--line)'}" stroke-width="${hl('tt')?4:3}" class="tr"/>`;
  g+=T(470,64,'sarcolemma',{a:'end',s:10.5,c:'var(--mute)'})+T(160,198,'T-tubule',{s:10.5,c:'var(--mute)'});
  if(apOn||s===2){g+=T(100,86,'+ + +',{s:11,w:800,c:'var(--bad)'})+T(121,130,'+',{s:12,w:800,c:'var(--bad)'})+T(121,160,'+',{s:12,w:800,c:'var(--bad)'})+T(100,62,'action potential →',{a:'middle',s:10.5,w:700,c:'var(--bad)',h:1});}
  // axon terminal
  g+=`<path d="M40 8 Q60 2 70 14 L74 30 Q80 52 60 62 Q30 66 22 50 Q16 32 40 8 Z" fill="${hl('term')?'var(--sky)':'var(--sky-bg)'}" stroke="var(--sky)" stroke-width="2" class="tr"/>`;
  [[38,30],[52,26],[46,44],[60,42]].forEach(([x,y])=>{g+=`<circle cx="${x}" cy="${y}" r="5" fill="var(--panel)" stroke="var(--sky)"/>`;});
  if(s===1)[[40,66],[52,68],[64,66]].forEach(([x,y])=>{g+=`<circle cx="${x}" cy="${y}" r="2.5" fill="var(--sky)"/>`;});
  g+=T(80,20,'axon terminal (NMJ)',{s:10.5,c:'var(--mute)'});
  // SR
  g+=`<rect x="168" y="100" width="290" height="44" rx="22" fill="var(--vio-bg)" stroke="var(--vio)" stroke-width="2"/>`+T(452,94,'sarcoplasmic reticulum',{a:'end',s:10.5,c:'var(--vio)',w:700});
  // voltage sensor and channel
  g+=`<rect x="146" y="116" width="10" height="14" rx="2" fill="${hl('vs')?'var(--hl)':'var(--panel)'}" stroke="var(--ink)" stroke-width="1.5" class="tr"/>`;
  g+=`<path d="M156 123 Q162 112 168 123" fill="none" stroke="var(--ink)" stroke-width="1.5"/>`;
  g+=`<rect x="166" y="114" width="10" height="18" rx="2" fill="${hl('ch')?'var(--hl)':(s>=4&&s<=7?'var(--ok)':'var(--panel)')}" stroke="var(--ink)" stroke-width="1.5" class="tr"/>`;
  if(hl('vs'))g+=T(150,110,'voltage sensor',{a:'middle',s:10.5,w:800,h:1});
  if(hl('ch'))g+=T(182,110,'Ca²⁺ channel',{s:10.5,w:800,h:1});
  // pump
  g+=`<ellipse cx="360" cy="144" rx="13" ry="7" fill="${hl('pump')?'var(--hl)':'var(--saf-bg)'}" stroke="var(--saf)" stroke-width="1.5" class="tr"/>`;
  if(hl('pump'))g+=T(380,162,'Ca²⁺-ATPase',{s:10.5,w:800,h:1});
  // Ca dots
  const caIn=[[200,112],[230,130],[260,114],[290,128],[320,112],[350,126],[380,114],[410,128],[430,116]];
  const caCy=[[200,186],[236,192],[270,184],[304,190],[338,186],[372,192],[406,184],[436,190],[250,164]];
  (caOut?caCy:caIn).forEach(([x,y],i)=>{const back=s===8&&i<4;const p=back?caIn[i]:[x,y];g+=`<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="var(--ok)" class="tr"/>`;});
  // thin filament
  const zx=196+shift;
  g+=`<path d="M${zx} 176 l-6 10 l12 10 l-12 10 l12 10 l-6 8" fill="none" stroke="${hl('z')?'var(--bad)':'var(--bad)'}" stroke-width="${hl('z')?4:3}" class="tr"/>`;
  g+=`<line x1="${zx}" x2="${zx+250}" y1="200" y2="200" stroke="var(--saf)" stroke-width="7" stroke-dasharray="2 6" stroke-linecap="round"/><line x1="${zx}" x2="${zx+250}" y1="200" y2="200" stroke="var(--saf)" stroke-width="2"/>`;
  for(let i=0;i<5;i++){const x=zx+40+i*44,bound=s>=5&&s<=8;g+=`<circle cx="${x}" cy="200" r="${hl('tn')?6:4.5}" fill="${bound?'var(--ok)':'var(--iod)'}" stroke="var(--ink)" stroke-width="1" class="tr"/>`;}
  if(hl('tn'))g+=T(zx+40,222+0,'troponin',{a:'middle',s:10.5,w:800,h:1});
  g+=T(zx-6,250,'Z line',{a:'middle',s:10.5,c:'var(--bad)',w:700});
  // thick filament + heads
  g+=`<rect x="250" y="226" width="210" height="10" rx="5" fill="var(--vio)" opacity=".85"/>`;
  for(let i=0;i<6;i++){const x=268+i*32,att=s>=6&&s<=7;
   g+=att?`<path d="M${x} 226 L${x-12} 204" stroke="${hl('my')?'var(--hl)':'var(--vio)'}" stroke-width="4" stroke-linecap="round" class="tr"/>`:`<path d="M${x} 226 L${x-4} 214" stroke="var(--vio)" stroke-width="4" stroke-linecap="round"/>`;}
  g+=T(462,250,'myosin',{a:'end',s:10.5,c:'var(--vio)',w:700});
  if(shift)g+=`<path d="M${zx+60} 172 h-24" stroke="var(--ink)" stroke-width="2"/><path d="M${zx+36} 172 l7 -4 v8 z" fill="var(--ink)"/>`;
  sv.innerHTML=g;
  info.innerHTML=`<b>Step ${s}: ${S[st][0]}</b><div style="margin-top:4px">${S[st][1]}</div><div class="rx">${s<=4?'Excitation: getting the signal to the SR.':s<=7?'Contraction: Ca²⁺ is in the cytosol.':'Relaxation: Ca²⁺ is being cleared.'}</div>`;
 };
 mp.querySelectorAll('.pill').forEach(x=>x.onclick=()=>{st=+x.dataset.i;draw();});
 b.querySelector('.bk').onclick=()=>{st=(st+S.length-1)%S.length;draw();};
 b.querySelector('.nx').onclick=()=>{st=(st+1)%S.length;draw();};
 draw();
};

/* ---- Abdominal quadrants and regions ---- */
V.w2abdo=el=>{
 const b=frame(el,{t:'Quadrants and regions of the abdomen'});
 const Q=[['RUQ','Right upper quadrant',0,0],['LUQ','Left upper quadrant',1,0],['RLQ','Right lower quadrant',0,1],['LLQ','Left lower quadrant',1,1]];
 const R=['Right hypochondriac','Epigastric','Left hypochondriac','Right lateral (lumbar)','Umbilical','Left lateral (lumbar)','Right inguinal','Pubic','Left inguinal'];
 const ORG=[['Liver','RUQ'],['Gallbladder','RUQ'],['Stomach','LUQ'],['Spleen','LUQ'],['Appendix','RLQ']];
 let mode=0,sel=null,org=null,placed={},msg='';
 b.innerHTML=pills(['4 quadrants','9 regions','Quiz: organs'],0)+`<svg viewBox="0 0 480 280" class="vz"></svg><div class="orgs pills sm" style="margin-top:6px"></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo'),mp=b.querySelector('.pills'),ob=b.querySelector('.orgs');
 const L=150,Rt=330,Tp=40,Bt=260,CX=240,UY=150; // torso box
 const draw=()=>{
  setPills(mp,mode);
  let g='',hits='';
  g+=`<path d="M${L} ${Tp} Q${CX} ${Tp-20} ${Rt} ${Tp} L${Rt+10} ${Bt-40} Q${Rt} ${Bt} ${CX} ${Bt+10} Q${L} ${Bt} ${L-10} ${Bt-40} Z" fill="var(--rose-bg)" stroke="var(--line)" stroke-width="2"/>`;
  g+=`<path d="M${L+8} 100 Q${CX} 70 ${Rt-8} 100" fill="none" stroke="var(--mute)" stroke-width="1.5" stroke-dasharray="4 3"/>`+T(Rt+14,100,'costal margin',{s:10,c:'var(--mute)'});
  g+=`<circle cx="${CX}" cy="${UY}" r="4" fill="var(--mute)"/>`+T(CX+8,UY+16,'umbilicus',{s:10,c:'var(--mute)'});
  g+=T(L-14,30,'patient\'s RIGHT',{a:'middle',s:10.5,w:800,c:'var(--bad)'})+T(Rt+14,30,'patient\'s LEFT',{a:'middle',s:10.5,w:800,c:'var(--sky)'});
  if(mode!==1){
   Q.forEach(([ab,n,cx,cy],i)=>{const x=cx?CX:L,y=cy?UY:Tp,w=cx?Rt-CX:CX-L,h=cy?Bt-UY:UY-Tp;const on=sel===i;
    if(on)g+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="var(--vio)" opacity=".25"/>`;
    hits+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent" class="hit" data-q="${i}" style="cursor:pointer"/>`;
    g+=T(x+w/2,y+(cy?28:h-14),ab,{a:'middle',s:14,w:800,c:on?'var(--vio)':'var(--ink)'});
    const here=Object.keys(placed).filter(o=>placed[o]===i);
    here.forEach((o,j)=>{const ok=ORG.find(z=>z[0]===o)[1]===ab;g+=T(x+w/2,y+(cy?50:h-60)+j*16,o,{a:'middle',s:11.5,w:700,c:ok?'var(--ok)':'var(--bad)',h:1});});});
   g+=`<line x1="${CX}" x2="${CX}" y1="${Tp-14}" y2="${Bt+8}" stroke="var(--vio)" stroke-width="2"/><line x1="${L-12}" x2="${Rt+12}" y1="${UY}" y2="${UY}" stroke="var(--vio)" stroke-width="2"/>`;
   g+=T(CX,Bt+24,'median line',{a:'middle',s:10.5,c:'var(--vio)'})+T(L-16,UY+4,'transumbilical',{a:'end',s:10.5,c:'var(--vio)'});
  }else{
   const xs=[L,200,280,Rt],ys=[Tp,115,185,Bt];
   for(let r=0;r<3;r++)for(let c2=0;c2<3;c2++){const i=r*3+c2,on=sel===i;
    if(on)g+=`<rect x="${xs[c2]}" y="${ys[r]}" width="${xs[c2+1]-xs[c2]}" height="${ys[r+1]-ys[r]}" fill="var(--vio)" opacity=".25"/>`;
    hits+=`<rect x="${xs[c2]}" y="${ys[r]}" width="${xs[c2+1]-xs[c2]}" height="${ys[r+1]-ys[r]}" fill="transparent" class="hit" data-q="${i}" style="cursor:pointer"/>`;
    g+=T((xs[c2]+xs[c2+1])/2,(ys[r]+ys[r+1])/2+4,i+1,{a:'middle',s:13,w:800,c:on?'var(--vio)':'var(--mute)'});}
   g+=`<line x1="200" x2="200" y1="${Tp-14}" y2="${Bt+8}" stroke="var(--vio)" stroke-width="2"/><line x1="280" x2="280" y1="${Tp-14}" y2="${Bt+8}" stroke="var(--vio)" stroke-width="2"/>`;
   g+=`<line x1="${L-12}" x2="${Rt+12}" y1="115" y2="115" stroke="var(--bad)" stroke-width="2"/><line x1="${L-12}" x2="${Rt+12}" y1="185" y2="185" stroke="var(--ok)" stroke-width="2"/>`;
   g+=T(L-16,119,'subcostal',{a:'end',s:10.5,w:700,c:'var(--bad)'})+T(L-16,189,'transtubercular',{a:'end',s:10.5,w:700,c:'var(--ok)'})+T(240,Bt+24,'midclavicular planes',{a:'middle',s:10.5,w:700,c:'var(--vio)'});
  }
  sv.innerHTML=g+hits;
  sv.querySelectorAll('.hit').forEach(r=>r.onclick=()=>{const i=+r.dataset.q;sel=i;
   if(mode===2){if(!org){msg='Tap an organ button first.';}else{placed[org]=i;const ok=ORG.find(z=>z[0]===org)[1]===Q[i][0];msg=ok?`<b style="color:var(--ok)">Yes:</b> most of the ${org.toLowerCase()} lies in the ${Q[i][1].toLowerCase()}.`:`<b style="color:var(--bad)">Not quite:</b> most of the ${org.toLowerCase()} lies in the ${Q.find(q=>q[0]===ORG.find(z=>z[0]===org)[1])[1].toLowerCase()}.`;org=null;}}
   draw();});
  ob.style.display=mode===2?'':'none';
  ob.innerHTML=ORG.map(([o])=>`<button class="pill ${org===o?'on':''}" data-o="${o}">${o}${placed[o]!=null?' ✓':''}</button>`).join('')+`<button class="pill rs">Reset</button>`;
  ob.querySelectorAll('[data-o]').forEach(x=>x.onclick=()=>{org=x.dataset.o;msg=`Now tap the quadrant where most of the <b>${org.toLowerCase()}</b> lies.`;draw();});
  ob.querySelector('.rs').onclick=()=>{placed={};org=null;sel=null;msg='';draw();};
  if(mode===0)info.innerHTML=sel==null?'Tap a quadrant. Lines through the <b>umbilicus</b>: one vertical (median), one horizontal.':`<b>${Q[sel][0]}: ${Q[sel][1]}</b>. Named for the <b>patient's</b> side, so the right quadrants are on your left as you face the patient.`;
  else if(mode===1)info.innerHTML=sel==null?'Tap a region. Two vertical <b>midclavicular planes</b> and two horizontal planes, <b>subcostal</b> (upper) and <b>transtubercular</b> (lower), make a 3 × 3 grid.':`<b>${sel+1}. ${R[sel]} region</b>${sel%3===1?' (middle column: epigastric, umbilical, pubic)':''}.`;
  else{const n=Object.keys(placed).length,right=Object.keys(placed).filter(o=>Q[placed[o]][0]===ORG.find(z=>z[0]===o)[1]).length;
   info.innerHTML=(msg||'Tap an organ, then a quadrant.')+`<div class="rx">${right} of ${ORG.length} placed correctly${n===ORG.length&&right===ORG.length?': all done.':''}</div>`;}
 };
 mp.querySelectorAll('.pill').forEach(x=>x.onclick=()=>{mode=+x.dataset.i;sel=null;msg='';draw();});
 draw();
};

/* ---- Imaging appearances ---- */
V.w2img=el=>{
 const b=frame(el,{t:'What colour is it?'});
 const TIS=['Air','Fat','Fluid','Soft tissue','Bone','Metal'];
 // grey level 0 (black) .. 1 (white); null = not described in the notes
 const MOD=[
  {n:'X-ray',v:[0,.3,.45,.45,.85,1],r:'AP film read as if facing the patient in anatomical position; at least two views at right angles.',k:'Differential absorption: denser and thicker = whiter. Fat, fluid and soft tissue are all shades of grey, so neighbours of the same type blur (silhouetting).',f:'The notes\' chart draws soft tissue darker than fat; fat is the less dense of the two, so it is shown darker here.'},
  {n:'CT',v:[0,.42,.48,.5,.95,1],r:'Axial slices viewed from the supine patient\'s feet: anterior at the top, patient\'s right on your left.',k:'Same X-ray physics in slices, so no superimposition and better contrast; bone is shown best, soft tissues look similar.',f:''},
  {n:'MRI T1 fat-sat',v:[.05,.05,.05,.5,null,null],r:'Axial slices viewed like CT, from the feet.',k:'Short TE and TR. T1 shows fat best, so it is usually fat-suppressed; then soft tissue is grey and fluid, air and fat are dark.',f:''},
  {n:'MRI T2',v:[.05,.75,1,.5,null,null],r:'Axial slices viewed like CT, from the feet.',k:'Long TE and TR: fluid is bright, so oedema around damaged tissue stands out. With fat saturation, fat turns dark too.',f:''},
  {n:'Ultrasound',v:[null,null,0,.5,.95,null],r:'Top of the screen = nearest the probe; left of the screen = the probe\'s indicator side.',k:'Echoes: high-density tissue reflects strongly (white), fluid gives few or no echoes (black), medium echoes are grey.',f:''}];
 let m=0;
 b.innerHTML=pills(MOD.map(x=>x.n),0)+`<svg viewBox="0 0 480 150" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo'),mp=b.querySelector('.pills');
 const draw=()=>{
  setPills(mp,m);const M=MOD[m];let g='';
  g+=`<defs><linearGradient id="w2ig" x1="0" x2="1"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient></defs>`;
  g+=`<rect x="20" y="118" width="440" height="10" rx="5" fill="url(#w2ig)" stroke="var(--line)"/>`+T(20,144,'black',{s:10.5,c:'var(--mute)'})+T(460,144,'white',{a:'end',s:10.5,c:'var(--mute)'});
  TIS.forEach((t,i)=>{const x=20+i*75,v=M.v[i];
   if(v==null){g+=`<rect x="${x}" y="22" width="62" height="62" rx="10" fill="var(--panel)" stroke="var(--line)" stroke-dasharray="4 3"/>`+T(x+31,58,'not in notes',{a:'middle',s:9.5,c:'var(--mute)'});}
   else{const c=Math.round(v*255);g+=`<rect x="${x}" y="22" width="62" height="62" rx="10" fill="rgb(${c},${c},${c})" stroke="var(--line)" class="tr"/>`;
    g+=`<path d="M${20+v*440} 112 l-5 -8 h10 z" fill="var(--vio)"/>`;}
   g+=T(x+31,100,t,{a:'middle',s:11.5,w:700});});
  g+=T(20,14,M.n,{s:12.5,w:800,c:'var(--vio)'});
  sv.innerHTML=g;
  info.innerHTML=`<b>${M.n}</b><div style="margin-top:4px">${M.k}</div><div style="margin-top:4px"><b>Reading convention:</b> ${M.r}</div>${M.f?`<p class="small" style="margin:6px 0 0">${M.f}</p>`:''}`;
 };
 mp.querySelectorAll('.pill').forEach(x=>x.onclick=()=>{m=+x.dataset.i;draw();});
 draw();
};

VMAPX['w2-cc1']=Object.assign(VMAPX['w2-cc1']||{},{'How an action potential moves forward':['w2ap']});
VMAPX['w2-muscle']=Object.assign(VMAPX['w2-muscle']||{},{'Why skeletal muscle is striated: the sarcomere':['w2sarc']});
VMAPX['w2-cc2']=Object.assign(VMAPX['w2-cc2']||{},{'Excitation-contraction coupling, step by step':['w2ecc']});
VMAPX['w2-systems']=Object.assign(VMAPX['w2-systems']||{},{'Abdominal quadrants, regions and the peritoneum':['w2abdo']});
VMAPX['w2-imaging']=Object.assign(VMAPX['w2-imaging']||{},{'Comparing the four modalities':['w2img']});
