/* ============ LEARN IT FIRST ============
   A plain-English walkthrough of each lecture, read before the detailed notes.
   It explains the logic so the details have somewhere to hang.            */
B4.story={
"w13-class":`<p>Every infection question starts with "what kind of microbe is this?", because the answer tells you how to find it and how to kill it. There are four kinds: <b>bacteria</b>, <b>viruses</b>, <b>fungi</b> and <b>parasites</b>.</p>
<p><b>Bacteria</b> are sorted mainly by their cell wall. A thick wall soaks up purple dye on a Gram stain (Gram-positive); a thin wall with an extra outer membrane looks pink (Gram-negative). Add the shape (round cocci or rod-shaped bacilli) and the arrangement (clusters vs chains) and you have narrowed thousands of species to a handful. This matters at the bedside: the lab can phone you a Gram stain within hours, long before the culture grows, and you choose your antibiotic from it.</p>
<p>A few bacteria don't show up on a Gram stain at all. Mycoplasma has no wall, so wall-attacking drugs like penicillin can't work. Mycobacteria (TB) have a waxy wall and need a special acid-fast stain.</p>
<p><b>Viruses</b> are just genetic material in a protein coat and can only multiply inside our cells. Some wear a fatty envelope stolen from our cells; it dries out easily, so alcohol kills them. "Naked" viruses like norovirus are tougher and spread through hospitals.</p>
<p><b>Fungi</b> have ergosterol instead of cholesterol in their membranes. That difference is exactly what antifungal drugs exploit. They grow as single cells (yeasts, like Candida) or threads (moulds, like Aspergillus).</p>
<p><b>Parasites</b> can't be grown in the lab, so you find them by looking (blood smears for malaria, stool for eggs).</p>`,
"w13-microbiome":`<p>Your body is covered in microbes, and most of them are helping you. The question this lecture teaches you to answer is: <b>when is a microbe a problem?</b></p>
<p>A microbe in its normal home that isn't causing harm is a <b>commensal</b>. One living somewhere unusual but still causing no damage is a <b>coloniser</b>; you leave it alone. It's an <b>infection</b> only when the microbe is causing symptoms or tissue damage. That happens when normal flora gets somewhere it shouldn't (gut bacteria spilling into the abdomen, mouth bacteria landing on a heart valve) or when an outside pathogen invades. <b>Dysbiosis</b> is when the whole community shifts, as when antibiotics wipe out gut flora and C. difficile takes over.</p>
<p>The practical payoff: knowing who normally lives where lets you predict the bug when a barrier breaks, and stops you treating harmless growth. The classic example is bacteria in the urine of an elderly woman with no symptoms. That's colonisation, and it isn't treated.</p>`,
"w13-transmission":`<p>For an infection to spread, six things all have to happen in a row: there's a <b>bug</b>, it lives somewhere (a <b>reservoir</b>), it gets out (<b>portal of exit</b>), it travels (<b>mode of transmission</b>), it gets in (<b>portal of entry</b>), and it lands in someone who can catch it (<b>susceptible host</b>). This is the chain of infection. Break any single link and spread stops, which is why infection control works.</p>
<p>The link we break most often is how the bug travels. That's why <b>hand hygiene</b> is the single most important measure. The other big lever is making the host non-susceptible with <b>vaccination</b>.</p>
<p>How a bug travels decides the protection you need. Large respiratory droplets fall within about 2 metres, so a mask and eye protection are enough. Tiny airborne particles hang in the air and drift (TB, measles, chickenpox), so you need an N95 and a sealed negative-pressure room.</p>`,
"w13-ipac":`<p>Hospitals make people sick: about 1 in 31 patients has an infection they caught in hospital. This lecture is about the practical routine that prevents that.</p>
<p>Start with <b>routine practices</b> for every patient: clean your hands and ask yourself what you might touch or be splashed by, then wear the matching PPE. On top of that, if the patient has a known or suspected infection, add <b>precautions</b> matched to how it spreads: contact (gloves and gown), droplet (mask and eyes) or airborne (N95 and special room).</p>
<p>Two traps come up again and again. First, alcohol rub doesn't kill C. difficile spores or norovirus, so wash with <b>soap and water</b> for those. Second, take PPE off in an order that keeps your own hands and face clean: <b>gloves off first</b> (dirtiest) and the mask off last.</p>`,
"w13-outbreak":`<p>Public health asks one question: <b>are there more cases than we'd expect?</b> If the level is always the same, the disease is endemic. Above expected, it's an outbreak or epidemic. Spread across continents, it's a pandemic.</p>
<p>When an outbreak is suspected, the team confirms it and agrees on who counts as a case (the <b>case definition</b>). They list every case in a running table (the <b>line list</b>) and plot the cases by date (the <b>epi curve</b>). The curve's shape tells the story. A single sharp spike means everyone was exposed at once to one source, such as a contaminated buffet. Rising waves spaced one incubation period apart mean person-to-person spread.</p>
<p>Control relies on separating people. <b>Isolation</b> is for people who are sick. <b>Quarantine</b> is for people who were exposed but are still well.</p>`,
"w13-lab":`<p>Ordering a microbiology test is a chain too: the right specimen, collected the right way, sent to the right test. Most lab errors happen <b>before</b> the sample ever reaches the bench, from a wrong label, a poor sample or a sample taken after antibiotics.</p>
<p>A good specimen comes from where the infection actually is (tissue or fluid, not a surface swab that just picks up colonisers). It is collected before antibiotics and labelled with two identifiers.</p>
<p>Then choose the test by the question you need answered:</p>
<ul><li>"What is it, and what kills it?" → <b>culture</b>. It's slow, but it's the only test that gives you the organism to test antibiotics against.</li>
<li>"Is it there, fast?" → <b>PCR</b>.</li>
<li>"Has this person met it?" → <b>serology</b> (antibodies). IgM rises first (recent infection); IgG comes later and stays (past infection or immunity).</li></ul>`,
"w13-interp":`<p>Getting a result back isn't the end. The skill is deciding whether it <b>means infection</b>. Ask two questions every time: was it a good specimen, and does this organism belong at this site?</p>
<p>Three classic decisions:</p>
<ul><li>A skin bacterium in one blood culture bottle out of several is almost always a <b>contaminant</b>. S. aureus in blood is never ignored.</li>
<li>Bacteria in urine without symptoms is <b>asymptomatic bacteriuria</b>. Leave it, except in pregnancy and before urologic procedures.</li>
<li>Most diarrhea needs only fluids. Test for C. diff when it follows antibiotics.</li></ul>
<p>The CSF pattern tells bacterial from viral meningitis. Bacterial meningitis gives lots of neutrophils, low glucose (bacteria eat it) and high protein. The patient's age then tells you which bacteria to cover.</p>`,
"w13-abx":`<p>Antibiotic questions are clinical puzzles. To pick a drug you need to know four things: <b>is this bacterial, which bugs are likely, how sick is the patient, and which drug covers those bugs as narrowly as possible?</b></p>
<p>Timing depends on how sick the patient is. In septic shock or meningitis, treat immediately. In a stable but deep infection like osteomyelitis, get cultures first, because you'll be treating for weeks and need to know the bug. You start with a best guess (<b>empiric</b>), then narrow once cultures come back.</p>
<p>Learn antibiotics by their gaps, because exams ask "which drug does NOT cover…?":</p>
<ul><li>Penicillin doesn't cover S. aureus.</li><li>Ceftriaxone doesn't cover Pseudomonas or Enterococcus.</li><li>Ceftriaxone and vancomycin don't cover gut anaerobes, so intra-abdominal infections need metronidazole added (or a drug that covers anaerobes, like pip-tazo).</li><li>MRSA needs vancomycin.</li></ul>
<p>Bacteria fight back by changing the drug's target (MRSA), destroying the drug (ESBL), or keeping it out and pumping it away (Pseudomonas).</p>`,
"w13-afav":`<p>Fungi and viruses are harder to kill than bacteria because they're more like our own cells. The drugs work by hitting the few things that are different.</p>
<p><b>Antifungals:</b> fungi use ergosterol instead of cholesterol, and have a β-glucan wall. Azoles and terbinafine block ergosterol production, amphotericin punches holes where ergosterol sits, and echinocandins block the wall. Each has one fact you need: azoles raise other drug levels (warfarin), amphotericin hurts the kidneys, and echinocandins can't reach the eye or brain.</p>
<p><b>Antivirals</b> target virus-only enzymes. Acyclovir is a fake DNA building block that jams the herpes DNA polymerase; its "val-" version (valacyclovir) is the same drug, just absorbed better by mouth. Oseltamivir blocks the influenza neuraminidase, the enzyme that cuts new viruses loose from the cell, so they get stuck.</p>`,
"w14-acute":`<p>Inflammation is the body's rapid response to injury or infection: get blood, fluid and white cells to the problem fast. Every sign you see comes from what happens to the small blood vessels.</p>
<p>They <b>widen</b>, bringing more blood: red and hot. They <b>leak</b>, letting fluid into tissue: swelling. Chemical messengers like prostaglandins irritate nerves: pain. Together these cause loss of function. Neutrophils arrive first and eat bacteria; when they die in large numbers they form pus.</p>
<p>Pathologists name acute inflammation by what leaks out: pus (purulent), fibrin (fibrinous), watery fluid (serous), or a hole (ulcer). The practical rule is that an <b>abscess</b> (walled-off pus) has no blood flow in its centre. Antibiotics can't get in, so it must be drained.</p>`,
"w14-chronic":`<p>When the body can't clear a problem quickly, inflammation becomes chronic. That means weeks to months of ongoing damage and repair at the same time. The cells change too: instead of neutrophils you see <b>macrophages</b>, lymphocytes and plasma cells.</p>
<p>The signature structure is the <b>granuloma</b>, the body's way of walling off something it can't destroy. Activated macrophages cluster into a ball (sometimes fusing into giant cells) with a ring of T cells around it. A granuloma with a dead, cheesy centre (caseating) means TB until proven otherwise.</p>
<p>Because TNF helps hold granulomas together, blocking TNF with immunosuppressive drugs can release dormant TB. So you <b>always rule out TB first</b>. Eosinophils in chronic inflammation point to allergy or parasites, as in nasal polyps.</p>`,
"w14-thermo":`<p>Your hypothalamus works like a thermostat set to about 37 °C. Sensors in the skin and core report the temperature; if it's too low you shiver and narrow skin vessels to keep heat in, and if it's too high you sweat and widen skin vessels to lose it.</p>
<p>This lecture is mainly the background for the next one. In <b>fever</b> the thermostat itself is turned up, so at 37 °C you feel cold and shiver until you reach the new setting.</p>`,
"w14-fever":`<p>A high temperature can mean two very different things.</p>
<p>In <b>fever</b>, infection or inflammation releases cytokines. These trigger a prostaglandin (PGE₂) in the brain that turns the thermostat up. Because the thermostat moved, drugs that block prostaglandins (acetaminophen, ibuprofen) bring the temperature back down.</p>
<p>In <b>hyperthermia</b> (heat stroke, some drugs) the thermostat is normal; the body just can't get rid of heat fast enough. Antipyretics do nothing, so you have to cool the patient.</p>
<p>Approaching a febrile adult is a sequence:</p>
<ol><li>Protect yourself (PPE).</li><li>Check the patient is stable, using qSOFA to screen for sepsis.</li><li>Hunt for the source with history and exam.</li><li>Send two sets of blood cultures before antibiotics.</li></ol>
<p>Keep four fever-with-rash emergencies in mind (meningococcemia, necrotising fasciitis, toxic shock, endocarditis). Remember that older patients may barely mount a fever.</p>`,
"w14-peds":`<p>Children aren't small adults when it comes to fever. The younger the child, the less they can show you where an infection is, and the faster a serious one can spread. So <b>age drives the work-up</b>.</p>
<p>A young febrile infant usually gets a <b>full septic work-up</b> (blood, urine and spinal fluid) and antibiotics covering the three newborn killers: Listeria, E. coli and Group B strep. Older children who look well need a careful search for a source. In a child under 3 with no obvious source, check the urine, because a febrile UTI is a kidney infection.</p>
<p>Fever lasting <b>five days or more</b> should make you think of Kawasaki disease, which can damage the coronary arteries.</p>
<p>Fever-reducing medicine is for comfort; it doesn't prevent febrile seizures.</p>`,
"w14-older":`<p>Older adults are more likely to get infections (weaker barriers, weaker immune responses). They are also less likely to show the usual signs. Their baseline temperature is lower and their fever response is blunted, so a serious infection may show up only as <b>new confusion, a fall, or "just not coping"</b>.</p>
<p>Don't be falsely reassured by a normal temperature. Don't blame everything on a positive urine culture either, because many older people carry bacteria in their urine without infection.</p>`,
"w14-immcomp":`<p>The key idea: <b>each part of the immune system defends against particular organisms</b>. If you know which part is broken, you can predict the infection.</p>
<p>Chemotherapy wipes out neutrophils, which normally guard against bacteria (especially Gram-negatives like Pseudomonas) and later fungi. Fever in that situation (<b>febrile neutropenia</b>) is an emergency. Patients can look fine and crash within hours, so you take cultures and give an IV antibiotic that covers Pseudomonas within the hour.</p>
<p>The other patterns:</p>
<ul><li>No spleen → encapsulated bacteria, so these patients are vaccinated against them.</li><li>Weak T cells (HIV, transplant drugs) → viruses and opportunists like PJP and Cryptococcus.</li></ul>`,
"w14-sepsis":`<p>Sepsis isn't simply "infection in the blood". It's the <b>body's own overreaction</b> to an infection, which ends up damaging organs. The small blood vessels widen and leak, so blood pressure falls and tissues starve of oxygen. The result is confusion, low urine output, low oxygen and rising lactate. If fluids don't fix the blood pressure and drugs are needed to squeeze the vessels, that's <b>septic shock</b>.</p>
<p>Survival depends on four steps done fast, the <b>chain of survival</b>:</p>
<ol><li><b>Recognise</b> it: use qSOFA, and listen when family say "this isn't like them".</li>
<li><b>Give the right antibiotics early</b>. Every hour of delay in shock raises mortality.</li>
<li>Get <b>source control</b>: drain the pus, remove the infected line.</li>
<li><b>Support</b> failing organs with fluids, vasopressors and ventilation.</li></ol>`,
"w14-immdef":`<p>Everyone gets infections. An immunodeficiency is suspected when they're too <b>frequent, severe, unusual or hard to treat</b>. The "10 warning signs" give you thresholds; two or more means investigate.</p>
<p>Then use the pattern to find the broken part:</p>
<ul><li><b>Antibody (B-cell) problems</b> show up after 6 months of age, when the mother's antibodies run out. They cause repeated sinus, ear and chest infections with encapsulated bacteria.</li>
<li><b>T-cell problems</b> show up early in infancy with thrush, failure to thrive and odd opportunistic infections. SCID is the extreme form, now caught on newborn screening.</li>
<li><b>Phagocyte problems</b> cause abscesses.</li>
<li><b>Complement problems</b> cause recurrent Neisseria.</li></ul>
<p>Most immunodeficiency is actually <b>secondary</b>: caused by drugs, HIV or other illness. In HIV, the CD4 count tells you which infections to fear.</p>`,
"w14-rash":`<p>This lecture teaches a skill: describing a rash so precisely that someone else can picture it. A good description often gives you the diagnosis.</p>
<p>Build it like a sentence:</p>
<ol><li><b>What is the basic lesion?</b> Is it flat, raised or fluid-filled, and small or large? Touch it.</li>
<li>Describe its colour and surface.</li>
<li>Describe how lesions are <b>arranged</b> (rings, clusters, a band).</li>
<li>Say <b>where</b> they are.</li></ol>
<p>Location carries a lot of weight. Extensor surfaces suggest psoriasis; skin folds suggest eczema; one band on one side suggests shingles. Always check the mouth, eyes, palms and soles. A rash plus sore mouth and eyes after a new drug suggests SJS/TEN, a dermatologic emergency.</p>`,
"w15-allergy":`<p>Allergy is the immune system overreacting to something harmless. The four "types" of hypersensitivity describe <b>which part of the immune system does the damage</b>:</p>
<ul><li>Type I: IgE on mast cells, within minutes (anaphylaxis, hay fever).</li>
<li>Type II: antibodies attacking cells (a drug causing hemolytic anemia).</li>
<li>Type III: antibody-antigen clumps lodging in vessels (serum sickness).</li>
<li>Type IV: T cells, days later (SJS, contact dermatitis).</li></ul>
<p><b>Anaphylaxis</b> is type I across several body systems at once. The only first-line drug is <b>IM epinephrine in the thigh, given immediately</b>. Antihistamines don't stop airway swelling or shock.</p>
<p>For <b>food allergy</b>, the current understanding is that babies get sensitised through inflamed skin (eczema) and become tolerant by eating the food early. That's why peanut and egg are now introduced at 4–6 months.</p>
<p>For <b>stings</b>, the size and spread of the reaction decides whether venom immunotherapy is worth it.</p>
<p><b>Drug allergy labels</b> are often wrong. Most people labelled penicillin-allergic aren't.</p>`,
"w15-testing":`<p>Allergy tests answer a narrow question: <b>does this person have IgE against this thing?</b> Having IgE (sensitisation) is not the same as reacting to it (allergy). Plenty of people with a positive test eat the food without any trouble.</p>
<p>So the <b>history comes first</b>: what happened, how fast, and how bad. Tests are used to confirm or rule out what the history suggests. How much a result changes your mind depends on how likely the allergy was to begin with (pre-test probability). When the history and the test disagree, the answer comes from a supervised <b>oral challenge</b>.</p>`,
"w15-lenses":`<p>The same allergy looks different depending on who sees it.</p>
<ul><li>A pharmacist manages mild symptoms and recommends non-sedating antihistamines.</li>
<li>A family doctor makes a working diagnosis, prescribes epinephrine and refers.</li>
<li>An allergist tests, challenges and offers immunotherapy.</li></ul>
<p>The cases show common pitfalls. Sedating antihistamines (Benadryl) cause brain fog. An itchy mouth from raw fruit in pollen season is usually harmless oral allergy syndrome, not a dangerous food allergy.</p>`,
"w15-autoimm":`<p>Your immune system has to learn not to attack you. That's <b>tolerance</b>, and it happens in two places:</p>
<ul><li><b>Centrally</b>, in the thymus, T cells that react strongly to self are deleted.</li>
<li><b>Peripherally</b>, any that escape are kept quiet. A T cell needs two signals to switch on: recognising its target (signal 1) plus a "go" signal from CD28 (signal 2). Without signal 2 it switches off (anergy). Regulatory T cells also actively suppress others.</li></ul>
<p>Autoimmunity happens when these safeguards fail. Deletion can fail. A microbe that looks like self can trigger a cross-reaction (molecular mimicry). Hidden self-proteins can be exposed by injury. Self-proteins can be chemically changed so they look foreign (citrullination in RA).</p>
<p>Rheumatoid arthritis ties it together. People with certain genes (the HLA "shared epitope") who smoke or have gum disease make citrullinated proteins, form antibodies against them (ACPA) and develop joint destruction.</p>`,
"w15-autoapproach":`<p>Autoimmune diseases are common (over 80 types, more often in women) and show up in every specialty. Suspect one when the pattern doesn't fit infection or wear-and-tear, autoantibodies are present, and the course is chronic.</p>
<p>Treatment follows the damage. If an organ has stopped working, <b>replace</b> what it made (thyroid hormone, insulin). If the immune attack is ongoing, <b>suppress</b> it (DMARDs, biologics like rituximab).</p>`,
"w15-aefi":`<p>An AEFI is anything that happens after a vaccine. "After" doesn't mean "caused by"; you report events without needing proof.</p>
<p>The urgent skill is telling a <b>faint</b> from <b>anaphylaxis</b> when someone collapses in the clinic:</p>
<ul><li>A faint (vasovagal) slows the heart. The patient is pale and recovers quickly when lying flat.</li>
<li>Anaphylaxis speeds the heart and drops the blood pressure, often with hives or wheeze, and it doesn't settle on its own.</li></ul>
<p>If you're unsure, give IM epinephrine; it's far more dangerous to withhold it.</p>`,
"w15-hesitancy":`<p>Vaccine hesitancy is a spectrum, and most hesitant people aren't refusers. They're worried and want to be heard.</p>
<p>The approach that works is to <b>listen first</b>, find out what they already know, then answer honestly, including real side effects. Hiding risks destroys trust. Check understanding with teach-back.</p>`
};
