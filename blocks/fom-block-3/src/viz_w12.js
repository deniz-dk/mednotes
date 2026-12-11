/* ================= WEEK 12 VISUALS: nodes, lymphoma, myeloma ================= */
Object.assign(VTXT,{
 w12nodes:['Where is the node? Follow the drainage','Tap a node group on the body (or a button). The shaded area is what it drains, and the box says what to look for.','A node points to the area it drains. Supraclavicular is malignancy until proven otherwise (Virchow\'s node, classically left); epitrochlear suggests secondary syphilis, local infection or lymphoma.'],
 w12medi:['Mediastinal mass: the compartment gives the differential','Tap a compartment on this side view of the chest (front on the left, spine on the right). Read what lives there and what grows there.','Anterior masses are the 5 Ts: thymoma, "terrible" lymphoma, teratoma, thyroid, thoracic aorta. Under 40 think lymphoma; over 40 thymoma is the most common anterior mass.'],
 w12annarbor:['Ann Arbor staging on the body','Pick a stage and the involved sites light up. Add B symptoms or bulk to build the full label.','The diaphragm is the dividing line: I one node region, II two or more on one side, III both sides, IV diffuse organ involvement such as liver or marrow. Add A or B for B symptoms, and X for a mass >10 cm.'],
 w12cd5:['Two markers sort the B-cell lymphomas','Set CD5 and CD10 with the buttons, or tap a box. Then tap a lymphoma to see the clue that confirms it.','CD5+ B cells = SLL/CLL (CD23+) or mantle cell (cyclin D1+). CD10/BCL6+ = germinal-centre lymphomas: follicular, DLBCL, Burkitt. Neither = marginal zone or lymphoplasmacytic.'],
 w12mgus:['MGUS, smoldering or myeloma?','Drag the marrow plasma cell percentage and tick any CRAB organ damage. The spectrum at the top shows where the patient sits.','Under 10% plasma cells and no CRAB = MGUS (about 1%/year). 10% or more and no CRAB = smoldering myeloma (10–20%/year). 10% or more plus CRAB = myeloma, which needs treatment.']
});
SIDE.add('w12nodes');SIDE.add('w12medi');SIDE.add('w12annarbor');SIDE.add('w12cd5');

/* shared front-view body, centred at x=180 in a 360-wide viewBox */
const W12_body=()=>{
 const limb=(x1,y1,x2,y2,w)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--line)" stroke-width="${w+2.5}" stroke-linecap="round"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--soft)" stroke-width="${w}" stroke-linecap="round"/>`;
 return limb(160,174,156,292,24)+limb(200,174,204,292,24)+limb(138,80,120,146,17)+limb(120,146,110,214,15)+limb(222,80,240,146,17)+limb(240,146,250,214,15)
  +`<circle cx="108" cy="224" r="9" fill="var(--soft)" stroke="var(--line)"/><circle cx="252" cy="224" r="9" fill="var(--soft)" stroke="var(--line)"/>`
  +`<path d="M136,76 Q180,66 224,76 L218,178 L142,178 Z" fill="var(--soft)" stroke="var(--line)" stroke-width="1.3"/>`
  +`<rect x="170" y="54" width="20" height="16" fill="var(--soft)" stroke="var(--line)"/><circle cx="180" cy="36" r="22" fill="var(--soft)" stroke="var(--line)" stroke-width="1.3"/>`
  +T(20,296,'patient\'s right',{s:10,c:'var(--mute)'})+T(340,296,'patient\'s left',{a:'end',s:10,c:'var(--mute)'});
};

/* ---- Lymph node site map ---- */
V.w12nodes=el=>{
 const b=frame(el,{t:'Lymph node sites'});
 const S=[
  {n:'Cervical',p:[[166,58],[194,58]],r:`<circle cx="180" cy="36" r="22"/><rect x="170" y="54" width="20" height="16"/>`,d:'Scalp, mouth, pharynx, neck',k:'Infection (EBV, pharyngitis, tonsillitis, TB); lymphoma; head and neck squamous cell carcinoma.'},
  {n:'Supraclavicular',p:[[156,74],[204,74]],big:1,r:`<path d="M136,76 Q180,66 224,76 L218,178 L142,178 Z"/>`,d:'Chest and abdomen',k:'Malignancy until proven otherwise: intra-thoracic or intra-abdominal cancer. Virchow\'s node is classically the left one, where the thoracic duct drains.'},
  {n:'Mediastinal',p:[[180,100]],dash:1,r:`<ellipse cx="163" cy="106" rx="13" ry="24"/><ellipse cx="197" cy="106" rx="13" ry="24"/>`,d:'Lungs, mediastinum',k:'TB, sarcoidosis, primary or secondary malignancy.'},
  {n:'Axillary',p:[[142,92],[218,92]],r:`<line x1="138" y1="80" x2="120" y2="146" stroke-width="17" stroke-linecap="round"/><line x1="120" y1="146" x2="110" y2="214" stroke-width="15" stroke-linecap="round"/><line x1="222" y1="80" x2="240" y2="146" stroke-width="17" stroke-linecap="round"/><line x1="240" y1="146" x2="250" y2="214" stroke-width="15" stroke-linecap="round"/><circle cx="160" cy="108" r="11"/><circle cx="200" cy="108" r="11"/>`,d:'Breast, arm, chest wall',k:'Breast carcinoma, melanoma, arm infection (cat scratch).'},
  {n:'Epitrochlear',p:[[129,148],[231,148]],r:`<line x1="120" y1="150" x2="110" y2="214" stroke-width="15" stroke-linecap="round"/><circle cx="108" cy="224" r="9"/><line x1="240" y1="150" x2="250" y2="214" stroke-width="15" stroke-linecap="round"/><circle cx="252" cy="224" r="9"/>`,d:'Ulnar forearm and hand',k:'Secondary syphilis, local infection, lymphoma.'},
  {n:'Inguinal',p:[[164,182],[196,182]],r:`<line x1="160" y1="178" x2="156" y2="292" stroke-width="24" stroke-linecap="round"/><line x1="200" y1="178" x2="204" y2="292" stroke-width="24" stroke-linecap="round"/><path d="M160,176 L200,176 L180,198 Z"/>`,d:'Leg, external genitalia, anal canal',k:'Leg infection, STI; squamous cell cancer of the penis, vulva or anus.'}];
 let i=1;
 const draw=()=>{const s=S[i];
  let g=`<svg viewBox="0 0 360 300" class="vz">`+W12_body();
  g+=`<g fill="var(--saf)" stroke="var(--saf)" opacity=".28" style="pointer-events:none">${s.r}</g>`;
  S.forEach((n,k)=>{const on=k===i;n.p.forEach(([x,y],j)=>{const left=n.big&&j===1;
   g+=`<g class="nd" data-k="${k}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="13" fill="transparent"/><circle cx="${x}" cy="${y}" r="${on?(left?7.5:6.5):5}" fill="${n.dash?'var(--panel)':on?'var(--saf)':'var(--vio)'}" stroke="${n.dash?(on?'var(--saf)':'var(--vio)'):'var(--panel)'}" stroke-width="${n.dash?2:1.5}" ${n.dash?'stroke-dasharray="3 2"':''} class="tr"/></g>`;});});
  g+=T(i===2?250:s.p[s.p.length-1][0]+14,(i===2?100:s.p[s.p.length-1][1])+4,s.n,{s:12,w:800,c:'var(--saf)',h:1});
  g+='</svg>';
  b.innerHTML=g+pills(S.map(x=>x.n),i,'sm')+`<div class="vinfo"><b>${s.n} nodes</b> drain the ${s.d.toLowerCase()}.<div class="rx">Think: ${s.k}</div>${i===2?'<div class="small">Mediastinal nodes are inside the chest: seen on imaging, not felt.</div>':''}</div>`;
  b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{i=+p.dataset.i;draw();});
  b.querySelectorAll('.nd').forEach(n=>n.onclick=()=>{i=+n.dataset.k;draw();});
 };
 draw();
};
VMAPX['w12-lad']=Object.assign(VMAPX['w12-lad']||{},{'Location points to the cause':['w12nodes']});

/* ---- Mediastinal compartments and the 5 Ts ---- */
V.w12medi=el=>{
 const b=frame(el,{t:'Mediastinal compartments'});
 const R=[
  {n:'Anterior',d:'M76,30 L165,30 C140,80 135,130 140,150 C142,190 150,215 160,236 L76,236 Z',lx:118,
   c:'Sternum to pericardium: thymus, lymph nodes, internal thoracic arteries, fat, connective tissue.',
   x:'<b>The 5 Ts:</b><br><b>T</b>hymoma · "<b>T</b>errible" lymphoma · <b>T</b>eratoma / germ cell tumour · <b>T</b>hyroid (substernal goitre) · <b>T</b>horacic aorta',
   a:'Under 40: lymphoma (Hodgkin and non-Hodgkin) dominates, with germ cell tumours in young men. Over 40: thymoma is the most common anterior mass. Children: lymphoblastic lymphoma, Hodgkin, teratoma, thymic lesions.'},
  {n:'Middle',d:'M165,30 L300,30 C292,90 290,190 300,236 L160,236 C150,215 142,190 140,150 C135,130 140,80 165,30 Z',lx:222,
   c:'Heart and pericardium, ascending aorta, pulmonary trunk, SVC/IVC, pulmonary veins, phrenic and recurrent laryngeal nerves, lymph nodes.',
   x:'<b>Differential:</b> lymphadenopathy (lymphoma, sarcoid, metastatic lung cancer), benign cysts (bronchogenic, pericardial, enteric; 20%), esophageal tumours, vascular masses.'},
  {n:'Posterior',d:'M300,30 L380,30 L380,236 L300,236 C290,190 292,90 300,30 Z',lx:340,
   c:'Esophagus, descending aorta, vagus nerves, azygos system, thoracic duct, sympathetic trunk.',
   x:'<b>Differential:</b> neurogenic tumours, meningoceles, thoracic spine lesions.'}];
 let i=0;
 const vt=(x,y,s,c)=>`<text x="${x}" y="${y}" transform="rotate(-90 ${x} ${y})" text-anchor="middle" fill="${c||'var(--mute)'}" style="font-size:calc(10px + var(--fb,0px))">${s}</text>`;
 const draw=()=>{const r=R[i];
  let g=`<svg viewBox="0 0 480 262" class="vz">`;
  R.forEach((q,k)=>{const on=k===i;g+=`<path d="${q.d}" class="cp tr" data-k="${k}" style="cursor:pointer" fill="${on?'var(--vio)':'var(--soft)'}" fill-opacity="${on?.22:.7}" stroke="${on?'var(--vio)':'var(--line)'}" stroke-width="${on?2:1}"/>`;
   g+=T(q.lx,254,q.n,{a:'middle',s:12.5,w:on?800:600,c:on?'var(--vio)':'var(--mute)'});});
  g+=`<g style="pointer-events:none">`;
  g+=`<rect x="54" y="30" width="18" height="206" rx="7" fill="var(--panel)" stroke="var(--ink)" stroke-opacity=".45"/>`+vt(63,133,'sternum','var(--ink)');
  for(let y=30;y<232;y+=34)g+=`<rect x="388" y="${y}" width="40" height="30" rx="6" fill="var(--panel)" stroke="var(--ink)" stroke-opacity=".45"/>`;
  g+=vt(446,133,'spine','var(--ink)')+T(30,20,'front',{s:10.5,c:'var(--mute)'})+T(458,20,'back',{a:'end',s:10.5,c:'var(--mute)'});
  g+=`<ellipse cx="110" cy="76" rx="24" ry="15" fill="var(--panel)" stroke="var(--mute)"/>`+T(110,80,'thymus',{a:'middle',s:10});
  g+=`<rect x="196" y="36" width="20" height="96" rx="9" fill="var(--panel)" stroke="var(--mute)"/><rect x="222" y="44" width="18" height="86" rx="8" fill="var(--panel)" stroke="var(--mute)"/>`+T(246,58,'great',{s:10,c:'var(--mute)'})+T(246,72,'vessels',{s:10,c:'var(--mute)'});
  g+=`<ellipse cx="220" cy="172" rx="58" ry="48" fill="var(--panel)" stroke="var(--mute)"/>`+T(220,176,'heart',{a:'middle',s:11,w:700});
  g+=`<rect x="312" y="30" width="16" height="206" rx="7" fill="var(--panel)" stroke="var(--mute)"/><rect x="342" y="40" width="20" height="196" rx="9" fill="var(--panel)" stroke="var(--mute)"/>`+vt(320,150,'esophagus')+vt(352,160,'descending aorta');
  g+=`<path d="M40,236 Q240,226 470,236" fill="none" stroke="var(--ink)" stroke-opacity=".4" stroke-width="2"/>`+T(470,230,'diaphragm',{a:'end',s:9.5,c:'var(--mute)'});
  g+='</g></svg>';
  b.innerHTML=g+pills(R.map(x=>x.n),i)+`<div class="vinfo"><b>${r.n}</b>: ${r.c}<div style="margin-top:6px">${r.x}</div>${r.a?`<div class="small" style="margin-top:6px">${r.a}</div>`:''}</div>`;
  b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{i=+p.dataset.i;draw();});
  b.querySelectorAll('.cp').forEach(p=>p.onclick=()=>{i=+p.dataset.k;draw();});
 };
 draw();
};
VMAPX['w12-mediastinal']=Object.assign(VMAPX['w12-mediastinal']||{},{'Differential by compartment: the 5 Ts':['w12medi']});

/* ---- Ann Arbor staging ---- */
V.w12annarbor=el=>{
 const b=frame(el,{t:'Ann Arbor staging'});
 const P={cR:[166,58],cL:[194,58],axL:[218,92],med:[180,100],pa:[184,158],inR:[164,182],inL:[196,182]};
 const ST=[
  {n:'Stage I',s:['cL'],d:'One node region.'},
  {n:'Stage II',s:['cL','axL','med'],d:'Two or more node regions on the same side of the diaphragm.'},
  {n:'Stage III',s:['cL','med','pa','inR','inL'],d:'Node regions on both sides of the diaphragm.'},
  {n:'Stage IV',s:['cL','med','pa'],o:1,d:'Diffuse organ (extranodal) involvement, for example liver or bone marrow.'}];
 const RN=['I','II','III','IV'];
 let i=1,bs=0,bulk=false;
 b.innerHTML=`<svg viewBox="0 0 360 300" class="vz"></svg><div class="pills sm aast">${ST.map((x,k)=>`<button class="pill ${k===i?'on':''}" data-i="${k}">${x.n}</button>`).join('')}</div><div class="pills sm aab">${['A: no B symptoms','B: fever, night sweats, weight loss'].map((x,k)=>`<button class="pill ${k===bs?'on':''}" data-i="${k}">${x}</button>`).join('')}</div><div style="display:flex;margin:2px 0 8px"><button class="qs" style="flex:1"><i></i>Bulky: a mass over 10 cm</button></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),vi=b.querySelector('.vinfo'),qb=b.querySelector('.qs');
 const draw=()=>{const st=ST[i],on=new Set(st.s),bk=on.has('med')?'med':'cL';
  let g=W12_body();
  g+=`<line x1="40" y1="128" x2="320" y2="128" stroke="var(--ink)" stroke-opacity=".55" stroke-width="1.6" stroke-dasharray="6 4"/>`+T(322,124,'diaphragm',{a:'end',s:10,c:'var(--mute)'});
  g+=T(40,122,'above',{s:10,c:'var(--mute)'})+T(40,142,'below',{s:10,c:'var(--mute)'});
  g+=`<ellipse cx="157" cy="142" rx="18" ry="10" fill="${st.o?'var(--saf)':'var(--panel)'}" fill-opacity="${st.o?.75:1}" stroke="${st.o?'var(--saf)':'var(--line)'}" class="tr"/>`+T(134,146,'liver',{a:'end',s:10,h:1,w:st.o?800:400,c:st.o?'var(--saf)':'var(--mute)'});
  g+=`<line x1="158" y1="196" x2="157" y2="278" stroke="${st.o?'var(--saf)':'var(--line)'}" stroke-width="${st.o?5:3}" stroke-linecap="round" class="tr"/>`+T(140,250,'marrow',{a:'end',s:10,w:st.o?800:400,c:st.o?'var(--saf)':'var(--mute)'});
  Object.entries(P).forEach(([k,[x,y]])=>{const lit=on.has(k);
   if(bulk&&k===bk)g+=`<circle cx="${x}" cy="${y}" r="15" fill="none" stroke="var(--saf)" stroke-width="2.5" stroke-dasharray="4 3"/>`;
   g+=`<circle cx="${x}" cy="${y}" r="${lit?8:5}" fill="${lit?'var(--saf)':'var(--panel)'}" stroke="${lit?'var(--panel)':'var(--mute)'}" stroke-width="1.5" class="tr"/>`;});
  g+=T(300,40,RN[i]+(bs?'B':'A')+(bulk?'X':''),{a:'middle',s:28,w:800,c:'var(--saf)'})+T(300,58,'stage',{a:'middle',s:10.5,c:'var(--mute)'});
  sv.innerHTML=g;
  qb.classList.toggle('on',bulk);qb.querySelector('i').textContent=bulk?'✓':'';
  vi.innerHTML=`<b>${st.n}</b>: ${st.d}<div style="margin-top:6px"><b>${bs?'B':'A'}</b>: ${bs?'one or more B symptoms (fever, night sweats, weight loss).':'no B symptoms.'}${bulk?' <b>X</b>: bulky, a mass over 10 cm.':''}</div><div class="small" style="margin-top:6px">Stage with PET or CT (± bone marrow biopsy). PET lights up active lymphoma because it takes up FDG faster than normal tissue.</div>`;
 };
 b.querySelectorAll('.aast .pill').forEach(p=>p.onclick=()=>{i=+p.dataset.i;setPills(b.querySelector('.aast'),i);draw();});
 b.querySelectorAll('.aab .pill').forEach(p=>p.onclick=()=>{bs=+p.dataset.i;setPills(b.querySelector('.aab'),bs);draw();});
 qb.onclick=()=>{bulk=!bulk;draw();};
 draw();
};
VMAPX['w12-lymphoma']=Object.assign(VMAPX['w12-lymphoma']||{},{'Diagnosis and staging work-up':['w12annarbor']});

/* ---- CD5 / CD10 sorter ---- */
V.w12cd5=el=>{
 const b=frame(el,{t:'CD5 and CD10'});
 const L=[{n:'SLL / CLL',q:[0,1],x:'CD23+'},{n:'Mantle cell',q:[0,1],x:'Cyclin D1+'},{n:'Follicular',q:[1,0],x:'follicular pattern of small cells'},{n:'DLBCL',q:[1,0],x:'diffuse pattern of large cells'},{n:'Burkitt',q:[1,0],x:'BCL2−, Ki-67 ~100%, MYC rearranged'},{n:'Marginal zone',q:[1,1],x:'monocytoid appearance'},{n:'Lymphoplasmacytic',q:[1,1],x:'lab clues (high IgM)'}];
 const QI={'0,0':'<b>CD5+ and CD10+</b>: none of the B-cell lymphomas in the lecture table sits here.',
  '0,1':'<b>CD5+ B cells.</b> CD5 normally marks T cells, so a CD5+ B-cell lymphoma is SLL/CLL or mantle cell. CD23 (SLL/CLL) or cyclin D1 (mantle cell) tells them apart.',
  '1,0':'<b>CD10/BCL6+</b> normally marks germinal-centre B cells: follicular, DLBCL and Burkitt. Pattern and cell size split them, and Burkitt is BCL2− with Ki-67 near 100%.',
  '1,1':'<b>Neither marker</b>: marginal zone (monocytoid look) or lymphoplasmacytic (high IgM).'};
 let c5=0,c10=1,sel=-1;
 const sg=v=>v?'−':'+';
 const QX=[66,274],QY=[30,146],QW=204,QH=110;
 b.innerHTML=`<svg viewBox="0 0 480 262" class="vz"></svg><div class="pills sm p5">${['CD5 +','CD5 −'].map((x,k)=>`<button class="pill ${k===c5?'on':''}" data-i="${k}">${x}</button>`).join('')}</div><div class="pills sm p10">${['CD10/BCL6 +','CD10/BCL6 −'].map((x,k)=>`<button class="pill ${k===c10?'on':''}" data-i="${k}">${x}</button>`).join('')}</div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),vi=b.querySelector('.vinfo');
 const draw=()=>{
  let g=T(QX[0]+QW/2,20,'CD10 / BCL6 +',{a:'middle',s:12,w:800,c:c10===0?'var(--vio)':'var(--mute)'})+T(QX[1]+QW/2,20,'CD10 / BCL6 −',{a:'middle',s:12,w:800,c:c10===1?'var(--vio)':'var(--mute)'});
  g+=T(32,QY[0]+QH/2+4,'CD5 +',{a:'middle',s:12,w:800,c:c5===0?'var(--vio)':'var(--mute)'})+T(32,QY[1]+QH/2+4,'CD5 −',{a:'middle',s:12,w:800,c:c5===1?'var(--vio)':'var(--mute)'});
  for(let r=0;r<2;r++)for(let c=0;c<2;c++){const on=r===c5&&c===c10;
   g+=`<rect x="${QX[c]}" y="${QY[r]}" width="${QW}" height="${QH}" rx="12" class="qd tr" data-q="${r},${c}" style="cursor:pointer" fill="${on?'var(--vio-bg)':'var(--panel)'}" stroke="${on?'var(--vio)':'var(--line)'}" stroke-width="${on?2.2:1.2}"/>`;
   const items=L.map((l,k)=>[l,k]).filter(([l])=>l.q[0]===r&&l.q[1]===c);
   if(!items.length)g+=T(QX[c]+QW/2,QY[r]+QH/2+4,'none in the table',{a:'middle',s:11.5,c:'var(--mute)'});
   const y0=QY[r]+QH/2-items.length*16+2;
   items.forEach(([l,k],j)=>{const s=k===sel,y=y0+j*32;
    g+=`<g class="ch" data-k="${k}" style="cursor:pointer"><rect x="${QX[c]+14}" y="${y}" width="${QW-28}" height="26" rx="8" fill="${s?'var(--vio)':on?'var(--panel)':'var(--soft)'}" stroke="${on?'var(--vio)':'var(--line)'}" class="tr"/>`+T(QX[c]+QW/2,y+17,l.n,{a:'middle',s:12,w:700,c:s?'#fff':'var(--ink)'})+'</g>';});
  }
  sv.innerHTML=g;
  setPills(b.querySelector('.p5'),c5);setPills(b.querySelector('.p10'),c10);
  if(sel>=0){const l=L[sel];vi.innerHTML=`<b>${l.n}</b>: CD5 ${sg(l.q[0])}, CD10/BCL6 ${sg(l.q[1])}.<div class="rx">Confirming clue: ${l.x}</div>`;}
  else vi.innerHTML=QI[c5+','+c10]+'<div class="small" style="margin-top:6px">Tap a lymphoma for its confirming clue.</div>';
  sv.querySelectorAll('.qd').forEach(q=>q.onclick=()=>{[c5,c10]=q.dataset.q.split(',').map(Number);sel=-1;draw();});
  sv.querySelectorAll('.ch').forEach(q=>q.onclick=e=>{e.stopPropagation();sel=+q.dataset.k;[c5,c10]=L[sel].q;draw();});
 };
 b.querySelectorAll('.p5 .pill').forEach(p=>p.onclick=()=>{c5=+p.dataset.i;sel=-1;draw();});
 b.querySelectorAll('.p10 .pill').forEach(p=>p.onclick=()=>{c10=+p.dataset.i;sel=-1;draw();});
 draw();
};
VMAPX['w12-lymphclass']=Object.assign(VMAPX['w12-lymphclass']||{},{'The CD5 / CD10 table for B-cell lymphomas':['w12cd5']});

/* ---- MGUS to myeloma spectrum ---- */
V.w12mgus=el=>{
 const b=frame(el,{t:'Plasma cell spectrum'});
 const CR=[['C','Calcium >2.52 mmol/L'],['R','Creatinine >175 µmol/L or CrCl <40 mL/min'],['A','Hb <100 g/L or >20 g/L below baseline'],['B','Lytic lesions or fractures on imaging']];
 const STG=[['MGUS'],['Smoldering'],['Myeloma'],['Plasma cell','leukemia']];
 const RISK=['~1%/year to myeloma','10–20%/year to myeloma','Organ damage present','Very aggressive, emergency'];
 const PLAN=['Monitor 1–2 times a year','Close follow-up every 3–6 months','Start therapy','High-dose combination chemo'];
 let pc=6,cr=[false,false,false,false],pcl=false;
 b.innerHTML=`<svg viewBox="0 0 480 220" class="vz"></svg><label style="display:block;font-size:13.5px;color:var(--mute)">Marrow plasma cells: <b class="lp"></b></label><input type="range" min="0" max="60" step="1" value="${pc}" class="rng2" aria-label="Marrow plasma cell percentage"><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:6px;margin:4px 0 8px">${CR.map((c,k)=>`<button class="qs" data-k="${k}"><i></i><span><b>${c[0]}</b>: ${c[1]}</span></button>`).join('')}<button class="qs" data-k="9"><i></i>Plasma cells circulating in the blood (20%)</button></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),vi=b.querySelector('.vinfo');
 const perm=[...Array(100).keys()].map(k=>(k*37)%100);
 const draw=()=>{
  const n=cr.filter(Boolean).length;
  const s=pcl?3:n&&pc>=10?2:n?-1:pc>=10?1:0;
  let g='';
  STG.forEach((l,k)=>{const x=8+k*118,on=k===s;
   g+=`<rect x="${x}" y="8" width="108" height="44" rx="10" fill="${on?'var(--vio)':'var(--panel)'}" stroke="${on?'var(--vio)':'var(--line)'}" stroke-width="1.5" class="tr"/>`;
   g+=l.length>1?T(x+54,26,l[0],{a:'middle',s:11.5,w:800,c:on?'#fff':'var(--ink)'})+T(x+54,41,l[1],{a:'middle',s:11.5,w:800,c:on?'#fff':'var(--ink)'}):T(x+54,35,l[0],{a:'middle',s:12.5,w:800,c:on?'#fff':'var(--ink)'});
   if(k<3)g+=T(x+113,35,'›',{a:'middle',s:16,w:800,c:'var(--mute)'});});
  g+=T(16,76,'Marrow: each dot = 1%',{s:10.5,c:'var(--mute)'});
  const on=new Set(perm.slice(0,pc));
  for(let k=0;k<100;k++){const x=22+(k%10)*15,y=90+Math.floor(k/10)*13;g+=`<circle cx="${x}" cy="${y}" r="5" fill="${on.has(k)?'var(--saf)':'var(--line)'}" class="tr"/>`;}
  CR.forEach((c,k)=>{const x=186+k*70,o=cr[k];g+=`<rect x="${x}" y="72" width="60" height="54" rx="10" fill="${o?'var(--bad)':'var(--soft)'}" stroke="${o?'var(--bad)':'var(--line)'}" class="tr"/>`+T(x+30,108,c[0],{a:'middle',s:26,w:800,c:o?'#fff':'var(--mute)'});});
  g+=T(186,150,s<0?'Criteria not met':RISK[s],{s:12.5,w:800,c:s>=2?'var(--bad)':'var(--ink)'});
  g+=T(186,172,s<0?'Myeloma needs ≥10% plasma cells':PLAN[s],{s:11.5,c:'var(--mute)'});
  g+=T(186,198,'Assumes an M-protein is present',{s:10,c:'var(--mute)'});
  sv.innerHTML=g;
  b.querySelector('.lp').textContent=pc+'%';
  b.querySelectorAll('.qs').forEach(q=>{const k=+q.dataset.k,o=k===9?pcl:cr[k];q.classList.toggle('on',o);q.querySelector('i').textContent=o?'✓':'';});
  const X=[
   `<b>MGUS.</b> Under 10% plasma cells and no CRAB. About 1% a year progress (0.5–2% on earlier slides). All myeloma passes through MGUS, but not all MGUS becomes myeloma.`,
   `<b>Smoldering myeloma.</b> 10% or more plasma cells but no CRAB. 10–20% a year progress (5–25% on earlier slides), so follow closely.`,
   `<b>Multiple myeloma.</b> Clonal plasma cells in the marrow (10% or more), an M-protein, and CRAB organ damage (${CR.filter((c,k)=>cr[k]).map(c=>c[0]).join(', ')}). This needs treatment.`,
   `<b>Plasma cell leukemia.</b> Plasma cells in the blood (20% on the slide). Very aggressive, genetically very abnormal and chemo-resistant: a medical emergency with a very poor prognosis.`];
  vi.innerHTML=s<0?'<b>Organ damage, but under 10% plasma cells.</b> The myeloma definition needs both: a marrow clone of 10% or more and CRAB.':X[s];
 };
 b.querySelector('.rng2').oninput=e=>{pc=+e.target.value;draw();};
 b.querySelectorAll('.qs').forEach(q=>q.onclick=()=>{const k=+q.dataset.k;if(k===9)pcl=!pcl;else cr[k]=!cr[k];draw();});
 draw();
};
VMAPX['w12-myeloma']=Object.assign(VMAPX['w12-myeloma']||{},{'The spectrum: MGUS to plasma cell leukemia':['w12mgus']});
