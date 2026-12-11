/* ================= WEEK 9 VISUALS: red cells and anemia ================= */
Object.assign(VTXT,{
w9mcv:['Is it anemia, and which MCV column?','Choose the sex, then drag the hemoglobin and MCV sliders. Tap a cause in the lit column to see the clue that points to it.','Anemia is a description, not a diagnosis. Hb <135 (men) or <115 (women) confirms it; the MCV then picks the differential: <79 micro, 79–97 normo, >97 macro (this lab\'s range).'],
w9iron:['Empty stores vs locked stores: reading iron studies','Pick a pattern. The top shows where the iron is; the rows show each test as low, normal or high. Then drag the ferritin slider to run the slide\'s algorithm.','Both conditions starve the marrow of iron. In iron deficiency the stores are empty (ferritin low, TIBC high); in chronic inflammation hepcidin locks iron inside the cells (ferritin normal to high, TIBC low to normal).'],
w9dat:['Hemolysis in two steps: DAT, then the film','Step 1: choose the DAT result. If it is negative, step 2: choose what the film shows.','A positive DAT means antibody or complement is on the red cell (IgG = warm AIHA, C3 only = cold agglutinin disease). A negative DAT sends you to the film, where the cell shape names the cause.'],
w9alpha:['α-thalassemia: count the genes','Tap how many of the 4 α genes are lost. Watch the α chains run out and the leftover chains pair up with each other.','Severity is simply how many α genes are lost: 1 silent carrier, 2 trait, 3 HbH disease, 4 hydrops fetalis. Leftover β chains form HbH (β₄); leftover fetal γ chains form Hb Barts (γ₄).'],
w9b12:['Where B12 absorption breaks, and how to tell it from folate','Pick a scenario. Follow B12 through the gut; a cross marks where the path breaks. The tiles below show MMA, homocysteine and the risk to nerves.','B12 needs acid, intrinsic factor and the terminal ileum. MMA and homocysteine are both high in B12 deficiency; only homocysteine is high in folate deficiency, and only B12 deficiency damages nerves.']
});
SIDE.add('w9alpha');SIDE.add('w9b12');

/* ---- MCV sorter ---- */
V.w9mcv=el=>{
 const b=frame(el,{t:'Is it anemia, and which MCV column?'});
 const BIN=[
  {n:'Microcytic',r:'MCV <79 fL',c:'var(--iod)',nx:'Too little hemoglobin is made: too little heme or too little globin (TAILS).',
   cs:[['Iron deficiency','High RDW, often high platelets, and a reason to bleed. First test: serum ferritin.'],
       ['Thalassemia','RBC count normal or high, RDW normal (cells uniformly small), platelets normal. Iron does nothing.'],
       ['Sideroblastic anemia','Ring sideroblasts in the marrow; Pappenheimer bodies on the film.'],
       ['Lead poisoning','Basophilic stippling. Ask about old paint, industrial work or non-prescribed remedies.'],
       ['Anemia of chronic disease','In brackets on the slide: normocytic or mildly microcytic (MCV rarely <75 fL), ferritin normal to high.']]},
  {n:'Normocytic',r:'MCV 79–97 fL',c:'var(--ok)',nx:'Next test: the reticulocyte count. High = loss or destruction; low or normal = production problem.',
   cs:[['Hemolytic anemias','High retics, high bilirubin and LDH, low haptoglobin. Jaundice and a big spleen hint at it.'],
       ['Blood loss','High retics: a healthy marrow replacing what was lost.'],
       ['Marrow production disorders','Retics low or normal despite anemia: aplasia, MDS, a replaced marrow.'],
       ['Anemia of chronic disease','Retics low or normal, ferritin normal to high, signs of the inflammatory disease.'],
       ['MDS','In brackets on the slide here, and also in the macrocytic column.']]},
  {n:'Macrocytic',r:'MCV >97 fL',c:'var(--vio)',nx:'First sort: megaloblastic (B12, folate, drugs, MDS) or not (liver, alcohol, retics, thyroid).',
   cs:[['B12 or folate deficiency','Megaloblastic: oval macrocytes and hypersegmented neutrophils. Check B12, RBC folate, MMA and homocysteine.'],
       ['Liver disease or alcohol','Non-megaloblastic. Liver: extra lipid in the membrane, target cells. Alcohol: direct marrow toxicity.'],
       ['Hypothyroidism','Non-megaloblastic. Cold intolerance, weight gain, constipation; can coexist with pernicious anemia.'],
       ['Reticulocytosis','Reticulocytes are larger than mature cells, so a burst of them raises the MCV.'],
       ['MDS','Older patient, slight macrocytic anemia; needs marrow morphology and cytogenetics.']]}];
 let sex=0,hb=98,mcv=72,sel=null;
 b.innerHTML=pills(['Man','Woman'],sex)+`<svg viewBox="0 0 480 150" class="vz"></svg>
 <div><label class="small" style="display:block;margin-top:4px">Hemoglobin: <b class="hbv"></b> g/L</label><input type="range" min="60" max="170" step="1" value="${hb}" class="rng2 rhb" aria-label="Hemoglobin"><label class="small" style="display:block">MCV: <b class="mcvv"></b> fL</label><input type="range" min="60" max="120" step="1" value="${mcv}" class="rng2 rmcv" aria-label="MCV"></div>
 <div class="mcols" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:8px"></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),cols=b.querySelector('.mcols'),info=b.querySelector('.vinfo');
 const binOf=m=>m<79?0:m<=97?1:2;
 const draw=()=>{
  const cut=sex?115:135,an=hb<cut,bi=binOf(mcv);
  b.querySelector('.hbv').textContent=hb;b.querySelector('.mcvv').textContent=mcv;
  const XH=v=>40+(v-60)/110*420,XM=v=>40+(v-60)/60*420;
  let g=T(40,20,'Hemoglobin (g/L)',{s:12,w:700})+T(460,20,an?'anemia':'not anemic',{a:'end',s:12,w:800,c:an?'var(--bad)':'var(--ok)'});
  g+=`<rect x="40" y="28" width="420" height="16" rx="8" fill="var(--panel)" stroke="var(--line)"/><rect x="40" y="28" width="${XH(cut)-40}" height="16" rx="8" fill="var(--bad-bg)"/>`;
  g+=`<rect x="40" y="31" width="${Math.max(4,XH(hb)-40)}" height="10" rx="5" fill="${an?'var(--bad)':'var(--ok)'}" class="tr"/>`;
  g+=`<line x1="${XH(cut)}" x2="${XH(cut)}" y1="24" y2="50" stroke="var(--ink)" stroke-width="2"/>`+T(XH(cut),62,`cut-off ${cut} (${sex?'women':'men'})`,{a:'middle',s:11,c:'var(--mute)'});
  g+=T(40,86,'MCV (fL)',{s:12,w:700});
  [[60,79],[79,97],[97,120]].forEach(([a,z],k)=>{g+=`<rect x="${XM(a)}" y="94" width="${XM(z)-XM(a)}" height="22" fill="${BIN[k].c}" opacity="${k===bi?.9:.22}" class="tr"/>`+T((XM(a)+XM(z))/2,109,BIN[k].n,{a:'middle',s:11.5,w:700,c:k===bi?'#fff':'var(--ink)'});});
  [79,97].forEach(v=>{g+=T(XM(v),132,v,{a:'middle',s:11,c:'var(--mute)'});});
  g+=`<path d="M${XM(mcv)} 92 l-6 -9 h12 z" fill="var(--saf)"/><line x1="${XM(mcv)}" x2="${XM(mcv)}" y1="92" y2="118" stroke="var(--saf)" stroke-width="2.5"/>`+T(XM(mcv),146,mcv+' fL',{a:'middle',s:12,w:800,c:'var(--saf)'});
  sv.innerHTML=g;
  cols.innerHTML=BIN.map((B,k)=>`<div style="display:flex;flex-direction:column;gap:5px;opacity:${k===bi?1:.45}"><b style="font:700 13px 'Inter Tight';color:${B.c}">${B.n}<span style="display:block;font-weight:600;color:var(--mute);font-size:11.5px">${B.r}</span></b>${B.cs.map((c,j)=>`<button class="pill ${sel&&sel[0]===k&&sel[1]===j?'on':''}" data-k="${k}" data-j="${j}" style="border-radius:10px;text-align:left;font-size:12.5px;padding:6px 9px;min-height:32px;line-height:1.25">${c[0]}</button>`).join('')}</div>`).join('');
  cols.querySelectorAll('button').forEach(x=>x.onclick=()=>{sel=[+x.dataset.k,+x.dataset.j];draw();});
  const B=BIN[bi];
  let h=an?`<b>Hb ${hb} g/L in a ${sex?'woman':'man'}: anemia</b> (below ${cut}). MCV ${mcv} fL puts it in the <b>${B.n.toLowerCase()}</b> column. ${B.nx}`:`<b>Hb ${hb} g/L in a ${sex?'woman':'man'}: not anemic</b> by the LHSC cut-off (${cut}). The MCV differential is for working up an anemia.`;
  if(sel)h+=`<div class="rx">${BIN[sel[0]].cs[sel[1]][0]} (${BIN[sel[0]].n.toLowerCase()}): ${BIN[sel[0]].cs[sel[1]][1]}</div>`;
  info.innerHTML=h;
 };
 b.querySelectorAll('.pills .pill').forEach(p=>p.onclick=()=>{sex=+p.dataset.i;setPills(b.querySelector('.pills'),sex);draw();});
 b.querySelector('.rhb').oninput=e=>{hb=+e.target.value;draw();};
 b.querySelector('.rmcv').oninput=e=>{mcv=+e.target.value;sel=null;draw();};
 draw();
};

/* ---- Iron studies: empty stores vs locked stores ---- */
V.w9iron=el=>{
 const b=frame(el,{t:'Empty stores vs locked stores: reading iron studies'});
 // L = low, N = normal, H = high; two letters = a range
 const ROWS=['Serum iron','TIBC (transferrin)','Saturation','Ferritin','sTfR','sTfR / log ferritin'];
 const M=[
  {n:'Normal',v:['N','N','N','N','N','N'],st:5,tf:6,fill:3,blk:0,x:'Stores hold iron, ferroportin lets it out, and transferrin carries it to the marrow.'},
  {n:'Iron deficiency',v:['L','H','L','L','H','H'],st:0,tf:9,fill:1,blk:0,x:'<b>Stores are empty.</b> Ferritin (the store) is low. The liver makes more transferrin to grab scarce iron, so TIBC is high but saturation is low. The marrow wants iron, so sTfR is high (ratio >2).'},
  {n:'Chronic inflammation',v:['L','LN','L','NH','N','L'],st:9,tf:4,fill:1,blk:1,x:'<b>Stores are full but locked.</b> IL-6 makes the liver overproduce hepcidin, which blocks ferroportin. Iron is trapped in gut cells and macrophages (ferritin normal to high), TIBC is low to normal, and the marrow is starved anyway (functional iron deficiency). Ratio <1.'},
  {n:'Both',v:['L','L','L','LN','NH','H'],st:2,tf:4,fill:1,blk:1,x:'<b>Chronic disease with true iron deficiency.</b> Hepcidin blocks release and the stores are also low. Ferritin falls only to low or normal (it is an acute phase reactant), so the sTfR ratio (>2) is what reveals the iron deficiency.'}];
 let m=1,fer=20,ratio=null;
 b.innerHTML=pills(M.map(x=>x.n),m)+`<svg viewBox="0 0 480 290" class="vz"><g class="mech"></g><g class="labs"></g></svg>
 <div><label class="small" style="display:block;margin-top:4px">Ferritin algorithm (anemia + inflammation + transferrin saturation &lt;16%): ferritin <b class="fv"></b> µg/L</label><input type="range" min="5" max="250" step="1" value="${fer}" class="rng2 rf" aria-label="Ferritin"><div class="vctl rat" style="justify-content:flex-start"></div></div><div class="vinfo"></div>`;
 const mech=b.querySelector('.mech'),labs=b.querySelector('.labs'),info=b.querySelector('.vinfo'),rat=b.querySelector('.rat');
 const drawLabs=()=>{const R=M[m];let g='';
  const x0=185,w=280,seg=w/3;
  g+=T(x0+seg/2,132,'low',{a:'middle',s:11,c:'var(--mute)'})+T(x0+seg*1.5,132,'normal',{a:'middle',s:11,c:'var(--mute)'})+T(x0+seg*2.5,132,'high',{a:'middle',s:11,c:'var(--mute)'});
  ROWS.forEach((r,k)=>{const y=142+k*24,v=R.v[k];
   g+=T(10,y+13,r,{s:12,w:600});
   g+=`<rect x="${x0}" y="${y}" width="${w}" height="18" rx="9" fill="var(--panel)" stroke="var(--line)"/><rect x="${x0+seg}" y="${y}" width="${seg}" height="18" fill="var(--ok-bg)"/>`;
   const a='LNH'.indexOf(v[0]),z='LNH'.indexOf(v[v.length-1]);
   const col=v==='N'?'var(--ok)':v.includes('H')&&!v.includes('L')?'var(--saf)':v.includes('L')&&!v.includes('H')?'var(--iod)':'var(--vio)';
   g+=`<rect x="${x0+a*seg+6}" y="${y+3}" width="${(z-a+1)*seg-12}" height="12" rx="6" fill="${col}" class="tr"/>`;
   const ar=v==='L'?'↓ low':v==='H'?'↑ high':v==='N'?'normal':v==='LN'?'↓ to normal':'normal to ↑';
   g+=T(x0+(a+z+1)*seg/2,y+13,ar,{a:'middle',s:11,w:800,c:'#fff'});});
  labs.innerHTML=g;};
 const cellG=(x,y,w,h,lab,st,blk,t,full)=>{let g=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="var(--panel)" stroke="var(--line)" stroke-width="2"/>`+T(x+w/2,y-6,lab,{a:'middle',s:11.5,w:700});
  for(let k=0;k<st;k++)g+=`<circle cx="${x+14+(k%5)*12}" cy="${y+16+Math.floor(k/5)*14}" r="4.5" fill="#b5651d"/>`;
  // ferroportin channel on the right wall
  g+=`<rect x="${x+w-6}" y="${y+h/2-9}" width="12" height="18" rx="3" fill="var(--sla)"/>`;
  if(blk)g+=`<circle cx="${x+w+9}" cy="${y+h/2}" r="7" fill="var(--bad)"/>`+T(x+w+9,y+h/2+4,'H',{a:'middle',s:10,w:800,c:'#fff'});
  return g;};
 const drawMech=t=>{const R=M[m];let g='';
  // vessel
  g+=`<rect x="20" y="88" width="440" height="20" rx="10" fill="#fbe3e3"/>`+T(24,121,'blood (transferrin)',{s:11,c:'var(--mute)'});
  g+=cellG(24,26,74,46,'gut cell',Math.min(R.st,5),R.blk)+cellG(140,26,74,46,'macrophage',R.st,R.blk);
  g+=`<path d="M${24+74+6} 49 q8 0 8 39" stroke="var(--line)" stroke-width="2" fill="none"/><path d="M${140+74+6} 49 q8 0 8 39" stroke="var(--line)" stroke-width="2" fill="none"/>`;
  if(R.blk)g+=T(240,28,'hepcidin (H)',{s:11,w:700,c:'var(--bad)'})+T(240,42,'blocks ferroportin',{s:11,w:700,c:'var(--bad)'})+T(240,58,'from liver, via IL-6',{s:10.5,c:'var(--mute)'});
  else g+=T(240,42,'ferroportin open',{s:11,w:700,c:'var(--ok)'});
  // marrow
  const starved=m>0;
  g+=`<rect x="388" y="20" width="76" height="52" rx="14" fill="${starved?'var(--bad-bg)':'var(--ok-bg)'}" stroke="${starved?'var(--bad)':'var(--ok)'}" stroke-width="2"/>`+T(426,42,'marrow',{a:'middle',s:12,w:700})+T(426,58,starved?'starved':'fed',{a:'middle',s:11,w:800,c:starved?'var(--bad)':'var(--ok)'});
  g+=`<path d="M426 88 V76" stroke="var(--line)" stroke-width="2"/>`;
  // transferrin carriers moving right
  for(let k=0;k<R.tf;k++){const x=30+((k*440/R.tf+t*34)%420),f=k<R.fill;g+=`<circle cx="${x}" cy="98" r="6" fill="${f?'#b5651d':'var(--panel)'}" stroke="#b5651d" stroke-width="2"/>`;}
  mech.innerHTML=g;};
 const algo=()=>{b.querySelector('.fv').textContent=fer;let s='',pick=null;
  if(fer<30){s='Ferritin &lt;30: <b>iron deficiency</b>.';pick=1;rat.innerHTML='';}
  else if(fer>100){s='Ferritin &gt;100: <b>anemia of chronic disease</b>.';pick=2;rat.innerHTML='';}
  else{s='Ferritin 30–100: not decided yet. <b>Check the soluble transferrin receptor</b> (sTfR / log ferritin).';
   rat.innerHTML=`<span class="small">Ratio:</span>`+pills(['>2','<1'],ratio===null?-1:ratio,'sm');
   rat.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{ratio=+p.dataset.i;draw(true);});
   if(ratio===0){s+=' Ratio &gt;2: <b>chronic disease with true iron deficiency</b>.';pick=3;}else if(ratio===1){s+=' Ratio &lt;1: <b>chronic disease alone</b>.';pick=2;}}
  return [s,pick];};
 const draw=(fromAlgo)=>{const [s,pick]=algo();if(fromAlgo&&pick!==null)m=pick;setPills(b.querySelector('.pills'),m);drawLabs();drawMech(0);
  info.innerHTML=`<b>${M[m].n}:</b> ${M[m].x}<div class="rx">${s}</div>`;};
 let lp=null;
 b.querySelectorAll('.pills .pill').forEach(p=>{if(p.closest('.rat'))return;p.onclick=()=>{m=+p.dataset.i;draw(false);};});
 b.querySelector('.rf').oninput=e=>{fer=+e.target.value;ratio=null;draw(true);};
 lp=loop(el,t=>drawMech(t));
 draw(true);
};

/* ---- Hemolysis: DAT then film ---- */
V.w9dat=el=>{
 const b=frame(el,{t:'Hemolysis in two steps: DAT, then the film'});
 const DAT=['Positive: IgG','Positive: C3 only','Negative'];
 const FILM=[
  {n:'Spherocytes',th:'AIHA, hereditary spherocytosis, burns, PNH, liver disease',nx:'DAT, HS/PNH screen, liver tests',k:'sph'},
  {n:'Elliptocytes',th:'Hereditary elliptocytosis',nx:'None listed',k:'ell'},
  {n:'Sickle cells',th:'Sickle cell disease (not trait)',nx:'Sickledex, Hb electrophoresis',k:'sic'},
  {n:'Schistocytes',th:'DIC, TTP, HUS, mechanical valve, drugs',nx:'INR/PTT/fibrinogen, renal function, echo',k:'sch'},
  {n:'Bite cells',th:'G6PD deficiency, PK deficiency, drugs',nx:'G6PD level',k:'bit'},
  {n:'Targets, stippling',th:'Thalassemia',nx:'Hb electrophoresis, gene sequencing, metals',k:'tar'}];
 let d=2,f=0;
 const rbc=(x,y,r=13)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#d64545"/><circle cx="${x}" cy="${y}" r="${r*.42}" fill="#f2a7a7"/>`;
 const shape=(k,x,y)=>{switch(k){
  case 'sph':return `<circle cx="${x}" cy="${y}" r="9.5" fill="#b52f2f"/>`;
  case 'ell':return `<ellipse cx="${x}" cy="${y}" rx="16" ry="8" fill="#d64545"/><ellipse cx="${x}" cy="${y}" rx="7" ry="3" fill="#f2a7a7"/>`;
  case 'sic':return `<path d="M${x-16} ${y+4} Q${x} ${y-18} ${x+16} ${y+4} Q${x} ${y-6} ${x-16} ${y+4}Z" fill="#b52f2f"/>`;
  case 'sch':return `<path d="M${x-12} ${y+8} L${x-2} ${y-11} L${x+12} ${y+6} Q${x} ${y-1} ${x-12} ${y+8}Z" fill="#c43c3c"/>`;
  case 'bit':return `<path d="M${x+9} ${y-9.5} A13 13 0 1 0 ${x+12.5} ${y+3} A6 6 0 0 1 ${x+9} ${y-9.5}Z" fill="#d64545"/><circle cx="${x-2}" cy="${y}" r="4.5" fill="#f2a7a7"/>`;
  case 'tar':return `<circle cx="${x}" cy="${y}" r="13" fill="#d64545"/><circle cx="${x}" cy="${y}" r="8" fill="#f2a7a7"/><circle cx="${x}" cy="${y}" r="3.6" fill="#d64545"/>`;}};
 b.innerHTML=`<div class="vctl"><span class="small">Step 1 · DAT</span>${pills(DAT,d,'sm')}</div><div class="vctl filmc"></div><svg viewBox="0 0 480 210" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo'),fc=b.querySelector('.filmc');
 const draw=()=>{
  setPills(b.querySelector('.vctl'),d);
  fc.innerHTML=d===2?`<span class="small">Step 2 · film</span>${pills(FILM.map(x=>x.n),f,'sm')}`:'';
  fc.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{f=+p.dataset.i;draw();});
  const pos=d<2;let g='';
  // step 1 panel: the DAT tube
  g+=`<rect x="6" y="6" width="200" height="198" rx="14" fill="var(--panel)" stroke="var(--line)"/>`+T(106,26,'Step 1: DAT',{a:'middle',s:13,w:800});
  g+=T(106,42,'cells + anti-IgG / C3',{a:'middle',s:11,c:'var(--mute)'});
  const P=pos?[[78,96],[104,90],[90,118],[118,116],[132,94]]:[[48,90],[150,84],[90,130],[160,150],[56,160]];
  P.forEach(([x,y])=>{g+=rbc(x,y);if(pos){for(let a=0;a<4;a++){const an=a*1.57+.6;const cx=x+15*Math.cos(an),cy=y+15*Math.sin(an);g+=d===0?`<path d="M${cx} ${cy} l3 -5 M${cx} ${cy} l-3 -5 M${cx} ${cy} v5" stroke="var(--vio)" stroke-width="2" stroke-linecap="round"/>`:`<circle cx="${cx}" cy="${cy}" r="3" fill="var(--iod)"/>`;}}});
  if(pos)[[[78,96],[104,90]],[[90,118],[118,116]],[[104,90],[132,94]],[[78,96],[90,118]]].forEach(([p,q])=>{g+=`<line x1="${(p[0]+q[0])/2-4}" y1="${(p[1]+q[1])/2}" x2="${(p[0]+q[0])/2+4}" y2="${(p[1]+q[1])/2}" stroke="var(--saf)" stroke-width="3"/>`;});
  g+=T(106,186,pos?'cells clump: positive':'no clumping: negative',{a:'middle',s:12.5,w:800,c:pos?'var(--bad)':'var(--ok)'});
  if(pos)g+=T(106,200,d===0?'coated with IgG':'coated with C3 only',{a:'middle',s:11,c:'var(--mute)'});
  // arrow
  g+=`<path d="M212 105 h18" stroke="var(--mute)" stroke-width="2.5"/><path d="M230 99 l8 6 l-8 6z" fill="var(--mute)"/>`;
  // step 2 panel: the film
  g+=`<rect x="244" y="6" width="230" height="198" rx="14" fill="${pos?'var(--soft)':'var(--panel)'}" stroke="var(--line)"/>`;
  g+=T(359,26,pos?'Film in this case':'Step 2: read the film',{a:'middle',s:13,w:800});
  const F=[[280,70],[330,62],[384,74],[436,64],[300,118],[356,112],[414,122],[276,164],[332,160],[390,166],[442,156]];
  const ab=pos?(d===0?'sph':'agg'):FILM[f].k;
  F.forEach(([x,y],k)=>{
   if(ab==='agg'){return;}
   g+=k%2===0?shape(ab,x,y):rbc(x,y,12);});
  if(ab==='agg'){[[300,90],[312,100],[296,108],[322,88],[318,112],[400,140],[414,130],[408,152],[424,146],[392,126],[360,70],[440,80]].forEach(([x,y])=>{g+=rbc(x,y,10);});g+=T(359,190,'agglutination (clumps)',{a:'middle',s:11.5,w:700,c:'var(--saf)'});}
  else g+=T(359,196,pos?'spherocytes':FILM[f].n.toLowerCase(),{a:'middle',s:11.5,w:700,c:'var(--saf)'});
  sv.innerHTML=g;
  if(d===0)info.innerHTML=`<b>DAT positive for IgG: warm AIHA</b> (70%). IgG binds at 37 °C; the spleen eats the coated cells (extravascular), leaving spherocytes. Causes: idiopathic (60%), CLL or lymphoma, SLE, drugs (penicillin, quinidine, α-methyldopa).<div class="rx">Treat: prednisone 1 mg/kg/day first, then splenectomy, then other immunosuppressants.</div>`;
  else if(d===1)info.innerHTML=`<b>DAT positive for C3 only: cold agglutinin disease</b> (30%). IgM binds at 4–30 °C, fixes complement, then falls off when warmed, leaving only C3. The film shows clumps (can cause pseudomacrocytosis). Causes: Mycoplasma, mononucleosis (acute); lymphoproliferative disease, hepatitis (chronic).<div class="rx">Treat the cause. Steroids, splenectomy and immunosuppression don't work.</div>`;
  else info.innerHTML=`<b>DAT negative, film shows ${FILM[f].n.toLowerCase()}:</b> think ${FILM[f].th}.<div class="rx">Next test: ${FILM[f].nx}</div>`;
 };
 b.querySelector('.vctl').querySelectorAll('.pill').forEach(p=>p.onclick=()=>{d=+p.dataset.i;draw();});
 draw();
};

/* ---- α-thalassemia gene counting ---- */
V.w9alpha=el=>{
 const b=frame(el,{t:'α-thalassemia: count the genes'});
 const R=[
  {n:'Normal',g:'αα/αα',bart:'None',x:'All 4 α genes work: α and β chains are made in balance and pair up as HbA (α₂β₂).'},
  {n:'Silent carrier',g:'−α/αα',bart:'None',x:'Microcytosis with or without anemia. No treatment.'},
  {n:'α-thal trait',g:'',bart:'2–10%',x:'Microcytosis, mild anemia, usually no treatment. A diagnosis of exclusion: rule out iron deficiency and avoid needless iron. HPLC is normal, so it needs α-globin gene studies.'},
  {n:'HbH disease',g:'−−/−α',bart:'20–40%',x:'Leftover β chains form HbH (β₄), 5–40% in adults: microcytosis, hemolytic anemia, splenomegaly; needs transfusion and chelation. HbH "golf ball" inclusions on brilliant cresyl blue stain.'},
  {n:'Hydrops fetalis',g:'−−/−−',bart:'100%',x:'No α chains at all. The fetus makes only γ₄ (Hb Barts), which can\'t deliver O₂: stillbirth, erythroblastosis.'}];
 let n=2,cis=1;
 b.innerHTML=`<div class="vctl"><span class="small">α genes lost</span>${pills(['0','1','2','3','4'],n)}</div><div class="vctl cisc"></div><svg viewBox="0 0 480 250" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo'),cc=b.querySelector('.cisc');
 const lost=()=>{ // [chrom A gene1, gene2, chrom B gene1, gene2] true = deleted
  if(n===2)return cis?[1,1,0,0]:[1,0,1,0];
  return [[0,0,0,0],[1,0,0,0],null,[1,1,1,0],[1,1,1,1]][n];};
 const draw=()=>{
  setPills(b.querySelector('.vctl'),n);
  cc.innerHTML=n===2?pills(['Cis (−−/αα)','Trans (−α/−α)'],cis?0:1,'sm'):'';
  cc.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{cis=p.dataset.i==='0';draw();});
  const L=lost();let g='';
  // chromosomes
  g+=T(10,18,'Chromosome 16 pair',{s:12,w:700});
  [0,1].forEach(c=>{const y=32+c*36;g+=`<rect x="10" y="${y}" width="200" height="22" rx="11" fill="var(--panel)" stroke="var(--line)" stroke-width="2"/>`;
   [0,1].forEach(j=>{const del=L[c*2+j],x=70+j*70;g+=`<rect x="${x}" y="${y+2}" width="52" height="18" rx="5" fill="${del?'var(--panel)':'var(--vio)'}" stroke="${del?'var(--bad)':'var(--vio)'}" stroke-dasharray="${del?'4 3':''}" class="tr"/>`+T(x+26,y+15,del?'deleted':'α',{a:'middle',s:11.5,w:800,c:del?'var(--bad)':'#fff'});});});
  // chain pool
  const a=(4-n)*2,beta=8;const hbA=Math.min(a,beta)/2,left=beta-hbA*2,tet=n>=3?Math.floor(left/4):0;
  g+=T(240,18,n===4?'Chains made (fetus)':'Chains made',{s:12,w:700});
  g+=T(240,40,`α chains: ${a}`,{s:11.5,c:'var(--vio)',w:700})+T(360,40,`${n===4?'γ':'β'} chains: ${beta}`,{s:11.5,c:'var(--saf)',w:700});
  for(let k=0;k<8;k++){g+=`<ellipse cx="${246+k*13}" cy="56" rx="5" ry="8" fill="${k<a?'var(--vio)':'none'}" stroke="var(--vio)" stroke-dasharray="${k<a?'':'2 2'}" opacity="${k<a?1:.5}"/>`;g+=`<ellipse cx="${366+k*13}" cy="56" rx="5" ry="8" fill="var(--saf)"/>`;}
  // molecules formed
  g+=T(10,116,'Hemoglobin formed',{s:12,w:700});
  const mol=(x,y,cs,lab)=>{let s=`<rect x="${x-26}" y="${y-22}" width="52" height="44" rx="12" fill="var(--panel)" stroke="var(--line)"/>`;cs.forEach((c,k)=>{s+=`<ellipse cx="${x-9+(k%2)*18}" cy="${y-9+Math.floor(k/2)*18}" rx="7" ry="7.5" fill="${c}"/>`;});return s+T(x,y+36,lab,{a:'middle',s:11,w:700});};
  let x=40;
  for(let k=0;k<hbA;k++){g+=mol(x,150,['var(--vio)','var(--saf)','var(--vio)','var(--saf)'],'HbA');x+=70;}
  for(let k=0;k<tet;k++){g+=mol(x,150,['var(--saf)','var(--saf)','var(--saf)','var(--saf)'],n===4?'Barts γ₄':'HbH β₄');x+=70;}
  const spare=left-tet*4;for(let k=0;k<spare;k++){g+=`<ellipse cx="${x+k*14}" cy="150" rx="5" ry="8" fill="var(--saf)" opacity=".6"/>`;}
  if(spare)g+=T(x-6,186,`excess ${n===4?'γ':'β'}, unpaired`,{s:11,c:'var(--mute)'});
  g+=T(10,218,'Schematic: 8 α and 8 β per cell for counting only.',{s:10.5,c:'var(--mute)'});
  g+=T(10,240,`${R[n].n} · Hb Barts (γ₄) at birth: ${R[n].bart}`,{s:12.5,w:800,c:n>=3?'var(--bad)':n?'var(--saf)':'var(--ok)'});
  sv.innerHTML=g;
  const gt=n===2?(cis?'−−/αα (cis)':'−α/−α (trans)'):R[n].g;
  info.innerHTML=`<b>${n} lost (${gt}): ${R[n].n}.</b> ${R[n].x}${n===2?`<div class="rx">${cis?'Cis: both genes gone from one chromosome (common in Southeast Asia). Only cis carriers can pass on a −− chromosome, so two cis carriers can have a child with hydrops fetalis.':'Trans: one gene gone from each chromosome. These carriers can\'t pass on a −− chromosome.'}</div>`:''}`;
 };
 b.querySelector('.vctl').querySelectorAll('.pill').forEach(p=>p.onclick=()=>{n=+p.dataset.i;draw();});
 draw();
};

/* ---- B12 absorption and the B12 vs folate distinction ---- */
V.w9b12=el=>{
 const b=frame(el,{t:'Where B12 absorption breaks, and how to tell it from folate'});
 const ST=[{x:30,y:40,n:'food'},{x:105,y:96,n:'stomach'},{x:190,y:120,n:'duodenum'},{x:275,y:104,n:'jejunum'},{x:365,y:120,n:'terminal ileum'},{x:440,y:44,n:'blood → liver store'}];
 const SC=[
  {n:'Normal B12',brk:-1,fol:0,x:'Acid frees B12 from food and it binds R protein. Pancreatic enzymes free it in the duodenum, where it binds intrinsic factor from the parietal cells. B12 + intrinsic factor is absorbed in the terminal ileum. The liver stores 2–5 mg: 3–5 years\' worth.'},
  {n:'Vegan diet',brk:0,fol:0,x:'B12 is made only by bacteria and eaten in meat, fish, eggs and dairy, so a vegan diet supplies none. The gut works fine.'},
  {n:'Pernicious anemia',brk:2,fol:0,x:'An antibody to intrinsic factor: B12 is freed in the duodenum but has nothing to bind, so the ileum can\'t take it up. Test for anti-intrinsic factor antibodies.'},
  {n:'Gastrectomy',brk:1,fol:0,x:'No stomach means no acid to free B12 and no parietal cells to make intrinsic factor. Anyone with gastric or ileal resection should get B12 automatically after surgery.'},
  {n:'Ileal resection or Crohn\'s',brk:4,fol:0,x:'B12 is bound to intrinsic factor correctly, but the terminal ileum where it is absorbed is gone or diseased.'},
  {n:'Folate deficiency',brk:-1,fol:1,x:'Folate is absorbed in the jejunum (polyglutamates → monoglutamates at the brush border). Stores last only 3–4 months. Causes: poor diet, jejunal resection, pregnancy, hemolysis, drugs such as methotrexate and trimethoprim.'}];
 let s=2;
 b.innerHTML=pills(SC.map(x=>x.n),s,'sm')+`<svg viewBox="0 0 480 250" class="vz"><g class="gut"></g><g class="dot"></g><g class="lab"></g></svg><div class="vinfo"></div>`;
 const gut=b.querySelector('.gut'),dot=b.querySelector('.dot'),lab=b.querySelector('.lab'),info=b.querySelector('.vinfo');
 const drawGut=()=>{const S=SC[s];let g='';
  g+=`<path d="M30 40 C60 50 70 70 78 84" stroke="#e7b9a0" stroke-width="10" fill="none" stroke-linecap="round"/>`;
  g+=`<ellipse cx="105" cy="96" rx="36" ry="24" fill="#f6d5c4" stroke="#e7b9a0" stroke-width="3" ${s===3?'stroke-dasharray="5 4" opacity=".45"':''}/>`;
  g+=`<path d="M140 104 C170 140 210 140 228 112 C245 92 262 124 280 104 C298 86 312 124 330 108 C345 96 352 124 380 120" stroke="#e7b9a0" stroke-width="12" fill="none" stroke-linecap="round"/>`;
  g+=`<path d="M380 120 C420 120 440 90 440 52" stroke="#d64545" stroke-width="5" fill="none" stroke-dasharray="6 5" class="flow"/>`;
  g+=`<rect x="414" y="16" width="56" height="24" rx="8" fill="#c9845f"/>`+T(442,32,'liver',{a:'middle',s:11,w:700,c:'#fff'});
  ST.forEach((p,k)=>{if(k===0||k===5)return;const on=S.fol?k===3:true;g+=T(p.x,p.y+(k===1?40:34),p.n,{a:'middle',s:11,w:700,c:on?'var(--ink)':'var(--mute)'});});
  g+=T(44,38,S.fol?'folate in food':'B12 in food',{s:11,w:700});
  if(!S.fol){g+=T(105,62,'acid + R protein',{a:'middle',s:10.5,c:'var(--mute)'});g+=T(112,101,'IF',{a:'middle',s:10,w:700,c:s===2||s===3?'var(--bad)':'var(--vio)'});
   g+=T(190,96,'pancreatic enzymes',{a:'middle',s:10.5,c:'var(--mute)'});}
  if(S.brk>=0){const p=ST[S.brk];g+=`<g transform="translate(${p.x},${S.brk===0?p.y+14:p.y-2})"><circle r="11" fill="var(--bad)"/><path d="M-5 -5 L5 5 M5 -5 L-5 5" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></g>`;}
  gut.innerHTML=g;};
 const drawLab=()=>{const S=SC[s];const def=s>0;
  const tiles=[['MMA',S.fol?'normal':def?'high':'normal'],['Homocysteine',def?'high':'normal'],['Nerve damage',S.fol?'no':def?'yes':'no']];
  let g='';tiles.forEach(([t,v],k)=>{const x=10+k*158,bad=v==='high'||v==='yes';g+=`<rect x="${x}" y="176" width="146" height="58" rx="12" fill="${bad?'var(--bad-bg)':'var(--ok-bg)'}" stroke="${bad?'var(--bad)':'var(--ok)'}" stroke-width="1.5"/>`+T(x+73,198,t,{a:'middle',s:12,w:700})+T(x+73,222,v,{a:'middle',s:15,w:800,c:bad?'var(--bad)':'var(--ok)'});});
  lab.innerHTML=g;};
 const path=k=>{ // position along the station list, k in [0,5]
  const i=Math.min(4,Math.floor(k)),f=k-i,a=ST[i],z=ST[i+1];return [a.x+(z.x-a.x)*f,a.y+(z.y-a.y)*f];};
 const drawDot=t=>{const S=SC[s];const end=S.fol?3:S.brk>=0?S.brk:5;const dur=Math.max(1,end)*1.1+1.2;const tt=t%dur;
  const k=RM?end:Math.max(0,Math.min(end,tt/1.1));const [x,y]=path(k);const stuck=k>=end&&(S.brk>=0||S.fol);
  const col=S.fol?'var(--ok)':'var(--vio)';
  const lb=S.fol?(stuck?'folate absorbed':'folate'):k<1||s===3?'B12':k<2?'B12 + R':s===2?'B12, no IF':'B12 + IF';
  dot.innerHTML=`<circle cx="${x}" cy="${y-14}" r="7" fill="${stuck&&S.brk>=0?'var(--bad)':col}" stroke="var(--panel)" stroke-width="2"/>`+T(x,y-26,lb,{a:'middle',s:10.5,w:800,c:stuck&&S.brk>=0?'var(--bad)':col,h:1});};
 const draw=()=>{setPills(b.querySelector('.pills'),s);drawGut();drawLab();drawDot(RM?20:0);
  const S=SC[s];info.innerHTML=`<b>${S.n}:</b> ${S.x}<div class="rx">${s===0?'1–5% of B12 also crosses the whole gut by passive diffusion, which is why high-dose oral B12 can work.':S.fol?'Only homocysteine is high. Folic acid would also fix the anemia of B12 deficiency but not the nerve damage, so separate them before treating.':'B12 deficiency: MMA and homocysteine both high. Megaloblastic anemia plus neuropathy and posterior column damage, which can be irreversible and can occur without anemia.'}</div>`;};
 b.querySelectorAll('.pills .pill').forEach(p=>p.onclick=()=>{s=+p.dataset.i;draw();});
 draw();
 loop(el,t=>drawDot(t));
};

VMAPX['w9-fatigue']=Object.assign(VMAPX['w9-fatigue']||{},{'Anemia and the MCV differential':['w9mcv']});
VMAPX['w9-micro']=Object.assign(VMAPX['w9-micro']||{},{'Anemia of chronic inflammation':['w9iron']});
VMAPX['w9-hemolytic']=Object.assign(VMAPX['w9-hemolytic']||{},{'The two-step approach: DAT, then film':['w9dat']});
VMAPX['w9-hgbopathy']=Object.assign(VMAPX['w9-hgbopathy']||{},{'α-thalassemia: counting genes':['w9alpha']});
VMAPX['w9-pharm']=Object.assign(VMAPX['w9-pharm']||{},{'B12 and folate: absorption and the key distinction':['w9b12']});
