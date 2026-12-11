/* ============ WEEK 12 — LYMPH NODES, LYMPHOMA, MYELOMA & CANCER TREATMENT ============ */
BK.weeks.push({
n:12, title:"Lymphoma, Myeloma & Cancer Treatment",
blurb:"Work up a lump or a mediastinal mass, get tissue and read it, stage and treat lymphoma, recognise myeloma, and learn how chemo, targeted drugs and radiation kill cancer.",
groups:[
{name:"1 · A lump or a mass", lectures:[
{id:"w12-lad", title:"Approach to Lymphadenopathy", who:"Dr. Cheryl Foster", y:3, mins:8,
big:"Most enlarged nodes are reactive and go away; your job is to find the cause from the site, the story and the feel of the node, and to biopsy the ones with red flags or that won't settle.",
los:["List the differential diagnosis of lymphadenopathy","List and interpret pertinent history and physical examination findings in a patient with lymphadenopathy","List and interpret initial investigations, including laboratory and imaging studies","Determine whether there is an indication for a biopsy"],
secs:[
{t:"What counts as lymphadenopathy", lo:[1], y:"M", h:`
<p class="why">Sets your prior: in primary care, a big node is almost never cancer.</p>
<p>Lymph nodes are filters packed with lymphocytes that sample lymph for infection. Lymphoid tissue peaks in <b>adolescence</b>, which is why kids have so many palpable nodes. In adults, nodes are <span class="k">not normally palpable except in the inguinal region</span>.</p>
<p><b>Lymphadenopathy</b> = a node that is abnormal in <b>size or character</b>. Describe the pattern:</p>
<table class="tbl"><tr><th>Pattern</th><th>Meaning</th></tr>
<tr><td>Isolated</td><td>A single node</td></tr>
<tr><td>Localized</td><td>One anatomic area</td></tr>
<tr><td>Generalized</td><td><span class="k">More than one anatomic area</span>: think systemic disease (infection, autoimmune, lymphoma/leukemia)</td></tr></table>
<p>In primary care, <span class="k">&gt;98% of enlarged nodes are non-malignant</span>, most have a non-specific cause, and benign causes are more likely the younger the patient.</p>
`},
{t:"Differential: VITAMIN C", lo:[1], y:"H", h:`
<p class="why">The lecture's framework for the differential. Use it so you don't jump straight to lymphoma.</p>
<table class="tbl"><tr><th>Category</th><th>Examples</th></tr>
<tr><td><b>V</b>ascular</td><td>(listed for completeness)</td></tr>
<tr><td><b>I</b>nfectious</td><td>Bacterial (staph/strep, cat scratch), viral (EBV, CMV, HIV, hepatitis), <b>mycobacterial</b> (TB), fungal, protozoal (toxoplasmosis), spirochetal (syphilis, Lyme)</td></tr>
<tr><td><b>T</b>rauma</td><td>Local injury</td></tr>
<tr><td><b>A</b>utoimmune</td><td>SLE, RA, autoimmune lymphoproliferative disease; also sarcoidosis</td></tr>
<tr><td><b>M</b>etabolic</td><td>Addison's disease (also hyperthyroidism)</td></tr>
<tr><td><b>I</b>atrogenic</td><td><b>Drug reaction</b>, serum sickness</td></tr>
<tr><td><b>N</b>eoplasm</td><td><span class="k">Lymphoma, leukemia, metastatic solid tumour</span></td></tr>
<tr><td><b>C</b>ongenital</td><td>Lipid storage diseases, hemophagocytic lymphohistiocytosis (HLH)</td></tr></table>
<p><b>Generalized</b> lymphadenopathy, common causes: leukemia/lymphoma, solid tumour, post-transplant lymphoproliferative disorder; sarcoidosis, SLE, RA, dermatomyositis, scleroderma; mycobacteria, syphilis, staph/strep, HIV, hepatitis, EBV, CMV, cryptococcus, histoplasmosis.</p>
<p><b>Drugs</b> that cause lymphadenopathy: the anticonvulsants (<span class="k">phenytoin</span>, phenobarbital, carbamazepine), sulfonamides, allopurinol, penicillin, cephalosporins, isoniazid, hydralazine, atenolol, aspirin, tetracycline. Always take a medication history.</p>
<p class="small">Recognise only: Castleman disease, Kikuchi disease, Kawasaki disease, amyloidosis, bartonella.</p>
`},
{t:"Location points to the cause", lo:[1,2], y:"H", h:`
<p class="why">Each node group drains a region. Know the drainage and you know where to look for the source.</p>
<table class="tbl"><tr><th>Site</th><th>Drains</th><th>Think</th></tr>
<tr><td>Cervical (anterior, posterior, submandibular)</td><td>Scalp, mouth, pharynx, neck</td><td>Infection (EBV, pharyngitis, tonsillitis, TB); lymphoma; head and neck squamous cell carcinoma</td></tr>
<tr><td><b>Supraclavicular</b></td><td>Chest, abdomen</td><td><span class="k">Malignancy until proven otherwise</span>: intra-thoracic or intra-abdominal cancer (<b>Virchow's node</b>)</td></tr>
<tr><td>Mediastinal</td><td>Lungs, mediastinum</td><td>TB, sarcoidosis, primary or secondary malignancy</td></tr>
<tr><td>Axillary</td><td>Breast, arm, chest wall</td><td>Breast carcinoma, melanoma, arm infection (cat scratch)</td></tr>
<tr><td>Epitrochlear</td><td>Ulnar forearm and hand</td><td><span class="k">Secondary syphilis</span>, local infection, lymphoma</td></tr>
<tr><td>Inguinal</td><td>Leg, external genitalia, anal canal</td><td>Leg infection, STI; squamous cell cancer of penis, vulva or anus</td></tr></table>
<p class="small">Virchow's node is classically the <i>left</i> supraclavicular node, where the thoracic duct drains (standard teaching). The slide drawings also flag infraclavicular nodes as highly suspicious for lymphoma.</p>
`},
{t:"History and physical", lo:[2], y:"H", h:`
<p class="why">First ask whether the lump is a node at all, then use the story and the feel of it to sort reactive from sinister.</p>
<p><b>Is it really a node?</b> Does the location make sense? Mimics: lipoma, cyst, papilloma, hematoma, hemangioma, fibroma, fibroadenoma.</p>
<div class="cmp"><div><h5>History</h5><ul>
<li>Timing, duration, chronicity</li>
<li><span class="k">Constitutional (B) symptoms</span>: weight loss, fever, night sweats</li>
<li>Infectious exposures: cat scratches, tick bites, travel, TB contacts, sick contacts</li>
<li>Rash, joint or muscle pain (autoimmune)</li>
<li>Medications, smoking, sexual history</li>
<li>Family history of cancer or connective tissue disease</li></ul></div>
<div><h5>Physical exam</h5><ul>
<li><b>Location</b> and <b>size</b></li>
<li><b>Character</b>: hard or rubbery, tender or not, <span class="k">mobile or fixed</span>, matted</li>
<li>Signs of infection in the <b>drainage area</b>; fever</li>
<li>Cachexia, tonsils and pharynx</li>
<li>Rash, arthritis, mouth ulcers</li>
<li><b>Spleen and liver</b>; breast exam and DRE</li></ul></div></div>
<p>Tender, mobile nodes suggest inflammation. <b>Hard, fixed, matted, painless</b> nodes suggest cancer (hard = carcinoma; rubbery = classic for lymphoma).</p>
`},
{t:"Red flags for malignancy", lo:[2,4], y:"H", h:`
<p class="why">Any of these moves the patient off the "watch it" path and toward a biopsy.</p>
<ul>
<li><span class="k">Systemic symptoms</span>: fever &gt;1 week, fatigue, night sweats, weight loss &gt;10% of body weight</li>
<li><span class="k">Supraclavicular nodes</span></li>
<li><b>Generalized</b> lymphadenopathy</li>
<li><span class="k">Fixed, non-tender, matted nodes</span> without another explanation</li>
<li>Non-tender node <b>≥2 cm</b> that is growing or doesn't resolve after <b>2 weeks of antibiotics</b> (node &gt;1 cm from the newborn period in infants)</li>
<li>Abnormal CXR (mediastinal mass, hilar adenopathy); dyspnea</li>
<li>Abnormal CBC (blasts, cytopenias)</li>
<li>No ear, nose or throat symptoms to explain it</li>
<li>ESR or CRP that stays high or keeps rising</li></ul>
<p class="small">This list comes from the slide on concerning features in children; the adult algorithm uses the same core flags (B symptoms, supraclavicular, generalized, fixed/matted, abnormal CXR, dyspnea).</p>
`},
{t:"Work-up algorithm and when to biopsy", lo:[3,4], y:"H", h:`
<p class="why">The decision tree from the lecture: you'll be asked "what next?" at one of these branches.</p>
<ol class="steps">
<li><b>Obvious cause</b> (skin infection, pharyngitis) → treat it, ± referral.</li>
<li><b>Likely benign and self-limited</b> (viral or bacterial lymphadenitis) → <span class="k">observe for 2 weeks</span> (often with a course of antibiotics). Resolved → no further work-up.</li>
<li><b>Persistent</b>, failed antibiotics, or node present &gt;4–6 weeks → broaden the differential (cat scratch, mono, autoimmune, TB, STI) and order tests: CBC with differential, ESR/CRP, monospot, EBV/CMV serology, <i>Bartonella</i>, toxoplasma, ANA, PPD (TB skin test), STI testing by risk. A diagnostic result → treat.</li>
<li><b>Suspicious for malignancy</b> (red flags) → CBC with differential, LDH, uric acid; chest X-ray and ultrasound.</li>
<li>Abnormal or non-diagnostic results → <span class="k">biopsy</span>. <b>Excisional (surgical) biopsy</b> is preferred; core needle or FNA in specific cases.</li></ol>
<p><b>Send the tissue for:</b> <span class="k">histopathology, flow cytometry</span>, Gram stain and AFB, routine and fungal cultures. One sample answers "lymphoma, TB or bacterial?" at once.</p>
<p><b>Imaging:</b> ultrasound first (no radiation); CT or CXR for deeper disease. See Classification and Diagnostic Testing for Lymphoma for FNA vs core vs excisional.</p>
`},
{t:"Children", lo:[2,3], y:"M", h:`
<p>Lymphadenopathy in children is <span class="k">common</span>: about 41% of kids aged 2–5 and up to 90% of those aged 4–8 have palpable nodes. The approach is the same, but the bar for worry is higher.</p>
<p><b>Ultrasound</b> is the imaging of choice in children: no ionizing radiation, widely available, no sedation needed.</p>
<p class="small">Slide discrepancy: one slide says ultrasound is the modality of choice "in children &gt;14 years", but the algorithm says to <i>consider CT instead of ultrasound in children &gt;14</i>. Read it as: ultrasound for younger children; CT may be used in older teens.</p>
`},
{t:"Case: the ED nurse with a neck lump", lo:[1,2,3,4], y:"M", h:`
<div class="case"><b>28M</b>, 3-week left neck lump, no URTI symptoms, 2 months of poor appetite, 4 kg weight loss, fevers and sweats. Works as an <b>ED nurse</b>; moved from <b>India</b> at 12. Exam: T 37.8 °C, 3 × 3 cm firm rubbery <b>posterior cervical</b> mass with overlying erythema, non-tender; no other nodes, no hepatosplenomegaly.</div>
<p><b>Step 1:</b> 10 days of amoxicillin-clavulanate, CBC (Hgb 115, otherwise normal), CXR, neck ultrasound (confirms 3 × 3 cm mass), follow-up in 2 weeks.</p>
<p><b>Step 2:</b> no change after antibiotics → <b>ultrasound-guided aspirate and core biopsy</b> for histopathology, flow and culture → <span class="k">granulomas, AFB-positive</span> = <b>tuberculous lymphadenitis</b>.</p>
<p>Lesson: B symptoms plus a rubbery node look like lymphoma, but TB risk (endemic country, health-care worker) belongs high on the list. That's why you send biopsy tissue for culture and AFB, not just pathology.</p>
`}
],
rr:["Adult nodes normally palpable only in the groin; >98% of enlarged nodes in primary care are benign.","Isolated (1 node) vs localized (1 area) vs generalized (>1 area, think systemic).","VITAMIN C: vascular, infectious, trauma, autoimmune, metabolic, iatrogenic (drugs: phenytoin, allopurinol, sulfa, penicillin), neoplasm, congenital.","Site: supraclavicular = malignancy (Virchow's); epitrochlear = secondary syphilis; axillary = breast, melanoma; inguinal = leg infection, STI, anogenital SCC.","Red flags: B symptoms (fever >1 wk, sweats, >10% weight loss), supraclavicular, generalized, fixed/matted/non-tender, ≥2 cm not resolving after 2 wk antibiotics, abnormal CXR or CBC, rising ESR/CRP.","Likely benign → observe 2 weeks. Persistent >4–6 weeks or failed antibiotics → serology, CBC, ESR/CRP, PPD. Suspicious → CBC, LDH, uric acid, CXR, US → biopsy.","Biopsy: excisional preferred; send for histology, flow cytometry, Gram/AFB and cultures.","Children: nodes are common (up to 90% aged 4–8); ultrasound first."],
cards:[["In adults, which lymph nodes are normally palpable?","Inguinal nodes only."],["Proportion of enlarged nodes in primary care that are benign?","More than 98%."],["Define generalized lymphadenopathy.","Enlarged nodes in more than one anatomic area."],["Mnemonic for the lymphadenopathy differential?","VITAMIN C: vascular, infectious, trauma, autoimmune, metabolic, iatrogenic, neoplasm, congenital."],["Name three drugs that cause lymphadenopathy.","Phenytoin (and other anticonvulsants), allopurinol, sulfonamides, penicillin, cephalosporins, isoniazid, hydralazine."],["Why is a supraclavicular node worrying?","It drains the chest and abdomen: malignancy until proven otherwise (Virchow's node)."],["Epitrochlear node: classic cause?","Secondary syphilis (also local hand/forearm infection)."],["Axillary node: which cancers?","Breast carcinoma and melanoma."],["Which node features suggest malignancy?","Hard or rubbery, fixed, matted, non-tender, ≥2 cm, supraclavicular or generalized."],["Definition of significant weight loss as a B symptom?","More than 10% of body weight."],["Likely benign node: what next?","Observe for 2 weeks; no work-up if it resolves."],["When does a persistent node need more work-up?","Failed or partial antibiotic response, or present more than 4–6 weeks."],["Initial bloodwork when malignancy is suspected?","CBC with differential, LDH, uric acid (plus CXR and ultrasound)."],["Preferred biopsy for suspected lymphoma?","Excisional (surgical) biopsy."],["What should a node biopsy be sent for?","Histopathology, flow cytometry, Gram stain and AFB, routine and fungal cultures."],["Imaging of choice for a node in a young child, and why?","Ultrasound: no radiation, available, no sedation."],["28-year-old ED nurse from India, B symptoms, rubbery neck node, biopsy shows granulomas and AFB. Diagnosis?","Tuberculous lymphadenitis."]]},

{id:"w12-mediastinal", title:"Approach to Mediastinal Mass", who:"Dr. Hyra Sapru", y:3, mins:7,
big:"Locate the mass (anterior, middle or posterior), use age and speed of onset to rank the 5 Ts, look for compression (SVC, airway), then get tissue the least invasive way.",
los:["List the differential diagnosis for an anterior mediastinal mass","List and interpret critical history and physical examination findings in a patient with a mediastinal mass","List and interpret relevant laboratory and imaging investigations, and the indication for a biopsy","Explain the possible complications of a large mediastinal mass","Construct an effective initial management plan"],
secs:[
{t:"Compartments and what lives in them", lo:[1], y:"M", h:`
<p class="why">The compartment gives you the differential, because each one holds different organs.</p>
<p>The mediastinum is the space between the lungs: thoracic inlet above, diaphragm below, sternum in front, spine behind, pleura on each side. On CT it splits into three compartments (ITMIG model: prevascular, visceral, paravertebral).</p>
<table class="tbl"><tr><th>Compartment</th><th>Contents</th></tr>
<tr><td><b>Anterior</b> (sternum to pericardium)</td><td><span class="k">Thymus</span>, lymph nodes, internal thoracic arteries, fat, connective tissue</td></tr>
<tr><td><b>Middle</b></td><td>Heart and pericardium, ascending aorta, pulmonary trunk, SVC/IVC, pulmonary veins, phrenic and recurrent laryngeal nerves, lymph nodes</td></tr>
<tr><td><b>Posterior</b></td><td>Esophagus, descending aorta, vagus nerves, azygos system, thoracic duct, <b>sympathetic trunk</b></td></tr></table>
`},
{t:"Differential by compartment: the 5 Ts", lo:[1], y:"H", h:`
<p class="why">"Don't forget the 5 Ts" is the take-home line.</p>
<table class="tbl"><tr><th>Compartment</th><th>Differential</th></tr>
<tr><td><b>Anterior: 5 Ts</b></td><td><span class="k">Thymoma, "Terrible" lymphoma, Teratoma / germ cell tumour, Thyroid (substernal goitre), Thoracic aorta</span>. Uncommon: parathyroid adenoma, hemangioma, lipoma, liposarcoma, fibroma, fibrosarcoma</td></tr>
<tr><td><b>Middle</b></td><td>Lymphadenopathy (lymphoma, sarcoid, metastatic lung cancer), benign cysts (bronchogenic, pericardial, enteric; 20%), esophageal tumours, vascular masses</td></tr>
<tr><td><b>Posterior</b></td><td>Neurogenic tumours, meningoceles, thoracic spine lesions</td></tr></table>
<p><b>Age matters</b> (epidemiology charts): in teens and adults <span class="k">under 40, lymphoma</span> (Hodgkin and non-Hodgkin) dominates, with germ cell tumours in young men; <span class="k">over 40, thymoma</span> is the most common anterior mass. In children: lymphoblastic lymphoma, Hodgkin, teratoma, thymic lesions.</p>
`},
{t:"History: speed of onset and mass effect", lo:[2], y:"H", h:`
<p class="why">How fast symptoms came on narrows the 5 Ts before any test.</p>
<p>Malignant lesions are more likely to cause symptoms. Many masses are found by accident until they press on something.</p>
<table class="tbl"><tr><th>Onset</th><th>Think</th></tr>
<tr><td><b>Days</b> (rapid)</td><td><span class="k">Lymphoblastic lymphoma</span>, non-seminomatous germ cell tumour</td></tr>
<tr><td><b>Months</b></td><td>Lymphoma (HL, NHL), seminoma</td></tr>
<tr><td><b>Years</b> or none</td><td>Thymoma, teratoma</td></tr></table>
<p><b>Mass effects:</b> cough, stridor, hemoptysis, dyspnea, chest pain, dysphagia, hoarseness (recurrent laryngeal nerve), lightheadedness, headache.</p>
<p><b>Systemic effects:</b> B symptoms (fever, night sweats, weight loss) in lymphoma; paraneoplastic syndromes, classically <span class="k">myasthenia gravis with thymoma</span>.</p>
`},
{t:"Physical exam and complications of a big mass", lo:[2,4], y:"H", h:`
<p class="why">A large anterior mass can kill by squeezing the SVC, airway or heart. These are the findings to hunt for.</p>
<ul><li><b>Vitals:</b> BP in both arms (aortic aneurysm), pulsus paradoxus (pericardial effusion), hypotension (tamponade or cardiac compression)</li>
<li>Neck mass, lymphadenopathy, splenomegaly, <b>scrotal mass</b> (germ cell tumour)</li></ul>
<table class="tbl"><tr><th>Complication</th><th>What you see</th></tr>
<tr><td><b>SVC obstruction</b></td><td><span class="k">Swelling of the face, neck and upper chest; distended collateral veins on the chest</span>; dyspnea, cough. Less often dysphagia, headache, stridor</td></tr>
<tr><td><b>Pemberton sign</b></td><td>Patient raises both arms against the sides of the head; after about 1 minute the <span class="k">face becomes congested and cyanotic</span> with respiratory distress. Means pressure at the thoracic inlet</td></tr>
<tr><td><b>Horner syndrome</b></td><td>Sympathetic trunk damage: <span class="k">miosis, partial ptosis, anhidrosis</span> (± enophthalmos) on the same side. Not specific (e.g. Pancoast tumour)</td></tr>
<tr><td><b>Airway compression</b></td><td>Stridor, dyspnea, worse lying flat</td></tr>
<tr><td><b>Cardiac compression / tamponade</b></td><td>Hypotension, pulsus paradoxus</td></tr></table>
<p class="small">The lecture's cartoon shows a large anterior mass compressing structures when the patient lies flat. Standard teaching: these patients can lose their airway when supine or sedated, so get the least invasive biopsy under local anesthetic where possible.</p>
`},
{t:"Investigations: markers, imaging, biopsy", lo:[3], y:"H", h:`
<p class="why">Tumour markers can make the diagnosis without a biopsy in germ cell tumours; lymphoma always needs tissue.</p>
<table class="tbl"><tr><th>Marker</th><th>Points to</th></tr>
<tr><td>Anti-acetylcholine receptor antibody</td><td>Thymoma (especially with myasthenia gravis)</td></tr>
<tr><td><span class="k">AFP</span></td><td>Non-seminomatous germ cell tumour (60–80%)</td></tr>
<tr><td><span class="k">β-hCG</span></td><td>Germ cell tumours (10% of seminomas, 30–50% of non-seminomatous)</td></tr>
<tr><td><span class="k">LDH</span></td><td>Lymphoma; also non-seminomatous germ cell tumour (less specific)</td></tr></table>
<p><b>Imaging</b></p>
<ul><li><b>CXR:</b> <span class="k">widened mediastinum = &gt;6 cm on upright PA or &gt;8 cm on supine AP</span>. Differential: aortic aneurysm, dissection, unfolding, mediastinal mass.</li>
<li><b>CT chest with IV contrast</b>: the next test after an abnormal CXR. Lung metastases suggest germ cell tumour; widespread lymphadenopathy suggests lymphoma.</li>
<li><b>MRI</b>: compression vs invasion. <b>PET/CT</b> if lymphoma suspected. <b>Scrotal ultrasound</b> if germ cell tumour. <b>Technetium scan</b> for ectopic thyroid or substernal goitre.</li></ul>
<p><b>Biopsy:</b> not needed for a simple cyst or aneurysm. <span class="k">Always biopsy suspected lymphoma</span>. Suspected thymoma can go straight to resection. Send tissue for pathology and <b>flow cytometry</b>. Methods: percutaneous, endobronchial, or surgical (anterior mediastinotomy / Chamberlain procedure, cervical mediastinoscopy, VATS). Choose the <b>least invasive</b> site, e.g. an accessible neck node.</p>
`},
{t:"Initial management plan (the case)", lo:[4,5], y:"M", h:`
<div class="case"><b>24F</b> with a right neck lump, dyspnea and chest discomfort. CXR: large mediastinal mass. CT: huge mass collapsing the right upper lobe, compressing the lower trachea and right main bronchus, encasing the brachiocephalic and carotid arteries, extending into the neck.</div>
<ol class="steps">
<li><b>Admit</b> and assess for airway, SVC and cardiac compression.</li>
<li>Tumour markers (AFP, β-hCG, LDH) to look for a germ cell tumour.</li>
<li><span class="k">Least invasive biopsy</span>: the right neck node → classical Hodgkin lymphoma, <b>nodular sclerosis</b> subtype (the classic young woman with an anterior mediastinal mass).</li>
<li><b>PET/CT</b> for staging.</li>
<li>Transfer to hematology for <b>curative</b> treatment (see Approach to Lymphoma).</li></ol>
`}
],
rr:["Mediastinum: anterior (thymus, nodes), middle (heart, great vessels, nodes), posterior (esophagus, sympathetic chain, nerves).","Anterior mass = 5 Ts: thymoma, terrible lymphoma, teratoma/germ cell, thyroid, thoracic aorta.","Age: <40 → lymphoma (germ cell in young men); >40 → thymoma.","Onset: days = lymphoblastic lymphoma, NSGCT; months = HL/NHL, seminoma; years = thymoma, teratoma.","Thymoma ↔ myasthenia gravis (anti-AChR). AFP = NSGCT; β-hCG = germ cell; LDH = lymphoma.","SVC obstruction: face/neck/upper chest swelling + chest collaterals; Pemberton sign = facial plethora with arms raised.","Horner: miosis, ptosis, anhidrosis (sympathetic trunk).","Widened mediastinum: >6 cm PA, >8 cm AP supine. Next test: CT chest with IV contrast; PET/CT if lymphoma.","Biopsy suspected lymphoma (least invasive site); skip for simple cyst/aneurysm; thymoma can go straight to resection."],
cards:[["Contents of the anterior mediastinum?","Thymus, lymph nodes, internal thoracic arteries, fat and connective tissue."],["The 5 Ts of an anterior mediastinal mass?","Thymoma, terrible lymphoma, teratoma/germ cell tumour, thyroid, thoracic aorta."],["Posterior mediastinal mass differential?","Neurogenic tumours, meningoceles, thoracic spine lesions."],["Most common anterior mass under age 40? Over 40?","Under 40: lymphoma. Over 40: thymoma."],["Mediastinal mass with symptoms over days: two causes?","Lymphoblastic lymphoma, non-seminomatous germ cell tumour."],["Slow-growing (years) mediastinal masses?","Thymoma and teratoma."],["Paraneoplastic syndrome linked to thymoma?","Myasthenia gravis."],["Features of SVC obstruction?","Swelling of face, neck and upper chest, dilated chest wall collateral veins, dyspnea, cough."],["Describe a positive Pemberton sign.","Arms raised to the sides of the head → facial congestion, cyanosis and respiratory distress after about 1 minute."],["Horner syndrome triad?","Miosis, partial ptosis, anhidrosis (ipsilateral)."],["Which tumour marker suggests a non-seminomatous germ cell tumour?","AFP (also β-hCG)."],["Widened mediastinum on CXR?","More than 6 cm on upright PA or more than 8 cm on supine AP."],["Next imaging after an abnormal CXR showing a mediastinal mass?","CT chest with IV contrast."],["Which mediastinal masses don't need a biopsy?","Simple cyst or aneurysm; suspected thymoma may go straight to resection."],["Young woman, neck node + anterior mediastinal mass: most likely biopsy result?","Classical Hodgkin lymphoma, nodular sclerosis subtype."],["Why check BP in both arms?","To look for an aortic aneurysm."]]}
]},
{name:"2 · Lymphoma", lectures:[
{id:"w12-lymphclass", title:"Classification and Diagnostic Testing for Lymphoma", who:"Dr. Nikhil Sangle", y:3, mins:10,
big:"Lymphomas are sorted by cell type, maturity, size and pattern; Hodgkin is the odd one out (few malignant cells in a sea of inflammation, invisible to flow), and the right tissue sample plus IHC, flow and FISH pins down the subtype.",
los:["Understand the concept of classifying lymphomas into different categories","Summarize the major differences between Hodgkin and non-Hodgkin lymphomas","Compare and contrast the three procedures used to sample a lymph node","Discuss the advantages and disadvantages of the lab tests used to diagnose lymphoma"],
secs:[
{t:"How lymphomas are classified", lo:[1], y:"M", h:`
<p class="why">Every lymphoma name is shorthand for these features, so learn the axes, not the list.</p>
<p>First split: <b>Hodgkin</b> vs <b>non-Hodgkin</b>. There are <span class="k">&gt;50 subtypes of NHL</span>, sorted by:</p>
<table class="tbl"><tr><th>Axis</th><th>Options</th></tr>
<tr><td>Cell type</td><td><span class="k">B, T or NK</span> (most are B)</td></tr>
<tr><td>Maturity</td><td>Mature ("lympho<b>cytic</b>") vs immature ("lympho<b>blastic</b>")</td></tr>
<tr><td>Cell size</td><td>Small vs large</td></tr>
<tr><td>Architecture</td><td><b>Follicular</b> (nodules) vs <b>diffuse</b> (sheets)</td></tr>
<tr><td>Cell of origin</td><td>Germinal (follicle) centre, mantle zone, marginal zone</td></tr>
<tr><td>Behaviour</td><td>Indolent, aggressive, very aggressive</td></tr>
<tr><td>Cytogenetics</td><td>t(8;14), t(11;14), t(14;18)</td></tr></table>
<p class="small">Standard pairings (not spelled out on the slide): t(8;14) = Burkitt (<i>MYC</i>), t(11;14) = mantle cell (cyclin D1), t(14;18) = follicular (<i>BCL2</i>).</p>
`},
{t:"Hodgkin lymphoma: Reed-Sternberg cells and the subtypes", lo:[1,2], y:"H", h:`
<p class="why">Hodgkin is defined by one cell. Know what it looks like, its CD markers, and why flow cytometry misses it.</p>
<p>The <span class="k">Reed-Sternberg (RS) cell</span> is the malignant cell: large, binucleate, "<b>owl-eye</b>" nucleoli. It's of <b>B-cell (germinal centre) origin</b>.</p>
<ul><li>Almost all <b>nodal</b>; mostly <b>young adults</b>; spreads <span class="k">contiguously</span> (node to next node).</li>
<li>RS cells are <b>few</b> and sit in a large <b>inflammatory background</b> (eosinophils, small lymphocytes, plasma cells).</li>
<li>RS cells don't express light chains, and there are too few of them, so <span class="k">flow cytometry is normal</span>. Diagnosis needs tissue histology + IHC.</li></ul>
<table class="tbl"><tr><th></th><th>Classical HL (95%)</th><th>Nodular lymphocyte predominant HL (5%)</th></tr>
<tr><td>Malignant cell</td><td>RS cell (owl-eye); lacunar cells</td><td>LP cell: "<b>popcorn</b>" cell</td></tr>
<tr><td>Markers</td><td><span class="k">CD15+, CD30+; CD20−, CD45−</span></td><td><span class="k">CD20+, CD45+; CD15−, CD30−</span> (the opposite)</td></tr>
<tr><td>EBV</td><td>10–40% (nodular sclerosis)</td><td>Not associated</td></tr>
<tr><td>Where</td><td>Often mediastinum</td><td>Peripheral nodes, rarely mediastinum</td></tr>
<tr><td>Behaviour</td><td>Curable</td><td>Indolent, excellent prognosis, mostly early stage without B symptoms; rarely transforms to large B-cell lymphoma</td></tr></table>
<p><b>Classical HL subtypes:</b> <span class="k">nodular sclerosis</span> (~70% of all HL: younger adults, <b>mediastinal mass</b>, mostly stage I–II, excellent prognosis; collagen bands divide the node into nodules), mixed cellularity, lymphocyte rich, lymphocyte depleted.</p>
`},
{t:"Three NHLs to know", lo:[1], y:"M", h:`
<table class="tbl"><tr><th>Lymphoma</th><th>Key facts</th></tr>
<tr><td><b>Diffuse large B-cell (DLBCL)</b></td><td><span class="k">Most common NHL (~50%)</span>; <b>aggressive</b>; elderly but also children; nodal or extranodal. Painless, rapidly enlarging mass, often B symptoms; 25% present stage I–II. <span class="k">Rapidly fatal if untreated</span>. Histology: architecture lost, large nuclei with nucleoli, many mitoses, necrosis. Germinal centre B-cell-like (GCB) type has a better prognosis than activated B-cell-like (ABC)</td></tr>
<tr><td><b>Small lymphocytic lymphoma / CLL</b></td><td>Same disease: SLL in nodes, CLL when in blood. 3–4% of adult lymphomas, 30% of leukemias. B-cell, older adults, nodes + marrow + spleen; <b>indolent</b>. Smudge cells on the smear</td></tr>
<tr><td><b>Follicular lymphoma</b></td><td>Indolent; follicular pattern of small cells; CD10+ (see the table below and Approach to Lymphoma)</td></tr>
<tr><td><b>Burkitt lymphoma</b></td><td>Very aggressive; "<b>starry sky</b>"; Ki-67 ~100%; <i>MYC</i> rearranged</td></tr></table>
`},
{t:"HL vs NHL: the big comparison", lo:[2], y:"H", h:`
<p class="why">Objective 2, and the most testable table in the lecture.</p>
<table class="tbl"><tr><th></th><th>Classical Hodgkin</th><th>Non-Hodgkin</th></tr>
<tr><td>Site</td><td><span class="k">Nodal</span> (extranodal rare)</td><td>Nodal or extranodal</td></tr>
<tr><td>Spread</td><td><span class="k">Contiguous</span></td><td>Contiguous or non-contiguous</td></tr>
<tr><td>Treatment</td><td>All treated, <span class="k">aim to cure</span></td><td>Some low-grade not treated; some incurable</td></tr>
<tr><td>Cell</td><td>B (germinal centre), all mature</td><td>B, T or NK; mature or immature</td></tr>
<tr><td>Histology</td><td>RS cells in inflammatory background</td><td>No RS cells, no inflammatory background</td></tr>
<tr><td>Clonality</td><td>No monoclonal pattern on flow or IHC</td><td><span class="k">Monoclonal on flow</span></td></tr>
<tr><td>Cytogenetics</td><td>No specific abnormality</td><td>Some have specific translocations</td></tr>
<tr><td>Age</td><td>Mostly younger</td><td>Mostly older</td></tr></table>
`},
{t:"Getting tissue: FNA vs core vs excisional", lo:[3], y:"H", h:`
<p class="why">Lymphoma subtyping needs node architecture and enough cells for extra tests. That's why excision is the gold standard.</p>
<table class="tbl"><tr><th></th><th>Fine needle aspiration (FNA)</th><th>Core needle biopsy</th><th>Excisional biopsy</th></tr>
<tr><td>Pros</td><td>Easy, no surgeon or OR, least invasive, cheapest, minimal prep, low complication risk, fast</td><td>Middle ground; done by radiologists; good with a 16–18 gauge needle plus flow cytometry</td><td><span class="k">Always representative</span>; shows architecture and cell size; detects transformation and focal disease; plenty of tissue for every test</td></tr>
<tr><td>Cons</td><td>False negatives; too little for flow/cytogenetics/molecular; <span class="k">no architecture → can't subclassify</span>; misses transformation or composite lymphoma; can't separate benign from low-grade without flow</td><td>Limited to the tissue sampled; <span class="k">may be too small</span> for cytogenetics and molecular tests</td><td>Needs a surgeon, maybe OR and a bed; expensive; not for very sick patients; complications; impossible in some critical locations</td></tr></table>
<p>Clinical rule (Approach to Lymphoma): <span class="k">excisional &gt; core &gt;&gt;&gt; needle</span>.</p>
`},
{t:"Lab tests: IHC, flow and FISH", lo:[4], y:"H", h:`
<p class="why">Each test answers a different question. Know what each can and can't do.</p>
<p>Start with an <b>H&amp;E</b> section to see architecture. Then the three ancillary tests. Cells carry marker proteins called <b>CDs</b> (clusters of differentiation); labelled antibodies find them.</p>
<ul><li><b>B-cell markers:</b> <span class="k">CD19, CD20, CD79a</span>. <b>T-cell markers:</b> <span class="k">CD3, CD5, CD7</span> (helper CD4, cytotoxic CD8). In a normal node, CD20 lights up the follicles and CD3 the paracortex.</li></ul>
<table class="tbl"><tr><th>Test</th><th>How</th><th>Strengths</th><th>Limits</th></tr>
<tr><td><b>Immunohistochemistry</b></td><td>Antibody + coloured dye on a tissue section, read under a microscope</td><td>Keeps the <b>architecture</b>; shows which cells carry the marker (e.g. RS cells CD30+)</td><td>A few markers per slide; slower; doesn't prove clonality well</td></tr>
<tr><td><b>Flow cytometry</b></td><td>Cell suspension (blood, marrow, aspirate, minced tissue) + fluorescent antibodies past a laser, one cell at a time</td><td>Fast; many markers per cell; cell size and granularity; <span class="k">proves clonality</span>; also for leukemia, myeloma, PNH, CLL prognosis and minimal residual disease</td><td>Needs fresh cells; no architecture; <span class="k">can't detect Hodgkin</span></td></tr>
<tr><td><b>FISH</b></td><td>Fluorescent DNA probes for a specific rearrangement</td><td>Diagnosis and prognosis, e.g. <span class="k"><i>MYC</i> break-apart probe for suspected Burkitt</span></td><td>Only answers the question you ask (one probe, one abnormality)</td></tr></table>
<p><b>How flow tells benign from malignant</b></p>
<div class="cmp"><div><h5>Benign (reactive)</h5><ul><li>Mix of B and T cells</li><li><span class="k">Polyclonal</span> B cells: kappa:lambda about 1–5:1</li><li>No aberrant or lost CDs</li></ul></div>
<div><h5>Non-Hodgkin lymphoma</h5><ul><li>Mostly B-cell</li><li><span class="k">Monoclonal: only kappa or only lambda</span></li><li>Aberrant markers, e.g. <b>CD5</b> (a T marker) on B-CLL cells</li><li>Lost markers (T-cell lymphomas often lose CD7 or CD5)</li></ul></div></div>
<p class="small">The strengths and limits column summarises the slides plus standard context. The lecturer says you aren't expected to interpret the stain or flow images themselves.</p>
`},
{t:"The CD5 / CD10 table for B-cell lymphomas", lo:[1,4], y:"M", h:`
<p class="why">Shown three times in the lecture: two markers sort the common B-cell lymphomas.</p>
<table class="tbl"><tr><th>Lymphoma</th><th>CD5</th><th>CD10 / BCL6</th><th>Other clue</th></tr>
<tr><td>SLL / CLL</td><td>+</td><td>−</td><td><span class="k">CD23+</span></td></tr>
<tr><td>Mantle cell</td><td>+</td><td>−</td><td><span class="k">Cyclin D1+</span></td></tr>
<tr><td>Follicular</td><td>−</td><td>+</td><td>Follicular pattern of small cells</td></tr>
<tr><td>DLBCL</td><td>−</td><td>+</td><td>Diffuse pattern of large cells</td></tr>
<tr><td>Burkitt</td><td>−</td><td>+</td><td>BCL2−, Ki-67 ~100%, <i>MYC</i> rearranged</td></tr>
<tr><td>Marginal zone</td><td>−</td><td>−</td><td>Monocytoid appearance</td></tr>
<tr><td>Lymphoplasmacytic</td><td>−</td><td>−</td><td>Lab clues (high IgM)</td></tr></table>
<p>CD5 normally marks T cells; CD10/BCL6 normally marks germinal-centre B cells. So <b>CD5+ B cells</b> = SLL/CLL or mantle cell; <b>CD10+</b> = germinal-centre lymphomas (follicular, DLBCL, Burkitt).</p>
`}
],
rr:["NHL: >50 subtypes sorted by B/T/NK, mature vs blastic, small vs large, follicular vs diffuse, cytogenetics (t(8;14), t(11;14), t(14;18)).","HL: Reed-Sternberg 'owl-eye' cell (B origin), few in an inflammatory background, nodal, young, contiguous spread, flow normal.","Classical HL (95%): CD15+, CD30+, CD20−, CD45−; nodular sclerosis ~70%, mediastinal mass, young. NLPHL (5%): popcorn cells, CD20+, CD45+, CD15−, CD30−, no EBV.","DLBCL: most common NHL (~50%), aggressive, fatal untreated; GCB better than ABC. SLL/CLL: indolent, CD5+ CD23+.","HL vs NHL: nodal vs any site; contiguous vs not; all cured vs some watched; polyclonal vs monoclonal; young vs old.","Sampling: FNA (no architecture, can't subtype) < core (may be too small) < excisional (gold standard).","IHC keeps architecture; flow proves clonality (kappa or lambda only; aberrant CD5) but misses HL; FISH finds rearrangements (MYC in Burkitt).","CD5+CD10−: CLL (CD23+), mantle (cyclin D1+). CD5−CD10+: follicular, DLBCL, Burkitt."],
cards:[["How many NHL subtypes are there?","More than 50."],["Name four ways NHL is classified.","Cell type (B/T/NK), maturity (mature vs blastic), size (small vs large), pattern (follicular vs diffuse), cytogenetics."],["Malignant cell of classical Hodgkin lymphoma?","Reed-Sternberg cell (binucleate, owl-eye), B-cell origin."],["Why is flow cytometry normal in Hodgkin lymphoma?","RS cells are few and don't express light chains."],["CD profile of classical HL Reed-Sternberg cells?","CD15+ and CD30+; CD20− and CD45−."],["CD profile of NLPHL LP (popcorn) cells?","CD20+ and CD45+; CD15− and CD30−."],["Most common subtype of Hodgkin lymphoma?","Nodular sclerosis (~70%): young adults, mediastinal mass."],["How does Hodgkin lymphoma spread?","Contiguously, node to adjacent node."],["Most common NHL?","Diffuse large B-cell lymphoma (~50%)."],["Which DLBCL immunophenotype has the better prognosis?","Germinal centre B-cell-like (GCB) over activated B-cell-like (ABC)."],["SLL vs CLL?","Same disease: SLL in nodes, CLL when in the blood."],["Main disadvantage of FNA for lymphoma?","No nodal architecture, so it can't subclassify (plus false negatives, too few cells)."],["Gold-standard biopsy for lymphoma and why?","Excisional: always representative, shows architecture, enough tissue for all tests."],["Common B-cell markers?","CD19, CD20, CD79a."],["Common T-cell markers?","CD3, CD5, CD7."],["How does flow cytometry show a B-cell lymphoma is malignant?","Monoclonal light chain (only kappa or only lambda), aberrant CDs (e.g. CD5), lost CDs."],["Normal kappa:lambda ratio in a reactive node?","About 1–5:1 (polyclonal)."],["Which T-cell marker is aberrantly expressed on CLL cells?","CD5."],["CD5+ CD10− B-cell lymphoma with cyclin D1?","Mantle cell lymphoma."],["CD5+ CD23+ B-cell lymphoma?","SLL/CLL."],["Starry-sky pattern, Ki-67 ~100%: which test confirms?","FISH for MYC rearrangement (Burkitt lymphoma)."],["Advantage of IHC over flow?","It preserves tissue architecture and shows which cells express the marker."]]},

{id:"w12-lymphoma", title:"Approach to Lymphoma", who:"Dr. Joy Mangel", y:3, mins:12,
big:"Biopsy to name the subtype, stage it with PET/CT (Ann Arbor), score the risk, then decide: curable lymphomas (HL, DLBCL) get treated now with cure as the goal; indolent ones (follicular) are watched until they cause symptoms.",
los:["Distinguish the clinical presentations of Hodgkin and non-Hodgkin lymphoma","Describe the clinical work-up of patients with lymphoma","Describe the Ann Arbor staging system","List the prognostic factors in patients with lymphoma","Outline the basic principles of treatment of various lymphomas"],
secs:[
{t:"How lymphoma presents", lo:[1], y:"H", h:`
<p class="why">You'll meet lymphoma as a lump, B symptoms, or symptoms from wherever the nodes are.</p>
<p>Lymphoma is a cancer of the immune system (nodes, spleen, lymphocytes), usually suspected when nodes stay enlarged. It's the <b>5th most common cancer</b> and the <b>2nd leading cause of cancer death at ages 15–34</b>.</p>
<p><span class="k">NHL &gt;&gt;&gt; HL</span>: Hodgkin is about <b>15%</b>. NHL has &gt;30 subtypes: B-cell 85–90%, T-cell 10–15%.</p>
<ul><li><span class="k">B symptoms: weight loss, fever, night sweats</span></li>
<li>Non-specific: fatigue, low energy, poor appetite</li>
<li>Enlarged nodes in neck, axilla or groin, single or multiple, <span class="k">typically painless</span></li>
<li>Symptoms by location: chest (dyspnea, cough, chest pain), abdomen (bloating, nausea, pain), marrow (infection, fatigue, bleeding from low counts)</li>
<li>Hodgkin extras to ask about: <span class="k">pruritus</span> and <span class="k">node pain after alcohol</span></li></ul>
<p>History: when the node appeared, how fast it grew, pain, B symptoms. Exam: full node exam (number, size, location, consistency, mobility, tenderness), liver, spleen, tonsils.</p>
`},
{t:"Hodgkin vs DLBCL vs follicular: three clinical pictures", lo:[1,5], y:"H", h:`
<p class="why">The three lymphomas this lecture builds its cases on. Learn them side by side.</p>
<table class="tbl"><tr><th></th><th>Hodgkin</th><th>DLBCL</th><th>Follicular</th></tr>
<tr><td>Who</td><td><span class="k">Young adults, median age 26</span>; M &gt; F</td><td>All ages</td><td>Older patients</td></tr>
<tr><td>Pace</td><td>Months</td><td><span class="k">Aggressive</span>; grows rapidly, needs urgent treatment</td><td><span class="k">Indolent</span>, slow growing</td></tr>
<tr><td>Picture</td><td>Nodes, often starting in the <b>neck</b>; mediastinal mass; spreads to <b>contiguous</b> nodes in a predictable pattern; ± B symptoms</td><td>Nodes + B symptoms</td><td>Nodes, splenomegaly, low counts; often <b>asymptomatic</b>; usually <b>stage III/IV</b> at diagnosis</td></tr>
<tr><td>Goal</td><td><b>Cure</b></td><td><b>Cure</b></td><td>Symptom relief (cure only if stage I)</td></tr></table>
`},
{t:"Diagnosis and staging work-up", lo:[2,3], y:"H", h:`
<p class="why">You must name the subtype (biopsy) and find every site of disease (stage) before choosing treatment.</p>
<p><b>Diagnosis needs a biopsy</b>, done by a surgeon or radiologist: <span class="k">excisional &gt; core &gt;&gt;&gt;&gt; needle</span>. The pathologist reports the exact subtype.</p>
<p><b>Staging and fitness work-up</b></p>
<ul><li><b>Blood:</b> CBC, chemistry, <span class="k">LDH</span>, <b>hepatitis B and C, HIV</b></li>
<li><b>Imaging:</b> <span class="k">PET or CT</span></li>
<li>± <b>bone marrow biopsy</b></li>
<li>± others if indicated: cardiac wall motion study, lumbar puncture, bone scan</li></ul>
<p class="small">Why these (standard context): rituximab can reactivate hepatitis B; doxorubicin is cardiotoxic, so heart function is checked first; some lymphomas spread to the CNS.</p>
<p><b>PET</b> is a <b>functional</b> scan: tumour cells take up FDG (radioactive glucose) faster than normal tissue, so active lymphoma lights up. Fused with CT it shows where.</p>
<p><b>Ann Arbor staging</b> (the diaphragm is the dividing line):</p>
<table class="tbl"><tr><th>Stage</th><th>Extent</th></tr>
<tr><td>I</td><td>One node region</td></tr>
<tr><td>II</td><td><span class="k">Two or more node regions on the same side of the diaphragm</span></td></tr>
<tr><td>III</td><td>Node regions on <span class="k">both sides of the diaphragm</span></td></tr>
<tr><td>IV</td><td><span class="k">Diffuse organ (extranodal) involvement</span>, e.g. liver, bone marrow</td></tr></table>
<p>Add <span class="k"><b>A</b> = no B symptoms; <b>B</b> = one or more B symptoms</span> (fever, night sweats, weight loss). <b>Bulky</b> = a mass &gt;10 cm (sometimes written "X", as in stage IIAX).</p>
<p class="small">The slide shows the stages as body diagrams; the wording above is the standard Ann Arbor definition.</p>
`},
{t:"Prognostic scores", lo:[4], y:"H", h:`
<p class="why">Each lymphoma has its own score. Know the mnemonic factors; the survival numbers are recognise-only.</p>
<table class="tbl"><tr><th>Lymphoma</th><th>Adverse factors</th><th>Use</th></tr>
<tr><td><b>DLBCL: IPI</b> ("APLES")</td><td><span class="k">Age &gt;60, Performance status (ECOG 2–4), LDH high, Extranodal sites &gt;1, Stage III/IV</span></td><td>0 = very good (92% 4-year survival), 1–2 = good (82%), 3–5 = poor (58%)</td></tr>
<tr><td><b>Follicular: FLIPI</b> ("NoLASH")</td><td><span class="k">Nodal areas &gt;4, LDH high, Age &gt;60, Stage III/IV, Hemoglobin &lt;120 g/L</span></td><td>0–1 low (71% 10-year), 2 intermediate (51%), 3–5 high (35%)</td></tr>
<tr><td><b>Early HL (stage I/II)</b></td><td><span class="k">High ESR, large mediastinal mass, ≥3 nodal regions, extranodal disease</span></td><td><b>Favourable</b> = none; <b>unfavourable</b> = ≥1. Decides how much chemo and radiation</td></tr>
<tr><td><b>Advanced HL (stage III/IV): IPS</b></td><td>Albumin &lt;40 g/L, Hb &lt;105 g/L, male, stage IV, age ≥45, WBC &gt;15 × 10⁹/L, lymphocytes &lt;0.6 × 10⁹/L</td><td>5-year survival falls from 89% (0 factors) to 56% (5–7)</td></tr></table>
`},
{t:"Treatment principles", lo:[5], y:"H", h:`
<p class="why">The key question is "is this lymphoma curable?" That decides whether you treat now or watch.</p>
<p><span class="k">All lymphomas are treatable; only some are curable.</span> Others go into remission but come back. <b>Remission ≠ cure.</b></p>
<p>Options: chemotherapy, radiation, immune therapies, stem cell transplant, combinations, <b>observation</b>. The choice depends on the <b>subtype</b> (curable? if not, symptomatic?), <b>stage</b>, and the patient's wishes and health.</p>
<ul>
<li><b>Chemotherapy</b>: the main treatment. Combination regimens given in cycles, named by acronyms (CHOP-R, ABVD, BR).</li>
<li><b>Radiation</b>: the oldest treatment; damages DNA; works <span class="k">only inside the radiation field</span>.</li>
<li><b>Immune therapy</b>: <span class="k">rituximab, a monoclonal antibody against CD20</span> on B-cell lymphoma cells. <b>Chemo + rituximab is standard for most B-cell lymphomas.</b></li>
<li><b>Chemo then radiation</b>: common in stage I/II.</li>
<li><b>Surgery</b>: for diagnosis (biopsy); otherwise little role.</li>
<li><span class="k">Watch and wait</span> for treatable-but-incurable, slow lymphomas: starting treatment before symptoms doesn't improve outcomes.</li></ul>
<table class="tbl"><tr><th>CHOP-R</th><th>Drug</th><th>Route / day</th></tr>
<tr><td>C</td><td>Cyclophosphamide</td><td>IV, day 1</td></tr>
<tr><td>H</td><td>(Hydroxy)daunorubicin = doxorubicin (Adriamycin)</td><td>IV, day 1</td></tr>
<tr><td>O</td><td>Oncovin = vincristine</td><td>IV, day 1</td></tr>
<tr><td>P</td><td>Prednisone</td><td>Oral, days 1–5</td></tr>
<tr><td>R</td><td>Rituximab</td><td>IV, day 1</td></tr></table>
<p>Repeated <span class="k">every 21 days</span>. How each drug works: see Pharmacological Treatment of Hematological Cancer.</p>
`},
{t:"Treatment by lymphoma", lo:[5], y:"H", h:`
<p class="why">The regimen table the cases test.</p>
<table class="tbl"><tr><th>Lymphoma and stage</th><th>Treatment</th><th>Outcome</th></tr>
<tr><td><b>HL early (I/II), favourable</b></td><td><span class="k">2 ABVD + 20 Gy</span> involved-field RT</td><td><span class="k">&gt;90% cure</span></td></tr>
<tr><td><b>HL early (I/II), unfavourable</b></td><td><span class="k">4 ABVD + 30 Gy</span> RT</td><td>&gt;90% cure</td></tr>
<tr><td><b>HL advanced (III/IV)</b></td><td>Full course: <span class="k">6 cycles (ABVD × 2 then AVD × 4)</span>; RT only if a PET-positive mass persists</td><td>60–80% cure</td></tr>
<tr><td><b>DLBCL stage I/II</b></td><td><span class="k">3 cycles CHOP-R + local RT</span></td><td>Aim: cure (highly chemo-sensitive)</td></tr>
<tr><td><b>DLBCL stage III/IV</b></td><td><span class="k">6 cycles CHOP-R</span></td><td>Aim: cure</td></tr>
<tr><td><b>Follicular stage I</b> (uncommon)</td><td>RT alone</td><td>Potentially curable</td></tr>
<tr><td><b>Follicular II–IV, asymptomatic</b></td><td><span class="k">Observation</span></td><td>Treatable, not curable</td></tr>
<tr><td><b>Follicular II–IV, symptomatic</b></td><td>6 cycles <b>BR</b> (bendamustine + rituximab), then <b>2 years of rituximab maintenance</b></td><td>Treatable, not curable</td></tr></table>
<p>HL choice depends on <b>stage</b> and <b>bulk</b> (mass &gt;10 cm), less on subtype. HL is highly responsive to both chemo and radiation; <b>ABVD</b> is standard first line. <b>CHOP-R</b> is standard first line for DLBCL.</p>
<p class="small">ABVD = doxorubicin (Adriamycin), bleomycin, vinblastine, dacarbazine; BR = bendamustine + rituximab (standard expansions, not spelled out on the slides). Radiation Oncology handles bulky early HL like advanced stage; see Principles of Radiation Oncology.</p>
`},
{t:"Three cases", lo:[1,2,3,4,5], y:"M", h:`
<div class="case"><b>Case 1: 28M</b>, left neck lump, dry cough, pressure-type chest pain. Rubbery nodes: left anterior cervical 3 × 3 cm, left supraclavicular 2 × 1 cm. CXR: large mediastinal mass. Excisional biopsy → <b>HL, nodular sclerosis</b>. PET/CT: left neck + 5 cm mediastinal mass, no organs, no B symptoms → <span class="k">stage IIA</span> → combined modality (short ABVD + RT).</div>
<div class="case"><b>Case 2: 64F</b>, abdominal pain, drenching night sweats; bilateral axillary nodes, large pelvic mass, right groin node with leg swelling, splenomegaly; Hb 105, LDH 500. Biopsy → <b>DLBCL</b>. Nodes above and below the diaphragm + night sweats, normal marrow → <span class="k">stage IIIB</span> → <b>6 cycles CHOP-R</b>. IPI: at least age &gt;60, high LDH and stage III = 3 factors → poor-risk group (58% 4-year survival).</div>
<div class="case"><b>Case 3: 72M</b>, neck lump for 6 months, feels fine; small 1–2 cm nodes in neck, axillae, groin; normal bloodwork. Biopsy → <b>follicular lymphoma</b>; PET: small nodes above and below the diaphragm → <span class="k">stage IIIA</span>, asymptomatic → <b>watch and wait</b>.</div>
`}
],
rr:["NHL >>> HL (HL ~15%). NHL: B 85–90%, T 10–15%. Lymphoma = 2nd leading cancer death age 15–34.","Present: painless nodes, B symptoms (fever, night sweats, weight loss), local mass effects, cytopenias. HL extras: pruritus, alcohol-induced node pain.","HL: young (median 26), neck → contiguous spread. DLBCL: aggressive, any age. Follicular: indolent, older, asymptomatic, stage III/IV.","Work-up: excisional biopsy; CBC, chemistry, LDH, HBV/HCV/HIV; PET/CT; ± marrow; ± echo/LP.","Ann Arbor: I one region; II ≥2 same side; III both sides of diaphragm; IV extranodal organs. A = no B symptoms, B = B symptoms. Bulky >10 cm.","IPI (DLBCL) APLES: age >60, ECOG 2–4, LDH, >1 extranodal, stage III/IV. FLIPI NoLASH: >4 nodal areas, LDH, age >60, stage III/IV, Hb <120.","Early HL unfavourable if any of: high ESR, large mediastinal mass, ≥3 regions, extranodal. Favourable 2 ABVD + 20 Gy; unfavourable 4 ABVD + 30 Gy (>90% cure). Advanced: ABVD ×2 + AVD ×4 (60–80% cure).","DLBCL: CHOP-R q21 days; I/II 3 cycles + RT; III/IV 6 cycles. Follicular: stage I RT; II–IV asymptomatic watch; symptomatic BR ×6 + 2 y rituximab.","Treatable ≠ curable; remission ≠ cure; watch and wait for indolent asymptomatic disease."],
cards:[["Which is more common, HL or NHL?","NHL by far (HL ~15% of lymphomas)."],["What are B symptoms?","Fever, drenching night sweats, weight loss."],["Two Hodgkin-specific symptoms to ask about?","Pruritus and lymph node pain after alcohol."],["Median age at diagnosis of Hodgkin lymphoma?","26."],["How does Hodgkin lymphoma spread?","Predictably to contiguous nodal sites."],["Biopsy preference for diagnosing lymphoma?","Excisional > core >>>> needle."],["Which viral tests are part of the lymphoma work-up?","Hepatitis B, hepatitis C, HIV."],["How does a PET scan detect lymphoma?","Tumour cells take up FDG (radioactive glucose) faster than normal tissue."],["Ann Arbor stage II?","Two or more node regions on the same side of the diaphragm."],["Ann Arbor stage III?","Node regions on both sides of the diaphragm."],["Ann Arbor stage IV?","Diffuse extranodal organ involvement (e.g. liver, marrow)."],["Meaning of suffix A vs B?","A = no B symptoms; B = at least one B symptom."],["Definition of bulky disease?","A tumour mass more than 10 cm."],["IPI factors for DLBCL (APLES)?","Age >60, ECOG 2–4, high LDH, >1 extranodal site, stage III/IV."],["FLIPI factors (NoLASH)?","Nodal areas >4, high LDH, age >60, stage III/IV, Hb <120 g/L."],["Four poor prognostic factors in early HL?","High ESR, large mediastinal mass, ≥3 nodal regions, extranodal disease."],["Early favourable HL treatment?","2 cycles ABVD + 20 Gy radiation (>90% cure)."],["Early unfavourable HL treatment?","4 cycles ABVD + 30 Gy radiation."],["Advanced HL treatment and cure rate?","6 cycles (ABVD ×2 then AVD ×4), RT if PET-positive residual; 60–80% cure."],["Spell out CHOP-R.","Cyclophosphamide, hydroxydaunorubicin (doxorubicin), Oncovin (vincristine), prednisone, rituximab."],["How often is CHOP-R given?","Every 21 days."],["DLBCL stage III/IV treatment?","6 cycles CHOP-R."],["Asymptomatic stage III follicular lymphoma: management?","Watch and wait (observation)."],["Symptomatic advanced follicular lymphoma treatment?","6 cycles BR, then 2 years rituximab maintenance."],["Target of rituximab?","CD20 on B cells."]]}
]},
{name:"3 · Plasma cells", lectures:[
{id:"w12-myeloma", title:"Multiple Myeloma and Other Plasma Cell Dyscrasias", who:"Dr. Martha L. Louzada", y:3, mins:11,
big:"One plasma cell clone fills the marrow and pours out a single antibody (the M-protein); myeloma is diagnosed when that clone causes organ damage (CRAB), and everything before that (MGUS, smoldering) is watched.",
los:["Describe the spectrum of plasma cell dyscrasias: MGUS, smoldering myeloma, multiple myeloma, plasma cell leukemia, solitary plasmacytoma, AL amyloidosis and POEMS syndrome","Describe the clinical features of multiple myeloma","Outline the essential investigations for multiple myeloma","Discuss the prognostic factors and prognosis of myeloma","Describe the complications of myeloma and their supportive therapy"],
secs:[
{t:"Plasma cells and the M-protein", lo:[1,2], y:"H", h:`
<p class="why">Every feature of myeloma comes from three things the clone does: it crowds the marrow, it eats bone, and it makes too much of one protein.</p>
<p>Plasma cells are mature B cells that make <b>immunoglobulins</b> (antibodies): heavy chain <b>G, A, D, M or E</b> plus a <b>kappa or lambda</b> light chain. In myeloma, a damaged plasma cell clones itself and makes one identical antibody: the <span class="k">M-protein</span> (monoclonal protein, paraprotein).</p>
<table class="tbl"><tr><th>What the clone does</th><th>Result</th></tr>
<tr><td>Fills the marrow, local inflammation</td><td><span class="k">Anemia</span> (also low WBC → infection, low platelets → bleeding)</td></tr>
<tr><td>Upsets osteoblast/osteoclast balance (RANKL, IL-6 drive osteoclasts)</td><td><span class="k">Lytic lesions, fractures, hypercalcemia</span></td></tr>
<tr><td>Floods the blood with M-protein (light chains)</td><td><span class="k">Acute kidney injury</span>; increased viscosity</td></tr>
<tr><td>Suppresses normal antibodies</td><td>Infections</td></tr></table>
<p><b>Epidemiology:</b> 1% of cancers, 13% of blood cancers, ~2000 Canadians a year. <span class="k">Median age 66</span> (10% under 50, 2% under 40). Men &gt; women; Black &gt; White.</p>
`},
{t:"The spectrum: MGUS to plasma cell leukemia", lo:[1], y:"H", h:`
<p class="why">Classic exam move: give you a patient's numbers and ask which stage of the spectrum it is.</p>
<p class="flow">Normal plasma cell → (genetic hits) → abnormal plasma cell → MGUS → smoldering myeloma → active myeloma → plasma cell leukemia</p>
<p><span class="k">All myeloma passes through MGUS, but not all MGUS becomes myeloma.</span></p>
<table class="tbl"><tr><th></th><th>MGUS</th><th>Smoldering myeloma</th><th>Overt myeloma</th><th>Plasma cell leukemia</th></tr>
<tr><td>Symptoms / CRAB</td><td>None</td><td>None</td><td><span class="k">Yes</span></td><td>Yes</td></tr>
<tr><td>Marrow plasma cells</td><td><span class="k">&lt;10%</span></td><td><span class="k">≥10%</span></td><td>≥10%</td><td>Plasma cells in blood (20%)</td></tr>
<tr><td>Risk of progression</td><td>~1%/year (0.5–2%)</td><td>10–20%/year (5–25%)</td><td>—</td><td>—</td></tr>
<tr><td>Management</td><td><span class="k">Monitor 1–2 times a year</span></td><td>Close follow-up every 3–6 months</td><td><span class="k">Therapy</span></td><td>High-dose combination chemo; emergency</td></tr></table>
<p class="small">The progression rates differ between slides (MGUS 0.5–2%/yr vs 1%/yr; smoldering 5–25%/yr vs 10–20%/yr); the ranges in brackets are from the earlier slides. Current IMWG criteria define plasma cell leukemia at ≥5% circulating plasma cells; the slide uses 20%.</p>
<table class="tbl"><tr><th>Other dyscrasia</th><th>Key point</th></tr>
<tr><td><b>Plasmacytoma</b></td><td>A "solid" plasma cell tumour. <span class="k">Solitary = good prognosis</span>; multiple = end-stage disease</td></tr>
<tr><td><b>Plasma cell leukemia</b></td><td>Very aggressive, medical emergency, genetically very abnormal, chemo-resistant, very poor prognosis</td></tr>
<tr><td><b>AL amyloidosis</b></td><td>The M-protein (light chain) becomes <span class="k">insoluble and deposits in organs</span>. Primary (idiopathic) or with myeloma</td></tr>
<tr><td><b>POEMS</b></td><td><span class="k">Polyneuropathy, Organomegaly, Endocrinopathy, M-protein, Skin changes</span>; primary or with myeloma</td></tr></table>
`},
{t:"Diagnosis: CRAB plus clone", lo:[2,3], y:"H", h:`
<p class="why">The diagnostic criteria. Learn the CRAB numbers.</p>
<p>Multiple myeloma =</p>
<ol class="steps"><li><span class="k">More than 10% monoclonal plasma cells</span> in the marrow</li>
<li>A <b>monoclonal protein</b> in serum or urine (absent in <b>non-secretory</b> myeloma, ~3%)</li>
<li>Organ damage, <b>CRAB</b>:</li></ol>
<table class="tbl"><tr><th>CRAB</th><th>Cut-off on the slide</th></tr>
<tr><td><b>C</b>alcium</td><td><span class="k">Hypercalcemia &gt;2.52 mmol/L</span></td></tr>
<tr><td><b>R</b>enal</td><td><span class="k">Creatinine &gt;175 µmol/L or CrCl &lt;40 mL/min</span></td></tr>
<tr><td><b>A</b>nemia</td><td><span class="k">Hb &lt;100 g/L or &gt;20 g/L below the patient's baseline</span></td></tr>
<tr><td><b>B</b>one</td><td>Lytic lesions or fractures on X-ray, CT, PET/CT or MRI</td></tr></table>
<p class="small">The slide's calcium cut-off (2.52 mmol/L) is the upper limit of normal in many labs; the IMWG criteria use &gt;2.75 mmol/L or &gt;0.25 mmol/L above the upper limit of normal. Use the slide value for this course.</p>
`},
{t:"Clinical features", lo:[2], y:"H", h:`
<p class="why">The typical patient is a man in his 60s–70s with back pain, anemia and a high creatinine.</p>
<ul>
<li><b>Fatigue</b>: mostly from <b>anemia</b>; also the disease itself, drugs, infections, mood</li>
<li><b>Infections</b>: weakened immune system (normal antibodies suppressed)</li>
<li><b>Bone pain</b>: bone thinning → osteoporosis, pain, fractures; <span class="k">spine is the most common site</span></li>
<li><b>Hypercalcemia</b> (calcium released from bone): thirst, nausea, vomiting, abdominal pain, frequent urination, confusion, even coma</li>
<li><b>Kidney injury</b>: M-protein and high calcium damage the kidneys; severe cases need dialysis</li>
<li><b>Neurological</b>: fractures can compress nerves or the spinal cord</li></ul>
<p><b>How patients actually present</b> (Kyle 2003, on the slide): M-protein in serum/urine <span class="k">97%</span>, anemia <span class="k">73%</span>, lytic lesions 66%, bone pain 58%, renal insufficiency 19%, hypercalcemia 13%, non-secretory 3%.</p>
`},
{t:"Investigations", lo:[3], y:"H", h:`
<p class="why">Prove there's a clone (protein + marrow), then look for damage (CBC, creatinine, calcium, bones).</p>
<div class="cmp"><div><h5>Blood and urine</h5><ul>
<li>CBC</li><li>Quantitative IgG, IgA, IgM (normal + M-protein together)</li>
<li><span class="k">Protein electrophoresis</span>, serum and urine (24-hour)</li>
<li><span class="k">Serum free light chains</span> (kappa, lambda, ratio)</li>
<li>Creatinine, calcium and albumin, LDH, liver tests, β2-microglobulin</li></ul></div>
<div><h5>Bone marrow and imaging</h5><ul>
<li>Morphology: <span class="k">plasma cells &lt;3% normal; &gt;10% likely myeloma</span></li>
<li>Flow cytometry (myeloma markers on plasma cells)</li>
<li>Cytogenetics / FISH (risk mutations)</li>
<li>Pathology (plasma cell infiltrate, amyloid)</li>
<li>Skeletal survey, CT, PET/CT or MRI for lytic lesions</li></ul></div></div>
<p><b>Protein electrophoresis</b> separates serum proteins by charge. Normal antibodies make a broad gamma hump; a clone makes a narrow <b>M-spike</b> in the gamma region. Immunofixation then names it (e.g. IgG kappa).</p>
<table class="tbl"><tr><th></th><th>Example 1</th><th>Example 2</th></tr>
<tr><td>Patient</td><td>75M, well</td><td>75M, dyspnea, fatigue, new back pain</td></tr>
<tr><td>M-protein</td><td>IgG kappa 3 g/L</td><td>IgG kappa 23 g/L; kappa 2500, lambda 5 (ratio 500)</td></tr>
<tr><td>CRAB</td><td>None (normal CBC, creatinine, calcium)</td><td><b>R</b> creatinine 324; <b>A</b> Hb 96 (baseline 132); <b>B</b> lytic skull/humeri, L4–L5 compression fractures; calcium 2.43 (normal)</td></tr>
<tr><td>Marrow</td><td>Normal</td><td>75% plasma cells</td></tr>
<tr><td>Diagnosis</td><td><span class="k">MGUS</span></td><td><span class="k">Multiple myeloma</span></td></tr></table>
`},
{t:"Prognosis: ISS, R-ISS and FISH", lo:[4], y:"H", h:`
<p class="why">Two blood tests (β2-microglobulin, albumin) plus FISH and LDH put a patient in a risk group.</p>
<table class="tbl"><tr><th>Stage</th><th>ISS (2005)</th><th>Revised ISS (R-ISS)</th></tr>
<tr><td>I</td><td>β2M &lt;3.5 and albumin ≥35 g/L (median OS ~60 months)</td><td>ISS 1 + standard-risk FISH + normal LDH</td></tr>
<tr><td>II</td><td>Neither I nor III (~40 months)</td><td>Not R-ISS I or III</td></tr>
<tr><td>III</td><td><span class="k">β2M ≥5.5</span> (~20 months)</td><td><span class="k">ISS 3 + high-risk FISH or high LDH</span></td></tr></table>
<p><b>High-risk FISH:</b> <span class="k">del(17p), t(4;14), t(14;16)</span>. Standard risk includes t(11;14). In the molecular model, median survival was 24.7 months (poor: t(4;14), t(14;16), del 17p), 42.3 (intermediate: del 13) and 51.0 (good: all others).</p>
<p>Example 2 again: β2M 6.5 → ISS 3; FISH t(4;14) and LDH 525 → <b>R-ISS III</b>.</p>
<p class="small">The slide gives β2M in mg/dL; the ISS uses <b>mg/L</b>. Survival figures are from older studies; modern therapy has improved them. The Durie-Salmon system is no longer used.</p>
`},
{t:"Complications and supportive care", lo:[5], y:"H", h:`
<p class="why">Treating the myeloma fixes most complications; supportive care covers the rest.</p>
<table class="tbl"><tr><th>Complication</th><th>Supportive therapy</th></tr>
<tr><td>Anemia</td><td>Anti-myeloma therapy; red cell transfusion; <b>erythropoietin</b> (subcutaneous)</td></tr>
<tr><td>Neutropenia (disease or treatment)</td><td><b>G-CSF</b> (filgrastim)</td></tr>
<tr><td>Thrombocytopenia</td><td>From disease or treatment</td></tr>
<tr><td>Bone pain, fractures</td><td>Orthopedic surgery; <span class="k">bisphosphonates (pamidronate, zoledronate) or denosumab</span></td></tr>
<tr><td><b>Spinal cord compression</b></td><td><span class="k">Urgent surgery and/or radiation</span></td></tr>
<tr><td><b>Hypercalcemia</b></td><td><span class="k">IV hydration, bisphosphonates</span>, anti-myeloma therapy</td></tr>
<tr><td>Renal failure</td><td>Anti-myeloma therapy; hemodialysis</td></tr></table>
<p>The anti-myeloma drugs themselves (dexamethasone, bortezomib, lenalidomide, daratumumab) are in Pharmacological Treatment of Hematological Cancer.</p>
`}
],
rr:["Plasma cell clone → one immunoglobulin = M-protein. Marrow crowding → anemia; osteoclast activation → lytic lesions, fractures, hypercalcemia; light chains → AKI.","Median age 66; men > women; Black > White.","MGUS: no CRAB, <10% plasma cells, ~1%/yr progression, monitor 1–2×/yr. Smoldering: no CRAB, ≥10%, 10–20%/yr, follow q3–6 mo. Myeloma: CRAB → treat.","All myeloma starts as MGUS; not all MGUS progresses.","MM = >10% clonal marrow plasma cells + M-protein + CRAB: Ca >2.52 mmol/L, Cr >175 µmol/L or CrCl <40, Hb <100 or >20 below baseline, lytic lesions/fractures.","Present: M-protein 97%, anemia 73%, lytic lesions 66%, bone pain 58% (spine), renal 19%, hypercalcemia 13%.","Tests: CBC, IgG/A/M, SPEP + 24 h UPEP, serum free light chains, Ca, albumin, creatinine, LDH, β2M; marrow (morphology, flow, FISH); skeletal imaging.","ISS: β2M <3.5 + albumin ≥35 = I; β2M ≥5.5 = III. R-ISS III = ISS 3 + high-risk FISH (del17p, t(4;14), t(14;16)) or high LDH.","Solitary plasmacytoma good prognosis; PCL = emergency; AL amyloid = insoluble light chains; POEMS. Supportive: EPO, G-CSF, bisphosphonates/denosumab, IV fluids, urgent RT/surgery for cord compression, dialysis."],
cards:[["What is an M-protein?","A monoclonal immunoglobulin (or light chain) made by a single plasma cell clone."],["Three mechanisms behind myeloma's main features?","Marrow infiltration (anemia), osteoclast activation (bone lesions, hypercalcemia), M-protein (kidney injury)."],["Median age at myeloma diagnosis?","66."],["MGUS: marrow plasma cells and CRAB?","Less than 10% plasma cells; no CRAB."],["Smoldering myeloma: marrow plasma cells and CRAB?","10% or more plasma cells; no CRAB."],["Annual progression risk of MGUS?","About 1% per year (0.5–2%)."],["Management of MGUS?","Monitor 1–2 times a year."],["Does all MGUS become myeloma?","No, but all myeloma starts as MGUS."],["CRAB stands for?","hyperCalcemia, Renal insufficiency, Anemia, Bone lesions."],["CRAB anemia cut-off?","Hb <100 g/L or more than 20 g/L below baseline."],["CRAB renal cut-off?","Creatinine >175 µmol/L or CrCl <40 mL/min."],["Marrow plasma cell percentage suggesting myeloma?","More than 10% (normal <3%)."],["Most common site of myeloma bone pain?","The spine."],["Symptoms of hypercalcemia?","Thirst, polyuria, nausea, vomiting, abdominal pain, confusion, coma."],["Most common presenting finding in myeloma?","M-protein in serum or urine (97%), then anemia (73%)."],["Key tests to find the M-protein?","Serum and urine protein electrophoresis, serum free light chains (plus immunofixation)."],["ISS stage III?","β2-microglobulin ≥5.5."],["High-risk FISH abnormalities in myeloma?","del(17p), t(4;14), t(14;16)."],["What does R-ISS add to ISS?","FISH risk and LDH."],["Prognosis of solitary vs multiple plasmacytomas?","Solitary: good. Multiple: end-stage disease."],["What is AL amyloidosis?","M-protein (light chains) become insoluble and deposit in organs."],["POEMS stands for?","Polyneuropathy, organomegaly, endocrinopathy, M-protein, skin changes."],["Treatment of myeloma hypercalcemia?","IV hydration, bisphosphonates, anti-myeloma therapy."],["Bone-protecting drugs in myeloma?","Bisphosphonates (pamidronate, zoledronate) or denosumab."],["Myeloma with spinal cord compression: treatment?","Urgent surgery and/or radiation."]]}
]},
{name:"4 · Treating blood cancers", lectures:[
{id:"w12-chemo", title:"Pharmacological Treatment of Hematological Cancer", who:"Dr. Caroline Hamm", y:3, mins:11,
big:"Classic chemo kills anything that divides (hence hair loss, mucositis, low counts); targeted drugs and antibodies hit something only the cancer has (CD20, CD38, BCR-ABL, PML-RARα), so learn each drug as a target-disease pair.",
los:["Describe the roles of surgery, radiation and systemic therapy in hematologic cancers","Explain how classic chemotherapy works, its drug classes and shared toxicities, and the principles of combining drugs","Describe the mechanism and uses of glucocorticoids in lymphoid cancers","Describe the types of monoclonal antibody (naked, conjugated, checkpoint inhibitor, CAR-T) and match each to its target and disease","Match small-molecule targeted therapies (imatinib, BTK, FLT3 and proteasome inhibitors, lenalidomide, ATRA) to their targets, diseases and key toxicities"],
secs:[
{t:"The treatment menu", lo:[1], y:"M", h:`
<p class="why">Blood cancers are systemic, so drugs do most of the work.</p>
<table class="tbl"><tr><th>Tool</th><th>Role in blood cancer</th></tr>
<tr><td><b>Surgery</b></td><td><span class="k">Diagnosis only</span> (biopsy)</td></tr>
<tr><td><b>Radiotherapy</b></td><td>Palliation; curative for <b>limited-stage lymphoma</b>; CNS prophylaxis in ALL</td></tr>
<tr><td><b>Systemic therapy</b></td><td>1. Classic chemotherapy 2. Targeted therapy 3. Immunotherapy 4. Hormones (glucocorticoids)</td></tr></table>
<div class="case">46M with an armpit lump. Role of surgery? <b>Remove some tissue to make a diagnosis</b>, not resect all the nodes for cure. He has an ultrasound-guided core biopsy → DLBCL → R-CHOP.</div>
`},
{t:"Classic chemotherapy: the five classes", lo:[2], y:"H", h:`
<p class="why">Chemo stops cells dividing. Know the class of each R-CHOP drug and the toxicities they all share.</p>
<p>The cell cycle: <b>G1</b> (organelles copy) → <b>S</b> (DNA copies) → <b>G2</b> (prepares) → <b>M</b> (mitosis, using microtubules). Chemo hits <b>dividing cells</b>, and the dividing cells in your body are <span class="k">hair, oral mucosa, neutrophils and cancer</span>.</p>
<table class="tbl"><tr><th>Class</th><th>How it works</th><th>Examples</th></tr>
<tr><td><b>Alkylating agents</b></td><td><span class="k">Bind guanine and cross-link the DNA strands</span> so the cell can't divide and arrests</td><td><b>Cyclophosphamide</b>, chlorambucil, cisplatin, carboplatin</td></tr>
<tr><td><b>Antimetabolites</b></td><td>Mimic DNA building blocks and block DNA synthesis (S phase)</td><td>Methotrexate, 5-fluorouracil, 6-mercaptopurine, 6-thioguanine</td></tr>
<tr><td><b>Anti-tumour antibiotics</b></td><td>Damage DNA</td><td><b>Doxorubicin</b>, daunorubicin, bleomycin</td></tr>
<tr><td><b>Topoisomerase II inhibitors</b></td><td>Stop the enzyme that untangles DNA, so strands break</td><td>Etoposide, anthracyclines (doxorubicin, daunorubicin)</td></tr>
<tr><td><b>Anti-microtubule agents</b></td><td>Disrupt the mitotic spindle → <span class="k">M phase</span></td><td><b>Vincristine</b>, paclitaxel, docetaxel</td></tr></table>
<p><b>Toxicities common to all classic chemo:</b> <span class="k">myelosuppression (infection risk), alopecia, mucositis</span>.</p>
<p>Quiz answers from the lecture: <b>vincristine</b> affects cells in <b>M phase</b>. <b>Cyclophosphamide</b> damages DNA in any phase (cell-cycle non-specific), but the damage kills when a cell tries to copy its DNA and divide, so <b>dividing cells</b> are the ones hurt.</p>
<p class="small">The slides don't show the answer to the cyclophosphamide question; the answer above is standard pharmacology. Mechanism wording for antimetabolites, antibiotics and topoisomerase inhibitors is standard context (the slides give the drug lists with diagrams).</p>
`},
{t:"Building a regimen: R-CHOP", lo:[2], y:"H", h:`
<p class="why">Regimens combine drugs that kill in different ways without stacking the same toxicity.</p>
<table class="tbl"><tr><th>Letter</th><th>Drug</th><th>Class</th></tr>
<tr><td>R</td><td>Rituximab</td><td>Anti-CD20 monoclonal antibody</td></tr>
<tr><td>C</td><td>Cyclophosphamide</td><td>Alkylating agent</td></tr>
<tr><td>H</td><td>Hydroxydaunorubicin (doxorubicin, Adriamycin)</td><td>Topo II inhibitor (anthracycline)</td></tr>
<tr><td>O</td><td>Oncovin (vincristine)</td><td>Vinca alkaloid, anti-microtubule</td></tr>
<tr><td>P</td><td>Prednisone</td><td>Glucocorticoid, cytotoxic to lymphocytes</td></tr></table>
<p><b>Rules for combining</b> (from the regimen quiz):</p>
<ul><li><span class="k">Don't combine two drugs with the same mechanism</span>: cyclophosphamide + cisplatin are both alkylating agents.</li>
<li><span class="k">Don't stack overlapping toxicity</span>: doxorubicin + daunorubicin are both cardiotoxic anthracyclines.</li>
<li>Cyclophosphamide + vincristine + doxorubicin + prednisone (= CHOP) is the sound combination.</li></ul>
<p>Adding rituximab to CHOP improved event-free and overall survival in DLBCL (<b>GELA trial</b>, Coiffier 2002).</p>
<p class="small">The slide calls vincristine a "tubule stabilizer". Vinca alkaloids actually <i>block</i> microtubule assembly; it's the taxanes (paclitaxel, docetaxel) that stabilise microtubules. Either way the spindle fails and the cell stops in M phase.</p>
`},
{t:"Glucocorticoids", lo:[3], y:"M", h:`
<p><b>Prednisone</b> (converted to prednisolone in the liver) and <b>dexamethasone</b>.</p>
<p class="flow">Glucocorticoid response element → ↑ lipocortin (blocks phospholipase A2) + ↓ COX-2 → less arachidonic acid → fewer prostaglandins and thromboxane A2 → less inflammation</p>
<p>Glucocorticoids are also <span class="k">cytotoxic to lymphocytes</span>, so they kill lymphoid cancers.</p>
<p><b>Uses:</b> lymphomas (follicular, DLBCL), CLL, B-cell ALL, <b>multiple myeloma</b>, autoimmune disease, and to reduce swelling around brain metastases or spinal cord compression.</p>
`},
{t:"Monoclonal antibodies", lo:[4], y:"H", h:`
<p class="why">Antibodies find a CD marker that's on the cancer and flag the cell for killing. Match drug → target → disease.</p>
<p><b>Types:</b> naked (rituximab, daratumumab), conjugated (carry a radioactive or drug payload: Zevalin, Bexxar, brentuximab vedotin), CAR-T, bispecific. Naked antibodies kill by <b>complement-mediated cytotoxicity</b> and <b>antibody-dependent cell-mediated cytotoxicity (ADCC)</b>, or work as immune checkpoint inhibitors.</p>
<table class="tbl"><tr><th>Drug</th><th>Target</th><th>Disease</th></tr>
<tr><td><b>Rituximab</b></td><td><span class="k">CD20</span> (pan-B-cell; the first targeted antibody)</td><td><span class="k">Any B-cell malignancy</span>: DLBCL, follicular, CLL; also immune diseases (RA, ITP, autoimmune hemolytic anemia, GPA)</td></tr>
<tr><td>Obinutuzumab, ofatumumab</td><td>CD20</td><td>CLL (obinutuzumab also follicular)</td></tr>
<tr><td>Ibritumomab (Zevalin), tositumomab (Bexxar)</td><td>CD20, radio-conjugated</td><td>Relapsed follicular lymphoma</td></tr>
<tr><td><b>Daratumumab</b></td><td><span class="k">CD38</span></td><td><span class="k">Multiple myeloma</span></td></tr>
<tr><td><b>Brentuximab vedotin</b></td><td><span class="k">CD30</span>, drug-conjugated</td><td>Hodgkin lymphoma, anaplastic large cell lymphoma</td></tr>
<tr><td>Alemtuzumab</td><td>CD52</td><td>CLL</td></tr></table>
<p><b>Rituximab</b> improved survival in DLBCL (GELA, 2002) and CLL (CLL-8, 2009).</p>
<p><b>Daratumumab</b> kills myeloma cells by complement, antibody-dependent phagocytosis, ADCC and apoptosis. It also kills CD38+ immune-suppressing cells (Tregs, myeloid-derived suppressor cells) and lowers adenosine in the tumour, which relieves local immune anergy.</p>
<p>Quiz answer: the diseases that benefit from monoclonal antibodies are <b>multiple myeloma, B-cell lymphoma and CLL</b>.</p>
`},
{t:"Checkpoint inhibitors and CAR-T", lo:[4], y:"M", h:`
<p><b>Immune checkpoint inhibitors.</b> When <b>PD-1</b> on a T cell binds <b>PD-L1</b> on a tumour cell, the T cell switches off and the cancer escapes. <span class="k">Pembrolizumab and nivolumab</span> block PD-1, which "takes the brakes off" the immune system. Used in melanoma, lung cancer and <b>Hodgkin lymphoma with few options left</b>.</p>
<p><b>Toxicities are immune attacks on normal organs</b> (&lt;5% of patients): colitis, pneumonitis, rash, hepatitis, hypophysitis, nephritis, thyroiditis, diabetes.</p>
<p><b>CAR-T cells.</b> The patient's own T cells are engineered to carry a receptor that recognises a B-cell antigen, then re-infused. <b>Tisagenlecleucel</b>: first approved for relapsed pediatric ALL (under age 26), then relapsed DLBCL after ≥2 lines of therapy. <b>Axicabtagene ciloleucel</b> also approved. About <b>$500,000 per person</b>; saves about half of patients who previously would have died.</p>
<p class="small">The CAR-T target (usually CD19) is standard context; the slide shows it only as a diagram.</p>
`},
{t:"Small-molecule targeted drugs", lo:[5], y:"H", h:`
<p class="why">Each drug blocks the one abnormal protein that drives a specific cancer.</p>
<table class="tbl"><tr><th>Drug</th><th>Target</th><th>Disease</th><th>Key toxicities</th></tr>
<tr><td><b>Imatinib</b> (tyrosine kinase inhibitor)</td><td><span class="k">BCR-ABL</span> from t(9;22), the Philadelphia chromosome; also KIT and PDGFR</td><td><span class="k">CML</span>; also GIST</td><td>Muscle cramps, periorbital edema, diarrhea, cytopenias, pleural/pericardial effusions</td></tr>
<tr><td>2nd-generation BCR-ABL TKIs</td><td>BCR-ABL</td><td>CML</td><td>Slightly more effective; <b>cardiovascular</b> (arterial occlusion, ischemic heart disease, stroke, VTE); pleural effusions</td></tr>
<tr><td><b>Bruton tyrosine kinase (BTK) inhibitor</b></td><td>B-cell receptor signalling</td><td><span class="k">CLL</span></td><td><span class="k">Bruising, atrial fibrillation</span>, diarrhea</td></tr>
<tr><td>PI3K-delta inhibitors</td><td>B-cell receptor pathway</td><td>B-cell cancers</td><td>—</td></tr>
<tr><td><b>FLT3 inhibitors</b></td><td>FLT3</td><td><span class="k">AML</span> (improve survival)</td><td>—</td></tr>
<tr><td><b>Bortezomib</b> (proteasome inhibitor)</td><td>Proteasome</td><td><span class="k">Multiple myeloma</span> (one of two staples)</td><td>—</td></tr>
<tr><td><b>Lenalidomide</b> (immunomodulatory drug)</td><td>Immune modulation</td><td>Multiple myeloma</td><td>—</td></tr>
<tr><td><b>ATRA</b> (all-trans retinoic acid)</td><td><span class="k">PML-RARα</span> from t(15;17)</td><td><span class="k">Acute promyelocytic leukemia</span></td><td>—</td></tr></table>
<p><b>CML logic:</b> t(9;22) fuses <i>BCR</i> and <i>ABL</i>; the BCR-ABL tyrosine kinase is <b>always on</b> (constitutively active) and drives division. Imatinib blocks it: <span class="k">89% 5-year survival</span>, replacing bone marrow transplant as standard care in the early 2000s.</p>
<p><b>APL logic:</b> PML-RARα arrests myeloid maturation at the promyelocyte. ATRA releases the block so the cells mature into granulocytes.</p>
<p class="small">The imatinib toxicity slide also lists pneumonia and encephalitis. Drug names for the BTK and FLT3 inhibitors (e.g. ibrutinib, midostaurin) aren't on the slides.</p>
`}
],
rr:["Surgery = diagnosis only. RT = palliation, limited-stage lymphoma, CNS prophylaxis in ALL. Systemic = chemo, targeted, immunotherapy, glucocorticoids.","Chemo hits dividing cells → shared toxicities: myelosuppression, alopecia, mucositis.","Alkylating (cross-link guanine): cyclophosphamide, chlorambucil, cisplatin, carboplatin. Antimetabolites: MTX, 5-FU, 6-MP, 6-TG. Antibiotics: doxorubicin, daunorubicin, bleomycin. Topo II: etoposide, anthracyclines. Microtubule: vincristine, taxanes (M phase).","Combine different mechanisms; avoid overlapping toxicity (two anthracyclines = cardiotoxicity). R-CHOP for DLBCL; rituximab improved survival (GELA 2002).","Glucocorticoids: ↑ lipocortin, ↓ COX-2; lymphocyte-cytotoxic; used in lymphoma, CLL, ALL, myeloma, cerebral/cord edema.","mAbs: rituximab CD20 (B-cell cancers, ITP, AIHA, RA); daratumumab CD38 (myeloma); brentuximab CD30 (HL, ALCL); alemtuzumab CD52 (CLL); Zevalin/Bexxar (relapsed FL).","Checkpoint inhibitors (pembrolizumab, nivolumab) block PD-1 → immune toxicity (colitis, pneumonitis, thyroiditis, hypophysitis). CAR-T: relapsed ALL <26, DLBCL after ≥2 lines.","Imatinib → BCR-ABL (CML, GIST): cramps, periorbital edema, effusions. BTK inhibitor → CLL: bruising, AF. FLT3 inhibitor → AML. Bortezomib, lenalidomide → myeloma. ATRA → APL (PML-RARα)."],
cards:[["Role of surgery in lymphoma?","Diagnosis (biopsy) only."],["Three toxicities common to all classic chemotherapy?","Myelosuppression, alopecia, mucositis."],["Why does chemo cause hair loss and mucositis?","Hair follicles and oral mucosa are rapidly dividing tissues."],["How do alkylating agents work? Two examples.","Bind guanine and cross-link DNA strands; cyclophosphamide, cisplatin (also chlorambucil, carboplatin)."],["Name two antimetabolites.","Methotrexate, 5-FU (also 6-MP, 6-TG)."],["Which cell-cycle phase does vincristine act in?","M phase (mitosis)."],["Two topoisomerase II inhibitors?","Etoposide and anthracyclines (doxorubicin)."],["What class is the H in CHOP?","Doxorubicin: anthracycline / topoisomerase II inhibitor (anti-tumour antibiotic)."],["Why not combine doxorubicin with daunorubicin?","Overlapping cardiotoxicity."],["Why not combine cyclophosphamide with cisplatin?","Same mechanism (both alkylating)."],["How do glucocorticoids kill lymphoma?","They are cytotoxic to lymphocytes."],["Glucocorticoid anti-inflammatory mechanism?","Increase lipocortin (inhibits PLA2) and decrease COX-2 → fewer prostaglandins and TXA2."],["Rituximab target and uses?","CD20: B-cell lymphomas, CLL, RA, ITP, autoimmune hemolytic anemia."],["Daratumumab target and disease?","CD38, multiple myeloma."],["Brentuximab vedotin target and disease?","CD30: Hodgkin lymphoma and anaplastic large cell lymphoma."],["Alemtuzumab target?","CD52 (CLL)."],["Zevalin and Bexxar: what are they?","Radio-conjugated anti-CD20 antibodies for relapsed follicular lymphoma."],["How do pembrolizumab and nivolumab work?","Block PD-1 so tumour PD-L1 can't switch off T cells."],["Typical checkpoint inhibitor toxicities?","Colitis, pneumonitis, rash, hepatitis, hypophysitis, thyroiditis, nephritis."],["CAR-T approvals for tisagenlecleucel?","Relapsed ALL under age 26; relapsed DLBCL after ≥2 lines."],["Imatinib target and diseases?","BCR-ABL tyrosine kinase (CML) and KIT/PDGFR (GIST)."],["Key imatinib toxicities?","Muscle cramps, periorbital edema, diarrhea, cytopenias, pleural/pericardial effusions."],["BTK inhibitor: disease and toxicities?","CLL; bruising, atrial fibrillation, diarrhea."],["Proteasome inhibitor used in myeloma?","Bortezomib."],["ATRA: disease and mechanism?","APL; releases the PML-RARα maturation block so promyelocytes differentiate."],["Which targeted drug class improves survival in AML?","FLT3 inhibitors."]]},

{id:"w12-radonc", title:"Principles of Radiation Oncology", who:"Dr. Vikram Velker", y:2, mins:9,
big:"Radiation breaks DNA; splitting the dose into daily fractions lets normal tissue repair between doses while tumour cells don't, which is why it cures (and palliates) so well, but in young Hodgkin survivors the price is late heart disease and second cancers.",
los:["Describe how radiation causes cellular damage","Explain fractionation and its effect on therapeutic efficacy, and list the 4 Rs","Appreciate the role of radiation in curative and palliative cancer therapy","Appreciate the role of radiation in Hodgkin lymphoma and the risk of late toxicities"],
secs:[
{t:"What radiation therapy is", lo:[1,3], y:"M", h:`
<p class="why">Up to 60% of cancer patients get radiation at some point.</p>
<p>Radiation therapy uses <b>ionizing radiation</b> to treat tumours.</p>
<ul><li><b>External beam (EBRT)</b>: X-ray (photon) or electron beams from outside. <span class="k">Most EBRT uses photons from a linear accelerator</span> (electrons hit a target and make X-rays).</li>
<li><b>Brachytherapy</b>: radioactive sources placed in or next to the tumour (gynecologic, genitourinary). <span class="k">No defined role in blood cancers.</span></li></ul>
<table class="tbl"><tr><th>Source</th><th>Examples</th></tr>
<tr><td>Photons</td><td>Gamma rays (from a radioactive nucleus: cobalt machine, brachytherapy isotopes); X-rays (linear accelerator)</td></tr>
<tr><td>Particles</td><td>Protons, neutrons, electrons</td></tr></table>
<p class="small">London, Ontario hosted the world's first cobalt-60 cancer treatment on October 27, 1951 (Drs. Ivan Smith and Harold Johns).</p>
`},
{t:"How radiation kills cells", lo:[1], y:"H", h:`
<p class="why">Objective 1: radiation damages DNA, and cancer cells are worse at fixing it.</p>
<ul><li><b>Direct effect</b>: radiation ionizes the DNA itself.</li>
<li><b>Indirect effect</b>: radiation splits water (<b>radiolysis</b>) into <span class="k">free radicals that then damage DNA</span>.</li>
<li>DNA damage leads to cell death or apoptosis (tissue necrosis), mutation, or transformation (carcinogenesis).</li></ul>
<p><span class="k">Normal and cancer cells are both damaged, but cancer cells are worse at repairing it</span>, so they die. Every tissue has a <b>tolerance dose</b> beyond which damage can't be repaired.</p>
<p>Cells are most sensitive in <span class="k">G2–M</span>, when DNA is exposed during mitosis. So <b>fast-growing tumours respond faster</b> than slow ones.</p>
`},
{t:"Fractionation and the 4 Rs", lo:[2], y:"H", h:`
<p class="why">The idea behind every radiation schedule, and the list you're asked to recite.</p>
<p>Radiation damage adds up. The goal is <b>lethal</b> damage in the tumour but only <b>sublethal</b>, repairable damage in normal tissue. <span class="k">Fractionation</span> splits the total dose into small daily doses over weeks to exploit that difference (the <b>therapeutic ratio</b>).</p>
<table class="tbl"><tr><th>Term</th><th>Dose per fraction</th></tr>
<tr><td>Dose unit</td><td><b>Gray (Gy)</b>; fractions written "#" or "fx"</td></tr>
<tr><td>Standard fractionation</td><td><span class="k">1.8–2 Gy per fraction</span></td></tr>
<tr><td>Hypofractionation</td><td>&gt;2 Gy per fraction</td></tr>
<tr><td>Hyperfractionation</td><td>&lt;1.8 Gy per fraction</td></tr>
<tr><td>Stereotactic (SABR / radiosurgery)</td><td>Usually &gt;5 Gy per fraction, 1–5 treatments, with precise image guidance</td></tr></table>
<p><b>The 4 Rs of radiobiology</b></p>
<table class="tbl"><tr><th>R</th><th>What happens between fractions</th><th>Helps</th></tr>
<tr><td><span class="k">Repair</span></td><td>Cells repair sublethal damage</td><td>Spares <b>normal tissue</b></td></tr>
<tr><td><span class="k">Repopulation</span></td><td>Surviving cells regrow</td><td>Spares <b>normal tissue</b></td></tr>
<tr><td><span class="k">Redistribution</span></td><td>Cells move into radiosensitive phases of the cycle</td><td>Kills <b>tumour</b></td></tr>
<tr><td><span class="k">Reoxygenation</span></td><td>Hypoxic tumour cells get oxygen and become more sensitive</td><td>Kills <b>tumour</b></td></tr></table>
<p>Critical organs have a <b>lifetime dose limit</b> (spinal cord, bowel, kidney, lung), which limits re-irradiating the same area, though limited palliative re-treatment is often possible.</p>
`},
{t:"Curative and palliative radiation", lo:[3], y:"H", h:`
<p class="why">Radiation either cures or relieves symptoms; know the palliative emergencies.</p>
<div class="cmp"><div><h5>Curative</h5><ul>
<li>Destroy tumours that haven't spread</li>
<li>Kill residual microscopic disease after surgery or chemo (<b>adjuvant</b>)</li>
<li>Primary (radical) or adjuvant in breast, prostate, lung, rectum, head and neck, brain, skin, gynecologic, bladder, sarcoma, <b>lymphoma</b></li></ul></div>
<div><h5>Palliative</h5><ul>
<li><span class="k">Bone pain</span>: ~50% get complete relief, 80–90% some relief</li>
<li><span class="k">Spinal cord compression</span></li>
<li><span class="k">SVC syndrome</span> and other vascular compression</li>
<li>Bronchial or esophageal obstruction</li>
<li>Bleeding from GI or gynecologic tumours</li></ul></div></div>
<p><b>The experience:</b> painless; usually 5 days a week for 1–10 weeks. Effects are <span class="k">cumulative, worst near the end</span>, and resolve over a few weeks. Small risk of a second cancer years later.</p>
<p><span class="k">Side effects are mostly limited to the treated area</span> (unlike chemo's systemic effects): breast swelling and redness; nausea and diarrhea (abdomen); cough and esophagitis (chest); dry mouth, taste change, mucositis (head and neck); hair loss (brain); diarrhea and urinary frequency (pelvis). Fatigue when large areas are treated.</p>
`},
{t:"Radiation in Hodgkin lymphoma", lo:[4], y:"H", h:`
<p class="why">HL is the classic disease where radiation cures, but its long-term cost reshaped treatment.</p>
<p>Classical HL is <span class="k">potentially curable at all stages</span>; it's very sensitive to both radiation and chemo. Early cures used radiation alone over large fields (subtotal nodal irradiation): early-stage 10-year survival &gt;90%, but by 20 years survival had fallen to 78%, with ongoing <b>late toxicity</b> (non-cancer deaths from second cancers and heart disease). Now early-stage HL gets <span class="k">combined modality treatment: chemo plus reduced-dose, smaller-field radiation</span>.</p>
<table class="tbl"><tr><th>Group</th><th>Chemo</th><th>If PET-CT negative</th></tr>
<tr><td>Early, non-bulky, <b>favourable</b></td><td>ABVD × 2</td><td>RT 20 Gy in 10 fractions</td></tr>
<tr><td>Early, non-bulky, <b>unfavourable</b></td><td>ABVD × 4</td><td>RT 30 Gy in 20 fractions</td></tr>
<tr><td><span class="k">Bulky stage II</span> and advanced III/IV</td><td>ABVD × 6–8</td><td>RT to the bulky site, 30–36 Gy</td></tr></table>
<p>PET-positive after chemo → more ABVD and repeat PET, or tumour board (salvage radiation, high-dose chemo with stem cell transplant). <span class="k">Bulky disease is often treated like advanced stage.</span></p>
<div class="case"><b>31F, stage IIAX HL</b>: bulky (&gt;10 cm) mediastinal mass, PET-avid supraclavicular nodes, healthy non-smoker. If PET is negative after chemo: targeted consolidative mediastinal RT, <b>30 Gy in 20 fractions over 4 weeks</b>.</div>
<p><b>What the radiation oncologist weighs:</b> stage and bulk (dose, target); PET response (whether to give RT); <b>age</b> (second-cancer risk); location (heart and lungs: acute pericarditis and pneumonitis, later coronary disease and lung fibrosis; low neck: carotid stenosis; breast and lung: second cancers); contraindications (connective tissue disease, pregnancy).</p>
<p class="small">Approach to Lymphoma gives advanced HL as ABVD × 2 + AVD × 4 with RT only for a PET-positive residual mass; this lecture's flowchart shows ABVD × 6–8 with RT to bulky sites. Same idea (full chemo, RT selectively); the lymphoma lecture's regimen is the one to quote for treatment questions.</p>
`},
{t:"Toxicity: acute, subacute, late", lo:[4], y:"H", h:`
<p class="why">Mediastinal and neck radiation for HL: know the early effects, the 6–12-week ones, and the late ones that matter decades later.</p>
<table class="tbl"><tr><th>Timing</th><th>Effects (mediastinal / neck RT)</th></tr>
<tr><td><b>Acute</b> (during RT)</td><td>Fatigue, occipital hair loss, mild skin redness, <b>esophagitis and dysphagia</b>, dry mouth, altered taste, dry cough, nausea, diarrhea</td></tr>
<tr><td><b>Subacute</b></td><td>Myelosuppression (large pelvic marrow volumes); <span class="k">radiation pneumonitis 6–12 weeks after mediastinal RT</span> (&lt;5% symptomatic: fever, cough, dyspnea; treat with steroids); pericarditis (&lt;5%); <span class="k">Lhermitte sign</span> (electric tingling down arms or legs on neck flexion, from transient spinal cord demyelination); xerostomia; fatigue</td></tr>
<tr><td><b>Late</b></td><td><span class="k">Hypothyroidism</span> (subclinical in 50%; replace thyroid hormone); herpes zoster (10%, in the field); infertility if gonads in the field; coronary artery disease, lung fibrosis, carotid stenosis; <span class="k">second malignancies</span></td></tr></table>
<p><b>Second cancers</b> are linked to large fields, doses &gt;40 Gy and older techniques: mostly solid tumours (breast, lung), occasionally lymphoma, rarely AML. In a Dutch study of 3905 long-term HL survivors, second cancer incidence was <span class="k">4.6 times the general population</span>, with a 48.5% cumulative risk at 40 years. Women at 30 years: breast cancer 16.6%, lung cancer 8.3%. Smaller fields than the old "mantle" field reduced breast cancer but not lung cancer.</p>
`},
{t:"Modern delivery and the team", lo:[3], y:"L", h:`
<ul><li><b>IMRT</b> (intensity-modulated RT) and image guidance "dose paint" the target while sparing normal tissue, to maximise the therapeutic ratio.</li>
<li><b>SABR / radiosurgery</b>: very high doses in 1–5 treatments (Gamma Knife, CyberKnife).</li>
<li><b>Brachytherapy</b>: low dose rate permanent implants (e.g. iodine seeds for prostate, half-life 60 days) or high dose rate temporary implants delivered over minutes.</li></ul>
<p><b>The team:</b> radiation oncologists (MDs who consult, design treatment, manage side effects and follow up), radiation therapists (deliver daily treatment), medical physicists, dosimetrists/planners. Radiologists diagnose; they are a separate specialty.</p>
<p class="flow">Consent → CT simulation (positioning, tattoos) → contouring targets and organ limits → dosimetry plan → review and QA → daily 10–15 min treatments with weekly review → follow-up</p>
<p class="small">Career: radiation oncology is a 5-year direct-entry Royal College residency.</p>
`}
],
rr:["Radiation = ionizing; most EBRT = linac photons; brachytherapy has no role in blood cancers.","DNA damage: direct (ionizes DNA) and indirect (radiolysis of water → free radicals). Cancer cells repair worse; most sensitive in G2–M.","Fractionation exploits the therapeutic ratio. Standard 1.8–2 Gy/#; hypo >2; hyper <1.8; SABR >5 Gy in 1–5 #.","4 Rs: Repair and Repopulation spare normal tissue; Redistribution and Reoxygenation kill tumour.","Curative (primary or adjuvant) vs palliative (bone pain ~50% complete, 80–90% some relief; cord compression; SVC syndrome; obstruction; bleeding).","Effects are local to the field and cumulative (worst at end of course); fatigue if large areas.","HL: curable at all stages; now combined modality with smaller fields/doses. Bulky disease treated like advanced; case IIAX → 30 Gy in 20 # if PET-negative.","Subacute: pneumonitis 6–12 wk (steroids), pericarditis, Lhermitte sign. Late: hypothyroidism (50% subclinical), zoster, infertility, CAD, carotid stenosis, second cancers (4.6× risk; breast, lung)."],
cards:[["Proportion of cancer patients who receive radiation?","Up to 60%."],["Most common source of external beam radiation?","Photons from a linear accelerator."],["Role of brachytherapy in hematologic cancers?","None defined."],["Direct vs indirect radiation damage?","Direct: ionizes DNA. Indirect: radiolysis of water makes free radicals that damage DNA."],["Why does radiation kill cancer more than normal tissue?","Cancer cells repair DNA damage less effectively."],["Most radiosensitive cell-cycle phase?","G2–M."],["Why do fast-growing tumours respond faster?","More cells are dividing (in G2–M) at any time."],["Standard fractionation dose?","1.8–2 Gy per fraction."],["Hypofractionation vs hyperfractionation?","Hypo: >2 Gy per fraction. Hyper: <1.8 Gy per fraction."],["List the 4 Rs.","Repair, repopulation, redistribution, reoxygenation."],["Which Rs spare normal tissue?","Repair and repopulation."],["Which Rs increase tumour kill?","Redistribution and reoxygenation."],["Palliative bone pain RT: response rates?","About 50% complete relief; 80–90% some relief."],["Name three palliative radiation emergencies.","Spinal cord compression, SVC syndrome, bronchial obstruction (also bleeding, esophageal obstruction)."],["When are side effects worst during a course of RT?","Near the end (effects are cumulative)."],["How is bulky early HL treated?","Like advanced stage: full chemo, then RT to the bulky site if PET-negative."],["Radiation pneumonitis: timing and treatment?","6–12 weeks after mediastinal RT; steroids."],["What is Lhermitte sign?","Electric paresthesia down the limbs on neck flexion from transient cord demyelination."],["Most common late endocrine effect of neck RT?","Hypothyroidism (subclinical in 50%)."],["Second cancer risk in long-term HL survivors?","About 4.6 times the general population (breast and lung especially)."],["Risk factors for radiation-induced second cancers?","Large fields, doses >40 Gy, older techniques, young age."]]}
]}
]});
