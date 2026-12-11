/* ================= WEEK 6 VISUALS: cancer, from a lump to a diagnosis ================= */
Object.assign(VTXT,{
w6imaging:['Which breast imaging test first?','Pick a patient. The top shows the tests in order; the chart below shows each test\'s radiation dose on a log scale, with the ones in this plan lit.','Start with the safest test that changes management: ultrasound for a palpable lump or anyone under 30, mammography next, MRI for high-risk screening and local staging, and CT only to stage a proven cancer.'],
w6hits:['Two hits: why inherited cancers come early','Choose sporadic or hereditary, then watch 48 cells age (or drag the age slider). Each cell has two copies of a tumour suppressor gene; a cell turns red when both copies are hit.','In sporadic cancer one cell must collect two independent hits, so it is rare and late. A hereditary mutation gives every cell its first hit at conception, so one more hit is enough: tumours come earlier, more often and in more than one place.'],
w6plan:['Build a screening plan (Ontario, 2026)','Set the age with the slider, choose the anatomy, then switch on any risk factors. Each row gives the program that applies.','Screening is for people without symptoms. Average risk: mammogram every 2 years at 40–74, FIT every 2 years at 45–74, HPV test every 5 years from 25, and no routine PSA. Risk factors change the test, the start age or the interval.'],
w6ladder:['The pathologist\'s certainty code','Tap a rung of the ladder to see what the phrase means, how you might say it to a patient, and what usually happens next.','The phrases are a ranked scale of risk, not synonyms. Only "positive" means cancer is confirmed; the middle rungs need correlation with the clinical picture and often a conversation with the pathologist.']
});
SIDE.add('w6ladder');

/* ---- Breast imaging chooser ---- */
V.w6imaging=el=>{
 const b=frame(el,{t:'Which breast imaging test first?'});
 const EX=[['Ultrasound',0,'no radiation'],['MRI',0,'no radiation'],['Chest x-ray',0.1,'10 days'],['Mammogram',0.4,'7 weeks'],['Chest CT',7,'2 years'],['CT abdo/pelvis',10,'3 years'],['PET/CT',25,'8 years']];
 const SC=[
  {n:'Lump, age 25',k:'Diagnostic',s:[['Ultrasound','First test for a palpable lump, and the first test in women under 30.'],['US-guided core biopsy','If the lump needs tissue: core shows architecture and invasion.']],u:['Ultrasound']},
  {n:'Lump, age 34 (Kiaria)',k:'Diagnostic',s:[['Ultrasound','First test for a palpable lump.'],['Mammogram ± contrast','Diagnostic mammography, with contrast enhancement or tomosynthesis as needed.'],['US-guided core biopsy','Breast mass; FNAB or core of the axillary node.']],u:['Ultrasound','Mammogram']},
  {n:'Pain or discharge',k:'Diagnostic',s:[['Ultrasound','Also the first test for pain, tenderness or nipple discharge.']],u:['Ultrasound']},
  {n:'BRCA carrier, 35, well',k:'High-risk screening',s:[['Mammogram every year','High-risk track, ages 30–69.'],['Breast MRI every year','MRI is the high-risk screening adjunct; ultrasound is the alternative when MRI isn\'t possible.']],u:['Mammogram','MRI']},
  {n:'Average risk, 52, well',k:'Screening',s:[['Mammogram every 2 years','Average-risk OBSP, ages 40–74.']],u:['Mammogram']},
  {n:'Biopsy-proven cancer',k:'Staging',s:[['Breast MRI','Local staging of the cancer.'],['CT ± PET/CT','Whole-body staging after biopsy, when indicated. Never for work-up or screening.']],u:['MRI','Chest CT','CT abdo/pelvis','PET/CT']}];
 let cur=1;
 b.innerHTML=pills(SC.map(s=>s.n),cur)+'<svg viewBox="0 0 480 290" class="vz"></svg><div class="vinfo"></div>';
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const draw=()=>{
  const S=SC[cur];let g=T(10,18,S.k.toUpperCase(),{s:11,w:800,c:'var(--w6)'});
  const n=S.s.length,w=(460-(n-1)*22)/n;
  S.s.forEach((st,i)=>{const x=10+i*(w+22);
   g+=`<rect x="${x}" y="28" width="${w}" height="44" rx="10" fill="var(--w6-bg)" stroke="var(--w6)" class="tr"/>`+T(x+w/2,48,(i+1)+'. '+st[0],{a:'middle',s:12,w:700})+T(x+w/2,63,i===0?'first':'then',{a:'middle',s:10.5,c:'var(--mute)'});
   if(i<n-1)g+=`<path d="M${x+w+4} 50 h12 l-5 -5 M${x+w+16} 50 l-5 5" stroke="var(--mute)" stroke-width="2" fill="none"/>`;});
  g+=T(10,100,'Effective dose (mSv, log scale) and natural-background equivalent',{s:11.5,w:700});
  const L=v=>130+(Math.log10(v)+1.2)/(Math.log10(25)+1.2)*230;
  [0.1,1,10].forEach(v=>{g+=`<line x1="${L(v)}" x2="${L(v)}" y1="108" y2="282" stroke="var(--line)" stroke-dasharray="3 3"/>`+T(L(v),288,v,{a:'middle',s:10,c:'var(--mute)'});});
  EX.forEach((e,i)=>{const y=112+i*24,on=S.u.includes(e[0]);
   g+=T(122,y+12,e[0],{a:'end',s:11.5,w:on?800:500,c:on?'var(--ink)':'var(--mute)'});
   if(e[1]>0)g+=`<rect x="130" y="${y}" width="${L(e[1])-130}" height="16" rx="4" fill="${e[1]>=7?'var(--bad)':'var(--iod)'}" opacity="${on?1:.25}" class="tr"/>`+T(L(e[1])+6,y+12,e[1]+' mSv · '+e[2],{s:11,w:on?700:400,c:on?'var(--ink)':'var(--mute)'});
   else g+=`<rect x="130" y="${y}" width="6" height="16" rx="3" fill="var(--ok)" opacity="${on?1:.3}"/>`+T(142,y+12,e[2],{s:11,w:on?700:400,c:on?'var(--ok)':'var(--mute)'});});
  sv.innerHTML=g;
  info.innerHTML=`<b>${S.n}</b> (${S.k.toLowerCase()})`+S.s.map((st,i)=>`<div class="rx"><b>${i+1}. ${st[0]}</b>: ${st[1]}</div>`).join('');
 };
 b.querySelectorAll('.pills .pill').forEach(p=>p.onclick=()=>{cur=+p.dataset.i;setPills(b.querySelector('.pills'),cur);draw();});
 draw();
};

/* ---- Knudson two-hit simulation ---- */
V.w6hits=el=>{
 const b=frame(el,{t:'Two hits: why inherited cancers come early'});
 let mode=0,age=0,manual=false;
 let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646;};
 const M=330,N=48;
 const H=[...Array(N)].map(()=>[-M*Math.log(1-rnd()),-M*Math.log(1-rnd())]);
 b.innerHTML=pills(['Sporadic','Hereditary (first hit inborn)'],mode)+`<svg viewBox="0 0 480 250" class="vz"></svg>
 <div><label class="small" style="display:block;margin-top:4px">Age: <b class="agv"></b> years</label><input type="range" min="0" max="80" step="1" value="0" class="rng2 rage" aria-label="Age"></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo'),rg=b.querySelector('.rage');
 const hitAt=(c,k)=>mode===1&&k===0?0:H[c][k];
 const draw=()=>{
  let g=`<rect x="20" y="12" width="440" height="10" rx="5" fill="var(--panel)" stroke="var(--line)"/><rect x="20" y="12" width="${Math.max(2,age/80*440)}" height="10" rx="5" fill="var(--w6)"/>`;
  [0,20,40,60,80].forEach(v=>{g+=T(20+v/80*440,36,v,{a:'middle',s:10,c:'var(--mute)'});});
  let one=0,two=0,first=null;
  for(let c=0;c<N;c++){
   const h0=hitAt(c,0)<=age,h1=hitAt(c,1)<=age,both=h0&&h1;
   if(both)two++;else if(h0||h1)one++;
   const t2=Math.max(hitAt(c,0),hitAt(c,1));if(t2<=80&&(first===null||t2<first))first=t2;
   const x=40+(c%12)*36,y=62+Math.floor(c/12)*44;
   g+=`<circle cx="${x}" cy="${y}" r="16" fill="${both?'var(--bad)':'var(--panel)'}" stroke="${both?'var(--bad)':'var(--line)'}" stroke-width="1.5" class="tr"/>`;
   g+=`<rect x="${x-8}" y="${y-9}" width="5" height="18" rx="2" fill="${h0?(both?'#fff':'var(--bad)'):'var(--ok)'}"/><rect x="${x+3}" y="${y-9}" width="5" height="18" rx="2" fill="${h1?(both?'#fff':'var(--bad)'):'var(--ok)'}"/>`;
  }
  g+=`<rect x="40" y="236" width="10" height="10" rx="2" fill="var(--ok)"/>`+T(56,245,'working copy',{s:11,c:'var(--mute)'})+`<rect x="150" y="236" width="10" height="10" rx="2" fill="var(--bad)"/>`+T(166,245,'hit copy',{s:11,c:'var(--mute)'})+`<circle cx="250" cy="241" r="6" fill="var(--bad)"/>`+T(262,245,'both copies lost: tumour can start',{s:11,c:'var(--mute)'});
  sv.innerHTML=g;b.querySelector('.agv').textContent=Math.round(age);if(!manual)rg.value=Math.round(age);
  info.innerHTML=`<b>Age ${Math.round(age)}</b> (${mode?'hereditary':'sporadic'}): <b>${two}</b> of ${N} cells have lost both copies; ${one} carry one hit.`+
   `<div class="rx">${first===null?'No cell loses both copies by age 80 in this run.':'First cell with two hits: age <b>'+Math.round(first)+'</b>.'} ${mode?'Every cell started with one hit at conception, so a single further event is enough.':'Two independent rare events must strike the same cell, so this happens late, if at all.'}</div>`;
 };
 const lp=loop(el,t=>{if(manual)return;age=Math.min(80,(t*9)%100);draw();});
 b.querySelectorAll('.pills .pill').forEach(p=>p.onclick=()=>{mode=+p.dataset.i;setPills(b.querySelector('.pills'),mode);manual=false;lp.reset();age=0;draw();});
 rg.oninput=e=>{manual=true;age=+e.target.value;draw();};
 draw();
};

/* ---- Screening planner ---- */
V.w6plan=el=>{
 const b=frame(el,{t:'Build a screening plan (Ontario, 2026)'});
 let anat=0,age=45;const on={brca:false,crc:false,imm:false,pro:false,sym:false};
 const TG=()=>[['brca',anat?'BRCA carrier':'High breast risk (BRCA, ≥25%, chest RT)'],['crc','FDR with CRC <60, or ≥2 FDRs'],anat?['pro','Higher prostate risk (FDR or Black)']:['imm','Immunocompromised'],['sym','Has symptoms']];
 b.innerHTML=pills(['Cervix and breasts','Prostate'],anat)+`<div class="vctl"><div class="pills tgl"></div></div>
 <div><label class="small" style="display:block;margin-top:4px">Age: <b class="agv"></b></label><input type="range" min="20" max="85" step="1" value="${age}" class="rng2 rage" aria-label="Age"></div>
 <div class="rows" style="display:grid;gap:6px;margin-top:8px"></div><div class="vinfo"></div>`;
 const rows=b.querySelector('.rows'),tg=b.querySelector('.tgl'),info=b.querySelector('.vinfo');
 const rowH=(name,col,txt,st)=>`<div style="display:grid;grid-template-columns:96px 1fr;gap:8px;align-items:start;padding:7px 9px;border:1px solid var(--line);border-left:4px solid ${col};border-radius:8px;background:var(--soft)"><b style="color:${col}">${name}</b><span>${txt}${st?` <span class="small" style="color:${st==='yes'?'var(--ok)':st==='hi'?'var(--bad)':'var(--mute)'};font-weight:700">· ${st==='yes'?'screen':st==='hi'?'enhanced':'no routine screen'}</span>`:''}</span></div>`;
 const draw=()=>{
  b.querySelector('.agv').textContent=age;
  tg.innerHTML=TG().map(([k,l])=>`<button class="pill ${on[k]?'on':''}" data-k="${k}">${l}</button>`).join('');
  tg.querySelectorAll('button').forEach(x=>x.onclick=()=>{on[x.dataset.k]=!on[x.dataset.k];draw();});
  let h='';
  if(on.sym){rows.innerHTML=rowH('All','var(--bad)','Symptoms mean a <b>diagnostic work-up</b>, not screening. Investigate the symptom; do not use FIT for bowel symptoms or anemia, and refer.','');info.innerHTML='<b>Screening is only for people without symptoms.</b>';return;}
  let br,cr,cx,pr;
  if(anat===0){
   if(on.brca)br=age<30?['Specialist and genetics follow-up; the high-risk program starts at 30.','']:age<=69?['<b>Mammogram every year ± breast MRI ± ultrasound</b> (high-risk OBSP, 30–69).','hi']:age<=74?['Past the 30–69 high-risk window; the average-risk mammogram program runs to 74.','yes']:['Past program age (74); individual decision.',''];
   else br=age<40?['Not yet: average-risk mammograms start at 40.','']:age<=74?['<b>Mammogram every 2 years</b> (OBSP, 40–74).','yes']:['Past program age (74).',''];
   cx=age<25?['Not yet: starts at 25 (if ever sexually active).','']:age<=64?[`<b>HPV test every ${on.imm?3:5} years</b>${on.imm?' (immunocompromised)':''}.`,on.imm?'hi':'yes']:age<=69?[on.imm?'<b>Continue HPV testing every 3 years to 74</b> (immunocompromised).':'Stop after <b>one negative HPV test</b> at 65–69; if never screened at 65–69, screen to 74.',on.imm?'hi':'yes']:age<=74?['Only if not screened at 65–69 or immunocompromised: continue to 74.','']:['<b>Not recommended</b> at 75+; still investigate symptoms or a visible abnormality.',''];
  }else{
   br=on.brca?['<b>Clinical breast exam every 6–12 months</b> (BRCA carrier).','hi']:['Not part of the OBSP.',''];
   if(on.brca&&age>=45)pr=['<b>DRE and PSA every year from 45</b> (BRCA carrier).','hi'];
   else if(age>70)pr=['<b>Avoid PSA testing</b> over 70 (or life expectancy under 15 years).',''];
   else if(on.pro&&age>=40)pr=['<b>Shared decision about PSA</b>: CUA/AUA, from 40 at increased risk (FDR RR 2.53; Black men RR 1.63).','hi'];
   else pr=['<b>No routine PSA screening</b> (Cancer Care Ontario, Canadian Task Force).',''];
  }
  cr=on.crc?(age<40?['Colonoscopy from <b>40, or 10 years before the relative\'s diagnosis</b> (whichever is first).','hi']:age<=74?['<b>Colonoscopy</b> instead of FIT (increased risk).','hi']:['Past program age (74).','']):age<45?['Not yet: FIT starts at 45.','']:age<=74?['<b>FIT every 2 years</b> (45–74); abnormal → colonoscopy within 8 weeks.','yes']:['Past program age (74).',''];
  h+=rowH('Breast','var(--rose)',br[0],br[1]||'no');
  h+=rowH('Colorectal','var(--iod)',cr[0],cr[1]||'no');
  if(anat===0)h+=rowH('Cervix','var(--vio)',cx[0],cx[1]||'no');else h+=rowH('Prostate','var(--sky)',pr[0],pr[1]||'no');
  rows.innerHTML=h;
  info.innerHTML=`<b>Age ${age}, ${anat?'prostate':'cervix and breasts'}</b>${Object.keys(on).filter(k=>on[k]).length?' with risk factors on':' at average risk'}.<div class="rx">Ontario program ages and intervals as taught (updated August 2026). Guidelines change; check the current program before advising a patient.</div>`;
 };
 b.querySelector('.pills').querySelectorAll('.pill').forEach(p=>p.onclick=()=>{anat=+p.dataset.i;setPills(b.querySelector('.pills'),anat);draw();});
 b.querySelector('.rage').oninput=e=>{age=+e.target.value;draw();};
 draw();
};

/* ---- Uncertainty ladder ---- */
V.w6ladder=el=>{
 const b=frame(el,{t:'The pathologist\'s certainty code'});
 const R=[
  ['Positive for malignancy','var(--bad)',1,'Cancer is present in the sample.','"The biopsy shows a cancer."','Stage it and plan treatment (e.g. Kiaria\'s core biopsy: invasive mammary carcinoma).'],
  ['Suspicious for malignancy','var(--saf)',.8,'Features strongly suggest cancer, but not enough for a firm diagnosis.','"The cells look very worrying for cancer, but we can\'t be certain yet."','Usually more tissue or tests to confirm; discuss with the pathologist and correlate with imaging.'],
  ['Atypia, cannot exclude malignancy','var(--iod)',.55,'Abnormal cells are present and cancer has not been ruled out.','"Some cells look abnormal, and we can\'t rule out cancer from this sample."','Correlate with the clinical and imaging picture; repeat or larger sampling is often needed.'],
  ['Atypia, favour reactive','var(--sky)',.3,'Abnormal-looking cells, most likely a reaction (e.g. inflammation or repair).','"Some cells look unusual, most likely from irritation or healing rather than cancer."','Correlate; follow up or re-sample if the clinical picture does not settle.'],
  ['Negative for malignancy','var(--ok)',.08,'No cancer seen in the sample.','"We didn\'t find cancer in the sample we took."','A negative is only as good as the sample: if it does not fit the clinical picture (non-concordance), call the pathologist. Kiaria\'s negative node FNAB later proved a false negative.']];
 let cur=0;
 b.innerHTML='<svg viewBox="0 0 400 270" class="vz"></svg><div class="vinfo"></div>';
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const draw=()=>{
  let g=`<line x1="30" y1="20" x2="30" y2="250" stroke="var(--mute)" stroke-width="2"/><path d="M30 14 l-6 10 h12 z" fill="var(--mute)"/>`+T(22,140,'risk of malignancy',{a:'middle',s:11,c:'var(--mute)'}).replace('<text','<text transform="rotate(-90 22 140)"');
  R.forEach((r,i)=>{const y=24+i*46,on=i===cur;
   g+=`<g data-i="${i}" style="cursor:pointer"><rect x="44" y="${y}" width="340" height="38" rx="9" fill="${on?r[1]:'var(--panel)'}" stroke="${r[1]}" stroke-width="${on?2.5:1.5}" class="tr"/>`;
   g+=`<rect x="54" y="${y+29}" width="${r[2]*120}" height="4" rx="2" fill="${on?'#fff':r[1]}" opacity=".9"/>`;
   g+=T(54,y+22,(i+1)+'. '+r[0],{s:13,w:700,c:on?'#fff':'var(--ink)'})+'</g>';});
  sv.innerHTML=g;
  sv.querySelectorAll('g[data-i]').forEach(x=>x.onclick=()=>{cur=+x.dataset.i;draw();});
  const r=R[cur];
  info.innerHTML=`<b style="color:${r[1]}">${r[0]}</b><div>${r[3]}</div><div class="rx"><b>To the patient:</b> ${r[4]}</div><div class="rx"><b>Usually next:</b> ${r[5]}</div>`;
 };
 draw();
};

VMAPX['w6-diag2']=Object.assign(VMAPX['w6-diag2']||{},{'The breast imaging toolkit':['w6imaging']});
VMAPX['w6-genetics']=Object.assign(VMAPX['w6-genetics']||{},{'Proto-oncogenes, oncogenes and tumour suppressors':['w6hits']});
VMAPX['w6-screen']=Object.assign(VMAPX['w6-screen']||{},{'Building a screening plan':['w6plan']});
VMAPX['w6-pathrep']=Object.assign(VMAPX['w6-pathrep']||{},{'Reading the report and the uncertainty code':['w6ladder']});
