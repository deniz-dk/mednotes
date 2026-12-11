/* ================= WEEK 11 VISUALS: white cells, leukemia, MPNs ================= */
Object.assign(VTXT,{
 w11algo:['Sorting a high white count in two questions','Pick a case, or tap a box on the bottom row. The path from "High WBC" lights up and the box beside it says what to do next.','Myeloid or lymphoid, then immature or mature. Blasts mean acute leukemia and a same-day call to hematology; mature cells mean rule out a reactive cause first, then prove clonality.'],
 w11fn:['Is this febrile neutropenia?','Drag the ANC, pick a temperature, and say whether the count is about to fall. The verdict updates as you go.','Neutropenia is ANC <1.5, severe <0.5. Fever means one oral reading >38.3°C or ≥38.0°C sustained over 1 hour. Fever plus ANC <0.5 (or expected <0.5 within 48 h) is an oncologic emergency: IV antibiotics within the hour.'],
 w11jak2:['JAK2 V617F: a kinase with its brake cut','Switch between the three states. Moving dots are signals running from JAK2 to the nucleus; the bottom row shows which blood lines go up.','Normal JAK2 fires only when its cytokine binds. V617F breaks the JH2 brake, so JAK2 signals with no EPO: red cells rise, often with platelets and granulocytes, and serum EPO falls.'],
 w11epo:['EPO: the thermostat that splits primary from secondary','Pick a cause. Follow the loop and read the two gauges: serum EPO and red cells.','Secondary erythrocytosis drives the marrow with EPO, so EPO is normal or high. In PV the marrow runs on its own (JAK2 V617F) and feedback pushes EPO low. That is why the work-up is EPO first, then JAK2.'],
 w11allrisk:['Pediatric ALL: standard or high risk?','Drag age and white count to move the dot on the grid, then pick the leukemia genetics.','Standard risk needs both age 1 to under 10 and WBC <50. Genetics shift the risk, and response to treatment (MRD) is the strongest predictor of all.']
});
SIDE.add('w11algo');SIDE.add('w11jak2');SIDE.add('w11epo');

/* ---- Leukocytosis master algorithm ---- */
V.w11algo=el=>{
 const b=frame(el,{t:'Sorting a high white count'});
 const N={
  root:{x:240,y:22,w:112,h:28,l:['High WBC']},
  my:{x:120,y:76,w:104,h:28,l:['Myeloid']},
  ly:{x:360,y:76,w:104,h:28,l:['Lymphoid']},
  myI:{x:60,y:132,w:104,h:34,l:['Immature','(blasts)']},
  myM:{x:180,y:132,w:104,h:34,l:['Mature']},
  lyM:{x:300,y:132,w:104,h:34,l:['Mature']},
  lyI:{x:420,y:132,w:104,h:34,l:['Immature','(blasts)']},
  aml:{x:52,y:204,w:84,h:34,l:['AML']},
  cml:{x:146,y:204,w:84,h:34,l:['CML, CMML,','other MPN'],s:'primary'},
  rea:{x:240,y:204,w:84,h:34,l:['Reactive'],s:'secondary'},
  cll:{x:334,y:204,w:84,h:34,l:['CLL, other','LPD'],s:'primary'},
  all:{x:428,y:204,w:84,h:34,l:['ALL']}};
 const E=[['root','my'],['root','ly'],['my','myI'],['my','myM'],['ly','lyM'],['ly','lyI'],['myI','aml'],['myM','cml'],['myM','rea'],['lyM','rea'],['lyM','cll'],['lyI','all']];
 const C=[
  {n:'Blasts with Auer rods',p:['root','my','myI','aml'],x:'<b>AML.</b> Immature myeloid cells: an Auer rod means the blast is myeloid. More than 10% blasts is concerning for acute leukemia.',rx:'Call the on-call hematologist the day you get the result. They will ask about DIC, leukostasis and tumour lysis.'},
  {n:'6-year-old with blasts',p:['root','ly','lyI','all'],x:'<b>ALL.</b> Lymphoid blasts. Suspect ALL in children and young patients with blasts on the film.',rx:'Same-day call to hematology, with the same three questions: DIC, leukostasis, tumour lysis.'},
  {n:'Every myeloid stage, high basophils',p:['root','my','myM','cml'],x:'<b>CML or another MPN.</b> Mature myeloid cells driven by a marrow problem. In CML the film shows every stage of maturation, often with high basophils and eosinophils, and blasts usually <10% in chronic phase.',rx:'Prove clonality: karyotype for the Philadelphia chromosome, FISH for t(9;22), BCR-ABL.'},
  {n:'Neutrophilia with toxic granules',p:['root','my','myM','rea'],x:'<b>Reactive neutrophilia.</b> Mature cells with toxic granules, vacuoles or Döhle bodies, and no blasts or promyelocytes. Think infection, tissue necrosis, trauma, autoimmune disease, steroids, lithium, G-CSF, smoking.',rx:'Rule out secondary causes first. Only then look for a marrow problem.'},
  {n:'Young adult, sore throat, reactive lymphs',p:['root','ly','lyM','rea'],x:'<b>Reactive lymphocytosis.</b> Viral infection is the commonest benign cause, and EBV (mono) is most common in young people. Reactive lymphocytes have abundant cytoplasm that wraps around neighbouring red cells.',rx:'Monospot. Repeat the count in 4–6 weeks.'},
  {n:'70-year-old, mature lymphs for 6 weeks',p:['root','ly','lyM','cll'],x:'<b>CLL or another lymphoproliferative disorder.</b> The lymphocytosis persists past 4–6 weeks with no secondary cause. The cells look mature, so the film can\'t prove clonality.',rx:'Peripheral blood flow cytometry.'}];
 const leafCase={aml:0,all:1,cml:2,rea:3,cll:5};
 let i=0;
 const draw=()=>{
  const c=C[i],on=new Set(c.p);
  let g=`<svg viewBox="0 0 480 250" class="vz">`;
  E.forEach(([a,z])=>{const A=N[a],Z=N[z],hl=on.has(a)&&on.has(z);g+=`<line x1="${A.x}" y1="${A.y+A.h/2}" x2="${Z.x}" y2="${Z.y-Z.h/2}" stroke="${hl?'var(--saf)':'var(--line)'}" stroke-width="${hl?3:1.6}" class="tr"/>`;});
  Object.entries(N).forEach(([k,n])=>{const hl=on.has(k),leaf=k in leafCase,end=hl&&k===c.p[3];
   const fill=end?'var(--saf)':hl?'var(--saf-bg)':'var(--panel)',st=hl?'var(--saf)':'var(--line)',tc=end?'#fff':hl?'var(--saf)':'var(--ink)';
   g+=`<g ${leaf?`class="lf" data-k="${k}" style="cursor:pointer"`:''}><rect x="${n.x-n.w/2}" y="${n.y-n.h/2}" width="${n.w}" height="${n.h}" rx="9" fill="${fill}" stroke="${st}" stroke-width="${hl?2:1.2}" class="tr"/>`;
   g+=n.l.length>1?T(n.x,n.y-4,n.l[0],{a:'middle',s:11.5,w:700,c:tc})+T(n.x,n.y+12,n.l[1],{a:'middle',s:11.5,w:700,c:tc}):T(n.x,n.y+4,n.l[0],{a:'middle',s:12.5,w:800,c:tc});
   if(n.s)g+=T(n.x,n.y+n.h/2+13,n.s,{a:'middle',s:10.5,c:hl?'var(--saf)':'var(--mute)'});
   g+='</g>';});
  g+='</svg>';
  b.innerHTML=g+pills(C.map(x=>x.n),i,'sm')+`<div class="vinfo">${c.x}<div class="rx">${c.rx}</div></div>`;
  b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{i=+p.dataset.i;draw();});
  b.querySelectorAll('.lf').forEach(n=>n.onclick=()=>{i=leafCase[n.dataset.k];draw();});
 };
 draw();
};
VMAPX['w11-leukocytosis']=Object.assign(VMAPX['w11-leukocytosis']||{},{'The master algorithm: lineage and maturity':['w11algo']});

/* ---- ANC grading and febrile neutropenia ---- */
V.w11fn=el=>{
 const b=frame(el,{t:'Is this febrile neutropenia?'});
 const TP=[{n:'37.4°C',f:0,r:'below 38.0'},{n:'38.1°C once',f:0,r:'once, not >38.3'},{n:'38.0°C for 1 h',f:1,r:'≥38.0 for 1 h'},{n:'38.5°C once',f:1,r:'once, >38.3'}];
 let anc=0.3,t=3,exp=false;
 b.innerHTML=`<svg viewBox="0 0 480 160" class="vz"></svg><input type="range" min="0" max="3" step="0.05" value="${anc}" class="rng2" aria-label="Absolute neutrophil count">${pills(TP.map(x=>x.n),t,'sm')}<div style="display:flex;margin:4px 0 8px"><button class="qs" style="flex:1"><i></i>ANC expected to fall below 0.5 within 48 hours (e.g. after chemo)</button></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),vi=b.querySelector('.vinfo'),qb=b.querySelector('.qs');
 const X=a=>30+Math.min(a,3)/3*420;
 const B=[[0,0.5,'Severe','var(--bad)'],[0.5,1,'Moderate','var(--iod)'],[1,1.5,'Mild','var(--sky)'],[1.5,3,'Not neutropenic','var(--ok)']];
 const box=(x,w,on,l1,l2,big)=>`<rect x="${x}" y="104" width="${w}" height="46" rx="10" fill="${on?(big?'var(--bad)':'var(--bad-bg)'):'var(--panel)'}" stroke="${on?'var(--bad)':'var(--line)'}" stroke-width="1.5" class="tr"/>`+T(x+w/2,123,l1,{a:'middle',s:12,w:800,c:on?(big?'#fff':'var(--bad)'):'var(--ink)'})+T(x+w/2,140,l2,{a:'middle',s:10.5,c:on&&big?'#fff':'var(--mute)'});
 const draw=()=>{
  const fev=TP[t].f===1,low=anc<0.5,neu=low||exp,fn=fev&&neu;
  let g=T(30,16,'ANC (× 10⁹/L)',{s:11.5,w:700,c:'var(--mute)'})+T(450,16,'LHSC normal starts at 2.0',{a:'end',s:10.5,c:'var(--mute)'});
  B.forEach(([a,z,l,c])=>{const on=anc>=a&&(anc<z||(z===3&&anc>=3));g+=`<rect x="${X(a)}" y="26" width="${X(z)-X(a)}" height="30" fill="${c}" opacity="${on?.38:.14}" class="tr"/>`+T((X(a)+X(z))/2,45,l,{a:'middle',s:11,w:on?800:600,c:c});});
  [0,0.5,1,1.5,2,2.5,3].forEach(v=>g+=`<line x1="${X(v)}" y1="56" x2="${X(v)}" y2="62" stroke="var(--mute)"/>`+T(X(v),75,v===3?'3.0+':v.toFixed(1),{a:'middle',s:10.5,c:'var(--mute)'}));
  g+=`<line x1="${X(anc)}" y1="22" x2="${X(anc)}" y2="62" stroke="var(--ink)" stroke-width="2.5"/><polygon points="${X(anc)-6},84 ${X(anc)+6},84 ${X(anc)},77" fill="var(--ink)"/>`+T(Math.min(440,Math.max(40,X(anc))),97,anc.toFixed(2),{a:'middle',s:11.5,w:800});
  g+=box(10,122,fev,fev?'Fever: yes':'Fever: no',TP[t].r)+T(141,132,'+',{a:'middle',s:18,w:800,c:'var(--mute)'})+box(150,122,neu,low?'ANC <0.5':exp?'Expected <0.5':'ANC ≥0.5',low?'now '+anc.toFixed(2):exp?'within 48 h':'not met')+T(281,132,'=',{a:'middle',s:18,w:800,c:'var(--mute)'})+box(290,180,fn,fn?'Febrile neutropenia':'Not febrile',fn?'oncologic emergency':'neutropenia',true);
  sv.innerHTML=g;
  qb.classList.toggle('on',exp);qb.querySelector('i').textContent=exp?'✓':'';
  const grade=anc<0.5?'<b>Severe neutropenia</b> (ANC <0.5)':anc<1?'<b>Moderate neutropenia</b> (0.5–0.99)':anc<1.5?'<b>Mild neutropenia</b> (1.0–1.5)':'<b>No neutropenia</b> (ANC ≥1.5)';
  let x=grade+(exp&&anc>=0.5?', but expected to fall below 0.5 within 48 hours, which meets the criterion':'')+'. ';
  if(anc<0.5)x+='Expect Gram-negatives (<i>E. coli</i>, <i>Pseudomonas</i>, <i>Klebsiella</i>), Gram-positives (<i>S. aureus</i>, strep, enterococci), HSV, CMV or VZV reactivation, and fungi (<i>Candida</i>, <i>Aspergillus</i>, Mucor). ';
  if(fn)x+='<b>Febrile neutropenia.</b> The patient can\'t make pus, so fever may be the only sign of sepsis. Treat first, find the source second.<div class="rx">Stabilise · CBC, cultures, chest X-ray · look for a source (perianal inspection, no rectal exam) · IV carbapenem or pip-tazo, add vancomycin for skin or line infection · admit</div>';
  else if(neu&&!fev)x+='No fever by the definition yet. With an ANC under 0.5, a fever at any point becomes an emergency.';
  else if(fev)x+='Fever, but the ANC is not below 0.5 and not expected to fall there, so this is not febrile neutropenia by the definition.';
  else x+='Neither criterion is met.';
  vi.innerHTML=x;
 };
 b.querySelector('.rng2').oninput=e=>{anc=+e.target.value;draw();};
 b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{t=+p.dataset.i;setPills(b,t);draw();});
 qb.onclick=()=>{exp=!exp;draw();};
 draw();
};
VMAPX['w11-leukopenia']=Object.assign(VMAPX['w11-leukopenia']||{},{'Febrile neutropenia: an oncologic emergency':['w11fn']});

/* ---- JAK2 V617F switch ---- */
V.w11jak2=el=>{
 const b=frame(el,{t:'JAK2 V617F'});
 const M=['Normal JAK2, no EPO','Normal JAK2 + EPO','JAK2 V617F, no EPO'];
 const ACT=[[0,0,0],[1,0,0],[1,1,1]];
 const R=[{x:152,n:'EPO receptor',o:'Red cells'},{x:272,n:'TPO receptor',o:'Platelets'},{x:392,n:'G-CSF receptor',o:'Granulocytes'}];
 const INFO=[
  '<b>Resting.</b> JAK2 is a tyrosine kinase attached to the inside of cytokine receptors. Its JH2 pseudokinase domain works as a brake, so with no cytokine bound, nothing signals.',
  '<b>EPO binds, JAK2 fires.</b> EPO docks on its receptor, JAK2 switches on and signals (STAT, PI3K, RAS-MAPK), so red cell precursors survive and divide. Only EPO is added here, so only the EPO receptor fires.',
  '<b>V617F cuts the brake.</b> Valine becomes phenylalanine at position 617, inside the JH2 domain. JAK2 now signals with no cytokine at all. JAK2 also serves the TPO and G-CSF receptors, so PV often raises all three lines. The extra red cells switch EPO off: serum EPO is low.<div class="rx">JAK2 V617F: >90–95% of PV, 50–60% of ET and MF. Gene on chromosome 9p.</div>'];
 let m=2,lt=0;
 b.innerHTML=`<svg viewBox="0 0 480 250" class="vz"><g class="st"></g><g class="dots"></g></svg>${pills(M,m,'sm')}<div class="vinfo"></div>`;
 const st=b.querySelector('.st'),dots=b.querySelector('.dots'),vi=b.querySelector('.vinfo');
 const draw=()=>{
  const a=ACT[m],mut=m===2;
  let g=`<rect x="0" y="58" width="480" height="16" fill="var(--soft)" stroke="var(--line)"/>`+T(474,90,'cell membrane',{a:'end',s:10,c:'var(--mute)'});
  g+=`<rect x="34" y="182" width="420" height="28" rx="12" fill="var(--vio-bg)" stroke="var(--vio)" stroke-opacity=".35"/>`+T(244,200,'Nucleus: STAT, PI3K, RAS-MAPK → survive and divide',{a:'middle',s:11.5,w:700,c:'var(--vio)'});
  g+=T(106,111,'JH1 kinase',{a:'end',s:10.5,c:'var(--mute)'})+T(106,135,mut?'JH2 broken':'JH2 brake',{a:'end',s:10.5,w:mut?800:400,c:mut?'var(--bad)':'var(--mute)'});
  R.forEach((r,k)=>{const on=a[k];
   g+=T(r.x,16,r.n,{a:'middle',s:11.5,w:700,c:on?'var(--vio)':'var(--ink)'});
   g+=`<path d="M${r.x-16},34 Q${r.x},52 ${r.x+16},34" fill="none" stroke="var(--sla)" stroke-width="5" stroke-linecap="round"/>`;
   g+=`<rect x="${r.x-11}" y="40" width="7" height="58" rx="3" fill="var(--sla)"/><rect x="${r.x+4}" y="40" width="7" height="58" rx="3" fill="var(--sla)"/>`;
   if(k===0){if(m===1)g+=`<circle cx="${r.x}" cy="36" r="10" fill="var(--iod)" class="tr"/>`+T(r.x+16,34,'EPO',{s:11,w:800,c:'var(--iod)'});
    else g+=`<circle cx="${r.x}" cy="34" r="9" fill="none" stroke="var(--mute)" stroke-dasharray="3 3"/>`+T(r.x+16,34,mut?'EPO low':'no EPO',{s:10.5,w:mut?800:400,c:mut?'var(--bad)':'var(--mute)'});}
   [-1,1].forEach(sd=>{const jx=r.x+sd*24;
    g+=`<ellipse cx="${jx}" cy="108" rx="13" ry="10" fill="${on?'var(--vio)':'var(--sla)'}" opacity="${on?1:.45}" class="tr"/>`;
    g+=`<ellipse cx="${jx}" cy="131" rx="11" ry="8" fill="${mut?'var(--bad)':'var(--iod)'}" opacity="${mut?.9:.75}"/>`;
    if(mut)g+=`<path d="M${jx-6},126 l4,4 -3,3 5,4" fill="none" stroke="var(--panel)" stroke-width="1.8"/>`;
    if(on)g+=T(jx,112,'P',{a:'middle',s:10,w:800,c:'#fff'});});
   g+=T(r.x,236,(on?'↑ ':'')+r.o,{a:'middle',s:12,w:on?800:500,c:on?'var(--vio)':'var(--mute)'});
  });
  st.innerHTML=g;
  vi.innerHTML=INFO[m];
  paint(lt);
 };
 const paint=t=>{const a=ACT[m];let d='';
  R.forEach((r,k)=>{if(!a[k])return;for(let j=0;j<3;j++){const ph=(t*0.7+j/3)%1;[-1,1].forEach(sd=>{const x=r.x+sd*24*(1-ph),y=142+ph*36;d+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.4" fill="var(--vio)" opacity="${(1-ph*.6).toFixed(2)}"/>`;});}});
  dots.innerHTML=d;};
 b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{m=+p.dataset.i;setPills(b,m);draw();});
 draw();
 loop(el,t=>{lt=t;paint(t);});
};
VMAPX['w11-mpn']=Object.assign(VMAPX['w11-mpn']||{},{'Driver mutations and JAK2':['w11jak2']});

/* ---- EPO feedback loop: primary vs secondary erythrocytosis ---- */
V.w11epo=el=>{
 const b=frame(el,{t:'EPO thermostat'});
 const S=[
  {n:'Normal',epo:1,hb:1,x:'<b>The thermostat.</b> Low oxygen stabilises HIF in kidney cells, which switches on the EPO gene. EPO tells marrow precursors (through JAK2) to survive and divide. More red cells deliver more oxygen, and EPO turns back down.'},
  {n:'Hypoxia (COPD, sleep apnea)',epo:2,hb:2,x:'<b>Secondary: hypoxia.</b> COPD, right-to-left shunt, smoking, sleep apnea or high altitude keep the kidney short of oxygen, so EPO stays up and Hb rises. The extra red cells are compensating, so be careful suggesting phlebotomy.',rx:'EPO normal/high, JAK2 negative → find the cause: PFTs, echo, sleep study.'},
  {n:'EPO-producing tumour',epo:2,hb:2,x:'<b>Secondary: EPO-producing tumour.</b> Renal cell carcinoma, hepatocellular carcinoma, cerebellar hemangioblastoma or pheochromocytoma make EPO outside the feedback loop. EPO is high although oxygen is fine.',rx:'EPO normal/high, JAK2 negative → if PFTs, echo and sleep study are negative, consider CT for an EPO-producing tumour.'},
  {n:'Polycythemia vera',epo:0,hb:2,x:'<b>Primary: polycythemia vera.</b> JAK2 V617F makes the marrow divide without EPO. Red cells (often platelets and white cells too) rise, oxygen is plentiful, and the kidney shuts EPO off. A low EPO says the marrow itself is the driver.',rx:'Low EPO + JAK2 V617F positive → PV: treat and refer. JAK2 V617F negative → JAK2 exon 12 and bone marrow.'}];
 let i=3;
 const fl=RM?'':'flow';
 const gauge=(x,y,v)=>{let s='';['low','normal','high'].forEach((l,k)=>{const on=k===v;s+=`<rect x="${x+k*48}" y="${y}" width="46" height="18" rx="5" fill="${on?(k===1?'var(--ok)':'var(--bad)'):'var(--soft)'}" class="tr"/>`+T(x+k*48+23,y+13,l,{a:'middle',s:10.5,w:on?800:500,c:on?'#fff':'var(--mute)'});});return s;};
 const box=(x,y,t1,t2)=>`<rect x="${x}" y="${y}" width="164" height="64" rx="12" fill="var(--panel)" stroke="var(--line)" stroke-width="1.5"/>`+T(x+12,y+21,t1,{s:12.5,w:800})+(t2?T(x+12,y+40,t2,{s:10.5,c:'var(--mute)'}):'');
 const arr=(x1,y1,x2,y2,on,c)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c||'var(--vio)'}" stroke-width="${on?3:1.6}" stroke-dasharray="${on?'7 5':'3 5'}" opacity="${on?1:.45}" class="${on?fl:''}" marker-end="url(#w11ah)"/>`;
 const draw=()=>{const s=S[i];
  let g=`<svg viewBox="0 0 480 250" class="vz"><defs><marker id="w11ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--vio)"/></marker></defs>`;
  g+=box(14,16,'Kidney','senses O₂ (HIF)')+box(302,16,'Serum EPO','')+gauge(314,50,s.epo)+box(302,160,'Marrow','EPO receptor → JAK2')+box(14,160,'Red cells (Hb)','')+gauge(26,194,s.hb);
  // arrows
  g+=arr(178,40,298,40,i!==3&&i!==2)+T(238,32,'makes EPO',{a:'middle',s:10.5,c:'var(--mute)'});
  g+=arr(384,82,384,156,i!==3)+T(392,122,i===3?'not needed':'drives',{s:10.5,c:i===3?'var(--bad)':'var(--mute)',w:i===3?800:400});
  g+=arr(298,192,182,192,true)+T(240,184,'new red cells',{a:'middle',s:10.5,c:'var(--mute)'});
  g+=arr(96,156,96,84,true,i===1?'var(--bad)':'')+T(104,124,i===1?'O₂ delivery low':i===0?'O₂ delivery':'O₂ plentiful',{s:10.5,w:i===1?800:400,c:i===1?'var(--bad)':'var(--mute)'});
  if(i===1)g+=T(104,140,'(lungs, shunt, altitude)',{s:10,c:'var(--bad)'});
  if(i===2)g+=`<rect x="196" y="96" width="98" height="40" rx="10" fill="var(--bad-bg)" stroke="var(--bad)"/>`+T(245,113,'Tumour',{a:'middle',s:12,w:800,c:'var(--bad)'})+T(245,128,'makes EPO',{a:'middle',s:10.5,c:'var(--bad)'})+arr(294,104,330,84,true,'var(--bad)');
  if(i===2)g+=T(245,150,'(outside the feedback loop)',{a:'middle',s:9.5,c:'var(--mute)'});
  if(i===3)g+=`<rect x="376" y="166" width="84" height="19" rx="6" fill="var(--bad)"/>`+T(418,179,'JAK2 V617F',{a:'middle',s:10.5,w:800,c:'#fff'})+T(238,100,'EPO turned off by feedback',{a:'middle',s:10,w:800,c:'var(--bad)'});
  g+='</svg>';
  b.innerHTML=g+pills(S.map(x=>x.n),i,'sm')+`<div class="vinfo">${s.x}${s.rx?`<div class="rx">${s.rx}</div>`:''}</div>`;
  b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{i=+p.dataset.i;draw();});
 };
 draw();
};
VMAPX['w11-erythrocytosis']=Object.assign(VMAPX['w11-erythrocytosis']||{},{'The work-up: EPO first, then JAK2':['w11epo']});

/* ---- Pediatric ALL risk ---- */
V.w11allrisk=el=>{
 const b=frame(el,{t:'Pediatric ALL risk'});
 const G=[{n:'Genetics not back',k:0},{n:'t(12;21) ETV6-RUNX1',k:1},{n:'Hyperdiploidy >50',k:1},{n:'t(9;22) Philadelphia',k:-1},{n:'MLL (11q23)',k:-1},{n:'Hypodiploidy <44',k:-1},{n:'iAMP21',k:-1}];
 let age=4,wbc=20,gi=0;
 b.innerHTML=`<svg viewBox="0 0 480 220" class="vz"></svg><label style="display:block;font-size:13.5px;color:var(--mute)">Age: <b class="la"></b></label><input type="range" min="0.5" max="18" step="0.5" value="${age}" class="rng2 ra" aria-label="Age in years"><label style="display:block;font-size:13.5px;color:var(--mute)">WBC at diagnosis: <b class="lw"></b></label><input type="range" min="1" max="150" step="1" value="${wbc}" class="rng2 rw" aria-label="White count">${pills(G.map(x=>x.n),gi,'sm')}<div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),vi=b.querySelector('.vinfo');
 const X=a=>54+a/18*410,Y=w=>188-Math.min(w,150)/150*168;
 const draw=()=>{
  const sr=age>=1&&age<10&&wbc<50;
  let g=`<rect x="${X(0)}" y="${Y(150)}" width="${X(18)-X(0)}" height="${Y(0)-Y(150)}" fill="var(--bad)" opacity=".07"/><rect x="${X(1)}" y="${Y(50)}" width="${X(10)-X(1)}" height="${Y(0)-Y(50)}" fill="var(--ok)" opacity="${sr?.3:.16}" class="tr"/>`;
  g+=T((X(1)+X(10))/2,Y(25)+4,'Standard risk',{a:'middle',s:12.5,w:800,c:'var(--ok)',h:1})+T(X(14),Y(110),'High risk',{a:'middle',s:12.5,w:800,c:'var(--bad)'});
  g+=`<line x1="${X(1)}" y1="${Y(150)}" x2="${X(1)}" y2="${Y(0)}" stroke="var(--mute)" stroke-dasharray="4 3"/><line x1="${X(10)}" y1="${Y(150)}" x2="${X(10)}" y2="${Y(0)}" stroke="var(--mute)" stroke-dasharray="4 3"/><line x1="${X(0)}" y1="${Y(50)}" x2="${X(18)}" y2="${Y(50)}" stroke="var(--mute)" stroke-dasharray="4 3"/>`;
  g+=`<line x1="${X(0)}" y1="${Y(0)}" x2="${X(18)}" y2="${Y(0)}" stroke="var(--ink)" stroke-opacity=".5"/><line x1="${X(0)}" y1="${Y(0)}" x2="${X(0)}" y2="${Y(150)}" stroke="var(--ink)" stroke-opacity=".5"/>`;
  [0,1,5,10,15,18].forEach(v=>g+=T(X(v),Y(0)+15,v,{a:'middle',s:10.5,c:(v===1||v===10)?'var(--ink)':'var(--mute)',w:(v===1||v===10)?800:400}));
  g+=T(X(18),Y(0)+29,'age (years)',{a:'end',s:10.5,c:'var(--mute)'});
  [0,50,100,150].forEach(v=>g+=T(X(0)-6,Y(v)+4,v,{a:'end',s:10.5,c:v===50?'var(--ink)':'var(--mute)',w:v===50?800:400}));
  g+=T(X(0)+6,Y(150)+12,'WBC × 10⁹/L',{s:10.5,c:'var(--mute)'});
  g+=`<circle cx="${X(age)}" cy="${Y(wbc)}" r="8" fill="${sr?'var(--ok)':'var(--bad)'}" stroke="var(--panel)" stroke-width="2.5" class="tr"/>`;
  sv.innerHTML=g;
  b.querySelector('.la').textContent=age<1?age+' years (infant)':age+' years';
  b.querySelector('.lw').textContent=wbc+(wbc>=150?'+':'')+' × 10⁹/L';
  const why=[];if(age<1)why.push('infant');if(age>=10)why.push('age ≥10');if(wbc>=50)why.push('WBC ≥50');
  let x=sr?'<b>NCI/Rome: standard risk.</b> Age ≥1 and <10 years and WBC <50.':`<b>NCI/Rome: high risk</b> (${why.join(', ')}). Standard risk needs both age 1 to under 10 and WBC <50.`;
  const gg=G[gi];
  x+=gg.k===1?` <b>${gg.n}</b> is favourable genetics (as are trisomies 4, 10 and 17).`:gg.k===-1?` <b>${gg.n}</b> is unfavourable genetics.`:' Genetics will refine this: favourable are t(12;21), hyperdiploidy and trisomies 4, 10, 17; unfavourable are Ph, MLL, hypodiploidy, iAMP21.';
  x+='<div class="small">Also counted: CNS status from the diagnostic LP (CNS 1–3) and testicular disease. Then response decides the most: MRD-negative (≤0.01%) children had about 88% survival vs about 30% with MRD >1%.</div>';
  vi.innerHTML=x;
 };
 b.querySelector('.ra').oninput=e=>{age=+e.target.value;draw();};
 b.querySelector('.rw').oninput=e=>{wbc=+e.target.value;draw();};
 b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{gi=+p.dataset.i;setPills(b,gi);draw();});
 draw();
};
VMAPX['w11-pedsleuk']=Object.assign(VMAPX['w11-pedsleuk']||{},{'Risk stratification in ALL':['w11allrisk']});
