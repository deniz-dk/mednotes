/* ============ CONCEPT FLOWCHARTS (swimlane format) ============
   Organised by clinical concept, not by lecture.
   @Chart title
   ! summary line (first one is the headline; add as many as needed)
   rows: KEY=Row label | KEY=Row label ...      (the rows every column answers, top → bottom)
   ## Group label | subtitle                    (optional: groups the following columns; "##." ends the group)
   # Column title | subtitle {lecture-id} *
   KEY: Box title | bullet; bullet; bullet {lecture-id} *
   KEY: Box A | bullets ;; Box B | bullets       (" ;; " puts two boxes side by side)
   Row keys TELL/HOW = how you know (blue) · AVOID/TRAP = pitfalls (red) · DO/CHOOSE = action (green)
   {lecture-id} links a box to its lecture; trailing " *" = tested on past exams.            */
B4.maps=[
{id:"fever",title:"A patient has a fever",
 blurb:"The front door of the whole block: is it really fever, how sick is the patient, who are they, and where is the infection?",
 f:`
@Fever vs hyperthermia: has the thermostat moved?
! High temperature: first decide WHY it's high, because that decides whether antipyretics will work
! The "thermostat" = the hypothalamic set point (normally ~37 °C). You can't tell fever from hyperthermia by the number: use the story
rows: HOW=How you tell | WHY=What's happening | DO=What you do | AVOID=Trap
# Fever | set point RAISED {w14-fever} *
HOW: Clues | a trigger: infection, inflammation, cancer, drug; feels COLD and shivers while the temperature climbs; comes down with acetaminophen {w14-fever} *
WHY: Cytokines → PGE₂ → thermostat up | IL-1, IL-6, TNF make the hypothalamus produce PGE₂; the body heats itself (vasoconstriction, shivering) to reach the new set point {w14-thermo} *
DO: Antipyretics work | acetaminophen / ibuprofen lower PGE₂; give for COMFORT; always look for the cause {w14-fever} *
AVOID: Treating the number | antipyretics don't treat the infection or prevent febrile seizures {w14-peds} *
# Hyperthermia | set point NORMAL {w14-fever} *
HOW: Clues | heat exposure, heavy exertion, certain drugs; feels HOT; often >40 °C; no response to acetaminophen {w14-fever} *
WHY: Heat gain > heat loss | the thermostat is fine; the body can't get rid of heat fast enough {w14-thermo}
DO: Cool the patient | remove from heat, external cooling, fluids {w14-fever} *
AVOID: Giving antipyretics | they don't work: nothing to lower {w14-fever} *
@The febrile patient: how sick, who, and where?
! Order: protect yourself (PPE) → are they stable? (qSOFA) → who is the host? → where is the source? → 2 sets of blood cultures before antibiotics
! qSOFA = 1 point each: RR >22 · SBP <100 · new confusion. ≥2 → treat as sepsis now (cultures, antibiotics within the hour, source control, support)
! Older adults and infants hide infection: look harder, not less
rows: TELL=Who / how you know | WORRY=Red flags | DO=Work-up & action | AVOID=Trap
# Adult | {w14-fever}
TELL: Usual adult | fever ≥38 °C; ask focus, exposures (travel → malaria), MRSA risks (prior MRSA, PWID, dialysis) {w14-fever} *
WORRY: Unstable | qSOFA ≥2; hypotension despite fluids = septic shock → vasopressors {w14-sepsis} *
DO: Work-up | CBC, CRP, lactate, 2 sets of blood cultures, urine; CXR / LP / imaging by focus {w14-fever} *
AVOID: Delay | every hour of antibiotic delay in shock raises mortality {w14-sepsis} *
# Young infant | {w14-peds}
TELL: Can't localise | may look well and still be bacteremic; check the birth history (GBS, prolonged rupture of membranes) {w14-peds} *
WORRY: Any fever is serious | lethargy, poor feeding, bulging fontanelle {w14-peds}
DO: Full septic work-up | blood + urine + CSF → antibiotics for LEG (Listeria, E. coli, GBS) {w14-peds} *
AVOID: A bag urine | contaminated → catheter or suprapubic aspirate {w14-peds} *
# Child | {w14-peds}
TELL: Find the focus | ears, throat, chest, skin, joints, urine; count the days of fever {w14-peds} *
WORRY: Fever ≥5 days | Kawasaki (CRASH); no source under 3 → check urine (febrile UTI = pyelonephritis) {w14-peds} *
DO: Comfort + source | antipyretics only if uncomfortable {w14-peds} *
AVOID: Alternating antipyretics | dosing errors; doesn't prevent seizures {w14-peds}
# Older adult | {w14-older}
TELL: Infection can hide | lower baseline temp, blunted fever; may show as confusion, falls, decline {w14-older} *
WORRY: Delirium | may be the ONLY sign of sepsis {w14-older} *
DO: Look for a source | don't stop at "no fever" {w14-older} *
AVOID: Blaming a positive urine | asymptomatic bacteriuria is common → keep looking {w14-older} *
# Neutropenic / no spleen / HIV | {w14-immcomp}
TELL: Check the host | chemo (ANC <0.5), splenectomy or sickle cell, HIV (CD4) {w14-immcomp} *
WORRY: Febrile neutropenia = emergency | can crash within hours {w14-immcomp} *
DO: Cultures + IV antipseudomonal β-lactam within 1 h | pip-tazo, cefepime or meropenem; + vancomycin if line/skin, pneumonia or unstable {w14-immcomp} *
AVOID: Waiting for results | treat first, adjust later {w14-immcomp}
@Fever + rash: emergencies you must not miss
! Danger signs: patient looks unwell · rash doesn't blanch · pain out of proportion · mouth/eyes involved · low BP
! Press the rash (does it fade?), look in the mouth and eyes, take vitals, listen to the heart
rows: TELL=How you know | BUG=Cause | DO=Act
# Meningococcemia | {w14-fever} *
TELL: Non-blanching petechiae / purpura | fever, unwell, ± neck stiffness {w14-fever} *
BUG: N. meningitidis | Gram-negative diplococci {w13-class}
DO: Cultures + ceftriaxone now | droplet precautions {w13-ipac}
# Necrotising fasciitis | {w14-sepsis} *
TELL: Pain out of proportion | rapidly spreading redness; tachycardia {w14-sepsis} *
BUG: Usually GAS | {w14-sepsis}
DO: Emergency surgery | + vanco + pip-tazo + clindamycin {w14-sepsis}
# Toxic shock | {w14-fever} *
TELL: Sunburn-like rash + low BP | {w14-fever} *
BUG: S. aureus or GAS toxins | {w14-fever}
DO: Resuscitate, remove source | {w14-sepsis}
# Endocarditis | {w14-fever} *
TELL: New murmur + fever | splinter hemorrhages; PWID or dental work {w14-fever} *
BUG: S. aureus, viridans strep | {w13-class}
DO: ≥2–3 blood culture sets first | {w13-interp}
# SJS / TEN | {w14-rash} *
TELL: Mouth/eye/genital sores | after a new drug; skin peels {w14-rash} *
BUG: Not infection: type IV drug reaction | {w15-allergy} *
DO: Stop the drug; never re-challenge | {w15-allergy} *
# Kawasaki | {w14-peds} *
TELL: Child, fever ≥5 days + CRASH | conjunctivitis, rash, adenopathy, strawberry tongue, hands/feet; NOT hepatosplenomegaly {w14-peds} *
BUG: Vasculitis, cause unknown | {w14-peds}
DO: Treat to prevent coronary aneurysm | {w14-peds}
`},
{id:"bug",title:"Identify the organism",
 blurb:"From the patient's story and the lab result to the likely bug. Combines microbe classification, the micro lab and interpreting results.",
 f:`
@The lab calls with a Gram stain
! Gram stain → likely bug → next move. Ask 3 things: colour (purple = Gram +, thick wall; pink = Gram −, outer membrane), shape (round = cocci, rods = bacilli), arrangement (clusters vs chains vs pairs)
! Results come in hours, long before culture: choose your empiric drug from it
rows: LAB=Lab clue | BUGS=Usual suspects | WHERE=Classic patient | DO=Next move | TRAP=Trap
## Gram-positive (purple) |
# Cocci in clusters | Staphylococcus {w13-class} *
LAB: Catalase + | coagulase + = S. aureus; coagulase − = CoNS {w13-class} *
BUGS: S. aureus · CoNS | S. epidermidis; S. saprophyticus (urine) {w13-class} *
WHERE: Skin abscess, cellulitis | bacteremia, endocarditis (PWID), bone/joint, lines {w13-class} *
DO: Treat S. aureus in blood | no MRSA risk → cefazolin/cloxacillin; MRSA risk → vancomycin {w13-abx} *
TRAP: CoNS in 1 bottle | of several = contaminant, don't treat {w13-interp} *
# Cocci in chains / pairs | Streptococcus, Enterococcus {w13-class} *
LAB: Catalase − | hemolysis on blood agar sorts the strep (recognise only) {w13-class} *
BUGS: GAS · GBS · S. pneumoniae · viridans · Enterococcus | {w13-class} *
WHERE: Match the setting | throat/skin/nec fasc = GAS; newborn = GBS; lobar pneumonia, meningitis = S. pneumoniae; endocarditis after dental work = viridans; UTI/abdomen = Enterococcus {w13-class} *
DO: Penicillin for GAS | GAS is always penicillin-sensitive (no testing needed) {w13-class} *
TRAP: Cephalosporins miss Enterococcus | use amoxicillin {w13-class}
# Rods | Clostridium, Listeria {w13-class}
LAB: Anaerobic, spore-forming (Clostridium) | {w13-class}
BUGS: C. difficile · tetani · botulinum · perfringens · Listeria | {w13-class} *
WHERE: Match species → disease | diarrhea after antibiotics = C. diff; spastic = tetani; flaccid (honey, canned food) = botulinum; gas gangrene = perfringens {w13-class} *
DO: C. diff → oral vancomycin | contact precautions, soap + water {w13-ipac} *
TRAP: Cephalosporins miss Listeria | newborn/elderly meningitis → add ampicillin {w13-class}
## Gram-negative (pink) |
# Cocci in pairs | Neisseria {w13-class}
LAB: Gram-negative diplococci | {w13-class}
BUGS: N. meningitidis · N. gonorrhoeae | {w13-class}
WHERE: Fever + petechiae; STI | {w14-fever}
DO: Ceftriaxone | droplet precautions for meningococcus {w13-ipac}
# Rods | Enterobacterales, Pseudomonas {w13-class} *
LAB: Lactose fermentation | E. coli, Klebsiella ferment; Pseudomonas doesn't (blue-green, motile) {w13-class} *
BUGS: E. coli · Klebsiella · Proteus · Pseudomonas · Bacteroides (anaerobe) | {w13-class} *
WHERE: E. coli = #1 UTI | Pseudomonas = burns, CF, ICU, neutropenia; Bacteroides = abdomen {w13-class} *
DO: Ceftriaxone for most | Pseudomonas → pip-tazo, ceftazidime, meropenem, cipro; anaerobes → add metronidazole {w13-abx} *
TRAP: Ceftriaxone misses Pseudomonas | and anaerobes {w13-abx} *
## Not seen on Gram stain |
# No wall / intracellular / waxy / fungal | {w13-class} *
LAB: Needs a different test | AFB stain for TB; PCR/serology for Mycoplasma, Chlamydia; fungal stain {w13-class} *
BUGS: Mycoplasma · Chlamydia · mycobacteria · fungi | {w13-class} *
WHERE: Atypical pneumonia; STI; TB; hyphae in tissue = mould (Aspergillus) | {w13-class} *
DO: Macrolide / doxy for atypicals | TB → RIPE {w13-abx}
TRAP: β-lactams can't kill Mycoplasma | it has no cell wall {w13-class} *
@Which test do I send?
! The question you're asking picks the test: identity + what kills it (culture), a fast yes/no (PCR), or have they met it (serology)
! A good specimen: right site · before antibiotics · enough volume · tissue not swab · 2 identifiers
rows: USE=Use it when | GIVES=What it gives | LIMIT=Limits
# Culture | {w13-lab} *
USE: You need the bug AND the drug | most bacterial infections {w13-lab} *
GIVES: Organism + susceptibilities (S/I/R) | the ONLY test with susceptibilities {w13-lab} *
LIMIT: Slow (1–2 days; TB weeks) | parasites can't be cultured {w13-lab} *
# PCR | {w13-lab}
USE: Fast answer, hard-to-grow bug, already on antibiotics | viruses, C. diff toxin genes {w13-lab}
GIVES: Yes/no for a target; viral load | {w13-lab}
LIMIT: Finds only its target | no susceptibilities; positive ≠ alive {w13-interp}
# Serology | {w13-lab} *
USE: Has the person met this bug? | immunity, past or acute infection {w13-lab} *
GIVES: IgM + = acute · IgG + IgM − = immune | IgG only → paired sera: fourfold rise = recent {w13-interp} *
LIMIT: Too early = false negative | cross-reaction = false positive {w13-lab}
# Microscopy & stains | {w13-lab}
USE: Fast look | Gram (bacteria), AFB (TB), thick + thin smear (malaria), KOH (fungi) {w13-lab} *
GIVES: Shape, colour, specimen quality | {w13-interp}
LIMIT: Low sensitivity | many squamous cells in sputum = saliva → rejected {w13-interp}
@Meningitis: put it all together
! LP → read the CSF (cells, glucose, protein) → decide bacterial vs viral vs TB/fungal → age and host give the bugs → treat without delay
rows: CSF=CSF pattern | BUGS=Likely bugs | DO=Do
# Bacterial: newborn | {w13-interp} *
CSF: Neutrophils · low glucose · high protein | {w13-interp} *
BUGS: GBS · E. coli · Listeria | {w13-interp} *
DO: Cover LEG | {w14-peds} *
# Bacterial: child / adult | {w13-interp} *
CSF: Neutrophils · low glucose · high protein | {w13-interp} *
BUGS: S. pneumoniae · N. meningitidis | {w13-interp} *
DO: Ceftriaxone ± vancomycin; don't delay | {w14-fever}
# >50 / immunocompromised | {w13-interp}
CSF: Bacterial or fungal pattern | {w13-interp}
BUGS: + Listeria; HIV → Cryptococcus | {w14-immdef} *
DO: Add ampicillin; HIV → CSF cryptococcal antigen | {w14-immdef} *
# Viral | {w13-interp}
CSF: Lymphocytes · normal glucose | {w13-interp}
BUGS: Enterovirus · HSV | {w13-interp}
DO: HSV PCR; acyclovir if HSV possible | {w13-afav}
`},
{id:"real",title:"Is it really an infection?",
 blurb:"A positive result isn't always a disease. Separating colonisers, contaminants and true infection decides whether you treat.",
 f:`
@Positive result: treat or not?
! Ask every time: (1) does the patient have symptoms or tissue damage at that site? (2) does this organism normally live there? (3) was the specimen any good?
! Commensal = normal home, no harm · Coloniser = unusual site, no harm (don't treat) · Infection = causing disease (treat) · Dysbiosis = whole community shifted
rows: FOUND=Result | REAL=Real infection if | NOT=Not real if | DO=Do
# Blood culture | {w13-interp} *
FOUND: Organism in blood | {w13-interp}
REAL: S. aureus, GN rods, S. pneumoniae, Candida | always real; skin flora in ≥2 sets or with a line/valve {w13-interp} *
NOT: Skin flora in 1 of several sets | CoNS, diphtheroids, Bacillus in a well patient = contaminant {w13-interp} *
DO: Volume + 2 sets before antibiotics | {w13-interp} *
# Urine culture | {w13-interp} *
FOUND: Bacteria in urine | {w13-interp}
REAL: Urinary symptoms | dysuria, frequency, flank pain, fever {w13-interp} *
NOT: No symptoms = asymptomatic bacteriuria | common in elderly, catheterised; confusion alone isn't a urinary symptom {w14-older} *
DO: Treat AB only if pregnant or before urology | midstream/catheter sample, never from the bag {w13-interp} *
# Wound / ulcer | {w13-lab} *
FOUND: Organism on a swab | {w13-lab}
REAL: From deep tissue or bone | {w13-lab} *
NOT: Superficial swab | grows colonisers {w13-lab} *
DO: Send tissue or aspirate; cellulitis = clinical diagnosis | {w13-interp}
# Sputum | {w13-interp}
FOUND: Organism in sputum | {w13-interp}
REAL: Few squamous cells, many neutrophils | {w13-interp}
NOT: Many squamous cells (saliva) | Candida, viridans strep = mouth flora {w13-interp}
DO: Lab rejects saliva; recollect | {w13-interp}
# Stool | {w13-interp} *
FOUND: Diarrhea | {w13-interp}
REAL: After antibiotics → C. diff (GDH + toxin) | bloody → culture; travel, prolonged → O&P {w13-interp} *
NOT: Mild watery diarrhea | usually self-limited {w13-interp} *
DO: Fluids for mild cases | {w13-interp} *
`},
{id:"treat",title:"Choose the treatment",
 blurb:"From the likely bug to the right drug, at the right time, and what to do when it's resistant.",
 f:`
@Choosing an antibiotic: syndrome → bugs → narrowest empiric drug → narrow again
! Only for BACTERIA: not fever alone, not viruses
! WHEN: septic shock, meningitis, febrile neutropenia → IMMEDIATELY · stable deep infection (osteomyelitis) → culture first · mild infection in a healthy patient → often none
! The patient changes it: site, age, kidneys, allergies (most penicillin labels are wrong), pregnancy (β-lactams safest)
rows: BUGS=Target bugs | CHOOSE=Choose | AVOID=Avoid
## Skin & soft tissue | stable → oral · sepsis or deep → IV
# No MRSA risk | {w13-abx} *
BUGS: GAS · MSSA | {w13-abx} *
CHOOSE: Stable: oral | cephalexin; cloxacillin {w13-abx} * ;; Sepsis / deep: IV | cefazolin {w13-abx} *
AVOID: Plain penicillin, amoxicillin | miss S. aureus {w13-abx} *
# MRSA risk (prior MRSA, PWID) | {w13-abx} *
BUGS: Same + MRSA | {w13-abx} *
CHOOSE: Stable: oral | TMP-SMX; doxycycline {w13-abx} * ;; Sepsis / deep: IV | vancomycin {w13-abx} *
AVOID: Vancomycin toxicity | nephrotoxic; only weakly bactericidal {w13-abx}
##.
# UTI | {w13-abx} *
BUGS: KEEPS | Klebsiella, E. coli (most), Enterococcus, Proteus, S. saprophyticus {w13-interp} *
CHOOSE: Oral | nitrofurantoin; TMP-SMX; amoxicillin if susceptible {w13-abx} *
AVOID: Metronidazole | doesn't cover E. coli; cipro only if nothing else {w13-abx} *
# Intra-abdominal | {w13-abx} *
BUGS: Gut GN rods + ANAEROBES | + Enterococcus {w13-abx} *
CHOOSE: Ceftriaxone + metronidazole | or pip-tazo; carbapenem only if severe/resistant {w13-abx} *
AVOID: Vanco + ceftriaxone | no anaerobe cover; metronidazole alone (anaerobes only) {w13-abx} *
# Community pneumonia | {w13-abx} *
BUGS: Typical + ATYPICAL | S. pneumoniae, H. influenzae; Mycoplasma, Legionella, Chlamydia {w13-interp} *
CHOOSE: Admitted: ceftriaxone + azithromycin | β-lactam for typicals, macrolide for atypicals {w13-abx} *
AVOID: Fluoroquinolones first-line | only if no other option {w13-abx}
# C. difficile | {w13-abx} *
BUGS: C. difficile toxins | {w13-class} *
CHOOSE: ORAL vancomycin | stays in the gut lumen {w13-abx} *
AVOID: IV vancomycin; clindamycin | IV doesn't reach the colon; clindamycin causes C. diff {w13-abx} *
@Resistance: why it fails and what still works
! Read the susceptibility report: the resistance pattern names the organism, and the organism tells you the mechanism
! Bacteria resist by changing the TARGET, destroying the DRUG, or keeping it OUT / pumping it out
rows: MECH=Mechanism | LOOKS=Report shows | USE=Use instead
# MRSA | {w13-abx} *
MECH: mecA → altered PBP2a | β-lactams can't bind {w13-abx} *
LOOKS: S. aureus R to cloxacillin, cefazolin | {w13-abx}
USE: Vancomycin (IV) | TMP-SMX / doxy for skin {w13-abx} *
# ESBL | {w13-abx} *
MECH: Plasmid β-lactamase | destroys penicillins and cephalosporins {w13-abx} *
LOOKS: E. coli / Klebsiella R to ceftriaxone | {w13-abx}
USE: Carbapenem | {w13-abx} *
# VRE | {w13-abx} *
MECH: D-Ala-D-Ala → D-Ala-D-Lac | vancomycin can't bind {w13-abx} *
LOOKS: Enterococcus R to vancomycin | {w13-abx}
USE: Linezolid, daptomycin | {w13-abx}
# Pseudomonas | {w13-abx} *
MECH: Porin loss + efflux pumps | intrinsically resistant {w13-abx} *
LOOKS: R to many | {w13-abx}
USE: Antipseudomonals | pip-tazo, ceftazidime, cefepime, meropenem, cipro {w13-abx} *
# GAS | {w13-abx} *
MECH: None to penicillin | never developed it {w13-abx} *
LOOKS: Not tested | {w13-abx} *
USE: Penicillin | {w13-abx}
@Not a bacterium: antivirals and antifungals
! Viruses and fungi are more like our cells, so drugs hit what's different: viral enzymes, fungal ergosterol and β-glucan wall
! Learn one target + one side effect/interaction per drug
rows: DRUG=Drug | TARGET=Target | WATCH=Watch for
## Viruses |
# HSV / VZV | {w13-afav} *
DRUG: Acyclovir; valacyclovir | valacyclovir = oral prodrug, better absorbed {w13-afav} *
TARGET: Viral DNA polymerase | guanosine analogue {w13-afav} *
WATCH: Nephrotoxicity (IV) | hydrate {w13-afav} *
# CMV | {w13-afav} *
DRUG: Ganciclovir IV; valganciclovir PO | foscarnet if resistant {w13-afav} *
TARGET: Viral DNA polymerase | {w13-afav}
WATCH: Foscarnet: kidneys | {w13-afav}
# Influenza | {w13-afav} *
DRUG: Oseltamivir; baloxavir | {w13-afav} *
TARGET: Neuraminidase → blocks release | {w13-afav} *
WATCH: Start early | {w13-afav}
## Fungi |
# Candida (mild) | {w13-afav} *
DRUG: Fluconazole (azole) | {w13-afav} *
TARGET: Ergosterol synthesis | {w13-afav}
WATCH: CYP450 → ↑ warfarin (bleeding) | liver {w13-afav} *
# Candidemia | {w13-afav} *
DRUG: Echinocandin (micafungin) | {w13-afav} *
TARGET: β-glucan wall | {w13-afav} *
WATCH: Can't reach eye, brain, urine | {w13-afav} *
# Severe / Cryptococcus · Tinea | {w13-afav} *
DRUG: Amphotericin B · terbinafine | {w13-afav} *
TARGET: Binds ergosterol · squalene epoxidase | {w13-afav} *
WATCH: Ampho: nephrotoxic | terbinafine: liver {w13-afav} *
@"Penicillin allergy" on the chart
! Over 90% of people labelled penicillin-allergic aren't. The label pushes broader drugs → more C. diff and MRSA
! Ask: what happened, how soon after the dose, how severe, how long ago
rows: STORY=The story | TYPE=What it is | DO=Do
# Immediate | {w15-allergy}
STORY: Hives, wheeze, low BP within an hour | {w15-allergy}
TYPE: Type I (IgE) | {w15-allergy}
DO: Avoid; skin test or desensitise if needed | {w15-allergy}
# Mild delayed | {w15-allergy}
STORY: Itchy rash days later, no blisters | {w15-allergy}
TYPE: Mild type IV | {w15-allergy}
DO: Can usually re-challenge | {w15-allergy}
# Severe delayed | {w15-allergy} *
STORY: Blistering, mouth sores, low counts, fever + joint pain | {w15-allergy} *
TYPE: SJS/TEN, cytopenia, serum sickness | {w15-allergy} *
DO: NEVER re-challenge | {w15-allergy} *
# Low risk | {w15-allergy}
STORY: GI upset only, family history only, vague and >10 years ago | {w15-allergy}
TYPE: Probably not allergy | {w15-allergy}
DO: Direct oral challenge | {w15-allergy}
`},
{id:"spread",title:"Stop the spread",
 blurb:"Transmission, infection control and outbreak management are one story: how bugs move, how you block them, and what to do when they've already spread.",
 f:`
@Which precautions? Route → PPE
! Hand hygiene = the single most important measure. Routine practices for EVERY patient, then add precautions by route
! Chain of infection: agent → reservoir → exit → MODE OF TRANSMISSION (hand hygiene, PPE) → entry → SUSCEPTIBLE HOST (vaccination)
rows: HOW=How it travels | BUGS=Diseases | WEAR=Wear | TRAP=Trap
# Contact | {w13-ipac} *
HOW: Hands, surfaces, equipment | most common route {w13-transmission}
BUGS: C. diff · MRSA · norovirus · RSV · diarrhea | {w13-ipac} *
WEAR: Gloves + gown | {w13-ipac} *
TRAP: Alcohol rub for C. diff / noro | spores and naked viruses survive it → soap and water {w13-ipac} *
# Droplet | {w13-ipac} *
HOW: Big drops ≥5 µm, fall within 2 m | {w13-transmission} *
BUGS: Influenza · pertussis · mumps · meningococcus | {w13-ipac} *
WEAR: Mask + eye protection | {w13-ipac} *
TRAP: Intubation / CPR (AGMP) | turns droplets into aerosol → N95 {w13-transmission}
# Airborne | {w13-transmission} *
HOW: Tiny particles <5 µm, hang in the air | measles lingers up to 2 h {w13-transmission} *
BUGS: TB · measles · varicella | {w13-transmission} *
WEAR: N95 + negative-pressure room | {w13-ipac} *
TRAP: A surgical mask isn't enough | {w13-ipac}
# Putting PPE on / off | {w13-ipac} *
HOW: On | hand hygiene → gown → mask → eye protection → gloves {w13-ipac} *
BUGS: Off | gloves → gown → hand hygiene → eye protection → mask → hand hygiene {w13-ipac} *
WEAR: Gloves on LAST, off FIRST | they're the dirtiest {w13-ipac} *
@Is this an outbreak? What next?
! Compare cases with what's EXPECTED for that place and time
! Then: confirm → case definition → line list → epi curve → control (isolate the sick, quarantine the exposed)
rows: TELL=How you tell | MEANS=Means | DO=Do
# Endemic | {w13-outbreak} *
TELL: Always present at the usual level | even if that level is high {w13-outbreak} *
MEANS: e.g. persistently high TB on a reserve | {w13-outbreak} *
DO: Ongoing programs | {w13-outbreak}
# Point-source outbreak | {w13-outbreak} *
TELL: Epi curve: one sharp peak within one incubation period | {w13-outbreak} *
MEANS: One shared exposure | e.g. a buffet {w13-outbreak} *
DO: Find and remove the source | {w13-outbreak}
# Propagated outbreak | {w13-outbreak} *
TELL: Rising waves, each one incubation period apart | {w13-outbreak} *
MEANS: Person-to-person spread | {w13-outbreak} *
DO: Isolate sick, quarantine exposed, vaccinate | {w13-outbreak} *
# Ward GI outbreak | {w13-ipac}
TELL: ≥3 cases in 4 days | {w13-ipac}
MEANS: Usually norovirus | {w13-ipac}
DO: Contact precautions, call IPAC, soap and water | {w13-ipac}
`},
{id:"inflammation",title:"Inflammation: acute → chronic → granuloma",
 blurb:"How the body responds to injury, what you see at each stage, and how it links to fever and sepsis.",
 f:`
@Read the inflammation
! Time course + cell type tell the story: neutrophils over days = ACUTE; macrophages + lymphocytes over weeks = CHRONIC
! Acute signs come from vessels: widen (red, hot) + leak (swollen) + mediators on nerves (pain) → loss of function. Spill-over → fever; runaway → sepsis
rows: LOOK=What you see | EX=Example | DO=Do / remember
## Acute | minutes–days · neutrophils
# Purulent | {w14-acute} *
LOOK: Pus (dead neutrophils) | pyogenic bacteria (S. aureus) {w14-acute} *
EX: Appendicitis; skin abscess | {w14-acute} *
DO: Abscess → incision and drainage | no blood flow in the centre, so antibiotics can't reach {w14-acute} *
# Fibrinous | {w14-acute} *
LOOK: Fibrin coating a lining | very leaky vessels {w14-acute} *
EX: Pericarditis after MI | uremia, lupus {w14-acute} *
# Serous | {w14-acute}
LOOK: Thin watery fluid | {w14-acute}
EX: Blister, effusion, ascites | {w14-acute}
## Chronic | weeks–months · macrophages, lymphocytes, plasma cells
# Granuloma | {w14-chronic} *
LOOK: Epithelioid macrophages + giant cells + rim of T cells | walls off what can't be cleared {w14-chronic} *
EX: Caseating = TB | non-caseating: sarcoid, Crohn's, foreign body {w14-chronic} *
DO: Rule out TB before immunosuppression | anti-TNF can reactivate TB {w14-chronic} *
# Eosinophilic | {w14-chronic} *
LOOK: Many eosinophils | {w14-chronic} *
EX: Nasal polyps (allergy) · parasites | {w14-chronic} *
DO: Think allergy | {w15-allergy}
`},
{id:"recurrent",title:"Recurrent or unusual infections: what's broken?",
 blurb:"Each part of the immune system guards against particular bugs. Name the bug pattern and you can name the defect.",
 f:`
@Bug pattern → broken part of the immune system
! Suspect it with ≥2 warning signs (adult ≥2 ear infections/yr; child ≥4; needing IV antibiotics; unusual bugs; family history)
! Most immunodeficiency is SECONDARY (drugs, HIV, cancer, diabetes). Maternal IgG protects babies ~6 months, so antibody defects appear after that
rows: TELL=Onset & clues | BUGS=Bugs | TEST=Test | DO=Do
# T cells | SCID {w14-immdef} *
TELL: <6 months | thrush, PJP, failure to thrive, infection from live vaccine {w14-immdef} *
BUGS: Viruses, fungi, opportunists | {w14-immdef} *
TEST: Low TRECs on newborn screen | {w14-immdef} *
DO: Stem cell transplant; no live vaccines | {w14-immdef} *
# Antibodies | IgA def · CVID {w14-immdef} *
TELL: >6 months / adult | recurrent sinus, ear, chest infections {w14-immdef} *
BUGS: Encapsulated bacteria; Giardia | {w14-immdef} *
TEST: IgG, IgA, IgM, vaccine responses | {w14-immdef}
DO: IgA def: usually nothing · CVID: IgG replacement | {w14-immdef} *
# Phagocytes | CGD {w14-immdef}
TELL: Abscesses, granulomas | from infancy {w14-immdef}
BUGS: Catalase-positive | S. aureus, Aspergillus {w14-immdef}
TEST: DHR assay (NADPH oxidase) | {w14-immdef}
DO: Prophylaxis, specialist | {w14-immdef}
# Complement | {w14-immdef}
TELL: Recurrent Neisseria | early components → lupus {w14-immdef}
BUGS: N. meningitidis | {w14-immdef}
TEST: Complement levels | {w14-immdef}
DO: Meningococcal vaccine | {w14-immdef}
# Neutropenia | {w14-immcomp} *
TELL: Chemo, ANC <0.5 | {w14-immcomp} *
BUGS: GN rods incl. Pseudomonas, S. aureus; later fungi | {w14-immcomp} *
TEST: Cultures | {w14-immcomp}
DO: Antipseudomonal β-lactam within 1 h | {w14-immcomp} *
# No spleen | {w14-immcomp} *
TELL: Splenectomy, sickle cell | {w14-immcomp}
BUGS: Encapsulated bacteria | pneumococcus, meningococcus, Hib {w14-immcomp} *
DO: Vaccinate; treat fever fast | {w14-immcomp} *
@HIV: which infection at which CD4?
! CD4 = helper T cells. The lower the count, the stranger the infections. TB can happen at ANY CD4
rows: BUGS=Watch for | DO=Do
# Any CD4 | {w14-immdef} *
BUGS: TB | {w14-immdef} *
DO: Screen for TB | {w14-immdef}
# <200 | {w14-immdef} *
BUGS: PJP | {w14-immdef} *
DO: TMP-SMX prophylaxis | {w14-immdef} *
# <100 | {w14-immdef} *
BUGS: Toxoplasma · Cryptococcus | {w14-immdef} *
DO: Cryptococcus → HIV test + CSF antigen | {w14-immdef} *
# <50 | {w14-immdef} *
BUGS: MAC · CMV | {w14-immdef} *
DO: ART for all | {w14-immdef}
`},
{id:"immune",title:"When the immune system misfires",
 blurb:"Too little (immunodeficiency), too much against harmless things (allergy), or aimed at self (autoimmunity). One map to keep them apart.",
 f:`
@Hypersensitivity and autoimmunity: name the mechanism
! Overreacting to something harmless = HYPERSENSITIVITY (types I–IV). Attacking self = AUTOIMMUNITY (tolerance failed)
! Two clues for the type: TIMING (minutes = I · 1–2 weeks = III · days = IV) and WHAT'S DAMAGED (own blood cells = II)
rows: TIME=Timing | MECH=Mechanism | EX=Examples | DO=Remember
## Hypersensitivity | ACID: Anaphylactic · Cytotoxic · Immune complex · Delayed
# Type I | {w15-allergy} *
TIME: Minutes | {w15-allergy} *
MECH: IgE on mast cells | {w15-allergy} *
EX: Anaphylaxis, hives, rhinitis, food allergy | {w15-allergy} *
DO: IM epinephrine first | {w15-allergy} *
# Type II | {w15-allergy} *
MECH: Antibodies vs own cells | {w15-allergy} *
EX: Drug-induced hemolytic anemia | thrombocytopenia {w15-allergy} *
DO: Stop the drug | {w15-allergy}
# Type III | {w15-allergy} *
TIME: 1–2 weeks | {w15-allergy} *
MECH: Immune complexes | {w15-allergy} *
EX: Serum sickness | {w15-allergy} *
DO: Never re-challenge if severe | {w15-allergy} *
# Type IV | {w15-allergy} *
TIME: Days | {w15-allergy} *
MECH: T cells | {w15-allergy} *
EX: SJS/TEN, contact dermatitis | {w15-allergy} *
DO: Never re-challenge SJS | {w15-allergy} *
## Autoimmunity | tolerance failed
# Antibody-mediated | {w15-autoimm}
TIME: Chronic | {w15-autoimm}
MECH: Autoantibody | {w15-autoimm}
EX: Myasthenia (AChR) · Graves' (TSH-R) · SLE (dsDNA) | {w15-autoimm}
DO: Mixed = RA | {w15-autoimm} *
# T-cell-mediated | {w15-autoimm}
TIME: Chronic | {w15-autoimm}
MECH: T cells destroy an organ | {w15-autoimm}
EX: Type 1 diabetes · MS | {w15-autoimm}
DO: Replace or suppress | {w15-autoapproach}
@Tolerance: keeps it or breaks it?
! Exams mix these lists. Ask: does this mechanism SILENCE self-reactive cells (keeps tolerance) or ACTIVATE them (breaks it)?
! Molecular mimicry is the classic trap: it BREAKS tolerance
rows: MECH=Mechanism | EX=Example
## Keeps tolerance |
# Central deletion | {w15-autoimm} *
MECH: Thymus deletes self-reactive T cells | AIRE shows body-wide proteins {w15-autoimm} *
EX: Fails → autoimmune syndromes | {w15-autoimm}
# Anergy & Tregs | {w15-autoimm} *
MECH: No signal 2 (CD28–B7) → switched off; Tregs suppress | CTLA-4 blocks signal 2 {w15-autoimm} *
EX: Abatacept = CTLA-4-Ig (RA) | {w15-autoimm} *
## Breaks tolerance |
# Defective deletion | {w15-autoimm} *
MECH: Fas / Fas-ligand defect | {w15-autoimm} *
EX: Self-reactive cells survive | {w15-autoimm}
# Hidden antigen exposed | {w15-autoimm} *
MECH: Sequestered antigen released | {w15-autoimm} *
EX: Eye trauma → uveitis | {w15-autoimm} *
# Modified self | {w15-autoimm} *
MECH: Citrullination | smoking, gum disease {w15-autoimm} *
EX: RA (ACPA, shared epitope) | {w15-autoimm} *
# Infection | {w15-autoimm} *
MECH: Molecular mimicry · superantigens | {w15-autoimm} *
EX: Rheumatic fever; HSV ↔ AChR | {w15-autoimm}
`},
{id:"allergy",title:"Allergy from symptom to plan",
 blurb:"Recognise it, treat the emergency, confirm it properly, then prevent the next one.",
 f:`
@Acute reaction in front of you
! Check pulse, BP, skin, breathing. A faint SLOWS the heart; anaphylaxis SPEEDS it and drops BP
! If anaphylaxis is plausible → IM epinephrine. Withholding it is the bigger risk
rows: TELL=How you know | DO=Do now | NEXT=Then
# Vasovagal faint | {w15-aefi} *
TELL: Slow pulse, pale, sweaty | recovers quickly lying flat; no hives or wheeze {w15-aefi} *
DO: Lie flat, legs up | {w15-aefi}
NEXT: Reassure | {w15-aefi}
# Anaphylaxis | {w15-allergy} *
TELL: ≥2 systems or low BP, within minutes–1 h | hives, wheeze, fast pulse {w15-allergy} *
DO: Remove trigger → IM epinephrine | 1 mg/mL, 0.01 mg/kg, max 0.5 mg, outer thigh; repeat every 5–15 min {w15-allergy} *
NEXT: Lie flat, O₂, fluids → ED | antihistamines are add-ons only; auto-injector + referral {w15-allergy} *
# Large local sting | {w15-allergy} *
TELL: Swelling >10 cm, continuous with the sting | over 1–2 days {w15-allergy} *
DO: Antihistamine, cold compress | {w15-allergy} *
NEXT: No testing, no VIT | low future risk {w15-allergy} *
# Systemic sting | {w15-allergy} *
TELL: Hives elsewhere ± wheeze, low BP | {w15-allergy} *
DO: Epinephrine | {w15-allergy} *
NEXT: Venom immunotherapy (VIT) | cuts future risk to <5% {w15-allergy} *
@Confirm it, then plan by trigger
! History first: specific trigger, minutes, reproducible. Tests show IgE (sensitisation), not reaction (allergy)
! When the history and tests disagree → oral challenge (gold standard)
rows: TELL=Story | TEST=Test | TREAT=Treat | AVOID=Trap
# Allergic rhinitis | {w15-allergy} *
TELL: Itchy nose/eyes | year-round indoors = dust mite; spring/summer = pollen {w15-allergy} *
TEST: Skin prick ≥3 mm | {w15-testing}
TREAT: Avoid → 2nd-gen antihistamine → nasal steroid → immunotherapy | {w15-allergy} *
AVOID: Benadryl (sedating); decongestant sprays (rebound) | {w15-lenses}
# Food | {w15-allergy} *
TELL: Hives within minutes of a specific food | {w15-allergy} *
TEST: SPT / specific IgE; challenge if unclear | Ara h 2 for peanut {w15-testing} *
TREAT: Avoid + auto-injector | milk/egg often outgrown {w15-allergy} *
AVOID: Delaying foods in babies | introduce peanut/egg at 4–6 mo; no honey <1 yr {w15-allergy} *
# Oral allergy syndrome | {w15-lenses}
TELL: Itchy mouth with RAW fruit only | pollen allergy {w15-lenses}
TEST: Not needed | {w15-lenses}
TREAT: Cook or peel it | {w15-lenses}
AVOID: Prescribing epinephrine | very low anaphylaxis risk {w15-lenses}
# Positive test, no symptoms | {w15-testing} *
TELL: Eats it regularly without problems | {w15-testing} *
TEST: Sensitisation only | {w15-testing} *
TREAT: Keep eating it | {w15-testing} *
AVOID: Testing without a story | false positives {w15-testing} *
`},
{id:"rash",title:"Describe and decode a rash",
 blurb:"Describe the lesion, use location, then spot the dangerous ones.",
 f:`
@Describe it, then decode it
! Build the sentence: LESION (look + touch + measure) → colour and surface → ARRANGEMENT → DISTRIBUTION
! Always check palms, soles, mouth and eyes. Mucosa involved after a new drug = SJS/TEN
rows: TELL=Feel & see | NAME=Name it | EX=Example
# Flat | {w14-rash}
TELL: Can't feel it | {w14-rash}
NAME: Macule <1 cm · patch >1 cm | {w14-rash}
EX: Freckle; viral exanthem | {w14-rash}
# Raised solid | {w14-rash}
TELL: Can feel it | {w14-rash}
NAME: Papule <1 cm · plaque >1 cm · nodule (deep) | {w14-rash}
EX: Psoriasis plaques (elbows, knees, scalp) | {w14-rash}
# Fluid | {w14-rash}
TELL: Clear or pus inside | {w14-rash}
NAME: Vesicle · bulla · pustule | {w14-rash}
EX: Grouped vesicles in one dermatome = shingles | {w14-rash}
# Wheal | {w15-allergy} *
TELL: Itchy, swollen, each gone <24 h | {w14-rash} *
NAME: Urticaria (hives) | {w14-rash}
EX: Type I allergy | {w15-allergy} *
# Palms & soles | {w14-rash} *
TELL: Rash on palms/soles | {w14-rash} *
NAME: Narrow differential | {w14-rash}
EX: Secondary syphilis, hand-foot-mouth, erythema multiforme | {w14-rash} *
`},
{id:"vaccines",title:"Vaccines: protection, reactions and conversations",
 blurb:"Why vaccines work, who needs extra ones, what reactions to expect, and how to talk to a hesitant parent.",
 f:`
@Vaccines from start to finish
! Vaccination breaks the last link of the chain (susceptible host); enough immune people = herd immunity
! After a vaccine, "after" ≠ "caused by": report serious or unexpected events without needing proof
rows: TELL=Situation | DO=Do | TRAP=Trap
# Who needs extra | {w14-immcomp} *
TELL: No spleen; immunocompromised | {w14-immcomp}
DO: Asplenia → pneumococcus, meningococcus, Hib | {w14-immcomp} *
TRAP: Live vaccines in SCID / severe immunodeficiency | {w14-immdef}
# Expected reactions | {w15-aefi}
TELL: Sore arm, low fever 1–2 days; MMR fever/rash ~7–10 days | {w15-aefi}
DO: Reassure | {w15-aefi}
TRAP: Calling it an allergy | {w15-aefi}
# Collapse after the shot | {w15-aefi} *
TELL: Faint = slow pulse, recovers flat · anaphylaxis = fast pulse, low BP, hives | {w15-aefi} *
DO: Epinephrine if anaphylaxis possible | 0.01 mg/kg, max 0.5 mg IM thigh {w15-aefi} *
TRAP: Antihistamine instead of epinephrine | {w15-aefi}
# Reporting | {w15-aefi} *
TELL: Serious or unexpected event | {w15-aefi} *
DO: Report to public health; record lot number | {w15-aefi} *
TRAP: Waiting for proof of causation | not required {w15-aefi} *
# Hesitant parent | {w15-hesitancy} *
TELL: Worried, not refusing | most hesitant parents can be reached {w15-hesitancy}
DO: Listen → ask what they know → answer honestly → teach-back | {w15-hesitancy} *
TRAP: Hiding side effects | destroys trust {w15-hesitancy} *
`}
];
