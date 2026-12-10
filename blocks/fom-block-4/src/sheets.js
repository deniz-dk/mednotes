/* ============ WEEK STUDY SHEETS (mind maps) ============
   One condensed sheet per week, organised by idea rather than by lecture.
   branch: t = title, q = the question it answers, img/cap = lecture figure,
   n = [label, text] nodes, x = cross-links to other branches.
   <span class="k"> = tested on past exams.                                   */
B4.sheets={
13:{center:"Infection basics",sub:"What is the bug, where does it live, how does it spread, how do we find it, how do we kill it?",
branches:[
{t:"What is it?",q:"Classify the bug and you know how to test for it and treat it",img:"img/w13-class-class-15.jpg",cap:"GPC in clusters = Staph",n:[
["Gram + (purple)","Thick wall, no outer membrane. <span class='k'>Clusters = Staph</span>: coagulase + = <i>S. aureus</i>, − = CoNS. <span class='k'>Chains = Strep</span> (catalase −)."],
["Strep to know","GAS: throat, skin, nec fasc, never penicillin-resistant · <span class='k'>GBS: newborns</span> · <span class='k'>S. pneumoniae: #1 CAP</span>, meningitis · viridans: endocarditis after dental work · Enterococcus: UTI, abdomen"],
["Gram + rods","<i>C. diff</i> colitis after antibiotics · <i>tetani</i> spastic · <i>botulinum</i> flaccid (no honey &lt;1 y) · <i>perfringens</i> gangrene · <i>Listeria</i>: newborns, pregnancy, elderly"],
["Gram − (pink)","LPS outer membrane. Diplococci = <i>Neisseria</i>. Rods: <span class='k'><i>E. coli</i> #1 UTI</span>, <i>Klebsiella</i>, <i>Pseudomonas</i> (burns, CF, ICU, neutropenia). Gut anaerobe: <i>Bacteroides</i>."],
["Not on Gram stain","<i>Mycoplasma</i> (no wall → <span class='k'>β-lactams useless</span>), <i>Chlamydia</i>, <i>Treponema</i>, mycobacteria (<span class='k'>acid-fast</span>, slow)"],
["Viruses · fungi · parasites","Enveloped viruses die with alcohol; naked ones (noro, rota) need soap. Fungi: ergosterol + β-glucan; yeast (<i>Candida</i>, <i>Crypto</i>) vs mould (<i>Aspergillus</i>). Parasites can't be cultured → smear, stool O&amp;P."]],
x:"Gram stain result → empiric drug: see Killing it"},
{t:"Where it lives",q:"Is this growth a problem?",n:[
["4 words","<span class='k'>Commensal</span> = normal home · <span class='k'>coloniser</span> = unusual site, no harm → don't treat · <span class='k'>infection</span> = disease → treat · <span class='k'>dysbiosis</span> = community shift (<i>C. diff</i>, BV)"],
["Flora → disease","Skin → cellulitis, abscess · gut perforation → peritonitis (GN + anaerobes) · mouth → <span class='k'>viridans endocarditis</span> · vagina: <i>Lactobacillus</i> keeps pH low"],
["Sterile sites","<span class='k'>Blood, CSF, lower airway, bladder</span>: growth usually = infection"]],
x:"Antibiotics wipe out gut flora → C. diff (Killing it)"},
{t:"How it spreads",q:"Which link do you break, and which PPE?",n:[
["Chain","Agent → reservoir → exit → <b>mode</b> → entry → <b>host</b>. <span class='k'>Hand hygiene breaks the mode</span>; vaccination protects the host."],
["Contact","Gloves + gown: MRSA, <i>C. diff</i>, norovirus, RSV. <span class='k'><i>C. diff</i> and noro → soap and water</span>, not alcohol."],
["Droplet","≥5 µm, falls within 2 m → mask + eyes: influenza, pertussis, mumps, meningococcus. AGMP → N95."],
["Airborne","&lt;5 µm, hangs in the air → <span class='k'>N95 + negative-pressure room: TB, measles, varicella</span>"],
["PPE order","On: HH → gown → mask → eyes → gloves. <span class='k'>Off: gloves first</span> → gown → HH → eyes → mask → HH."],
["Controls","Engineering (most effective) > administrative > PPE (last line)"]],
x:"Spores and naked viruses survive alcohol (What is it?)"},
{t:"Outbreaks",q:"More cases than expected?",n:[
["Levels","Sporadic · <span class='k'>endemic = usual level, even if high</span> (TB on a reserve) · epidemic/outbreak = above expected · pandemic = across continents"],
["Separate people","<span class='k'>Isolation = the sick · quarantine = exposed but well</span>"],
["Epi curve","<span class='k'>One sharp peak = point source</span> (buffet) · plateau = continuous source · rising waves = person to person"],
["Response","Verify → case definition → line list → epi curve → hypothesis → control → communicate. Reportable diseases give public health legal power to act. Ward GI outbreak = ≥3 cases in 4 days."]]},
{t:"Finding it",q:"Right specimen, right test, right reading",img:"img/w13-interp-interp-27.jpg",cap:"CSF by cause of meningitis",n:[
["Good specimen","Right site · <span class='k'>before antibiotics</span> · enough volume · <span class='k'>tissue, not a surface swab</span> · 2 identifiers"],
["Pick the test","Culture = bug + <span class='k'>susceptibilities (only test that gives them)</span> · PCR = fast, targeted, can't tell alive from dead · serology: <span class='k'>IgM = acute, IgG = immune</span>; paired sera 4× rise"],
["Blood cultures","≥2 sets, volume matters most. <span class='k'>CoNS in 1 of several sets = contaminant</span>; <i>S. aureus</i> or GN rods = always real"],
["Urine","<span class='k'>Asymptomatic bacteriuria: don't treat</span> (except pregnancy, before urology). Never from the bag."],
["CSF","<span class='k'>Bacterial: neutrophils, low glucose, high protein</span>. Viral: lymphocytes, normal glucose. Newborn: GBS, <i>E. coli</i>, <i>Listeria</i>; older: pneumococcus, meningococcus."],
["Diarrhea","Mild watery → fluids. After antibiotics → <i>C. diff</i> (GDH + toxin). Bloody → culture."]],
x:"Culture back → narrow the drug (Killing it)"},
{t:"Killing it",q:"Is it bacterial → likely bug → narrowest drug → narrow again",img:"img/w13-class-class-60.jpg",cap:"Acid-fast bacilli",n:[
["Timing","<span class='k'>Shock, meningitis, febrile neutropenia → now</span>. Stable deep infection (osteo) → culture first. Viral → none."],
["Know the gaps","<span class='k'>Penicillin misses <i>S. aureus</i></span> · <span class='k'>ceftriaxone misses <i>Pseudomonas</i>, Enterococcus, anaerobes</span> · pip-tazo/meropenem cover <i>Pseudomonas</i> · <span class='k'>MRSA → vancomycin</span>"],
["Empiric picks","Cellulitis: cephalexin/cefazolin (MRSA risk: TMP-SMX, doxy, vanc) · cystitis: nitrofurantoin · abdomen: <span class='k'>ceftriaxone + metronidazole</span> · CAP admitted: ceftriaxone + azithro · <span class='k'><i>C. diff</i>: oral vancomycin</span>"],
["Targets","Wall: β-lactams, vanc · 30S: aminoglycosides, doxy · 50S: macrolides, clinda · DNA: FQ, metronidazole · folate: TMP-SMX"],
["Toxicity","Aminoglycosides: kidney + ear · vanc: kidney · FQ: tendon, QT · <span class='k'>clinda: <i>C. diff</i></span> · TMP-SMX: ↑K, SJS"],
["Resistance","<span class='k'>MRSA: mecA/PBP2a</span> · ESBL destroys ceftriaxone → carbapenem · VRE: D-Ala-D-Lac · <i>Pseudomonas</i>: porins, pumps"],
["Not bacteria","Azoles block ergosterol (<span class='k'>↑ warfarin</span>) · ampho: kidneys · echinocandins: wall, can't reach eye/brain · <span class='k'>acyclovir: viral DNA polymerase</span> (val- = better oral) · <span class='k'>oseltamivir: neuraminidase</span>"]]}
]},
14:{center:"The host responds",sub:"Inflammation and fever are the response; sepsis and immune defects are when it goes wrong; the skin shows it.",
branches:[
{t:"Inflammation",q:"Acute or chronic, and what pattern?",img:"img/w14-chronic-chronic-10.jpg",cap:"Caseating granuloma (TB)",n:[
["Cardinal signs","Vessels <b>dilate</b> → red, hot · <b>leak</b> → swollen · mediators on nerves → pain · → loss of function"],
["Acute","Days, <span class='k'>neutrophils</span>. Purulent (pus, abscess) · <span class='k'>fibrinous (post-MI pericarditis)</span> · serous (blister) · ulcer"],
["Abscess","<span class='k'>No blood supply in the centre → antibiotics can't reach → drain it</span>"],
["Chronic","Weeks–months: macrophages, lymphocytes, plasma cells; <span class='k'>eosinophils = allergy/parasites</span> (nasal polyps)"],
["Granuloma","<span class='k'>Epithelioid macrophages ± giant cells, ringed by T cells</span>; walls off what can't be cleared. <span class='k'>Caseating = TB</span>; rule out TB before anti-TNF."]],
x:"Cytokines spill over → fever"},
{t:"Fever",q:"Has the thermostat moved?",img:"img/w14-fever-fever-5.jpg",cap:"Fever vs hyperthermia",n:[
["Thermostat","Hypothalamus, set point ~37 °C. Cold → constrict + shiver; hot → dilate + sweat."],
["Fever","<span class='k'>IL-1, IL-6, TNF → COX-2 → PGE₂ → set point ↑</span>. Antipyretics work; give for comfort."],
["Hyperthermia","<span class='k'>Set point normal</span>, heat gain beats loss (heat stroke, drugs) → <span class='k'>antipyretics don't work, cool them</span>"],
["Approach","PPE → stable? qSOFA → history (travel → malaria, MRSA risks) → exam → <span class='k'>2 sets of blood cultures</span> → LP/imaging if needed"],
["Fever + rash, act now","<span class='k'>Meningococcemia · nec fasc · toxic shock · endocarditis</span>"]]},
{t:"Who is febrile?",q:"The host changes the bugs and the urgency",img:"img/w14-peds-peds-25.jpg",cap:"Kawasaki disease",n:[
["Young infant","Can look well and be bacteremic → <span class='k'>full septic work-up</span> (blood, urine, CSF) → cover <span class='k'>LEG: <i>Listeria</i>, <i>E. coli</i>, GBS</span>"],
["Child","Find the focus. &lt;3 y, no source → urine: <span class='k'>febrile UTI = pyelonephritis</span>. <span class='k'>Antipyretics don't prevent febrile seizures.</span>"],
["≥5 days","<span class='k'>Kawasaki: CRASH</span> (conjunctivitis, rash, adenopathy, strawberry tongue, hands/feet). <span class='k'>Not hepatosplenomegaly.</span> Risk: coronary aneurysm."],
["Older adult","Blunted fever; shows as <span class='k'>delirium, falls, decline</span>. Asymptomatic bacteriuria is common: keep looking."],
["Neutropenic","<span class='k'>Emergency: cultures + IV antipseudomonal β-lactam within 1 h</span> (pip-tazo, cefepime, meropenem); + vanc if line, skin, pneumonia or unstable; antifungal if fever lasts 4–7 days"]]},
{t:"Sepsis",q:"Organ dysfunction from a dysregulated host response",img:"img/w14-sepsis-sepsis-31.jpg",cap:"Mortality rises with each hour of delay",n:[
["Definition","<span class='k'>Life-threatening organ dysfunction from a dysregulated host response to infection</span>"],
["qSOFA","<span class='k'>RR &gt;22 · SBP &lt;100 · altered mentation; ≥2 = positive</span> (slide cut-offs; Sepsis-3 uses ≥22, ≤100)"],
["Septic shock","<span class='k'>Hypotension despite fluids → vasopressors</span>. Vessels dilate and leak."],
["Chain of survival","<span class='k'>Recognise → antibiotics (~8% mortality/hour of delay) → source control → life support</span>"],
["Classic case","Painful, fast-spreading red leg + tachycardia = nec fasc → surgery + vanc + pip-tazo + clinda"]]},
{t:"Immune defects",q:"Bug pattern + age of onset → broken arm",n:[
["Suspect it","≥2 warning signs (<span class='k'>adult ≥2 ear infections/yr, child ≥4</span>, IV antibiotics, odd bugs). <span class='k'>Most are secondary</span> (drugs, HIV, cancer)."],
["Antibody","<span class='k'>After 6 months</span> (maternal IgG gone): sinus/ear/chest, encapsulated bugs. <span class='k'>IgA deficiency = most common</span>; CVID → IgG replacement."],
["T cell","<span class='k'>&lt;6 months</span>: thrush, PJP, failure to thrive, live-vaccine infection. SCID: low TRECs on newborn screen."],
["Phagocyte · complement","CGD: <span class='k'>catalase-positive bugs</span>, abscesses. <span class='k'>Terminal complement → recurrent <i>Neisseria</i></span>."],
["Spleen","No spleen → encapsulated bacteria → vaccinate: pneumococcus, meningococcus, Hib"],
["HIV","CD4 &lt;200 PJP · &lt;100 toxo, Crypto · &lt;50 MAC, CMV · TB at any CD4. Crypto anywhere → HIV test + CSF CrAg."]]},
{t:"Describe the rash",q:"Lesion → descriptors → arrangement → distribution",img:"img/w14-rash-rash-19.jpg",cap:"Grouped vesicles = HSV",n:[
["Can you feel it?","No → macule/patch. Yes → papule/plaque/nodule. Fluid → vesicle/bulla/pustule. <span class='k'>Wheal = each lasts &lt;24 h</span>."],
["Secondary","Scale, crust (honey = impetigo), erosion (no scar) vs ulcer (into dermis), excoriation, lichenification"],
["Pattern = diagnosis","Annular → tinea · grouped → HSV · <span class='k'>dermatomal, stops at midline → zoster</span> · target → EM · extensors + silvery scale → psoriasis · flexures → eczema"],
["Always check","<span class='k'>Mouth, eyes, palms, soles</span>: syphilis, EM, hand-foot-mouth; mucosa + new drug → <span class='k'>SJS/TEN</span>"],
["Signs","Koebner (psoriasis) · Nikolsky (TEN, pemphigus) · palpable purpura = vasculitis"]]}
]},
15:{center:"When immunity misfires",sub:"Too much (allergy), against self (autoimmunity), and the reactions and worries around vaccines.",
branches:[
{t:"Hypersensitivity",q:"Which part of the immune system does the damage?",img:"img/w15-allergy-allergy-63.jpg",cap:"Penicillin reactions by type",n:[
["I · IgE","<span class='k'>Minutes</span>: mast cells degranulate → anaphylaxis, hives, rhinitis, food allergy"],
["II · cytotoxic","IgG/IgM against cells → <span class='k'>drug-induced hemolytic anemia</span>, thrombocytopenia"],
["III · immune complex","Complexes lodge in vessels → <span class='k'>serum sickness</span>, drug fever, vasculitis"],
["IV · T cell","<span class='k'>Days</span> → <span class='k'>SJS/TEN</span>, contact dermatitis, morbilliform rash"]],
x:"Mnemonic ACID: Anaphylactic, Cytotoxic, Immune complex, Delayed"},
{t:"Anaphylaxis",q:"Recognise in minutes, treat in seconds",img:"img/w15-allergy-allergy-54.jpg",cap:"EpiPen: fist grip, orange tip down",n:[
["Recognise","Minutes (almost always &lt;1 h); <span class='k'>≥2 systems</span> (skin, breathing, BP, GI), or low BP alone after a known allergen"],
["Treat","Remove trigger → <span class='k'>IM epinephrine 1 mg/mL, 0.01 mg/kg, max 0.5 mg adult, anterolateral thigh</span> → repeat q5–15 min → then O₂, fluids, salbutamol, antihistamine"],
["Auto-injector","EpiPen Jr 0.15 mg (up to ~25–30 kg) · EpiPen 0.3 mg. Hold 5 s, then ED."],
["Faint or anaphylaxis?","<span class='k'>Faint: slow HR, pale, recovers lying down. Anaphylaxis: fast HR, low BP, hives/wheeze.</span> Unsure → epinephrine."]]},
{t:"Allergy by trigger",q:"Each trigger has its own decision",img:"img/w15-allergy-allergy-37.jpg",cap:"Skin sensitises, gut tolerises",n:[
["Food","Specific food, reproducible, within minutes. Avoid + auto-injector. <span class='k'>Introduce peanut/egg at 4–6 months</span> (skin sensitises, gut tolerises). Milk/egg outgrown; peanut rarely."],
["Drug","<span class='k'>&gt;90% with a penicillin label aren't allergic</span>. Immediate → avoid/skin test · mild late rash → re-challenge · <span class='k'>SJS, blisters, cytopenia → never re-challenge</span>."],
["Sting","<span class='k'>Large local (&gt;10 cm, contiguous) → no testing or VIT</span> · skin-only systemic → EpiPen · <span class='k'>beyond the skin → epinephrine + VIT</span> (risk → &lt;5%)"],
["Rhinitis","Itch = allergic. <span class='k'>Year-round indoors → dust mite</span>; Apr–May trees, May–Jun grass, Aug–Sep ragweed. Intranasal steroid + 2nd-gen antihistamine; no Benadryl or decongestant sprays."],
["Who does what","Pharmacist: advice, OTC · family doctor: working diagnosis, EpiPen, referral · allergist: tests, challenges, immunotherapy"]]},
{t:"Allergy testing",q:"Does the test change what the history says?",img:"img/w15-testing-testing-27.jpg",cap:"Positive SPT: wheal ≥3 mm",n:[
["History first","<span class='k'>The history is the best test.</span> Tests only detect IgE: <span class='k'>sensitised ≠ allergic</span>."],
["Skin prick","<span class='k'>Positive = wheal ≥3 mm above the negative control</span>; needs histamine + saline controls; stop antihistamines"],
["Serum IgE","When SPT isn't possible. Ara h 2 best predicts true peanut allergy."],
["Pre-test matters","Convincing history + negative test → still ~75–80% likely allergic: don't reassure"],
["Gold standard","<span class='k'>Oral challenge</span>"]]},
{t:"Autoimmunity",q:"Tolerance is enforced, then it breaks",n:[
["Tolerance","<span class='k'>Central</span>: delete strong self-reactors (thymus, marrow). <span class='k'>Peripheral</span>: anergy (signal 1 without signal 2), deletion, Tregs."],
["Two signals","TCR + MHC (1) and CD28–B7 (2). CTLA-4 blocks 2. <span class='k'>Abatacept = CTLA-4-Ig</span> (RA)."],
["How it breaks","Defective deletion (Fas) · superantigen (Kawasaki) · <span class='k'>molecular mimicry</span> · hidden antigen released (uveitis) · <span class='k'>modified self: citrullination → RA</span>. Mimicry is a breakdown, not a tolerance mechanism."],
["Who","~1 in 30, mostly women; <span class='k'>HLA class II = strongest gene link</span>; B27 → ankylosing spondylitis"],
["RA","<span class='k'>Shared epitope + smoking or gum disease → citrullinated proteins → ACPA</span> → joint damage"],
["Approach","Suspect it in any specialty → autoantibodies, biopsy → replace what's lost (insulin, thyroxine) or suppress (DMARDs, rituximab)"]]},
{t:"Vaccines",q:"After the needle, and before it",n:[
["AEFI","Any event after a vaccine; <span class='k'>timing ≠ causation; report serious or unexpected events without proof</span>"],
["By timing","<span class='k'>Minutes: anaphylaxis</span> · 1–2 d: sore arm, fever · ~7–10 d: MMR fever/rash, MMRV febrile seizure · days after mRNA dose 2: myocarditis · ≤1 wk rotavirus: intussusception"],
["Hesitancy","<span class='k'>Hesitant ≠ refusing</span> (~19% hesitant, ~3% refuse)"],
["Counsel","Prepare → <span class='k'>listen to every concern first</span> → ask what they know → answer honestly, <span class='k'>never hide side effects</span> → teach-back"]],
x:"Anaphylaxis after a vaccine: same treatment as any anaphylaxis"}
]}
};
