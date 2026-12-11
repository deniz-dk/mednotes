/* ============ DECISION FLOWCHARTS ============
   Seven charts that organise the whole block by how you'd think about a patient.
   q   = the question at the top        sum = the rules that apply to every branch
   br  = branches: n name, tell = how you know you're on this branch,
         l = lectures it draws on, r = rows [kind, html]
         kinds: tell · bug · test · do · watch · trap
   <span class="k"> = key fact from the objectives and summary slides.          */
BK.charts=[
{id:"approach",title:"A patient walks in with a problem",q:"How urgent is it, what kind of problem is it, and what's the plan?",
sum:["<b>Stable first:</b> <span class='k'>unstable vitals or confusion = life threatening → ABCs before anything else</span>.",
"<b>Name it:</b> symptom (patient perceives), sign (you find), test abnormality or diagnosis. Diarrhea is a symptom, not a diagnosis.",
"<b>For every presentation:</b> differential (VITAMIN C&amp;D) → history and exam (diagnostic pathway) → investigations (toolkit) → initial management (Choosing Wisely).",
"<b>Patient-centred throughout:</b> disease and illness, the whole person, <span class='k'>common ground</span> on problems, goals and roles."],
br:[
{n:"Life threatening",tell:"Unstable vitals, confusion, collapse: may cause death in hours to days",l:["w1-mcc","w1-pccm"],r:[
["tell","Sudden loss of consciousness, vomiting blood, allergic reaction"],
["do","<span class='k'>ABCs: Airway patent? Breathing exchanging air? Circulation intact?</span> Then vitals, then history"],
["watch","Bloody diarrhea and vomiting alone is acute; add BP 70, HR 140 and confusion and it is <span class='k'>life threatening</span>"],
["trap","Starting the full patient-centred interview before the ABCs"]]},
{n:"Build the differential",tell:"Stable patient with a complaint",l:["w1-mcc","w1-pccm","w1-dx"],r:[
["tell","<span class='k'>Undifferentiated</span> (fatigue, weight loss) → wide net; <span class='k'>single typical</span> (red eye, knee swelling) → one system; multisystem → one cause or several"],
["do","History in order: PtID, CC, HPI, PMHx, PSHx, meds, allergies, FHx, SHx, RoS"],
["do","<span class='k'>VITAMIN C&amp;D</span>: vascular, infection/inflammation, trauma/toxic, autoimmune, metabolic, iatrogenic, neoplastic, congenital, degenerative"],
["tell","Weigh age and gender, common vs zebra, urgency, treatable. Fever + neck nodes → infection; skin lesion + nodes, no fever → tumour"]]},
{n:"Choose the tests",tell:"You have a differential and a favoured diagnosis",l:["w1-dx","w2-imaging"],r:[
["test","<span class='k'>Only tests that change management; least invasive first</span>. Up to 30% of tests and treatments are unnecessary"],
["tell","<span class='k'>Low pre-test probability → low PPV</span>: most positives come from the healthy majority"],
["do","ABCDE: acquire, be aware (container, fixative, labels), communicate, diagnose, expedite. Imaging request = consultation; send <span class='k'>creatinine</span> for contrast"],
["test","Imaging: X-ray (2 views), CT (bone best, <span class='k'>high dose</span>), MRI (no radiation, implant risk), US (cheapest, fluid black)"],
["test","A mass: <span class='k'>FNAB first</span>; core for deeper; punch for skin; excisional = diagnosis and/or treatment"],
["trap","Testing to reassure a low-risk patient: more tests don't reduce anxiety or change outcomes"]]},
{n:"Understand the person",tell:"Why this person, why now, and why might the plan fail?",l:["w1-pccm","w1-bps","w1-culture"],r:[
["do","Illness: <span class='k'>FIFE</span> = feelings, ideas, function, expectations"],
["tell","Context: <span class='k'>proximal</span> (family, work, money, supports: modifiable) and <span class='k'>distal</span> (culture, community, faith, society)"],
["do","<span class='k'>4P grid</span>: predisposing (why me?), precipitating (why now?), perpetuating (why does it continue?), protective × bio, psych, social"],
["test","Function: basic ADLs (DEATH) and IADLs (SHAFT) decide whether home is safe"],
["watch","Mr. JS: DKA because he <span class='k'>couldn't afford insulin</span>. Culture gaps risk misdiagnosis, non-adherence and inadequate consent"]]},
{n:"Make the plan",tell:"Diagnosis in hand: choose, start and follow a treatment",l:["w1-mgmt","w2-ebm","w1-pccm"],r:[
["tell","Benefit vs risk needs an accurate diagnosis, its natural history, the patient, the options and clear communication"],
["do","<span class='k'>WHO 6 steps</span>: problem → objective (curative, symptomatic, preventive) → choice + suitability → start → inform → monitor"],
["do","Plan = problem, goals, methods, timeline; <span class='k'>follow up for success and for safety</span>"],
["tell","<span class='k'>EBM = evidence + clinical expertise + patient values</span>; ask (PICO), acquire, appraise, apply, assess. Therapy → RCT; prognosis → cohort"],
["watch","Trials often exclude children, the elderly and women: check your patient resembles the study"]]},
{n:"No complaint: prevention",tell:"Screening, vaccine counselling, a well visit",l:["w1-mcc","w1-pophealth"],r:[
["tell","<span class='k'>Preventive care/health promotion</span> is its own presentation type: Pap test, fecal blood, lipids, vaccine counselling"],
["tell","Levels: primordial (no risk factors) · primary (manage risk factors) · secondary (early diagnosis) · tertiary (limit complications)"],
["tell","Rose: high-risk strategy treats the tail; population strategy <span class='k'>shifts the whole curve</span>. Prevention paradox: big community gain, little per person"]]}
],foot:"MCC Part 1 at the end of year 4 weights assessment/diagnosis 45% and management 35%: the same steps, every presentation."},

{id:"wellchild",title:"A well-child or adolescent visit",q:"What do you check at this age, and which finding makes you act?",
sum:["<b>Six goals:</b> growth, caregiver concerns, nutrition, safety and injury prevention, milestones, physical development. <span class='k'>Rourke Baby Record</span> to 5 years.",
"<b>Growth:</b> WHO charts; <span class='k'>correct for prematurity until 24 months, never for vaccines</span>; the trend beats any single point; BMI after age 10.",
"<b>Vaccines on the Ontario schedule:</b> 2, 4, 6, 12, 15, 18 months, 4 years, Grade 7, 14 years.",
"<b>Ask every family</b> about difficulty making ends meet or food insecurity (it's on the Rourke)."],
br:[
{n:"Infant",tell:"Birth to 12 months: feeding, weight gain, first milestones",l:["w3-feeding","w3-milestones","w4-periodic","w3-nurture"],r:[
["do","<span class='k'>Exclusive breastfeeding to 6 months</span>; <span class='k'>vitamin D for every breastfed baby</span>; iron-rich foods from 6 months; no honey before 12 months"],
["tell","Lose 5–10%, back to birth weight by 10–14 days; <span class='k'>double by 4–5 months, triple by 1 year</span>"],
["tell","2 mo social smile · 9 mo sits, pincer, babbles · 12 mo walks, 1 word"],
["watch","Fisted at 4 months, not sitting at 9, <span class='k'>any loss of skills</span>"],
["test","Poor gain on formula: <span class='k'>check how it's prepared first</span>"],
["do","DTaP-IPV-Hib at 2, 4, 6 months; Pneu-C at 2 and 4 months; rotavirus by mouth at 2, 4, 6 months"]]},
{n:"Toddler and preschool",tell:"1 to 5 years: Rourke at 18 months (enhanced), 2, 3, 4, 5 years",l:["w4-periodic","w4-behav","w3-milestones","w3-feeding"],r:[
["tell","Rourke items are set <span class='k'>after</span> typical acquisition: <span class='k'>any missing item → assess further</span>. 2 y combines 2 words · 3 y 5-word sentences · 4 y 3-part directions · 5 y hops on 1 foot"],
["do","About 500 mL of milk a day; avoid juice and sugary drinks; Canada's Food Guide; dentist and fluoride; no OTC cough and cold medicine"],
["test","Exam: red reflex and visual acuity, <span class='k'>corneal light reflex and cover-uncover</span>, tonsils and sleep-disordered breathing; BP, anemia and lead if at risk"],
["tell","Tantrums are common at 18 months–3 years, usually &lt;5 minutes; 25–35% of toddlers are called picky, and most grow normally"],
["watch","Breath-holding spells can go with iron deficiency anemia"],
["do","1 year MMR, Men-C-C, Pneu-C; 15 months varicella; 18 months DTaP-IPV-Hib; <span class='k'>4 years MMRV + Tdap-IPV</span>"]]},
{n:"School age",tell:"6 to 12 years: school, friends, concrete thinking",l:["w4-school","w4-adhd","w4-behav","w4-disab"],r:[
["tell","Piaget's <span class='k'>concrete operations (7–11)</span>: conservation, reversibility, other viewpoints. Preschoolers may think an illness is their fault"],
["watch","Problems surface as demands rise: a reading disability may not show until grade 3–4, <span class='k'>from 'learning to read' to 'reading to learn'</span>"],
["test","Learning disability or ID: psychoeducational assessment through the school, <span class='k'>grade 3 / age 8 at the earliest</span>"],
["do","School avoidance (5%): look for anxiety, bullying, learning or language disorder; <span class='k'>early return to school is the goal</span>"]]},
{n:"Adolescent",tell:"Growth, confidentiality and a psychosocial screen at every visit",l:["w4-adol","w4-periodic"],r:[
["do","State <span class='k'>confidentiality and its limits</span> with the parent present, then see the teen alone"],
["do","<span class='k'>SSHADESS</span>: strengths, school, home, activities, drugs, emotions/eating/depression, sexuality, safety. School before home"],
["test","Follow-up tools: PHQ-9, GAD-7, C-SSRS (suicide), <span class='k'>CRAFFT</span> (substances), <span class='k'>SCOFF ≥2</span> (eating disorder)"],
["do","Sexual health (7 P's); STI screen yearly and with each new partner; <span class='k'>IUD or implant first</span> for contraception"],
["do","Grade 7: Hep B, Men-C-ACYW, HPV-9; Tdap at 14"],
["watch","<span class='k'>Half of youth who died by suicide saw primary care in the month before</span>; vague headache, fatigue or abdominal pain can be the hidden agenda"]]},
{n:"Social risk",tell:"Low income, housing or food insecurity, adverse childhood experiences",l:["w4-socped","w3-nurture","w1-pophealth"],r:[
["tell","Health Canada's <span class='k'>12 social determinants</span>: income, employment, education, childhood experiences, environments, supports, behaviours, access, biology, gender, culture, race/racism"],
["watch","<span class='k'>ACEs: toxic stress alters brain architecture</span>; effects can be latent, cumulative or pathway"],
["tell","Housing insecure = &gt;30% of income on housing, crowding or substandard conditions"],
["do","Add social determinants resources to the plan, alongside medical referrals"],
["trap","SDH are associations, not destiny: assuming a poor outcome is bias"]]}
],foot:"A missed milestone moves you to 'Development seems off'; an exposure or a hesitant parent to 'A vaccine or exposure question'."},

{id:"delay",title:"Development seems off",q:"Is it normal variation, a specific delay or more, and what do you do before you know?",
sum:["<b>Surveillance for every child</b> (Rourke); <b>screening</b> for higher risk (Nipissing/Looksee, ASQ-3; M-CHAT for autism). <span class='k'>Screens don't diagnose</span>.",
"<b>Count the domains:</b> <span class='k'>one = specific delay; ≥2 = global developmental delay</span> (newer term: early developmental impairment).",
"<b>DQ = developmental age ÷ chronological age</b> (corrected age if preterm); <span class='k'>&lt;0.7 = significant delay</span>.",
"<b>Refer to early intervention as soon as delay is suspected</b>, before any diagnosis."],
br:[
{n:"Preterm, catching up",tell:"Born early, behind for chronological age",l:["w3-milestones","w3-nurture"],r:[
["test","<span class='k'>Corrected age = chronological age − weeks premature</span>, until 24 months"],
["tell","6 months old, born at 32 weeks: corrected 4 months, meets 4-month items → on track"],
["do","Routine surveillance; plot growth at corrected age"],
["trap","<span class='k'>Delaying vaccines for prematurity</span>: they follow chronological age"]]},
{n:"Speech or language",tell:"Few words, not combining, hard to understand",l:["w3-milestones","w4-disab","w3-nurture"],r:[
["watch","No babbling at 9 months · <span class='k'>no words at 18 months · no 2-word phrases at 2</span> · not intelligible at 3"],
["tell","Intelligible to strangers 50% at 2, 75% at 3, 100% at 4. Ask 'How does your child communicate with you?'"],
["test","<span class='k'>Hearing test in every speech concern</span>, and vision"],
["do","Speech-language pathology (tykeTALK in London)"]]},
{n:"Two or more domains",tell:"Olivia, 18 months: 3 words, not walking, failed 5 Nipissing items",l:["w4-disab","w3-milestones","w3-testing","w3-nurture"],r:[
["tell","Developmental age 12–15 months → <span class='k'>early developmental impairment</span> (global developmental delay)"],
["test","<span class='k'>Hearing + vision + genetic testing</span>: microarray is first-tier for GDD, ID or autism"],
["do","SLP, Children's Treatment Centre (OHIP-covered PT, OT), high-quality daycare, EarlyON, library programs"],
["watch","Not every child with GDD has ID later. Cause found in <span class='k'>&lt;50% of mild, &gt;75% of severe</span> disability"],
["tell","<span class='k'>ID = IQ &lt;70 + adaptive deficits</span>, diagnosed by psychoeducational assessment"]]},
{n:"Social communication",tell:"Cole, 18 months: no response to name, no eye contact, uses your hand as a tool",l:["w4-disab","w3-milestones"],r:[
["watch","<span class='k'>Joint attention is key</span>: pointing to request (12–14 mo) and to show (14–16 mo); no response to name by 12 mo; no pretend play by 18 mo; regression"],
["test","<span class='k'>M-CHAT</span>: an autism-specific screener"],
["do","<span class='k'>All at once</span>: paediatrics or ASD hub, SLP, OT, audiology; early intervention while waiting"],
["tell","DSM-5: all 3 social-communication deficits + ≥2 restricted, repetitive behaviours"]]},
{n:"Attention or behaviour",tell:"Teacher reports fidgeting, distraction, unfinished work",l:["w4-adhd","w4-behav","w4-school"],r:[
["tell","Typical for developmental age? Reassure and give anticipatory guidance. Atypical? Assess for an underlying disorder"],
["test","ADHD: <span class='k'>&gt;6 months, 6+ symptoms, some before 12, ≥2 settings, functional impairment</span>, not better explained"],
["test","Parent, child and teacher, rating scales (SNAP-IV); ask 'What is homework like?' rather than yes/no checklists"],
["watch","Mimics: sleep apnea, absence seizures, hearing or vision loss, thyroid, anemia, drugs, trauma, anxiety, learning disorder"],
["do","Multimodal: psychoeducation, parent training, school accommodation; <span class='k'>90% respond to amphetamine or methylphenidate</span>"],
["trap","<span class='k'>Without impairment, there is no diagnosis</span>"]]},
{n:"Motor coordination",tell:"Clumsy, messy handwriting, avoids gym",l:["w4-school","w4-disab"],r:[
["tell","<span class='k'>Developmental coordination disorder</span>: 5–6% of school-age children; all 4 DSM-5 criteria"],
["do","OT and PT assessment (MABC-2); scribe, typing, extra time, modified gym"],
["watch","Your job is to rule out cerebral palsy, muscular dystrophy and vision loss. <span class='k'>Hand preference before 2 = hemiplegia</span>; frog legs or scissoring"]]}
],foot:"Loss of skills at any age is a red flag: never wait and see. Giving the news: sit down, give a warning phrase, get to the point, and meet the family where they are."},

{id:"genetic",title:"Could this be genetic?",q:"What points to a genetic cause, and which screen or test answers the question?",
sum:["<b>Suspect it:</b> <span class='k'>delay + dysmorphism + malformations</span>, family history, recurrent miscarriage, consanguinity, founder ancestry.",
"<b>Draw 3 generations first:</b> the pattern points to the mechanism.",
"<b>Screen vs diagnose:</b> <span class='k'>screens find risk, not disease</span>; a positive screen needs a diagnostic test.",
"<b>Match the test to the size of the change:</b> <span class='k'>karyotype &gt;5 Mb · microarray ~10 kb · sequencing 1 bp</span>."],
br:[
{n:"Read the pedigree",tell:"The same condition in several relatives",l:["w3-pedigree","w3-genetics"],r:[
["tell","<span class='k'>AD</span>: every generation, male-to-male. <span class='k'>AR</span>: one sibship, consanguinity. <span class='k'>X-linked</span>: males, through carrier females, never male to male"],
["watch","Skips a generation → incomplete penetrance (retinoblastoma). Severity varies → expressivity (NF1). Earlier each generation → anticipation (fragile X, Huntington)"],
["trap","<span class='k'>Consultand</span> seeks counselling (arrow); <span class='k'>proband</span> is the affected person who came to attention (arrow + P). Deceased = slash, never †"]]},
{n:"Delay or anomalies",tell:"GDD, ID, autism or multiple congenital anomalies",l:["w3-testing","w3-nurture","w4-disab","w4-immuno"],r:[
["test","<span class='k'>Chromosomal microarray first</span> (not MRI, a panel or a karyotype). x1 = deletion, x3 = duplication; a VUS needs parental samples"],
["test","FISH only when <span class='k'>you know what you're FISHing for</span>: 22q11.2 deletion has a normal karyotype"],
["watch","22q11.2 deletion is also a syndromic combined immune deficiency"],
["trap","A negative result doesn't exclude disease: Olivia's cause was never found"]]},
{n:"Suspected trisomy",tell:"Newborn features or a prenatal finding",l:["w3-testing","w3-screening"],r:[
["test","<span class='k'>QF-PCR in 48 h</span> (13, 18, 21, X, Y): trisomy = 3 peaks 1:1:1 or 2 peaks 2:1"],
["test","Then a karyotype: <span class='k'>nondisjunction 93% · Robertsonian 5% (test the parents) · mosaic 2%</span>"],
["tell","T13 midline defects, polydactyly · T18 clenched fingers, rocker-bottom feet · Turner webbed neck, coarctation"]]},
{n:"Newborn screen",tell:"Heel prick shortly after birth",l:["w3-screening","w4-immuno"],r:[
["tell","Wilson–Jungner: <span class='k'>serious, asymptomatic stage, reliable test, available treatment</span>"],
["tell","Ontario: 28+ metabolic, endocrine, sickle cell, CF, <span class='k'>SCID</span>, critical heart disease, hearing. PKU started it (Guthrie, 1965)"],
["test","SCID is screened with <span class='k'>TRECs</span>, the DNA circles cut out as the T-cell receptor rearranges"],
["trap","Treating a positive screen as a diagnosis"]]},
{n:"Planning a pregnancy",tell:"Ancestry, family history, risk factors",l:["w3-screening","w3-genetics"],r:[
["test","Carriers by ancestry: European → CF · <span class='k'>MCV &lt;80</span> → CBC + Hb electrophoresis · Ashkenazi → Tay-Sachs, Canavan, FD · French-Canadian → Tay-Sachs"],
["do","<span class='k'>Folic acid 0.8–1 mg/day</span> from 3 months before conception to the end of trimester 1"],
["watch","<span class='k'>Recurrent miscarriage → balanced translocation</span>; consanguinity → AR"]]},
{n:"Pregnant",tell:"Screening first, diagnosis if positive",l:["w3-screening","w3-testing"],r:[
["test","eFTS 11–13+6 weeks: <span class='k'>positive if risk &gt;1:350</span>; screens T18 not T13. NIPT &gt;9 weeks, &gt;99% for T21. Anatomy scan 18–20 weeks"],
["test","<span class='k'>CVS 11–13 weeks</span> (loss 1/400, placental mosaicism) · <span class='k'>amnio 15–20 weeks</span> (loss 1/800)"],
["tell","Baseline anomaly risk 2–3% in every pregnancy; &gt;97% have a normal outcome"]]}
],foot:"Clinical genetics works with genetic counsellors: a result changes care for the whole family, not just the patient."},

{id:"tissue",title:"A tissue under the microscope",q:"Which of the four basic tissues is it, and which subtype?",
sum:["<b>H&amp;E:</b> <span class='k'>hematoxylin stains acids (nuclei) blue; eosin stains proteins pink</span>.",
"<b>Four basic tissues:</b> epithelium lines, connective tissue supports, muscle contracts, nerve signals.",
"<b>Read it in order:</b> are the cells packed or scattered in matrix? Striations? Where is the nucleus, and what shape? Are fibres parallel?"],
br:[
{n:"Epithelium",tell:"Cells packed edge to edge on a basal lamina, free surface",l:["w2-epith"],r:[
["tell","Avascular and polarized; the capillaries are in the lamina propria below"],
["test","<span class='k'>Name = layers + shape of the top cells</span> (judge by nucleus: flat, round, tall)"],
["tell","Simple squamous: diffusion (alveoli, endothelium) · cuboidal: kidney tubules · columnar: gut · stratified squamous: skin · pseudostratified: airways · transitional: bladder"],
["tell","Junctions, apical to basal: <span class='k'>tight · adherens · desmosome · gap</span>; hemidesmosome to the basement membrane"],
["trap","Skin's basal cells are cuboidal but it is <span class='k'>stratified squamous</span>: name by the top layer"]]},
{n:"Connective tissue proper",tell:"Scattered cells in fibres and ground substance",l:["w2-ct"],r:[
["test","How many cells, how much fibre, are fibres parallel?"],
["tell","Loose (under epithelia) · dense irregular (dermis, capsules) · <span class='k'>dense regular (tendons, ligaments)</span> · reticular (marrow, nodes, spleen)"],
["tell","White fat unilocular (storage); <span class='k'>brown fat multilocular, mitochondria-rich (newborn heat)</span>"],
["watch","Torn ACL: dense regular, few cells, no stem cells → doesn't heal; graft"],
["watch","Collagen needs <span class='k'>vitamin C</span>; Ehlers-Danlos (processing), Marfan (FBN1), scleroderma (excess collagen)"]]},
{n:"Cartilage",tell:"Cells in lacunae, smooth matrix, no vessels",l:["w2-bone"],r:[
["tell","<span class='k'>Hyaline</span> (type II): trachea, articular ends, growth plates · <span class='k'>elastic</span> (II + elastin): epiglottis, ear · <span class='k'>fibrocartilage</span> (I + II, cells in rows): discs, tendon insertions"],
["watch","Avascular, so joint cartilage heals poorly"]]},
{n:"Bone",tell:"Mineralized lamellae with osteocytes in lacunae",l:["w2-bone"],r:[
["tell","Compact: <span class='k'>osteons</span> (Haversian canal, concentric lamellae, Volkmann's canals). Spongy: trabeculae with marrow between"],
["tell","<span class='k'>Osteoblasts build, osteocytes sense, osteoclasts resorb</span> (Howship's lacunae)"],
["tell","Intramembranous (skull, clavicle) vs endochondral (long-bone length): achondroplasia shortens only the endochondral bones"],
["do","Fracture repair comes from osteoprogenitors in periosteum and endosteum"]]},
{n:"Muscle",tell:"Long contractile cells: look for striations and nuclei",l:["w2-muscle","w2-cc2"],r:[
["test","<span class='k'>Skeletal: striated, many peripheral nuclei · cardiac: striated, branched, one central nucleus, intercalated discs · smooth: no striations, spindle, central nucleus</span>"],
["tell","Sarcomere = Z to Z; <span class='k'>I band and H zone shorten, A band doesn't</span>"],
["tell","Triads at the A–I junction (skeletal), diads at the Z line (cardiac), caveolae (smooth)"],
["tell","<span class='k'>Ca²⁺ binds troponin</span> → myosin heads pull thin filaments; Ca²⁺-ATPase pumps it back to relax"]]},
{n:"Nerve",tell:"Neurons with Nissl bodies, axons, glia and myelin",l:["w2-nerve","w2-cc1"],r:[
["tell","Nissl bodies and Golgi in the soma, <span class='k'>not the axon</span>; neurons don't divide"],
["tell","<span class='k'>Schwann cell: one segment of one axon (PNS). Oligodendrocyte: many axons (CNS)</span>. Nodes → saltatory conduction"],
["tell","Astrocytes maintain the BBB and buffer K⁺; microglia phagocytose; ependyma moves CSF"],
["watch","<span class='k'>PNS can regrow</span> (Wallerian degeneration, Schwann cells guide sprouts); <span class='k'>CNS can't</span>. MS = CNS demyelination"]]}
],foot:"Fibroblasts, chondroblasts, osteoblasts, fat and muscle cells all come from one mesenchymal cell: cartilage and bone are specialized connective tissue."},

{id:"ethics",title:"A hard decision with a patient or family",q:"Is it a question of fact or value, whose values count, and how do you reach a decision you can defend?",
sum:["<b>Facts aren't values:</b> <span class='k'>'ought' can't be derived from 'is'</span> (Hume). Morals are personal and intuitive; ethics is deliberate reasoning.",
"<b>Slow down for complex decisions:</b> intuition is fast and error-prone; deliberation is slow and reliable.",
"<b>Six steps:</b> <span class='k'>recognition → designation → evaluation</span> (identify the problem) → <span class='k'>clarification → determination → implementation</span> (resolve it)."],
br:[
{n:"Which theory?",tell:"You need a principle to justify the choice",l:["w1-ethics"],r:[
["tell","<span class='k'>Utilitarianism</span>: maximize good, ends justify the means → policy, public health, drug funding"],
["tell","<span class='k'>Deontology</span>: duty, never merely a means, no lying → informed consent, disclosure of error, research equipoise"],
["tell","<span class='k'>Principlism</span>: autonomy, beneficence, non-maleficence, justice; the most practical in clinical ethics"],
["tell","Others: casuistry (case law), feminist (relationships), pragmatism (advance directives), virtue (practical wisdom), narrative"]]},
{n:"Which relationship?",tell:"How much do you inform, interpret, persuade or decide?",l:["w1-ethics","w1-pccm"],r:[
["tell","<span class='k'>Informative = expert · interpretive = counsellor · deliberative = teacher or friend · paternalistic = guardian</span>"],
["do","Find common ground: agree on problems, goals and roles → mutual decisions"],
["watch","Exams describe a doctor's behaviour and ask which model it is"]]},
{n:"A teen wants privacy",tell:"Adolescent visit, sensitive history",l:["w4-adol","w4-periodic","w1-ethics"],r:[
["do","Explain confidentiality with the parent present, then interview the teen alone"],
["watch","<span class='k'>Limits: suspected abuse under 16; serious risk of suicide or homicide</span>; driving under the influence is an optional one"],
["tell","Consent to sex: none under 12; 12–13 within 2 years of age; 14–15 within 5 years; 16+; never exploitative under 18"],
["do","14-year-old, no contraception: <span class='k'>STI screen, pregnancy test, IUD counselling</span>; no need to tell the parents"]]},
{n:"Parents delay vaccines",tell:"Hesitancy at a well visit",l:["w4-vpd","w4-vacc","w1-pophealth","w1-mcc"],r:[
["tell","Vaccine counselling is an MCC presentation: <span class='k'>preventive care/health promotion</span>"],
["tell","Population strategy: herd immunity protects those who can't be immunized, but the benefit to each child is small (<span class='k'>prevention paradox</span>)"],
["watch","5-month-old whose parents chose to wait: Hib meningitis, purpura fulminans, amputation, hydrocephalus, deafness"],
["watch","Refusal and under-vaccinated communities drove Canada's measles outbreak: <span class='k'>elimination status lost</span>"]]},
{n:"Culture, language, refugee",tell:"Different beliefs, an interpreter, a power gap",l:["w1-culture","w4-socped"],r:[
["tell","<span class='k'>Competence</span> (skill), <span class='k'>safety</span> (spiritually, socially, physically safe), <span class='k'>humility</span> (lifelong self-critique); check implicit bias (IAT)"],
["trap","'Treat everyone the same' = <span class='k'>cultural blindness</span>, low on the continuum"],
["watch","Gaps cause miscommunication, misdiagnosis, non-adherence, <span class='k'>inadequate informed consent</span>, patient-family conflict"],
["do","Refugees: know the category (GAR, PSR, claimant) and IFHP coverage; interpreters; trauma-informed care"]]},
{n:"A test or treatment that won't help",tell:"Requested, habitual or defensive care",l:["w1-dx","w1-mgmt"],r:[
["tell","<span class='k'>Primum non nocere</span>; iatrogenic harm: bloodletting, puerperal fever, lobotomy"],
["do","Balance benefit and risk; order only what changes management (Choosing Wisely)"],
["watch","Unnecessary care comes from fear of lawsuits, habit, patient requests and no time for shared decisions"]]}
],foot:"Medicine builds heuristics into tools (triage, ACLS, donation protocols, Choosing Wisely) so common decisions are consistent; deliberate ethics is for the ones that aren't."},

{id:"vaccine",title:"A vaccine or exposure question",q:"Which arm of immunity is at work, is the vaccine live, and does this person need a vaccine, immunoglobulin or nothing?",
sum:["<b>Innate:</b> always ready, pattern receptors, no memory. <b>Adaptive:</b> lag, specificity, <span class='k'>memory</span>: the basis of every vaccine.",
"<b>Active vs passive:</b> <span class='k'>vaccine = robust and long-lasting; immunoglobulin (IG) = immediate but short-lived</span>.",
"<b>Live or non-live decides safety:</b> <span class='k'>no live vaccines in the immunocompromised, pregnancy or neonates</span>.",
"<b>Herd immunity threshold rises with R0:</b> <span class='k'>measles R0 12–18 → ≥95% coverage</span>."],
br:[
{n:"How immunity protects",tell:"The science under every vaccine",l:["w4-immuno","w4-vacc"],r:[
["tell","Innate: barriers, <span class='k'>neutrophils first</span>, complement, NK cells; same response every time"],
["tell","<span class='k'>CD4 T cells help, CD8 T cells kill infected cells</span>; T cells see only protein antigen on MHC. B cells make antibody"],
["tell","Primary response IgM → IgG; <span class='k'>secondary is larger, IgG, higher affinity</span>, for protein antigens only"],
["tell","Antibodies neutralize, opsonize and activate complement. <span class='k'>Only IgG crosses the placenta</span>"],
["watch","Neutropenic baby (ANC 0.3) with fever → emergency department for febrile neutropenia"]]},
{n:"Live attenuated",tell:"MMR, varicella, rotavirus, oral polio, BCG, nasal flu, yellow fever",l:["w4-vacc","w4-periodic"],r:[
["tell","Like natural infection: <span class='k'>broader, longer-lasting immunity</span>; unstable, and circulating antibody blunts it"],
["trap","<span class='k'>Contraindicated: immunocompromised, pregnant, neonates</span> (HIV with adequate CD4 may get MMR and varicella)"],
["watch","Oral polio in a household contact of a transplant recipient → <span class='k'>vaccine-associated polio</span>"],
["do","Ontario: rotavirus by mouth 2–4–6 months; MMR at 1 year; varicella 15 months; MMRV at 4 years"]]},
{n:"Non-live",tell:"Inactivated, toxoid, subunit, conjugate, mRNA",l:["w4-vacc","w4-immuno","w4-vpd"],r:[
["tell","Safe and stable, but weaker, mostly humoral, need a primary series ± adjuvant"],
["tell","Inactivated: IPV, Hep A · toxoid: tetanus, diphtheria · protein subunit: Hep B, HPV, Shingrix, acellular pertussis · new: mRNA (COVID-19, RSV), viral vector"],
["tell","<span class='k'>Polysaccharide (Pneu-P-23): T-independent, no memory, not immunogenic under 2</span>"],
["tell","<span class='k'>Conjugate (Hib, Pneu-C, MenC, MenACYW): T-cell help → memory, boosters, less carriage → herd immunity</span>"],
["test","Asplenia after Pneu-P-23 → give Pneu-C-20 for memory. Conjugates also for cochlear implant, complement deficiency, HIV"]]},
{n:"Before exposure (PrEP)",tell:"Travel, a risky job or hobby, a newborn in RSV season",l:["w4-vacc","w4-vpd"],r:[
["do","<span class='k'>Vaccine preferred</span>: long-lasting, but needs ≥2 weeks (ideally 2–4) and a working immune system"],
["do","IG when a vaccine can't be given (young infants, pregnancy, immunocompromised) or travel is too soon"],
["do","Hep A trip: <span class='k'>≥6 months → vaccine; &lt;6 months → IG</span>. Rabies PrEP: vaccine only"],
["do","RSV: <span class='k'>monoclonal antibody (nirsevimab) for newborns</span>, passive, not a vaccine; or RSVpreF to the mother ≥14 days before delivery"],
["test","Health care workers: check immunity to measles, varicella, Hep B; re-dose if not immune"]]},
{n:"After exposure (PEP)",tell:"Same airspace as measles or chickenpox, a bite, Hep A contact",l:["w4-vacc","w4-vpd"],r:[
["do","Measles: <span class='k'>MMR within 72 h</span> (immunocompetent, &gt;6 months); <span class='k'>IG within 6 days</span> for immunocompromised, healthy &lt;6 months, pregnant"],
["do","Varicella: vaccine within 3–5 days; <span class='k'>varicella IG within 96 h</span> for immunocompromised, pregnant, most neonates"],
["do","Hep A: vaccine within 2 weeks (≥6 months); IG for &lt;6 months, immunosuppressed, liver disease, &gt;40"],
["do","Rabies: unvaccinated → 4 vaccine doses (5 if immunosuppressed) + IG; previously vaccinated → 2 boosters, no IG"],
["trap","<span class='k'>No touching isn't no exposure</span>: measles and chickenpox are airborne (shingles only if multi-dermatomal)"]]},
{n:"Why outbreaks still happen",tell:"Measles, mumps, pertussis, varicella still seen in Canada",l:["w4-vpd","w1-pophealth","w3-deficiency"],r:[
["tell","Refusal or delay, incomplete schedules, travel, more immunocompromised people, under-vaccinated communities, policy changes"],
["watch","Measles: &gt;5,500 Canadian cases 2025–26, 2 deaths, <span class='k'>elimination status lost</span>; measles goes with vitamin A deficiency"],
["bug","<span class='k'>Encapsulated: <i>S. pneumoniae</i>, <i>N. meningitidis</i>, Hib</span> → meningitis, bacteremia; prevented by conjugate vaccines"],
["tell","Pertussis returns as immunity wanes (Tdap due at 14–16); mumps: 2 doses about 88% effective"]]}
],foot:"IG can blunt a vaccine response, and IG can't be given at the same time as MMR: choose the right tool for the host and the clock."}
];
