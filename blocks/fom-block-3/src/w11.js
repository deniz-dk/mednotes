/* ============ WEEK 11 — WHITE CELLS, LEUKEMIA & MPNs ============ */
BK.weeks.push({
n:11, title:"White Cells, Leukemia & MPNs",
blurb:"Too many or too few white cells, the acute and chronic leukemias, the marrow tests that sort them, and the clonal disorders that push platelets and red cells up.",
groups:[
{name:"1 · Too many or too few white cells", lectures:[

{id:"w11-leukocytosis", title:"Approach to Leukocytosis", who:"Dr. Selay Lam", y:3, mins:10,
big:"Ask two questions of a high white count: which cell is high (myeloid or lymphoid) and is it mature or immature. Immature cells (blasts) mean acute leukemia and a same-day call; mature cells mean look for a reactive cause first, then prove clonality.",
los:["Identify and analyse CBC abnormalities involving leukocytosis","Formulate a differential diagnosis for leukocytosis","Determine the appropriate action for different cases of leukocytosis"],
secs:[
{t:"Normal counts and the first questions", lo:[1], y:"M", h:`
<p class="why">You can't call a count high until you know which cell it is and what normal looks like.</p>
<table class="tbl"><tr><th>Cell</th><th>Share of WBC</th><th>Notes</th></tr>
<tr><td><b>Total WBC</b></td><td><span class="k">4–10 × 10⁹/L</span></td><td>Always look at the <b>absolute</b> count of each cell, not just the percentage</td></tr>
<tr><td>Neutrophils</td><td>50–70%</td><td>3–5% are bands; life span about 5.4 days</td></tr>
<tr><td>Lymphocytes</td><td>25–35%</td><td>T and NK cells 80–85%, B cells 15–20%</td></tr>
<tr><td>Monocytes</td><td>4–6%</td><td>Largest cell in blood</td></tr>
<tr><td>Eosinophils</td><td>1–3%</td><td>Granulocyte</td></tr>
<tr><td>Basophils</td><td>0.4–1%</td><td>Granulocyte</td></tr></table>
<p>Leukocytosis is a high total WBC. Name it by the cell that is high: neutrophilia, lymphocytosis, eosinophilia, basophilia, monocytosis.</p>
<p>Before you build a differential, ask the lecturer's four questions:</p>
<ul><li><b>What?</b> Which cell line is high, one line or several, and how high?</li>
<li><b>When?</b> When did it start? Is there an old CBC? What's the trend?</li>
<li><b>How?</b> How is the patient affected? Any symptoms?</li>
<li><b>Why?</b> What's the cause, what can I do while waiting for a consult, and how urgently do I refer?</li></ul>
<p>A count rises because the marrow <b>makes more</b> or because fewer cells <b>leave</b> the blood (less destruction or less margination).</p>
`},
{t:"The master algorithm: lineage and maturity", lo:[1,2,3], y:"H", h:`
<p class="why">This one flowchart is the lecture. Every case starts with: myeloid or lymphoid, mature or immature.</p>
<table class="tbl"><tr><th></th><th>Myeloid (neutrophils, monos, eos, basos)</th><th>Lymphoid</th></tr>
<tr><td><b>Immature</b> (blasts on the film)</td><td><span class="k">AML</span></td><td><span class="k">ALL</span> (suspect in children and young patients with blasts)</td></tr>
<tr><td><b>Mature, primary</b> (marrow problem)</td><td>CML, CMML, other MPNs</td><td>CLL, other lymphoproliferative disorders</td></tr>
<tr><td><b>Mature, secondary</b> (reactive)</td><td colspan="2">Infection, inflammation, drugs or toxins, other cancers</td></tr></table>
<p><span class="k">More than 10% blasts is concerning for acute leukemia.</span> Acute leukemias come from blasts that proliferate fast with high cell turnover, so they cause emergencies.</p>
<div class="case"><b>Blasts on the film → call the on-call hematologist the day you get the result.</b> They will want to know whether the patient has <span class="k">DIC</span> (coagulopathy), <span class="k">leukostasis</span> (headache, chest pain, shortness of breath) or <span class="k">tumour lysis syndrome</span>.</div>
`},
{t:"Neutrophilia: the causes", lo:[2], y:"H", h:`
<p class="why">Most high neutrophil counts are reactive. Learn the reactive list well enough to rule it out before thinking of a marrow disease.</p>
<table class="tbl"><tr><th>Mechanism</th><th>Causes</th></tr>
<tr><td><b>More production: reactive</b></td><td>Tissue necrosis (burns, MI), <span class="k">infection</span> (with left shift), trauma, autoimmune disease, severe hemolytic anemia or ITP, metabolic (DKA, thyroid storm, pregnancy), drugs (<span class="k">steroids</span>, lithium, G-CSF), <span class="k">smoking</span>, other cancers</td></tr>
<tr><td><b>More production: marrow (primary)</b></td><td>MPNs: <span class="k">CML</span>, CMML, myelofibrosis, polycythemia vera; marrow infiltration by cancer; hereditary neutrophilia</td></tr>
<tr><td><b>Less destruction / demargination</b></td><td>Hyposplenism (prior splenectomy); less margination from β-agonists or epinephrine, exercise, seizures, surgery, stress; congenital leukocyte adhesion deficiency</td></tr></table>
<p class="small">The slide groups the reactive causes under the mnemonic <b>VITAMIN C</b>: Vascular/tissue necrosis, Infection, Trauma, Autoimmune, Metabolic, Iatrogenic, Neoplasm. The slide doesn't spell out the C; congenital (hereditary) fits.</p>
<p><b>Demargination</b>: about half the neutrophils in blood vessels stick to the vessel wall and aren't counted. Adrenaline, steroids and exercise make them let go, so the count jumps within minutes without the marrow making anything new.</p>
<p><b>History is extremely important</b>: vascular injury or burn, infection symptoms, autoimmune symptoms (joint pain or swelling, oral or genital ulcers, bowel symptoms, rash), smoking (with or without COPD), medications, constitutional symptoms or family history of cancer, pruritus and early satiety (think PV), prior splenectomy. <b>Exam</b>: vitals, gingival hyperplasia, splenomegaly.</p>
`},
{t:"Reactive or neoplastic neutrophilia?", lo:[1,3], y:"H", h:`
<p class="why">The blood film usually tells you which way to go before any gene test is back.</p>
<div class="cmp"><div><h5>Favours neoplasia</h5><ul><li><span class="k">Immature myeloid cells, including blasts</span></li><li><span class="k">WBC &gt;30 × 10⁹/L</span></li><li><span class="k">More eosinophils and/or basophils</span></li><li>Clonality: Philadelphia chromosome on cytogenetics, positive molecular tests</li></ul></div><div><h5>Favours reactive</h5><ul><li><span class="k">No promyelocytes or myeloblasts</span> in blood</li><li><span class="k">Toxic granules, vacuoles, Döhle bodies</span></li><li>Negative cytogenetics and molecular tests</li></ul></div></div>
<table class="tbl"><tr><th>Film finding</th><th>What it is</th></tr>
<tr><td><b>Toxic granules</b></td><td>Dark coarse granules: retained primary granules from rushed maturation. Bacterial infection, inflammation.</td></tr>
<tr><td><b>Toxic vacuoles</b></td><td>Holes where phagocytosed material is being digested. Bacterial infection.</td></tr>
<tr><td><b>Döhle bodies</b></td><td>Pale blue cytoplasmic patches, remnants of rough ER. Often with toxic granulation.</td></tr></table>
<p><b>Left shift vs CML.</b> Normal maturation goes myeloblast → promyelocyte → myelocyte → metamyelocyte → band → neutrophil. In a reactive <b>left shift</b> you see more bands and a few metamyelocytes. In <b>CML</b> you see every stage, often with <span class="k">high basophils and eosinophils</span>, and blasts are usually <span class="k">&lt;10% in chronic phase</span>.</p>
<p>A <b>leukoerythroblastic</b> picture (immature myeloid cells plus nucleated red cells) means the marrow is infiltrated or fibrosed, unless the patient has severe anemia driving it.</p>
<ol class="steps"><li><b>Rule out secondary causes</b>: CBC and film, infection work-up, CXR, abdominal ultrasound, metabolic and autoimmune work-up, age-appropriate cancer screening.</li>
<li><b>No secondary cause → likely a primary marrow problem (MPN). Establish clonality</b>: karyotype for the Philadelphia chromosome, <span class="k">FISH for t(9;22), BCR-ABL testing</span>, NGS (e.g. JAK2).</li></ol>
`},
{t:"Lymphocytosis", lo:[2,3], y:"H", h:`
<p class="why">In a young person it's usually a virus; in an older person a persistent lymphocytosis is CLL until flow cytometry says otherwise.</p>
<p><b>History</b>: <span class="k">age</span> above all, infection symptoms (flu-like, sick contacts), autoimmune symptoms, smoking and medications, constitutional symptoms, family history of cancer, prior splenectomy. <b>Exam</b>: lymphadenopathy, splenomegaly.</p>
<p><b>Investigations</b>: CBC and film; infection work-up (<b>mono</b>, CMV, HBV, HCV, HIV, TB, toxoplasmosis); CXR and abdominal ultrasound; metabolic and autoimmune work-up; age-appropriate cancer screen. <span class="k">Repeat in 4–6 weeks</span>.</p>
<ul><li><b>Viral infection is the commonest benign cause</b>, and <span class="k">EBV (infectious mononucleosis)</span> is most common in young people: sore throat, fever, night sweats, fatigue, sometimes weight loss; hepatosplenomegaly and lymphadenopathy. Diagnose with the <b>Monospot</b>. The film shows <b>reactive lymphocytes</b> with abundant cytoplasm that seems to wrap around neighbouring red cells.</li>
<li><b>Persists after 4–6 weeks with no secondary cause</b> → likely a primary lymphoproliferative disorder or <b>CLL</b>. The cells look mature on the film, so <span class="k">clonality is proven by flow cytometry</span>.</li></ul>
`},
{t:"Eosinophils, basophils and monocytes", lo:[2], y:"M", h:`
<table class="tbl"><tr><th>High cell</th><th>Benign causes on the slides</th></tr>
<tr><td><b>Eosinophilia</b></td><td>Drug reaction, allergy (asthma, allergic skin disease), lung disease (Churg-Strauss, Löffler pneumonia), <span class="k">parasites</span>, collagen vascular disease and vasculitis. Also MPN/MDS and lymphomas (Hodgkin and non-Hodgkin).</td></tr>
<tr><td><b>Basophilia</b></td><td>Drugs, hypersensitivity reactions, hypothyroidism. A high basophil count with neutrophilia points to <b>CML</b>.</td></tr>
<tr><td><b>Monocytosis</b></td><td>Chronic infection (<span class="k">TB</span>), bacterial endocarditis, malaria and rickettsia, SLE, ulcerative colitis, post-splenectomy</td></tr></table>
<p class="small">Monocytes do chemotaxis, phagocytosis, killing, tumour cytotoxicity and antigen presentation, and are essential against mycobacteria, fungi and protozoa.</p>
`},
{t:"Complications: leukostasis and tumour lysis", lo:[3], y:"H", h:`
<p class="why">These two (plus DIC) are why a high count with blasts is an emergency.</p>
<p><b>Leukostasis</b> is a <span class="k">medical emergency</span>, most often in AML or CML in blast crisis. A very high blast count clogs small vessels, so tissues are poorly perfused (headache, confusion, stroke, chest pain, shortness of breath). The WBC at which it appears depends on the disease, because blasts are big and sticky while mature lymphocytes are small:</p>
<table class="tbl"><tr><th>Disease</th><th>Usually seen with WBC</th></tr>
<tr><td>AML, ALL</td><td><span class="k">&gt;100 × 10⁹/L</span></td></tr>
<tr><td>CML</td><td>&gt;250</td></tr>
<tr><td>CLL (extremely rare)</td><td>&gt;400</td></tr></table>
<p><b>Tumour lysis syndrome</b>: tumour cells burst (on their own or with treatment) and dump their contents. Four lab findings: <span class="k">high uric acid, high potassium, high phosphate, low calcium</span> (phosphate binds calcium). These cause kidney failure, arrhythmias, seizures and death from multi-organ failure.</p>
<p class="small">Recognise: DNA from dead cells is broken down to purines → xanthine → uric acid by xanthine oxidase. Allopurinol blocks xanthine oxidase; rasburicase converts uric acid to soluble allantoin.</p>
`}
],
rr:["WBC 4–10 × 10⁹/L. Use absolute counts. Neutrophils 50–70%, lymphs 25–35%, monos 4–6%, eos 1–3%, basos 0.4–1%.","Algorithm: myeloid vs lymphoid → immature (blasts: AML/ALL) vs mature (primary CML/CMML/MPN or CLL/LPD vs secondary infection, inflammation, drugs, cancer).",">10% blasts = concerning for acute leukemia → call hematology same day; check DIC, leukostasis, TLS.","Reactive neutrophilia: infection, necrosis (burns, MI), trauma, autoimmune, metabolic, steroids, lithium, G-CSF, smoking. Demargination: epinephrine, exercise, stress, hyposplenism.","Neoplastic clues: blasts/immature myeloids, WBC >30, high eos/basos, Ph+. Reactive clues: toxic granules, vacuoles, Döhle bodies, no blasts or promyelocytes.","Leukoerythroblastic film (immature myeloids + nRBC) = marrow infiltration. CML: all stages, high basos/eos, blasts <10% in chronic phase. Confirm with FISH t(9;22)/BCR-ABL.","Lymphocytosis: young → EBV (Monospot); repeat in 4–6 weeks; persistent → flow cytometry for CLL.","Leukostasis: AML/ALL WBC >100, CML >250, CLL >400. TLS: ↑uric acid, ↑K, ↑PO₄, ↓Ca → AKI, arrhythmia, seizures."],
cards:[["Normal adult WBC range?","4–10 × 10⁹/L"],["Two questions that sort any leukocytosis?","Which lineage (myeloid vs lymphoid) and how mature (blasts vs mature cells)."],["Blasts in the blood of a 6-year-old: think?","Acute lymphoblastic leukemia (ALL)"],["Blast percentage on the summary slide that is concerning for acute leukemia?",">10%"],["Three things the hematologist wants to know about when you call with blasts?","DIC, leukostasis, tumour lysis syndrome."],["Name four drugs or exposures that raise the neutrophil count.","Steroids, lithium, G-CSF, smoking (also β-agonists/epinephrine by demargination)."],["What is demargination?","Neutrophils stuck to vessel walls let go (epinephrine, steroids, exercise, stress), raising the count without new production."],["Three film features of reactive neutrophilia?","Toxic granules, toxic vacuoles, Döhle bodies."],["Four features that favour a neoplastic neutrophilia?","Immature myeloid cells/blasts, WBC >30, high eosinophils/basophils, clonal marker (Ph chromosome)."],["What is a Döhle body?","A pale blue cytoplasmic inclusion in a neutrophil: remnant of rough ER, seen with toxic granulation."],["Leukoerythroblastic picture means?","Immature myeloid cells + nucleated red cells: marrow infiltration or fibrosis (if not severe anemia)."],["How do you confirm CML?","Philadelphia chromosome: karyotype, FISH for t(9;22), BCR-ABL PCR."],["Most common cause of lymphocytosis in a young adult? Test?","EBV (mononucleosis); Monospot."],["Persistent lymphocytosis after 4–6 weeks in a 70-year-old: next test?","Peripheral blood flow cytometry for clonality (CLL)."],["Leukostasis WBC thresholds for AML/ALL, CML, CLL?",">100, >250, >400 × 10⁹/L."],["Four lab findings of tumour lysis syndrome?","High uric acid, high potassium, high phosphate, low calcium."],["Benign causes of monocytosis?","TB and other chronic infection, endocarditis, malaria/rickettsia, SLE, ulcerative colitis, post-splenectomy."],["Eosinophilia in a traveller: think?","Parasitic infection (also drugs, allergy)."]]},

{id:"w11-leukopenia", title:"Approach to Leukopenia", who:"Lecture slides", y:2, mins:6,
big:"Leukopenia is almost always neutropenia, and the danger of neutropenia is infection: once the ANC is under 0.5 a fever is an oncologic emergency that gets broad-spectrum IV antibiotics within the hour.",
los:["Define leukopenia, neutropenia and lymphopenia using the reference ranges","List congenital and acquired causes of neutropenia","Grade neutropenia and name the infections it predisposes to","Define febrile neutropenia and outline its emergency management"],
secs:[
{t:"Counting white cells", lo:[1], y:"M", h:`
<p class="why">A common trap: the neutrophil count is not on a plain CBC.</p>
<p>Leukocytes are <b>granulocytes</b> (neutrophils, eosinophils, basophils) or <b>agranulocytes</b> (lymphocytes, monocytes). The automated CBC gives only the <b>total</b> WBC. The count for each of the five types needs a <span class="k">differential</span>, which can be ordered with the CBC or added on to a recent one.</p>
<table class="tbl"><tr><th>Cell</th><th>LHSC reference range (× 10⁹/L)</th></tr>
<tr><td>WBC (total)</td><td>4.0–10.0</td></tr>
<tr><td>Neutrophils</td><td><span class="k">2.0–7.5</span></td></tr>
<tr><td>Lymphocytes</td><td>1.0–4.0</td></tr>
<tr><td>Monocytes</td><td>0.2–0.8</td></tr>
<tr><td>Eosinophils</td><td>0–0.4</td></tr>
<tr><td>Basophils</td><td>0–0.1</td></tr></table>
<p><b>Leukopenia</b> = low total WBC. Low neutrophils = <b>neutropenia</b>; low lymphocytes = <b>lymphopenia</b>. The slide quiz makes the point that lymphopenia is <i>not</i> the usual reason for leukopenia: neutrophils are the biggest share, so <span class="k">neutropenia is what usually drives a low WBC</span>.</p>
`},
{t:"Causes of neutropenia", lo:[2], y:"H", h:`
<p class="why">Sort causes into "born with it" and "acquired", then go through the acquired list like a checklist.</p>
<p><b>Congenital</b>: constitutional neutropenia, cyclic neutropenia, severe congenital neutropenia, Chédiak-Higashi, Shwachman-Diamond, Barth syndrome.</p>
<p class="small"><b>Constitutional neutropenia</b> (a lifelong mildly low ANC, common in people of African or Middle Eastern ancestry) <span class="k">does not raise infection risk</span> (slide quiz). It's a normal variant, not a disease.</p>
<table class="tbl"><tr><th>Acquired cause</th><th>Examples</th></tr>
<tr><td>1. <b>Infection</b></td><td>Acute or chronic: bacterial, viral, parasitic, fungal</td></tr>
<tr><td>2. <b>Toxins</b></td><td><span class="k">Chemotherapy</span> and immunosuppressants; other drugs (antibiotics, antithyroid drugs, antiepileptics, antipsychotics); radiation; alcohol</td></tr>
<tr><td>3. <b>Autoimmune</b></td><td>Destruction of neutrophils (primary autoimmune neutropenia, SLE, RA) <b>or</b> of the stem cell (<span class="k">aplastic anemia</span>)</td></tr>
<tr><td>4. <b>Nutritional</b></td><td><span class="k">B12, folate, copper</span>, malnutrition</td></tr>
<tr><td>5. <b>Marrow failure / infiltration</b></td><td>MDS, acute leukemias (AML, ALL), lymphoma in the marrow, solid tumour metastases</td></tr>
<tr><td>6. <b>Splenomegaly</b></td><td>Neutrophils pooled in a big spleen</td></tr></table>
`},
{t:"Grading and infection risk", lo:[3], y:"H", h:`
<p class="why">The ANC tells you how worried to be. Below 0.5 the patient can't fight bacteria or fungi.</p>
<p>Neutropenia = <span class="k">ANC &lt;1.5 × 10⁹/L</span>.</p>
<table class="tbl"><tr><th>Grade</th><th>ANC (× 10⁹/L)</th></tr>
<tr><td>Mild</td><td>1.0–1.5</td></tr>
<tr><td>Moderate</td><td>0.5–0.99</td></tr>
<tr><td><b>Severe</b></td><td><span class="k">&lt;0.5</span></td></tr></table>
<p><b>Infection is the main complication.</b> With severe neutropenia, expect:</p>
<ul><li><b>Gram-negative</b> bacteria: <i>E. coli</i>, <span class="k"><i>Pseudomonas aeruginosa</i></span>, <i>Klebsiella pneumoniae</i></li>
<li><b>Gram-positive</b> bacteria: <i>S. aureus</i>, streptococci, enterococci</li>
<li><b>Viral reactivation</b>: HSV, CMV, VZV</li>
<li><b>Fungi</b>: <i>Candida</i>, <i>Aspergillus</i>, mucormycosis</li></ul>
<p class="small">Slide quiz trap: severe neutropenia is <i>not</i> only a risk for Gram-negative infection.</p>
`},
{t:"Febrile neutropenia: an oncologic emergency", lo:[4], y:"H", h:`
<p class="why">A neutropenic patient can't make pus or a localised inflammatory response, so fever may be the only sign of a fast-moving sepsis. Treat first, find the source second.</p>
<table class="tbl"><tr><th>Criterion</th><th>Definition</th></tr>
<tr><td><b>Fever</b></td><td>A single oral temperature <span class="k">&gt;38.3°C</span>, or <span class="k">≥38.0°C sustained over 1 hour</span></td></tr>
<tr><td><b>Neutropenia</b></td><td><span class="k">ANC &lt;0.5 × 10⁹/L</span>, or expected to fall below 0.5 within 48 hours</td></tr></table>
<ol class="steps"><li><b>Make sure the patient is stable</b>: BP, HR, RR, O₂ sat, temperature; reassess regularly.</li>
<li><b>Investigations</b>: CBC and differential, electrolytes, creatinine, ALT and bilirubin, <span class="k">blood cultures</span>, urine culture, chest X-ray.</li>
<li><b>History and exam for a source</b>: mouth, pharynx, sinuses, nodes; heart and lungs; abdomen and <b>perianal inspection</b> (<span class="k">no digital rectal exam</span>: it can push bacteria into the blood); skin and catheter sites; mental status and neuro exam.</li>
<li><b>Start empiric broad-spectrum IV antibiotics</b>: a <span class="k">carbapenem (e.g. imipenem) or piperacillin-tazobactam</span>. <b>Add vancomycin</b> if there are signs of skin or IV catheter-site infection.</li>
<li><b>Admit</b> to hospital.</li>
<li><b>Follow up</b> cultures and imaging to find the source and direct therapy. Sometimes no source is ever found.</li></ol>
`}
],
rr:["Plain CBC gives total WBC only; neutrophil count needs a differential.","LHSC: WBC 4.0–10.0; neutrophils 2.0–7.5; lymphs 1.0–4.0 (× 10⁹/L). Leukopenia is usually neutropenia.","Acquired neutropenia: infection, toxins (chemo, antithyroid, antiepileptics, antipsychotics, antibiotics, alcohol, radiation), autoimmune (neutrophils or stem cell = aplastic anemia), B12/folate/copper, marrow failure/infiltration, splenomegaly.","Constitutional neutropenia does not raise infection risk.","Neutropenia ANC <1.5; mild 1.0–1.5, moderate 0.5–0.99, severe <0.5.","Severe neutropenia: GN (E. coli, Pseudomonas, Klebsiella), GP (S. aureus, strep, enterococci), HSV/CMV/VZV, Candida/Aspergillus/Mucor.","Febrile neutropenia: T >38.3 once or ≥38.0 for 1 h + ANC <0.5 (or expected <0.5 in 48 h) = oncologic emergency.","FN: stabilise, cultures, no DRE, carbapenem or pip-tazo ± vancomycin (skin/line), admit."],
cards:[["Is the neutrophil count part of a basic CBC?","No: it needs a differential (ordered with the CBC or added on)."],["LHSC neutrophil reference range?","2.0–7.5 × 10⁹/L"],["ANC that defines neutropenia?","<1.5 × 10⁹/L"],["Grades of neutropenia?","Mild 1.0–1.5; moderate 0.5–0.99; severe <0.5 × 10⁹/L."],["Does constitutional neutropenia increase infection risk?","No."],["Two ways autoimmunity causes neutropenia?","Destroying neutrophils (autoimmune neutropenia, SLE, RA) or the stem cell (aplastic anemia)."],["Three nutritional deficiencies that cause neutropenia?","Vitamin B12, folate, copper (also malnutrition)."],["Four drug classes (non-chemo) that cause neutropenia?","Antibiotics, antithyroid drugs, antiepileptics, antipsychotics."],["Definition of fever in febrile neutropenia?","Single oral temp >38.3°C, or ≥38.0°C sustained over 1 hour."],["ANC criterion for febrile neutropenia?","<0.5 × 10⁹/L, or expected to fall below 0.5 within 48 hours."],["Which exam is NOT done in febrile neutropenia?","Digital rectal exam (inspect the perianal area instead)."],["Empiric antibiotic for febrile neutropenia?","IV carbapenem (e.g. imipenem) or piperacillin-tazobactam; add vancomycin for skin or catheter-site infection."],["Fungi that infect severely neutropenic patients?","Candida, Aspergillus, Mucor (mucormycosis)."],["Viruses that reactivate in severe neutropenia?","HSV, CMV, VZV."]]}
]},

{name:"2 · Leukemia", lectures:[

{id:"w11-leukemia", title:"Approach to Leukemia", who:"Dr. Lalit Saini", y:3, mins:14,
big:"Leukemia is a clone that won't listen to normal controls. Acute leukemias (blasts) crowd out the marrow and kill fast but some are curable; chronic leukemias (mature cells) smoulder for years, and CML became a one-pill disease once we found its single broken kinase.",
los:["Define acute leukemia and describe its epidemiology and causes","Describe the classification and pathophysiology of the acute leukemias","Outline the principles of treatment of AML and ALL","Describe chronic myelogenous leukemia (CML) and its targeted treatment","Describe chronic lymphocytic leukemia (CLL): diagnosis, staging and when to treat"],
secs:[
{t:"What leukemia is and how it's sorted", lo:[1,2], y:"H", h:`
<p class="why">Two words sort every leukemia: acute or chronic, myeloid or lymphoid. Get that right and you know the age group, the cell on the film and the treatment.</p>
<p><b>Leukemia</b> ("white blood") is cancer of the marrow and blood: a <span class="k">clone of hematopoietic cells that proliferates and responds poorly to normal regulation</span>.</p>
<table class="tbl"><tr><th></th><th>Myeloid</th><th>Lymphoid</th></tr>
<tr><td><b>Acute</b> (blasts, weeks)</td><td><b>AML</b>: mostly adults</td><td><b>ALL</b> (B or T): mostly children</td></tr>
<tr><td><b>Chronic</b> (mature cells, years)</td><td><b>CML</b> (an MPN, with PV, ET, CMML and others)</td><td><b>CLL</b> (a B-cell lymphoproliferative disorder)</td></tr></table>
<p>Leukemia is the <span class="k">most common cancer in children aged 0–14</span> (about a third of their cancers on the Canadian statistics slide).</p>
<p><b>Causes</b> (most cases have none identified):</p>
<ul><li><b>Radiation</b>: atomic bombs (WWII), Chernobyl, and <span class="k">prior cancer treatment</span>.</li>
<li><b>Chemicals</b>: <span class="k">benzene</span>; chemotherapy (alkylating agents, topoisomerase inhibitors).</li>
<li><b>Hereditary</b>: <span class="k">Down syndrome</span> (1 in 95), Bloom syndrome (1 in 8), Fanconi anemia, ataxia telangiectasia; an identical twin of a child with ALL has a 25% risk.</li>
<li><b>Earlier marrow disease</b>: MDS and MPNs can transform to AML.</li></ul>
`},
{t:"Presentation and work-up", lo:[1,2], y:"H", h:`
<p class="why">Symptoms come from two places: the marrow that's been crowded out, and the leukemic cells themselves.</p>
<div class="cmp"><div><h5>Marrow failure (cytopenias)</h5><ul><li>Anemia → <span class="k">fatigue</span></li><li>Thrombocytopenia → <span class="k">bleeding</span></li><li>Neutropenia → <span class="k">infections</span></li></ul></div><div><h5>Too many leukemic cells</h5><ul><li>Leukostasis → stroke, confusion, headache</li><li>Rapid turnover → tumour lysis, gout</li><li>Organ infiltration → testicular masses, swollen gums, skin nodules, masses (e.g. in the orbit)</li></ul></div></div>
<p>The work-up answers three questions:</p>
<ol class="steps"><li><b>Is it leukemia?</b> CBC and differential: anemia, thrombocytopenia, and a WBC that may be high, low or normal with <span class="k">blasts</span> (large cells, fine chromatin, nucleoli, scant cytoplasm). An <span class="k">Auer rod</span> (pink needle in the cytoplasm) means the blast is <b>myeloid</b>. Then a <b>bone marrow</b>: morphology, flow cytometry, cytogenetics, molecular testing.</li>
<li><b>Are there complications?</b><ul><li>Leukocytosis and infiltration (leukostasis).</li><li><b>Tumour lysis syndrome</b>: high phosphate, low calcium, high uric acid, high potassium, acidosis → uric acid nephropathy, acute kidney injury.</li><li><b>DIC</b>: check <span class="k">PT, PTT, fibrinogen</span>. Strongly linked to <b>APL</b>. The slide calls this "highly important and the difference between life and death".</li></ul></li>
<li><b>Can this patient be treated, and how?</b> History and physical, and tests of <span class="k">liver, heart and kidneys</span>, because the chemotherapy is brutal.</li></ol>
`},
{t:"Classifying acute leukemia", lo:[2], y:"M", h:`
<p class="why">Classification now runs on genetics because genetics predicts outcome and treatment.</p>
<p><b>FAB (1982)</b> used morphology and special stains (myeloperoxidase/MPO for myeloid, TdT for lymphoblasts, non-specific esterase for monocytic). The lecturer says you only need two FAB names: <span class="k">M3 = acute promyelocytic leukemia (APL)</span> and <span class="k">M4/M5 = myelomonocytic/monocytic</span> (gum and skin infiltration).</p>
<p><b>WHO (2002 onward)</b> asks how many blasts make a leukemia (the slide offers 1%, 20% or 30%). The WHO answer is <span class="k">≥20% blasts</span> in blood or marrow (FAB used 30%). But some recurrent genetic changes define <span class="k">AML whatever the blast count</span>: <b>t(8;21)</b>, <b>inv(16)/t(16;16)</b> and <b>t(15;17)</b> (APL).</p>
<p class="small">The WHO 2002 slide draws a second "doesn't matter what the blast count is" arrow at the "AML not otherwise categorised" group. Those subtypes do need the blast threshold; the genetic exception applies to the recurrent-abnormality group only.</p>
<table class="tbl"><tr><th>Cytogenetic risk in AML</th><th>Examples (MRC table on the slide)</th></tr>
<tr><td><b>Favourable</b></td><td><span class="k">t(15;17), t(8;21), inv(16)/t(16;16)</span></td></tr>
<tr><td>Intermediate</td><td>Everything not favourable or adverse (incl. normal karyotype)</td></tr>
<tr><td><b>Adverse</b></td><td><span class="k">Complex karyotype</span> (≥4 abnormalities), −7, −5/del(5q), abnormal 3q, 11q23 rearrangements, t(9;22), −17/abn(17p)</td></tr></table>
<p class="small">Many single-gene mutations (FLT3, NPM1, DNMT3A and others) also refine risk. Recognise only.</p>
`},
{t:"Treating AML, and APL", lo:[3], y:"H", h:`
<p class="why">AML treatment is intense enough to kill, so fitness and genetics decide who gets what.</p>
<p class="flow">Induction ("3+7": get remission) → consolidation (keep remission: more chemo, or stem cell transplant for some) · about 4–6 months</p>
<ul><li>Patients stay in hospital <span class="k">4–6 weeks</span> for induction. Radiation and surgery are rarely used; supportive care (transfusions, antibiotics) for everyone.</li>
<li><b>General toxicity</b>: nausea, vomiting, fatigue, anorexia; mucositis and GI damage "from top to bottom" (even perforation); <b>marrow toxicity</b>: no WBC → infections (<span class="k">10–30% mortality</span>), no RBC or platelets → constant transfusions.</li>
<li><b>Drug-specific</b>: <span class="k">anthracycline → cardiac toxicity</span>; <span class="k">cytarabine → rash, cerebellar toxicity</span>.</li></ul>
<p><b>Risk-adapted treatment.</b> Not everyone does the same. Likely to do well → aggressive chemo, and some are <b>cured with chemotherapy alone</b>. Young with poor-risk cytogenetics → <span class="k">bone marrow transplant is the only chance of cure</span>. Older or sicker → low-dose chemotherapy. Survival is much worse over age 55.</p>
<div class="case"><b>Acute promyelocytic leukemia (APL, FAB M3)</b>: t(15;17) makes the <span class="k">PML-RARA</span> fusion, which blocks maturation at the promyelocyte. <span class="k">Prone to DIC</span>, which causes about 15% early deaths, but long-term survival is good. Treatment: <span class="k">ATRA</span> (all-trans retinoic acid, a vitamin A derivative that releases the block so cells mature) and <span class="k">arsenic</span>, ± chemotherapy. See Specialized Testing for the lab picture.</div>
`},
{t:"ALL, and how it differs from AML", lo:[2,3], y:"H", h:`
<p class="why">ALL is the leukemia of children and the big cure story; in adults it's hard. Its treatment is long and has to reach places chemo can't.</p>
<ul><li>B-cell or T-cell. <span class="k">BCR-ABL positive (Philadelphia) ALL is aggressive</span>.</li>
<li><span class="k">Most common malignancy in children</span>; about <span class="k">85–90% of children are cured</span>.</li>
<li>15–20% of adult leukemias, and very hard to treat or cure (complete remission 70–80%, about 40% long-term survival).</li>
<li>Treatment takes <span class="k">2–3 years</span>: induction → consolidation → maintenance, with many drugs (anthracyclines, alkylating agents, vinca alkaloids, <b>lots of steroids</b>, asparaginase), ± transplant.</li>
<li><b>Sanctuary sites</b> must be protected: the <span class="k">CNS</span> (many relapses happen there; repeated lumbar punctures with intrathecal chemo ± radiation, throughout all phases) and the <span class="k">testes</span> in young males.</li></ul>
<table class="tbl"><tr><th></th><th>AML</th><th>ALL</th></tr>
<tr><td>Typical patient</td><td>Adults</td><td>Children</td></tr>
<tr><td>Treatment length</td><td>Shorter (months)</td><td>Long (2–3 years)</td></tr>
<tr><td>CNS risk</td><td>Low</td><td>High</td></tr>
<tr><td>Sanctuary sites</td><td>None</td><td>CNS, testes</td></tr>
<tr><td>Outcome (slide)</td><td>20–30% disease-free survival</td><td>40–50% cured, higher in children</td></tr></table>
`},
{t:"CML: one translocation, one pill", lo:[4], y:"H", h:`
<p class="why">CML is the model of targeted cancer therapy: one genetic lesion, one drug that blocks it.</p>
<ul><li>CML is a <b>myeloproliferative neoplasm</b>. Blood shows a high WBC with every stage of myeloid maturation, <b>basophilia</b>, often splenomegaly (see Approach to Leukocytosis).</li>
<li>Cause: the <span class="k">Philadelphia chromosome, t(9;22)</span>. ABL from chromosome 9 joins BCR on chromosome 22, making a <span class="k">BCR-ABL fusion tyrosine kinase that is always on</span>. It drives proliferation without a signal.</li>
<li>Breakpoints vary: p210 is the usual CML protein; p190 is typical of Ph+ ALL. Recognise only.</li>
<li><span class="k">Imatinib</span> (Gleevec) sits in BCR-ABL's ATP pocket so it can't phosphorylate its targets. On the slide, about 95% were alive at 5 years on imatinib, against far worse survival in earlier eras.</li>
<li>Newer TKIs: <span class="k">nilotinib, dasatinib</span>.</li>
<li>Untreated or resistant CML can progress to a <b>blast crisis</b> that behaves like acute leukemia.</li></ul>
`},
{t:"CLL: diagnosis", lo:[5], y:"H", h:`
<p class="why">The typical CLL patient feels fine and is found on a routine CBC.</p>
<ul><li><b>Definition</b>: a chronic lymphoproliferative disorder, most often of <span class="k">B cells</span>.</li>
<li><b>Epidemiology</b>: <span class="k">most common leukemia in the Western world</span> (30% of leukemias); male:female 2:1; elderly.</li>
<li><b>Presentation</b>: most are asymptomatic early, found as an <span class="k">incidental lymphocytosis in an older person</span>. Median survival with lymphocytosis alone is 10–15 years.</li>
<li><b>Film</b>: small mature lymphocytes with clumped chromatin and <span class="k">smudge cells</span> (fragile cells squashed when the film is made).</li></ul>
<div class="case">65-year-old man, feels well, pre-op CBC: WBC 65, Hb 140, platelets 250; 80% lymphocytes; smudge cells → CLL. Confirm with flow cytometry.</div>
<p><b>Symptoms, when they come</b>: lymph node enlargement (cosmetic, sometimes painful, rarely obstructive), splenomegaly, B symptoms in a few, marrow failure (late), <span class="k">hypogammaglobulinemia</span> (low IgG, IgA, IgM → recurrent infections), and <span class="k">autoimmune hemolytic anemia or ITP</span>.</p>
<table class="tbl"><tr><th>WHO criterion</th><th>Detail</th></tr>
<tr><td>Count</td><td>Clonal B lymphocytes <span class="k">&gt;5 × 10⁹/L</span></td></tr>
<tr><td>Flow cytometry</td><td><span class="k">CD19 + CD5</span>, CD23, dim CD20, with <b>light chain restriction</b> (only κ or only λ = one clone)</td></tr>
<tr><td>Molecular</td><td>e.g. p53 mutation, IgH variable region mutation status</td></tr></table>
<ul><li><b>SLL</b>: the same disease, but mainly in lymph nodes rather than blood or marrow.</li>
<li><b>Monoclonal B-cell lymphocytosis (MBL)</b>: clone &lt;5 × 10⁹/L. Low-count MBL (&lt;0.5) is benign; high-count MBL (0.5–5) behaves like early CLL, needs follow-up, and precedes virtually all CLL.</li>
<li>Differential: prolymphocytic leukemia, mantle cell lymphoma, other lymphomas spilling into the blood.</li></ul>
`},
{t:"CLL: staging and when to treat", lo:[5], y:"H", h:`
<p class="why">CLL is incurable with standard therapy and early treatment doesn't help, so the skill is knowing when <i>not</i> to treat.</p>
<table class="tbl"><tr><th>Rai stage</th><th>Findings (all have lymphocytosis)</th><th>Risk</th><th>Median survival</th></tr>
<tr><td>0</td><td>Lymphocytosis only</td><td>Low</td><td>&gt;10 y</td></tr>
<tr><td>I</td><td>+ lymphadenopathy</td><td>Intermediate</td><td>&gt;8 y</td></tr>
<tr><td>II</td><td>+ splenomegaly ± nodes</td><td>Intermediate</td><td>6 y</td></tr>
<tr><td>III</td><td>+ <span class="k">anemia</span></td><td>High</td><td>2 y</td></tr>
<tr><td>IV</td><td>+ <span class="k">thrombocytopenia</span></td><td>High</td><td>2 y</td></tr></table>
<p><b>Prognostic factors</b>: stage, lymphocyte doubling time &lt;1 year, cytogenetic abnormalities, unmutated (worse) vs mutated IgH variable gene.</p>
<p><span class="k">"First do no harm"</span>: low-risk CLL needs no therapy, because <span class="k">early treatment doesn't prolong survival</span>.</p>
<p><b>When to treat</b>:</p>
<ul><li><span class="k">Progressive cytopenias</span> (most common reason)</li>
<li>Painful or obstructive lymphadenopathy</li>
<li>Autoimmune complications: AIHA, ITP, less often pure red cell aplasia</li>
<li>B symptoms (less common reason)</li></ul>
<p><b>Options</b>: chemotherapy (chlorambucil, fludarabine) to reduce disease burden; <b>anti-CD20 monoclonal antibodies</b> added to chemo; drugs that block B-cell receptor signalling, such as <span class="k">ibrutinib, a BTK (Bruton tyrosine kinase) inhibitor</span>. Stem cell transplant can give long remissions.</p>
`}
],
rr:["Leukemia = clone poorly responsive to normal regulation. Acute (blasts) vs chronic (mature); myeloid vs lymphoid → AML, ALL, CML, CLL.","Causes: radiation (incl. prior treatment), benzene, alkylators/topo inhibitors, Down (1/95), Bloom, Fanconi, AT, identical twin ALL 25%, MDS/MPN.","Presentation: cytopenias (fatigue, bleeding, infection) + leukostasis, TLS/gout, infiltration (testes, gums, skin).","Work-up: CBC/diff + marrow (morphology, flow, cytogenetics, molecular); complications (TLS, DIC: PT/PTT/fibrinogen); fitness (liver, heart, kidneys).","WHO: ≥20% blasts = AML, except t(8;21), inv(16), t(15;17) = AML at any blast count. Auer rod = myeloid.","AML: 3+7 induction (4–6 wk inpatient) → consolidation ± transplant. Anthracycline = cardiac; cytarabine = rash, cerebellar. Infection mortality 10–30%.","APL: t(15;17) PML-RARA, DIC (15% early deaths), ATRA + arsenic, good survival.","ALL: commonest childhood cancer, 85–90% cured; 2–3 y therapy; protect CNS and testes; Ph+ is aggressive.","CML: t(9;22) BCR-ABL kinase → imatinib (nilotinib, dasatinib).","CLL: commonest Western leukemia, elderly, smudge cells, >5 × 10⁹/L clonal B, CD5+CD19+CD23+ dim CD20, light chain restricted. Rai 0–IV. Treat only for cytopenias, bulky nodes, AIHA/ITP, B symptoms."],
cards:[["Define leukemia.","Clonal proliferation of hematopoietic cells in marrow/blood that responds poorly to normal regulation."],["Most common cancer in children 0–14?","Leukemia (ALL)."],["Industrial chemical linked to AML?","Benzene"],["Two classes of chemotherapy that cause later leukemia?","Alkylating agents, topoisomerase inhibitors."],["Leukemia risk in Down syndrome (slide)?","About 1 in 95."],["Three consequences of marrow failure in leukemia?","Anemia (fatigue), thrombocytopenia (bleeding), neutropenia (infection)."],["Pink needle-like inclusion in a blast?","Auer rod: the blast is myeloid (AML)."],["WHO blast threshold for acute leukemia?","≥20% blasts in blood or marrow."],["Three translocations that define AML regardless of blast count?","t(8;21), inv(16)/t(16;16), t(15;17)."],["Which FAB subtypes still matter?","M3 (APL) and M4/M5 (myelomonocytic/monocytic)."],["Coagulation tests to order at AML diagnosis and why?","PT, PTT, fibrinogen: to detect DIC (especially APL)."],["AML induction regimen name?","3+7 (anthracycline 3 days + cytarabine 7 days)."],["Specific toxicity of anthracyclines? Of cytarabine?","Anthracycline: cardiac. Cytarabine: rash, cerebellar toxicity."],["Young AML patient with poor-risk cytogenetics: only chance of cure?","Allogeneic bone marrow (stem cell) transplant."],["APL translocation and fusion gene?","t(15;17), PML-RARA."],["Two drugs for APL?","ATRA (all-trans retinoic acid) and arsenic trioxide."],["Two sanctuary sites in ALL?","CNS and testes."],["How long is ALL treatment?","2–3 years."],["Cure rate of childhood ALL (slide)?","About 85–90%."],["CML translocation and gene product?","t(9;22) Philadelphia chromosome → BCR-ABL constitutively active tyrosine kinase."],["First targeted drug for CML and how it works?","Imatinib: blocks the ATP-binding site of BCR-ABL."],["Most common leukemia in the Western world?","CLL"],["CLL flow cytometry markers?","CD19, CD5, CD23, dim CD20, with κ or λ light chain restriction."],["Smudge cells suggest?","CLL"],["Rai stage III and IV?","III = lymphocytosis + anemia; IV = + thrombocytopenia (high risk, median survival ~2 y)."],["Most common indication to treat CLL?","Progressive cytopenias."],["Ibrutinib targets?","Bruton tyrosine kinase (BTK) in B-cell receptor signalling."],["Why is CLL associated with recurrent infections?","Hypogammaglobulinemia (low IgG/IgA/IgM)."]]},

{id:"w11-pedsleuk", title:"Leukemia in Pediatrics", who:"Dr. Alexandra Zorzi", y:2, mins:8,
big:"Childhood ALL went from almost always fatal to almost always cured by combining drugs, protecting the CNS and tailoring intensity to each child's risk; the next gains come from measuring invisible disease (MRD) and targeted immune therapies.",
los:["Identify the common presentations of leukemia in childhood","Describe the risk features of acute lymphoblastic leukemia","Understand the principles of treatment of ALL","Appreciate the expansion of targeted therapy for leukemia","Appreciate the difference in treatment and outcome between ALL and AML"],
secs:[
{t:"How leukemia shows up in a child", lo:[1], y:"H", h:`
<p class="why">Kids don't say "I'm pancytopenic". They limp, look pale, bruise and get fevers.</p>
<p>Cancer is a leading cause of death in Canadian children (behind unintentional injuries in most age groups), and <span class="k">acute leukemias are 30–35% of childhood cancers</span>.</p>
<table class="tbl"><tr><th>Pediatric leukemia</th><th>Share</th></tr>
<tr><td><b>ALL</b></td><td><span class="k">~80%</span> (of these, ~80% precursor B, ~20% precursor T)</td></tr>
<tr><td>AML</td><td>~15%</td></tr>
<tr><td>CML</td><td>~5%</td></tr></table>
<p><b>Classic signs</b>:</p>
<ul><li><span class="k">Bruising, bleeding, pallor</span> (low platelets and Hb)</li>
<li><span class="k">Fever</span>, sepsis (neutropenia)</li>
<li>Lymphadenopathy, splenomegaly</li>
<li><span class="k">Bone pain, limp</span> (marrow packed with blasts)</li>
<li>Headache (CNS disease)</li></ul>
<p>The marrow aspirate in ALL is packed with uniform lymphoblasts.</p>
`},
{t:"Why ALL became a success story", lo:[3], y:"M", h:`
<p class="why">Survival rose from under 10% (1968–70 cohort) to over 80% (1996–2002 cohort) using drugs that were almost all invented by the 1970s.</p>
<p>What changed was how the drugs were used:</p>
<ul><li><span class="k">Combination chemotherapy</span> (once considered "cruel")</li>
<li><b>Supportive care</b>: antibiotics, transfusion support</li>
<li><b>Cooperative group trials</b> (most children are treated on protocols)</li>
<li><span class="k">Risk stratification</span>: more treatment for high-risk children, less toxicity for standard-risk ones</li></ul>
<p class="small">Drugs by era (recognise): 1940s steroids, methotrexate; 1950s 6-mercaptopurine, 6-thioguanine, cyclophosphamide, vincristine; 1960s daunorubicin/doxorubicin, asparaginase, cytarabine; 1970s etoposide; 2000s imatinib, clofarabine, nelarabine, bortezomib; 2010s blinatumomab.</p>
`},
{t:"Risk stratification in ALL", lo:[2], y:"H", h:`
<p class="why">Each child's treatment intensity is set by four things: NCI risk group, CNS/testicular disease, cytogenetics and response to treatment.</p>
<table class="tbl"><tr><th>NCI/Rome criteria</th><th>Definition</th></tr>
<tr><td><b>Standard risk</b></td><td><span class="k">Age ≥1 and &lt;10 years AND WBC &lt;50 × 10⁹/L</span></td></tr>
<tr><td><b>High risk</b></td><td>Everything else (infants, age ≥10, WBC ≥50)</td></tr></table>
<p><b>CNS disease</b>: a lumbar puncture at diagnosis grades CNS status 1, 2 or 3 (3 = overt CNS leukemia). Testicular disease also raises risk.</p>
<table class="tbl"><tr><th>Favourable genetics</th><th>Unfavourable genetics</th></tr>
<tr><td><span class="k">t(12;21) ETV6-RUNX1</span> (TEL-AML1)<br><span class="k">Hyperdiploidy</span> (&gt;50 chromosomes)<br>Trisomies 4, 10, 17</td><td><span class="k">t(9;22) Philadelphia</span><br><span class="k">MLL (11q23) rearrangements</span><br><b>Hypodiploidy</b> (&lt;44 chromosomes)<br>iAMP21 (extra RUNX1)<br>t(17;19) (rare)</td></tr></table>
<p><b>Treatment response</b> is the "in vivo" test: some things are known before treatment, but how the leukemia actually responds is the strongest predictor.</p>
<ul><li>Early response by eye: prednisone response, and an <b>M1 marrow</b> (<span class="k">&lt;5% blasts</span>).</li>
<li><span class="k">Minimal residual disease (MRD)</span>: flow cytometry or PCR finds leukemia cells far below what a microscope can see. A patient in "remission" can still carry billions of cells. On the Borowitz 2008 curve, <span class="k">MRD-negative (≤0.01%)</span> children had about 88% survival vs about 30% with MRD &gt;1%.</li></ul>
`},
{t:"Treatment phases", lo:[3], y:"H", h:`
<p class="why">Each phase has a job. Know the job and the signature drugs.</p>
<table class="tbl"><tr><th>Phase</th><th>Goal</th><th>Key points</th></tr>
<tr><td><b>Induction</b></td><td>Induce remission</td><td>Multi-agent chemo with <span class="k">corticosteroids, asparaginase and CNS prophylaxis</span>. Children are often sickest now; toxic death rate 1–2%.</td></tr>
<tr><td><b>Reinduction / intensification</b></td><td>Kill microscopic disease with similar but different drugs to beat resistance</td><td>Moderate intensity, usually outpatient, but needs support for infection, mouth sores, transfusions</td></tr>
<tr><td><b>CNS-directed therapy</b></td><td>Treat the sanctuary behind the blood-brain barrier</td><td>See below</td></tr>
<tr><td><b>Continuation / maintenance</b></td><td>Prevent relapse</td><td>Antimetabolite backbone: <span class="k">methotrexate + 6-mercaptopurine</span>, with pulses of IV vincristine and oral steroids. Tailoring doses improves outcome.</td></tr></table>
<p><b>CNS therapy.</b> Once chemo gave lasting remissions, the CNS became the <span class="k">most common site of relapse</span>. Cranial radiation in the 1970s cut CNS relapse but lowered verbal, perceptual and processing scores (to about 89–91 vs 100 in the population). Now: <span class="k">intrathecal chemotherapy</span>, dexamethasone (better CNS penetration than prednisone), high-dose methotrexate for high-risk patients. <b>Cranial radiation only</b> for florid CNS leukemia at diagnosis, relapse, or before transplant.</p>
<p><b>Compliance, compliance, compliance</b>: children taking &lt;95% of their oral maintenance doses relapse more often.</p>
`},
{t:"Targeted and immune therapy", lo:[4], y:"M", h:`
<p class="why">Relapsed ALL is still the second most common cause of cancer death in children; new drugs aim at proteins on the blast surface.</p>
<ul><li><b>Ph+ ALL</b>: <span class="k">imatinib added to intensive chemo</span> (COG AALL0031) clearly improved outcome over historical controls.</li>
<li><span class="k">Blinatumomab</span>: a <b>bispecific T-cell engager (BiTE)</b> that binds <span class="k">CD19</span> on B-ALL cells and CD3 on T cells, so the child's T cells kill the blasts. Given as a 28-day continuous infusion (kids carry the pump in a backpack). 39% complete remission in heavily pre-treated children in the phase 1/2 study.</li>
<li><span class="k">Inotuzumab</span>: an anti-<b>CD22</b> antibody linked to a toxin (calicheamicin). CD22 is on &gt;90% of ALL.</li>
<li><b>CAR-T cells</b> (tisagenlecleucel): the child's own T cells engineered to attack CD19.</li></ul>
<table class="tbl"><tr><th>New toxicity</th><th>Features</th><th>Treatment</th></tr>
<tr><td><span class="k">Cytokine release syndrome</span></td><td>T-cell hyperactivation → fever, capillary leak, hypotension, consumptive coagulopathy</td><td>IL-6 blockade: <span class="k">tocilizumab</span></td></tr>
<tr><td>CNS toxicity</td><td>Confusion, stupor, seizures; mechanism unclear</td><td>Possibly dexamethasone</td></tr></table>
<p class="small">pCODR (pan-Canadian Oncology Drug Review) advises provinces on which cancer drugs to fund; it recommended blinatumomab for children with Ph-negative relapsed/refractory ALL in 2017. Background.</p>
`},
{t:"Pediatric AML: a harder disease", lo:[5], y:"H", h:`
<p class="why">Compare it with ALL: different presentation, much more intense treatment, worse outcome.</p>
<ul><li>More often presents with <span class="k">bleeding and gingival swelling</span>.</li>
<li><span class="k">Poorer prognosis</span> as a group; needs much more intense therapy: <span class="k">intensive inpatient treatment for about 6–9 months</span>.</li>
<li><b>Supportive care is critical</b>: fungal and bacterial prophylaxis, early treatment of fever and neutropenia, nutritional support.</li>
<li>Survival has improved (about 55% in 2000–2008 on SEER data vs 19% in the 1970s) but is well below ALL.</li></ul>
<p><b>Stem cell transplant in AML</b> (indications still debated):</p>
<ul><li>Relapse: transplant in second remission.</li>
<li><b>Poor genetics</b> (monosomy 5 or 7, FLT3 changes): transplant often considered.</li>
<li><span class="k">Good genetics (t(8;21), inv(16)): don't transplant in first remission</span>.</li>
<li>Intermediate risk: decide by response (MRD).</li></ul>
`}
],
rr:["Acute leukemia = 30–35% of childhood cancer: ALL 80% (80% pre-B, 20% pre-T), AML 15%, CML 5%.","Presentation: bruising/bleeding/pallor, fever/sepsis, nodes/spleen, bone pain/limp, headache.","Success from combination chemo, supportive care, cooperative trials, risk stratification.","NCI standard risk: age 1 to <10 and WBC <50. Everything else high risk. Plus CNS status (LP), testes, genetics, response.","Good: t(12;21) ETV6-RUNX1, hyperdiploid >50, trisomy 4/10/17. Bad: Ph t(9;22), MLL 11q23, hypodiploid <44, iAMP21.","Response: M1 marrow <5% blasts; MRD-negative (≤0.01%) = best predictor.","Phases: induction (steroid, asparaginase, CNS prophylaxis) → intensification → CNS therapy (IT chemo, dex, HD-MTX; CRT only for florid CNS/relapse/pre-transplant) → maintenance (MTX + 6-MP, VCR/steroid pulses). Compliance >95%.","Targeted: imatinib (Ph+), blinatumomab (CD19×CD3 BiTE), inotuzumab (CD22), CAR-T. CRS → tocilizumab.","Peds AML: bleeding, gum swelling; 6–9 months inpatient; worse prognosis; no transplant in CR1 for t(8;21)/inv(16)."],
cards:[["Share of childhood leukemia that is ALL / AML / CML?","~80% / 15% / 5%."],["B vs T lineage split in pediatric ALL?","~80% precursor B, ~20% precursor T."],["Five classic presentations of childhood leukemia?","Bruising/bleeding/pallor, fever, lymphadenopathy/splenomegaly, bone pain/limp, headache."],["NCI standard-risk ALL?","Age ≥1 and <10 years and WBC <50 × 10⁹/L."],["Two favourable cytogenetic features in ALL?","t(12;21) ETV6-RUNX1 and hyperdiploidy (>50 chromosomes)."],["Four unfavourable cytogenetic features in ALL?","t(9;22) Ph+, MLL (11q23) rearrangement, hypodiploidy (<44), iAMP21."],["What is an M1 marrow?","<5% blasts on visual review."],["What is MRD and why does it matter?","Minimal residual disease: leukemia below microscopic detection (flow/PCR). The strongest predictor of relapse."],["Three drug types in ALL induction?","Corticosteroids, asparaginase, CNS prophylaxis (intrathecal chemo)."],["Backbone of ALL maintenance?","Methotrexate + 6-mercaptopurine (with vincristine and steroid pulses)."],["Why was cranial radiation largely abandoned?","Late neurocognitive effects (lower IQ scores) in developing brains."],["When is cranial radiation still used in ALL?","Florid CNS disease at diagnosis, relapse, or before transplant."],["Blinatumomab mechanism?","Bispecific T-cell engager binding CD19 on B-blasts and CD3 on T cells."],["Inotuzumab target?","CD22 (antibody-drug conjugate with calicheamicin)."],["Treatment of cytokine release syndrome?","IL-6 blockade with tocilizumab."],["Two ways pediatric AML differs from ALL?","Bleeding/gum swelling at presentation; more intense inpatient therapy (6–9 months) with poorer prognosis."],["Pediatric AML genetics where transplant in first remission is avoided?","t(8;21) and inv(16) (good risk)."]]},

{id:"w11-testing", title:"Specialized Testing for Hematological Malignancies", who:"Drs. Chin-Yee, Sangle, Solh & Hsia", y:2, mins:10,
big:"When a patient has fever and pancytopenia, the bone marrow answers the question: empty (aplastic anemia), packed with one abnormal cell (leukemia, e.g. APL), or full but dysfunctional (MDS). Morphology, flow, cytogenetics and molecular tests each add a piece.",
los:["Describe an approach to the patient with a fever","List differential diagnoses of pancytopenia","Describe bone marrow aspiration and core biopsy and its risks","List and describe appropriate testing for a suspected bone marrow disorder","Describe the epidemiology and presentation of aplastic anemia","List the management options for aplastic anemia","Compare and contrast Fanconi anemia and dyskeratosis congenita","Describe the laboratory abnormalities of acute promyelocytic leukemia","Describe the clinical relevance of genetic abnormalities in MDS and APL"],
secs:[
{t:"Fever and pancytopenia: where to start", lo:[1,2], y:"H", h:`
<p class="why">Fever plus low counts can be an infection caused by marrow failure, or the marrow disease itself.</p>
<p><b>Fever</b> = core temperature <span class="k">&gt;38°C</span>. Differential: infection, malignancy, autoimmune/inflammatory disease, drugs, endocrine, others.</p>
<div class="case"><b>Case 1</b>: 25-year-old student with intermittent fevers, fatigue, bruising at the sock line and gum bleeding. WBC 1.1, Hb 65, MCV 91, platelets 35; neutrophils 11%. → <b>Pancytopenia</b> with relative neutropenia and a <b>normal MCV</b>. Bleeding from thrombocytopenia; fevers from infection due to neutropenia (or from a marrow disease such as acute leukemia).</div>
<p><b>Pancytopenia differential</b>: rule out infection first. The module sorts causes by mechanism:</p>
<table class="tbl"><tr><th>Mechanism</th><th>Examples</th></tr>
<tr><td><b>Decreased production</b></td><td><span class="k">Aplastic anemia, MDS, acute leukemia</span>, marrow infiltration (myelophthisis: lymphoma, metastases), myelofibrosis, B12/folate deficiency, drugs, viral infection</td></tr>
<tr><td><b>Increased destruction</b></td><td>Immune (connective tissue/autoimmune disorders), consumption</td></tr>
<tr><td><b>Sequestration</b></td><td>Splenomegaly (hypersplenism)</td></tr></table>
<p class="small">The module's own disorder list is an interactive image that isn't readable here; the examples above are the standard ones. The module adds that most marrow disorders (MDS, CMML, AML, myelofibrosis) occur in older adults and are very rare in children.</p>
`},
{t:"Bone marrow sampling and the five tests", lo:[3,4], y:"H", h:`
<p class="why">Know where you can safely put the needle, and what each test on the sample tells you.</p>
<p><b>Site</b>: the <span class="k">posterior superior iliac spine (PSIS)</span> is the safest site for both aspirate and core biopsy.</p>
<ul><li><b>Sternum</b>: aspirate only (adults and children). <span class="k">Never a core from the sternum</span> (too close to the heart).</li>
<li><b>Tibia</b>: aspirate in <b>children only</b>; never a core.</li>
<li><b>Never</b> sample the skull or ribs.</li></ul>
<p class="small">Main risks are pain, bleeding and infection; serious harm comes mostly from choosing the wrong site (the sternal core is the classic danger).</p>
<table class="tbl"><tr><th>Test</th><th>What it shows</th></tr>
<tr><td>1. <b>Aspirate morphology</b></td><td>The cells under the microscope: maturation, dysplasia, blasts. Normal <span class="k">myeloid:erythroid ratio 1:1 to 3:1</span>.</td></tr>
<tr><td>2. <b>Flow cytometry</b></td><td>Surface markers (CD numbers) on intact cells: lineage, blast count, clonality</td></tr>
<tr><td>3. <b>Cytogenetics</b></td><td>Chromosome structure: karyotype, FISH. e.g. <span class="k">del(5q) in MDS</span>, t(15;17) in APL</td></tr>
<tr><td>4. <b>Molecular genetics</b></td><td>Mutations within genes, e.g. <span class="k">SF3B1 in MDS with ring sideroblasts</span></td></tr>
<tr><td>5. <b>Core biopsy pathology</b></td><td>Architecture and <span class="k">cellularity (≈ 100 − age %)</span>, fibrosis, infiltration</td></tr></table>
<p class="small">Reading karyotypes: "46,XY[20]" means 20 cells examined, all with a normal male karyotype. You won't be asked to interpret flow plots or karyotype images.</p>
`},
{t:"Aplastic anemia", lo:[5,6], y:"H", h:`
<p class="why">An empty marrow with normal cells and normal genetics: the factory has simply shut down.</p>
<p><b>Case 1 results</b>: paucicellular aspirate and <span class="k">markedly hypocellular core</span> with only lymphocytes and plasma cells; <b>no erythroid or myeloid precursors and no megakaryocytes</b>. Flow normal (&lt;3% blasts, polyclonal lymphocytes). Karyotype 46,XY normal. No infiltration, no dysplasia → <b>aplastic anemia</b>.</p>
<ul><li><b>Definition</b>: a hematopoietic stem cell disorder with markedly reduced marrow cellularity and deficient blood cell production. <span class="k">It is not a cancer.</span></li>
<li><b>Causes</b>: congenital (Fanconi anemia, dyskeratosis congenita) or acquired: <span class="k">idiopathic (most common)</span>, pregnancy, drugs, viruses (including hepatitis that is non-A, non-B, non-C).</li>
<li><b>Epidemiology</b>: very rare. About 2 per million in Western Europe and the US; 4–5 per million in China, Southeast Asia and Mexico. <span class="k">Bimodal</span>: children and young adults, and a second peak over 60.</li></ul>
<p><b>Management</b>:</p>
<ol class="steps"><li>Supportive: transfusions, antibiotics.</li>
<li><span class="k">Immunosuppression: antithymocyte globulin (ATG) + cyclosporine</span> (most acquired AA is T-cell attack on stem cells).</li>
<li><span class="k">Stem cell transplant</span> in selected cases.</li></ol>
`},
{t:"Fanconi anemia vs dyskeratosis congenita", lo:[7], y:"M", h:`
<p class="why">If you suspect a congenital cause, ask about family history and milestones and look for these physical signs.</p>
<table class="tbl"><tr><th></th><th>Fanconi anemia</th><th>Dyskeratosis congenita</th></tr>
<tr><td>What it is</td><td>Inherited marrow failure (DNA repair defect)</td><td>Inherited marrow failure (telomere defect)</td></tr>
<tr><td>Hallmark findings</td><td>Birth defects: <span class="k">short stature, thumb and arm (radial) defects</span> (e.g. triphalangeal thumb), skin pigmentation, ear/eye, heart and kidney defects</td><td><span class="k">Triad: skin hyperpigmentation (lacy, neck and back), nail dystrophy, oral leukoplakia</span></td></tr>
<tr><td>Other</td><td>High leukemia risk</td><td>Rare (~1 per million). Deaths from marrow failure, pulmonary fibrosis, cancer</td></tr></table>
`},
{t:"APL: the lab picture and why it bleeds", lo:[8,9], y:"H", h:`
<p class="why">APL kills early by bleeding but is highly curable, so recognising the lab pattern fast saves lives.</p>
<div class="case"><b>Case 2</b>: 44-year-old man, 3 weeks of fatigue, light-headedness, low-grade fever, two syncopal episodes, shoulder bruise. WBC 3.7, Hb 69, MCV 76, platelets 12, <b>INR 2.0</b>, aPTT 30, <b>D-dimer 4399</b>, LDH 410. Marrow ~100% cellular, packed with abnormal promyelocytes.</div>
<table class="tbl"><tr><th>Level</th><th>Finding</th></tr>
<tr><td><b>Blood counts</b></td><td>Cytopenias; WBC usually low in classic APL. Coagulopathy: <span class="k">high INR, very high D-dimer, low fibrinogen</span> (DIC)</td></tr>
<tr><td><b>Film / marrow</b></td><td>Abnormal promyelocytes with granular cytoplasm and folded nuclei; <span class="k">numerous Auer rods</span> (pink needles, often in bundles)</td></tr>
<tr><td><b>Flow</b></td><td>CD117, CD33, CD13, MPO, dim CD15; <span class="k">negative for CD34 and HLA-DR</span> (many other AMLs express them)</td></tr>
<tr><td><b>Confirmatory</b></td><td><span class="k">t(15;17) on karyotype; PML-RARA fusion on FISH</span> (RARα = retinoic acid receptor alpha)</td></tr></table>
<p><b>Epidemiology</b>: 10–15% of AML; median age 40; M:F 1:1; more common in Hispanic patients with AML (20–30%).</p>
<p><b>Same as other AMLs</b>: constitutional symptoms, cytopenias, tumour lysis, leukostasis. <b>Different</b>: <span class="k">high risk of early death before or early in therapy, usually from hemorrhage (often fatal intracranial bleeding)</span>.</p>
<p><b>Why it bleeds</b>, three mechanisms:</p>
<ul><li><b>DIC</b>: malignant promyelocyte granules release procoagulants (tissue factor, a cysteine-protease "cancer procoagulant", IL-1) that trigger clotting and consume factors.</li>
<li><b>Hyperfibrinolysis</b>: overproduction of t-PA and u-PA; annexin II (on APL cells) increases plasmin formation about 60-fold.</li>
<li><b>Thrombocytopenia</b>.</li></ul>
<p class="small">Subtypes: hypergranular (typical, M3) 75%, WBC usually low; microgranular (M3v) 25%, WBC &gt;10.</p>
`},
{t:"MDS: genetics with clinical meaning", lo:[9], y:"M", h:`
<p class="why">MDS is a full but dysfunctional marrow in an older patient. Its genetic changes guide diagnosis and treatment.</p>
<div class="case"><b>Case 3</b>: 44-year-old man with fevers, night sweats, easy bruising. WBC 2.3, Hb 116, <b>MCV 105, RDW 24</b>, platelets 46: macrocytic pancytopenia.</div>
<ul><li><b>Definition</b>: clonal stem cell malignancies with <span class="k">ineffective hematopoiesis</span> in one or more lineages, peripheral cytopenias, and <span class="k">risk of transformation to AML</span>.</li>
<li><b>Epidemiology</b>: about 3–4 per 100,000, but about 1 in 1000 elderly; <span class="k">median age 65–70</span>.</li>
<li><b>Cause</b>: idiopathic, or after chemo, radiation or environmental toxins; sometimes an underlying hereditary disorder.</li>
<li><b>Presentation</b>: anemia in 80–90% (normocytic or macrocytic); neutropenia 40%; thrombocytopenia 30–45%. Deaths are from <b>infection and bleeding</b>.</li>
<li><b>Genetics</b>: <span class="k">del(5q)</span> (cytogenetic example) and <span class="k">SF3B1 mutation in MDS with ring sideroblasts</span> (molecular example) define subtypes with distinct behaviour.</li></ul>
<p><b>Management by risk</b>: lower risk → quality of life, transfusions, sometimes erythropoietin, manage iron overload. Higher risk → change the disease course, sometimes stem cell transplant. See the MDS module (week 9).</p>
`}
],
rr:["Fever >38°C. Fever + pancytopenia: rule out infection; production vs destruction vs sequestration.","Marrow: PSIS safest for aspirate and core. Sternum aspirate only (never core). Tibia aspirate in children only. Never skull or ribs.","Five tests: aspirate morphology (M:E 1:1–3:1), flow, cytogenetics (karyotype/FISH), molecular, core (cellularity ≈ 100 − age).","Aplastic anemia: hypocellular marrow, no precursors, normal flow and karyotype; not cancer; idiopathic most common; bimodal; ATG + cyclosporine, transplant.","Fanconi: short stature, thumb/radial defects, pigmentation. Dyskeratosis congenita: pigmentation, nail dystrophy, oral leukoplakia.","APL: DIC (high INR, D-dimer), many Auer rods, CD34−/HLA-DR−, t(15;17) PML-RARA by karyotype/FISH; early death from hemorrhage (ICH).","APL bleeding = DIC + hyperfibrinolysis (t-PA, u-PA, annexin II) + low platelets. M3 (WBC low, 75%) vs M3v (WBC >10, 25%).","MDS: older, ineffective hematopoiesis, macrocytic cytopenias, AML risk. del(5q); SF3B1 = ring sideroblasts."],
cards:[["Safest site for marrow aspirate and core?","Posterior superior iliac spine (PSIS)."],["Why never a core biopsy from the sternum?","Too close to the heart."],["Where can a tibial aspirate be taken?","Children only (never a core)."],["Normal marrow myeloid:erythroid ratio?","1:1 to 3:1"],["Rule of thumb for normal marrow cellularity?","100 − age (%)."],["Cytogenetics vs molecular genetics?","Cytogenetics = chromosome structure (karyotype, FISH). Molecular = mutations within genes (PCR, sequencing)."],["Cytogenetic and molecular examples in MDS?","del(5q); SF3B1 mutation (ring sideroblasts)."],["Marrow findings in aplastic anemia?","Markedly hypocellular, only lymphocytes and plasma cells, no precursors or megakaryocytes; normal flow and karyotype."],["Most common cause of acquired aplastic anemia?","Idiopathic."],["Age pattern of aplastic anemia?","Bimodal: children/young adults and >60."],["Immunosuppressive therapy for aplastic anemia?","Antithymocyte globulin (ATG) + cyclosporine."],["Triad of dyskeratosis congenita?","Skin hyperpigmentation, nail dystrophy, oral leukoplakia."],["Classic physical findings of Fanconi anemia?","Short stature, thumb/radial defects (triphalangeal thumb), skin pigmentation."],["Flow cytometry clue to APL?","CD33/CD13/CD117/MPO positive but CD34 and HLA-DR negative."],["Confirmatory test for APL?","Karyotype t(15;17) and FISH for PML-RARA."],["Main cause of early death in APL?","Hemorrhage, often intracranial, from DIC and hyperfibrinolysis."],["Three bleeding mechanisms in APL?","DIC, abnormal (excess) fibrinolysis, thrombocytopenia."],["Median age at APL diagnosis?","About 40 years."],["Median age at MDS diagnosis?","65–70 years."]]}
]},

{name:"3 · High platelets, high red cells and MPNs", lectures:[

{id:"w11-thrombocytosis", title:"Approach to Thrombocytosis", who:"Lecture slides", y:2, mins:5,
big:"A high platelet count is usually reactive (infection, inflammation, iron deficiency, bleeding), even when it's over 1000. Look for the secondary cause first; only if you can't find one, test for an MPN, which is the kind that clots.",
los:["Define thrombocytosis and extreme thrombocytosis, and recognise a spurious count","Distinguish primary (clonal) from secondary (reactive) causes","Outline the work-up of thrombocytosis","Describe management and the complications of MPN-related thrombocytosis"],
secs:[
{t:"Definitions and false alarms", lo:[1], y:"H", h:`
<p>Platelets are small disc-shaped cell fragments essential for clotting. Normal range: <span class="k">150–400 × 10⁹/L</span>.</p>
<table class="tbl"><tr><th>Term</th><th>Platelet count</th></tr>
<tr><td><b>Thrombocytosis</b></td><td><span class="k">≥450 × 10⁹/L</span></td></tr>
<tr><td><b>Extreme thrombocytosis</b></td><td><span class="k">≥1000 × 10⁹/L</span> (up to 5% of patients with thrombocytosis)</td></tr></table>
<p><b>Spurious (false) thrombocytosis</b> is rare: the counter mistakes small non-platelet particles for platelets. <span class="k">Red cell fragments</span>, cryoglobulin crystals, fragments of neoplastic cells, bacteria. Check the blood film.</p>
`},
{t:"Primary vs secondary causes", lo:[2], y:"H", h:`
<p class="why">Most high platelet counts are a reaction, not a disease of the marrow.</p>
<div class="cmp"><div><h5>Primary (clonal): defect inside the stem cell</h5><ul><li><b>MPNs</b>: essential thrombocythemia, polycythemia vera, primary myelofibrosis, CML</li><li>MDS/MPN overlap syndromes</li><li>Congenital: familial thrombocytosis</li></ul></div><div><h5>Secondary (reactive): something outside drives the marrow</h5><ul><li><span class="k">Infection</span> (acute or chronic)</li><li><span class="k">Inflammation</span>: IBD, RA, SLE</li><li>Tissue damage: trauma, surgery, burns</li><li><span class="k">Iron deficiency</span></li><li>Hemorrhage or hemolysis</li><li>Hyposplenism (surgical or functional)</li><li>Malignancy: lung, breast, ovarian, colorectal; lymphoma</li><li>Rebound after myelosuppression</li></ul></div></div>
<p><span class="k">Secondary causes are more common than primary</span>: 88% of patients with platelets ≥500 had a secondary cause, and so did <span class="k">82% with extreme thrombocytosis (≥1000)</span>. A very high count does not mean an MPN (slide quiz).</p>
`},
{t:"Work-up: secondary causes first", lo:[3], y:"H", h:`
<ol class="steps"><li><b>History and physical</b> for both. Secondary: symptoms of infection, inflammation, tissue damage, bleeding, iron deficiency, malignancy. Primary: B symptoms, thrombosis, symptoms of splenomegaly. Exam: vitals; signs of infection, inflammation, malignancy, hemolysis, bleeding; <b>spleen, liver, lymph nodes</b>.</li>
<li><b>Tests for secondary causes</b>: CBC with differential and <b>blood film</b>; <span class="k">ferritin</span> (iron deficiency); hemolysis screen if suspected (bilirubin, LDH, reticulocytes, haptoglobin, DAT); other tests guided by history (infection, cancer work-up).</li>
<li><b>No secondary cause → investigate for a primary cause (MPN)</b>:<ul><li>CBC, differential and film: other lineages up? Immature myeloid cells (suggest CML or myelofibrosis)?</li><li><b>Driver mutation testing</b> (table below).</li><li>Bone marrow aspirate and core biopsy.</li></ul></li></ol>
<table class="tbl"><tr><th>MPN</th><th>Driver mutations</th></tr>
<tr><td>CML</td><td><span class="k">BCR::ABL1</span> rearrangement</td></tr>
<tr><td>ET</td><td><span class="k">JAK2 V617F, CALR, MPL W515L/K</span></td></tr>
<tr><td>PV</td><td>JAK2 V617F, JAK2 exon 12</td></tr>
<tr><td>PMF</td><td>JAK2 V617F, CALR, MPL W515L/K</td></tr></table>
<p class="small">Slide quiz traps: don't complete an MPN work-up before assessing secondary causes, and don't do a bone marrow when a secondary cause is suspected.</p>
`},
{t:"Management and complications", lo:[4], y:"H", h:`
<ul><li><b>Secondary</b>: treat the cause (iron for iron deficiency, antibiotics for infection). The count settles on its own.</li>
<li><b>Primary</b>: treatment depends on which MPN (see Myeloproliferative Neoplasms).</li></ul>
<p><b>Complications of MPN thrombocytosis</b> (<span class="k">thrombosis is linked to primary, not reactive, thrombocytosis</span>):</p>
<ul><li><span class="k">Arterial and venous thrombosis</span>.</li>
<li><b>Bleeding</b>, mainly at very high counts (especially ≥1000), from an <span class="k">acquired von Willebrand syndrome</span>: huge numbers of platelets bind and clear the large VWF multimers.</li></ul>
`}
],
rr:["Platelets 150–400. Thrombocytosis ≥450; extreme ≥1000 (up to 5%).","Spurious: red cell fragments, cryoglobulins, tumour cell fragments, bacteria. Check the film.","Primary: ET, PV, PMF, CML, MDS/MPN, familial. Secondary: infection, inflammation, tissue damage, iron deficiency, bleeding/hemolysis, hyposplenism, cancer, rebound.","Secondary is commoner: 88% at ≥500, 82% even at ≥1000.","Work-up: H&P → CBC/diff/film, ferritin, hemolysis screen → only then JAK2/CALR/MPL/BCR::ABL1 and marrow.","MPN thrombocytosis: arterial + venous thrombosis; bleeding at very high counts from acquired von Willebrand syndrome. Reactive thrombocytosis doesn't clot."],
cards:[["Platelet count that defines thrombocytosis?","≥450 × 10⁹/L"],["Extreme thrombocytosis?","≥1000 × 10⁹/L"],["Four causes of spurious thrombocytosis?","Red cell fragments, cryoglobulin crystals, neoplastic cell fragments, bacteria."],["Are most cases of extreme thrombocytosis primary?","No: about 82% are secondary (reactive)."],["Name six secondary causes of thrombocytosis.","Infection, inflammation, tissue damage (surgery, trauma, burns), iron deficiency, bleeding/hemolysis, hyposplenism, cancer, rebound after myelosuppression."],["Key blood test for a common reactive cause?","Ferritin (iron deficiency)."],["Driver mutations to test in suspected ET?","JAK2 V617F, CALR, MPL W515L/K (and BCR::ABL1 to exclude CML)."],["Should a marrow be done if a secondary cause is suspected?","No."],["Are thrombotic complications linked to primary or reactive thrombocytosis?","Primary (MPN)."],["Why do patients with very high platelet counts bleed?","Acquired von Willebrand syndrome (platelets absorb and clear large VWF multimers)."]]},

{id:"w11-mpn", title:"Myeloproliferative Neoplasms: PV, ET, MF", who:"Dr. Cyrus Hsia", y:3, mins:11,
big:"MPNs are stem-cell cancers in which one acquired mutation (BCR-ABL in CML; JAK2, CALR or MPL in the others) switches growth signalling on permanently. Which cell line overflows names the disease; thrombosis, bleeding and progression to myelofibrosis or AML are what harm patients.",
los:["Discuss the stem cell as the origin of myeloproliferative neoplasms","Distinguish the common features of the myeloproliferative neoplasms","Describe the clinical presentations of the myeloproliferative neoplasms","Describe how to reach the diagnosis of each myeloproliferative neoplasm","List the gene mutations in the myeloproliferative neoplasms"],
secs:[
{t:"What an MPN is", lo:[1,2], y:"H", h:`
<p class="why">Learn the shared features once and each MPN becomes a variation on the theme.</p>
<p><b>Definition</b>: a heterogeneous group of hematologic malignancies from <span class="k">clonal stem cells that produce an excess (cytosis) of one or more myeloid lines</span>: granulocytes, red cells and/or megakaryocytes/platelets. Unlike acute leukemia, the cells still mature and work, there are just too many.</p>
<p class="flow">Proto-oncogene → mutation or translocation (spontaneous, radiation, chemical, viral) → oncogene → uncontrolled proliferation</p>
<p><b>The four classic MPNs</b>: <span class="k">CML, polycythemia vera (PV), essential thrombocythemia (ET), myelofibrosis (MF)</span>.</p>
<p><b>Epidemiology</b>: each about 0.3–4 per 100,000; male:female 1.2:1; <span class="k">mean age &gt;60</span>.</p>
<p><b>Common features</b> (summary slide):</p>
<ul><li>Arise from mutations in the <span class="k">stem cell compartment</span>.</li>
<li>Uncontrolled growth of early marrow cells, <span class="k">splenomegaly</span>, and <span class="k">risk of transformation to AML</span>.</li>
<li>Each has its own WHO 2016 diagnostic criteria.</li>
<li>Acquired mutations: <b>JAK2 V617F, JAK2 exon 12, MPL, CALR</b>.</li>
<li>Morbidity and mortality come from <span class="k">thrombosis, bleeding, and progression to myelofibrosis or AML</span>.</li></ul>
<p class="small">History (recognise): Dameshek linked PV, ET, MF and CML in 1951; JAK2 V617F described in 2005; renamed "neoplasms" by WHO in 2008.</p>
`},
{t:"Driver mutations and JAK2", lo:[1,5], y:"H", h:`
<p class="why">The mutation is the diagnostic test, and it explains why the disease behaves as it does.</p>
<table class="tbl"><tr><th>MPN</th><th>Driver</th><th>Frequency</th><th>Main picture</th></tr>
<tr><td><b>CML</b></td><td>Philadelphia chromosome (<span class="k">BCR-ABL</span>)</td><td><span class="k">100%</span></td><td>Neutrophilia with left shift</td></tr>
<tr><td><b>PV</b></td><td><span class="k">JAK2 V617F</span> (+ JAK2 exon 12)</td><td><span class="k">&gt;90–95%</span> V617F; ~97% with exon 12</td><td>Erythrocytosis</td></tr>
<tr><td><b>ET</b></td><td>JAK2 V617F; else CALR or MPL</td><td><span class="k">50–60%</span> JAK2</td><td>Thrombocytosis</td></tr>
<tr><td><b>MF</b></td><td>JAK2 V617F; else CALR or MPL</td><td><span class="k">50–60%</span> JAK2</td><td>Pancytopenia from marrow fibrosis</td></tr></table>
<p><b>How JAK2 V617F works.</b> JAK2 is a cytoplasmic tyrosine kinase attached to the inside of cytokine receptors, including the <b>EPO receptor</b>. Normally it fires only when EPO binds. The V617F mutation (valine → phenylalanine at position 617) sits in the <span class="k">JH2 pseudokinase domain, which normally switches JAK2 off</span>. With that brake broken, JAK2 signals (STAT, PI3K, RAS-MAPK) <span class="k">without any cytokine</span>. The gene is on chromosome 9p.</p>
<p>Because JAK2 also serves the thrombopoietin and G-CSF receptors, PV often raises <b>all three</b> lines, not just red cells.</p>
`},
{t:"Telling the MPNs apart", lo:[2,3,4], y:"H", h:`
<table class="tbl"><tr><th></th><th>PV</th><th>ET</th><th>MF</th></tr>
<tr><td>Typical CBC</td><td><span class="k">High Hb</span> (often WBC and platelets up too)</td><td><span class="k">High platelets</span> only</td><td><span class="k">Pancytopenia</span> (early can be high)</td></tr>
<tr><td>Classic case</td><td>50 y man, fatigue, dizziness, <b>itch after a bath</b>, ruddy face, splenomegaly. WBC 14, Hb 220, Plt 550</td><td>70 y woman, incidental platelets 980, mild splenomegaly</td><td>60 y man, fatigue, <b>early satiety</b>, weight loss, <b>marked splenomegaly</b>. WBC 2, Hb 56, Plt 52</td></tr>
<tr><td>Film</td><td>Crowded red cells</td><td>Many (often large) platelets</td><td><span class="k">Teardrop cells, leukoerythroblastic</span></td></tr>
<tr><td>First thing to exclude</td><td>Secondary erythrocytosis</td><td>Reactive thrombocytosis</td><td>Other causes of pancytopenia</td></tr>
<tr><td>Prognosis</td><td>Untreated 2–3 years; treated slightly reduced</td><td>Slightly below normal lifespan</td><td>Worst of the three</td></tr></table>
`},
{t:"Polycythemia vera", lo:[3,4], y:"H", h:`
<p class="why">First prove the red cell mass is truly up, then decide primary vs secondary. The clinical features and the full work-up are in Approach to Erythrocytosis.</p>
<ul><li><b>Apparent (relative) polycythemia</b>: plasma volume down, red cell mass normal. Dehydration, diuretics, blood loss.</li>
<li><b>True polycythemia</b>: primary (<b>PV</b>) or secondary (hypoxia such as lung disease; EPO-secreting kidney or liver cancers; EPO doping or testosterone).</li></ul>
<table class="tbl"><tr><th>WHO 2016 PV criteria</th><th>Detail</th></tr>
<tr><td>Major 1</td><td><span class="k">Hb &gt;165 g/L (men) or &gt;160 g/L (women)</span>; or Hct &gt;49% / &gt;48%; or increased red cell mass</td></tr>
<tr><td>Major 2</td><td>Marrow: hypercellular for age with proliferation of all three lines (<b>panmyelosis</b>), pleomorphic mature megakaryocytes</td></tr>
<tr><td>Major 3</td><td><span class="k">JAK2 V617F or JAK2 exon 12 mutation</span></td></tr>
<tr><td>Minor</td><td><span class="k">Subnormal serum EPO</span></td></tr></table>
<p>Diagnosis: <span class="k">all 3 major, or the first 2 major + the minor</span>. A marrow may not be needed if Hb is &gt;185 (men) or &gt;165 (women) with the JAK2 mutation and low EPO.</p>
<p><b>Management</b> (goal: prevent thrombosis):</p>
<ul><li><span class="k">Low-dose ASA 81 mg daily</span> for all.</li>
<li><b>High risk</b> (<span class="k">age ≥60 or prior thrombosis</span>) → <span class="k">hydroxyurea</span> (cytoreduction) ± phlebotomy.</li>
<li><b>Low risk</b> → <span class="k">phlebotomy</span>.</li>
<li>Reduce conventional cardiovascular risk factors.</li></ul>
<p><b>Complications</b>: arterial and venous thrombosis, bleeding, AML, myelofibrosis.</p>
`},
{t:"Essential thrombocythemia", lo:[3,4], y:"H", h:`
<p class="why">ET is a diagnosis of exclusion: rule out reactive thrombocytosis and the other MPNs.</p>
<p>Reactive causes to exclude: infection, inflammatory disorders, cancer, chronic iron deficiency (see Approach to Thrombocytosis). ET can present with <b>bleeding or thrombosis</b>.</p>
<table class="tbl"><tr><th>WHO 2016 ET criteria</th><th>Detail</th></tr>
<tr><td>Major 1</td><td><span class="k">Platelets ≥450 × 10⁹/L</span></td></tr>
<tr><td>Major 2</td><td>Marrow: proliferation mainly of <b>megakaryocytes</b> (enlarged, mature, hyperlobulated nuclei); no significant increase in granulocyte or red cell production; at most minor reticulin fibrosis</td></tr>
<tr><td>Major 3</td><td><span class="k">Not meeting criteria for CML (BCR-ABL+), PV, PMF, MDS</span> or other myeloid neoplasm</td></tr>
<tr><td>Major 4</td><td><span class="k">JAK2, CALR or MPL mutation</span></td></tr>
<tr><td>Minor</td><td>Another clonal marker, or no evidence of reactive thrombocytosis</td></tr></table>
<p>Diagnosis: all 4 major, or the first 3 major + the minor.</p>
<p><b>Management</b>: ASA 81 mg daily; <b>high risk (age ≥60 or prior thrombosis) → hydroxyurea</b>; <span class="k">low risk → monitor only</span> (no phlebotomy: it's platelets, not red cells, that are high); reduce cardiovascular risks.</p>
<p><b>Complications</b>: thrombosis (arterial and venous), bleeding, AML, myelofibrosis.</p>
`},
{t:"Myelofibrosis", lo:[3,4], y:"H", h:`
<p class="why">When the marrow scars, blood-making moves to the spleen and liver, and the film shows the cells squeezed out.</p>
<ul><li><b>Presentation</b>: fatigue, <span class="k">early satiety and weight loss</span> (huge spleen), <span class="k">marked splenomegaly</span>, cytopenias.</li>
<li><b>Film</b>: <span class="k">teardrop cells</span> (dacrocytes, red cells deformed squeezing out of a fibrotic marrow) and a <span class="k">leukoerythroblastic picture</span> (myelocytes and nucleated red cells in blood).</li>
<li><b>Marrow</b>: megakaryocyte proliferation with atypia and <b>reticulin and/or collagen fibrosis</b> (silver stain shows black fibres). Aspirate is often a "dry tap".</li></ul>
<table class="tbl"><tr><th>WHO 2016 PMF</th><th>Criteria</th></tr>
<tr><td>Major (all 3 required)</td><td>1. Megakaryocyte proliferation and atypia with <span class="k">reticulin/collagen fibrosis grade 2–3</span>. 2. <span class="k">JAK2, CALR or MPL</span> mutation, another clonal marker, or no reactive cause of fibrosis. 3. Not meeting criteria for another myeloid neoplasm.</td></tr>
<tr><td>Minor (≥1, on 2 consecutive tests)</td><td>Anemia not due to another condition; WBC ≥11 × 10⁹/L; palpable splenomegaly; LDH above normal; leukoerythroblastosis</td></tr></table>
<p><b>Treatment</b> (goals individualised and revisited):</p>
<ol class="steps"><li><b>Curative</b>: only <span class="k">allogeneic stem cell transplant</span>, for younger, healthier patients with severe disease.</li>
<li><b>Conventional</b>: symptom control with transfusions, steroids, hydroxyurea, erythropoietin.</li>
<li><b>Targeted</b>: <span class="k">ruxolitinib, a JAK inhibitor</span> (shrinks the spleen, eases symptoms).</li></ol>
`},
{t:"Natural history: where MPNs go", lo:[2], y:"M", h:`
<p class="why">The long-term worry in PV and ET is that they "burn out" into fibrosis or turn into AML.</p>
<table class="tbl"><tr><th>Transition</th><th>Risk on the slide</th></tr>
<tr><td>PV or ET → myelofibrosis</td><td><span class="k">10–20%</span></td></tr>
<tr><td>PV or ET → AML directly</td><td>2–7%</td></tr>
<tr><td>MF → AML</td><td><span class="k">8–30%</span></td></tr></table>
<p>Hydroxyurea lowers clotting risk but is itself a chemotherapy, which is why it's reserved for high-risk patients.</p>
`}
],
rr:["MPN = clonal stem cell disease with excess mature myeloid cells. Four classic: CML, PV, ET, MF. Mean age >60.","Shared: splenomegaly, AML risk, thrombosis, bleeding, progression to MF.","CML: BCR-ABL 100%. PV: JAK2 V617F >90–95% (+exon 12 ≈ 97%). ET and MF: JAK2 50–60%, else CALR or MPL.","JAK2 V617F breaks the JH2 pseudokinase brake → EPO-independent signalling (STAT, PI3K, MAPK); all three lines can rise.","PV WHO: Hb >165 M / >160 F, panmyelosis on marrow, JAK2; minor = low EPO. 3 major or 2 major + minor.","PV Rx: ASA 81 all; ≥60 or prior thrombosis → hydroxyurea ± phlebotomy; low risk → phlebotomy.","ET: platelets ≥450, megakaryocyte proliferation, not another MPN, JAK2/CALR/MPL. Rx: ASA; high risk → hydroxyurea; low risk → monitor.","MF: early satiety, huge spleen, pancytopenia, teardrops, leukoerythroblastic, reticulin fibrosis. Rx: allo SCT (only cure), transfusions, ruxolitinib.","PV/ET → MF 10–20%; PV/ET → AML 2–7%; MF → AML 8–30%."],
cards:[["Define a myeloproliferative neoplasm.","Clonal stem cell malignancy producing an excess of one or more mature myeloid lines (granulocytes, red cells, platelets)."],["Four classic MPNs?","CML, polycythemia vera, essential thrombocythemia, myelofibrosis."],["Five shared features of MPNs?","Stem cell origin, splenomegaly, AML risk, thrombosis/bleeding, progression to myelofibrosis."],["Frequency of BCR-ABL in CML?","100%"],["Frequency of JAK2 V617F in PV? In ET and MF?","PV >90–95%; ET and MF 50–60%."],["Other driver mutations in JAK2-negative ET and MF?","CALR and MPL (W515L/K)."],["PV mutation if JAK2 V617F is negative?","JAK2 exon 12."],["Where is the V617F mutation and what does it do?","In the JH2 pseudokinase (negative regulatory) domain; JAK2 signals without cytokine binding."],["Apparent vs true polycythemia?","Apparent: low plasma volume (dehydration, diuretics). True: increased red cell mass (primary PV or secondary)."],["WHO 2016 Hb threshold for PV?",">165 g/L men, >160 g/L women (or Hct >49% / >48%)."],["Minor criterion for PV?","Subnormal serum erythropoietin."],["High-risk PV or ET?","Age ≥60 or prior thrombosis."],["Treatment of high-risk PV?","ASA 81 mg + hydroxyurea ± phlebotomy."],["Treatment of low-risk ET?","ASA 81 mg and monitoring."],["Classic symptom after a hot bath in PV?","Pruritus (aquagenic)."],["Film findings in myelofibrosis?","Teardrop cells and leukoerythroblastic picture (immature myeloids, nucleated RBCs)."],["Why early satiety in myelofibrosis?","Massive splenomegaly from extramedullary hematopoiesis compressing the stomach."],["Only curative treatment for myelofibrosis?","Allogeneic stem cell transplant."],["JAK inhibitor used in myelofibrosis?","Ruxolitinib"],["Risk of PV/ET progressing to myelofibrosis? MF to AML?","10–20%; 8–30%."]]},

{id:"w11-erythrocytosis", title:"Approach to Erythrocytosis", who:"Dr. Selay Lam", y:3, mins:9,
big:"Red cell production is set by EPO, which the kidney makes when it senses low oxygen. So check the EPO level: low EPO means the marrow is running on its own (PV, check JAK2); normal or high EPO means something is telling a normal marrow to make more (hypoxia, a tumour, drugs).",
los:["Understand the role and production of erythropoietin","Formulate a differential diagnosis for erythrocytosis","Determine the appropriate action for different cases of erythrocytosis"],
secs:[
{t:"Erythropoietin: the oxygen thermostat", lo:[1], y:"H", h:`
<p class="why">Every branch of the erythrocytosis algorithm hangs on the EPO level, so understand what moves it.</p>
<ul><li><b>EPO</b> is a 34 kDa glycoprotein. It's made in the <b>liver</b> in the fetus and newborn, and after birth by <span class="k">interstitial (peritubular) fibroblasts of the kidney</span>.</li>
<li><b>Low oxygen</b> stabilises the transcription factor <span class="k">hypoxia-inducible factor (HIF)</span>, which (with CREB and p300) switches on the EPO gene. More kidney cells make EPO in hypoxia.</li>
<li>EPO binds <b>EPO receptors</b> on erythroid progenitors (CFU-E through basophilic erythroblast are EPO-dependent), signals through <b>JAK2</b>, and keeps them alive and dividing.</li>
<li>Feedback: anemia → less oxygen delivery → kidney makes more EPO → more red cells → normal oxygen turns EPO back down.</li></ul>
<p class="small">EPO also plays roles in wound healing and the brain's response to neuronal injury.</p>
`},
{t:"Definition and the first split", lo:[2], y:"H", h:`
<p class="why">Erythrocytosis is about increased production (destruction is rarely the issue), and the question is who's driving it.</p>
<p><b>Erythrocytosis</b>: hemoglobin above the lab reference range, <span class="k">&gt;170 g/L in men, &gt;160 g/L in women</span>.</p>
<p class="small">These are the lecture's lab cut-offs; the WHO 2016 PV criterion uses &gt;165 g/L for men (see Myeloproliferative Neoplasms). Also exclude <b>apparent</b> erythrocytosis from low plasma volume (dehydration, diuretics) before working it up.</p>
<div class="cmp"><div><h5>Primary (marrow problem)</h5><ul><li>Marrow out of control</li><li>Usually a <b>clonal</b> disorder (hematologic neoplasm)</li><li><span class="k">EPO low</span> (feedback suppresses it)</li><li>Often all three lines up</li></ul></div><div><h5>Secondary (reactive)</h5><ul><li>Marrow is normal, but something tells it to make more</li><li><span class="k">EPO normal or high</span></li><li>Usually isolated high Hb</li></ul></div></div>
<p>Then ask the same <b>What / When / How / Why</b> questions as for leukocytosis: which line, how high, since when (old results, trend), symptoms, cause, urgency of referral.</p>
`},
{t:"Causes of erythrocytosis", lo:[2], y:"H", h:`
<table class="tbl"><tr><th></th><th>Congenital</th><th>Acquired</th></tr>
<tr><td><b>Primary</b> (low EPO)</td><td>EPO receptor (EPOR) mutation</td><td><span class="k">Polycythemia vera</span></td></tr>
<tr><td><b>Secondary</b> (normal/high EPO)</td><td>Defects in the oxygen-sensing pathway (VHL incl. Chuvash polycythemia, PHD2, HIF2A); left shift of the Hb-O₂ curve (high-affinity hemoglobins, 2,3-BPG deficiency)</td><td>See below</td></tr></table>
<p><span class="k">Congenital causes are very uncommon.</span> The acquired secondary causes are the ones you'll meet:</p>
<table class="tbl"><tr><th>Group</th><th>Causes</th></tr>
<tr><td><b>Systemic hypoxia</b></td><td><span class="k">COPD, right-to-left shunt, smoking, obstructive sleep apnea, high altitude</span></td></tr>
<tr><td><b>Local (kidney) hypoxia</b></td><td>Renal artery stenosis, renal cysts, post renal transplant</td></tr>
<tr><td><b>EPO-producing tumours</b></td><td><span class="k">Cerebellar hemangioblastoma, renal cell carcinoma, hepatocellular carcinoma, pheochromocytoma</span></td></tr>
<tr><td><b>Drugs</b></td><td><span class="k">EPO, androgens (testosterone)</span>, SGLT2 inhibitors</td></tr></table>
<p class="small">Smoking raises Hb two ways: carbon monoxide blocks oxygen carriage (tissue hypoxia), and COPD adds true hypoxemia.</p>
`},
{t:"History and exam", lo:[2,3], y:"M", h:`
<p class="why">History is "extremely important": most secondary causes are found by asking.</p>
<table class="tbl"><tr><th>Ask about</th><th>Points to</th></tr>
<tr><td>Snoring, gasping, apneas at night</td><td>Obstructive sleep apnea</td></tr>
<tr><td>Smoking (with or without COPD)</td><td>Hypoxia, carbon monoxide</td></tr>
<tr><td>Heart failure symptoms; congenital heart disease</td><td>Shunt, hypoxia</td></tr>
<tr><td>Travel to or living at high altitude</td><td>Hypoxia</td></tr>
<tr><td>Exogenous steroid (testosterone) use</td><td>Drug</td></tr>
<tr><td>Constitutional symptoms</td><td>EPO-producing tumour</td></tr>
<tr><td><span class="k">Pruritus, early satiety</span></td><td>PV (itch, big spleen)</td></tr></table>
<p><b>Exam</b>: vitals (O₂ saturation), signs of hypoxia or complications, <b>clubbing</b>, murmur, heart failure signs, splenomegaly.</p>
`},
{t:"The work-up: EPO first, then JAK2", lo:[3], y:"H", h:`
<p class="why">Two tests sort almost every patient: serum EPO and JAK2 V617F.</p>
<table class="tbl"><tr><th>Result</th><th>Meaning</th><th>Next step</th></tr>
<tr><td><b>Low EPO, JAK2 V617F +</b></td><td><span class="k">Polycythemia vera</span></td><td>Treat and refer (JAK2 V617F is in &gt;90% of PV)</td></tr>
<tr><td><b>Low EPO, JAK2 V617F −</b></td><td>Possible PV with a rarer mutation</td><td><span class="k">JAK2 exon 12 testing and bone marrow</span>. Positive or consistent → PV. Negative → consider EPOR mutation testing</td></tr>
<tr><td><b>Normal/high EPO, JAK2 −</b></td><td><span class="k">Secondary erythrocytosis</span></td><td>Find the cause: <span class="k">PFTs, echocardiogram, sleep study</span>, testosterone/steroid history, CT if the rest is negative. If nothing, consider germline mutations</td></tr></table>
<div class="case"><b>Summary slide</b>: <span class="k">all cell lines up</span> → think PV: start ASA, phlebotomy, refer. <span class="k">Isolated erythrocytosis → likely secondary</span>: confirm with an EPO level; if normal or high, do PFTs, sleep study, echo, and consider CT for an EPO-producing tumour.</div>
`},
{t:"Polycythemia vera: features and treatment", lo:[2,3], y:"H", h:`
<p class="why">PV is the primary cause you can't miss: its main danger is thrombosis, and treatment is built around preventing it.</p>
<ul><li>Clonal hematopoiesis, often with raised granulocytes and platelets. Most common MPN in the US; incidence about 1.1 per 100,000 per year; slight male predominance; <span class="k">median age 60–65</span> (5% under 40).</li>
<li>Cause: acquired somatic <b>JAK2 V617F</b> (EPO-independent signalling). JAK2 V617F and exon 12 together account for <span class="k">95–99% of PV</span>, which is why all three lines are often up.</li></ul>
<table class="tbl"><tr><th>Clinical feature</th><th>Detail</th></tr>
<tr><td><span class="k">Thrombosis</span> (25%)</td><td>Arterial (MI, stroke, TIA) and venous (DVT, PE, unusual sites: abdominal veins, cerebral sinuses)</td></tr>
<tr><td>Microcirculation</td><td>Headache, visual disturbance, dizziness; <b>erythromelalgia</b> (burning red hands and feet); paresthesia</td></tr>
<tr><td>Skin</td><td><b>Plethora</b> (70%); <span class="k">pruritus, especially after a bath</span></td></tr>
<tr><td>Other</td><td>Hypertension, gout, <span class="k">splenomegaly</span> (70%); risk of AML and myelofibrosis</td></tr></table>
<p><b>Why it clots</b>: a high hematocrit raises <b>blood viscosity</b>, increases shear-induced platelet activation, and changes the red cell membrane so cells aggregate. All add up to hypercoagulability.</p>
<p><b>Management</b> (goal: decrease thrombosis risk):</p>
<ul><li><span class="k">Everyone: ASA 81 mg + keep Hct &lt;0.45</span>.</li>
<li><span class="k">Age ≥60 or prior thrombosis → high risk → cytoreduction with hydroxyurea</span>.</li>
<li>Neither → low risk → <b>phlebotomy</b>.</li></ul>
<p class="small"><b>Phlebotomy</b> (bloodletting) brings down hemoglobin only. <b>Cytoreduction</b> brings down all the counts.</p>
`},
{t:"Secondary erythrocytosis: treat the cause", lo:[3], y:"H", h:`
<ul><li><b>Treat the underlying cause</b> (CPAP for sleep apnea, stop smoking, stop testosterone, remove the tumour).</li>
<li><span class="k">Thrombosis risk is much lower than in an MPN.</span></li>
<li><span class="k">Be careful suggesting phlebotomy</span>, especially when hypoxia drives the erythrocytosis: the extra red cells are compensating for low oxygen, and removing them can make the patient worse.</li></ul>
`}
],
rr:["EPO: kidney interstitial fibroblasts (liver in fetus); hypoxia → HIF → EPO → EPO-R/JAK2 on erythroid progenitors.","Erythrocytosis: Hb >170 g/L men, >160 g/L women (lecture). Exclude apparent (dehydration, diuretics).","Primary (marrow, clonal, low EPO): PV, EPOR mutation. Secondary (normal marrow, normal/high EPO).","Secondary acquired: systemic hypoxia (COPD, shunt, smoking, OSA, altitude), renal hypoxia (RAS, cysts, transplant), tumours (cerebellar hemangioblastoma, RCC, HCC, pheo), drugs (EPO, testosterone, SGLT2i). Congenital very rare.","Work-up: EPO + JAK2 V617F. Low EPO + JAK2+ = PV. Low EPO + JAK2− → exon 12 + marrow. Normal/high EPO → PFT, echo, sleep study, testosterone, CT.","All lines up → PV: ASA, phlebotomy, refer. Isolated high Hb → likely secondary.","PV: median age 60–65; thrombosis 25%, plethora 70%, splenomegaly 70%, aquagenic pruritus, erythromelalgia, gout.","PV Rx: ASA 81 + Hct <0.45 all; ≥60 or prior clot → hydroxyurea; else phlebotomy. Phlebotomy lowers Hb only.","Secondary: treat cause; low thrombosis risk; caution with phlebotomy if hypoxia-driven."],
cards:[["Where is EPO made after birth?","Interstitial (peritubular) fibroblasts of the kidney."],["Transcription factor that switches on EPO in hypoxia?","Hypoxia-inducible factor (HIF)."],["Kinase that carries the EPO receptor's signal?","JAK2"],["Hb that defines erythrocytosis in this lecture?",">170 g/L men, >160 g/L women."],["EPO level in primary vs secondary erythrocytosis?","Primary: low. Secondary: normal or high."],["Five causes of systemic hypoxia that raise Hb?","COPD, right-to-left shunt, smoking, obstructive sleep apnea, high altitude."],["Four EPO-producing tumours?","Cerebellar hemangioblastoma, renal cell carcinoma, hepatocellular carcinoma, pheochromocytoma."],["Drugs that cause erythrocytosis?","EPO, androgens (testosterone), SGLT2 inhibitors."],["Local renal causes of erythrocytosis?","Renal artery stenosis, renal cysts, post renal transplant."],["First two tests in erythrocytosis?","Serum EPO and JAK2 V617F."],["Low EPO, JAK2 V617F negative: next?","JAK2 exon 12 testing and bone marrow biopsy."],["Normal EPO, JAK2 negative: work-up?","PFTs, echocardiogram, sleep study, testosterone/steroid history; CT if negative."],["Isolated high Hb with normal WBC and platelets: most likely?","Secondary erythrocytosis."],["Two clinical features that point to PV in the history?","Pruritus (after bathing) and early satiety (splenomegaly)."],["What is erythromelalgia?","Burning pain and redness of hands and feet from microvascular platelet activation (PV, ET)."],["Hematocrit target in PV?","<0.45"],["Phlebotomy vs hydroxyurea effect on counts?","Phlebotomy lowers Hb only; hydroxyurea lowers all counts."],["Why be cautious with phlebotomy in hypoxic secondary erythrocytosis?","The extra red cells compensate for hypoxia; removing them can worsen oxygen delivery."]]}
]}
]});
