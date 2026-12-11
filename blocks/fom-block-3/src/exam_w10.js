/* ============ WEEK 10 — EXAM CALIBRATION ============ */
Object.assign(BK.cal,{
"w10-hemostasis":{exam:{
ask:"Expect questions that link a platelet receptor or clotting step to its drug or inherited disorder, and that place factors in the right pathway.",
know:["Four steps: vasoconstriction, platelet plug (primary), fibrin via tissue factor and thrombin (secondary), permanent plug kept local","Adhesion = vWF + GP Ib/IX/V; aggregation = GP IIb/IIIa + fibrinogen; TxA2 via COX","Aspirin = COX, clopidogrel = P2Y12, abciximab = IIb/IIIa; Glanzmann = IIb/IIIa, Bernard-Soulier = Ib/IX/V","Extrinsic = VII (PT); intrinsic = XII, XI, IX, VIII (aPTT); common = X, V, II, fibrinogen; XIIIa cross-links","Vitamin K–dependent: II, VII, IX, X, C, S","Brakes: TFPI (TF–VIIa), protein C/S (Va, VIIIa), antithrombin (IIa, Xa)","Fibrinolysis: tPA → plasmin → D-dimer; PAI-1, α2-antiplasmin, TAFI"],
recog:["Platelet zones and granule contents","Cell-based model: why hemophiliacs bleed","Acquired vs congenital bleeding and thrombotic disorders chart"],
skip:"Platelet ultrastructure detail (sol-gel zone, membrane systems) beyond granule contents.",
note:"This lecture is the vocabulary for the rest of the week; most of it is tested indirectly through the clinical lectures."}},
"w10-massive":{exam:{
ask:"Expect transfusion facts: thresholds, storage, product contents, risks, blood bank tests, and the steps for a bleeding anticoagulated patient.",
know:["Approach: ABCs → stop bleeding and replace components → work up the cause","Group (ABO/RhD), antibody screen, crossmatch; elements of informed consent","RBC 4 °C/42 d, +10 g/L per unit, Hb <70; platelets 20–24 °C/7 d, <10 or <50 for surgery, not in TTP/HIT; plasma −18 °C/1 y, INR ≥1.8","Cryo = fibrinogen, VIII, XIII, vWF; PCC = II, VII, IX, X (+ IV vitamin K) for warfarin reversal","Infectious risks (bacteria commonest, platelets) and non-infectious reactions (TRALI, TACO, hemolysis, FNHTR, allergy)","Unknown group: O red cells (O-neg if female <45), AB plasma; MTP guided by protocol or labs, early TXA"],
recog:["Exact residual infection risks per unit","Idarucizumab for dabigatran; PCC/andexanet for Xa inhibitors","ROTEM/TEG as point-of-care guides"],
skip:"Unit volumes and preparation details (buffy coat, SAGM, male plasma).",
note:"The lab's answer key calls fibrinogen factor II; it is factor I."}},
"w10-coagadult":{exam:{
ask:"Expect an INR/aPTT pattern to interpret, a mixing study, primary vs secondary bleeding features, and acquired hemophilia A.",
know:["Mucocutaneous/petechiae/immediate = primary; deep joints and muscles/delayed = secondary","PT/INR = VII + common; aPTT = XII, XI, IX, VIII + common; TT = fibrinogen → fibrin","Differential for isolated ↑PTT, isolated ↑INR, both ↑, and both normal","Mixing study: corrects = deficiency; doesn't = inhibitor (lupus anticoagulant, factor inhibitor)","Acquired hemophilia A: older adult, skin/muscle bleeds, isolated PTT not correcting, Bethesda titre; bypassing agents + immunosuppression","A normal ISTH-BAT (<6) essentially rules out a mild bleeding disorder"],
recog:["Petechiae <2 mm, purpura 3–5 mm, ecchymoses >5 mm; wet purpura","Prevalence of inherited disorders","Rebalanced hemostasis in liver disease"],
skip:"Specialised platelet tests (lumiaggregometry, EM) beyond knowing they exist."}},
"w10-coagpeds":{exam:{
ask:"Expect vignettes of a bruised newborn, a boy with a hemarthrosis and a teenager with heavy periods, plus factor dosing and VWD tests.",
know:["Bleeding site → disorder: bruising = platelets, epistaxis/HMB = VWD, joints = hemophilia, umbilical/ICH = FXIII, fibrinogen, FX","HDN: early/classic (days 2–7, breast-fed)/late; vitamin K at birth","Hemophilia A = VIII, B = IX, X-linked; severe <1%, moderate 1–5%, mild 5–40%","1 U/kg FVIII = +2%, FIX = +1%; CNS/surgery target >100%","VWD: commonest, type 1 (80%, AD), tests = antigen, RiCof activity, FVIII, blood group; DDAVP, TXA, OCP","Contact factor deficiency prolongs aPTT without bleeding; FXIII deficiency has normal PT/aPTT"],
recog:["Neonatal reference ranges (longer PT/aPTT, high FVIII)","Lab table separating DIC, vitamin K deficiency and liver disease","FFP vs cryo contents"],
skip:"Exact U/kg doses for each bleed site beyond the 2%/1% rule and the >100% CNS target.",
note:"The lab table footnote calls FXI vitamin K–dependent; FIX is."}},
"w10-thrombocytopenia":{exam:{
ask:"Expect a low platelet count to classify, pseudothrombocytopenia, and a compare-and-contrast of ITP, TTP, HUS, DIC and HIT including management.",
know:["Severity bands: <10 spontaneous bleeding; 10–49 bleeding with procedures","Mechanisms: production, destruction, sequestration, dilution/EDTA artefact (repeat in citrate)","ITP: isolated, exclusion diagnosis; children post-viral and self-limiting, adults chronic; steroids first, IVIg","TTP: low ADAMTS-13, plasma exchange, no platelets; HUS: Shiga toxin, AKI, supportive, no antibiotics","DIC: triggers, low platelets/fibrinogen, high D-dimer/INR; treat cause; cryo if fibrinogen <1","HIT: anti-PF4, days 5–10, thrombosis; 4T score; stop all heparin, non-heparin anticoagulant, no platelets, delay warfarin"],
recog:["4T scoring details","Second-line ITP therapies (rituximab, TPO mimetics, splenectomy)","Drug causes of TTP"],
skip:"Incidence figures."}},
"w10-thrombosis":{exam:{
ask:"Expect Wells scores, the DVT and PE diagnostic algorithms, treatment regimens, duration decisions and thrombophilia testing.",
know:["Virchow's triad; prophylaxis for non-ambulatory inpatients (dalteparin 2500/5000 U)","Wells DVT likely >1; Wells PE likely >4; negative D-dimer + unlikely = excluded","Likely DVT with negative US: D-dimer; if positive, repeat US in 5–7 days without anticoagulation","CTPA vs V/Q choice; non-diagnostic V/Q → leg ultrasound","Regimens: LMWH ≥5 d + warfarin to INR >1.9; rivaroxaban 15 bid × 21 d; apixaban 10 bid × 7 d; edoxaban after 5 d LMWH; minimum 3 months","Duration by provocation; cancer ≥6 months (LMWH/apixaban/edoxaban); pregnancy LMWH","Thrombophilias weak (FVL, prothrombin) vs strong (C, S, AT, APLA); who to test and not protein C/S on warfarin"],
recog:["REVERSE criteria for women","SOME trial: no routine occult cancer screening","Thrombolysis only for limb- or life-threatening clots"],
skip:"Study percentages (CTPA vs V/Q diagnostic yields).",
note:"The slides write Wells DVT unlikely as <1 and PE unlikely as <4; standard Wells uses ≤1 and ≤4."}},
"w10-anticoag":{exam:{
ask:"Expect mechanism-to-drug matching, monitoring and clearance, warfarin INR management, and the right antidote for each drug.",
know:["Heparins act via antithrombin; UFH anti-IIa = anti-Xa, LMWH mostly anti-Xa (no aPTT change)","UFH: aPTT 60–80 s, liver clearance, protamine 10 mg/1000 U; LMWH: SC, renal, anti-Xa if needed, protamine partial","Warfarin: VKORC1 → II, VII, IX, X, C, S; overlap 5–7 days; INR 2–3 (mechanical mitral 2.5–3.5)","Serious bleed on warfarin: hold, vitamin K 10 mg IV + PCC","DOAC targets, renal clearance (dabigatran 80%), P-gp/3A4 interactions","Antidotes: idarucizumab (dabigatran), andexanet (Xa inhibitors)","Fondaparinux = synthetic pentasaccharide, anti-Xa, renal, no antidote; IV DTIs need no AT, used in HIT"],
recog:["Factor half-lives on warfarin","DOAC pharmacokinetic table numbers","Hirudin vs argatroban details"],
skip:"Molecular weights and saccharide counts beyond the 18-sugar bridging rule."}},
"w10-appraisal":{exam:{
ask:"Expect definitions (bias, confounding, ITT, p-value, type I/II error, power) and an ARR/RRR/NNT calculation.",
know:["Bias = systematic (inaccurate), chance = random (imprecise)","Confounder criteria and how randomisation controls confounding","Blinding terms (single, double, triple)","ITT vs per-protocol: ITT unbiased and conservative, PP exaggerates","p-value definition; type I = false positive (α 0.05), type II = false negative; power = 1 − β (≥80%)","ARR, RR, RRR, NNT formulas and the 20% vs 15% example"],
recog:["Trial phases and sizes","Superiority, non-inferiority (delta) and equivalence","Composite endpoint pros and cons; subgroup analysis cautions"],
skip:"Protocol components and CONSORT layout details.",
note:"The text for this deck was read from slide images."}}
});
