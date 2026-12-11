// Week 8 · study sheet (organised by idea, not by lecture)
BK.sheets[8]={center:"Pharmacology and prescribing",sub:"What the drug does to the body, what the body does to the drug, how to turn that into a dose and a prescription, what goes wrong, and why the patient in front of you is not the average patient.",
branches:[
{t:"Words and the 6 steps",q:"What is the vocabulary, and what is the order of operations when you prescribe?",img:"img/w8-rx1-32_p14.jpg",cap:"The WHO 6-step model of rational prescribing",n:[
["The split","<span class='k'>Pharmacodynamics</span> = what the drug does to the body. <span class='k'>Pharmacokinetics</span> = what the body does to the drug. Pharmacotherapeutics = using drugs to treat; toxicology = harm."],
["Terms","Ligand binds; receptor responds; agonist activates; antagonist blocks. Target = receptor, enzyme, ion channel or transporter."],
["Names","Chemical, <span class='k'>generic</span> (lower case, worldwide) and <span class='k'>trade</span> (capitalised, owned). Name the exact salt and release form (metoprolol tartrate vs succinate)."],
["6 steps","1 define the problem, 2 set the objective with the patient, 3 choose the treatment (non-drug counts), then check it suits <i>this</i> patient, 4 write it accurately, 5 inform and warn, 6 monitor and stop."],
["Prescription","Drug, strength, dose, route, frequency, duration or quantity, refills. <span class='k'>Avoid risky abbreviations</span>; write units out."],
["Four tests","Safe, effective, suitable, economical. A standard treatment still has to fit the kidneys, the other drugs, the pregnancy and the budget."]],
x:"Prescribing 4 adds two steps: consider the cost, and use interaction checkers, guidelines and calculators rather than memory."},
{t:"Dose and response",q:"How do you read a dose-response curve, and what moves it?",img:"img/w8-pd-34_p69.jpg",cap:"Morphine (full), buprenorphine (partial) and naloxone (antagonist)",n:[
["Two axes","<span class='k'>Potency = EC50</span> = how far left the curve sits. <span class='k'>Efficacy = Emax</span> = how high it goes. Affinity = Kd (lower Kd, tighter binding). A potent drug is not necessarily a useful one."],
["Agonists","Full = maximum response. <span class='k'>Partial</span> = ceiling below maximum, and acts as an antagonist when a full agonist is present. Inverse = pushes constitutive activity below baseline."],
["Antagonists","<span class='k'>Competitive</span>: curve shifts right, Emax unchanged, surmountable by more agonist. <span class='k'>Non-competitive</span>: Emax falls, cannot be overcome."],
["Population view","Quantal curves count responders: ED50, TD50, LD50. <span class='k'>Therapeutic index = TD50/ED50</span>; the therapeutic window is the usable gap."],
["Receptor families","Ion channels (milliseconds) → GPCRs (seconds) → enzyme-linked (seconds to minutes) → nuclear (hours). The family predicts the onset."],
["Fading response","Desensitization and down-regulation → <span class='k'>tolerance</span> (gradual) or <span class='k'>tachyphylaxis</span> (within a few doses)."]],
x:"Spare receptors explain why a maximal response can occur with only a fraction of receptors occupied."},
{t:"The drug's journey",q:"What happens between swallowing it and excreting it?",img:"img/w8-pk-35_p6.jpg",cap:"Absorption, free and bound drug, metabolism and excretion",n:[
["ADME","Absorption → distribution → metabolism → excretion. <span class='k'>Bioavailability (F)</span> = fraction reaching the circulation unchanged; IV = 100%."],
["First pass","Oral drugs cross the gut wall and pass through the liver first. Sublingual, transdermal, inhaled and IV routes avoid it."],
["Absorption","Surface area, blood flow, lipid solubility, pH and ionisation (ion trapping), formulation, food, transporters."],
["Distribution","Only <span class='k'>free drug</span> acts. Albumin and alpha-1 acid glycoprotein bind it; fat stores lipophilic drugs; blood-brain and placental barriers exclude others."],
["Metabolism","Phase I (oxidation by <span class='k'>CYPs</span>, reduction, hydrolysis) makes it polar; phase II conjugates it (glucuronidation, sulfation, acetylation, glutathione, methylation). <span class='k'>Prodrugs</span> need it to become active."],
["Elimination","Kidney: filter, secrete, reabsorb; urine pH traps ions. Bile and <span class='k'>enterohepatic recycling</span> prolong exposure. <span class='k'>First-order</span> = constant fraction (half-life); <span class='k'>zero-order</span> = constant amount, saturated (ethanol, phenytoin, high-dose aspirin)."]],
x:"Induction lowers levels and causes treatment failure; inhibition raises them and causes toxicity. Both reverse for prodrugs."},
{t:"Dosing in time",q:"How much, how often, and how long until it works?",img:"img/w8-clinpk-36_p30.jpg",cap:"Repeated dosing with and without a loading dose",n:[
["The curve","Rises while absorption beats elimination, peaks at <span class='k'>Cmax</span>, then falls. Onset = time to cross the MEC; duration = time above it; therapeutic range = between MEC and toxic concentration."],
["Clearance","Volume cleared per unit time. <span class='k'>Dosing rate = target concentration × clearance</span>."],
["Volume of distribution","Vd = amount in body / plasma concentration. Small Vd = protein-bound or large molecule, stays in plasma. Large Vd = lipophilic, tissue-bound."],
["Half-life","<span class='k'>t½ = 0.693 × Vd / CL</span>, independent of dose. 5 half-lives remove about 97%."],
["Steady state","Reached in <span class='k'>3 to 5 half-lives whatever the dose</span>; a bigger dose gives a higher plateau, not a faster one. <span class='k'>Loading dose = target concentration × Vd</span>; maintenance keeps peak below toxic and trough above MEC."],
["Window","Narrow (heparin, warfarin, digoxin, phenytoin) → titrate and monitor troughs. Wide (aspirin, penicillin) → standard dose."]],
x:"Amiodarone's half-life is about 60 days, so steady state would take 180 to 300 days without loading."},
{t:"When it goes wrong",q:"Was it predictable, where did it bind, and did another drug cause it?",n:[
["Type A vs B","<span class='k'>Type A: 85 to 90%</span>, known pharmacology, predictable, dose-dependent. <span class='k'>Type B</span>: bizarre, unpredictable, usually immune or idiosyncratic."],
["Type B subtypes","Hypersensitivity (<span class='k'>Type I IgE = true allergy</span>, immediate, document it; II to IV delayed, often rashes), pseudoallergic (direct cell activation), idiosyncratic (primaquine haemolysis)."],
["Where it bound","<span class='k'>On-target</span> = too much of the intended action (warfarin bleeding). <span class='k'>Off-target</span> = another receptor (beta blocker bronchoconstriction). Judge the dose against the margin of safety."],
["Causes","Physician (diagnosis, drug, dose), patient (adherence, self-medication, genetics), pharmacological (interactions), drug-related (counterfeit, substandard, contaminated)."],
["PK interactions","Absorption (pH, motility, chelation) or elimination (inhibition, induction, transporters, organ failure). <span class='k'>Grapefruit inhibits CYP3A4; St John's wort induces it.</span>"],
["PD interactions","Additive (thiazide + beta blocker), synergistic (ampicillin + gentamicin), antagonistic (naloxone; haloperidol vs levodopa). Antithrombotic combinations are <span class='k'>more than additive</span> for GI bleeding."]],
x:"Not all interactions are harmful: ritonavir is added to raise nirmatrelvir into its therapeutic range."},
{t:"Who is in front of you",q:"Why does this patient need a different dose, and will they take it?",img:"img/w8-life-39_p29.jpg",cap:"Enzyme maturation: each CYP and UGT reaches adult activity at its own rate",n:[
["Six causes","Genetics, race, sex, age, kidney or liver disease, interactions. For each, ask: does it change the concentration (PK) or the response (PD)?"],
["Warfarin","<span class='k'>16-fold dose range</span>, narrow window, INR-guided. <span class='k'>VKORC1 = PD</span> (target sensitivity); <span class='k'>CYP2C9*2/*3 = PK</span> (up to 18% of people)."],
["Race and sex","Race is an imprecise proxy: tacrolimus (CYP3A5) known, rosuvastatin in Asian patients unknown (40 mg contraindicated). Women: 2x adverse event risk; zolpidem 5 mg."],
["Older adults","Less water and lean mass, more fat, lower albumin, less phase I, lower GFR. <span class='k'>A normal creatinine can hide a low GFR.</span> More CNS and anticholinergic sensitivity. Start low, go slow."],
["Children","Neonates: higher gastric pH, thin skin with high surface area to weight, more body water, low albumin, <span class='k'>slow metabolisers</span> (chloramphenicol → grey baby, UGT2B7). Early childhood clearance per kg exceeds adult: a <span class='k'>U-shape</span>."],
["Adherence","About <span class='k'>50%</span> of long-term medication is not taken as prescribed. Simplify, ask specifically how many doses were missed last week, use the pharmacist's refill records, and deprescribe what has no indication."]],
x:"The prescribing cascade: NSAID raises BP → add a CCB → oedema → consider a diuretic. Suspect the first drug instead."}
]};
