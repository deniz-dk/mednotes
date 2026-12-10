/* ============ DECISION FLOWCHARTS ============
   Six charts that organise the whole block by how you'd think about a patient.
   q   = the question at the top        sum = the rules that apply to every branch
   br  = branches: n name, tell = how you know you're on this branch,
         l = lectures it draws on, r = rows [kind, html]
         kinds: tell · bug · test · do · watch · trap
   <span class="k"> = tested on past exams.                                     */
B4.charts=[
{id:"fever",title:"A patient has a fever",q:"Is it really fever, how sick are they, and who is the host?",
sum:["<b>First:</b> fever (set point ↑, antipyretics work) or hyperthermia (set point normal, cool them)?",
"<b>Then, in order:</b> PPE → stable? → who is the host → where is the source → <span class='k'>2 sets of blood cultures</span> before antibiotics.",
"<b>qSOFA</b> (1 point each): <span class='k'>RR &gt;22 · SBP &lt;100 · new confusion</span>. ≥2 → treat as sepsis now: Recognise → Antibiotics → Source control → Life support."],
br:[
{n:"Hyperthermia",tell:"Heat, exertion or a drug; feels hot; no response to acetaminophen",l:["w14-fever","w14-thermo"],r:[
["do","Cool the patient: remove from heat, external cooling, fluids"],
["trap","<span class='k'>Antipyretics: the set point is normal, so there's nothing to lower</span>"]]},
{n:"Adult",tell:"≥38 °C with a likely trigger",l:["w14-fever","w14-sepsis"],r:[
["tell","Ask: focus, travel (malaria), MRSA risks (prior MRSA, PWID, dialysis)"],
["test","CBC, CRP, lactate, blood cultures ×2, urine; CXR, LP or imaging by focus"],
["watch","<span class='k'>Hypotension despite fluids = septic shock → vasopressors</span>"],
["do","Septic → fluids + empiric antibiotics after cultures; every hour of delay in shock costs ~8% survival"]]},
{n:"Young infant",tell:"Can't localise; may look well yet be bacteremic",l:["w14-peds"],r:[
["tell","Birth history: maternal GBS, membranes ruptured &gt;18 h, chorioamnionitis"],
["test","<span class='k'>Full septic work-up: blood + urine + CSF</span>"],
["do","<span class='k'>Antibiotics for LEG: <i>Listeria</i>, <i>E. coli</i>, GBS</span>"],
["trap","Bag urine is contaminated → catheter or suprapubic aspirate"]]},
{n:"Child",tell:"Look for the focus and count the days",l:["w14-peds"],r:[
["tell","Ears, throat, chest, skin, joints, urine"],
["watch","<span class='k'>≥5 days → Kawasaki (CRASH)</span>. Under 3 with no source → urine: <span class='k'>febrile UTI = pyelonephritis</span>"],
["do","Antipyretics only if uncomfortable"],
["trap","<span class='k'>They don't prevent febrile seizures</span>; don't alternate drugs"]]},
{n:"Older adult",tell:"Lower baseline, blunted fever",l:["w14-older"],r:[
["watch","<span class='k'>Infection may show only as delirium, falls or decline</span>"],
["trap","<span class='k'>Blaming a positive urine</span>: asymptomatic bacteriuria is common → keep looking"]]},
{n:"Immunocompromised",tell:"Chemo (ANC &lt;0.5), no spleen or sickle cell, HIV",l:["w14-immcomp","w14-immdef"],r:[
["bug","Neutropenia → GN rods incl. <i>Pseudomonas</i>, later fungi · no spleen → encapsulated · T cell/HIV → PJP, <i>Crypto</i>, CMV"],
["do","<span class='k'>Febrile neutropenia: cultures + IV antipseudomonal β-lactam within 1 h</span> (pip-tazo, cefepime, meropenem); + vanc for line, skin, pneumonia or instability"],
["watch","Still febrile after 4–7 days → add an antifungal"]]}],
foot:"Fever + rash: see <a href=\"#chart-rash\">Describe the rash</a>. Fever + immune defect patterns: see <a href=\"#chart-immune\">Immune system</a>."},

{id:"rash",title:"Describe the rash, then find the emergency",q:"What do you see, and is it dangerous?",
sum:["<b>Describe before you diagnose:</b> lesion → size, colour, surface → arrangement → distribution.",
"<b>Always</b> press it (does it blanch?), and check the <span class='k'>mouth, eyes, palms and soles</span>.",
"<b>Danger signs:</b> looks unwell · doesn't blanch · pain out of proportion · mucosa involved · low BP."],
br:[
{n:"Flat or raised, blanching",tell:"Macule/patch (flat) · papule/plaque (raised) · nodule (deep)",l:["w14-rash"],r:[
["tell","Extensors + silvery scale → psoriasis · flexures → eczema · annular → tinea · sun-exposed face → lupus"],
["watch","Palms and soles → secondary syphilis, erythema multiforme, hand-foot-mouth, RMSF"]]},
{n:"Fluid-filled",tell:"Vesicle (&lt;1 cm) · bulla (&gt;1 cm) · pustule (pus)",l:["w14-rash","w13-afav"],r:[
["tell","Grouped on a red base → HSV · <span class='k'>one dermatome, stops at the midline → zoster</span>"],
["do","HSV/VZV → acyclovir or valacyclovir"],
["watch","<span class='k'>Blistering + mouth/eye sores after a new drug → SJS/TEN</span>: stop the drug, never re-challenge"]]},
{n:"Doesn't blanch",tell:"Petechiae or purpura",l:["w14-fever","w13-class"],r:[
["watch","<span class='k'>Fever + unwell ± neck stiffness → meningococcemia</span>"],
["do","Cultures + ceftriaxone now; droplet precautions"],
["tell","Palpable purpura = vasculitis"]]},
{n:"Red, hot, spreading",tell:"Cellulitis (<i>S. aureus</i>, GAS) unless…",l:["w14-sepsis","w13-abx"],r:[
["watch","<span class='k'>Pain out of proportion + tachycardia → necrotising fasciitis</span> (usually GAS)"],
["do","Emergency surgery + vanc + pip-tazo + clindamycin"],
["tell","Cellulitis is a clinical diagnosis: swabs aren't needed"]]},
{n:"Sunburn-like or peeling",tell:"Diffuse red rash with fever",l:["w14-fever","w14-peds"],r:[
["watch","+ low BP → <span class='k'>toxic shock</span> (<i>S. aureus</i>/GAS toxins): resuscitate, remove the source"],
["watch","Child, fever ≥5 days + CRASH → <span class='k'>Kawasaki</span> → treat to prevent coronary aneurysm"]]},
{n:"Wheals (hives)",tell:"Itchy, each lasts &lt;24 h",l:["w15-allergy"],r:[
["watch","Minutes after a trigger + airway or BP involved → anaphylaxis"],
["do","<span class='k'>IM epinephrine first</span>; antihistamines only after"]]}],
foot:"Fever + new murmur ± splinter haemorrhages (PWID, dental work) → endocarditis: 2–3 sets of blood cultures before antibiotics."},

{id:"bugdrug",title:"Which bug, which test, which drug?",q:"From the lab result to the narrowest drug that works",
sum:["<b>Gram stain in hours</b> → likely bug → empiric drug. <b>Culture in days</b> → susceptibilities → narrow.",
"<b>Is it real?</b> <span class='k'>CoNS in 1 of several blood sets = contaminant</span> · <i>S. aureus</i> in blood = always real · <span class='k'>asymptomatic bacteriuria = don't treat</span> (except pregnancy, before urology).",
"<b>Pick the test:</b> culture (bug + susceptibilities) · PCR (fast, targeted) · serology (<span class='k'>IgM acute, IgG immune</span>)."],
br:[
{n:"GP cocci in clusters",tell:"Staph: catalase +",l:["w13-class","w13-interp","w13-abx"],r:[
["bug","<span class='k'>Coagulase + = <i>S. aureus</i>; − = CoNS</span>"],
["tell","Abscess, cellulitis, bacteremia, endocarditis (PWID), bone, lines"],
["do","MSSA → cefazolin/cloxacillin (oral cephalexin) · <span class='k'>MRSA → vancomycin IV</span>; TMP-SMX or doxy orally"],
["trap","<span class='k'>Penicillin and amoxicillin miss <i>S. aureus</i></span>. MRSA = mecA → PBP2a."]]},
{n:"GP cocci in chains/pairs",tell:"Strep or Enterococcus: catalase −",l:["w13-class","w13-abx"],r:[
["bug","GAS throat/skin/nec fasc · <span class='k'>GBS newborn</span> · <span class='k'><i>S. pneumoniae</i> CAP</span>, meningitis · viridans endocarditis · Enterococcus UTI, abdomen"],
["do","<span class='k'>GAS → penicillin (never resistant)</span> · pneumococcus → ceftriaxone"],
["trap","<span class='k'>Cephalosporins miss Enterococcus</span> → amoxicillin. VRE (D-Ala-D-Lac) → linezolid, daptomycin"]]},
{n:"GP rods",tell:"<i>Clostridium</i> (anaerobic, spores), <i>Listeria</i>",l:["w13-class","w13-ipac"],r:[
["bug","<span class='k'><i>difficile</i> colitis</span> · <i>tetani</i> spastic · <i>botulinum</i> flaccid · <i>perfringens</i> gangrene · <i>Listeria</i>: newborn, pregnant, elderly"],
["do","<span class='k'><i>C. diff</i> → oral vancomycin, contact precautions, soap and water</span> · <i>Listeria</i> → add ampicillin"],
["trap","Cephalosporins miss <i>Listeria</i>"]]},
{n:"GN cocci",tell:"<i>Neisseria</i> (diplococci)",l:["w13-class","w14-immdef"],r:[
["bug","Meningococcus (fever + petechiae), gonorrhea"],
["do","Ceftriaxone; droplet precautions for meningococcus"],
["watch","Recurrent <i>Neisseria</i> → check terminal complement"]]},
{n:"GN rods",tell:"Enterobacterales, <i>Pseudomonas</i>, <i>Bacteroides</i>",l:["w13-class","w13-abx"],r:[
["bug","<span class='k'><i>E. coli</i> = #1 UTI</span> · <i>Pseudomonas</i>: burns, CF, ICU, neutropenia · <i>Bacteroides</i>: abdomen"],
["do","Cystitis → nitrofurantoin, TMP-SMX · <span class='k'>abdomen → ceftriaxone + metronidazole</span> (or pip-tazo) · <i>Pseudomonas</i> → pip-tazo, ceftazidime, cefepime, meropenem"],
["trap","<span class='k'>Ceftriaxone misses <i>Pseudomonas</i> and anaerobes</span> · ESBL destroys ceftriaxone → carbapenem"]]},
{n:"Not on Gram stain",tell:"No wall, intracellular, acid-fast, fungus or virus",l:["w13-class","w13-afav","w13-lab"],r:[
["test","AFB stain (TB) · PCR/serology (<i>Mycoplasma</i>, <i>Chlamydia</i>) · fungal stain · viral PCR"],
["do","Atypicals → macrolide/doxy (admitted CAP: ceftriaxone + azithro) · TB → RIPE · <i>Candida</i> → fluconazole; candidemia → echinocandin · HSV → acyclovir · flu → oseltamivir"],
["trap","<span class='k'>β-lactams can't kill <i>Mycoplasma</i></span> (no wall)"]]}],
foot:"<b>Meningitis:</b> CSF with <span class='k'>neutrophils, low glucose, high protein = bacterial</span>; lymphocytes + normal glucose = viral. Newborn → GBS, <i>E. coli</i>, <i>Listeria</i> · child/adult → pneumococcus, meningococcus · &gt;50 or immunocompromised → add <i>Listeria</i>."},

{id:"spread",title:"Stop the spread",q:"How does it travel, and what blocks it?",
sum:["<b>Chain:</b> agent → reservoir → exit → <b>mode</b> → entry → <b>host</b>. <span class='k'>Hand hygiene breaks the mode</span> (the single most important measure); vaccination protects the host.",
"<b>Routine practices for everyone</b>, then add precautions by route.",
"<b>PPE on:</b> HH → gown → mask → eyes → gloves. <span class='k'><b>Off:</b> gloves first</span> → gown → HH → eyes → mask → HH."],
br:[
{n:"Contact",tell:"Hands, surfaces, equipment (most common)",l:["w13-transmission","w13-ipac"],r:[
["bug","<span class='k'><i>C. diff</i>, MRSA</span>, norovirus, RSV, diarrhea"],
["do","Gloves + gown"],
["trap","<span class='k'>Alcohol rub for <i>C. diff</i> or norovirus</span> → spores and naked viruses survive → soap and water"]]},
{n:"Droplet",tell:"≥5 µm, falls within 2 m",l:["w13-transmission","w13-ipac"],r:[
["bug","Influenza, pertussis, <span class='k'>mumps</span>, meningococcus"],
["do","Mask + eye protection"],
["trap","AGMP (intubation, CPR) makes aerosols → N95"]]},
{n:"Airborne",tell:"&lt;5 µm, hangs in the air",l:["w13-transmission","w13-ipac"],r:[
["bug","<span class='k'>TB, measles, varicella</span> (measles lingers up to ~2 h)"],
["do","<span class='k'>N95 + negative-pressure room</span>"],
["trap","A surgical mask isn't enough"]]},
{n:"Is it an outbreak?",tell:"More cases than expected for the place and time",l:["w13-outbreak","w13-ipac"],r:[
["tell","<span class='k'>Endemic = the usual level, even if high</span> · epidemic = above expected · pandemic = across continents"],
["do","Verify → case definition → line list → epi curve → control: <span class='k'>isolate the sick, quarantine the exposed</span>; report to public health"],
["tell","<span class='k'>One sharp peak = point source</span> · rising waves = person to person · ward GI outbreak = ≥3 cases in 4 days"]]},
{n:"Reaction after a vaccine",tell:"Use the timing",l:["w15-aefi"],r:[
["tell","<span class='k'>Minutes: anaphylaxis</span> · 1–2 d: sore arm, fever · 7–10 d: MMR fever/rash, MMRV febrile seizure · days after mRNA: myocarditis · ≤1 wk rotavirus: intussusception"],
["do","<span class='k'>Faint (slow HR, pale, better lying down) vs anaphylaxis (fast HR, low BP, hives)</span>; unsure → IM epinephrine"],
["do","<span class='k'>Report serious or unexpected events; proof of causation isn't needed</span>"]]},
{n:"Hesitant parent",tell:"Hesitant isn't refusing (~19% vs ~3%)",l:["w15-hesitancy"],r:[
["do","Prepare → <span class='k'>listen to every concern first</span> → ask what they know → answer honestly → teach-back"],
["trap","<span class='k'>Leaving out a known risk</span> (e.g. myocarditis) destroys trust"]]}],
foot:"Hierarchy of controls: engineering (most effective) > administrative > PPE (last line of defence)."},

{id:"immune",title:"The immune system: too weak, too long, or against self",q:"Which part is broken, and what does it let in?",
sum:["<b>Each arm guards against particular bugs:</b> name the bug pattern and the age it started, and you can name the defect.",
"<b>Suspect a defect</b> with ≥2 warning signs (<span class='k'>adults ≥2 ear infections/yr, children ≥4</span>). <span class='k'>Most are secondary</span>: drugs, HIV, cancer, diabetes.",
"<b>Inflammation:</b> acute = neutrophils over days (pus, abscess → drain it); chronic = macrophages, lymphocytes, plasma cells over weeks."],
br:[
{n:"Antibody (B cell)",tell:"Starts after 6 months, once maternal IgG wears off",l:["w14-immdef"],r:[
["bug","Encapsulated bacteria (pneumococcus, <i>H. influenzae</i>), <i>Giardia</i>; sinus, ear, chest"],
["tell","<span class='k'>Selective IgA deficiency = most common</span>, usually silent · CVID = most common symptomatic"],
["do","CVID → IgG replacement"]]},
{n:"T cell",tell:"Under 6 months (SCID) or HIV",l:["w14-immdef","w14-immcomp"],r:[
["bug","Viruses, fungi, opportunists: thrush, PJP, CMV, live-vaccine infection"],
["test","SCID: <span class='k'>low TRECs on newborn screen</span> · HIV: CD4 &lt;200 PJP, &lt;50 MAC/CMV, TB at any CD4"],
["do","SCID → stem cell transplant · <i>Cryptococcus</i> anywhere → HIV test + CSF antigen"]]},
{n:"Phagocyte",tell:"Abscesses, poor healing, granulomas",l:["w14-immdef","w14-immcomp"],r:[
["bug","CGD: <span class='k'>catalase-positive organisms</span> (<i>S. aureus</i>, <i>Serratia</i>, <i>Aspergillus</i>) · chemo neutropenia: <i>Pseudomonas</i>, fungi"],
["test","CGD → DHR assay (NADPH oxidase)"]]},
{n:"Complement or spleen",tell:"Recurrent Neisseria, or encapsulated bugs",l:["w14-immdef","w14-immcomp"],r:[
["bug","<span class='k'>Terminal complement (C5–C9) → recurrent <i>Neisseria</i></span> · no spleen / sickle cell → encapsulated"],
["do","Asplenia → vaccinate: pneumococcus, meningococcus, Hib"]]},
{n:"Chronic inflammation",tell:"Weeks to months, with repair",l:["w14-chronic"],r:[
["tell","<span class='k'>Eosinophils = allergy or parasites</span> (nasal polyps) · plasma cells: clock-face nucleus"],
["test","<span class='k'>Granuloma: epithelioid macrophages ± giant cells, ringed by T cells</span>. Caseating = TB; non-caseating: sarcoid, Crohn's, foreign body"],
["trap","<span class='k'>Rule out TB before anti-TNF</span>"]]},
{n:"Attacking self",tell:"Tolerance has broken",l:["w15-autoimm","w15-autoapproach"],r:[
["tell","Tolerance: central deletion (thymus, marrow) + peripheral anergy (no signal 2) and Tregs"],
["bug","Breaks via <span class='k'>molecular mimicry</span>, hidden antigen (uveitis), <span class='k'>modified self (citrullination → RA)</span>, superantigen (Kawasaki), Fas defects"],
["do","Replace what's lost (insulin, thyroxine) or suppress (DMARDs, rituximab, <span class='k'>abatacept = CTLA-4-Ig</span>)"],
["trap","<span class='k'>Mimicry is how tolerance breaks, not a tolerance mechanism</span>"]]}],
foot:"Strongest genetic link to autoimmunity = HLA class II. RA: shared epitope + smoking or gum disease → citrullinated proteins → ACPA."},

{id:"allergy",title:"An allergic reaction",q:"How fast, how bad, and what next?",
sum:["<b>Type it (ACID):</b> <span class='k'>I IgE, minutes</span> (anaphylaxis, hives, rhinitis) · <span class='k'>II antibody vs cells</span> (drug hemolytic anemia) · <span class='k'>III immune complex</span> (serum sickness) · <span class='k'>IV T cell, days</span> (SJS/TEN, contact dermatitis).",
"<b>Anaphylaxis</b> (minutes, ≥2 systems, or low BP after a known allergen) → <span class='k'>IM epinephrine 0.01 mg/kg, max 0.5 mg adult, anterolateral thigh</span>, repeat q5–15 min. Everything else comes after.",
"<b>History is the best test.</b> Tests only detect IgE: <span class='k'>sensitised ≠ allergic</span>. Oral challenge = gold standard."],
br:[
{n:"Food",tell:"A specific food, reproducible, within minutes",l:["w15-allergy","w15-testing","w15-lenses"],r:[
["test","Skin prick (<span class='k'>wheal ≥3 mm over control</span>) or serum IgE support the history; challenge if unsure"],
["do","Avoid + auto-injector (Jr 0.15 mg, regular 0.3 mg). <span class='k'>Introduce peanut and egg at 4–6 months</span>"],
["tell","Milk and egg usually outgrown; peanut, nuts, fish rarely · itchy mouth with raw fruit only = oral allergy syndrome (no EpiPen)"]]},
{n:"Drug (penicillin label)",tell:"What happened, how soon, how bad, how long ago?",l:["w15-allergy"],r:[
["do","Immediate (hives, wheeze, low BP) → avoid; skin test or desensitise · mild late rash → re-challenge · GI upset or vague &gt;10 y → direct oral challenge"],
["trap","<span class='k'>Severe delayed (SJS, blisters, cytopenia, serum sickness) → never re-challenge</span>"],
["tell","<span class='k'>&gt;90% of penicillin labels are wrong</span> → broader drugs, more <i>C. diff</i> and MRSA"]]},
{n:"Sting",tell:"Size and spread of the reaction decide",l:["w15-allergy"],r:[
["do","<span class='k'>Large local (&gt;10 cm, contiguous) → no testing or VIT</span> · skin-only systemic → EpiPen, VIT optional · <span class='k'>beyond the skin → epinephrine + VIT</span> (risk → &lt;5%)"],
["watch","Worse with β-blockers, ACE inhibitors, older age, mast cell disorder"]]},
{n:"Rhinitis",tell:"Itch means allergic",l:["w15-allergy","w15-lenses"],r:[
["tell","<span class='k'>Year-round indoors → dust mite</span> or pets · Apr–May trees · May–Jun grass · Aug–Sep ragweed"],
["do","Avoid triggers → daily 2nd-gen antihistamine → intranasal steroid (the foundation) → immunotherapy"],
["trap","Benadryl (sedating) and decongestant sprays (rebound)"]]},
{n:"Test vs history",tell:"Post-test probability depends on pre-test",l:["w15-testing"],r:[
["watch","Convincing history + negative test → still ~75–80% likely allergic: don't reassure, challenge"],
["trap","Positive test in someone who eats it fine → keep eating it"]]}],
foot:"Who does what: pharmacist (advice, OTC) → family doctor (working diagnosis, EpiPen, referral) → allergist (tests, challenges, immunotherapy)."}
];
