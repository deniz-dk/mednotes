/* ================= WEEK 10 VISUALS: hemostasis, bleeding and clotting ================= */
Object.assign(VTXT,{
w10steps:['The four steps of hemostasis','The animation runs through the 4 steps; the current one is highlighted below. Tap a step to hold it, tap it again to let it play.','Vasoconstriction buys time, platelets make the plug (primary hemostasis), and thrombin turns fibrinogen into fibrin to hold it (secondary hemostasis). That is why bleeding sorts into "platelet plug problem" or "fibrin clot problem".'],
w10cascade:['Which factors does each test see?','Pick PT, aPTT or TT to light up the factors it tests. Then tap any factor to make it missing and see which tests go long.','PT = VII + common (X, V, II, fibrinogen). aPTT = XII, XI, IX, VIII + common. TT = fibrinogen only. Memory line: PTT 12 → 11 → 9 → 8; PT 7; both 10, 5, 2, 1.'],
w10pattern:['From INR and PTT to a differential','Tap a box in the grid to choose the pattern. For an isolated long PTT, choose what the mixing study shows.','The pattern points to the arm: isolated PTT = intrinsic, isolated INR = VII, both = common pathway or many factors, neither = a platelet, VWF, XIII, fibrinolysis or vessel problem. A PTT that corrects on 1:1 mixing = deficiency; one that doesn\'t = inhibitor.'],
w10warf:['Why warfarin is slow, and briefly prothrombotic','Drag the slider through the first week. Each line is a vitamin K–dependent protein falling by its half-life once warfarin starts.','VII (3–8 h) falls first, so the INR rises early, but anticoagulation needs II (60–72 h) to fall, which takes days. Protein C (8–14 h) falls early too, so overlap with UFH or LMWH for 5–7 days.'],
w10wells:['Suspected DVT: Wells, then D-dimer or ultrasound','Tick the Wells items the patient has. Then answer each test as positive or negative and follow the highlighted path.','DVT unlikely (≤1) → D-dimer first; a negative D-dimer rules it out. DVT likely (>1) → ultrasound first. A positive D-dimer means nothing on its own.']
});
SIDE.add('w10cascade');SIDE.add('w10warf');

/* ---- Four steps of hemostasis ---- */
V.w10steps=el=>{
 const b=frame(el,{t:'The four steps of hemostasis'});
 const ST=[
  {n:'Vasoconstriction',s:'endothelin',x:'The arteriole constricts: reflex and neurogenic, boosted by <b>endothelin</b>. It is <b>transient</b>: bleeding would restart if platelets and coagulation didn\'t take over.'},
  {n:'Primary hemostasis',s:'platelet plug',x:'The injury exposes subendothelial matrix, especially <b>collagen</b> (highly thrombogenic). Platelets <b>stick, change shape, release their granules and clump</b> into a platelet plug.'},
  {n:'Secondary hemostasis',s:'fibrin clot',x:'<b>Tissue factor</b> exposed at the injury starts the coagulation cascade, which makes <b>thrombin</b>. Thrombin recruits more platelets and turns <b>fibrinogen into fibrin</b>.'},
  {n:'Permanent plug',s:'stable, local',x:'Polymerised <b>fibrin plus aggregated platelets</b>. Counter-regulatory mechanisms keep the plug at the site of injury. Later the clot is removed (fibrinolysis) and the vessel repaired.'}];
 let hold=-1,last='';
 b.innerHTML=`<svg viewBox="0 0 480 240" class="vz"></svg><div class="steps2" style="grid-template-columns:repeat(4,minmax(0,1fr))">${ST.map((s,k)=>`<button data-k="${k}"><i>${k+1}</i>${s.n}<em>${s.s}</em></button>`).join('')}</div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo'),btns=[...b.querySelectorAll('.steps2 button')];
 btns.forEach(x=>x.onclick=()=>{hold=hold===+x.dataset.k?-1:+x.dataset.k;draw(cur);});
 const PL=[[214,146],[228,141],[242,146],[256,141],[268,146],[221,154],[235,155],[249,154],[262,155],[228,131],[246,131],[262,132],[216,162],[240,166],[258,163],[234,121],[252,122]];
 const plt=(x,y,act)=>act?`<g transform="translate(${x},${y})"><path d="M-7 0 L-3 -2 L0 -7 L3 -2 L7 0 L3 2 L0 7 L-3 2Z" fill="#c9b6e4" stroke="var(--sla)" stroke-width="1.2"/></g>`:`<ellipse cx="${x}" cy="${y}" rx="6" ry="3" fill="#c9b6e4" stroke="var(--sla)" stroke-width="1"/>`;
 let cur=0;
 const draw=t=>{t=Math.max(0,t||0);cur=t;
  const T0=18,tt=t%T0,stp=hold>-1?hold:Math.min(3,Math.floor(tt/4.5)),p=hold>-1||RM?1:Math.min(1,(tt%4.5)/3.2);
  const con=stp===0?p:stp<3?1:1-p; // constriction amount
  let g=`<rect x="0" y="0" width="480" height="240" fill="var(--panel)"/>`;
  g+=`<rect x="0" y="170" width="480" height="70" fill="#f6e9e0" opacity=".6"/>`+T(470,232,'tissue',{a:'end',s:11,c:'var(--mute)'});
  // lumen with constriction around the injury
  const top=y0=>`M0 ${y0} L150 ${y0} C190 ${y0} 200 ${y0+22*con} 240 ${y0+22*con} C280 ${y0+22*con} 290 ${y0} 330 ${y0} L480 ${y0}`;
  g+=`<path d="${top(46)} L480 140 L0 140Z" fill="#fbe3e3"/>`;
  g+=`<path d="${top(46)}" stroke="#e7a6a6" stroke-width="8" fill="none"/>`;
  g+=`<path d="M0 144 H206 M274 144 H480" stroke="#e7a6a6" stroke-width="8"/>`;
  // subendothelium: collagen and tissue factor
  g+=`<rect x="0" y="148" width="480" height="22" fill="#f3dccb"/>`;
  for(let x=200;x<284;x+=12)g+=`<path d="M${x} 152 q3 6 0 12 q-3 6 0 12" stroke="#e0a14a" stroke-width="2" fill="none" opacity="${stp>=1?1:.7}"/>`;
  [204,226,252,276].forEach(x=>{g+=`<rect x="${x-4}" y="164" width="8" height="8" rx="2" fill="var(--vio)" opacity="${stp>=2?1:.45}"/>`;});
  g+=T(300,164,'collagen',{s:10.5,c:'#b8782a'})+T(300,178,'tissue factor',{s:10.5,c:'var(--vio)'});
  // red cells in the lumen
  const sp=stp===0?60:80;for(let k=0;k<12;k++){const x=((k*43+t*sp)%520)-20,cy=70+((k*17)%54);const narrow=x>170&&x<310?con*14:0;g+=`<ellipse cx="${x}" cy="${Math.max(60+narrow,cy)}" rx="8" ry="5" fill="#d64545" opacity=".85"/>`;}
  // bleeding through the gap
  const leak=stp===0?6:stp===1?Math.round(5*(1-p))+1:stp===2?Math.round(2*(1-p)):0;
  for(let k=0;k<leak;k++){const dy=((t*30+k*14)%60);g+=`<ellipse cx="${226+k*6}" cy="${150+dy}" rx="6" ry="4" fill="#d64545" opacity="${1-dy/70}"/>`;}
  // platelets at the injury
  const np=stp===0?0:stp===1?Math.floor(p*12):PL.length;
  for(let k=0;k<np;k++)g+=plt(PL[k][0],PL[k][1],stp>=2||(stp===1&&p>.5));
  if(stp<2)for(let k=0;k<3;k++){const x=((k*160+t*70)%520)-20;g+=plt(x,104+k*10,false);}
  // fibrin strands
  if(stp>=2){const nf=stp===2?Math.floor(p*12):12;for(let k=0;k<nf;k++){const a=PL[k%PL.length],z=PL[(k*5+3)%PL.length];g+=`<line x1="${a[0]-6}" y1="${a[1]}" x2="${z[0]+6}" y2="${z[1]}" stroke="#e0a14a" stroke-width="${stp===3?2.4:1.6}"/>`;}
   if(stp===2&&p<1)[[210,124],[270,126],[240,112]].forEach(([x,y],k)=>{if((t*2+k)%2<1)g+=`<circle cx="${x}" cy="${y}" r="4" fill="var(--saf)"/>`;});}
  // labels
  g+=`<g transform="translate(10,16)"><ellipse cx="6" cy="0" rx="6" ry="4" fill="#d64545"/>${T(16,4,'red cell',{s:11})}${plt(84,0,false)}${T(94,4,'platelet',{s:11})}<line x1="150" y1="0" x2="166" y2="0" stroke="#e0a14a" stroke-width="2.4"/>${T(172,4,'fibrin',{s:11})}<rect x="218" y="-4" width="8" height="8" rx="2" fill="var(--vio)"/>${T(232,4,'tissue factor',{s:11})}</g>`;
  if(stp===0)g+=T(240,40,'vessel narrows',{a:'middle',s:11,w:700,c:'var(--saf)',h:1});
  if(stp===3)g+=T(240,112,'plug stays at the injury',{a:'middle',s:11.5,w:800,c:'var(--saf)',h:1});
  g+=T(130,200,leak?'blood escaping':'bleeding stopped',{a:'middle',s:11.5,w:700,c:leak?'var(--bad)':'var(--ok)'});
  sv.innerHTML=g;
  const key=stp+'|'+hold;
  if(key!==last){last=key;btns.forEach((x,k)=>{x.classList.toggle('on',k===stp);});info.innerHTML=`<b>${stp+1}. ${ST[stp].n}</b>: ${ST[stp].x}`;}
 };
 loop(el,draw);
};

/* ---- Coagulation cascade: what each test sees ---- */
V.w10cascade=el=>{
 const b=frame(el,{t:'Which factors does each test see?'});
 const F={XII:[70,40,58],XI:[70,86,58],IX:[70,132,58],VIII:[134,132,50],TF:[338,132,44],VII:[404,132,58],X:[240,176,58],V:[304,176,50],II:[240,220,92],I:[240,264,104],XIII:[366,264,58]};
 const LAB={II:'II → thrombin',I:'I → fibrin',TF:'TF'};
 const TEST=[
  {n:'PT / INR',f:['VII','X','V','II','I'],x:'Plasma + thromboplastin (tissue factor) + calcium. Normal 9–15 s. Tests <b>VII + common</b>. The INR is a standardised PT, first used to monitor warfarin.'},
  {n:'aPTT',f:['XII','XI','IX','VIII','X','V','II','I'],x:'Plasma + contact activator + phospholipid, then calcium. Normal 25–35 s. Tests <b>XII, XI, IX, VIII + common</b>.'},
  {n:'TT',f:['I'],x:'Thrombin added to diluted plasma. Tests only the last step: <b>fibrinogen → fibrin</b>.'}];
 let m=0,miss=null;
 b.innerHTML=pills(TEST.map(x=>x.n),m)+`<svg viewBox="0 0 480 298" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const draw=()=>{setPills(b.querySelector('.pills'),m);const on=TEST[m].f;let g='';
  g+=`<defs><marker id="w10ar" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" fill="var(--mute)"/></marker></defs>`;
  const ar=(x1,y1,x2,y2)=>`<path d="M${x1} ${y1} L${x2} ${y2}" stroke="var(--mute)" stroke-width="2" marker-end="url(#w10ar)"/>`;
  g+=ar(70,55,70,71)+ar(70,101,70,117)+ar(76,147,210,169)+ar(404,147,270,168)+ar(240,191,240,205)+ar(240,235,240,249)+ar(336,264,293,264);
  g+=`<path d="M360 132 H375" stroke="var(--mute)" stroke-width="2"/>`;
  g+=T(10,16,'Intrinsic arm',{s:12,w:800,c:'var(--vio)'})+T(470,88,'Extrinsic arm',{s:12,w:800,c:'var(--saf)',a:'end'})+T(300,224,'common pathway',{s:11,c:'var(--mute)'});
  g+=T(150,112,'cofactor',{a:'middle',s:10,c:'var(--mute)'})+T(304,200,'cofactor',{a:'middle',s:10,c:'var(--mute)'})+T(366,290,'cross-links fibrin',{a:'middle',s:10,c:'var(--mute)'});
  Object.entries(F).forEach(([k,[x,y,w]])=>{const lit=on.includes(k)||(k==='TF'&&m===0),ms=miss===k,cof=k==='VIII'||k==='V'||k==='TF';
   const fill=ms?'var(--bad-bg)':lit?(k==='TF'?'var(--soft)':'var(--vio)'):'var(--panel)';
   g+=`<g class="fx" data-k="${k}" style="cursor:${k==='TF'?'default':'pointer'}"><rect x="${x-w/2}" y="${y-14}" width="${w}" height="28" rx="${cof?14:8}" fill="${fill}" stroke="${ms?'var(--bad)':lit?'var(--vio)':'var(--line)'}" stroke-width="2" stroke-dasharray="${ms?'5 3':''}" class="tr"/>${T(x,y+5,LAB[k]||k,{a:'middle',s:12.5,w:800,c:ms?'var(--bad)':lit&&k!=='TF'?'#fff':'var(--ink)'})}${ms?`<path d="M${x-w/2+4} ${y-10} L${x+w/2-4} ${y+10}" stroke="var(--bad)" stroke-width="2"/>`:''}</g>`;});
  if(m===0)g+=T(338,108,'in the PT reagent',{a:'middle',s:10,c:'var(--mute)'});
  sv.innerHTML=g;
  sv.querySelectorAll('.fx').forEach(n=>{if(n.dataset.k==='TF')return;n.onclick=()=>{miss=miss===n.dataset.k?null:n.dataset.k;draw();};});
  let h=`<b>${TEST[m].n}:</b> ${TEST[m].x}`;
  if(miss){const r=TEST.map(T2=>[T2.n,T2.f.includes(miss)]);
   const pat=miss==='XIII'?'All three are normal: XIII acts after fibrin forms. FXIII deficiency is on the "normal INR and PTT but bleeding" list.':
    miss==='VII'?'Isolated long INR: the pattern of VII deficiency or inhibitor.':['XII','XI','IX','VIII'].includes(miss)?'Isolated long PTT: the pattern of a VIII, IX, XI or XII deficiency or inhibitor.':'INR and PTT both long: a common pathway factor (X, V, II, I).'+(miss==='I'?' The TT is long too, because fibrinogen is the only thing it tests.':'');
   h+=`<div class="rx">Factor ${miss} missing → ${r.map(([n,p])=>`${n} ${p?'long':'normal'}`).join(' · ')}</div><div class="small" style="margin-top:4px">${pat}</div>`;}
  else h+=`<div class="small" style="margin-top:4px">Tap a factor to remove it.</div>`;
  info.innerHTML=h;};
 b.querySelectorAll('.pills .pill').forEach(p=>p.onclick=()=>{m=+p.dataset.i;draw();});
 draw();
};

/* ---- INR / PTT pattern grid and mixing study ---- */
V.w10pattern=el=>{
 const b=frame(el,{t:'From INR and PTT to a differential'});
 const C=[
  {n:'Both normal',inr:0,ptt:0,arm:3,d:'Platelet disorders (thrombocytopenia, inherited or acquired dysfunction, antiplatelet drugs, kidney disease), VWD with normal FVIII, FXIII deficiency, hyperfibrinolysis, abnormal vessels, very mild factor deficiency.'},
  {n:'Isolated ↑ PTT',inr:0,ptt:1,arm:0,d:'Heparin, lupus anticoagulant, severe VWD (low VIII), single deficiency or inhibitor of VIII, IX, XI, XII.'},
  {n:'Isolated ↑ INR',inr:1,ptt:0,arm:1,d:'Liver disease, warfarin, vitamin K deficiency, single deficiency or inhibitor of VII.'},
  {n:'↑ INR and ↑ PTT',inr:1,ptt:1,arm:2,d:'Multiple factor deficiencies (DIC, severe liver disease, severe vitamin K deficiency or warfarin), high-dose heparin, DOACs, single deficiency or inhibitor of X, V, II, I.'}];
 const ARM=[['Intrinsic',['XII · XI · IX · VIII']],['Extrinsic',['VII']],['Common',['X · V · II · I']],['Outside both tests',['platelets · VWF · XIII','fibrinolysis · vessels']]];
 let c=1,mix=-1;
 b.innerHTML=`<svg viewBox="0 0 480 210" class="vz"></svg><div class="mixc"></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo'),mc=b.querySelector('.mixc');
 const tube=(x,y,lab,col,dots)=>`<rect x="${x-13}" y="${y}" width="26" height="54" rx="8" fill="var(--panel)" stroke="var(--line)" stroke-width="2"/><rect x="${x-10}" y="${y+18}" width="20" height="33" rx="6" fill="${col}"/>${dots||''}${T(x,y+70,lab,{a:'middle',s:11,w:700})}`;
 const draw=()=>{const isP=c===1;let g='';
  sv.setAttribute('viewBox',`0 0 480 ${isP?320:210}`);
  // grid
  g+=T(165,16,'PTT',{a:'middle',s:12,w:800})+T(118,32,'normal',{a:'middle',s:11,c:'var(--mute)'})+T(212,32,'↑ long',{a:'middle',s:11,c:'var(--mute)'});
  g+=T(10,60,'INR',{s:12,w:800})+T(66,96,'normal',{a:'end',s:11,c:'var(--mute)'})+T(66,176,'↑ high',{a:'end',s:11,c:'var(--mute)'});
  C.forEach((q,k)=>{const x=72+q.ptt*94,y=40+q.inr*80,on=k===c;g+=`<g class="cell" data-k="${k}" style="cursor:pointer"><rect x="${x}" y="${y}" width="90" height="76" rx="12" fill="${on?'var(--vio)':'var(--panel)'}" stroke="${on?'var(--vio)':'var(--line)'}" stroke-width="2" class="tr"/>${[['Both','normal'],['Isolated','↑ PTT'],['Isolated','↑ INR'],['↑ INR and','↑ PTT']][k].map((l,j)=>T(x+45,y+34+j*16,l,{a:'middle',s:12,w:800,c:on?'#fff':'var(--ink)'})).join('')}</g>`;});
  // arms
  g+=T(290,16,'Where the problem is',{s:12,w:800});
  ARM.forEach(([a,f],k)=>{const y=24+k*42,on=C[c].arm===k;g+=`<rect x="282" y="${y}" width="192" height="${f.length>1?52:37}" rx="10" fill="${on?'var(--saf-bg)':'var(--panel)'}" stroke="${on?'var(--saf)':'var(--line)'}" stroke-width="${on?2.5:1.5}" class="tr"/>${T(292,y+15,a,{s:12,w:800,c:on?'var(--saf)':'var(--ink)'})}${f.map((l,j)=>T(292,y+30+j*14,l,{s:10.5,c:'var(--mute)'})).join('')}`;});
  if(isP){
   g+=`<line x1="10" x2="470" y1="214" y2="214" stroke="var(--line)"/>`+T(10,232,'Mixing study: 1:1 with normal plasma',{s:12,w:800});
   const pd=mix===0?[[0,0]]:mix===1?[[-4,28],[4,36],[-2,44]]:[];
   const dots=pd.map(([dx,dy])=>`<circle cx="${60+dx}" cy="${244+dy}" r="3" fill="var(--bad)"/>`).join('');
   g+=tube(60,240,'patient','#f0d48a',mix===1?dots:'')+T(100,276,'+',{a:'middle',s:18,w:800})+tube(140,240,'normal','#f6e4b0','');
   g+=`<path d="M170 268 h36" stroke="var(--mute)" stroke-width="2" marker-end="url(#w10ar2)"/><defs><marker id="w10ar2" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" fill="var(--mute)"/></marker></defs>`+T(188,262,'1:1',{a:'middle',s:11,c:'var(--mute)'});
   g+=tube(236,240,'mixed','#f3dc9c',mix===1?pd.map(([dx,dy])=>`<circle cx="${236+dx}" cy="${244+dy}" r="3" fill="var(--bad)"/>`).join(''):'')+`<path d="M266 268 h36" stroke="var(--mute)" stroke-width="2" marker-end="url(#w10ar2)"/>`;
   const res=mix===0?['PTT corrects','deficiency','var(--ok)']:mix===1?['PTT stays long','inhibitor','var(--bad)']:['pick a result','below','var(--mute)'];
   g+=`<circle cx="334" cy="266" r="20" fill="var(--panel)" stroke="${res[2]}" stroke-width="3"/><path d="M334 266 V252 M334 266 L344 272" stroke="${res[2]}" stroke-width="2.5" stroke-linecap="round"/>`;
   g+=T(360,262,res[0],{s:12.5,w:800,c:res[2]})+T(360,278,res[1],{s:11.5,c:'var(--mute)'});
   if(mix===1)g+=T(364,298,'red dots = inhibitor',{s:10.5,c:'var(--bad)'});}
  sv.innerHTML=g;
  sv.querySelectorAll('.cell').forEach(n=>n.onclick=()=>{c=+n.dataset.k;mix=-1;draw();});
  mc.innerHTML=isP?`<div class="vctl" style="justify-content:flex-start;margin:4px 0 8px"><span class="small">Mixing study:</span>${pills(['PTT corrects','PTT does not correct'],mix,'sm')}</div>`:'';
  mc.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{mix=+p.dataset.i;draw();});
  let h=`<b>${C[c].n}:</b> ${C[c].d}`;
  if(isP)h+=`<div class="rx">${mix===0?'Corrects: the normal plasma supplied the missing factor → factor deficiency.':mix===1?'Doesn\'t correct: something in the patient\'s plasma blocks clotting → inhibitor (lupus anticoagulant or a factor inhibitor).':'Next: a 1:1 mixing study separates a deficiency from an inhibitor.'}</div>`;
  if(c===0)h+=`<div class="rx">Bleeding with normal tests? Look past the cascade: platelet count and function, VWD panel, FXIII assay.</div>`;
  info.innerHTML=h;};
 draw();
};

/* ---- Warfarin: factors fall by half-life ---- */
V.w10warf=el=>{
 const b=frame(el,{t:'Why warfarin is slow, and briefly prothrombotic'});
 const F=[
  {n:'VII',h:5.5,r:'3–8 h',c:'var(--saf)',ac:0},
  {n:'Protein C',h:11,r:'8–14 h',c:'var(--ok)',ac:1},
  {n:'IX',h:24,r:'24 h',c:'var(--iod)',ac:0},
  {n:'Protein S',h:36,r:'30–42 h',c:'var(--sla)',ac:1},
  {n:'X',h:45,r:'40–50 h',c:'var(--vio)',ac:0},
  {n:'II',h:66,r:'60–72 h',c:'var(--bad)',ac:0}];
 let hr=24;
 b.innerHTML=`<svg viewBox="0 0 480 258" class="vz"></svg><div><label class="small" style="display:block">Time since the first dose: <b class="hv"></b></label><input type="range" min="0" max="168" step="2" value="${hr}" class="rng2" aria-label="Hours since starting warfarin"></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const lev=(f,t)=>100*Math.pow(.5,t/f.h);
 const X=t=>50+t/168*410,Y=v=>212-v/100*170;
 const draw=()=>{let g='';
  g+=`<rect x="${X(0)}" y="40" width="${X(120)-X(0)}" height="172" fill="var(--vio-bg)" opacity=".55"/><rect x="${X(120)}" y="40" width="${X(168)-X(120)}" height="172" fill="var(--vio-bg)" opacity=".25"/>`;
  g+=T(X(84),56,'overlap with UFH or LMWH for 5–7 days',{a:'middle',s:11,w:700,c:'var(--vio)'});
  for(let v=0;v<=100;v+=25)g+=`<line x1="50" x2="460" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/>`+T(44,Y(v)+4,v+'%',{a:'end',s:10.5,c:'var(--mute)'});
  for(let d=0;d<=7;d++)g+=T(X(d*24),232,'day '+d,{a:'middle',s:10.5,c:'var(--mute)'});
  F.forEach((f,k)=>{let d='';for(let t=0;t<=168;t+=2)d+=(t?'L':'M')+X(t).toFixed(1)+' '+Y(lev(f,t)).toFixed(1)+' ';
   g+=`<path d="${d}" fill="none" stroke="${f.c}" stroke-width="2.6" ${f.ac?'stroke-dasharray="6 4"':''}/>`;
   g+=`<circle cx="${X(hr)}" cy="${Y(lev(f,hr))}" r="4.5" fill="${f.c}" stroke="var(--panel)" stroke-width="1.5"/>`;
   const lx=10+k*78;g+=`<line x1="${lx}" x2="${lx+16}" y1="14" y2="14" stroke="${f.c}" stroke-width="3" ${f.ac?'stroke-dasharray="4 3"':''}/>`+T(lx+20,18,f.n,{s:11,w:700});});
  g+=`<line x1="${X(hr)}" x2="${X(hr)}" y1="34" y2="212" stroke="var(--ink)" stroke-width="1.5"/>`;
  g+=T(470,254,'solid = clotting factor · dashed = natural anticoagulant',{a:'end',s:10,c:'var(--mute)'});
  sv.innerHTML=g;
  const d=hr/24;b.querySelector('.hv').textContent=`${hr} h (day ${d.toFixed(1)})`;
  const L=F.map(f=>`<span style="color:${f.c};font-weight:700">${f.n} ${Math.round(lev(f,hr))}%</span>`).join(' · ');
  const v7=lev(F[0],hr),v2=lev(F[5],hr),vc=lev(F[1],hr);
  let msg;
  if(hr===0)msg='Warfarin blocks VKORC1, so vitamin K can\'t be recycled and the liver stops making working II, VII, IX, X, C and S. What is already in the blood decays at its own pace.';
  else if(d<5)msg=`VII is down to ${Math.round(v7)}%, so the INR is already rising. But II is still at ${Math.round(v2)}%: real anticoagulation needs thrombin to fall. Protein C is at ${Math.round(vc)}%, so the patient is briefly prothrombotic. Keep the heparin overlap.`;
  else msg=`By day ${d.toFixed(0)}, II is down to ${Math.round(v2)}%. This is the end of the 5–7 day overlap window.`;
  info.innerHTML=`${L}<div style="margin-top:6px">${msg}</div><div class="small" style="margin-top:6px">Half-lives (slide): ${F.map(f=>`${f.n} ${f.r}`).join(', ')}. Simplified: assumes production stops at the first dose and each protein falls by the middle of its half-life range.</div>`;};
 b.querySelector('.rng2').oninput=e=>{hr=+e.target.value;draw();};
 draw();
};

/* ---- Wells score and the DVT pathway ---- */
V.w10wells=el=>{
 const b=frame(el,{t:'Suspected DVT: Wells, then D-dimer or ultrasound'});
 const W=[['Active cancer',1],['Paralysis, paresis or leg immobilised',1],['Bedridden >3 days or surgery <4 weeks',1],['Tender along the deep veins',1],['Entire leg swollen',1],['Calf >3 cm bigger than other side',1],['Pitting edema, symptomatic leg only',1],['Collateral superficial veins',1],['Previous DVT',1],['Alternative diagnosis at least as likely',-2]];
 let on=W.map(()=>false);on[0]=true;on[4]=true;let r1=null,r2=null;
 b.innerHTML=`<div class="qsg wq" style="grid-template-columns:repeat(2,minmax(0,1fr))"></div><svg viewBox="0 0 480 240" class="vz" style="margin-top:8px"></svg><div class="wt"></div><div class="vinfo"></div>`;
 const wq=b.querySelector('.wq'),sv=b.querySelector('svg'),wt=b.querySelector('.wt'),info=b.querySelector('.vinfo');
 const N={root:[240,20],u0:[120,76],un:[52,136],up:[188,136],upp:[146,200],upn:[230,200],l0:[360,76],lp:[292,136],ln:[428,136],lnn:[356,200],lnp:[436,200]};
 const LB={u0:['D-dimer'],un:['No DVT'],up:['Ultrasound'],upp:['Treat'],upn:['No DVT'],l0:['Ultrasound'],lp:['Treat'],ln:['D-dimer'],lnn:['No DVT'],lnp:['Repeat US','5–7 days','+ → treat']};
 const E=[['root','u0','≤1'],['u0','un','−'],['u0','up','+'],['up','upp','+'],['up','upn','−'],['root','l0','>1'],['l0','lp','+'],['l0','ln','−'],['ln','lnn','−'],['ln','lnp','+']];
 const draw=()=>{
  wq.innerHTML=W.map(([t,p],k)=>`<button class="qs ${on[k]?'on':''}" data-k="${k}" style="font-size:12.5px;padding:7px 9px"><i>${on[k]?'✓':''}</i>${t} <span style="margin-left:auto;color:var(--mute);font-weight:600">${p>0?'+':''}${p}</span></button>`).join('');
  wq.querySelectorAll('.qs').forEach(x=>x.onclick=()=>{on[+x.dataset.k]=!on[+x.dataset.k];r1=null;r2=null;draw();});
  const sc=W.reduce((s,[,p],k)=>s+(on[k]?p:0),0),lik=sc>1;
  // path through the tree
  const path=['root'];let next=null,end=null;
  if(!lik){path.push('u0');if(r1===null)next='D-dimer';else if(r1==='-'){path.push('un');end='No DVT: a negative D-dimer rules it out when DVT is unlikely.';}
   else{path.push('up');if(r2===null)next='Ultrasound';else if(r2==='+'){path.push('upp');end='Treat: the ultrasound shows a vein that won\'t compress.';}else{path.push('upn');end='No DVT: positive D-dimer but a negative ultrasound in a low-probability patient.';}}}
  else{path.push('l0');if(r1===null)next='Ultrasound';else if(r1==='+'){path.push('lp');end='Treat: a vein that won\'t compress is a clot.';}
   else{path.push('ln');if(r2===null)next='D-dimer';else if(r2==='-'){path.push('lnn');end='No DVT: negative ultrasound plus negative D-dimer.';}else{path.push('lnp');end='Repeat the ultrasound in 5–7 days and treat if it turns positive. Don\'t anticoagulate while waiting for the serial scan.';}}}
  let g='';
  E.forEach(([a,z,l])=>{const pa=N[a],pz=N[z],hot=path.includes(a)&&path.includes(z);g+=`<line x1="${pa[0]}" y1="${pa[1]+14}" x2="${pz[0]}" y2="${pz[1]-14}" stroke="${hot?'var(--saf)':'var(--line)'}" stroke-width="${hot?3:1.5}"/>`+T((pa[0]+pz[0])/2+(pz[0]<pa[0]?-8:8),(pa[1]+pz[1])/2+4,l,{a:pz[0]<pa[0]?'end':'start',s:11,w:700,c:hot?'var(--saf)':'var(--mute)'});});
  Object.entries(N).forEach(([k,[x,y]])=>{if(k==='root'){g+=`<rect x="${x-100}" y="${y-14}" width="200" height="28" rx="14" fill="${lik?'var(--bad)':'var(--ok)'}"/>`+T(x,y+5,`Wells ${sc}: DVT ${lik?'likely':'unlikely'}`,{a:'middle',s:12.5,w:800,c:'#fff'});return;}
   const hot=path.includes(k),lb=LB[k],leaf=['un','upp','upn','lp','lnn','lnp'].includes(k),tr=lb[0]==='Treat';
   const h=lb.length>1?44:28,w=lb.length>1?72:80;
   g+=`<rect x="${x-w/2}" y="${y-14}" width="${w}" height="${h}" rx="9" fill="${hot?(leaf?(tr?'var(--bad-bg)':k==='lnp'?'var(--saf-bg)':'var(--ok-bg)'):'var(--vio)'):'var(--panel)'}" stroke="${hot?(leaf?(tr?'var(--bad)':k==='lnp'?'var(--saf)':'var(--ok)'):'var(--vio)'):'var(--line)'}" stroke-width="1.5" opacity="${hot?1:.6}"/>`;
   lb.forEach((t,j)=>{g+=T(x,y+4+j*13-(lb.length>1?0:0),t,{a:'middle',s:lb.length>1?10.5:11.5,w:800,c:hot?(leaf?(tr?'var(--bad)':k==='lnp'?'var(--saf)':'var(--ok)'):'#fff'):'var(--mute)'});});});
  sv.innerHTML=g;
  wt.innerHTML=next?`<div class="vctl" style="justify-content:flex-start;margin:6px 0"><span class="small">${next} result:</span>${pills([`${next} negative`,`${next} positive`],-1,'sm')}</div>`:`<div class="vctl" style="justify-content:flex-start;margin:6px 0"><button class="pill wr">Start the tests again</button></div>`;
  wt.querySelectorAll('.pills .pill').forEach(p=>p.onclick=()=>{const v=p.dataset.i==='1'?'+':'-';if(r1===null)r1=v;else r2=v;draw();});
  const rb=wt.querySelector('.wr');if(rb)rb.onclick=()=>{r1=null;r2=null;draw();};
  info.innerHTML=end?`<b>${end}</b>`:`<b>Wells ${sc}: DVT ${lik?'likely (&gt;1)':'unlikely (≤1)'}.</b> ${lik?'Go straight to compression ultrasound (&gt;95% sensitive and specific for proximal DVT).':'Start with a D-dimer: a negative result helps exclude DVT; a positive one means nothing on its own.'} Choose the ${next.toLowerCase()==='d-dimer'?'D-dimer':'ultrasound'} result below the tree.`+(lik&&r1===null?'<div class="rx">If the ultrasound can\'t be done the same day, give one therapeutic LMWH dose while waiting.</div>':'');};
 draw();
};

VMAPX['w10-hemostasis']=Object.assign(VMAPX['w10-hemostasis']||{},{'The four steps of hemostasis':['w10steps']});
VMAPX['w10-coagadult']=Object.assign(VMAPX['w10-coagadult']||{},{'The coagulation tests: PT/INR, aPTT, TT, fibrinogen':['w10cascade'],'Interpreting the pattern (and the mixing study)':['w10pattern']});
VMAPX['w10-anticoag']=Object.assign(VMAPX['w10-anticoag']||{},{'Warfarin (vitamin K antagonist)':['w10warf']});
VMAPX['w10-thrombosis']=Object.assign(VMAPX['w10-thrombosis']||{},{'Diagnosing DVT':['w10wells']});
