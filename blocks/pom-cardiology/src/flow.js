/* ============ DECISION FLOWCHARTS ============
   Seven charts that organise the whole block by how you'd think about a patient.
   q   = the question at the top        sum = the rules that apply to every branch
   br  = branches: n name, tell = how you know you're on this branch,
         l = lectures it draws on, r = rows [kind, html]
         kinds: tell · bug · test · do · watch · trap
   <span class="k"> = key fact from the objectives and summary slides.          */
BK.charts=[
{id:"chestpain",title:"Chest pain in an adult",q:"Is this an occluded coronary, an inflamed pericardium or a tearing aorta, and what do you do in the first minutes?",
sum:["<b>ECG within 10 minutes:</b> the ECG, not troponin, forks the path. <span class='k'>Do not wait for troponin to treat STEMI</span>.",
"<b>Classic ischemic pain:</b> <span class='k'>&gt;15-30 minutes of crushing retrosternal pain or tightness</span>; women, the elderly and diabetics may be atypical or <span class='k'>silent</span>.",
"<b>Think aorta before ASA or lysis:</b> back pain, an AR murmur or a BP difference between arms → <span class='k'>exclude aortic dissection</span>.",
"<b>Not every troponin rise is an MI:</b> rise and fall with ischemia = MI; without ischemia = acute injury; a stable level = chronic injury."],
br:[
{n:"STEMI",tell:"ST elevation in 2 contiguous leads, or new LBBB",l:["c4-mi","c1-ecg","c4-ihdpath"],r:[
["tell","<span class='k'>ST elevation ≥1 mm in 2 contiguous leads (2 mm in V2-V3), or new LBBB</span> = complete occlusion, usually thrombus on a ruptured plaque that need not have been flow-limiting"],
["tell","Leads → artery: V1-V3 <span class='k'>LAD</span> · I, aVL, V4-V6 circumflex · <span class='k'>II, III, aVF RCA</span> · posterior shows as <span class='k'>tall R and ST depression in V1-V2</span> · V4R proximal RCA (RV)"],
["do","ASA <span class='k'>160-325 mg chewed</span>, O2, monitors, 2 IVs; SL nitroglycerin; morphine for persistent pain; IV beta-blocker <span class='k'>generally avoided acutely</span>"],
["do","Reperfuse: <span class='k'>primary PCI preferred</span> if reachable within 120 min; otherwise <span class='k'>tenecteplase within 12 h</span>. Benefit is maximal within 1 h (may abort the necrosis)"],
["test","Lysis worked: pain eases, <span class='k'>ST elevation falls &gt;50%</span>, accelerated idioventricular rhythm. Failed → rescue PCI"],
["trap","Nitrates: <span class='k'>avoid with hypotension, RV infarction, or a PDE5 inhibitor in the last 24-48 h</span>. Absolute bars to lysis include <span class='k'>any prior intracranial bleed, aortic dissection, acute pericarditis</span>"]]},
{n:"NSTEMI and unstable angina",tell:"ST depression, T inversion or a normal ECG; troponin may rise",l:["c4-mi","c4-ihdpath"],r:[
["tell","<span class='k'>Partial occlusion</span>: non-occlusive thrombus and/or supply-demand (type 2: tachyarrhythmia, anemia, hypotension, severe hypertension)"],
["test","Troponin can be undetectable for hours: repeat it, and repeat the ECG every 10 minutes while suspicion stays high"],
["do","<span class='k'>Pacify the plaque</span>: ASA + clopidogrel or ticagrelor, plus heparin, LMWH or fondaparinux; nitrates and a beta-blocker for ischemia; correct anemia and hypoxia"],
["do","Angiography by risk: very high (shock, refractory pain, arrhythmia, acute HF) <span class='k'>within 2 h</span>; troponin-confirmed NSTEMI within 24 h; intermediate within 72 h"],
["trap","Fibrinolysis has no role. Early mortality is lower than STEMI but <span class='k'>6-month mortality is equal</span>"]]},
{n:"Pain on exertion",tell:"Stable angina: brought on by effort, relieved by rest",l:["c4-ihdtests","c3-imaging","c4-cvsurg","c4-rehab"],r:[
["tell","Typical angina = all 3: substernal, <span class='k'>provoked by exertion or stress, relieved by rest or nitroglycerin</span>. Age, sex and these criteria give pre-test probability"],
["test","<span class='k'>Stable → non-invasive; acute → invasive</span>. Can exercise and ECG normal → <span class='k'>exercise stress test</span> (target 85% of 220 − age); ST depression doesn't localise"],
["test","Can't exercise, or <span class='k'>LBBB or paced</span> → vasodilator (dipyridamole) perfusion scan; dobutamine stress echo; coronary CT rules out disease (sensitivity 0.96)"],
["trap","Perfusion scan bars: <span class='k'>hypotension, reactive airways, pregnancy</span>. No stress test within 2 days of MI or with unstable angina"],
["do","Revascularise for refractory symptoms or prognostic anatomy: <span class='k'>CABG for left main &gt;50%</span>, multivessel with diabetes or LV dysfunction. CABG isn't curative: ASA, statin, ACEi, <span class='k'>cardiac rehab</span> (CV mortality RR 0.74)"]]},
{n:"Days after an MI",tell:"New murmur, hypotension or pleuritic pain after an infarct",l:["c4-micomp","c4-mi","c4-ihdpath"],r:[
["tell","RV infarct (inferior MI, <span class='k'>proximal RCA</span>): <span class='k'>hypotension, JVD, clear lungs</span>; ST elevation in V4R → <span class='k'>IV fluids, avoid nitroglycerin</span>"],
["tell","Papillary muscle rupture (inferior MI: the <span class='k'>posteromedial muscle has one supply, the PDA</span>): soft apical pansystolic murmur. Septal rupture: <span class='k'>harsh pansystolic murmur at the left sternal edge</span>, O2 step-up"],
["watch","Free wall rupture → <span class='k'>hemopericardium → tamponade</span>: STAT echo, pericardiocentesis, surgery. Pseudoaneurysm (only pericardium intact) needs surgical repair"],
["watch","AV block: inferior MI → stable, reversible after PCI; anterior MI → <span class='k'>Mobitz II, unstable, often permanent pacing</span>"],
["trap","Pleuritic pain &lt;5 days = early post-MI pericarditis; later = <span class='k'>Dressler syndrome (immunological)</span> → high-dose ASA and colchicine"],
["do","Discharge on the core four: <span class='k'>antiplatelet, beta-blocker, ACE inhibitor, high-intensity statin</span> (LDL-C &lt;1.8); ASA 75-162 mg indefinitely, P2Y12 inhibitor for 12 months"]]},
{n:"Pericarditis",tell:"Sharp, pleuritic, better sitting up and leaning forward",l:["c3-pericard","c4-mi"],r:[
["tell","<span class='k'>Worse supine, better leaning forward</span>; scratchy, <span class='k'>triphasic</span> rub; often after a viral illness (viral is the commonest cause)"],
["test","ECG: <span class='k'>widespread concave-up ST elevation and PR depression</span>, PR elevation in aVR. Diagnosis needs <span class='k'>2 of</span>: pain, rub, ECG changes, effusion"],
["do","<span class='k'>High-dose NSAID 1-2 weeks + colchicine 3 months</span>; colchicine cuts recurrence; no exercise for 3 months"],
["watch","Tamponade: <span class='k'>Beck's triad (low BP, high JVP, muffled sounds)</span>, pulsus paradoxus &gt;10-12 mmHg, electrical alternans → fluids or pressors and urgent drainage"],
["trap","ST elevation in every lead is pericarditis, not STEMI, and <span class='k'>acute pericarditis is an absolute contraindication to lysis</span>"]]},
{n:"The aorta",tell:"Tearing pain to the back, unequal arm BP, a pulsatile mass",l:["c4-vascpath","c4-aneur","c3-ar"],r:[
["tell","Dissection: an <span class='k'>intimal tear</span> lets blood into the media, forming a false lumen. Causes: <span class='k'>hypertension</span>, Marfan (fibrillin), bicuspid valve, trauma"],
["do","Type A (<span class='k'>ascending aorta</span>) → surgical graft repair. Type B = descending only"],
["watch","Complications: acute AR, coronary → MI, carotid → stroke, <span class='k'>rupture into the pericardium → fatal tamponade</span>"],
["trap","<span class='k'>No ASA and no fibrinolysis</span> until dissection is excluded"],
["tell","Ruptured AAA: <span class='k'>hypotension, abdominal pain to the back, pulsatile mass</span>; mortality 80%; no aneurysm is 'leaking': all are ruptured until proven otherwise; EVAR if anatomy fits"]]}
],foot:"In a child, chest pain is rarely cardiac: pain with exercise and only exercise is the worrying pattern (see 'A baby or child with a heart problem')."},

{id:"murmur",title:"A murmur in an adult",q:"Systolic or diastolic, where is it loudest, which lesion is it, and is it time to operate?",
sum:["<b>Four steps:</b> timing (<span class='k'>systole or diastole</span>) → location (border, base, apex) → the lesions that live there → the bedside clue that separates them.",
"<b>Loudness misleads:</b> grade IV means a <span class='k'>thrill</span>, but severity comes from a late peak (AS) or a long murmur (AR).",
"<b>Echo is the diagnostic test</b> for every valve lesion: cause, severity, LV size and function.",
"<b>Surgery rule:</b> <span class='k'>leaky valves can usually be repaired; stenotic valves need replacing</span>. Symptoms or a failing LV trigger it."],
br:[
{n:"Aortic stenosis",tell:"Systolic ejection murmur at the base, radiating to the carotids",l:["c3-murmurs","c3-as","c3-valvesurg"],r:[
["tell","<span class='k'>Single S2, sustained apex, S4, pulsus parvus et tardus</span>; <span class='k'>the later the peak, the worse the stenosis</span>"],
["tell","Older: calcific (like atherosclerosis). 40s-50s, often male: <span class='k'>bicuspid valve (1% of people)</span>"],
["test","Severe: <span class='k'>valve area &lt;1.0 cm², mean gradient &gt;40 mmHg</span>"],
["watch","Symptoms set prognosis: survival <span class='k'>angina 5 y, syncope 3 y, CHF 2 y</span>. Asymptomatic: like the general population"],
["do","<span class='k'>Severe AS with symptoms = valve intervention</span>; no drug helps. SAVR if expected to live &gt;5-7 years; <span class='k'>TAVI for moderate-high risk, elderly</span> (watch heart block, paravalvular leak)"]]},
{n:"Mitral regurgitation and other systolic murmurs",tell:"Holosystolic at the apex to the axilla, or at the sternal border",l:["c3-murmurs","c3-mr","c3-valvesurg","c4-micomp"],r:[
["tell","MR: <span class='k'>holosystolic, blowing, apex → axilla</span>, louder left lateral decubitus; S3, displaced apex, <span class='k'>normal carotid upstroke</span>"],
["tell","MVP: <span class='k'>mid-systolic click</span>, late-peaking murmur. At the border: TR louder on inspiration (RV heave); VSD has a parasternal thrill; HCM a triple apex beat ± S4"],
["watch","Acute MR (papillary rupture after MI, endocarditis, ruptured chordae): sudden pulmonary edema and hypotension; the murmur may be soft or absent"],
["do","Operate for <span class='k'>symptomatic chronic severe primary MR</span>, or before the LV fails (dilating LV, falling EF, new AF, pulmonary HTN); <span class='k'>not favourable once LV dysfunction is severe</span>"],
["do","<span class='k'>Repair beats replacement</span>: myxomatous MR repair restores normal life expectancy. MitraClip when surgical risk is too high"]]},
{n:"Aortic regurgitation",tell:"Diastolic, soft, high pitched, at the left sternal border",l:["c3-ar","c3-murmurs","c4-vascpath"],r:[
["tell","Volume-loaded LV: displaced apex, <span class='k'>wide pulse pressure, collapsing (Corrigan) pulse</span>, Quincke, Traube, Duroziez"],
["tell","<span class='k'>Length, not loudness</span>, tracks severity. <span class='k'>Root enlargement</span> leads AVRs in the west; also degeneration, bicuspid valve, Marfan"],
["do","Symptoms → surgery. Asymptomatic: operate at <span class='k'>LVEF &lt;50%, LVESD 50 mm, LVEDD 65 mm</span>; no drug improves survival. Leaflets → AVR; root → valve-sparing"],
["watch","Acute AR (<span class='k'>endocarditis, aortic dissection</span>): normal-sized LV, short or inaudible murmur, pulmonary edema → emergency surgery"]]},
{n:"Mitral stenosis",tell:"Diastolic rumble at the apex with an opening snap",l:["c3-ms","c3-murmurs","c2-af"],r:[
["tell","<span class='k'>Rheumatic in 99%</span>: group A strep → molecular mimicry → fused commissures. Jones: <span class='k'>2 major, or 1 major + 2 minor</span>"],
["tell","AF, malar flush, loud S1, loud P2; apex hard to feel (small LV). CXR: <span class='k'>double density</span> of a big left atrium"],
["watch","Unmasked by <span class='k'>pregnancy, anemia, hyperthyroidism, fever</span>: a faster heart shortens diastolic filling"],
["do","Severe = <span class='k'>area &lt;1.0 cm²</span>. In AF: beta-blocker and anticoagulate (<span class='k'>warfarin, not a DOAC</span>). Severe and symptomatic → <span class='k'>balloon valvuloplasty, rheumatic MS only</span>, unless LA thrombus or significant MR; else replace"]]},
{n:"Fever and a new leak",tell:"Endocarditis: a risk factor, bacteremia, a regurgitant murmur",l:["c3-ie"],r:[
["tell","Risk: <span class='k'>prior IE, prosthetic valve or repair material</span>, structural disease, devices, <span class='k'>injection drug use</span>. S. aureus aggressive; viridans strep subacute"],
["test","<span class='k'>Blood cultures before antibiotics</span>, echo promptly; <span class='k'>a negative TTE does not exclude IE</span> → TEE"],
["test","Duke major: typical organism in <span class='k'>2 separate blood cultures</span>; positive echo. Two major = definite"],
["watch","Left-sided → systemic emboli (brain, spleen, kidneys); right-sided → lungs; <span class='k'>new conduction block = periannular abscess</span>"],
["do","Prolonged IV antibiotics. Surgery for <span class='k'>heart failure, persistent infection, abscess, emboli prevention (mobile vegetation &gt;10 mm)</span>. Prophylaxis only for selected high-risk conditions"]]},
{n:"Choosing a new valve",tell:"The valve must be replaced: mechanical or tissue?",l:["c3-valvesurg","c3-as","c3-ms","c2-af"],r:[
["tell","Mechanical: <span class='k'>excellent durability, lifelong anticoagulation</span> (INR 2-3). Bioprosthetic: <span class='k'>no anticoagulation</span>, but <span class='k'>structural deterioration</span> (about 15 years)"],
["do","Mechanical: young, or already anticoagulated (AF). Bioprosthetic: older, short life expectancy, avoiding anticoagulation, bleeding history"],
["trap","AF with a mechanical valve: <span class='k'>warfarin, never a DOAC</span>"]]}
],foot:"Most children's murmurs are innocent and follow their own rules (see the child chart). Syncope with a basal murmur moves you to 'A slow pulse or a faint'."},

{id:"tachy",title:"Palpitations or a fast heart rate",q:"Stable or not, narrow or wide, regular or irregular, and which drug or shock?",
sum:["<b>First question:</b> <span class='k'>stable → drugs; unstable → electricity; dead → CPR + electricity + drugs</span>. Unstable = hypotension, altered mentation, shock, ischemic pain, acute HF.",
"<b>Then QRS width:</b> <span class='k'>narrow (&lt;110 ms)</span> = SVT, recurrent but no sudden death; wide = <span class='k'>VT until proven otherwise</span>.",
"<b>Then regularity:</b> irregularly irregular with no P waves = AF.",
"<b>Fix the precipitant first:</b> <span class='k'>low K+, low Mg2+</span>, ischemia, hypoxemia, catecholamines; not every arrhythmia needs a drug."],
br:[
{n:"Regular, narrow",tell:"Sudden racing heart, narrow regular QRS",l:["c2-svtvt","c2-antiarr","c2-mech"],r:[
["tell","Reentry. AV-node dependent (AVNRT, AVRT): <span class='k'>blocking the node stops it</span>. Node independent (atrial tachycardia, flutter): atrial activity continues, only the rate slows"],
["do","Vagal manoeuvre → <span class='k'>adenosine 6 mg rapid IV push, then 12 mg</span> → verapamil or diltiazem. Long term: <span class='k'>catheter ablation</span>, or a beta-blocker or CCB"],
["watch","Adenosine: transient asystole and a sense of doom (warn the patient); <span class='k'>bronchospasm in asthma/COPD</span>"],
["tell","Adenosine is also a test: it <span class='k'>will not convert AF and does not work in VT</span>, but the brief block unmasks flutter or atrial waves"]]},
{n:"Irregularly irregular",tell:"AF: fibrillatory waves, no P waves",l:["c2-af","c2-antiarr","c3-ms","c4-pvd"],r:[
["tell","Causes: <span class='k'>hypertension</span>, IHD, valve disease (MS), thyroid, alcohol, lung disease. Three problems: clot in the <span class='k'>left atrial appendage</span>, a fast rate, lost atrial kick"],
["do","Stroke prevention, CHADS-65 (stop at the first yes): <span class='k'>age ≥65 → OAC</span>; &lt;65 with CHF, HTN, diabetes or stroke/TIA → OAC; only CAD/PAD → ASA; else none. <span class='k'>DOAC preferred</span>"],
["trap","<span class='k'>Mechanical valve or moderate-severe MS → warfarin, not a DOAC</span>"],
["do","Rate: <span class='k'>beta-blocker, verapamil/diltiazem or digoxin</span>. Digoxin suits the sedentary elderly with HF; no mortality benefit"],
["do","Rhythm: class I (flecainide, propafenone) or III (sotalol, amiodarone). <span class='k'>&lt;48 h: cardiovert; &gt;48 h or unknown: 3 weeks of anticoagulation first</span>"],
["watch","An AF embolus can lodge at a leg bifurcation: sudden white leg with <span class='k'>no collaterals</span>; heparin bolus then infusion; <span class='k'>6-8 h to irreversible necrosis</span>"]]},
{n:"Wide and regular",tell:"Wide QRS, no clear P waves, often a scarred heart",l:["c2-svtvt","c2-antiarr","c4-micomp"],r:[
["tell","<span class='k'>Most wide QRS tachycardias with no P wave are VT</span>, especially after MI; the rest are SVT with aberrancy or over an accessory pathway (<span class='k'>delta wave</span>)"],
["do","Unstable or unsure → <span class='k'>synchronized cardioversion</span>. Stable monomorphic: procainamide (any), lidocaine (ischemic VT), amiodarone (refractory)"],
["trap","<span class='k'>Never give an IV CCB in a wide complex tachycardia</span> unless you are sure it isn't VT: it can cause collapse. In WPW a CCB may speed the rate"],
["tell","Prognosis follows <span class='k'>LV function</span>. Long term: <span class='k'>ICD</span>, ablation, oral sotalol or amiodarone"]]},
{n:"Polymorphic VT or arrest",tell:"Syncope or collapse, not palpitations; QT may be long",l:["c2-antiarr","c2-mech","c2-svtvt","c1-autopharm"],r:[
["tell","Torsade = polymorphic VT with long QT (early afterdepolarizations). Drugs: sotalol, <span class='k'>antipsychotics, some antibiotics, antiemetics, methadone</span>; worse with <span class='k'>bradycardia, low K+, low Mg2+</span>"],
["do","Pulseless: CPR + defibrillation; epinephrine 1 mg IV every 5 min; amiodarone 300 mg then 150 mg. Torsade: <span class='k'>consider Mg2+</span>, correct K+, stop QT-prolonging drugs"],
["watch","Polymorphic VT and VF present with <span class='k'>syncope or cardiac arrest, NOT palpitations</span>. After ROSC from ischemia → emergent PCI"]]},
{n:"Choosing the drug",tell:"What each class does, and what it costs",l:["c2-antiarr","c1-pharm"],r:[
["tell","Vaughan Williams: I Na+ (wider QRS) · II beta · III K+ (longer QT) · IV non-DHP CCB. <span class='k'>Sotalol is II + III; amiodarone has all four</span>"],
["trap","<span class='k'>Beta-blockers are the only antiarrhythmics that cut mortality</span> in HF or IHD. Class I to suppress PVCs after MI (CAST) <span class='k'>increased mortality</span>"],
["watch","Amiodarone: <span class='k'>pulmonary toxicity (most serious)</span>, <span class='k'>hyper- or hypothyroidism</span>, half-life of months; raises digoxin and INR"],
["watch","Digoxin: narrow window, renally cleared, toxicity worse with <span class='k'>low K+</span>: nausea, yellow vision, any arrhythmia (atrial tachycardia with block); antidote Fab fragments"],
["tell","Sinus tachycardia needs no antiarrhythmic: treat the cause (pain, hypoxia, bleeding, anxiety)"]]}
],foot:"A fast AF that ends in a long pause is tachy-brady syndrome: move to 'A slow pulse or a faint'. Palpitations in a child are on the child chart."},

{id:"slow",title:"A slow pulse or a faint",q:"Was it really syncope, is it reflex or cardiac, and does this rhythm need a pacemaker?",
sum:["<b>The history decides:</b> <span class='k'>a prodrome suggests vasovagal; no warning suggests arrhythmia</span>. Take more history before any test.",
"<b>Reflex syncope is about 75%</b> and benign; <span class='k'>cardiac syncope has the worst long-term survival</span>.",
"<b>Bradycardia has two causes:</b> the battery (sinus node: too few P waves) or the wiring (AV block: <span class='k'>more P waves than QRSs</span>).",
"<b>Pace for danger or for symptoms:</b> <span class='k'>Mobitz II and complete block</span> even if asymptomatic; sinus node disease and Wenckebach only if symptomatic."],
br:[
{n:"Reflex (vasovagal)",tell:"Standing, heat, pain, cough or micturition; warning symptoms first",l:["c2-syncope"],r:[
["tell","Prodrome: nausea, sweating, pallor, visual change; tired afterwards. Situations: prolonged standing, <span class='k'>post-exertion, post-cough, post-micturition</span>"],
["tell","Standing → less venous return → sympathetic surge → paradoxical vagal surge → <span class='k'>↓ HR and ↓ SVR → ↓ BP</span>; the ECG may show sinus slowing with Wenckebach"],
["do","<span class='k'>Reassurance, salt and water, trigger avoidance</span>; counter-pressure manoeuvres in the prodrome; midodrine has the best drug evidence"],
["trap","Pacemakers failed in blinded trials: <span class='k'>surgical placebo is very effective</span>, so a pacemaker is generally not warranted"]]},
{n:"Cardiac red flags",tell:"Faints during exertion, without warning, with heart disease or family sudden death",l:["c2-syncope","c3-as","c3-murmurs","c2-svtvt"],r:[
["watch","<span class='k'>Exertional syncope</span> → obstruction (AS, HOCM) or arrhythmia. Fainting after exercise stops can be vasovagal"],
["watch","<span class='k'>Sudden, no prodrome</span>, often with injury → arrhythmia (Stokes-Adams). ECG clues: conduction disease, WPW, long QT, Brugada"],
["test","<span class='k'>ECG and echo</span> first; then capture the rhythm during symptoms (Holter, loop recorder); EP study or tilt test"],
["do","Treat the cause: obstruction → surgery (syncope in severe AS = valve replacement); bradycardia → pacemaker; tachycardia → drugs, ablation or ICD"]]},
{n:"Sinus node",tell:"Slow sinus rate, pauses, a rate that won't rise with exercise",l:["c2-brady","c2-mech"],r:[
["tell","<span class='k'>Sick sinus syndrome = sinus node dysfunction plus symptoms</span>; asymptomatic dysfunction usually needs nothing"],
["tell","Escape rhythms: junctional <span class='k'>narrow, 35-50</span>; ventricular <span class='k'>wide, 20-40</span>"],
["trap","Tachy-brady: AF with conversion pauses; slowing the AF with a beta-blocker can unmask the slow half"],
["do","Symptomatic with no reversible cause → permanent pacemaker. Review beta-blockers, CCBs and digoxin first"]]},
{n:"AV block",tell:"More P waves than QRSs, or a long PR",l:["c2-brady","c4-micomp","c3-ie"],r:[
["tell","1st degree: <span class='k'>PR &gt;0.20 s</span>, every P conducted → no treatment. Mobitz I: <span class='k'>PR lengthens, then a beat drops</span>; nodal, usually benign"],
["watch","Mobitz II: <span class='k'>fixed PR, then a sudden drop</span>; infranodal, progresses to complete block → pacemaker. 2:1 block: pacemaker likely"],
["watch","Complete: <span class='k'>AV dissociation</span>; nodal escape narrow &gt;40, infranodal wide &lt;40; regular QRSs during AF give it away; slow rates lengthen QT → torsade"],
["tell","Context: inferior-MI blocks recover after PCI; anterior-MI Mobitz II is irreversible; <span class='k'>new block in endocarditis = periannular abscess</span>"],
["do","Acute: <span class='k'>IV atropine</span>, isoproterenol, transcutaneous or transvenous pacing. Chronic: <span class='k'>permanent pacemaker</span>"]]},
{n:"Wide QRS at a normal rate",tell:"Bundle branch or fascicular block",l:["c2-brady","c1-ecg","c4-mi","c4-ihdtests"],r:[
["tell","LBBB: <span class='k'>wide, negative in V1</span>; RBBB: <span class='k'>wide, positive in V1</span>; left anterior hemiblock: left axis; left posterior: right axis"],
["trap","BBB and 1st-degree block are <span class='k'>always asymptomatic</span> and need no treatment, but conduction disease in someone who faints is a red flag"],
["trap","New LBBB with ischemic pain counts as STEMI. LBBB also hides ischemia on an exercise test → vasodilator perfusion scan"]]}
],foot:"A basal murmur to the carotids in someone who faints is aortic stenosis until proven otherwise: see 'A murmur in an adult'."},

{id:"hf",title:"Breathless and swollen: heart failure",q:"Is it heart failure, which kind, what caused it, and which drugs and devices does this patient need?",
sum:["<b>HF is a syndrome:</b> <span class='k'>symptoms plus objective evidence of cardiac dysfunction</span>; an asymptomatic low EF is not clinical HF.",
"<b>Classify by EF:</b> <span class='k'>HFrEF ≤40%, HFmrEF 41-49%, HFpEF ≥50%</span>. Treatment is evidence based only for HFrEF.",
"<b>Seek a reversible cause in every patient:</b> ischemia (~65% of HFrEF), hypertension, valves, arrhythmia, toxins.",
"<b>NYHA class waxes and wanes; ACC/AHA stage only moves forward.</b>"],
br:[
{n:"Is it heart failure?",tell:"Breathlessness, orthopnea, PND, ankle swelling",l:["c5-hfclin","c5-hfcause"],r:[
["tell","Left, backward: <span class='k'>SOB, orthopnea, PND</span>. Right, venous: <span class='k'>high JVP, hepatic congestion, edema</span>, anorexia. More specific signs: raised JVP, <span class='k'>S3</span>, displaced apex"],
["test","ECG, CXR, bloods → <span class='k'>NT-proBNP &gt;125 or BNP &gt;50 pg/mL</span> → echo. Below the cut-off: work up other causes"],
["trap","<span class='k'>HF is unlikely (&lt;2%) with a normal ECG</span> in an acute presentation; severe LV dysfunction can exist without cardiomegaly"],
["tell","Bad prognosis: cardiac cachexia, recent or frequent admissions, stopping HF drugs, ICD shocks"]]},
{n:"Wet or cold?",tell:"Profile the acutely unwell patient at the bedside",l:["c5-hfclin","c4-mi","c4-micomp"],r:[
["tell","Wet: orthopnea, JVP, edema, rales. Cold: <span class='k'>narrow pulse pressure</span>, cool extremities, confusion, oliguria, <span class='k'>worsening renal function</span>"],
["do","Warm-wet: <span class='k'>diuretics</span> ± vasodilators. Cold-dry: fluid challenge, then inotropes. Cold-wet with SBP &lt;90: inotrope, pressor, diuretic, mechanical support"],
["watch","<span class='k'>Cold-wet has the worst survival</span>; cardiogenic shock after a large MI = SBP &lt;90 with cold extremities (Killip IV)"],
["do","Acute pulmonary edema: sit upright, <span class='k'>IV furosemide</span>, nitroglycerin, morphine, consider BiPAP. Don't start a beta-blocker in an unstable admitted patient"]]},
{n:"What kind, and why?",tell:"Echo: a dilated thin LV, or a thick stiff one?",l:["c5-hfphys","c5-hfcause","c1-pump","c3-pericard"],r:[
["tell","HFrEF: <span class='k'>eccentric remodeling (sarcomeres in series)</span>, dilated LV; ~65% ischemic, ~25% cardiomyopathy, ~10% valve or congenital"],
["tell","HFpEF: <span class='k'>concentric (sarcomeres in parallel)</span>, thick stiff LV, S4; older, female, more comorbidity; the main lever is <span class='k'>controlling hypertension</span>"],
["tell","Cardiomyopathy: dilated (big chambers, systolic dysfunction, normal wall), hypertrophic (genetic, thick), restrictive (amyloid)"],
["trap","HF with a normal EF plus a <span class='k'>prominent y descent, Kussmaul's sign, pericardial knock</span>: think constrictive pericarditis → pericardiectomy"],
["tell","<span class='k'>The commonest cause of right heart failure is left heart failure</span>; cor pulmonale is pulmonary HTN from lung disease"]]},
{n:"HFrEF drugs",tell:"LVEF ≤40% with symptoms",l:["c5-hftx","c5-hfphys","c1-pharm"],r:[
["do","Four pillars: <span class='k'>ARNI (or ACEi/ARB), beta-blocker, MRA, SGLT2 inhibitor</span>; loop diuretic at the lowest dose for congestion (no prognostic benefit)"],
["watch","ACEi: accept <span class='k'>creatinine up 50% (or to 266 µmol/L) and K+ to 5.5</span>; never with angioedema or bilateral RAS; cough → ARB. <span class='k'>36-hour washout</span> from ACEi to ARNI"],
["watch","Beta-blocker: start low in stable patients; benefit takes <span class='k'>3-6 months, with some early deterioration</span>; caution with HR &lt;60 or heart block; contraindicated in asthma"],
["watch","MRA: <span class='k'>K+ &gt;5.5 or Cr &gt;221 → 25 mg alternate days; K+ ≥6.0 or Cr &gt;310 → stop</span>; stop and call with vomiting or diarrhea; gynecomastia on spironolactone"],
["do","Still symptomatic: switch to ARNI; <span class='k'>ivabradine if sinus rhythm, HR &gt;70 and an HF admission within 12 months</span>. Digoxin cuts admissions, not mortality"],
["trap","<span class='k'>Verapamil and diltiazem: do not use in HFrEF</span> (negative inotropes)"]]},
{n:"Devices and advanced HF",tell:"LVEF ≤35%, or getting worse despite GDMT",l:["c5-hftx","c5-advhf"],r:[
["do","<span class='k'>NYHA I-III with LVEF ≤35% → refer for ICD/CRT</span>: the ICD prevents arrhythmic sudden death; CRT resynchronises LBBB or conduction delay"],
["watch","<span class='k'>I NEED HELP</span>: inotropes, NYHA III-IV or high BNP, end-organ dysfunction, <span class='k'>EF &lt;20%</span>, defibrillator shocks, <span class='k'>≥2 admissions in 12 months</span>, edema, low BP, GDMT can't be up-titrated → refer"],
["trap","Inotropes relieve symptoms but <span class='k'>do not prolong life</span>: a bridge or palliation only"],
["do","Transplant: tacrolimus + mycophenolate + prednisone; late death from <span class='k'>allograft vasculopathy</span>. VAD as bridge or destination; <span class='k'>driveline infection</span> is the commonest complication"],
["do","Because HF is unpredictable, bring in palliative care <span class='k'>earlier</span> than usual"]]}
],foot:"Treatment can bring a stage C patient back to NYHA I, but the stage never goes back. Valve causes of HF are on 'A murmur in an adult'."},

{id:"htn",title:"A high blood pressure reading",q:"Is it really hypertension, is there a cause, what are the threshold and target, and which drugs?",
sum:["<b>One reading is not a diagnosis:</b> BP varies all day; <span class='k'>out-of-office readings (ABPM preferred)</span> predict risk better than office BP.",
"<b>Hypertension = the BP at which treatment lowers risk</b>; lowering it cuts <span class='k'>HF 60%, stroke 40%, coronary disease 15%</span>.",
"<b>Four steps:</b> confirm it, look for a cause, estimate CV risk, plan lifestyle (for all) and drugs.",
"<b>Combine, don't double:</b> <span class='k'>half the maximum dose gives about 80% of the effect</span>."],
br:[
{n:"Confirm it",tell:"An elevated office, home or pharmacy reading",l:["c3-htnphys"],r:[
["test","Visit 1: <span class='k'>≥180/110 = hypertension</span> at once. AOBP ≥135/85 or manual office ≥140/90 → out-of-office readings"],
["test","Visit 2 (within a month): <span class='k'>daytime ABPM or HBPM ≥135/85, or 24-hour ABPM ≥130/80</span> = hypertension; if not, white coat"],
["tell","No ABPM or HBPM: office ≥160/100 at visit 3, or ≥140/90 at visits 4-5"],
["bug","Seated, arm supported, never on an exam table; routine office BP runs <span class='k'>9/6 mmHg higher</span>; <span class='k'>night-time BP predicts risk best</span>"]]},
{n:"Look for a cause",tell:"Every patient is screened; some have a clue",l:["c3-htnphys","c4-chd"],r:[
["tell","Essential about 70% (clinic estimate); <span class='k'>obstructive sleep apnea about 10%</span>; renal disease, primary aldosteronism, alcohol or drugs, medications 5% each; renovascular 2%"],
["bug","Self- and doctor-inflicted: <span class='k'>salt, NSAIDs, stimulants, decongestants, steroids, estrogens, licorice</span>, cyclosporine/tacrolimus, EPO, alcohol"],
["test","Everyone: <span class='k'>urinalysis</span>, K+, Na+, creatinine, Ca and albumin, TSH, A1c, lipids, <span class='k'>12-lead ECG</span>"],
["watch","Coarctation: <span class='k'>weak femoral pulses, leg BP lower than arm BP</span>; a murmur and hypertension in an older child"]]},
{n:"Start and target",tell:"Confirmed: lifestyle for all, then risk sets the line",l:["c3-htntx"],r:[
["do","Lifestyle: sodium under 2000 mg, exercise 30 min 5 days a week, weight loss, vegetables and high-K+ foods"],
["do","Start drugs: high risk SBP ≥130 (target <span class='k'>&lt;120</span>); <span class='k'>diabetes ≥130/80, target &lt;130/80</span>; moderate ≥140/90; low risk <span class='k'>≥160/100</span> (target &lt;140/90)"],
["do","Global protection: statin with 3+ additional risk factors; <span class='k'>ASA once BP is controlled</span>"]]},
{n:"Which drug",tell:"First line, and what to add",l:["c3-htntx","c1-pharm"],r:[
["do","Any of: thiazide-like diuretic (<span class='k'>long-acting preferred</span>), ACEi, ARB, long-acting CCB, beta-blocker, or a single-pill combination"],
["trap","<span class='k'>Beta-blockers not first line at 60 or over</span> without angina or HF; <span class='k'>ACEi, ARB and renin inhibitors contraindicated in pregnancy</span>; no ACEi monotherapy in black patients"],
["do","<span class='k'>More than 10 mmHg above target → start two drugs</span> as a low-dose SPC: ACEi or ARB with a CCB or a diuretic"],
["tell","Pair one RAS-stimulating drug (diuretic, CCB) with one RAS-inhibiting drug (ACEi/ARB, beta-blocker). Most end on <span class='k'>RAAS inhibitor + long-acting diuretic + DHP CCB</span>"],
["trap","<span class='k'>Never combine an ACEi with an ARB</span>: more hypotension, hyperkalemia and kidney injury, no benefit"]]},
{n:"Still not controlled",tell:"BP high despite treatment",l:["c3-htntx","c3-htnphys","c1-pharm"],r:[
["test","Ask about adherence first: at a year only <span class='k'>64% (ARB) down to 38% (diuretic)</span> still take their first drug; pill counts and refill dates"],
["do","Simplify: once daily, single-pill combinations, blister packs, self-measured BP, pills tied to a routine, make it affordable"],
["bug","Look again for an aggravating cause: NSAIDs, OSA, alcohol, aldosteronism"],
["watch","ACEi: <span class='k'>hyperkalemia, dry cough, angioedema</span>. Diuretics: hypokalemia (use K+-sparing agents where possible)"]]}
],foot:"Hypertension is the commonest cause of AF, the main cause of HFpEF and a cause of dissection and aneurysm; each has its own chart."},

{id:"child",title:"A baby or child with a heart problem",q:"Pink or blue, how much blood reaches the lungs, is the murmur innocent, and is this fever Kawasaki?",
sum:["<b>CHD is 1% of births.</b> Framework: <span class='k'>pink or blue</span> → pulmonary blood flow (PBF) on CXR → findings; echo is usually definitive.",
"<b>An isolated hole shunts left to right</b> because <span class='k'>PVR is much lower than SVR</span>; cyanosis needs <span class='k'>deoxygenated Hb &gt;5 g/dL</span>.",
"<b>Infant heart failure</b> = <span class='k'>failure to thrive</span>, sweating and breathing hard with feeds, tachypnea, a big liver.",
"<b>Always check the femoral pulses.</b>"],
br:[
{n:"Blue newborn",tell:"Cyanosis despite oxygen",l:["c4-chd"],r:[
["test","Most cyanosis is lung or infection. <span class='k'>Hyperoxia test</span>: PaO2 &lt;100-150 on 100% O2 suggests a cardiac cause"],
["tell","<span class='k'>Transposition</span>: most common cyanotic CHD in a neonate; <span class='k'>profound newborn cyanosis</span>, little or no murmur; egg on CXR; arterial switch in week 1"],
["tell","<span class='k'>Tetralogy</span>: most common cyanotic CHD; <span class='k'>RVOT obstruction, VSD, overriding aorta, RVH</span>; harsh SEM, tet spells, boot heart, dark lungs; repair at 4-6 months"],
["do","Very low sats with ↓ PBF: IV access and <span class='k'>start prostaglandin</span> to hold the duct open. Not CPAP, antibiotics or emergency surgery"],
["tell","Also: tricuspid atresia (single ventricle, <span class='k'>no curative surgery</span>), TAPVR (snowman; emergency if obstructed), truncus arteriosus"]]},
{n:"Pink, wet lungs",tell:"Left to right shunt: more PBF, congestion at weeks",l:["c4-chd"],r:[
["tell","VSD: <span class='k'>pansystolic murmur</span>; congestion at 6-12 weeks if moderate; a large VSD gives an ejection murmur and single S2"],
["tell","ASD: <span class='k'>wide fixed split S2</span>, RV heave, SEM at the LUSB; quiet in childhood; <span class='k'>most common CHD presenting in adults</span>"],
["tell","PDA: <span class='k'>continuous murmur, left infraclavicular, to the back</span>; bounding pulses; very common in prematurity"],
["watch","AVSD (endocardial cushion defect, common AV valve) is <span class='k'>common in Down syndrome</span>"]]},
{n:"Pink, weak femorals",tell:"Obstruction, not a hole: normal PBF",l:["c4-chd","c4-peds","c3-as"],r:[
["tell","Coarctation, where the ductus inserted: <span class='k'>decreased femoral pulses, leg BP lower than arm BP</span>"],
["watch","Critical: heart failure as a neonate. Milder: a murmur and hypertension in an older child"],
["tell","Isolated valve lesions (bicuspid AV, AS/AR, PS, MR): symptoms come from the obstruction or leak; intervene if severe enough. A bicuspid AV often presents in the 40s-50s"]]},
{n:"A murmur in a well child",tell:"Soft systolic murmur, otherwise normal",l:["c4-peds"],r:[
["tell","<span class='k'>98-99% of murmurs are innocent</span>: systolic ejection, grade 1-3, soft, musical, <span class='k'>never a thrill</span>, louder supine or with fever or anemia"],
["tell","<span class='k'>Still's</span> (most common, 2-6 y): vibratory, LLSB, louder supine. <span class='k'>Venous hum</span>: continuous, right clavicle, gone supine or with jugular pressure. PPS: newborn, gone by 6 months"],
["trap","Pathologic: <span class='k'>pansystolic, any diastolic, continuous (not a hum)</span>, a thrill, symptoms, desaturation, 4-limb BP gradient, failure to thrive → echo and cardiology"],
["do","Innocent: <span class='k'>reassure; no referral, ECG, echo or activity restriction</span>"]]},
{n:"Chest pain or racing heart",tell:"School-age child or teen",l:["c4-peds"],r:[
["tell","<span class='k'>Normal children don't have heart attacks</span>: MSK, lungs, GI, anxiety. <span class='k'>Reproducible on palpation</span> = benign"],
["watch","Cardiac pattern: <span class='k'>exercise and only exercise</span>, relieved only by rest; syncope; family history; abnormal exam"],
["tell","SVT: <span class='k'>abrupt onset (1-5 s), usually &gt;200</span>; sinus tachycardia builds slowly and stays below maximum (220 − age). VT more often brings syncope"],
["test","Capture the rhythm during symptoms (ECG, Holter, longer monitors, watches); a resting ECG may show WPW"]]},
{n:"Fever for days",tell:"Under 5, red eyes and lips, rash, swollen hands",l:["c4-peds","c3-ms"],r:[
["tell","Kawasaki: <span class='k'>most common acquired pediatric heart disease in the developed world</span> (rheumatic heart disease worldwide)"],
["test","<span class='k'>4-5 days of fever + 4 of 5</span>: bilateral non-purulent conjunctivitis, mucosal changes, rash, red indurated hands and feet, unilateral cervical node ≥1.5 cm"],
["watch","Weeks 2-4: <span class='k'>coronary aneurysms</span>, desquamation, thrombocytosis. Risk <span class='k'>25% untreated, 4% if treated within 10 days</span>"],
["do","<span class='k'>IVIG</span> + ASA; with coronary involvement, antiplatelets, anticoagulation, exercise limits, lifelong follow-up"],
["trap","Fever and migratory arthritis 2-4 weeks after strep throat is rheumatic fever: Jones <span class='k'>2 major, or 1 major + 2 minor</span>; the late valve lesion is mitral stenosis"]]}
],foot:"A child who faints during exercise, or with a family history of sudden death, needs a cardiac work-up: see 'A slow pulse or a faint'."}
];
