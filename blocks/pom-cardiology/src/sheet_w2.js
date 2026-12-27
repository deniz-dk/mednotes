// Week 2 · study sheet (organised by idea, not by lecture)
BK.sheets[2]={center:"Heart rhythm",sub:"Why does a rhythm go too slow or too fast, how do you name it from the strip, when is a faint dangerous, and which drug, shock or device fixes it?",
branches:[
{t:"How rhythms go wrong",q:"Is the fault in starting the beat or carrying it, and what makes a circuit loop?",img:"img/c2-mech-10_p18.jpg",cap:"A premature beat starts re-entry",n:[
["Hierarchy","Sinus <span class='k'>40-90</span>, AV node 35-50, His-Purkinje 20-40 bpm; atrial or ventricular automaticity is abnormal (atrial tach 100-250; ischemic VT)."],
["Re-entry","Tachycardia only. Needs two limbs, <span class='k'>different refractoriness</span>, slow conduction, uni-directional block; started by a premature beat. Ventricle activated in 80 ms, refractory ~400 ms."],
["Circuits","AVRT: accessory pathway (orthodromic narrow, antidromic wide). AVNRT: within the AV node. Scar VT: through and around the <span class='k'>peri-infarct zone</span>. AF: multiple circuits; flutter: one."],
["Triggered","Long QT (less K+ out) → Na+/Ca2+ reopen → <span class='k'>EAD → torsade</span>. DADs from Ca2+ overload (digoxin)."]]},
{t:"Too slow: battery or wiring",q:"Too few P waves or P waves that do not conduct, and who needs a pacemaker?",img:"img/c2-brady-11_p32.jpg",cap:"AV block: 1st, Mobitz I, Mobitz II, 3rd degree",n:[
["Battery","SND: sinus brady, chronotropic incompetence, pauses (>3 s), conversion pauses, tachy-brady. <span class='k'>SSS = SND + symptoms</span>."],
["Escape","Junctional: narrow regular 35-50. Ventricular: wide regular 20-40. Then asystole."],
["AV block","1st: <span class='k'>PR &gt;0.20 s</span>, all conducted. Mobitz I: PR lengthens then drops (AV node, benign). <span class='k'>Mobitz II: fixed PR, sudden drop</span> (infranodal). 2:1. 3rd: AV dissociation, regular escape; regular QRS in AF."],
["BBB","<span class='k'>LBBB negative V1, RBBB positive V1</span>; LAFB left axis, LPFB right axis. Always asymptomatic."],
["Treat","Mortality: <span class='k'>Mobitz II, complete block</span> (pacemaker even if well). Morbidity: symptomatic SND or Mobitz I. Acute: atropine, isoproterenol, pacing."]]},
{t:"Fainting",q:"Is this a harmless vasovagal faint or a cardiac warning, and how do you prove it?",img:"img/c2-syncope-12_p21.jpg",cap:"The vasovagal reflex chain",n:[
["Causes","Reflex <span class='k'>75%</span> (vasovagal, situational, orthostatic, carotid sinus); cardiac 15% (AS, HOCM, brady, tachy) with the <span class='k'>worst prognosis</span>."],
["Vasovagal","Standing, heat, post-exertion, cough, micturition, pain; prodrome. Vagal surge → ↓ HR (sinus slowing + AV block) and ↓ SVR → ↓ BP."],
["Manage VVS","History first. <span class='k'>Reassure, salt and water, avoid triggers</span>, counter-pressure; midodrine; pacemaker not warranted (placebo)."],
["Red flags","<span class='k'>Exertional, sudden (no prodrome)</span>, structural heart disease, abnormal ECG (conduction disease, WPW, long QT, Brugada), family history of sudden death."],
["Work-up","ECG, echo; symptom-rhythm correlation (Holter 24-48 h, loop recorder, ILR 2-3 y); stress test, EP study."]]},
{t:"Too fast: narrow or wide",q:"Does the rhythm come from above or within the ventricles, and is the patient safe?",img:"img/c2-svtvt-13_p14.jpg",cap:"AV node block: atrial tachycardia continues, junctional re-entry stops",n:[
["Narrow","SVT, QRS <span class='k'>&lt;110 ms</span>, 100->200 bpm, no sudden death. Independent of AV node: atrial tach, flutter, AF. Dependent: <span class='k'>AVNRT, AVRT</span> (stop with adenosine)."],
["SVT Rx","Vagal, <span class='k'>adenosine</span>, verapamil/diltiazem; cardioversion, procainamide, ibutilide. Chronic: none, BB/CCB, <span class='k'>ablation</span>."],
["Wide","VT, SVT over accessory pathway (delta wave, WPW), SVT with BBB. <span class='k'>No P + wide = VT</span>, especially after MI."],
["VT types","Monomorphic: CAD, cardiomyopathy, idiopathic. Polymorphic: QT syndromes, ischemia; with VF presents as syncope or arrest. Prognosis = LV function."],
["VT Rx","Lidocaine (ischemic), procainamide, amiodarone (refractory, VF); <span class='k'>cardioversion if unstable or unsure</span>. Chronic: ICD, ablation, sotalol, amiodarone."]]},
{t:"Atrial fibrillation",q:"How do you recognise AF, and how do you protect the brain, slow the rate and restore the rhythm?",img:"img/c2-af-14_p20.jpg",cap:"The CCS CHADS-65 pathway",n:[
["ECG","Fibrillatory waves, <span class='k'>irregularly irregular</span> RR (flutter is regular, organized). Paroxysmal, persistent, permanent."],
["Problems","LAA clot → stroke (~4%/y); rapid rate (130-170); loss of atrial kick. Causes: HTN, valves, IHD, thyroid, alcohol, lungs."],
["Stroke","<span class='k'>CHADS-65</span>: ≥65 → OAC; &lt;65 + stroke/TIA, HTN, CHF or DM → OAC; CAD/PAD only → ASA 81; else none. DOAC preferred; <span class='k'>warfarin for mechanical valve or moderate-severe MS</span>."],
["Rate","AV nodal blockers: <span class='k'>beta-blockers, CCBs, digoxin</span>."],
["Rhythm","Flecainide, propafenone, sotalol, amiodarone, dronedarone; DC shock 50-200 J. <span class='k'>&lt;48 h OK; otherwise 3 weeks anticoagulation first</span>."]]},
{t:"Antiarrhythmic drugs",q:"Which channel does each drug block, what does it do to the ECG, and how can it hurt?",img:"img/c2-antiarr-15_p5.jpg",cap:"Action potential phases and the ECG",n:[
["Classes","I Na+ (phase 0, <span class='k'>wider QRS</span>): procainamide, lidocaine. II beta: metoprolol. III K+ (<span class='k'>longer QT</span>): amiodarone, sotalol. IV Ca2+: verapamil, diltiazem."],
["Principles","Fix K+, Mg2+, ischemia, hypoxemia, drugs first; not every rhythm needs a drug (<span class='k'>CAST</span>); renal dosing (digoxin, sotalol)."],
["Proarrhythmia","QT drugs (sotalol, ibutilide, antipsychotics, antibiotics, methadone) → <span class='k'>torsade</span>; treat with Mg2+, K+, stop drugs."],
["Key drugs","Lidocaine: ventricle only, CNS toxicity. BB: <span class='k'>only class that lowers mortality</span>. Amiodarone: all classes, months-long t½, <span class='k'>lung and thyroid</span> toxicity, ↑ INR. CCB: never IV in wide QRS tachycardia."],
["Outside VW","Adenosine: seconds of AV block, ends AVNRT, slows AF briefly, bronchospasm. Digoxin: vagal, rate only, renal, yellow vision."],
["Emergency","<span class='k'>Stable → drugs; unstable → electricity; dead → CPR + shock + drugs</span>."]],
x:"Lidocaine is the only one of lidocaine, verapamil, digoxin and metoprolol that will not slow AF."}
]};
