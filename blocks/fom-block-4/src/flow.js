/* ============ CONCEPT FLOWCHARTS ============
   Organised by clinical concept, not by lecture. Drawn top → bottom.
   @Chart title | the question it answers || how you answer that question
   Node text | small explanation || HOW TO DECIDE at this step {lecture-id} *
     [edge label = the answer / finding] child ...      (indent 2 spaces per level)
   {lecture-id} links a step to its lecture; trailing " *" = tested on past exams.   */
B4.maps=[
{id:"fever",title:"A patient has a fever",
 blurb:"The front door of the whole block. Is it really fever, how sick are they, who is the patient, and where is the source?",
 f:`
@Step 1: Fever or hyperthermia? | Has the body's thermostat been turned up, or is the body just overheating? || The "thermostat" is the hypothalamic set point. In fever, infection or inflammation turns it up, so the body actively heats itself. In hyperthermia it hasn't moved; the body can't get rid of heat fast enough. You can't tell from the number. Use the story. {w14-fever}
High temperature || Look for (1) a trigger: infection or inflammation points to fever; heat exposure, heavy exertion or a new drug points to hyperthermia. (2) What the patient feels: rising fever makes them feel cold and shiver even when hot; hyperthermia makes them feel hot. (3) Response: fever comes down with acetaminophen; hyperthermia doesn't, and is often >40 °C. {w14-fever} *
  [Trigger is infection or inflammation; chills while temp rises] Fever: set point raised | Cytokines (IL-1, IL-6, TNF) → PGE₂ in the hypothalamus turn the thermostat up {w14-thermo} *
    [Management] Antipyretics work (they lower PGE₂). Give for comfort, and look for the cause {w14-fever} *
  [Heat exposure, exertion or drug; feels hot; no response to acetaminophen] Hyperthermia: set point normal | Heat production or gain outpaces heat loss {w14-fever} *
    [Management] Antipyretics DON'T work → cool the patient physically {w14-fever} *
@Step 2: How sick are they? | Decide how fast you must act || Look at the vital signs and the person, not the temperature. A very high fever in a well child is less worrying than a low-grade one in a confused, hypotensive adult. {w14-sepsis}
Febrile patient || First protect yourself (PPE for the likely bug), then check the full set of vitals and how the patient looks. {w13-ipac}
  [Vitals done] Screen with qSOFA || Give 1 point each for: breathing rate >22, systolic BP <100, and new confusion (not their usual self). Count the points. {w14-sepsis} *
    [Score ≥2, OR family says "this isn't like them"] Treat as sepsis || Sepsis = infection plus organ dysfunction. Look for its signs: confusion, low urine output, low oxygen, raised lactate. {w14-sepsis} *
      [Act within the hour] Cultures → antibiotics → source control → organ support {w14-sepsis} *
      [BP still low after fluids] Septic shock → vasopressors | "Doesn't respond to fluids" = still hypotensive after a fluid bolus {w14-sepsis} *
    [Score <2 and looks well] Work up the source calmly (Step 4) {w14-fever}
@Step 3: Who is the patient? | The host changes how hard you look || Ask: age, immune status (chemo, HIV, steroids, transplant, no spleen), devices (lines, catheters) and travel. Each changes the likely bugs and how urgent it is. {w14-peds}
Who has the fever? || Check the chart and ask directly. Chemo in the last few weeks → check neutrophils. Splenectomy or sickle cell → no working spleen. Travel in the past year → malaria. {w14-fever}
  [Young infant] Full septic work-up | Infants can't localise infection and look well until late. Blood + urine + CSF → antibiotics for LEG {w14-peds} *
  [Child] Find the source || Look for a focus: ears, throat, chest, skin, joints, urine. No focus and under 3 → check urine. Count the days of fever. {w14-peds} *
    [Under 3, no source] Check urine: a febrile UTI = pyelonephritis {w14-peds} *
    [Fever ≥5 days] Think Kawasaki → look for CRASH signs {w14-peds} *
    [Comfortable] Antipyretics only if uncomfortable; they don't prevent febrile seizures {w14-peds} *
  [Older adult] Infection can hide | Lower baseline temp and blunted fever. New confusion, falls or decline may be the only clue {w14-older} *
  [Chemo, ANC <0.5] Febrile neutropenia: emergency → cultures + antipseudomonal β-lactam within 1 h {w14-immcomp} *
  [No spleen] Encapsulated bacteria can kill within hours → treat fast {w14-immcomp}
  [HIV] Check CD4 → opportunists by count {w14-immdef} *
  [Recent travel] Malaria first: thick + thin smear {w14-fever}
@Step 4: Where is the source? | Find the focus, then send the right specimen || Go system by system with history and exam. The symptom points to the organ; the organ tells you which specimen to send. {w13-lab}
Search by system || Ask about each system: head/neck, chest, urine, gut, skin and joints, heart. Examine the skin all over, including line sites. {w14-fever}
  [Headache, stiff neck, jolt sign, confusion] Meningitis → LP + blood cultures | Jolt sign = headache worse when turning the head quickly {w14-fever} *
  [Cough, crackles, consolidation on CXR] Pneumonia → CXR, sputum {w13-interp}
  [Dysuria, frequency, flank pain] UTI / pyelonephritis → urine culture {w13-interp}
  [Red, hot, tender skin; fluctuant lump] Cellulitis → clinical; abscess → drain | Fluctuant = squishy, so pus is inside {w14-acute}
  [New murmur] Endocarditis → ≥2 sets of blood cultures {w13-interp}
  [Diarrhea] Recent antibiotics → C. diff test; mild and watery → fluids only {w13-interp} *
  [In every case] 2 sets of blood cultures before antibiotics {w14-fever} *
@Fever + rash: emergency or not? | Four you must not miss || Danger features: the patient looks unwell, rash that doesn't blanch, pain out of proportion, mucosal involvement, low BP. Any of these → assume an emergency. {w14-fever}
Fever with rash || Press on the rash: does it fade (blanch)? Look in the mouth and eyes. Compare pain with what you see. Check BP and heart. {w14-rash}
  [Non-blanching petechiae / purpura, unwell] Meningococcemia {w14-fever} *
  [Severe pain beyond what the skin shows, spreading fast] Necrotising fasciitis → surgery {w14-sepsis} *
  [Sunburn-like red rash + low BP] Toxic shock syndrome {w14-fever} *
  [New murmur, splinter hemorrhages] Endocarditis {w14-fever} *
  [Mouth/eye/genital sores after a new drug] SJS/TEN {w14-rash} *
  [Child, fever ≥5 days, red eyes, strawberry tongue] Kawasaki {w14-peds} *
`},
{id:"bug",title:"Identify the organism",
 blurb:"From the patient's story and the lab result to the likely bug. Combines microbe classification, the micro lab and interpreting results.",
 f:`
@Which kinds of microbe should I consider? | Widen or narrow the list || Start with common bacteria and viruses for everyone. Then ask about immune status, travel and the X-ray pattern to decide whether to add fungi, mycobacteria or parasites. {w13-class}
Patient with an infection || Take an exposure history: immune suppression, travel and migration, animals, sexual history, hospital stays. {w13-class}
  [Everyone] Common bacteria (Gram + and −) and viruses {w13-class}
  [Chemo, HIV, transplant, steroids] Add fungi, mycobacteria and opportunists {w14-immcomp}
  [Travel or migration] Add parasites (malaria) and TB {w13-class}
  [Lobar consolidation on CXR] Typical bacteria → S. pneumoniae {w13-class} *
@Which test do I send? | The question you're asking picks the test || Ask yourself what you need: the identity and what kills it (culture), a fast yes/no (PCR), or whether they've ever met it (serology). {w13-lab}
What do you need to know? || Culture is slow but gives susceptibilities. PCR is fast but only finds its target. Serology measures the patient's antibodies, not the bug. {w13-lab}
  [The bug + which antibiotic works] Culture | The only test that gives susceptibilities {w13-lab} *
  [A fast answer, or already on antibiotics] PCR (no susceptibilities) {w13-lab}
  [Suspected TB] Acid-fast (AFB) stain + mycobacterial culture | Routine Gram stain can't see TB {w13-class} *
  [Malaria] Thick + thin smear, rapid antigen | Parasites can't be cultured {w13-lab} *
  [Has the person met this bug?] Serology → read IgM and IgG || IgM appears first and fades within weeks. IgG appears later and lasts years. {w13-lab} *
    [IgM +] Acute or recent infection {w13-lab} *
    [IgG +, IgM −] Past infection or vaccine = immune {w13-interp} *
    [Only IgG available] Paired sera 2–4 weeks apart: a fourfold rise = recent {w13-lab} *
@The lab calls with a Gram stain | Shape + colour → likely bug → next move || Ask three things: what colour (purple = Gram +, pink = Gram −), what shape (round = cocci, rod = bacilli), and what arrangement (clusters vs chains vs pairs). {w13-class}
Gram stain result || Purple = thick peptidoglycan wall kept the dye. Pink = thin wall + outer membrane lost it. {w13-class}
  [Purple cocci in clusters] Staphylococcus | Catalase + (bubbles with peroxide) {w13-class} *
    [Which staph?] Do a coagulase test || Coagulase clots plasma. Only S. aureus makes it. {w13-class} *
      [Coagulase +] S. aureus: always real in blood {w13-class} *
      [Coagulase −] CoNS || Count how many blood culture sets grew it. One of several = contaminant; repeated, or a line/valve present = real. {w13-interp} *
  [Purple cocci in chains or pairs] Strep or Enterococcus | Catalase − {w13-class} *
    [Which one?] Match to the clinical setting || Strep species are told apart by hemolysis on blood agar, but clinically the patient's setting usually tells you. {w13-class}
      [Throat, skin, flesh-eating] GAS: always penicillin-sensitive {w13-class} *
      [Newborn or pregnancy] GBS {w13-class} *
      [Lobar pneumonia, meningitis, otitis] S. pneumoniae {w13-class} *
      [Endocarditis after dental work] Viridans strep {w13-microbiome} *
      [UTI, abdomen, hospital] Enterococcus: cephalosporins miss it {w13-class}
  [Purple rods] Clostridium or Listeria || Clostridium is anaerobic and forms spores; disease comes from its toxins. Listeria infects newborns, pregnant, elderly and immunocompromised people. {w13-class}
    [Diarrhea after antibiotics] C. difficile {w13-ipac} *
    [Rigid muscles / floppy after honey or canned food] C. tetani (spastic) / C. botulinum (flaccid) {w13-class} *
  [Pink cocci in pairs] Neisseria {w13-class}
  [Pink rods] Gram-negative bacilli || The lab checks lactose fermentation: E. coli and Klebsiella ferment it; Pseudomonas doesn't (and is blue-green and resistant). {w13-class} *
  [Nothing seen, but you suspect infection] Bugs Gram can't see: Mycoplasma (no wall), Chlamydia, TB (needs AFB), fungi (hyphae = mould) {w13-class} *
@Meningitis: put it all together | Which bug, by age and CSF? || First decide bacterial vs viral from the CSF; then age and immune status give you the likely bacteria. {w13-interp}
Suspected meningitis → LP || Look at the CSF cell type, glucose and protein. Bacteria eat glucose and bring neutrophils. {w13-interp} *
  [Neutrophils, low glucose, high protein] Bacterial → by age {w13-interp} *
    [Newborn] GBS, E. coli, Listeria {w13-interp} *
    [Child / adult] S. pneumoniae, N. meningitidis {w13-interp} *
    [>50 or immunocompromised] + Listeria; HIV → Cryptococcus (CSF CrAg) {w14-immdef} *
  [Lymphocytes, normal glucose] Viral (enterovirus, HSV) {w13-interp}
  [Lymphocytes, low glucose, high protein] TB or fungal {w13-interp}
`},
{id:"real",title:"Is it really an infection?",
 blurb:"A positive result isn't always a disease. Separating colonisers, contaminants and true infection decides whether you treat.",
 f:`
@You found a microbe: is it disease? | Commensal, coloniser, contaminant or infection? || Always ask two questions: does the patient have symptoms or tissue damage that fit, and does this organism normally live at this site? {w13-microbiome}
Organism in a sample || Match the result to the patient. Symptoms or signs at that site? Is this organism normal flora there? Could it have come from skin during collection? {w13-microbiome}
  [Normal home, no harm] Commensal → leave it {w13-microbiome}
  [Unusual site, no symptoms, no damage] Coloniser → don't treat {w13-microbiome} *
  [Skin bug, came in during collection] Contaminant → don't treat {w13-interp} *
  [Symptoms or tissue damage at that site] Infection → treat {w13-microbiome} *
  [Whole community shifted] Dysbiosis | e.g. C. diff after antibiotics {w13-microbiome}
@Blood culture is positive | Contaminant or true bacteremia? || The organism and the number of positive sets decide. Some bugs are never contaminants. Skin flora counts only if it grows repeatedly or the patient has a line or prosthesis. {w13-interp}
Organism in blood || Ask the lab which organism, and how many of the sets grew it. {w13-interp}
  [S. aureus, Gram-neg rods, S. pneumoniae, Candida] Always real → treat {w13-interp} *
  [Skin flora (CoNS, diphtheroids)] Count the sets || 1 of several sets in a well patient = contaminant. The same bug in ≥2 sets, or a line/valve/prosthesis present = real. {w13-interp}
    [1 of several, patient well] Contaminant {w13-interp} *
    [Repeated, or device present] Real infection {w13-interp}
@Urine culture is positive | Treat or leave? || Symptoms decide, not the culture. Then check the exception groups. {w13-interp}
Bacteria in urine || Ask about dysuria, frequency, urgency, suprapubic or flank pain, fever. Confusion alone does NOT count as a urinary symptom. {w13-interp}
  [Urinary symptoms] UTI → treat {w13-interp} *
  [No urinary symptoms] Asymptomatic bacteriuria || Check if the patient is pregnant or about to have a urologic procedure. {w13-microbiome} *
    [Pregnant / before urology] Treat {w13-interp} *
    [Everyone else, incl. elderly and catheterised] Don't treat; look for another cause of confusion {w14-older} *
@Was the specimen any good? | A bad specimen gives a misleading answer || Check where it came from, how it was collected and labelled, and whether antibiotics were already given. {w13-lab}
Specimen || Look at the requisition and the lab comment. {w13-lab}
  [Surface swab of a wound or ulcer] Grows colonisers → send tissue or aspirate {w13-lab} *
  [Sputum full of squamous cells] It's saliva → rejected {w13-interp}
  [Fewer than 2 identifiers / leaking] Rejected {w13-lab} *
  [Taken after antibiotics] May be falsely negative {w13-lab} *
`},
{id:"treat",title:"Choose the treatment",
 blurb:"From the likely bug to the right drug, at the right time, and what to do when it's resistant. Combines antibiotics, antifungals, antivirals and the clinical lectures.",
 f:`
@Start antibiotics now, or wait? | Timing depends on how sick and how deep || Ask: is this likely bacterial at all? Is the patient unstable or at risk of dying within hours? Is it a deep, long-course infection where you need the culture first? {w13-abx}
Suspected bacterial infection || A viral pattern looks like this: runny nose, cough, sore throat with cough, many sick contacts. Instability: low BP, confusion, high qSOFA, stiff neck, neutropenia. {w13-abx}
  [Viral pattern] No antibiotics {w13-abx}
  [Septic shock, meningitis, febrile neutropenia] Treat immediately, cultures at the same time {w13-abx} *
  [Stable but deep (bone, valve)] Culture / biopsy first: you'll treat for weeks {w13-abx} *
  [Fluctuant collection] Drain it; antibiotics can't reach an abscess centre {w14-acute} *
@Pick the empiric antibiotic | Infection → likely bugs → narrowest drug that covers them || Name the site first, recall which bugs live there, check for MRSA risk (prior MRSA, injection drug use, recent hospital), then pick the narrowest drug that covers those bugs. {w13-abx}
Where is the infection? || The site predicts the organisms. Skin = Staph/Strep; urine = E. coli; abdomen = gut rods + anaerobes; lungs = S. pneumoniae + atypicals. {w13-abx}
  [Cellulitis, no MRSA risk] Cephalexin PO / cefazolin IV {w13-abx} *
  [Skin, MRSA risk (e.g. PWID)] TMP-SMX / doxycycline PO; vancomycin IV {w13-abx} *
  [Cystitis] Nitrofurantoin, TMP-SMX, amoxicillin if susceptible | Metronidazole doesn't cover E. coli {w13-abx} *
  [Intra-abdominal] Ceftriaxone + metronidazole | Must cover anaerobes {w13-abx} *
  [Admitted CAP] Ceftriaxone + azithromycin | Azithro covers atypicals {w13-abx} *
  [C. difficile] Oral vancomycin | Stays in the gut; IV doesn't reach the colon {w13-abx} *
  [Febrile neutropenia] Pip-tazo / cefepime / meropenem | Must cover Pseudomonas {w14-immcomp} *
  [Newborn sepsis] Cover LEG (Listeria, E. coli, GBS) {w14-peds} *
@It's resistant: why, and what now? | Mechanism → what still works || Read the susceptibility report. The pattern (e.g. resistant to cloxacillin and cefazolin) names the resistant organism; the organism tells you the mechanism. {w13-abx}
Resistant organism || Which drugs are reported R (resistant)? {w13-abx}
  [S. aureus R to cloxacillin] MRSA: mecA → PBP2a → vancomycin {w13-abx} *
  [E. coli / Klebsiella R to ceftriaxone] ESBL β-lactamase → carbapenem {w13-abx} *
  [Enterococcus R to vancomycin] VRE: D-Ala-D-Lac {w13-abx} *
  [Pseudomonas R to many] Porin loss + efflux pumps {w13-abx} *
@It isn't a bacterium | Fungi and viruses || Name the organism, then pick the drug that hits a target only it has. Then remember the one side-effect or interaction fact. {w13-afav}
Organism || The diagnosis usually comes from PCR (viruses) or culture, antigen or histology (fungi). {w13-afav}
  [HSV / VZV] Acyclovir (IV: hydrate for the kidneys); valacyclovir = oral prodrug {w13-afav} *
  [CMV] Ganciclovir IV / valganciclovir PO {w13-afav} *
  [Influenza] Oseltamivir (blocks neuraminidase) or baloxavir {w13-afav} *
  [Mild Candida] Fluconazole: watch warfarin (CYP450) {w13-afav} *
  [Candidemia] Echinocandin: can't reach eye, brain, urine {w13-afav} *
  [Cryptococcus / severe] Amphotericin B: kidneys {w13-afav} *
@Before prescribing: check the allergy label | Most penicillin labels are wrong || Ask what actually happened, how soon after the dose, how severe, and how long ago. {w15-allergy}
"Penicillin allergy" on the chart || Immediate = within an hour (hives, wheeze, low BP). Delayed = days (rash). Severe delayed = blistering, mucosal sores, low blood counts, fever + joint pain. {w15-allergy}
  [Immediate type I] Avoid; skin test or desensitise if needed {w15-allergy}
  [Mild delayed rash] Usually can re-challenge {w15-allergy}
  [Severe delayed (SJS, cytopenia, serum sickness)] Never re-challenge {w15-allergy} *
  [Vague, GI upset only, long ago] Direct oral challenge {w15-allergy}
`},
{id:"spread",title:"Stop the spread",
 blurb:"Transmission, infection control and outbreak management are one story: how bugs move, how you block them, and what to do when they've already spread.",
 f:`
@Which precautions do I use? | Route of spread → PPE || Work out how the disease leaves one person and reaches another: by touch (contact), big drops that fall within 2 m (droplet), or tiny particles that hang in the air (airborne). The route picks the PPE. {w13-transmission}
Patient's suspected infection || Every patient gets routine practices first. Then look up or reason out the route for the suspected disease. {w13-ipac} *
  [Diarrhea, wounds, MRSA, C. diff] Contact: gloves + gown {w13-ipac} *
    [C. diff or norovirus] Soap and water: alcohol doesn't kill spores or naked viruses {w13-ipac} *
  [Mumps, pertussis, flu, meningococcus] Droplet (≥5 µm, falls within 2 m): mask + eye protection {w13-ipac} *
  [TB, measles, chickenpox] Airborne (<5 µm, stays in the air): N95 + negative-pressure room {w13-transmission} *
  [Intubation, CPR, nebuliser] AGMP → N95 even for droplet diseases {w13-transmission}
@Where do I break the chain? | Name the link → name the action || For any intervention, ask what it stops: the bug existing, the bug leaving, the bug travelling, the bug entering, or the person being susceptible. {w13-transmission}
Chain of infection || Six links in order: agent → reservoir → exit → transmission → entry → host. {w13-transmission}
  [Hand hygiene, PPE, isolation] Breaks mode of transmission {w13-transmission} *
  [Vaccination] Breaks susceptible host; herd immunity protects others {w13-transmission} *
  [Aseptic technique, removing lines early] Breaks portal of entry {w13-transmission}
@Is this an outbreak? | More cases than expected? || Compare the current number of cases with the usual baseline for that place and time. {w13-outbreak}
Cases noticed || Look at surveillance data or the ward's normal rate. {w13-outbreak}
  [At the usual level] Endemic | e.g. persistently high TB on a reserve {w13-outbreak} *
  [Above expected] Outbreak → define cases, line list, epi curve || Read the curve's shape: one sharp peak means one shared exposure; repeated waves one incubation period apart mean person-to-person spread. {w13-outbreak} *
    [One sharp peak] Point common source {w13-outbreak} *
    [Rising waves] Propagated {w13-outbreak} *
  [Separating people] Sick → isolation; exposed but well → quarantine {w13-outbreak} *
`},
{id:"inflammation",title:"Inflammation: acute → chronic → granuloma",
 blurb:"How the body responds to injury, what you see at each stage, and how it links to fever and sepsis.",
 f:`
@What stage is the inflammation? | Acute vs chronic, and what kind || Use the time course and, on histology, the cell type. Neutrophils and days = acute. Macrophages and lymphocytes over weeks = chronic. {w14-acute}
Injury or infection || Clinically: how long has it been going on? Under the microscope: which white cells dominate? {w14-acute}
  [Minutes–days, neutrophils] Acute | Vessels widen (red, hot) and leak (swollen); mediators cause pain {w14-acute} *
    [What leaked out?] Name the type || Look at the fluid or surface: pus, fibrin coating, thin fluid, or a hole. {w14-acute} *
      [Pus] Purulent → if walled off = abscess → drain {w14-acute} *
      [Fibrin on a lining] Fibrinous (pericarditis after MI) {w14-acute} *
      [Thin watery fluid] Serous (blister, effusion) {w14-acute}
      [Hole through surface] Ulcer {w14-acute}
    [Spills into the bloodstream] Cytokines → fever; runaway response → sepsis {w14-sepsis}
  [Weeks–months, macrophages + lymphocytes + plasma cells] Chronic {w14-chronic} *
    [Organised ball of macrophages] Granuloma || Look for epithelioid macrophages, giant cells and a rim of lymphocytes. Then check the centre: dead and cheesy (caseating) or not. {w14-chronic} *
      [Caseating] TB → rule out before immunosuppressing {w14-chronic} *
      [Non-caseating] Sarcoid, Crohn's, foreign body {w14-chronic}
    [Lots of eosinophils] Allergy (nasal polyps) or parasites {w14-chronic} *
`},
{id:"recurrent",title:"Recurrent or unusual infections: what's broken?",
 blurb:"Each part of the immune system guards against particular bugs. Name the bug pattern and you can name the defect.",
 f:`
@Too many infections? | Normal bad luck or an immune problem? || Use the warning signs: frequency, severity, unusual organisms, poor response to antibiotics, family history. Two or more → investigate. {w14-immdef}
Recurrent infections || Count infections per year, note how severe, which bugs, whether IV antibiotics were needed, family history. Adults: ≥2 ear infections/yr counts; children: ≥4. {w14-immdef} *
  [≥2 warning signs] Investigate | Check secondary causes first: drugs, HIV, cancer, diabetes {w14-immdef} *
@Bug pattern → broken part | Predict the defect from the infections || Look at age of onset and the type of organism. Each arm of immunity protects against its own set of bugs. {w14-immdef}
What kind of infections, starting when? || Maternal IgG protects babies for ~6 months, so antibody defects show after that. T-cell defects show from birth. {w14-immdef}
  [<6 months: thrush, PJP, failure to thrive] T cells → SCID | Low TRECs on newborn screen → stem cell transplant {w14-immdef} *
  [>6 months: sinus, ear, chest; encapsulated bacteria] Antibodies || Measure IgG, IgA, IgM and vaccine responses. {w14-immdef} *
    [Only IgA missing] Selective IgA deficiency: usually no symptoms {w14-immdef} *
    [Low IgG + poor vaccine response] CVID → IgG replacement {w14-immdef}
  [Abscesses, catalase + bugs] Phagocytes → CGD (NADPH oxidase) {w14-immdef}
  [Repeated Neisseria] Terminal complement C5–C9 {w14-immdef}
  [Chemo, neutropenia] Gram-neg rods incl. Pseudomonas, S. aureus, fungi {w14-immcomp} *
  [No spleen] Encapsulated bacteria → vaccinate {w14-immcomp} *
@HIV: which infection at which CD4? | Opportunists by count || The lower the CD4, the weirder the bugs. Look up the latest CD4 and match it to the thresholds. {w14-immdef}
CD4 count || CD4 = helper T cells; HIV destroys them over years. {w14-immdef}
  [Any] TB {w14-immdef} *
  [<200] PJP → TMP-SMX prophylaxis {w14-immdef} *
  [<100] Toxoplasma, Cryptococcus → if found, HIV test + CSF CrAg {w14-immdef} *
  [<50] MAC, CMV {w14-immdef} *
`},
{id:"immune",title:"When the immune system misfires",
 blurb:"Too little (immunodeficiency), too much against harmless things (allergy), or aimed at self (autoimmunity). One map to keep them apart.",
 f:`
@Which kind of immune problem? | Too weak, overreacting, or attacking self? || Too weak shows as infections. Overreacting shows as reactions to a harmless trigger (food, drug, pollen). Attacking self shows as damage to the body's own tissues, often with autoantibodies. {w15-allergy}
Immune system problem || Look for the pattern: recurrent infections, a reaction tied to a trigger, or chronic organ damage with autoantibodies. {w15-allergy}
  [Recurrent / unusual infections] Immunodeficiency {w14-immdef}
  [Reaction to a harmless trigger] Hypersensitivity → which type? || Two clues: timing (minutes = type I; 1–2 weeks = type III; days = type IV) and what's damaged (blood cells = type II). {w15-allergy} *
    [Minutes, IgE] Type I: anaphylaxis, hives, rhinitis {w15-allergy} *
    [Antibodies vs own cells] Type II: hemolytic anemia {w15-allergy} *
    [Immune complexes, 1–2 wk] Type III: serum sickness {w15-allergy} *
    [T cells, days] Type IV: SJS/TEN, contact dermatitis {w15-allergy} *
  [Attacking self] Autoimmunity → what's doing the damage? || Is there an antibody that explains it (e.g. against AChR, TSH receptor, dsDNA)? Or T-cell destruction of an organ (β cells, myelin)? {w15-autoimm} *
    [Antibody] Myasthenia (AChR), Graves' (TSH-R), SLE (dsDNA) {w15-autoimm}
    [T cell] Type 1 diabetes, MS {w15-autoimm}
    [Both] RA {w15-autoimm} *
@Tolerance: keeps it or breaks it? | Exams mix these two lists || Ask: does this mechanism stop self-reactive cells (keeps tolerance) or switch them on (breaks it)? {w15-autoimm}
Mechanism named || Molecular mimicry is the classic trap: it's how tolerance breaks, not how it's kept. {w15-autoimm} *
  [Keeps tolerance] Thymic deletion (AIRE), anergy (no signal 2), Tregs {w15-autoimm} *
  [Breaks tolerance] Which way? || Match the trigger: a gene defect, an injury, a chemical change, or an infection. {w15-autoimm} *
    [Fas gene defect] Defective deletion {w15-autoimm} *
    [Eye injury] Sequestered antigen released {w15-autoimm} *
    [Smoking / gum disease → citrullination] Modified self → RA {w15-autoimm} *
    [Microbe looks like self] Molecular mimicry {w15-autoimm} *
  [Drug that restores the brake] Abatacept = CTLA-4-Ig blocks signal 2 {w15-autoimm} *
`},
{id:"allergy",title:"Allergy from symptom to plan",
 blurb:"Recognise it, treat the emergency, confirm it properly, then prevent the next one.",
 f:`
@Someone collapses or reacts in front of you | Faint, anaphylaxis or something else? || Check the pulse and BP, look at the skin and listen to the chest. A faint slows the heart; anaphylaxis speeds it up and drops the BP. {w15-aefi}
Sudden reaction || Pulse rate, BP, skin (pale vs hives/flushing), breathing (wheeze, hoarse voice), and whether lying flat fixes it. {w15-aefi} *
  [Slow pulse, pale, recovers lying flat] Vasovagal faint {w15-aefi} *
  [≥2 systems or low BP within minutes–1 h] Anaphylaxis {w15-allergy} *
    [1st] Remove trigger → IM epinephrine 0.01 mg/kg (max 0.5 mg), outer thigh {w15-allergy} *
    [Then] Lie flat, O₂, fluids; repeat epi every 5–15 min | Antihistamines are add-ons only {w15-allergy} *
  [Unsure] Give epinephrine; withholding it is the bigger risk {w15-aefi}
@Is it really an allergy? | History, then test, then challenge || The history is the main test: a specific trigger, symptoms within minutes, reproducible each time. Tests only show IgE, and IgE isn't the same as a reaction. {w15-testing}
Suspected IgE allergy || Ask: what was eaten or given, how soon symptoms started, which systems were involved, and what treatment was needed. {w15-testing} *
  [Story not convincing] Don't test (false positives) {w15-testing} *
  [Convincing story] Skin prick (≥3 mm) or specific IgE {w15-testing} *
    [Positive but eats it without problems] Sensitised only → keep eating it {w15-testing} *
    [Test and story disagree] Oral challenge = gold standard {w15-testing} *
  [Itchy mouth only, raw fruit, pollen season] Oral allergy syndrome → no epinephrine {w15-lenses}
@Long-term plan by trigger | Avoid, treat, desensitise || The trigger type and how severe the worst reaction was decide the plan. {w15-allergy}
Trigger || Season and setting point to the allergen: year-round indoors = dust mite; spring/summer = pollens. {w15-allergy}
  [Dust mite (year-round)] Avoid → 2nd-gen antihistamine → nasal steroid → immunotherapy {w15-allergy} *
  [Food] Avoid + epinephrine auto-injector; milk/egg often outgrown {w15-allergy} *
    [Preventing it in babies] Introduce peanut/egg at 4–6 mo; no honey <1 yr {w15-allergy} *
  [Insect sting] How far did the reaction spread? || Was it only at the sting site (local), or did it involve skin elsewhere, breathing or BP (systemic)? {w15-allergy} *
    [>10 cm but continuous with the sting] Large local → no testing, no VIT {w15-allergy} *
    [Wheeze, throat, low BP] Systemic → epinephrine + VIT {w15-allergy} *
`},
{id:"rash",title:"Describe and decode a rash",
 blurb:"Describe the lesion, use location, then spot the dangerous ones. Pulls in rashes from fever, allergy and drug reactions.",
 f:`
@What is the lesion? | Name it correctly || Look, then touch. Can you feel it (raised)? Is there fluid inside? Measure it (<1 cm vs >1 cm). {w14-rash}
Look and touch || Run a finger over it with your eyes closed: flat or raised? Shine a light: fluid-filled? {w14-rash}
  [Flat] Macule (<1 cm) / patch (>1 cm) {w14-rash}
  [Raised, solid] Papule / plaque / deeper nodule {w14-rash}
  [Fluid] Vesicle / bulla / pustule (pus) {w14-rash}
  [Itchy welt, each gone within 24 h] Wheal = urticaria → think type I allergy {w15-allergy} *
@Where is it? | Location narrows the diagnosis || Map it on the body: which surfaces, symmetric or one-sided, following a nerve band? Always check palms, soles, mouth and eyes. {w14-rash}
Distribution || Look at the whole skin, including scalp and nails. {w14-rash}
  [Elbows, knees, scalp] Psoriasis {w14-rash}
  [Inner elbows, behind knees] Eczema {w14-rash}
  [One band, stops at midline] Shingles {w14-rash}
  [Palms and soles] Secondary syphilis, hand-foot-mouth, erythema multiforme {w14-rash} *
@Is it dangerous? | Rashes that can't wait || Danger signs: unwell patient, doesn't blanch, mucosa involved, pain out of proportion, low BP. {w14-fever}
Red flags || Press it with a glass or finger, check the mouth and eyes, take the vitals. {w14-fever}
  [Mouth/eye sores after new drug] SJS/TEN (type IV) {w15-allergy} *
  [Fever + non-blanching spots] Meningococcemia {w14-fever} *
  [Sunburn-like + low BP] Toxic shock {w14-fever} *
  [Child, fever ≥5 days] Kawasaki {w14-peds} *
`},
{id:"vaccines",title:"Vaccines: protection, reactions and conversations",
 blurb:"Why vaccines work, who needs extra ones, what reactions to expect, and how to talk to a hesitant parent.",
 f:`
@Who needs which vaccines? | Protection for the person and the population || Ask whether the patient has a reason for extra vaccines (no spleen) or a reason to avoid live ones (severe immunodeficiency). {w13-transmission}
Vaccination || Check the spleen, immune status and immunisation history. {w13-transmission}
  [Population] Herd immunity protects those who can't be vaccinated {w13-transmission} *
  [No spleen] Pneumococcus, meningococcus, Hib {w14-immcomp} *
  [SCID / severely immunocompromised] No live vaccines {w14-immdef}
@Something happened after the vaccine | Expected, report, or emergency? || Look at what happened and when. Some reactions have a typical timing; a collapse needs immediate assessment. {w15-aefi}
Event after vaccination || Note the time since the dose and the symptoms; check vitals. {w15-aefi}
  [Sore arm, low fever for 1–2 days] Expected → reassure {w15-aefi}
  [Fever/rash 7–10 days after MMR] Expected timing {w15-aefi}
  [Collapse] Faint vs anaphylaxis → epinephrine if unsure {w15-aefi} *
  [Serious or unexpected] Report it; proof of causation NOT needed {w15-aefi} *
@The hesitant parent | How do I counsel? || Your goal is trust, not winning an argument. Listen first, then give honest information at their level. {w15-hesitancy}
Parent unsure || Find out their specific worry before you answer. {w15-hesitancy}
  [1] Listen to every concern {w15-hesitancy} *
  [2] Ask what they already know {w15-hesitancy}
  [3] Answer honestly, including side effects {w15-hesitancy} *
  [4] Teach-back to check understanding {w15-hesitancy}
`}
];
