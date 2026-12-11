/* ============ DECISION FLOWCHARTS ============
   Seven charts that organise the whole block by how you'd think about a patient.
   q   = the question at the top        sum = the rules that apply to every branch
   br  = branches: n name, tell = how you know you're on this branch,
         l = lectures it draws on, r = rows [kind, html]
         kinds: tell · bug · test · do · watch · trap
   <span class="k"> = key fact from the objectives and summary slides.          */
BK.charts=[
{id:"wellvisit",title:"A well adult at a periodic health visit",q:"What does this person's risk call for, which tests would change management, and is the screen worth doing?",
sum:["<b>No one-size physical:</b> the <span class='k'>periodic health encounter is targeted by risk factors</span>: history, BMI, BP and HR, then only tests that change management.",
"<b>Screening</b> = simple tests in an apparently healthy population, before symptoms. It helps only if it changes management at a cost worth paying.",
"<b>Ask everyone</b> about mood, safety and substances, and whether they can <span class='k'>make ends meet</span>.",
"<b>Bring screening to people:</b> discuss it at every encounter; the poorest are screened least."],
br:[
{n:"Heart and vessels",tell:"Lipids, blood pressure, smoking: Lincoln's visit",l:["w5-phe","w5-bp","w5-injury"],r:[
["test","Lipids: <span class='k'>men ≥40, women ≥50</span> or postmenopausal; non-fasting; every 5 years; Framingham 10-year risk"],
["do","<span class='k'>&lt;10% lifestyle · 10–19% moderate statin · ≥20% high-potency statin ± ASA</span>. No routine CK/ALT or lipid monitoring on a statin"],
["test","BP: <span class='k'>MAP = DP + 1/3(SP − DP)</span> (120/80 → 93). Home readings <span class='k'>135+/85+ = high risk</span>; 121–134/80–84 medium"],
["tell","Why it matters: endothelial dysfunction (<span class='k'>hemodynamic stress, hypercholesterolemia</span>) → foam cells → fatty streak → atheroma → rupture → MI, stroke, aneurysm, PVD"],
["do","Smoking: the 5 As. A sedentary lifestyle is always a risk factor; BMI is only rough"]]},
{n:"Diabetes",tell:"Age 40 or more, or risk factors",l:["w5-phe","w5-labresults"],r:[
["test","Screen <span class='k'>every 3 years from 40</span>"],
["tell","Diabetes: <span class='k'>FPG ≥7.0, 2-h OGTT ≥11.1 or A1C ≥6.5%</span>. Prediabetes: FPG 6.1–6.9 or A1C 6.0–6.4%"],
["trap","HbA1c 6.7% with a random glucose of 3.3 looked discordant; repeated, it was real (metabolic syndrome). <span class='k'>Never diagnose from a single test</span>"]]},
{n:"Cancer screening",tell:"Average risk, no symptoms",l:["w6-screen"],r:[
["test","Breast: <span class='k'>mammogram q2y 40–74</span>"],
["test","Colorectal: <span class='k'>FIT q2y 45–74</span>; FDR &lt;60 or ≥2 FDRs → colonoscopy at 40 (or 10 years earlier)"],
["test","Cervix: <span class='k'>HPV test q5y from 25</span> (q3y if immunocompromised); stop at 65–69 if negative"],
["trap","Prostate: <span class='k'>no routine PSA</span>; shared decision from 40 if increased risk; avoid &gt;70 or life expectancy &lt;15 years"],
["watch","<span class='k'>Symptoms get a diagnostic work-up, not a screen</span>: refer, don't send a FIT"]]},
{n:"Higher than average risk",tell:"Family history, a known gene, chest radiation",l:["w6-diag2","w6-genetics","w6-screen"],r:[
["tell","High risk (breast): <span class='k'>gene carrier, FDR of a carrier, ≥25% lifetime risk</span> (IBIS/BOADICEA), chest RT before 30 and ≥8 years ago"],
["do","Yearly mammogram ± MRI 30–69"],
["watch","Hereditary red flags: <span class='k'>breast &lt;50, ovarian &lt;60</span>, multiple primaries, many relatives on one side, Ashkenazi ancestry (1 in 40)"],
["do","BRCA carrier: mammogram + MRI from 30, consider mastectomy, <span class='k'>tubes and ovaries out by 35 (BRCA1) / 40 (BRCA2)</span>; men PSA + DRE from 45"]]},
{n:"Mood, substances and safety",tell:"Ask some questions at every visit",l:["w5-anxiety","w5-prevention"],r:[
["do","Open questions on mood, anxiety, sleep, substances, stressors, and <span class='k'>always safety</span> (risk to self and others). The questions are the test"],
["test","<span class='k'>PHQ-9</span> (0–27; 10–14 moderate, 20+ severe) · <span class='k'>GAD-7</span> (0–21) · CAGE ≥2 · AUDIT 20+ · DAST-10"],
["tell","Formulate with the <span class='k'>4 Ps</span> (predisposing, precipitating, perpetuating, protective) × bio, psych, social"],
["trap","Normal stress or a disorder? <span class='k'>Duration, distress, interference</span>: MDD 2 weeks; anxiety disorder usually 6 months"]]},
{n:"Poverty and equity",tell:"Income, housing, work: most of health happens outside the clinic",l:["w5-prevention","w5-sdoh"],r:[
["test","Ask everyone: 'Do you ever have difficulty making ends meet?' (<span class='k'>sensitivity 98%, specificity 40%</span>)"],
["do","<span class='k'>Treat poverty as a risk factor</span> (it raises pretest probability) and intervene: tax filing unlocks benefits (OAS/GIS, CCB, ODSP, DTC)"],
["tell","Health care ≈ 20% of health; socioeconomic factors ≈ 40%. The poorest fifth live ~11 fewer healthy years"],
["tell","Inequity = unfair and avoidable. <span class='k'>Horizontal: equal for equals; vertical: more for greater need</span>"],
["watch","The poorest get less screening, fewer specialists, longer waits, more emergency admissions, more avoidable deaths"]]},
{n:"Is the screen worth it?",tell:"Deciding on a programme, or a test for this person",l:["w5-prevention","w6-screen","w5-wisely"],r:[
["tell","Wilson and Jungner principles; harms include false positives and <span class='k'>overdiagnosis</span>"],
["tell","ERSPC, 1000 men screened with PSA: 178 false positives, 33 overdiagnosed, 1 death averted"],
["tell","Cost-effectiveness plane: <span class='k'>cheaper + better = clear winner; dearer + worse = reject</span>"],
["trap","Choosing Wisely is <span class='k'>not rationing</span>: clinician-led, evidence-based, doing less of what doesn't help"]]}
],foot:"Lincoln's targeted tests: CBC, creatinine, lipids and HbA1c; no routine TSH or imaging. A result that comes back off moves you to 'A test result comes back abnormal'."},

{id:"abnormal",title:"A test result comes back abnormal",q:"Was the test right to order, is the result real, and how do you tell the patient?",
sum:["<b>A result is only as good as</b> the sample, the test's accuracy and the population it's applied to.",
"<b>Suspect the testing cycle before the patient:</b> <span class='k'>pre-analytical 60–70%</span> of errors, analytical 5–15%, post-analytical 15–25%.",
"<b>Never diagnose from a single test</b>; read it in clinical context; the lab is a consultant.",
"<b>The result belongs to the patient:</b> consent before, <span class='k'>confidentiality</span> after."],
br:[
{n:"Before you order",tell:"Will it change management, and has the patient agreed?",l:["w5-results","w5-wisely"],r:[
["do","Valid consent: <span class='k'>capacity, information (including special risks), voluntariness</span>; a signed form isn't essential; no fixed age in Ontario"],
["test","Order only what changes management. <span class='k'>Overuse</span> = not indicated or too frequent; underuse is a harm too"],
["watch","Incidental findings start <span class='k'>cascades</span> of tests and harm"],
["watch","Routine inpatient bloodwork causes hospital-acquired anemia (<span class='k'>50 mL drawn raises the risk 20%</span>); cutting it is safe"]]},
{n:"How good is the test?",tell:"A positive result in a low-risk person",l:["w5-labmed","w5-wisely"],r:[
["tell","Sensitivity TP/(TP+FN) · specificity TN/(TN+FP) · PPV TP/(TP+FP) · NPV TN/(TN+FN). Accuracy = near the truth; precision = repeatable"],
["tell","<span class='k'>PPV falls with prevalence</span>: a 95/95 test gives PPV 16% at 1%, 89% at 30%"],
["test","Lower the cut-off: sensitivity ↑, specificity ↓. <span class='k'>Screen sensitive, confirm specific</span>; ROC area compares tests (troponin I best)"],
["trap","Reference interval = central 95% of healthy people, so <span class='k'>5% of healthy people fall outside</span>; poor fit for children, the elderly, pregnancy"]]},
{n:"A positive screen",tell:"Recall after a mammogram, abnormal FIT, HPV positive",l:["w6-screen","w6-diag2","w5-prevention"],r:[
["tell","An abnormal screen makes the next test <span class='k'>diagnostic</span>: the screen found risk, not disease"],
["tell","Most recalls are false positives: <span class='k'>200 mammograms → 18 recalls → 1 cancer</span>"],
["do","Abnormal FIT → <span class='k'>colonoscopy within 8 weeks</span>; HPV 16/18/45 → colposcopy; breast recall → diagnostic imaging"],
["tell","Sequential screening: a simple first question, then a fuller tool (Whooley, then EPDS or PHQ-9)"]]},
{n:"It doesn't fit",tell:"Disagrees with the presentation, earlier results or other tests",l:["w5-labresults","w5-labmed"],r:[
["do","Seven steps: define the discrepancy → check <span class='k'>pre-analytical → analytical → post-analytical</span> → call the lab → retest wisely → it may be real"],
["bug","Pre-analytical: misidentification, <span class='k'>drawn from the infusion arm</span>, hemolysis, clotting, delay, wrong tube or order of draw"],
["bug","Tubes: <span class='k'>EDTA (lavender) for CBC, never for Ca or Mg</span>; citrate first; fluoride for glucose"],
["bug","Analytical interference: hemolysis, lipemia, icterus, heterophilic antibodies. Post-analytical: transcription, missed critical values"],
["do","Retest following Choosing Wisely and <span class='k'>minimum retesting intervals</span>, not by reflex. A real result may mean non-adherence or a true change"]]},
{n:"It's real: share it",tell:"Confirmed: Lincoln's home BP 150–160/90–93 over two months",l:["w5-results","w5-phe"],r:[
["do","<span class='k'>ABCDE</span>: Advance preparation, Build a therapeutic environment, Communicate well, Deal with reactions, Encourage and validate emotions"],
["tell","Explain what the numbers mean, the risk and what happens next; a <span class='k'>Framingham score</span> shows overall risk"],
["trap","The ex-wife calls for his results: <span class='k'>not without his consent</span>"],
["watch","A capable 15-year-old asking for contraception is owed confidentiality: <span class='k'>capacity, not age</span>"]]}
],foot:"A result you can't explain is a question for the lab, not a diagnosis. A tissue result moves you to 'A lump that might be cancer'."},

{id:"lump",title:"A lump that might be cancer",q:"What could it be, which test first, what does the report say, and how do you tell her?",
sum:["<b>Same pathway every time:</b> stable? → history → exam → differential (<span class='k'>VITAMIN C &amp; D</span>, filtered by age and sex, common vs zebra, danger, treatable) → investigations.",
"<b>Least invasive test that changes management first</b>; <span class='k'>CT only stages a proven cancer</span>.",
"<b>Malignant means one thing:</b> <span class='k'>invasion and spread</span>.",
"<b>Words matter:</b> say lump, mass, swelling or lesion, not 'tumour': patients hear cancer."],
br:[
{n:"History, exam, differential",tell:"A new breast lump",l:["w6-pathway","w6-lumps"],r:[
["do","Stable first (vitals, ABCs). <span class='k'>Urgent</span>: peau d'orange, spinal cord compression, SVC obstruction, hypercalcemia"],
["do","History: onset, change, pain, skin or nipple, cycle, family history. Exam: where, what, mobility, <span class='k'>nodes, the other breast</span>"],
["tell","Describe it: <span class='k'>size, shape, surface/borders, colour, consistency</span>"],
["tell","Breast VITAMIN C &amp; D: abscess (I), fat necrosis (T), fibroadenoma or cancer (N), cyst or fibrocystic change (C). Men: gynecomastia, rarely cancer"]]},
{n:"Benign or worrying?",tell:"Let the clues narrow the list",l:["w6-pathway"],r:[
["tell","Cyst: smooth, collapses when drained · fibrocystic: lumpy, <span class='k'>cyclical tenderness</span> · abscess: red, hot, tender, breastfeeding · fibroadenoma: single benign nodule"],
["watch","Enlarging, painless, <span class='k'>firm, irregular, fixed</span>, no cyclical change, breast or ovarian cancer in the family, B symptoms"],
["trap","<span class='k'>Cancer risk rises with age</span>, but young isn't safe: Kiaria, 34, 2 cm firm, irregular, fixed mass + maternal breast and ovarian cancer → malignancy first"]]},
{n:"Image it",tell:"Which scan, in which order?",l:["w6-diag2"],r:[
["test","Palpable lump or age &lt;30 → <span class='k'>ultrasound first</span> → mammography ± contrast or tomosynthesis"],
["test","MRI: high-risk screening and local staging. <span class='k'>CT only to stage after biopsy</span>"],
["watch","Dose: mammogram 0.4 mSv (7 weeks of background), chest CT 7 mSv (2 years), PET/CT 25 mSv (8 years). Contrast: allergic-like reaction, <span class='k'>AKI</span>, extravasation. ALARA"],
["trap","<span class='k'>No blood test types a breast mass</span>"]]},
{n:"Get tissue",tell:"Imaging is suspicious: which needle, and what to write",l:["w6-diag2","w6-pathrep"],r:[
["test","<span class='k'>Core</span>: tissue, ≥21 G, formalin; for breast cancer (shows invasion). <span class='k'>FNAB</span>: cells, ≤22 G, alcohol; nodes, the neck, a very ill patient"],
["do","The requisition is a <span class='k'>consultation</span>: clinical and imaging info, reason, differential, pitfalls, ancillary tests, <span class='k'>past cancer</span>. Garbage in, garbage out"],
["trap","Kiaria's node FNAB was negative but her sentinel node was positive: <span class='k'>a false negative</span>"]]},
{n:"Read the report",tell:"Diagnosis line, comment and synoptic report",l:["w6-neoplasia","w6-pathrep","w5-injury"],r:[
["tell","Cell of origin: <span class='k'>carcinoma</span> (squamous, adeno) · <span class='k'>sarcoma</span> · lymphoma, leukemia · melanoma"],
["tell","Ladder: metaplasia → dysplasia → <span class='k'>carcinoma in situ</span> (basement membrane intact) → invasive. Only invasion allows spread: local, lymphatic, hematogenous"],
["tell","<span class='k'>Grade</span> = how abnormal the cells look; <span class='k'>stage</span> = extent (TNM), from exam + imaging + pathology"],
["tell","Certainty code: <span class='k'>positive → suspicious → atypia, cannot exclude → atypia, favour reactive → negative</span>"],
["do","Phone the pathologist or take it to tumour board when the result is unusual or ambiguous, discordant, missing information, rare or urgent"],
["tell","ER, PR and HER2 are molecular pathology; a positive or close margin → re-excision and/or radiation"]]},
{n:"Is it inherited?",tell:"Young, a strong family history, Ashkenazi ancestry",l:["w6-genetics","w6-macro"],r:[
["tell","Sporadic (most) · familial (2–3× risk) · <span class='k'>hereditary ~10%</span>: a germline first hit in every cell, so cancers come early, multiply and cluster on one side"],
["tell","Proto-oncogene → oncogene: <span class='k'>one hit</span> (Ras, myc, HER2, EGFR). Tumour suppressor: <span class='k'>two hits</span> (p53, Rb, PTEN, BRCA)"],
["tell","BRCA1 (chr 17), BRCA2 (chr 13): AD, repair DNA breaks; breast ~70%, <span class='k'>ovarian 44% vs 17%</span>"],
["test","Report: pathogenic, likely pathogenic, <span class='k'>VUS</span>, likely benign, benign; a VUS doesn't change care. Kiaria: BRCA1 frameshift (pathogenic) + PALB2 VUS"],
["do","Counsel; test the affected relative first; don't test minors for adult-onset disease (except FAP); <span class='k'>the patient decides who is told</span> (family letter)"]]},
{n:"Tell her and plan",tell:"Diagnosis and stage in hand",l:["w6-pathrep","w6-neoplasia","w6-macro"],r:[
["do","Ask what she knows in her own words; gauge how much she wants; be honest; give an <span class='k'>approximate</span> prognosis (days, months, years)"],
["do","Plain words: high grade = aggressive, fast growing; say <span class='k'>'spread'</span>, not 'metastasized'"],
["tell","<span class='k'>Neoadjuvant and adjuvant are curative</span>; palliative improves symptoms, quality of life and survival but isn't"],
["tell","Local (surgery, ablation, radiation) or systemic (chemo, endocrine, <span class='k'>targeted</span> such as imatinib for BCR-ABL1, immunotherapy for PD-1/PD-L1)"],
["tell","Kiaria: 2 cm, grade 2, 1/2 nodes, ER+ PR+ HER2− → <span class='k'>stage II, 5-year survival 93%</span> (I 100, III 72, IV 22)"]]}
],foot:"Why it happened: 1 in 2 Canadians develop cancer; carcinogens are chemical, radiation and viral or microbial (HPV, HBV/HCV, EBV, H. pylori), and precursor lesions are the window for prevention and screening."},

{id:"confusion",title:"An older adult with confusion or memory change",q:"Is it delirium, depression or dementia, and what do you do while you find out?",
sum:["<b>'Memory problems' aren't dementia:</b> <span class='k'>think of the 3 Ds</span> (delirium, depression, dementia) first.",
"<b>Three questions:</b> subjective change? objective change on testing? function affected? <span class='k'>Subjective only = normal aging · + objective = MCI · + function = dementia</span>.",
"<b>Get collateral</b> when cognition or insight is poor; fix hearing (lower pitch, face them) and glasses first.",
"<b>Not just getting old:</b> memory loss fails Strehler's criteria, so look for disease."],
br:[
{n:"Delirium",tell:"Acute and fluctuating, inattentive: often in hospital",l:["w7-delirium","w7-cga"],r:[
["tell","DSM-5: <span class='k'>acute, fluctuating disturbance of attention and awareness</span> + another cognitive change, from a medical cause"],
["watch","Hyperactive only ~25%; <span class='k'>hypoactive is missed</span>. 30% of medical, 70% of ICU patients"],
["test","<span class='k'>4-AT</span>: &lt;2 minutes, no training (CGA template: MOTYB, then CAM)"],
["tell","Risk factors make the brain vulnerable (cognitive impairment, &gt;75, male, LTC, sensory loss, prior delirium); triggers tip it: <span class='k'>DIMES + 3 Ps</span> (pain, pee, poop)"],
["do","Treat every trigger; non-drug care is the mainstay: reorient, glasses and hearing aids, sleep, mobilize, hydrate, family, fewer psychoactive drugs"],
["trap","<span class='k'>No benzodiazepines first</span>; drugs for delirium aren't evidence based. Outcomes: death, institution, dementia"]]},
{n:"Depression",tell:"Slowed, withdrawn, somatic complaints, no sadness",l:["w7-mood","w5-anxiety"],r:[
["tell","Late-life depression hides: <span class='k'>cognitive and somatic complaints without sadness</span>, functional decline"],
["watch","Risks: <span class='k'>bereavement</span> (strongest), nursing home move, illness, prior depression, drugs (beta blockers, CCBs, steroids, benzodiazepines)"],
["test","PHQ-9 (cut-off 10) or <span class='k'>GDS</span> (self-rated yes/no; GDS-15 cut-off 6); <span class='k'>Cornell</span> (caregiver + patient) if dementia"],
["watch","Suicide: older white men, alone, prior attempt, alcohol, pain, illness, recent loss. <span class='k'>Always ask about safety</span>"],
["tell","Pseudodementia: 50% develop dementia within 5 years"]]},
{n:"Test cognition",tell:"Is there an objective change? Pick the test that fits",l:["w7-cogtest"],r:[
["test","<span class='k'>MoCA</span> /30, ~10 min, <span class='k'>≥26 normal</span>, +1 if ≤12 years of education; tests executive function and language, picks up MCI"],
["test","MMSE /30, &lt;24 abnormal, misses MCI · Mini-Cog: 3 words + clock (0 abnormal, 3 normal, 1–2 → clock) · RUDAS: least culture and language bias"],
["trap","MoCA rules: serial 7s scored independently; letter tap ≤1 error; fluency ≥11; <span class='k'>uncued recall only</span>"],
["trap","A screen shows an objective change; <span class='k'>it isn't a diagnosis</span>"]]},
{n:"MCI or dementia",tell:"Gradual decline over months to years: Doris, 83",l:["w7-cogdecline","w7-cga"],r:[
["tell","<span class='k'>MCI</span>: function preserved; 10%/year to dementia, &gt;50% stable or revert; no drugs: control BP, exercise, Mediterranean diet"],
["test","Labs for mimics: <span class='k'>CBC, TSH, electrolytes, calcium, glucose, B12</span>; review drugs (anticholinergics, sedatives, alcohol)"],
["test","Image if <span class='k'>BRAIN</span>: bleeding risk, rapid or young (&lt;60, &lt;2 years), atypical, intracranial lesion (cancer, focal signs), NPH (gait, incontinence)"],
["test","Function: BADLs (DEATH) and IADLs (SHAFT), change from baseline. Doris scraped her car and paid the hydro bill twice"],
["tell","Lancet 2024: 14 modifiable factors, ~45% of dementia; hearing loss and LDL 7% each"]]},
{n:"Living with dementia",tell:"Diagnosis made: safety, caregiver, behaviour",l:["w7-cogdecline","w7-teams","w7-cga"],r:[
["do","Safety: driving, wandering, finances, abuse. Support the caregiver; plan early (POA, advance care plan)"],
["do","Drugs: cholinesterase inhibitors, NMDA antagonists"],
["do","BPSD: look for triggers, DICE, SSRIs; <span class='k'>antipsychotics last</span>"],
["do","Social worker (caregiver burden, respite), OT, Home Care, <span class='k'>Alzheimer Society</span> (First Link), day programs"],
["trap","Choosing Wisely: no feeding tubes in advanced dementia; no A1c &lt;7.5% with hypoglycemic drugs; don't treat asymptomatic bacteriuria"]]}
],foot:"Delirium is a sign that something is going on: an MI can present as confusion with no chest pain."},

{id:"falls",title:"An older adult who falls or is frail",q:"Is it aging or disease, why did they fall, and what keeps them safely at home?",
sum:["<b>Aging or disease?</b> Normal aging is <span class='k'>cumulative, progressive, universal, intrinsic, deleterious</span> (Strehler); fail one → look for disease.",
"<b>Homeostenosis:</b> reserve shrinks; aging raises fall risk a little, <span class='k'>disease on top raises it a lot</span>.",
"<b>Never write 'mechanical fall':</b> falls are multifactorial, intrinsic and extrinsic.",
"<b>Geriatric 5Ms:</b> Mind, Mobility, Medications, Multicomplexity, <span class='k'>Matters most</span>."],
br:[
{n:"Normal aging or not?",tell:"A finding in an older adult",l:["w7-aging"],r:[
["tell","Normal: presbycusis, osteopenia, diastolic dysfunction, cataracts, nocturia, lower maximum HR, weaker vaccine response"],
["trap","<span class='k'>Not normal: hypertension, osteoporosis, incontinence</span>, macular degeneration, COPD, peripheral neuropathy, memory loss"],
["watch","Ageism → under-reporting and under-treatment"],
["do","Healthy aging: no smoking, Mediterranean diet, <span class='k'>BMI 24–30</span>, 150 min/week aerobic + resistance twice a week, 7–8 h sleep, social engagement"]]},
{n:"Frail",tell:"Weak, slow, losing weight: low reserve",l:["w7-frailty","w7-cga"],r:[
["tell","Frailty = <span class='k'>decreased reserve and resistance to stressors</span>; not age, not comorbidity (≥2 diseases), not disability"],
["test","Weakness, weight loss, fatigue, inactivity, sarcopenia, <span class='k'>gait &lt;1 m/s</span>. Clinical Frailty Scale (1–9) screens and grades"],
["test","BADLs (DEATH) and IADLs (SHAFT): independent, assisted or dependent? Changed from baseline?"],
["do","Prevent: exercise, avoid immobility, Mediterranean diet, protein, CGA"],
["watch","Outcomes: falls, hospitalization, dependency, death, poor surgical outcomes"]]},
{n:"Sick but atypical",tell:"A fall, delirium, incontinence or functional decline",l:["w7-frailty","w7-aging"],r:[
["watch","Frail patients present with a <span class='k'>geriatric syndrome</span>: falls, delirium, weakness, incontinence, functional decline, weight loss"],
["watch","MI → abdominal pain, delirium, functional decline · rapid AF → falls, fatigue · hyperthyroidism → <span class='k'>apathy</span>"],
["do","Keep an open mind for <span class='k'>sepsis, stroke and MI</span>"],
["trap","Infection can come without fever or pus; <span class='k'>fever is always serious</span>"]]},
{n:"The fall",tell:"Mr. Fall, 83, found at the curb",l:["w7-frailty","w7-cga"],r:[
["tell","<span class='k'>30–40% over 65, 50% over 80</span> and in LTC fall each year; 5th cause of death over 65"],
["do","Intrinsic: balance, weakness, chronic illness, vision, cognition. Extrinsic: <span class='k'>medications</span>, alcohol, lighting, carpets, stairs, pets, weather"],
["do","Ask: falls in 12 months, before/during/after, injuries, <span class='k'>syncope</span>, new medications, gait aid; get collateral"],
["test","Examine <span class='k'>orthostatic vitals (0, 1, 3 min)</span> and gait (TUG)"]]},
{n:"Dizzy on standing",tell:"Orthostatic drop, dehydration, nocturia",l:["w7-aging","w5-bp","w5-fluids","w8-life"],r:[
["tell","<span class='k'>Baroreceptors</span> (aortic arch, carotid sinus) adjust HR and TPR to hold MAP = CO × TPR"],
["watch","With age: baroreceptors less responsive, <span class='k'>less thirst</span>, less ADH sensitivity, poorer urine concentration → dehydration, orthostatic hypotension, nocturia"],
["tell","Low volume calls on ADH and thirst, and renin → angiotensin II → aldosterone; the kidney <span class='k'>prevents further loss but cannot replace volume</span>"],
["bug","Older adults are more sensitive to central depressants (benzodiazepines, opioids, antipsychotics): <span class='k'>sedation, falls, delirium</span>"]]},
{n:"New weakness",tell:"A side, or both legs, gave out",l:["w7-neuro","w5-nervous"],r:[
["do","Describe → <span class='k'>localize</span> → differential → investigate"],
["test","<span class='k'>UMN</span> (brain, cord): spasticity, hyperreflexia, Babinski. <span class='k'>LMN</span> (anterior horn cell outward): atrophy, low reflexes, fasciculations"],
["tell","Hemi + face → brain · hemi, no face → cord · 4 limbs → cervical cord · eyes + swallowing → NMJ · proximal → muscle. Cord ends at <span class='k'>L1</span>"],
["tell","The reflex arc runs through the spinal nerve (dorsal root sensory, ventral root motor) and bypasses the brain"],
["tell","Incoordination without weakness → cerebellum; parkinsonism or chorea → basal ganglia"],
["tell","Time course: <span class='k'>hyperacute = stroke</span>, migraine, trauma; subacute adds tumour and toxic; chronic = degenerative, hereditary"]]},
{n:"Keep them at home",tell:"Who helps, and what matters most",l:["w7-teams","w7-cga"],r:[
["do","Social history = <span class='k'>who</span> helps (living alone → nursing home; stairs → longer stay); functional history = <span class='k'>what</span> they need help with"],
["do","OT (home, driving) · PT (falls, gait aid) · pharmacist (medication review) · dietitian (protein) · SLP (words, swallowing) · social worker (caregiver, planning)"],
["do","Home Care (Ontario Health atHome): <span class='k'>referral by anyone</span>, OHIP-funded services, LTC applications; day programs; driving assessment"],
["tell","A full CGA prevents deaths and nursing home admission"]]}
],foot:"Medications are the extrinsic cause you can change most easily: review the list as in 'A drug problem'."},

{id:"prescribe",title:"Choosing and dosing a drug",q:"What's the problem, which drug suits this patient, how much, how often, and how will you know it works?",
sum:["<b>Pharmacodynamics</b> = what the drug does to the body; <b>pharmacokinetics</b> = what the body does to the drug.",
"<b>WHO 6 steps:</b> define the problem → objective with the patient → choose a standard treatment and check it suits <i>this</i> patient → write it → inform and warn → monitor and stop. Prescribing 4 adds cost and tools.",
"<b>Four tests:</b> <span class='k'>safe, effective, suitable, economical</span>.",
"<b>Patients aren't average:</b> genetics, race, sex, age, kidney and liver disease and interactions, mostly acting through PK."],
br:[
{n:"Choose and write it",tell:"A defensible diagnosis and a measurable objective",l:["w8-rx1","w8-rx4","w8-intro"],r:[
["do","Step 1 is a <span class='k'>problem, not a drug request</span>; the objective is set with the patient and measurable; non-drug therapy counts"],
["do","Personal drugs (P-drugs) filtered by <span class='k'>STEPS</span>: safety, tolerability, effectiveness, price, simplicity"],
["test","Does it suit this patient? Comorbidity, other drugs, pregnancy, kidney and liver function, allergy"],
["do","Drug, strength, dose, route, frequency, duration or quantity, refills. <span class='k'>Generic name</span> plus the exact salt and release form (metoprolol tartrate vs succinate); <span class='k'>no risky abbreviations</span>, units written out"],
["do","Use interaction checkers, guidelines and calculators rather than memory"]]},
{n:"Read the dose-response",tell:"How little drug, and how big an effect?",l:["w8-pd"],r:[
["tell","<span class='k'>Potency = EC50</span> (how far left); <span class='k'>efficacy = Emax</span> (how high); affinity = Kd (lower = tighter). Potent isn't necessarily useful"],
["tell","Full agonist = maximum. <span class='k'>Partial</span>: lower ceiling, and an antagonist when a full agonist is present (buprenorphine vs morphine)"],
["tell","<span class='k'>Competitive</span> antagonist: curve shifts right, Emax unchanged, surmountable. <span class='k'>Non-competitive</span>: Emax falls"],
["tell","<span class='k'>Therapeutic index = TD50/ED50</span>. Onset by receptor family: ion channel ms → GPCR s → enzyme-linked s–min → nuclear h"],
["watch","Repeated dosing can fade the response: <span class='k'>tolerance</span> (gradual) or <span class='k'>tachyphylaxis</span> (within a few doses)"]]},
{n:"Pick the route",tell:"Will enough free drug reach the target?",l:["w8-pk","w5-systems"],r:[
["tell","<span class='k'>Bioavailability (F)</span> = fraction reaching the circulation unchanged; IV = 100%"],
["tell","All gut venous blood goes through the <span class='k'>portal system to the liver</span>, so oral drugs meet first-pass metabolism; IV, sublingual, transdermal and inhaled routes avoid it"],
["tell","Absorption: surface area, blood flow, lipid solubility, pH and ionisation, formulation, food, transporters"],
["tell","Only <span class='k'>free drug</span> acts: albumin and alpha-1 acid glycoprotein bind it; fat stores lipophilic drugs; blood-brain and placental barriers exclude others"],
["tell","Phase I (CYPs; <span class='k'>CYP3A4 the largest share</span>) then phase II conjugation; <span class='k'>prodrugs</span> need it. Kidney filters, secretes, reabsorbs; enterohepatic recycling prolongs exposure"]]},
{n:"Dose in time",tell:"How much, how often, how long until it works",l:["w8-clinpk","w8-pk"],r:[
["tell","Curve: Cmax, Tmax; onset = crossing the MEC; therapeutic range between the MEC and the toxic concentration"],
["tell","<span class='k'>t½ = 0.693 × Vd / CL</span>, independent of dose; 5 half-lives remove ~97%. <span class='k'>Dosing rate = target concentration × CL</span>"],
["do","<span class='k'>Steady state in 3–5 half-lives whatever the dose</span>; a bigger dose gives a higher plateau, not a faster one. Need it sooner: <span class='k'>loading dose = target concentration × Vd</span> (amiodarone t½ ~60 days)"],
["test","Narrow window (heparin, warfarin, digoxin, phenytoin) → titrate and monitor troughs. Wide (aspirin, penicillin) → standard dose"],
["watch","First-order = constant fraction (a half-life); <span class='k'>zero-order</span> = constant amount, saturated (ethanol, phenytoin, high-dose aspirin)"]]},
{n:"Adjust for this patient",tell:"Kidney, liver, genes, sex, race",l:["w8-rx3"],r:[
["tell","Six causes, two mechanisms: does it change the concentration (PK) or the response (PD)?"],
["tell","Warfarin: <span class='k'>16-fold dose range</span>, INR 2–3; <span class='k'>VKORC1 = PD</span>, <span class='k'>CYP2C9*2/*3 = PK</span> (up to 18% of people)"],
["tell","Kidney: stage CKD by GFR; penicillin clearance is proportional to creatinine clearance. Liver: Child-Turcotte-Pugh"],
["trap","Race is an imprecise proxy: tacrolimus (CYP3A5) known; rosuvastatin 40 mg contraindicated in Asian patients"],
["tell","Women: <span class='k'>2× adverse event risk</span>; zolpidem 5 mg"]]},
{n:"Old or very young",tell:"Either end of life",l:["w8-life","w8-rx3"],r:[
["tell","Older: less water and lean mass, more fat, lower albumin, less phase I, lower GFR; <span class='k'>a normal creatinine can hide a low GFR</span>. Diazepam t½ ≈ age in hours"],
["do","<span class='k'>Start low, go slow, but go</span>; one change at a time; review the whole list, including OTC drugs, herbals and creams"],
["tell","Children aren't small adults: higher gastric pH, high skin surface area to weight, more body water, low albumin; <span class='k'>neonates are slow metabolisers</span>; early-childhood clearance per kg exceeds adult (U-shape)"],
["watch","Chloramphenicol → grey baby (UGT2B7) · aspirin → Reye · tetracycline → dental staining · <span class='k'>codeine (CYP2D6 prodrug) → infant deaths</span>"]]}
],foot:"Information and warnings are part of the prescription: risk in absolute numbers, when to expect an effect, a sick-day plan, and when you'll follow up."},

{id:"adverse",title:"A drug problem: harm, interaction or not taking it",q:"Was the harm predictable, did another drug cause it, is the list itself the problem, or is the patient not taking it?",
sum:["<b>Type A (85–90%):</b> known pharmacology, predictable, <span class='k'>dose-dependent</span>. <b>Type B:</b> unpredictable, usually immune or idiosyncratic.",
"<b>A new symptom may be a drug effect</b>: suspect the first drug before adding another.",
"<b>About 50%</b> of long-term medication is <span class='k'>not taken as prescribed</span>.",
"<b>Causes:</b> physician (diagnosis, drug, dose), patient (adherence, self-medication, genetics), pharmacological (interactions), drug-related (counterfeit, substandard, contaminated)."],
br:[
{n:"Predictable harm",tell:"Too much of a known effect: bleeding on warfarin",l:["w8-rx2","w8-pd"],r:[
["tell","<span class='k'>On-target</span> = too much of the intended action (warfarin bleeding). <span class='k'>Off-target</span> = another receptor (beta blocker bronchoconstriction)"],
["test","Judge the dose against the margin of safety (therapeutic index)"],
["watch","Dose-dependent, so ask what raised the level: an interaction, or kidney or liver disease"]]},
{n:"Unpredictable reaction",tell:"Rash, anaphylaxis or haemolysis out of proportion to the dose",l:["w8-rx2","w7-cga"],r:[
["tell","Hypersensitivity: <span class='k'>Type I IgE = true allergy</span>, immediate; document it. Types II–IV are delayed, often rashes"],
["tell","Pseudoallergic (direct cell activation); idiosyncratic (primaquine haemolysis)"],
["trap","<span class='k'>Allergy (immune) vs intolerance</span> (GI upset, delirium): record which it is"]]},
{n:"Another drug or food did it",tell:"Something was started, stopped or added",l:["w8-rx2","w8-rx3","w8-pk"],r:[
["tell","PK: absorption (pH, motility, <span class='k'>chelation</span>) or elimination (inhibition, induction, transporters, organ failure)"],
["watch","<span class='k'>Inhibition raises levels → toxicity; induction lowers them → failure</span>; both reverse for prodrugs"],
["bug","<span class='k'>Grapefruit inhibits intestinal CYP3A4</span> (oral drugs only, one serving, 3 days); St John's wort induces it. Felodipine + erythromycin AUC +250%; simvastatin + rifampin −87%"],
["tell","PD: additive (thiazide + beta blocker), synergistic (ampicillin + gentamicin), antagonistic (naloxone; haloperidol vs levodopa); antithrombotics <span class='k'>more than additive</span> for GI bleeding"],
["tell","DDIs cause <span class='k'>30% of ADEs</span> and 1 in 20 elderly admissions. Not all are harmful: ritonavir boosts nirmatrelvir"]]},
{n:"The list is the problem",tell:"An older adult on many drugs: Doris, 82",l:["w8-life","w8-rx4"],r:[
["tell","Polypharmacy = 5+ drugs; <span class='k'>problematic</span> when drugs lack an indication, duplicate, treat another drug's effect, or now carry more risk than benefit"],
["watch","<span class='k'>Prescribing cascade</span>: NSAID → BP rises → CCB → oedema → diuretic. Question the first drug"],
["bug","Doris: an NSAID with an ACE inhibitor in an older kidney; paroxetine (anticholinergic) against donepezil; codeine (CYP2D6 prodrug); calcium carbonate chelates alendronate"],
["do","<span class='k'>Deprescribe</span>: one drug at a time, taper where withdrawal is expected, monitor, document why so it isn't restarted"],
["trap","Barriers: awareness, inertia, self-efficacy, feasibility"]]},
{n:"Not taking it",tell:"BP still high, refills late",l:["w8-rx4","w7-cga"],r:[
["tell","<span class='k'>Intentional</span> (side effects, beliefs, cost) or <span class='k'>unintentional</span> (forgetting, complexity, dexterity)"],
["test","Ask 'How many days in the last week did you miss a dose?'; bring all bottles and count pills; check the pharmacist's refill records"],
["watch","Cost-related underuse usually goes <span class='k'>unreported (about two thirds)</span>; check coverage (ODB under 25, over 65, LTC, home care)"],
["do","Simplify (once daily, combination products, blister packs), share decisions, use plain language and written plans, keep continuity"],
["do","Give risk in <span class='k'>absolute numbers</span>: about 1 in 15 get a dry cough on lisinopril; name angioedema and what to do"]]}
],foot:"New drugs carry unknowns: more than 10% of newly marketed drugs later get a black box warning or are withdrawn, so prefer a personal drug you know well."}
];
