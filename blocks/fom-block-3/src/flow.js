/* ============ DECISION FLOWCHARTS ============
   Seven charts that organise the whole block by how you'd think about a patient.
   q   = the question at the top        sum = the rules that apply to every branch
   br  = branches: n name, tell = how you know you're on this branch,
         l = lectures it draws on, r = rows [kind, html]
         kinds: tell · bug · test · do · watch · trap
   <span class="k"> = key fact from the objectives and summary slides.          */
BK.charts=[
{id:"anemia",title:"The hemoglobin is low",q:"How big are the red cells, and is the marrow keeping up?",
sum:["<b>Anemia:</b> <span class='k'>Hb &lt;135 g/L in men, &lt;115 g/L in women</span> (LHSC). Confirm it, then look at the MCV.",
"<b>The MCV splits it three ways:</b> <span class='k'>&lt;80 microcytic · 80–97 normocytic · &gt;97 macrocytic</span> (the slide's cut-off; many books use 100).",
"<b>Normocytic → reticulocyte count next.</b> Low retics = production problem; high retics = bleeding or hemolysis.",
"<b>Transfuse</b> for brisk bleeding, symptoms or <span class='k'>Hb &lt;70 g/L</span>, and draw your labs first."],
br:[
{n:"Microcytic",tell:"MCV &lt;80: too little heme or too little globin (TAILS)",l:["w9-micro","w9-hgbopathy","w9-pharm"],r:[
["test","<span class='k'>Ferritin first: &lt;30 = iron deficiency; &gt;100 = chronic inflammation</span>; 30–100 → soluble transferrin receptor"],
["tell","Iron deficiency: high RDW, high platelets, pencil cells. Thal: higher RBC count, normal RDW"],
["test","Thal suspected and iron normal → HPLC: <span class='k'>HbA2 &gt;3.5% = β-thal trait</span>; α-thal trait has a normal HPLC"],
["do","Iron: oral first (elemental dose, not enteric-coated); retics in 5–7 days, Hb up in 2–4 weeks, keep going 3–6 months after"],
["trap","<span class='k'>Replacing iron without finding the cause</span>: GI loss in men and post-menopausal women, menses, celiac"]]},
{n:"Normocytic, low retics",tell:"The marrow isn't answering",l:["w9-normo","w9-mds","w11-testing"],r:[
["tell","Empty (aplastic: pancytopenia, fatty marrow; PRCA: red cells only), abnormal (MDS), replaced (myelophthisis), or no marrow disease (inflammation, kidney/EPO)"],
["watch","Teardrops + leukoerythroblastic film = marrow infiltration or fibrosis"],
["test","Kidney function and inflammation first; then aspirate + core biopsy for marrow disease"]]},
{n:"Normocytic, high retics",tell:"Losing red cells: bleeding or hemolysis",l:["w9-normo","w9-hemolytic"],r:[
["test","<span class='k'>Hemolysis: ↑ retics, ↑ indirect bilirubin, ↑ LDH, ↓ haptoglobin</span>"],
["test","<span class='k'>Then DAT: IgG = warm AIHA; C3 = cold agglutinin</span>. DAT negative → read the film"],
["tell","Film: spherocytes (HS, warm AIHA), bite cells (G6PD), schistocytes (DIC, TTP, HUS, valve), sickle cells"],
["do","Warm AIHA → prednisone 1 mg/kg; cold → treat the cause, keep warm (steroids and splenectomy don't help)"],
["watch","<span class='k'>Schistocytes + low platelets → think TMA today</span> (see Platelets are low)"]]},
{n:"Macrocytic",tell:"MCV &gt;97: megaloblastic or not",l:["w9-macro","w9-pharm","w9-mds"],r:[
["tell","Megaloblastic film: oval macrocytes + hypersegmented neutrophils"],
["test","<span class='k'>MMA and homocysteine both high = B12; homocysteine alone = folate</span>"],
["watch","<span class='k'>Neuro signs = B12 only</span>, and can come without anemia"],
["do","B12 IM (or high-dose oral) for life if the cause persists; folate 1–5 mg/day"],
["trap","<span class='k'>Folate alone in B12 deficiency fixes the blood but not the nerves</span>"],
["tell","Not megaloblastic: alcohol, liver (targets), hypothyroid, retics, MDS in older adults"]]},
{n:"Hemoglobin variant",tell:"Family origin, newborn screen, lifelong hemolysis or pain",l:["w9-hgbopathy"],r:[
["test","Hb electrophoresis/HPLC: <span class='k'>no HbA = SS, Sβ0 or SC</span>"],
["watch","<span class='k'>Acute chest syndrome = fever + hypoxia + new infiltrate</span>; stroke; dactylitis in infants"],
["do","Pain crisis: fluids, O2, analgesia. <span class='k'>Hydroxyurea ↑ HbF</span>; penicillin to age 5; transcranial Doppler"],
["trap","Transfusing a stable patient at their baseline (~70 g/L): transfuse only if failing, unstable or Hb &lt;50"]]}
],foot:"Pancytopenia at any MCV points to the marrow: aplastic anemia, MDS, infiltration or B12 deficiency."},

{id:"bleed",title:"A patient is bleeding",q:"Platelet plug or fibrin clot, and which test is long?",
sum:["<b>First:</b> ABCs → stop the bleed and replace what's missing → only then work up the cause.",
"<b>Where they bleed:</b> <span class='k'>mucosal, petechiae, immediate = primary (platelets, vWF); joints, muscles, delayed = secondary (factors)</span>.",
"<b>Tests:</b> <span class='k'>PT/INR = VII + common; aPTT = XII, XI, IX, VIII + common</span>. Common = X, V, II, fibrinogen. Memory: 12-11-9-8 | 7 | 10-5-2-1.",
"<b>Long test → mixing study:</b> <span class='k'>corrects = deficiency; doesn't correct = inhibitor</span>."],
br:[
{n:"Massive bleed",tell:"Trauma, GI or obstetric bleed with shock",l:["w10-massive"],r:[
["do","Massive transfusion protocol: red cells, plasma, platelets early; <span class='k'>early tranexamic acid</span>; source control"],
["do","Unknown group: <span class='k'>O red cells (O-neg if female &lt;45), AB plasma</span>"],
["test","Guide with INR, aPTT, fibrinogen, platelets (or ROTEM/TEG)"],
["do","<span class='k'>Warfarin bleed → IV vitamin K + PCC</span>. Dabigatran → idarucizumab. Xa inhibitor → andexanet or PCC"]]},
{n:"Both tests normal",tell:"Mucosal bleeding with normal PT and aPTT",l:["w10-coagadult","w10-coagpeds","w10-hemostasis"],r:[
["tell","Platelet count or function, <span class='k'>VWD (commonest inherited)</span>, FXIII, fibrinolysis, vessels"],
["test","VWD panel: vWF antigen, activity (RiCof), FVIII, blood group"],
["tell","Drugs: aspirin (COX), clopidogrel (P2Y12). Glanzmann = IIb/IIIa; Bernard-Soulier = Ib/IX/V"],
["do","VWD: DDAVP, tranexamic acid, hormonal therapy for heavy menses, concentrate"],
["trap","<span class='k'>FXIII deficiency has a normal PT and aPTT</span>: umbilical stump or intracranial bleed"]]},
{n:"Isolated long aPTT",tell:"PT normal, aPTT long",l:["w10-coagadult","w10-coagpeds"],r:[
["tell","Heparin, lupus anticoagulant, VIII / IX / XI deficiency, VWD; XII and contact factors don't bleed"],
["tell","<span class='k'>Boy with joint or muscle bleeds = hemophilia</span> (A = FVIII, B = FIX, X-linked)"],
["watch","<span class='k'>Older adult, sudden skin/muscle bleeds, aPTT doesn't correct = acquired hemophilia A</span>"],
["do","Hemophilia: 1 U/kg FVIII raises it 2% (FIX 1%); CNS or surgery target &gt;100%"],
["trap","Lupus anticoagulant prolongs the aPTT but clots, not bleeds"]]},
{n:"Isolated long INR",tell:"PT/INR long, aPTT normal",l:["w10-coagadult","w10-coagpeds","w10-anticoag"],r:[
["tell","Warfarin, liver disease, vitamin K deficiency, FVII deficiency (VII has the shortest half-life)"],
["watch","Newborn bleeding days 2–7, breast-fed, no vitamin K at birth = <span class='k'>hemorrhagic disease of the newborn</span>"],
["do","Vitamin K; PCC + IV vitamin K if bleeding on warfarin"]]},
{n:"Both long",tell:"PT and aPTT both long",l:["w10-coagadult","w10-thrombocytopenia","w11-testing"],r:[
["tell","DIC, severe liver disease or vitamin K deficiency, DOACs, X / V / II / fibrinogen deficiency"],
["test","<span class='k'>DIC: low platelets and fibrinogen, high D-dimer and INR</span>"],
["watch","<span class='k'>APL presents with DIC</span>: blasts with Auer rods → ATRA the same day"],
["trap","Mild INR rise in liver disease isn't a bleeding risk on its own: the system is rebalanced"]]}
],foot:"Plasma is for bleeding or surgery with INR ≥1.8; cryoprecipitate replaces fibrinogen; PCC replaces II, VII, IX, X."},

{id:"lowplt",title:"The platelets are low",q:"Is it real, and is the marrow failing, or are platelets being used up?",
sum:["<b>Normal 150–400.</b> <span class='k'>&lt;50: bleeding with procedures; &lt;10: spontaneous bleeding</span>.",
"<b>Is it real?</b> <span class='k'>EDTA clumping → repeat in citrate</span>, and look at the film.",
"<b>Mechanism:</b> production · destruction · sequestration (spleen, rarely &lt;50) · dilution.",
"<b>Schistocytes + low platelets = thrombotic microangiopathy</b> until proven otherwise."],
br:[
{n:"Low production",tell:"Other lines low too, or a marrow cause",l:["w10-thrombocytopenia","w9-normo","w9-mds"],r:[
["tell","Aplasia, MDS, infiltration, B12/folate, alcohol, liver (less TPO), chemo"],
["test","B12/folate, liver tests, film; marrow if unexplained"]]},
{n:"ITP",tell:"Isolated low platelets, otherwise well",l:["w10-thrombocytopenia","w10-coagpeds"],r:[
["tell","<span class='k'>Isolated &lt;100, diagnosis of exclusion</span>. Kids: after a virus, 70% resolve by 6 months. Adults: chronic"],
["do","<span class='k'>Steroids first</span>, IVIg for fast rise; then rituximab, TPO mimetics, splenectomy"]]},
{n:"TTP",tell:"Very sick: schistocytes, low platelets, confusion, fever",l:["w10-thrombocytopenia"],r:[
["test","<span class='k'>Low ADAMTS-13</span>"],
["do","<span class='k'>Urgent plasma exchange</span>"],
["trap","<span class='k'>Platelet transfusion</span>: fuels the clots"]]},
{n:"HUS",tell:"Child, bloody diarrhea, then kidney injury",l:["w10-thrombocytopenia"],r:[
["tell","<span class='k'>Shiga toxin <i>E. coli</i> O157:H7</span>; ADAMTS-13 normal"],
["do","Supportive care, dialysis if needed"],
["trap","<span class='k'>Antibiotics</span>"]]},
{n:"DIC",tell:"Sepsis, trauma, obstetric catastrophe or APL",l:["w10-thrombocytopenia","w11-testing","w11-leukemia"],r:[
["test","<span class='k'>Low platelets and fibrinogen, high INR and D-dimer</span>"],
["do","<span class='k'>Treat the cause</span>. If bleeding: cryo for fibrinogen &lt;1, platelets &lt;50, plasma for raised INR"]]},
{n:"HIT",tell:"Platelets fall day 5–10 of heparin; new clot",l:["w10-thrombocytopenia","w10-anticoag"],r:[
["tell","<span class='k'>Clots, not bleeds</span>; UFH ≫ LMWH"],
["test","<span class='k'>4T score → anti-PF4 ELISA → serotonin release assay</span>"],
["do","<span class='k'>Stop all heparin; start a non-heparin anticoagulant</span> (argatroban, bivalirudin, fondaparinux, DOAC)"],
["trap","<span class='k'>Platelet transfusion; warfarin before the platelets recover</span>"]]}
],foot:"Never give platelets in TTP or HIT. Pregnant with low platelets and high liver enzymes: think HELLP."},

{id:"clot",title:"Could this be a clot?",q:"How likely is it, what proves it, and what do you treat with and for how long?",
sum:["<b>Can't diagnose VTE clinically.</b> Score first, then D-dimer or imaging.",
"<b>D-dimer:</b> <span class='k'>negative helps exclude; positive means nothing</span>.",
"<b>Treat at least 3 months.</b> Thrombolysis only for limb- or life-threatening clots.",
"<b>Prevent it:</b> prophylaxis for any non-ambulatory inpatient (dalteparin 2500 or 5000 U)."],
br:[
{n:"Leg swollen (DVT?)",tell:"Unilateral swelling, pain, risk factors",l:["w10-thrombosis"],r:[
["test","<span class='k'>Wells DVT: likely &gt;1</span>. Unlikely + negative D-dimer = no DVT"],
["test","Likely → ultrasound. Negative US + positive D-dimer → <span class='k'>repeat US in 5–7 days</span>, no anticoagulation meanwhile"]]},
{n:"Short of breath (PE?)",tell:"Pleuritic pain, tachycardia, hypoxia",l:["w10-thrombosis"],r:[
["test","<span class='k'>Wells PE: likely &gt;4</span>. Unlikely + negative D-dimer = excluded"],
["test","Otherwise CTPA or V/Q; non-diagnostic V/Q → bilateral leg ultrasound"],
["watch","More than half of PEs have no leg symptoms"]]},
{n:"Treat it",tell:"VTE confirmed",l:["w10-thrombosis","w10-anticoag"],r:[
["do","<span class='k'>DOAC</span>: rivaroxaban 15 bid ×21 d → 20 daily; apixaban 10 bid ×7 d → 5 bid; edoxaban 60 after 5 d LMWH"],
["do","Or LMWH ≥5 days + warfarin to INR 2–3; stop LMWH when INR &gt;1.9"],
["watch","<span class='k'>Cancer → LMWH, edoxaban or apixaban ≥6 months. Pregnancy → LMWH only</span>"],
["trap","Warfarin without heparin overlap: protein C falls first, so it clots before it thins"]]},
{n:"How long",tell:"After the first 3 months",l:["w10-thrombosis"],r:[
["do","<span class='k'>Reversible cause 3 months; unprovoked ≥6 months, often indefinite</span>; recurrent or strong thrombophilia lifelong"],
["test","Thrombophilia testing only if unprovoked, young, recurrent, family history or unusual site; <span class='k'>no protein C/S on warfarin</span>"],
["watch","<span class='k'>Antiphospholipid antibodies: strongest risk, arterial clots too</span>"]]},
{n:"Bleeding on a blood thinner",tell:"Serious bleed on an anticoagulant",l:["w10-anticoag","w10-massive"],r:[
["do","<span class='k'>Warfarin → vitamin K 10 mg IV + PCC</span> (or plasma)"],
["do","<span class='k'>Dabigatran → idarucizumab. Xa inhibitors → andexanet</span> (or PCC)"],
["do","<span class='k'>Heparin → protamine</span> (only partial for LMWH); fondaparinux has no antidote"],
["trap","DOAC + strong inducer (rifampin, carbamazepine, phenytoin, St John's wort) = clots; + P-gp/3A4 inhibitor = bleeding"]]}
],foot:"Low platelets on heparin with a new clot is HIT, not heparin failure: see Platelets are low."},

{id:"high",title:"A count is too high",q:"Which line is up, and is it reactive or a clone?",
sum:["<b>Use absolute counts</b> and read the film before anything else.",
"<b>Reactive is commoner</b> for every line: infection, inflammation, iron deficiency, smoking, drugs, stress.",
"<b>Clone clues:</b> more than one line up, splenomegaly, immature cells or blasts, basophilia, thrombosis, itch after a shower.",
"<b>Driver tests come after secondary causes:</b> <span class='k'>BCR::ABL1 for CML; JAK2, then CALR or MPL, for PV, ET and MF</span>."],
br:[
{n:"Blasts on the film",tell:"Immature cells, cytopenias, bleeding or infection",l:["w11-leukocytosis","w11-leukemia","w11-pedsleuk"],r:[
["watch","<span class='k'>&gt;10% blasts → call hematology the same day</span>; check DIC, leukostasis, tumour lysis"],
["test","Marrow: morphology, flow, cytogenetics, molecular. <span class='k'>≥20% blasts = AML, except t(8;21), inv(16), t(15;17)</span>"],
["watch","<span class='k'>Leukostasis: AML/ALL WBC &gt;100, CML &gt;250, CLL &gt;400</span>"],
["do","<span class='k'>APL t(15;17) → ATRA + arsenic</span>; AML → 3+7 induction; ALL → multi-year therapy with CNS protection"]]},
{n:"Neutrophils up",tell:"Mature neutrophils, often with a clear trigger",l:["w11-leukocytosis","w11-leukemia"],r:[
["tell","Reactive: infection, necrosis, steroids, lithium, G-CSF, smoking. Clues: toxic granules, Döhle bodies, no blasts"],
["watch","<span class='k'>CML: every stage of maturation, high basos and eos, splenomegaly</span>"],
["test","<span class='k'>FISH or PCR for t(9;22) BCR-ABL1</span>"],
["do","<span class='k'>CML → imatinib</span> (or nilotinib, dasatinib)"]]},
{n:"Lymphocytes up",tell:"Young and febrile, or older and well",l:["w11-leukocytosis","w11-leukemia"],r:[
["tell","Young → EBV (Monospot); repeat in 4–6 weeks"],
["test","Persistent → flow: <span class='k'>CLL = &gt;5 clonal B cells, CD5+ CD19+ CD23+, smudge cells</span>"],
["do","<span class='k'>CLL: treat only for cytopenias, bulky nodes, AIHA/ITP or B symptoms</span>"]]},
{n:"Hemoglobin up",tell:"Hb &gt;170 men, &gt;160 women (lecture)",l:["w11-erythrocytosis","w11-mpn"],r:[
["trap","Apparent erythrocytosis: dehydration, diuretics"],
["test","<span class='k'>EPO + JAK2 V617F first. Low EPO + JAK2 = PV</span>. Normal/high EPO → look for hypoxia, kidney, tumour, testosterone"],
["do","<span class='k'>PV: ASA 81 + phlebotomy to Hct &lt;0.45; age ≥60 or prior clot → hydroxyurea</span>"],
["trap","Phlebotomy in hypoxia-driven secondary erythrocytosis"]]},
{n:"Platelets up",tell:"≥450, extreme ≥1000",l:["w11-thrombocytosis","w11-mpn"],r:[
["tell","<span class='k'>Secondary is commoner, even above 1000</span>: iron deficiency, infection, inflammation, cancer, no spleen"],
["test","Film, ferritin, CRP first; only then JAK2 / CALR / MPL / BCR::ABL1 and marrow"],
["watch","ET: arterial and venous clots; <span class='k'>bleeding at very high counts from acquired von Willebrand syndrome</span>"],
["do","ET: ASA; high risk → hydroxyurea"]]},
{n:"Huge spleen, falling counts",tell:"Early satiety, teardrops, leukoerythroblastic film",l:["w11-mpn"],r:[
["tell","<span class='k'>Myelofibrosis: reticulin fibrosis, JAK2 / CALR / MPL</span>"],
["do","Ruxolitinib for spleen and symptoms; <span class='k'>allogeneic transplant is the only cure</span>"],
["watch","PV and ET can turn into MF or AML"]]}
],foot:"Leukoerythroblastic film (immature myeloid cells + nucleated red cells) means the marrow is infiltrated."},

{id:"lowwbc",title:"The white count is low or the patient is febrile on chemo",q:"How low are the neutrophils, why, and is this an emergency?",
sum:["<b>Get the differential:</b> leukopenia is usually neutropenia. <span class='k'>ANC &lt;1.5 = neutropenia; &lt;0.5 = severe</span>.",
"<b>Infection risk tracks the ANC</b>; constitutional neutropenia doesn't raise it.",
"<b>Febrile neutropenia:</b> <span class='k'>T &gt;38.3 once, or ≥38.0 for 1 h, + ANC &lt;0.5 (or expected &lt;0.5 within 48 h)</span> = oncologic emergency."],
br:[
{n:"Febrile neutropenia",tell:"Fever after chemo",l:["w11-leukopenia","w11-leukemia"],r:[
["do","Stabilise, cultures, then <span class='k'>broad-spectrum antibiotics now: carbapenem or pip-tazo ± vancomycin</span> (skin, line); admit"],
["trap","<span class='k'>Rectal exam or thermometer</span>"],
["tell","Bugs: gram-negatives (<i>Pseudomonas</i>, <i>E. coli</i>), gram-positives, herpesviruses, <i>Candida</i>, <i>Aspergillus</i>"]]},
{n:"Isolated neutropenia",tell:"Well patient, other lines normal",l:["w11-leukopenia"],r:[
["tell","Drugs (chemo, antithyroid, antiepileptic, antipsychotic, antibiotics), infection, autoimmune, B12/folate/copper, spleen"],
["do","Stop the likely drug; repeat the count"]]},
{n:"Pancytopenia",tell:"All three lines low, ± fever",l:["w11-testing","w9-normo","w9-mds"],r:[
["tell","Rule out infection first; then production vs destruction vs sequestration"],
["test","Marrow: aspirate (morphology, flow, cytogenetics, molecular) + core for cellularity (≈ 100 − age)"],
["tell","<span class='k'>Aplastic anemia: empty marrow, normal flow and karyotype; not cancer</span> → ATG + cyclosporine or transplant"],
["tell","Young with short stature, thumb defects, pigmentation → Fanconi anemia"],
["watch","Blasts on the film → acute leukemia (see A count is too high)"]]}
],foot:"Marrow sampling: posterior superior iliac spine; sternum is aspirate only; never skull or ribs."},

{id:"lump",title:"A lump, a mass or a bone lesion",q:"Benign node, lymphoma, or a plasma cell disorder?",
sum:["<b>Most enlarged nodes in primary care are benign</b> (&gt;98%).",
"<b>Red flags:</b> <span class='k'>B symptoms, supraclavicular, generalized, fixed or matted, ≥2 cm not gone after 2 weeks of antibiotics</span>, abnormal CBC or CXR.",
"<b>Tissue is the diagnosis:</b> <span class='k'>excisional biopsy is the gold standard</span>; FNA can't subtype lymphoma.",
"<b>Stage with PET/CT</b> once lymphoma is proven."],
br:[
{n:"A node",tell:"Isolated, localized or generalized lymph node",l:["w12-lad"],r:[
["tell","<span class='k'>Supraclavicular = malignancy (Virchow's)</span>; epitrochlear = syphilis; generalized = systemic"],
["tell","Differential: VITAMIN C (vascular, infection, trauma, autoimmune, metabolic, iatrogenic, neoplasm, congenital)"],
["do","Likely benign → observe 2 weeks. Persistent or red flags → CBC, LDH, CXR, ultrasound → excisional biopsy"],
["watch","Children: nodes are common; ultrasound first"]]},
{n:"Mediastinal mass",tell:"Wide mediastinum on CXR, cough, SVC signs",l:["w12-mediastinal"],r:[
["tell","<span class='k'>Anterior = 5 Ts: thymoma, terrible lymphoma, teratoma/germ cell, thyroid, thoracic aorta</span>"],
["tell","&lt;40 → lymphoma or germ cell; &gt;40 → thymoma (myasthenia)"],
["test","CT chest with contrast; AFP, β-hCG, LDH; biopsy the least invasive site"],
["watch","<span class='k'>SVC obstruction</span>: face and arm swelling, chest collaterals, Pemberton sign"]]},
{n:"Hodgkin lymphoma",tell:"Young adult, neck node, spreads to the next group",l:["w12-lymphclass","w12-lymphoma","w12-radonc"],r:[
["tell","<span class='k'>Reed-Sternberg cells; classical HL CD15+ CD30+</span>; nodular sclerosis with mediastinal mass"],
["do","ABVD ± involved-site radiation; curable at every stage"],
["watch","Late effects of chest radiation: hypothyroidism, heart disease, second cancers (breast, lung)"]]},
{n:"Non-Hodgkin lymphoma",tell:"Any age, any site, non-contiguous",l:["w12-lymphclass","w12-lymphoma","w12-chemo"],r:[
["tell","<span class='k'>DLBCL: commonest, aggressive, curable → R-CHOP</span>"],
["tell","<span class='k'>Follicular: indolent, t(14;18) → watch and wait if no symptoms</span>"],
["test","CD5+ CD10−: CLL/SLL (CD23+), mantle (cyclin D1). CD5− CD10+: follicular, DLBCL, Burkitt"],
["test","Ann Arbor stage + IPI (DLBCL) or FLIPI (follicular)"]]},
{n:"Bone pain, high calcium, kidney injury",tell:"Older adult, back pain, anemia, rouleaux",l:["w12-myeloma"],r:[
["test","<span class='k'>SPEP + UPEP, serum free light chains</span>, calcium, creatinine, β2M, albumin; marrow; skeletal imaging"],
["tell","<span class='k'>Myeloma = clonal plasma cells + CRAB</span> (calcium, renal, anemia, bone). No CRAB: MGUS (&lt;10%) or smoldering (≥10%)"],
["do","Treat myeloma (bortezomib, lenalidomide, daratumumab); bisphosphonates; urgent radiation for cord compression"],
["trap","Treating MGUS: monitor it"]]}
],foot:"Remission isn't cure, and treatable isn't curable: indolent lymphoma and myeloma are usually controlled, not cured."}
];
