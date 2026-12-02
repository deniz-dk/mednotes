/* ============ CONCEPT FLOWCHARTS ============
   Organised by clinical concept, not by lecture. Each concept pulls from several lectures.
   Format inside "f":
   @Chart title | what it helps you decide
   Node text | small explanation {lecture-id}     (indent 2 spaces per level)
     [edge label] child | explanation {lecture-id} *
   {lecture-id} links the step to the lecture it comes from. A trailing " *" = tested on past exams. */
B4.maps=[
{id:"fever",title:"A patient has a fever",
 blurb:"The front door of the whole block. Is it really fever, how sick are they, who is the patient, and where is the source?",
 f:`
@Step 1: Fever or hyperthermia? | Has the thermostat moved? {w14-fever}
High temperature
  [Cytokines → PGE₂ raise the set point] Fever | Infection, inflammation, cancer, drugs {w14-thermo} *
    [Treat] Antipyretics work; for comfort, while you find the cause {w14-fever} *
  [Set point normal, body can't shed heat] Hyperthermia | Heat stroke, drugs {w14-fever} *
    [Treat] Antipyretics DON'T work → cool the patient {w14-fever} *
@Step 2: How sick are they? | Stability decides speed {w14-sepsis}
Febrile patient
  [Protect yourself] PPE for the likely pathogen {w13-ipac}
  [Screen] qSOFA: RR >22 · SBP <100 · altered mentation {w14-sepsis} *
    [≥2, or family says "not themselves"] Treat as sepsis {w14-sepsis} *
      [Then] Cultures → antibiotics within the hour → source control → support {w14-sepsis} *
      [Hypotension despite fluids] Septic shock → vasopressors {w14-sepsis} *
    [<2 and well] Work up the source calmly {w14-fever}
@Step 3: Who is the patient? | The host changes the work-up {w14-peds}
Who has the fever?
  [Young infant] Can't localise infection → full septic work-up (blood, urine, CSF) → cover LEG {w14-peds} *
  [Child] Find the source; antipyretics only if uncomfortable {w14-peds} *
    [Under 3, no source] Check urine: febrile UTI = pyelonephritis {w14-peds} *
    [Fever ≥5 days] Think Kawasaki (CRASH) {w14-peds} *
  [Older adult] Blunted fever; may present as confusion, falls, decline {w14-older} *
  [Neutropenic (chemo)] Emergency: cultures + antipseudomonal β-lactam within 1 h {w14-immcomp} *
  [No spleen] Encapsulated bacteria: treat fast {w14-immcomp}
  [HIV, low CD4] Opportunistic infections by CD4 count {w14-immdef} *
  [Recent travel] Malaria first {w14-fever}
@Step 4: Where is the source? | Localise, then send the right specimen {w13-lab}
Search by system
  [Headache, neck stiffness, jolt sign, confusion] Meningitis → LP + blood cultures {w14-fever} *
  [Cough, crackles, consolidation] Pneumonia → CXR, sputum {w13-interp}
  [Dysuria, flank pain] UTI / pyelonephritis → urine culture {w13-interp}
  [Red, hot, tender skin] Cellulitis / abscess → clinical; drain pus {w14-acute}
  [Murmur] Endocarditis → ≥2 sets of blood cultures {w13-interp}
  [Diarrhea] Recent antibiotics → C. diff test; mild → fluids {w13-interp} *
  [Always] 2 sets of blood cultures before antibiotics {w14-fever} *
@Fever + rash: emergency or not? | Four you must not miss {w14-fever}
Fever with rash
  [Petechiae/purpura, unwell] Meningococcemia {w14-fever} *
  [Pain out of proportion, spreading] Necrotising fasciitis (GAS) → surgery {w14-sepsis} *
  [Sunburn-like rash + shock] Toxic shock syndrome {w14-fever} *
  [New murmur] Endocarditis {w14-fever} *
  [Rash + mouth/eyes after a new drug] SJS/TEN {w14-rash} *
  [Child, fever ≥5 days, red eyes, strawberry tongue] Kawasaki {w14-peds} *
`},
{id:"bug",title:"Identify the organism",
 blurb:"From the patient's story and the lab result to the likely bug. Combines microbe classification, the micro lab and interpreting results.",
 f:`
@What kind of microbe could it be? | Let the patient's story widen or narrow the list {w13-class}
Patient with an infection
  [Everyone] Common bacteria (GP + GN) and viruses {w13-class}
  [Immunocompromised] + fungi, mycobacteria, opportunists {w14-immcomp}
  [Travel / immigration] + parasites (malaria), TB {w13-class}
  [Lobar consolidation] Typical bacteria → S. pneumoniae {w13-class} *
@Which test do I send? | The question you're asking picks the test {w13-lab}
What do you need?
  [The bug + what kills it] Culture: slow, but the only test with susceptibilities {w13-lab} *
  [Fast / hard to grow / already on antibiotics] PCR (no susceptibilities) {w13-lab}
  [TB] Acid-fast (AFB) stain + mycobacterial culture {w13-class} *
  [Malaria] Thick + thin smear, rapid antigen; parasites can't be cultured {w13-lab} *
  [Has the person met it?] Serology {w13-lab} *
    [IgM +] Acute / recent {w13-lab} *
    [IgG +, IgM −] Past infection or vaccine = immune {w13-interp} *
    [Only IgG] Paired sera: fourfold rise = recent {w13-lab} *
@The lab calls with a Gram stain | Shape + colour → bug → next move {w13-class}
Gram stain result
  [Purple cocci, clusters] Staph (catalase +) {w13-class} *
    [Coagulase +] S. aureus: always real in blood {w13-class} *
    [Coagulase −] CoNS: 1 of several bottles = contaminant {w13-interp} *
  [Purple cocci, chains/pairs] Strep / Enterococcus (catalase −) {w13-class} *
    [Throat, skin, nec fasc] GAS: always penicillin-sensitive {w13-class} *
    [Newborn / pregnancy] GBS {w13-class} *
    [Lobar pneumonia, meningitis] S. pneumoniae {w13-class} *
    [Endocarditis after dental work] Viridans strep {w13-microbiome} *
    [UTI, abdomen] Enterococcus: cephalosporins miss it {w13-class}
  [Purple rods] Clostridium (spores, toxins) or Listeria {w13-class}
    [After antibiotics + diarrhea] C. difficile {w13-ipac} *
    [Spastic / flaccid paralysis] C. tetani / C. botulinum {w13-class} *
  [Pink cocci in pairs] Neisseria {w13-class}
  [Pink rods] E. coli, Klebsiella (lactose +); Pseudomonas (non-fermenter, blue-green, resistant) {w13-class} *
  [Nothing seen] Mycoplasma (no wall), Chlamydia, mycobacteria, fungi {w13-class} *
    [Hyphae] Mould: Aspergillus {w13-class} *
@Meningitis: put it all together | Organism by age, then the CSF pattern {w13-interp}
Suspected meningitis
  [Newborn] GBS, E. coli, Listeria {w13-interp} *
  [Child / adult] S. pneumoniae, N. meningitidis {w13-interp} *
  [>50 / immunocompromised] + Listeria; HIV → Cryptococcus (CSF CrAg) {w14-immdef} *
  [CSF] Neutrophils + low glucose + high protein = bacterial; lymphocytes + normal glucose = viral {w13-interp} *
`},
{id:"real",title:"Is it really an infection?",
 blurb:"A positive result isn't always a disease. Separating colonisers, contaminants and true infection decides whether you treat.",
 f:`
@You found a microbe | Colonised, contaminated or infected? {w13-microbiome}
Organism in a sample
  [Normal home, no harm] Commensal → leave it {w13-microbiome}
  [Unusual place, no symptoms or damage] Coloniser → don't treat {w13-microbiome} *
  [Came from skin during collection] Contaminant → don't treat {w13-interp} *
  [Symptoms / tissue damage] Infection → treat {w13-microbiome} *
  [Whole community shifted] Dysbiosis (C. diff, bacterial vaginosis) {w13-microbiome}
@Blood culture positive | Contaminant or bacteremia? {w13-interp}
Organism in blood
  [S. aureus, GN rods, S. pneumoniae, Candida] Always real {w13-interp} *
  [Skin flora (CoNS, diphtheroids)] {w13-interp}
    [1 of several sets, patient well] Contaminant {w13-interp} *
    [Repeated sets, line, valve or prosthesis] Real {w13-interp}
@Urine culture positive | Symptoms decide {w13-interp}
Bacteria in urine
  [Symptoms] UTI → treat {w13-interp} *
  [No symptoms] Asymptomatic bacteriuria {w13-microbiome} *
    [Pregnant / before urology procedure] Treat {w13-interp} *
    [Everyone else, incl. elderly] Don't treat; look for another cause of confusion {w14-older} *
@Is the specimen any good? | A bad specimen gives a misleading answer {w13-lab}
Specimen
  [Superficial wound swab] Grows colonisers → send tissue {w13-lab} *
  [Lots of squamous cells in sputum] Saliva → rejected {w13-interp}
  [<2 identifiers / leaking] Rejected {w13-lab} *
  [Taken after antibiotics] May be falsely negative {w13-lab} *
`},
{id:"treat",title:"Choose the treatment",
 blurb:"From the likely bug to the right drug, at the right time, and what to do when it's resistant. Combines antibiotics, antifungals, antivirals and the clinical lectures.",
 f:`
@Start now or wait? | How sick + how deep {w13-abx}
Suspected bacterial infection
  [Viral picture] No antibiotics {w13-abx}
  [Septic shock, meningitis, febrile neutropenia] Treat immediately (cultures at the same time) {w13-abx} *
  [Stable but deep (osteomyelitis, endocarditis)] Culture / biopsy first {w13-abx} *
  [Abscess] Drain it: antibiotics can't reach the centre {w14-acute} *
@Pick the empiric antibiotic | Infection → likely bugs → drug {w13-abx}
Infection
  [Cellulitis, no MRSA risk] Cephalexin PO / cefazolin IV {w13-abx} *
  [Skin, MRSA risk (PWID)] TMP-SMX / doxy PO; vancomycin IV {w13-abx} *
  [Cystitis] Nitrofurantoin, TMP-SMX, amoxicillin (not metronidazole) {w13-abx} *
  [Intra-abdominal] Ceftriaxone + metronidazole (anaerobes!) {w13-abx} *
  [Admitted CAP] Ceftriaxone + azithromycin {w13-abx} *
  [C. difficile] Oral vancomycin {w13-abx} *
  [Febrile neutropenia] Pip-tazo / cefepime / meropenem {w14-immcomp} *
  [Necrotising fasciitis] Surgery + vanco + pip-tazo + clindamycin {w14-sepsis}
  [Newborn sepsis/meningitis] Cover LEG {w14-peds} *
@It's resistant: why, and what now? | Mechanism → what still works {w13-abx}
Resistant organism
  [MRSA] mecA → PBP2a → vancomycin {w13-abx} *
  [ESBL E. coli / Klebsiella] β-lactamase kills ceftriaxone → carbapenem {w13-abx} *
  [VRE] D-Ala-D-Lac → vancomycin can't bind {w13-abx} *
  [Pseudomonas] Porins + efflux → antipseudomonal drugs {w13-abx} *
@Not a bacterium | Fungi and viruses {w13-afav}
Organism
  [HSV / VZV] Acyclovir (IV: hydrate, kidneys); valacyclovir = oral prodrug {w13-afav} *
  [CMV] Ganciclovir / valganciclovir {w13-afav} *
  [Influenza] Oseltamivir (blocks neuraminidase) or baloxavir {w13-afav} *
  [Candida, mild] Fluconazole: watch warfarin (CYP450) {w13-afav} *
  [Candidemia] Echinocandin: can't reach eye, brain, urine {w13-afav} *
  [Cryptococcus / severe] Amphotericin B: kidneys {w13-afav} *
  [Nails / tinea] Terbinafine {w13-afav} *
@Before you prescribe: check the allergy label | Most labels are wrong {w15-allergy}
"Penicillin allergy"
  [Immediate type I (hives, wheeze, low BP)] Avoid; skin test / desensitise {w15-allergy}
  [Mild delayed rash] Usually re-challenge {w15-allergy}
  [Severe delayed (SJS, cytopenia, serum sickness)] Never re-challenge {w15-allergy} *
  [Vague / GI only / long ago] Direct oral challenge {w15-allergy}
`},
{id:"spread",title:"Stop the spread",
 blurb:"Transmission, infection control and outbreak management are one story: how bugs move, how you block them, and what to do when they've already spread.",
 f:`
@How does it spread? | The route decides everything after {w13-transmission}
Chain of infection (6 links)
  [Agent → reservoir → exit] Where it lives and how it leaves {w13-transmission}
  [Mode of transmission] Break with hand hygiene, PPE, isolation {w13-transmission} *
  [Entry → susceptible host] Break with aseptic technique, vaccination, herd immunity {w13-transmission} *
@Which precautions? | Route → PPE {w13-ipac}
Patient's infection
  [All patients] Routine practices + hand hygiene {w13-ipac} *
  [C. diff, MRSA, norovirus] Contact: gloves + gown; soap and water for C. diff / noro {w13-ipac} *
  [Mumps, pertussis, flu, meningococcus] Droplet (≥5 µm, <2 m): mask + eyes {w13-ipac} *
  [TB, measles, varicella] Airborne (<5 µm): N95 + negative-pressure room {w13-transmission} *
  [Intubation / CPR] AGMP → N95 even for droplet bugs {w13-transmission}
@More cases than expected? | Outbreak logic {w13-outbreak}
Cases rising
  [Usual level] Endemic {w13-outbreak} *
  [Above expected] Outbreak / epidemic → define cases, line list, epi curve {w13-outbreak} *
    [Single sharp peak] Point common source {w13-outbreak} *
    [Rising waves] Propagated person-to-person {w13-outbreak} *
  [Separate people] Sick → isolation; exposed but well → quarantine {w13-outbreak} *
  [Ward GI outbreak] ≥3 cases in 4 days → contact precautions, call IPAC {w13-ipac}
`},
{id:"inflammation",title:"Inflammation: acute → chronic → granuloma",
 blurb:"How the body responds to injury, what you see at each stage, and how it links to fever and sepsis.",
 f:`
@What's the tissue doing? | Time course + cells tell the story {w14-acute}
Injury or infection
  [Minutes–days] Acute: vessels widen and leak, neutrophils arrive {w14-acute} *
    [Signs] Red, hot, swollen, painful, loss of function {w14-acute} *
    [Pus] Purulent → abscess → drain {w14-acute} *
    [Fibrin on a surface] Fibrinous (pericarditis after MI) {w14-acute} *
    [Watery fluid] Serous (blister, effusion) {w14-acute}
    [Systemic spill-over] Cytokines → fever; runaway response → sepsis {w14-sepsis}
  [Can't clear it: weeks–months] Chronic: macrophages, lymphocytes, plasma cells {w14-chronic} *
    [Walled off] Granuloma: epithelioid macrophages + giant cells + T-cell rim {w14-chronic} *
      [Caseating] TB → rule out before immunosuppression {w14-chronic} *
      [Non-caseating] Sarcoid, Crohn's, foreign body {w14-chronic}
    [Eosinophils] Allergy (nasal polyps) or parasites {w14-chronic} *
`},
{id:"recurrent",title:"Recurrent or unusual infections: what's broken?",
 blurb:"Each part of the immune system guards against particular bugs. Name the bug pattern and you can name the defect. Combines immunocompromised fever and immunodeficiency.",
 f:`
@Is this too many infections? | Warning signs first {w14-immdef}
Recurrent infections
  [≥2 warning signs] Investigate {w14-immdef} *
    [Adult ≥2 ear infections/yr · child ≥4] Counts {w14-immdef} *
  [Most common cause overall] Secondary: drugs, HIV, cancer, diabetes {w14-immdef}
@Bug pattern → broken part | Predict the defect {w14-immdef}
What kind of infections?
  [Infant <6 mo: thrush, PJP, failure to thrive] T cells → SCID (low TRECs) → stem cell transplant {w14-immdef} *
  [>6 mo / adult: sinus, ear, chest; encapsulated bacteria] Antibodies {w14-immdef} *
    [No IgA only] Selective IgA deficiency: usually no symptoms {w14-immdef} *
    [Low IgG, poor vaccine response] CVID → IgG replacement {w14-immdef}
  [Abscesses, catalase + bugs] Phagocytes → CGD (NADPH oxidase) {w14-immdef}
  [Recurrent Neisseria] Terminal complement C5–C9 {w14-immdef}
  [Neutropenia after chemo] GN rods incl. Pseudomonas, S. aureus, fungi {w14-immcomp} *
  [No spleen] Encapsulated bacteria → vaccinate {w14-immcomp} *
@HIV: which infection at which CD4? | Opportunists by count {w14-immdef}
CD4 count
  [Any] TB {w14-immdef} *
  [<200] PJP → TMP-SMX prophylaxis {w14-immdef} *
  [<100] Toxoplasma, Cryptococcus → HIV test + CSF CrAg {w14-immdef} *
  [<50] MAC, CMV {w14-immdef} *
`},
{id:"immune",title:"When the immune system misfires",
 blurb:"Too little (immunodeficiency), too much against harmless things (allergy), or aimed at self (autoimmunity). One map to keep them apart.",
 f:`
@Which kind of immune problem? | Too weak, overreacting, or attacking self? {w15-allergy}
Immune system problem
  [Too weak] Immunodeficiency → recurrent / unusual infections {w14-immdef}
  [Overreacting to harmless antigens] Hypersensitivity {w15-allergy} *
    [Minutes, IgE] Type I: anaphylaxis, hives, rhinitis, food allergy {w15-allergy} *
    [Antibodies vs cells] Type II: hemolytic anemia {w15-allergy} *
    [Immune complexes, 1–2 wk] Type III: serum sickness {w15-allergy} *
    [T cells, days] Type IV: SJS/TEN, contact dermatitis {w15-allergy} *
  [Attacking self] Autoimmunity = tolerance failed {w15-autoimm} *
    [Antibody-mediated] Myasthenia (AChR), Graves' (TSH-R), SLE (dsDNA) {w15-autoimm}
    [T-cell-mediated] Type 1 diabetes, MS {w15-autoimm}
    [Mixed] RA {w15-autoimm} *
@How tolerance normally works, and how it breaks | Exams mix these lists {w15-autoimm}
Self-tolerance
  [Keeps it] Thymic deletion (AIRE), anergy (no signal 2), Tregs {w15-autoimm} *
  [Breaks it] {w15-autoimm} *
    [Fas defect] Defective deletion {w15-autoimm} *
    [Eye trauma] Sequestered antigen {w15-autoimm} *
    [Smoking, gum disease → citrullination] Modified self → RA {w15-autoimm} *
    [Microbe looks like self] Molecular mimicry (NOT a tolerance mechanism) {w15-autoimm} *
  [Drug that restores the brake] Abatacept = CTLA-4-Ig blocks signal 2 {w15-autoimm} *
`},
{id:"allergy",title:"Allergy from symptom to plan",
 blurb:"Recognise it, treat the emergency, confirm it properly, then prevent the next one. Combines the approach, testing and the provider lenses.",
 f:`
@Acute reaction in front of you | Faint, anaphylaxis or something else? {w15-aefi}
Sudden reaction
  [Slow pulse, pale, recovers lying flat] Vasovagal faint {w15-aefi} *
  [≥2 systems or low BP, within minutes–1 h] Anaphylaxis {w15-allergy} *
    [1] Remove trigger {w15-allergy} *
    [2] IM epinephrine 0.01 mg/kg, max 0.5 mg, outer thigh {w15-allergy} *
    [3] Lie flat, O₂, fluids; repeat epi every 5–15 min {w15-allergy} *
    [Antihistamines] Add-on only {w15-allergy} *
@Is it really allergy? | History first, then test, then challenge {w15-testing}
Suspected IgE allergy
  [History not suggestive] Don't test {w15-testing} *
  [Suggestive] Skin prick (≥3 mm) or specific IgE {w15-testing} *
    [Positive but eats it fine] Sensitisation only → keep eating {w15-testing} *
    [Disagreement] Oral challenge = gold standard {w15-testing} *
  [Itchy mouth with raw fruit only] Oral allergy syndrome → no epinephrine {w15-lenses}
@What kind of allergy, and the long-term plan | By trigger {w15-allergy}
Trigger
  [Year-round, indoors] Dust mite → avoid, 2nd-gen antihistamine, nasal steroid, immunotherapy {w15-allergy} *
  [Food] Avoid + epinephrine auto-injector; milk/egg often outgrown {w15-allergy} *
    [Prevention] Introduce peanut/egg at 4–6 mo; no honey <1 yr {w15-allergy} *
  [Sting] {w15-allergy} *
    [>10 cm, continuous with sting] Large local → no testing, no VIT {w15-allergy} *
    [Wheeze / low BP] Systemic → epinephrine + VIT {w15-allergy} *
  [Drug] Check timing and severity before re-challenging {w15-allergy} *
`},
{id:"rash",title:"Describe and decode a rash",
 blurb:"Describe the lesion, use location, then spot the dangerous ones. Pulls in rashes from fever, allergy and drug reactions.",
 f:`
@Describe it | Lesion → arrangement → distribution {w14-rash}
Look and touch
  [Flat] Macule / patch {w14-rash}
  [Raised solid] Papule / plaque / nodule {w14-rash}
  [Fluid] Vesicle / bulla / pustule {w14-rash}
  [Itchy welt, <24 h each] Wheal = urticaria → type I allergy {w15-allergy} *
@Location gives it away | Where is it? {w14-rash}
Distribution
  [Extensor elbows/knees, scalp] Psoriasis {w14-rash}
  [Skin folds] Atopic dermatitis {w14-rash}
  [One dermatome] Shingles {w14-rash}
  [Palms and soles] Secondary syphilis, HFM, erythema multiforme {w14-rash} *
@Dangerous rashes | Act now {w14-fever}
Red flags
  [Mucosa involved after new drug] SJS/TEN (type IV) {w15-allergy} *
  [Fever + petechiae] Meningococcemia {w14-fever} *
  [Sunburn-like + shock] Toxic shock {w14-fever} *
  [Child, fever ≥5 days] Kawasaki {w14-peds} *
`},
{id:"vaccines",title:"Vaccines: protection, reactions and conversations",
 blurb:"Why vaccines work, who needs extra ones, what reactions to expect, and how to talk to a hesitant parent.",
 f:`
@Why and who | Vaccination breaks the last link of the chain {w13-transmission}
Vaccination
  [Population] Herd immunity protects the unvaccinated {w13-transmission} *
  [No spleen] Pneumococcus, meningococcus, Hib {w14-immcomp} *
  [SCID / immunocompromised] No live vaccines {w14-immdef}
@After the vaccine | Expected, report, or emergency? {w15-aefi}
Event after vaccination
  [Sore arm, low fever 1–2 days] Expected → reassure {w15-aefi}
  [MMR fever/rash ~7–10 days] Expected timing {w15-aefi}
  [Collapse] Faint vs anaphylaxis → epinephrine if unsure {w15-aefi} *
  [Serious or unexpected] Report; proof of causation NOT needed {w15-aefi} *
@The hesitant parent | Listen first {w15-hesitancy}
Parent unsure
  [1] Listen to every concern {w15-hesitancy} *
  [2] Ask what they know {w15-hesitancy}
  [3] Answer honestly, including side effects {w15-hesitancy} *
  [4] Teach-back {w15-hesitancy}
`}
];
