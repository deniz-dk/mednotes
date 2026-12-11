/* ============ WEEK 10 — HEMOSTASIS, BLEEDING & CLOTS ============ */
BK.weeks.push({
n:10, title:"Hemostasis, Bleeding & Clots",
blurb:"How a clot forms and dissolves, how to work up and treat the bleeding patient, how to diagnose and treat a clot, and how to read the trials behind it.",
groups:[
{name:"1 · How blood clots", lectures:[
{id:"w10-hemostasis", title:"Introduction to Hemostasis and Platelet Function", who:"Dr. Alejandro Lazo-Langner", y:3, mins:11,
big:"Hemostasis is a balance: platelets plug the hole (primary), coagulation factors build a fibrin mesh on top (secondary), natural anticoagulants keep it local, and plasmin removes it. Every bleeding or clotting disorder, and every antithrombotic drug, pushes on one part of that balance.",
los:["Identify the changes in the hemostatic system that may lead to hemorrhagic complications","Identify the changes in the hemostatic system that may lead to thrombotic complications","Describe the mechanism of action of anticoagulant and thrombolytic drugs","Compare and contrast the intrinsic and extrinsic pathways in the classic coagulation cascade","Describe the structure of platelets","List the physiologic steps and key regulators of platelet activation","Describe the physiological targets of antiplatelet agents","List and describe defects in platelet function leading to hemorrhagic disorders","Summarize the management of patients with disorders of platelet function"],
secs:[
{t:"The four steps of hemostasis", lo:[1,2], y:"H", h:`
<p class="why">Every later lecture sorts bleeding into "platelet plug problem" or "fibrin clot problem". This is where those two words come from.</p>
<p>Normal hemostasis keeps blood fluid inside healthy vessels but makes a fast, <b>local</b> plug where a vessel is injured. It needs three players: the <b>endothelium</b>, <b>platelets</b> and the <b>coagulation proteins</b>.</p>
<ol class="steps">
<li><b>Vasoconstriction</b> of the arteriole: reflex and neurogenic, boosted by endothelin. It is <span class="k">transient</span>: bleeding would restart if platelets and coagulation didn't take over.</li>
<li><b>Primary hemostasis</b>: injury exposes the subendothelial matrix, especially <b>collagen</b>, which is highly thrombogenic. Platelets stick, change shape, release their granules and clump into a <span class="k">platelet plug</span>.</li>
<li><b>Secondary hemostasis</b>: <span class="k">tissue factor</span> exposed at the injury starts the coagulation cascade, which generates <b>thrombin</b>. Thrombin recruits more platelets and turns fibrinogen into <span class="k">fibrin</span>.</li>
<li><b>Permanent plug</b>: polymerised fibrin plus aggregated platelets. Counter-regulatory mechanisms keep the plug at the site of injury.</li></ol>
<p class="small">The full process runs as a continuum: initiation → propagation → termination → removal of the clot (fibrinolysis) → repair of the vessel.</p>
`},
{t:"Platelets: numbers and structure", lo:[5], y:"M", h:`
<p class="why">Platelet structure explains the tests and drugs: the surface glycoproteins are what antiplatelet drugs and inherited disorders hit, and the granules are what gets released.</p>
<ul><li>Normal count <span class="k">150–400 × 10⁹/L</span>; about 2.5 µm across and ~7 fL (about 1/12 the size of a red cell).</li>
<li>Live <span class="k">up to 10 days</span> in the circulation. About 70% circulate and 30% sit in the spleen; old platelets are removed in the spleen.</li>
<li>Made in the marrow as cytoplasmic fragments budding off <b>megakaryocytes</b>, so they never have a nucleus. Production is driven mainly by <b>thrombopoietin</b>, made in the liver.</li></ul>
<table class="tbl"><tr><th>Zone</th><th>What's there</th><th>Why it matters</th></tr>
<tr><td>Peripheral zone</td><td>Surface membrane rich in <b>glycoproteins</b>; phospholipids; open canalicular system</td><td>Glycoproteins do adhesion and aggregation. Phospholipids are the source of arachidonic acid → thromboxane A2. Canals move substances in and out fast.</td></tr>
<tr><td>Sol-gel zone</td><td>Cytoskeleton</td><td>Keeps the disc shape and lets it change shape when activated</td></tr>
<tr><td>Organelle zone</td><td>Mitochondria, lysosomes, <b>granules</b></td><td><b>Alpha granules</b>: adhesive proteins: fibrinogen, <span class="k">vWF</span>, factors V, VIII, XI, XIII, HMWK, PAI-1. <b>Dense (delta) granules</b>: ADP, ATP, calcium, serotonin, histamine, epinephrine.</td></tr>
<tr><td>Membrane system</td><td>Calcium store; prostaglandin-synthesis enzymes</td><td>Calcium is needed for activation and clotting</td></tr></table>
`},
{t:"How platelets work: adhesion, activation, aggregation", lo:[6], y:"H", h:`
<p class="why">Know which receptor does which step. Exams link a receptor to its ligand, its drug and its inherited disorder.</p>
<table class="tbl"><tr><th>Step</th><th>What happens</th></tr>
<tr><td><b>Adhesion</b></td><td>Exposed collagen is bound by <b>von Willebrand factor</b> (vWF). The collagen–vWF complex binds the platelet's <span class="k">GP Ib/IX(/V)</span> receptor.</td></tr>
<tr><td><b>Activation</b> (contraction + secretion)</td><td>The platelet changes from a disc to a spiky sphere. Calcium floods in and the granules are released explosively (ADP, TxA2 and the rest recruit more platelets). The membrane "flips", putting negatively charged <b>phosphatidylserine</b> on the outside: this is the <span class="k">procoagulant surface</span> on which the coagulation complexes assemble.</td></tr>
<tr><td><b>Aggregation</b></td><td>Platelets stick to each other through <span class="k">GP IIb/IIIa</span>, which grabs fibrinogen (and vWF) as a bridge between platelets.</td></tr></table>
<p><b>Thromboxane A2</b> is the platelet's main amplifier:</p>
<p class="flow">Membrane phospholipid → arachidonic acid → (<b>cyclooxygenase</b>) → endoperoxides → (thromboxane synthase) → <b>TxA2</b> → aggregation, vasoconstriction, ↑ cytosolic calcium</p>
<p>The vessel wall makes the opposite signal, <b>prostacyclin (PGI2)</b>: it dilates vessels and inhibits aggregation. Both TxA2 and PGI2 need cyclooxygenase.</p>
<p class="small">Main activators and their receptors (recognise): thrombin → PAR1/PAR4; ADP → P2Y12; TxA2 → its own receptor; collagen/vWF → GP Ib-IX-V. These converge on calcium release, shape change, secretion and IIb/IIIa activation.</p>
`},
{t:"Antiplatelet drugs and platelet function disorders", lo:[7,8,9], y:"H", h:`
<p class="why">One drug, one target, and the matching inherited disease "knocks out" the same step.</p>
<table class="tbl"><tr><th>Step blocked</th><th>Drug</th><th>Inherited disorder with the same defect</th></tr>
<tr><td>Cyclooxygenase → no TxA2</td><td><span class="k">Aspirin (ASA)</span>: irreversibly inhibits COX for the life of the platelet</td><td>–</td></tr>
<tr><td>ADP receptor (P2Y12)</td><td><span class="k">Clopidogrel</span></td><td>–</td></tr>
<tr><td>GP IIb/IIIa (aggregation)</td><td><span class="k">Abciximab</span> (antibody fragment)</td><td><b>Glanzmann thrombasthenia</b></td></tr>
<tr><td>GP Ib/IX/V (adhesion)</td><td>–</td><td><b>Bernard-Soulier syndrome</b></td></tr>
<tr><td>Alpha granules</td><td>–</td><td><b>Gray platelet syndrome</b></td></tr></table>
<p>Inherited platelet function disorders are <b>uncommon</b> and all cause a <b>mucocutaneous bleeding tendency</b>. Acquired dysfunction (antiplatelet drugs, kidney failure/uremia) is far more common.</p>
<p><b>Assessing platelets</b>: the platelet count (often doesn't correlate with bleeding, but gives clues); <b>platelet function testing</b> in vitro (aggregation in response to ADP, collagen, epinephrine), used only in specialised work-ups; and the bleeding time (a standard forearm cut, timed), which the notes say is mainly used for von Willebrand disease.</p>
<p><b>Management</b> (pulled together from this week): avoid antiplatelet drugs; <b>DDAVP</b> before surgery in inherited platelet dysfunction; <b>tranexamic acid</b> for mucosal bleeding; platelet transfusion for major bleeding. See Approach to Coagulopathy in Adults and in Pediatrics.</p>
<p class="small">The bleeding time is rarely used in current practice; it appears here because it is in the lecture notes.</p>
`},
{t:"Coagulation factors and the classic cascade", lo:[4], y:"H", h:`
<p class="why">The cascade is how you read a PT and an aPTT. Learn which factors sit in which arm.</p>
<ul><li>Most factors are made in the <b>liver</b>, circulate as inactive enzymes (zymogens, mostly serine proteases) and are named by Roman numerals; "a" = activated (VIIa).</li>
<li><b>V and VIII</b> are not enzymes: once activated they are <span class="k">cofactors</span> that speed up the enzyme next to them.</li>
<li><span class="k">Vitamin K–dependent: II, VII, IX, X, and proteins C and S</span>.</li>
<li>Every complex assembles on a <b>phospholipid surface with calcium</b> (Ca + PL on the diagram): normally the activated platelet, so clotting doesn't happen in free-flowing blood.</li></ul>
<table class="tbl"><tr><th></th><th>Extrinsic pathway</th><th>Intrinsic pathway</th></tr>
<tr><td>Started by</td><td><b>Tissue factor</b> (on subendothelial cells and damaged endothelium) binding VIIa</td><td>Contact system: XII, prekallikrein, HMWK; and thrombin activating XI directly</td></tr>
<tr><td>Factors</td><td><span class="k">VII</span></td><td><span class="k">XII, XI, IX, VIII</span></td></tr>
<tr><td>Its "Xase" (activates X)</td><td>Extrinsic Xase = TF + VIIa</td><td>Intrinsic Xase = IXa + VIIIa</td></tr>
<tr><td>Lab test</td><td>PT / INR</td><td>aPTT</td></tr></table>
<p><b>Common pathway</b>: both Xases make <b>Xa</b>. Xa + Va (+ Ca, PL) = the <b>prothrombinase</b> complex, which turns prothrombin (II) into thrombin (IIa). Thrombin cuts fibrinogen (I) into fibrin monomers, and <span class="k"><b>XIIIa</b> cross-links them into a stable fibrin polymer</span>.</p>
<p class="flow">X → Xa (+Va) → prothrombin → thrombin → fibrinogen → fibrin → (XIIIa) cross-linked fibrin</p>
<p><b>The cascade isn't really a cascade.</b> In the body, TF–VIIa makes a small burst of thrombin (initiation). That thrombin activates V, VIII, XI and platelets (amplification), and the big thrombin burst then comes from the intrinsic Xase on the platelet surface (propagation). That's <b>why hemophiliacs bleed</b> even though their extrinsic pathway is intact: TF–VIIa is quickly shut off by TFPI, so sustained thrombin generation depends on IXa/VIIIa.</p>
`},
{t:"The brakes: natural anticoagulants", lo:[2,3], y:"H", h:`
<p class="why">Losing a brake causes clots (inherited thrombophilias), and the main injectable anticoagulant (heparin) works by boosting one of these brakes.</p>
<table class="tbl"><tr><th>Brake</th><th>What it blocks</th><th>Stage it stops</th></tr>
<tr><td><span class="k">TFPI</span> (tissue factor pathway inhibitor)</td><td>The extrinsic Xase (TF–VIIa)</td><td>Initiation</td></tr>
<tr><td><span class="k">Protein C + protein S</span></td><td>Thrombin bound to <b>thrombomodulin</b> on endothelium activates protein C; activated protein C, with its cofactor protein S, destroys <b>Va and VIIIa</b></td><td>Amplification (no more thrombin made)</td></tr>
<tr><td><span class="k">Antithrombin</span> (formerly ATIII)</td><td>Mainly <b>thrombin (IIa)</b>, also Xa, IXa, XIa, XIIa. Speeded up by heparan sulfate on endothelium</td><td>Thrombin already made</td></tr></table>
<p>Heparins act by binding antithrombin and accelerating it, and warfarin also lowers proteins C and S (see Pharmacology and Reversal of Anticoagulants). Inherited deficiency of protein C, protein S or antithrombin causes venous thrombosis (see Management of VTE).</p>
`},
{t:"Fibrinolysis: removing the clot", lo:[3], y:"H", h:`
<p class="why">This system produces D-dimer, the test you'll order for every suspected DVT or PE, and it is what thrombolytic and antifibrinolytic drugs target.</p>
<p class="flow">Plasminogen → (<b>tPA</b>, also uPA) → <b>plasmin</b> → cuts cross-linked fibrin → fibrin degradation products, including <b>D-dimer</b></p>
<ul><li><span class="k">tPA</span> (tissue plasminogen activator) works best on fibrin: plasminogen and tPA both bind to lysine sites on fibrin, so plasmin is made right on the clot.</li>
<li><span class="k">D-dimer</span> is the fragment left when plasmin breaks fibrin that XIIIa has cross-linked. It means a clot was formed and broken down somewhere.</li>
<li>Three regulators: <b>PAI-1</b> inhibits tPA; <b>α2-antiplasmin</b> binds and inactivates plasmin; <b>TAFI</b> (thrombin-activatable fibrinolysis inhibitor) protects fibrin from plasmin.</li></ul>
<p><b>Drugs</b>: thrombolytics are plasminogen activators (recombinant tPA), used to dissolve a dangerous clot. <b>Tranexamic acid</b> does the reverse: it blocks the lysine binding of plasminogen, so the clot is protected (used in massive bleeding, mucosal bleeding).</p>
`},
{t:"Why we need to know this: bleeding vs clotting", lo:[1,2], y:"H", h:`
<p class="why">This map links the physiology to every disease in the rest of the week.</p>
<div class="cmp"><div><h5>Bleeding disorders</h5><ul><li><b>Acquired</b>: <span class="k">vitamin K deficiency, liver disease, DIC</span>, anticoagulants, antiplatelets, thrombocytopenia</li><li><b>Congenital</b>: von Willebrand disease, hemophilia, dysfibrinogenemia, platelet function defects</li></ul></div>
<div><h5>Thrombotic disorders</h5><ul><li><b>Acquired</b>: surgery/immobility, pregnancy/puerperium, cancer, hormone therapy, obesity, smoking, <span class="k">antiphospholipid antibodies</span></li><li><b>Inherited</b>: <span class="k">factor V Leiden</span>, prothrombin gene variant, antithrombin, protein C or protein S deficiency</li></ul></div></div>
<p>Too little of a procoagulant (or too much brake or fibrinolysis) → bleeding. Too little brake (or too much procoagulant) → thrombosis.</p>
`}
],
rr:["4 steps: transient vasoconstriction → platelet plug (primary) → tissue factor starts coagulation, thrombin makes fibrin (secondary) → permanent plug kept local by counter-regulation.","Platelets: 150–400 × 10⁹/L, ~10-day life, 30% in spleen, from megakaryocytes (TPO from liver), no nucleus. Alpha granules = fibrinogen, vWF, V, VIII; dense granules = ADP, Ca, serotonin.","Adhesion: collagen–vWF → GP Ib/IX/V. Aggregation: GP IIb/IIIa + fibrinogen. Activation flips phosphatidylserine out = procoagulant surface.","TxA2: arachidonic acid → COX → TxA2 (aggregation, vasoconstriction). Aspirin = COX; clopidogrel = P2Y12 (ADP); abciximab = IIb/IIIa.","Glanzmann = IIb/IIIa defect; Bernard-Soulier = Ib/IX/V; gray platelet = alpha granules. All mucocutaneous bleeding.","Extrinsic: TF + VII (PT/INR). Intrinsic: XII, XI, IX, VIII (aPTT). Common: X, V, II, fibrinogen → XIIIa cross-links. V and VIII are cofactors. Vit K: II, VII, IX, X, C, S.","Brakes: TFPI (TF–VIIa), protein C/S (Va, VIIIa), antithrombin (IIa, Xa…; heparin boosts it).","Fibrinolysis: tPA turns plasminogen → plasmin → D-dimer. Inhibitors PAI-1, α2-antiplasmin, TAFI. Tranexamic acid blocks it."],
cards:[["Three components of hemostasis?","Endothelium, platelets, coagulation proteins."],["What is primary vs secondary hemostasis?","Primary = platelet plug. Secondary = coagulation cascade making a fibrin clot."],["Normal platelet count and lifespan?","150–400 × 10⁹/L; up to 10 days."],["What fraction of platelets sits in the spleen?","About 30%."],["Main hormone driving platelet production, and where it's made?","Thrombopoietin, mainly in the liver."],["Contents of alpha granules?","Fibrinogen, vWF, factors V, VIII, XI, XIII, HMWK, PAI-1."],["Contents of dense (delta) granules?","ADP, ATP, calcium, serotonin, histamine, epinephrine."],["Platelet receptor for collagen-bound vWF (adhesion)?","GP Ib/IX/V"],["Platelet receptor for aggregation, and its bridge molecule?","GP IIb/IIIa, using fibrinogen (and vWF)."],["Enzyme aspirin inhibits?","Cyclooxygenase (irreversibly), so no thromboxane A2."],["Target of clopidogrel? Of abciximab?","Clopidogrel: P2Y12 ADP receptor. Abciximab: GP IIb/IIIa."],["Glanzmann thrombasthenia vs Bernard-Soulier?","Glanzmann = GP IIb/IIIa defect (aggregation). Bernard-Soulier = GP Ib/IX/V defect (adhesion)."],["Two effects of thromboxane A2 vs prostacyclin?","TxA2: platelet aggregation + vasoconstriction. PGI2: inhibits aggregation + vasodilation."],["Which coagulation factors are cofactors rather than enzymes?","V and VIII"],["Vitamin K–dependent proteins?","Factors II, VII, IX, X and proteins C and S."],["Factors in the intrinsic pathway?","XII, XI, IX, VIII"],["What is the prothrombinase complex?","Xa + Va on phospholipid with calcium; converts prothrombin to thrombin."],["Which factor cross-links fibrin?","Factor XIIIa"],["Why do hemophiliacs bleed if the extrinsic pathway is intact?","TF–VIIa is quickly shut off by TFPI; sustained thrombin generation needs IXa/VIIIa (intrinsic Xase) on platelets."],["What does activated protein C (with protein S) inactivate?","Factors Va and VIIIa."],["Main targets of antithrombin?","Thrombin (IIa) mainly, also Xa, IXa, XIa, XIIa."],["What does TFPI inhibit?","The TF–VIIa complex (extrinsic Xase)."],["Enzyme that converts plasminogen to plasmin?","Tissue plasminogen activator (tPA); also uPA."],["What is D-dimer?","A breakdown product of cross-linked fibrin made by plasmin."],["Three inhibitors of fibrinolysis?","PAI-1 (inhibits tPA), α2-antiplasmin (inhibits plasmin), TAFI."]]}
]},
{name:"2 · The bleeding patient", lectures:[
{id:"w10-massive", title:"Approach to the Massively Bleeding Patient (Online Lab)", who:"Drs. Ziad Solh, Ian Chin-Yee, Cyrus Hsia & Nikhil Sangle", y:3, mins:12,
big:"Stabilise first, then stop the bleeding while replacing what's being lost: each blood product carries specific components, with its own storage, indications and risks, and a massive transfusion protocol delivers them fast while you reverse anticoagulants and fix the source.",
los:["Describe an approach to bleeding","List causes of primary and/or secondary hemostatic problems","List the coagulation factors in the intrinsic, extrinsic and common pathways in the classic coagulation cascade","List two ways a massive transfusion protocol (MTP) is guided","Describe the elements of informed consent","Describe blood group, antibody screen and crossmatch","List the indications for red cell, platelet and plasma transfusions","List the infectious and non-infectious risks of blood transfusions","Describe the contents and storage of blood and blood products"],
secs:[
{t:"Approach to bleeding", lo:[1,2,3], y:"H", h:`
<p class="why">A crashing patient gets ABCs before any work-up. The work-up comes third.</p>
<ol class="steps"><li><b>Stabilise</b>: Airway, Breathing, Circulation (blood volume). Get IV access.</li>
<li><b>Deal with the bleeding</b>: find and stop the source; keep up blood components (sometimes this comes first).</li>
<li><b>Work up the cause</b>.</li></ol>
<table class="tbl"><tr><th>Level</th><th>What it is</th><th>Needs</th></tr>
<tr><td><b>Primary</b> hemostasis</td><td>The platelet plug</td><td>Enough functioning platelets and an intact vessel wall</td></tr>
<tr><td><b>Secondary</b></td><td>The fibrin clot</td><td>Functioning clotting factors</td></tr>
<tr><td><b>Tertiary</b></td><td>Clot stabilisation</td><td>Cross-linking of fibrin strands (all you need to know)</td></tr></table>
<p><b>Characterise the bleed</b>: spontaneous or after injury (trauma or surgery suggests an anatomical bleed)? <span class="k">Superficial/mucosal → primary</span> problem; <span class="k">deep (muscle, joint, abdomen) → secondary</span>. Petechiae, purpura, bruising? Severity? Personal and family history (VWD, hemophilia A/B), medications (antiplatelets, anticoagulants), liver or kidney disease, DIC, vitamin K deficiency.</p>
<p><b>Initial labs</b>: CBC (platelet count) plus <b>INR and PTT</b>, which are not part of the CBC.</p>
<table class="tbl"><tr><th>Pathway</th><th>Factors</th><th>Test</th></tr>
<tr><td>Intrinsic</td><td>XII, XI, IX, VIII</td><td>aPTT</td></tr>
<tr><td>Extrinsic</td><td>VII</td><td>PT (INR)</td></tr>
<tr><td>Common</td><td>X, V, II, fibrinogen</td><td>Both</td></tr></table>
<p class="small">The lab's answer key writes "fibrinogen (factor II)"; fibrinogen is factor I and prothrombin is factor II.</p>
`},
{t:"Blood bank tests and informed consent", lo:[5,6], y:"H", h:`
<p class="why">Three tests and a signature stand between the order and the bag. You'll be asked to define each one.</p>
<table class="tbl"><tr><th>Test</th><th>What it does</th></tr>
<tr><td><b>Blood group</b></td><td>Determines the patient's <b>ABO</b> and <b>RhD</b> type, to choose the donor group. <span class="k">Group O RhD-negative red cells are the "universal donor"</span>.</td></tr>
<tr><td><b>Antibody screen</b></td><td>Looks for antibodies in the patient's plasma against red cell antigens (formed after <b>transfusion or pregnancy</b>). They can cause acute or delayed hemolysis, so units must be matched to them.</td></tr>
<tr><td><b>Crossmatch</b></td><td>Recipient–donor compatibility test: makes sure the <span class="k">patient's plasma doesn't agglutinate the donor red cells</span>.</td></tr></table>
<p><b>Informed consent</b> before any transfusion: <span class="k">written</span>, after explaining the <span class="k">alternatives, risks and benefits</span>, from a <b>capable</b> patient (understands the reason, alternatives, risks and benefits, and appreciates the consequences of their decision), and <b>documented</b>.</p>
<p class="flow">Is it indicated? → informed consent → group and screen + crossmatch → transfuse</p>
<p class="small">The blood bank makes sure the right product goes to the right patient; nursing makes sure of it again at the bedside.</p>
`},
{t:"Red cells, platelets and plasma", lo:[7,9], y:"H", h:`
<p class="why">Transfusion thresholds and storage facts are classic short-answer and MCQ material.</p>
<table class="tbl"><tr><th></th><th>Red cells (packed RBC)</th><th>Platelets</th><th>Plasma (FP / FFP)</th></tr>
<tr><td>Contents</td><td>~300 mL: 160 mL red cells, 30 mL plasma, 110 mL SAGM preservative. 57 ± 16 g Hb. <span class="k">1 unit raises Hb ~10 g/L</span></td><td>300–350 mL (10 mL/kg); 1 dose ≈ 350 × 10⁹ platelets: buffy-coat platelets from 4 units in 70 mL of male plasma</td><td>250–300 mL; all coagulation factors; 400–900 mg fibrinogen per unit</td></tr>
<tr><td>Storage</td><td><span class="k">4 °C, up to 42 days</span></td><td><span class="k">20–24 °C (room temp), constant slow mixing, up to 7 days</span></td><td><span class="k">−18 °C, up to 1 year</span>; thawing takes ~20 min</td></tr>
<tr><td>Transfuse when</td><td><b>Hb &lt;70 g/L</b> or symptomatic anemia; Hb 70–90 with cardiac ischemia risk; massive bleeding</td><td><b>&lt;10 × 10⁹/L</b>; bleeding; invasive surgery with &lt;50; neurosurgery with &lt;100; massive bleeding</td><td>Bleeding or surgery with liver disease, DIC or dilutional coagulopathy and <b>INR ≥1.8</b>; massive transfusion with INR ≥1.8 (or bleeding too fast to wait); single-factor deficiency with no concentrate; plasma exchange for TTP</td></tr>
<tr><td>Don't give</td><td>Refusal (document); not indicated</td><td>Refusal; not indicated; <span class="k">TTP and HIT</span> (fuels more thrombosis)</td><td>–</td></tr>
<tr><td>Alternatives</td><td>None good. If blood refused: EPO, iron, B12, folate</td><td>None good. In ITP: steroids, IVIg, TPO agonists</td><td>Factor concentrates where available</td></tr></table>
<p>In <b>ITP</b>, give platelets only for emergency bleeding with a count &lt;10. "Massive transfusion" for plasma = expecting <b>&gt;10 RBC units in 24 h</b>, or bleeding at more than 4 units per hour.</p>
<p class="small">Frozen plasma is frozen within 24 h of collection, fresh frozen plasma within 8 h; the course treats them as the same. Some centres with many MTP activations keep thawed plasma in the fridge so it's ready immediately.</p>
`},
{t:"Cryoprecipitate, fibrinogen concentrate and PCC", lo:[7,9], y:"H", h:`
<p class="why">These are the targeted products: fibrinogen when it's low, and PCC to reverse warfarin.</p>
<table class="tbl"><tr><th>Product</th><th>Contains</th><th>Storage</th><th>Use</th></tr>
<tr><td><b>Cryoprecipitate</b></td><td><span class="k">Fibrinogen, factor VIII, factor XIII, vWF</span>. ~10 mL per unit, usually 10 units pooled; ≥150 mg fibrinogen per unit, ~4 g per 10 units</td><td>−18 °C, 1 year</td><td>Replace fibrinogen (e.g. fibrinogen 0.8 g/L in a massive bleed)</td></tr>
<tr><td><b>Fibrinogen concentrate</b></td><td>Lyophilised fibrinogen, virus-inactivated, small volume</td><td>Room temp, up to 5 years</td><td>Bleeding in congenital fibrinogen deficiency; fibrinogen replacement</td></tr>
<tr><td><b>Prothrombin complex concentrate (PCC)</b> (Octaplex, Beriplex)</td><td><span class="k">Vitamin K–dependent factors II, VII, IX, X</span>, virus-inactivated</td><td>2–25 °C, up to 5 years</td><td><span class="k">Urgent warfarin reversal</span> or vitamin K deficiency with bleeding or an emergency procedure</td></tr></table>
<p>Always give <b>vitamin K (2–10 mg IV)</b> with PCC, because PCC wears off in hours and the INR rebounds unless the liver can make its own factors again.</p>
<p class="small">Plasma also replaces fibrinogen but the volume is too large for some patients.</p>
`},
{t:"Risks of transfusion", lo:[8], y:"H", h:`
<p class="why">"Name five infectious risks" is in the lab's own concept check.</p>
<p><b>Infectious</b> (donors are screened for all of these): <span class="k">HIV 1 and 2, hepatitis B and C, HTLV I and II, West Nile virus</span> (seasonal), syphilis, <span class="k">bacterial contamination</span>, Chagas disease (at-risk donors only).</p>
<table class="tbl"><tr><th>Approximate risk</th><th>Event</th></tr>
<tr><td>1 in 200,000</td><td>Death from bacterial sepsis per pool of platelets</td></tr>
<tr><td>1 in 250,000</td><td>Symptomatic bacterial sepsis per RBC unit</td></tr>
<tr><td>&lt;1 in 1,000,000</td><td>West Nile virus</td></tr>
<tr><td>1 in 7,500,000</td><td>Hepatitis B</td></tr>
<tr><td>1 in 13,000,000</td><td>Hepatitis C</td></tr>
<tr><td>1 in 21,000,000</td><td>HIV</td></tr></table>
<p class="small">Bacteria are the biggest infectious risk, worst with platelets because they're stored warm.</p>
<p><b>Non-infectious</b>, sorted by how they present:</p>
<table class="tbl"><tr><th>Presentation</th><th>Possible reactions</th></tr>
<tr><td>Fever</td><td>Bacterial sepsis/contamination, acute hemolytic reaction, febrile non-hemolytic reaction (FNHTR)</td></tr>
<tr><td>Dyspnea</td><td><span class="k">TRALI</span> (transfusion-related acute lung injury), <span class="k">TACO</span> (circulatory overload)</td></tr>
<tr><td>Urticaria / allergy</td><td>Minor allergic reaction (hives), anaphylaxis</td></tr>
<tr><td>Hypotension</td><td>Bradykinin-mediated hypotension</td></tr>
<tr><td>Hemolysis</td><td>Acute hemolytic reaction, delayed hemolytic reaction, hemolysis not due to alloantibodies</td></tr>
<tr><td>Cytopenias</td><td>Transfusion-associated GVHD, post-transfusion purpura, alloimmune thrombocytopenia or neutropenia</td></tr></table>
`},
{t:"The warfarin bleed and the massive transfusion protocol", lo:[1,4,7], y:"H", h:`
<p class="why">This case is the template for the vignette: anticoagulated, bleeding, hypotensive. Know the steps in order.</p>
<div class="case">74-year-old man on <b>warfarin</b> for atrial fibrillation, major rectal bleed, BP 90/54, HR 122. Hb 56 g/L, platelets 400, <b>INR 8.0</b>, PTT 29 s → a <b>secondary</b> hemostatic problem (warfarin lowers II, VII, IX, X).</div>
<ol class="steps"><li>ABCs, IV access, activate the <b>massive hemorrhage / transfusion protocol</b>; send CBC, INR, PTT, fibrinogen, group and screen, crossmatch.</li>
<li>Group unknown → <span class="k">group O red cells</span>: <b>O-negative for females &lt;45</b> (to avoid sensitising a future pregnancy and hemolytic disease of the fetus and newborn); O-positive for males and females &gt;45. Switch to group-specific once known.</li>
<li>Plasma: <span class="k">group AB plasma</span> until the group is known (A plasma is also an option).</li>
<li><b>Reverse warfarin</b>: <span class="k">PCC + vitamin K</span>.</li>
<li>Fix the source (surgery, endoscopy).</li></ol>
<p><b>MTP</b>: rapid transfusion of red cells, platelets and plasma (no whole blood in Canada), plus fixing whatever worsens bleeding, e.g. reversing anticoagulants. It is guided in <b>two ways</b>:</p>
<div class="cmp"><div><h5>1. Protocol-based</h5><ul><li>Fixed packs of red cells, platelets and plasma</li><li>Fastest: use <b>early</b>, while bleeding is rapid</li><li>Consider fibrinogen and <b>tranexamic acid</b> early</li></ul></div><div><h5>2. Lab test-based</h5><ul><li>INR, PTT, fibrinogen guide what's still needed</li><li>Use once bleeding <b>slows</b> (turnaround time matters)</li><li>Point-of-care viscoelastic tests (ROTEM, TEG) are faster</li></ul></div></div>
<p>Outcome: he got 24 RBC, 24 plasma, 6 platelet units, 10 cryo, 3000 units of PCC and 2 g tranexamic acid; bleeding stopped once the surgeon resected the bleeding colon.</p>
<p><b>On a DOAC instead?</b> Dabigatran (direct thrombin inhibitor) → <span class="k">idarucizumab</span> (monoclonal antibody, expensive, emergencies only). Apixaban (anti-Xa) → the lab says no good antidote: PCC has been used, and andexanet alfa was being studied.</p>
<p class="small">The anticoagulant pharmacology lecture lists andexanet as approved (ANNEXA trials) for reversing Xa inhibitors. Availability varies; PCC is the usual fallback.</p>
`}
],
rr:["Bleeding: ABCs first → stop the bleed and replace components → work up the cause. Mucosal = primary (platelets); deep = secondary (factors).","Group = ABO + RhD; antibody screen = alloantibodies (from transfusion/pregnancy); crossmatch = patient plasma vs donor cells. Consent: written, alternatives/risks/benefits, capable, documented.","RBC: 4 °C, 42 d, 1 unit ≈ +10 g/L; give if Hb <70 (70–90 with cardiac risk). Platelets: 20–24 °C with mixing, 7 d; give if <10, <50 for surgery, <100 neurosurgery; avoid in TTP and HIT.","Plasma: −18 °C, 1 y, thaw 20 min; give for bleeding/surgery with INR ≥1.8 (liver disease, DIC, massive transfusion), TTP exchange.","Cryo: fibrinogen, VIII, XIII, vWF (10 units ≈ 4 g fibrinogen). PCC: II, VII, IX, X → warfarin reversal, always with IV vitamin K.","Infectious risks: HIV, HBV, HCV, HTLV, West Nile, syphilis, bacteria (commonest, platelets), Chagas. Non-infectious: FNHTR, hemolysis, TRALI, TACO, allergy, TA-GVHD, PTP.","Unknown group: O red cells (O-neg if female <45), AB plasma. MTP guided by protocol (fast, early) or labs (INR/PTT/fibrinogen, ROTEM/TEG) + early TXA + source control.","Dabigatran → idarucizumab. Xa inhibitors → andexanet (or PCC)."],
cards:[["Three steps in the approach to a bleeding patient?","Stabilise (ABCs), deal with the bleeding, work up the cause."],["Mucosal bleeding suggests which hemostatic level? Deep bleeding?","Mucosal = primary (platelets/vessel). Deep (joints, muscle) = secondary (clotting factors)."],["What is the antibody screen?","Test for antibodies in patient plasma against red cell antigens (from prior transfusion or pregnancy)."],["What is a crossmatch?","Checks that patient plasma doesn't agglutinate the donor red cells."],["Elements of informed consent for transfusion?","Written; alternatives, risks and benefits explained; capable patient; documented."],["Red cell storage temperature and shelf life?","4 °C, up to 42 days."],["How much does one RBC unit raise Hb?","About 10 g/L."],["Hb threshold for red cell transfusion?","<70 g/L or symptomatic; 70–90 if at risk of cardiac ischemia; massive bleeding."],["Platelet storage?","20–24 °C with constant gentle mixing, up to 7 days."],["Platelet transfusion thresholds?","<10; bleeding; <50 for invasive surgery; <100 for neurosurgery."],["Two contraindications to platelet transfusion?","TTP and HIT (risk of more thrombosis)."],["Plasma storage and thaw time?","−18 °C up to 1 year; thawing takes about 20 minutes."],["INR threshold for plasma in bleeding liver disease or DIC?","INR ≥1.8"],["Contents of cryoprecipitate?","Fibrinogen, factor VIII, factor XIII, von Willebrand factor."],["Contents of PCC?","Vitamin K–dependent factors II, VII, IX, X."],["Why give vitamin K with PCC?","To prevent rebound coagulopathy when PCC wears off."],["Five infectious risks of transfusion?","Any of: HIV, hepatitis B, hepatitis C, HTLV, West Nile virus, syphilis, bacterial contamination, Chagas."],["Two causes of dyspnea after transfusion?","TRALI and TACO."],["Unknown blood group: which red cells for a 30-year-old woman?","O-negative (to prevent future hemolytic disease of the fetus and newborn)."],["Unknown blood group: which plasma?","AB plasma (A plasma also an option)."],["Two ways a massive transfusion protocol is guided?","Protocol-based (fixed ratios, fast, early) and lab test-based (INR, PTT, fibrinogen, ROTEM/TEG)."],["Best reversal for massive bleeding on warfarin?","PCC plus vitamin K."],["Antidote for dabigatran?","Idarucizumab"],["Antifibrinolytic given early in massive hemorrhage?","Tranexamic acid"]]},

{id:"w10-coagadult", title:"Approach to Coagulopathy in Adults", who:"Dr. Chai W. Phua", y:3, mins:11,
big:"The bleeding history decides whether to investigate; the type of bleeding says platelet versus factor problem; and the pattern of INR, aPTT, TT and fibrinogen (plus a mixing study) narrows the factor problem to a short list.",
los:["List and interpret critical clinical findings from the history and physical examination that differentiate disorders of hemostasis","Define the laboratory tests INR, aPTT and TT","List the coagulation factors analysed by INR, aPTT and TT","Discuss the differential diagnosis in adults with isolated or combined abnormalities of INR and aPTT"],
secs:[
{t:"The bleeding history: is this abnormal?", lo:[1], y:"H", h:`
<p class="why">Bleeding symptoms are common in healthy people. The history decides who needs a work-up, and a normal bleeding score is reassuring.</p>
<p>In healthy people: menorrhagia 17–44%, epistaxis 5–11%, gum bleeding 7–37%, post-partum bleeding 3–23%. So ask about details that make bleeding abnormal:</p>
<ul><li>Every surgical challenge, <b>including deliveries</b> and dental extractions; transfusions, iron deficiency, return to the OR</li>
<li>Menstrual history: pad changes more often than every 2 h on heavy days, large clots, flooding</li>
<li>Type (mucosal?), provoked vs spontaneous, <b>delayed bleeding (&gt;20 min after the injury)</b></li>
<li>Family history and inheritance pattern; comorbidities (renal failure, DIC, vitamin K deficiency); medications (antiplatelets, anticoagulants)</li></ul>
<p><b>Bleeding assessment tools (BATs)</b> such as the <span class="k">ISTH-BAT</span> (and the condensed MCMDM-1 VWD questionnaire) score symptoms to improve diagnostic accuracy, describe severity and help communication. A <span class="k">normal bleeding score essentially rules out a mild bleeding disorder</span> (sensitivity and negative predictive value ≈99%). ISTH-BAT normal is <b>&lt;6</b>.</p>
<p class="small">Limitations: they don't describe severe disorders well, can't capture change over time, usually need an expert to administer, and were mostly studied in English.</p>
<div class="case">32-year-old woman before hernia surgery: menorrhagia, post-partum bleed, bleeding after a dental extraction needing sutures, lifelong epistaxis affecting daily life, minor wounds bleeding &gt;20 min. ISTH-BAT = 8 → abnormal; investigate before surgery.</div>
<p>At first presentation <b>as adults</b>, the likely causes are: mild–moderate congenital disorders (VWD, hemophilia, platelet disorders), congenital deficiencies whose lab results don't match the bleeding (FVII, FXI), and <b>acquired</b> disorders (acquired hemophilia A, acquired VWD, acquired platelet disorders).</p>
`},
{t:"Physical exam: platelet plug vs fibrin clot", lo:[1], y:"H", h:`
<p class="why">The type of bleed points you to the right half of hemostasis before any test is back.</p>
<table class="tbl"><tr><th></th><th>Primary (platelet plug)</th><th>Secondary (fibrin clot)</th></tr>
<tr><td>Site</td><td><span class="k">Mucocutaneous</span>: mouth, nose, uterus, skin</td><td><span class="k">Deep</span>: muscles, joints, excessive bleeding after trauma</td></tr>
<tr><td>Lesions</td><td>Petechiae, wet purpura, ecchymoses</td><td>Hematomas, hemarthroses</td></tr>
<tr><td>Onset after injury</td><td>Often immediate</td><td>Less immediate (delayed)</td></tr></table>
<p><span class="k"><b>Petechiae</b> = pinpoint, non-blanching, &lt;2 mm. <b>Purpura</b> = 3–5 mm. <b>Ecchymoses</b> = common bruise, &gt;5 mm.</span> <span class="k">"Wet" purpura</span> (blood blisters in the mouth) is a sinister sign associated with intracranial hemorrhage.</p>
<p>Also look for: <b>temperature</b> (hypothermia worsens bleeding); localized (surgical cause?) vs systemic bleeding; signs of internal bleeding (peritoneal signs, flank hematoma = retroperitoneal bleed); hepatosplenomegaly (lymphoproliferative disorders).</p>
`},
{t:"Differential diagnosis of bleeding", lo:[4], y:"M", h:`
<p class="why">A framework for the "list causes" question.</p>
<div class="cmp"><div><h5>Primary hemostasis</h5><ul><li><b>Low platelets</b>: ↓ marrow production, ↑ destruction (ITP), sequestration</li><li><b>Dysfunctional plug</b>: inherited/acquired platelet disorders, VWD; drugs (antiplatelets); kidney disease (uremia)</li><li><b>Vessels</b>: connective tissue disease (Ehlers-Danlos), hereditary hemorrhagic telangiectasia</li></ul></div>
<div><h5>Secondary hemostasis</h5><ul><li><b>Hereditary</b>: hemophilia A or B; deficiency of II, V, X, XI, VII; VWD (low VIII); fibrinogen deficiency or dysfunction</li><li><b>Acquired</b>: factor inhibitors (mostly acquired hemophilia A), anticoagulants, DIC, hypocalcemia</li></ul></div></div>
<p><b>Hyperfibrinolysis</b> (clot breaks down too fast): FXIII deficiency/dysfunction, PAI-1 deficiency, α2-antiplasmin deficiency.</p>
`},
{t:"The coagulation tests: PT/INR, aPTT, TT, fibrinogen", lo:[2,3], y:"H", h:`
<p class="why">You must be able to say which factors each test covers. That's the whole basis of interpreting them.</p>
<table class="tbl"><tr><th>Test</th><th>How it's done</th><th>Normal (slide)</th><th>Factors it tests</th></tr>
<tr><td><b>PT</b> (prothrombin time) / <b>INR</b></td><td>Plasma + thromboplastin (tissue factor) + calcium; time to clot</td><td>9–15 s</td><td><span class="k">VII</span> + common (X, V, II, fibrinogen)</td></tr>
<tr><td><b>aPTT</b> (activated partial thromboplastin time)</td><td>Plasma + contact activator + phospholipid, then CaCl₂</td><td>25–35 s</td><td><span class="k">XII, XI, IX, VIII</span> + common</td></tr>
<tr><td><b>TT</b> (thrombin time)</td><td>Thrombin added to diluted plasma</td><td>–</td><td><span class="k">Fibrinogen → fibrin</span> only</td></tr>
<tr><td><b>Fibrinogen</b> (activity)</td><td>A TT read off a calibration curve made with a known fibrinogen standard</td><td>–</td><td>Fibrinogen level</td></tr></table>
<p>The <b>INR</b> is a standardised PT (it corrects for differences between labs' reagents), originally to monitor warfarin.</p>
<div class="mn"><b>Memory line:</b> PTT = <b>12 → 11 → 9 → 8</b>. INR/PT = <b>7</b>. Both = <b>10, 5, 2, 1</b>. Vitamin K–dependent: II, VII, IX, X (and C, S), so warfarin raises the INR first (VII has the shortest half-life).</div>
<p><b>Cautions</b>: the needle itself starts hemostasis, so a poorly drawn sample gives false results ("garbage in, garbage out"). And <span class="k">abnormal tests don't always mean bleeding risk</span>: mild elevations (1.2–2.0× normal) didn't predict bleeding with procedures, and in chronic liver disease pro- and anticoagulants fall together ("rebalanced hemostasis"). Order tests only when clinically indicated.</p>
`},
{t:"Interpreting the pattern (and the mixing study)", lo:[4], y:"H", h:`
<p class="why">The highest-yield table in the lecture: given an INR and PTT, produce the differential.</p>
<table class="tbl"><tr><th>Pattern</th><th>Think</th></tr>
<tr><td><b>Isolated ↑ PTT</b></td><td><span class="k">Heparin</span>, <span class="k">lupus anticoagulant</span>, severe VWD (low VIII), single deficiency or inhibitor of <b>VIII, IX, XI, XII</b></td></tr>
<tr><td><b>Isolated ↑ INR</b></td><td><span class="k">Liver disease, warfarin, vitamin K deficiency</span>, single deficiency or inhibitor of <b>VII</b></td></tr>
<tr><td><b>↑ INR and ↑ PTT</b></td><td>Multiple factor deficiencies (<b>DIC, severe liver disease, severe vitamin K deficiency/warfarin</b>), high-dose heparin, new anticoagulants (DOACs), single deficiency or inhibitor of <b>X, V, II, I</b></td></tr>
<tr><td><b>Normal INR and PTT</b> but bleeding</td><td>Platelet disorders (thrombocytopenia, inherited or acquired dysfunction, antiplatelet drugs, kidney disease), VWD with normal FVIII, <span class="k">FXIII deficiency</span>, hyperfibrinolysis, abnormal vessels, very mild factor deficiency</td></tr></table>
<p><b>Mixing study</b>: mix patient plasma 1:1 with normal plasma, repeat the PTT.</p>
<div class="cmp"><div><h5>PTT corrects</h5><ul><li>The normal plasma supplied the missing factor → <span class="k">factor deficiency</span></li></ul></div><div><h5>PTT does not correct</h5><ul><li>Something in the patient's plasma blocks clotting → <span class="k">inhibitor</span>: lupus anticoagulant or a factor inhibitor</li></ul></div></div>
<div class="case">The 32-year-old's CBC (platelets 280), INR 1.2, PTT 29 s and fibrinogen 2.2 were all normal → think of the normal-INR/PTT list. Platelet function testing showed an <b>inherited platelet dysfunction</b>; she was given <b>DDAVP</b> before surgery.</div>
<p>Further tests are chosen by the pattern: specific factor levels and inhibitor testing, VWD panel (VWF activity, VWF antigen, FVIII), FXIII assay, fibrinolytic assays, platelet aggregometry. Also check liver and renal function, calcium, pH and blood group.</p>
`},
{t:"Acquired hemophilia A", lo:[4], y:"H", h:`
<p class="why">The classic adult "isolated PTT that doesn't correct" vignette: an older person with no bleeding history who suddenly bleeds into skin and muscle.</p>
<ul><li><b>Autoantibody against factor VIII</b> in someone with no previous FVIII deficiency. The <span class="k">most common acquired inhibitor</span> of a coagulation factor; 1.48 per million per year; mostly older adults. Diagnosis is often delayed, and a delay can be fatal.</li>
<li>Bleeding: mostly <b>skin/subcutaneous (81%) and muscle (45%)</b>; GI, GU, retroperitoneal less often. <b>Joint bleeds are uncommon</b> (7%), unlike congenital hemophilia. About 9% fatal.</li>
<li>Causes: <span class="k">idiopathic (50%)</span>, malignancy (lymphoproliferative such as CLL; adenocarcinoma of prostate, lung), postpartum, autoimmune disease, drugs, skin disorders.</li>
<li>Labs: <span class="k">isolated prolonged PTT that does not correct on mixing</span>, low FVIII activity, measurable inhibitor titre in Bethesda units (Bethesda assay).</li></ul>
<table class="tbl"><tr><th>Goal</th><th>How</th></tr>
<tr><td>Stop the bleed</td><td><b>Bypassing agents</b>: recombinant FVIIa, FEIBA (factor eight inhibitor bypassing activity); porcine recombinant FVIII; rarely recombinant human FVIII or DDAVP</td></tr>
<tr><td>Avoid iatrogenic bleeding</td><td>No unnecessary procedures or IM injections</td></tr>
<tr><td>Remove the autoantibody</td><td>Immunosuppression: steroids, cyclophosphamide, rituximab</td></tr>
<tr><td>Treat the cause</td><td>Look for and treat the underlying disease</td></tr></table>
`},
{t:"How common are inherited bleeding disorders?", lo:[4], y:"L", h:`
<table class="tbl"><tr><th>Disorder</th><th>Estimated prevalence</th></tr>
<tr><td>Von Willebrand disease</td><td>1 in 8,500 to 1 in 50,000 (symptomatic)</td></tr>
<tr><td>Hemophilia A (FVIII)</td><td>1 in 6,000</td></tr>
<tr><td>Hemophilia B (FIX)</td><td>1 in 30,000</td></tr>
<tr><td>FVII deficiency</td><td>1 in 300,000</td></tr>
<tr><td>FX deficiency</td><td>1 in 500,000</td></tr>
<tr><td>Fibrinogen, FV, FXI deficiency</td><td>1 in 1,000,000 each</td></tr>
<tr><td>Prothrombin (FII), FXIII deficiency</td><td>1 in 2,000,000 each</td></tr>
<tr><td>Bernard-Soulier, Glanzmann</td><td>&lt;1 in 1,000,000</td></tr></table>
<p class="small">VWD, vitamin K deficiency and hemophilia are covered in Coagulopathy in Children. The pediatric lecture quotes hemophilia A as 1 in 5,000 and VWD as 0.1–1% of the population (the lower figure here counts people with symptoms).</p>
`}
],
rr:["Bleeding symptoms are common in healthy people; ask about surgeries, deliveries, dental work, menses (pads <2 h, clots, flooding), delayed bleeding >20 min, family history, drugs.","ISTH-BAT normal <6; a normal score essentially rules out a mild bleeding disorder (NPV ≈99%).","Primary: mucocutaneous, petechiae (<2 mm)/purpura/ecchymoses, immediate. Secondary: deep (joints, muscles), hematomas, delayed. Wet purpura → ICH risk.","PT/INR: VII + common. aPTT: XII, XI, IX, VIII + common. TT: fibrinogen → fibrin. Memory: 12-11-9-8 | 7 | 10-5-2-1.","Isolated ↑PTT: heparin, lupus anticoagulant, VIII/IX/XI/XII (VWD). Isolated ↑INR: warfarin, liver, vit K, VII. Both: DIC, severe liver/vit K, DOAC, X/V/II/I. Both normal: platelets, VWD, FXIII, fibrinolysis, vessels.","Mixing study: corrects = deficiency; doesn't correct = inhibitor (lupus anticoagulant, factor inhibitor).","Acquired hemophilia A: anti-FVIII autoantibody, older adult, skin/muscle bleeds (not joints), isolated PTT not correcting, Bethesda titre; bypassing agents (rFVIIa, FEIBA) + immunosuppression.","Abnormal coags don't always mean bleeding risk (mild elevations, liver disease = rebalanced)."],
cards:[["What does a normal ISTH-BAT score tell you?","Essentially rules out a mild bleeding disorder (high sensitivity/NPV ≈99%)."],["ISTH-BAT normal cut-off in adults?","<6"],["Define delayed bleeding.","Bleeding starting more than 20 minutes after the injury."],["Petechiae vs purpura vs ecchymoses sizes?","Petechiae <2 mm; purpura 3–5 mm; ecchymoses >5 mm."],["Significance of wet purpura?","Sinister sign associated with intracranial hemorrhage."],["Bleeding pattern of a platelet (primary) defect?","Mucocutaneous (nose, mouth, uterus, skin), petechiae, immediate onset."],["Bleeding pattern of a factor (secondary) defect?","Deep: muscle and joint bleeds, hematomas, delayed onset."],["Which factors does the PT/INR test?","VII plus the common pathway (X, V, II, fibrinogen)."],["Which factors does the aPTT test?","XII, XI, IX, VIII plus the common pathway."],["What does the thrombin time test?","Conversion of fibrinogen to fibrin (fibrinogen level/function)."],["Isolated prolonged INR: differential?","Warfarin, liver disease, vitamin K deficiency, FVII deficiency/inhibitor."],["Isolated prolonged PTT: differential?","Heparin, lupus anticoagulant, VWD (low VIII), deficiency/inhibitor of VIII, IX, XI or XII."],["Prolonged INR and PTT: differential?","DIC, severe liver disease, severe vit K deficiency/warfarin, high-dose heparin, DOACs, deficiency of X, V, II or fibrinogen."],["Bleeding with normal INR and PTT: differential?","Platelet disorders, VWD with normal FVIII, FXIII deficiency, hyperfibrinolysis, vascular disorders, very mild factor deficiency."],["Mixing study PTT corrects. Meaning?","Factor deficiency."],["Mixing study PTT doesn't correct. Meaning?","Inhibitor: lupus anticoagulant or a factor inhibitor."],["Most common acquired coagulation factor inhibitor?","Autoantibody to FVIII (acquired hemophilia A)."],["Typical bleeding in acquired hemophilia A?","Skin/subcutaneous and muscle bleeds; joint bleeds are uncommon."],["Lab picture of acquired hemophilia A?","Isolated prolonged PTT not correcting on mixing, low FVIII, positive Bethesda titre."],["Bypassing agents for acquired hemophilia A?","Recombinant FVIIa and FEIBA (also porcine recombinant FVIII)."],["How is the FVIII autoantibody removed?","Immunosuppression: steroids, cyclophosphamide, rituximab."],["Two conditions associated with acquired hemophilia A?","Malignancy (CLL, prostate/lung cancer), postpartum, autoimmune disease (half are idiopathic)."],["Why can liver disease have a high INR but little bleeding?","Rebalanced hemostasis: anticoagulant proteins fall along with procoagulants."],["Treatment before surgery for inherited platelet dysfunction in the case?","DDAVP"]]},

{id:"w10-coagpeds", title:"Approach to Coagulopathy in Pediatrics", who:"Dr. Soumitra Tole", y:3, mins:11,
big:"In children, the bleeding pattern names the disorder (bruising = platelets, nosebleeds and heavy periods = VWD, joints = hemophilia, umbilical stump or brain = rare factor deficiencies), but the PT/aPTT must be read against the newborn's immature normal values.",
los:["Review the phases of hemostasis","Develop an approach to the bleeding patient","Appreciate the severity and complications of common bleeding disorders","List therapeutic options in the management of patients with bleeding disorders"],
secs:[
{t:"Where the child bleeds points to the disorder", lo:[1,2], y:"H", h:`
<p class="why">The lecture's three scenarios (bruised newborn, toddler with a swollen knee, teenager with heavy periods) each map to one bleeding type.</p>
<table class="tbl"><tr><th>Bleeding type</th><th>Most likely</th></tr>
<tr><td>Petechiae and ecchymoses</td><td>Platelets: low number (<b>ITP</b>) or poor function</td></tr>
<tr><td>Epistaxis and heavy menstrual bleeding</td><td><span class="k">von Willebrand disease</span></td></tr>
<tr><td>Muscle and joint bleeding</td><td><span class="k">Hemophilia</span></td></tr>
<tr><td>Neonatal umbilical stump bleeding, intracranial hemorrhage</td><td><span class="k">FXIII deficiency</span>, fibrinogen disorders, FX deficiency</td></tr></table>
<p>vWF sits in both camps: it recruits platelets (primary) and carries FVIII (secondary).</p>
`},
{t:"Bleeding history: when to suspect a disorder", lo:[2], y:"H", h:`
<ul><li>Characterise each event: timing, duration, cause; mucosal vs deep; acute vs delayed; site (nose, GI, urine, menses, umbilical stump)</li>
<li><b>Surgical challenges</b>: circumcision, dental work, vaccinations</li>
<li>Liver or kidney disease; medications and supplements; transfusions or iron needed; family history, ethnicity, consanguinity</li></ul>
<div class="cmp"><div><h5>Usual but excessive</h5><ul><li>Epistaxis <span class="k">&gt;10 min</span></li><li>Gum bleeding or heavy bleeding when teeth fall out</li><li>Extensive bruising</li><li>Heavy menstrual bleeding</li></ul></div><div><h5>Unusual (always abnormal)</h5><ul><li>Intracranial hemorrhage</li><li>Hemarthrosis</li><li>Umbilical bleeding</li><li>Surgical bleeding (dental, circumcision)</li></ul></div></div>
<p>A standardised questionnaire (Pediatric Bleeding Questionnaire, <span class="k">PBQ score &gt;2 = positive</span>) sets the pre-test probability. Adults use the ISTH-BAT with different cut-offs.</p>
`},
{t:"Labs, and why newborns have long clotting times", lo:[2], y:"H", h:`
<p class="why">A long aPTT in a newborn may be normal, and a long aPTT from FXII deficiency never bleeds. Know both traps.</p>
<p>First tests: <b>CBC</b> (Hb for blood loss, platelet count, platelet size and shape on the film) and <b>PT/aPTT</b>. In an acute bleed, add fibrinogen.</p>
<ul><li>PT was developed to monitor warfarin; aPTT to screen for hemophilia (later heparin). <span class="k">They weren't designed to screen unselected patients</span>.</li>
<li><span class="k">Contact factor deficiencies (FXII, prekallikrein, HMWK) prolong the aPTT but do not cause bleeding</span>.</li>
<li><b>FXIII deficiency</b> gives a normal PT and aPTT (XIII acts after fibrin forms).</li>
<li>Both prolonged → multiple deficiencies (liver disease, vitamin K deficiency, DIC) or combined congenital deficiency.</li></ul>
<table class="tbl"><tr><th>Test</th><th>Congenital factor deficiency</th><th>DIC</th><th>Vitamin K deficiency</th><th>Liver disease</th></tr>
<tr><td>Platelets</td><td>Normal</td><td>↓</td><td>Normal</td><td>Normal/↓</td></tr>
<tr><td>D-dimer</td><td>Normal</td><td>↑</td><td>Normal</td><td>Normal</td></tr>
<tr><td>Fibrinogen</td><td>Normal</td><td>↓</td><td>Normal</td><td>↓</td></tr>
<tr><td>Factor levels</td><td>II, V, X or fibrinogen ↓</td><td>All ↓</td><td><span class="k">VII, IX ↓; V normal</span></td><td><span class="k">VIII ↑</span>, all others ↓</td></tr></table>
<p class="small">FV is not vitamin K–dependent, so a normal FV separates vitamin K deficiency from liver disease. FVIII is made outside the liver, so it stays normal or high in liver disease. The slide labels FXI as vitamin K–dependent; it isn't (the vitamin K–dependent intrinsic factor is FIX).</p>
<p><b>Developmental hemostasis</b>: the liver is immature, so most factors (especially the vitamin K–dependent II, VII, IX, X) are low for the first ~6 months. Neonates have <span class="k">physiologically longer PT/aPTT</span>, more so if premature.</p>
<table class="tbl"><tr><th>Test</th><th>Neonate</th><th>Child/adult</th></tr>
<tr><td>PT</td><td>10–16 s</td><td>10–14 s</td></tr>
<tr><td>aPTT</td><td>up to 55 s</td><td>26–35 s</td></tr>
<tr><td>FVII / FIX</td><td>~70% / ~50%</td><td>100%</td></tr>
<tr><td>FVIII</td><td>~180%</td><td>100%</td></tr>
<tr><td>Fibrinogen</td><td>2.8 g/L</td><td>3.1 g/L</td></tr></table>
`},
{t:"Scenario 1: vitamin K deficiency in the newborn", lo:[3,4], y:"H", h:`
<p class="why">"5-day-old with extensive bruising" = classic hemorrhagic disease of the newborn until proven otherwise.</p>
<p>Vitamin K is fat-soluble and needed for factors <b>X, IX, VII, II and proteins C and S</b>. It comes from diet and from gut bacteria. Newborns already have low vitamin K–dependent factors, have sterile guts, and breast milk is low in vitamin K, so deficiency tips them into bleeding: <b>hemorrhagic disease of the newborn (HDN)</b>.</p>
<table class="tbl"><tr><th>Type</th><th>When</th><th>Associated with</th></tr>
<tr><td>Early</td><td>First day of life</td><td>Maternal medications (e.g. anti-epileptics)</td></tr>
<tr><td><b>Classic</b></td><td><span class="k">Days 2–7</span></td><td><span class="k">Exclusively breast-fed infants</span></td></tr>
<tr><td>Late</td><td>1 week to 6 months</td><td>Missed or inadequate vitamin K prophylaxis, malabsorption</td></tr></table>
<p><b>Prevention</b>: minimise these medications in pregnancy and give <span class="k">vitamin K at birth</span>.</p>
`},
{t:"Scenario 2: hemophilia", lo:[3,4], y:"H", h:`
<p class="why">"2-year-old boy, swollen knee after a fall, easy bruising" = hemophilia. Know severity by factor level and how factor doses are worked out.</p>
<ul><li><span class="k">Hemophilia A = FVIII deficiency</span> (1 in 5,000); <span class="k">hemophilia B = FIX deficiency</span> (1 in 30,000).</li>
<li><span class="k">X-linked</span>: males affected; female carriers may have symptoms. A carrier mother has a 50% chance of an affected son and a 50% chance of a carrier daughter.</li>
<li>Bleeds into <b>joints</b> (knees, elbows, ankles) and <b>muscles</b>; repeated joint bleeds destroy the joint.</li></ul>
<table class="tbl"><tr><th>Severity</th><th>Factor level</th><th>Bleeding</th></tr>
<tr><td>Severe</td><td><span class="k">&lt;1%</span></td><td>Spontaneous joint and muscle bleeds</td></tr>
<tr><td>Moderate</td><td>1–5%</td><td>Occasional spontaneous; prolonged bleeding with minor trauma or surgery</td></tr>
<tr><td>Mild</td><td>5–&lt;40%</td><td>Severe bleeding only with major trauma or surgery; spontaneous rare</td></tr></table>
<p><b>Prevention</b>: avoid antiplatelet drugs (e.g. aspirin), protective gear (helmet), routine dental care. <b>Prophylaxis</b> with factor concentrate has transformed life expectancy and quality of life: primary (before joint damage) or secondary. Most Canadian children with severe hemophilia are on primary prophylaxis by home infusion, aiming for normal activities. Extended half-life factor (FVIII 1.4–1.5×, FIX 4–5× longer) means fewer infusions. Newer: non-factor therapies such as the bispecific antibody <b>emicizumab</b>, rebalancing agents (anti-TFPI) and gene therapy.</p>
<p><b>Treating a bleed is not just factor</b>: check the patient's <b>Factor First card</b>; RICE (rest, ice, compression, elevation); <b>DDAVP</b> (transiently raises the patient's own FVIII, so it helps mild hemophilia A, not B); <b>tranexamic acid</b> tablets for mucocutaneous bleeding.</p>
<p><b>Dosing factor</b>: <span class="k">1 U/kg of FVIII raises the level by 2%; 1 U/kg of FIX raises it by 1%</span>. Order to the nearest vial.</p>
<table class="tbl"><tr><th>Bleed</th><th>Target level</th><th>Hemophilia A (rFVIII)</th><th>Hemophilia B (rFIX)</th></tr>
<tr><td>Joint, muscle, GI, epistaxis</td><td>&gt;50%</td><td>30–40 U/kg</td><td>50 U/kg</td></tr>
<tr><td>Oral mucosa</td><td>&gt;30%</td><td>30 U/kg</td><td>50 U/kg</td></tr>
<tr><td>GU</td><td>&gt;50%</td><td>50 U/kg</td><td>75 U/kg</td></tr>
<tr><td><b>CNS bleed, trauma, surgery</b></td><td><span class="k">&gt;100%</span></td><td>75 U/kg</td><td>125 U/kg</td></tr></table>
<p class="small">VWD doses on the same slide are given in ristocetin cofactor units: 40–80 RiCof U/kg depending on the site.</p>
`},
{t:"Scenario 3: von Willebrand disease", lo:[3,4], y:"H", h:`
<p class="why">"13-year-old with heavy periods and iron deficiency" = VWD until shown otherwise. It's the most common inherited bleeding disorder.</p>
<ul><li><span class="k">Most common hereditary bleeding disorder (0.1–1% of people)</span>.</li>
<li>vWF does two jobs: recruits platelets to damaged endothelium (primary) and <b>carries FVIII</b> (secondary), so FVIII can be low too.</li></ul>
<table class="tbl"><tr><th>Type</th><th>Defect</th><th>Share</th><th>Inheritance</th><th>Severity</th></tr>
<tr><td><b>Type 1</b></td><td>Partial quantitative: antigen and activity fall together</td><td><span class="k">80%</span></td><td>AD</td><td>Typically mild</td></tr>
<tr><td><b>Type 2</b></td><td>Qualitative: activity:antigen ratio &lt;0.7</td><td>20%</td><td>AD or AR</td><td>Mild–moderate</td></tr>
<tr><td><b>Type 3</b></td><td>Virtually absent vWF</td><td>&lt;1%</td><td>AR</td><td>Severe</td></tr></table>
<p><b>Testing</b>: <span class="k">vWF antigen, vWF activity (ristocetin cofactor, RiCof), FVIII level and blood group</span>. Group O people have levels ~30% lower than non-O. vWF activity <span class="k">&lt;30% = definite type 1</span>; 30–50% = "low vWF" (many are group O, and fewer than half have a vWF gene mutation).</p>
<p><b>Treatment</b>: same preventive measures as hemophilia; <span class="k">DDAVP</span> (releases stored vWF and FVIII; useful in type 1 and some type 2); tranexamic acid for mucocutaneous bleeding; the oral contraceptive pill for heavy menstrual bleeding; factor replacement (vWF-containing concentrate) for major bleeds, surgery, and increasingly prophylaxis in type 3.</p>
`},
{t:"The bleeding child without a diagnosis: FFP and cryo", lo:[4], y:"M", h:`
<p class="why">When a child is bleeding badly and you don't know why yet, these are the non-specific products.</p>
<p>Work quickly with the lab: send a <b>CBC, PT/INR, aPTT and fibrinogen</b>; stat testing and family history give clues.</p>
<table class="tbl"><tr><th>Product</th><th>Contains</th><th>Limits</th><th>Use</th></tr>
<tr><td><b>Fresh frozen plasma</b></td><td>Small amounts of most factors; little FVIII, vWF and fibrinogen</td><td>Volume: <span class="k">10 mL/kg raises factor levels only 10–20%</span>; not virally inactivated</td><td>Multi-factor deficiency; urgent life-threatening bleed with no clear diagnosis</td></tr>
<tr><td><b>Cryoprecipitate</b></td><td>FVIII, vWF, FXIII, fibrinogen</td><td>Virally screened but not inactivated</td><td>When the specific concentrate isn't available</td></tr></table>
<p>For each of these components, recombinant or virally inactivated <b>specific concentrates</b> now exist and are preferred.</p>
`}
],
rr:["Bruising/petechiae = platelets (ITP); epistaxis + heavy periods = VWD; joints/muscles = hemophilia; umbilical stump/ICH = FXIII, fibrinogen, FX.","Suspect a disorder: epistaxis >10 min, bleeding with teeth loss, extensive bruising, heavy menses; always abnormal: ICH, hemarthrosis, umbilical or surgical bleeding. PBQ >2 = positive.","Contact factors (XII, PK, HMWK) prolong aPTT but don't bleed; FXIII deficiency has normal PT/aPTT.","Neonates: physiologically long PT (10–16 s) and aPTT (up to 55 s); low vit K–dependent factors; FVIII high.","Vit K deficiency: VII, IX low, V normal. Liver disease: VIII high, others low. DIC: platelets ↓, fibrinogen ↓, D-dimer ↑.","HDN: early (day 1, maternal anti-epileptics), classic (days 2–7, breast-fed), late (1 wk–6 mo, missed prophylaxis). Prevent with vitamin K at birth.","Hemophilia A = FVIII (1/5000), B = FIX (1/30,000), X-linked. Severe <1%, moderate 1–5%, mild 5–40%. 1 U/kg FVIII = +2%, FIX = +1%; CNS/surgery target >100%.","VWD: commonest (0.1–1%); type 1 (80%, AD, mild), 2 (qualitative), 3 (AR, severe). Test antigen, RiCof activity, FVIII, blood group. Treat: DDAVP, TXA, OCP, concentrate.","FFP: little VIII/vWF/fibrinogen, 10 mL/kg → +10–20%, not virally inactivated. Cryo: VIII, vWF, XIII, fibrinogen."],
cards:[["Bleeding pattern of von Willebrand disease?","Mucocutaneous: epistaxis, heavy menstrual bleeding, bruising."],["Bleeding pattern of hemophilia?","Joint (hemarthrosis) and muscle bleeds."],["Neonatal umbilical stump bleeding or ICH suggests which disorders?","FXIII deficiency, fibrinogen disorders, FX deficiency."],["How long must epistaxis last to be 'excessive'?","More than 10 minutes."],["PBQ cut-off for a positive pediatric bleeding score?","Greater than 2."],["Which factor deficiencies prolong the aPTT but never cause bleeding?","Contact factors: FXII, prekallikrein, HMWK."],["Which bleeding disorder has a normal PT and aPTT?","FXIII deficiency."],["Why do neonates have longer PT/aPTT?","Immature liver: low factor levels, especially vitamin K–dependent II, VII, IX, X."],["Factor result that separates vit K deficiency from liver disease?","FV: normal in vit K deficiency, low in liver disease (FVIII high in liver disease)."],["Classic hemorrhagic disease of the newborn: timing and risk group?","Days 2–7, exclusively breast-fed infants."],["Early HDN is associated with?","Maternal medications such as anti-epileptics (first day of life)."],["How is HDN prevented?","Vitamin K at birth (and minimising risky drugs in pregnancy)."],["Hemophilia A vs B deficient factor?","A = FVIII; B = FIX."],["Inheritance of hemophilia?","X-linked (males affected; carriers may bleed)."],["Factor level for severe hemophilia?","Less than 1%."],["How much does 1 U/kg of FVIII raise the level? FIX?","FVIII: 2%. FIX: 1%."],["Target factor level for CNS bleed or surgery?","Greater than 100%."],["Most common inherited bleeding disorder and prevalence?","Von Willebrand disease, 0.1–1%."],["Two functions of vWF?","Recruits platelets to damaged endothelium; carries and protects FVIII."],["Most common VWD type and its inheritance?","Type 1 (80%), autosomal dominant, mild."],["Four tests for VWD?","vWF antigen, vWF activity (ristocetin cofactor), FVIII level, blood group."],["Why send blood group with VWD tests?","Group O people have ~30% lower vWF levels."],["vWF activity level that defines definite type 1 VWD?","Less than 30% (30–50% = low vWF)."],["How does DDAVP help in VWD and mild hemophilia A?","Releases stored vWF and FVIII, transiently raising levels."],["How much does 10 mL/kg of FFP raise factor levels?","About 10–20%."]]},

{id:"w10-thrombocytopenia", title:"Approach to Thrombocytopenia", who:"Dr. Cyrus C. Hsia", y:3, mins:12,
big:"Confirm the low count is real, judge how dangerous it is, then sort the cause by mechanism (not made, destroyed, pooled in the spleen, or artefact); among the 'destroyed' group, ITP bleeds while TTP, HUS, DIC and HIT can clot, and you must never give platelets in TTP or HIT.",
los:["Define thrombocytopenia and list the most common causes of thrombocytopenia","Describe the clinical presentation of thrombocytopenia","Formulate an initial laboratory work-up of a patient presenting with thrombocytopenia","Compare and contrast immune thrombocytopenia (ITP), TTP/HUS, DIC and heparin-induced thrombocytopenia (HIT)","Develop a management plan to treat thrombocytopenia"],
secs:[
{t:"Confirm it, grade it, find the mechanism", lo:[1,2,3], y:"H", h:`
<p class="why">The lecture's 5-step approach: confirm → severity → differential → associated disorders → management.</p>
<p><b>Definition</b>: a count below the reference range (e.g. <span class="k">150–450 × 10⁹/L</span>). The range is ±2 SD, so 2.5% of healthy people sit below it.</p>
<table class="tbl"><tr><th>Platelets (× 10⁹/L)</th><th>Severity</th></tr>
<tr><td>100–150</td><td>Mild</td></tr>
<tr><td>50–99</td><td>Moderate</td></tr>
<tr><td>10–49</td><td>Severe: <span class="k">bleeding risk with trauma or procedures</span></td></tr>
<tr><td>&lt;10</td><td>Very severe: <span class="k">risk of spontaneous bleeding</span></td></tr></table>
<p>Clinically: is there bleeding, where, and how bad? Low platelets give <b>mucocutaneous</b> bleeding: petechiae, purpura, gum and nose bleeds.</p>
<p><b>Step 1, is it real? Pseudothrombocytopenia</b>: in ~0.5% of people, antibodies in the plasma make platelets clump in the <b>EDTA</b> (purple-top) tube. The counter reads clumps as white cells, so the count is falsely low. Look at the film for clumps and <span class="k">repeat the CBC in a citrate tube</span>.</p>
<table class="tbl"><tr><th>Decreased production</th><th>Increased destruction</th><th>Sequestration</th><th>Other (true or artefact)</th></tr>
<tr><td>Aplastic anemia, MDS, marrow infiltration or fibrosis, B12/folate deficiency, hereditary, liver disease (↓ TPO)</td><td>ITP, TTP/HUS, DIC, eclampsia/HELLP, drugs (HIT)</td><td>Splenomegaly</td><td>Dilution (massive transfusion), EDTA clumping</td></tr></table>
`},
{t:"Decreased production and sequestration", lo:[1,3,5], y:"M", h:`
<p class="why">If the count is low and other cell lines are low too, think marrow.</p>
<ul><li><b>Production</b>: the marrow isn't making platelets. Aplastic anemia, MDS, marrow infiltration/fibrosis, B12 deficiency, hereditary causes; drugs, viruses and toxins suppress the marrow; <b>liver disease lowers thrombopoietin</b>. Usually chronic, often with other cytopenias.</li>
<li>Work-up: history and exam, liver function, consider <span class="k">bone marrow aspirate and biopsy</span>. Treat the cause, remove offending agents, transfuse platelets if needed.</li>
<li><b>Sequestration</b>: a big spleen pools platelets. Usually <span class="k">moderate (rarely &lt;50 × 10⁹/L)</span> and bleeding is rare. Spleen &gt;11–13 cm on exam, ultrasound or CT, other causes excluded. Treat the cause.</li></ul>
`},
{t:"Increased destruction: the comparison table", lo:[4], y:"H", h:`
<p class="why">The lecture's own summary slide. Build every "compare and contrast" answer from it.</p>
<table class="tbl"><tr><th>Disorder</th><th>Onset</th><th>Count</th><th>Key features</th></tr>
<tr><td><b>ITP</b></td><td>Acute (1–2 days)</td><td>Severe (&lt;10)</td><td>Mucosal bleeding; autoimmune history; otherwise well</td></tr>
<tr><td><b>TTP</b></td><td>Acute</td><td>Severe (&lt;10)</td><td><span class="k">VERY sick</span>; schistocytes</td></tr>
<tr><td><b>HUS</b></td><td>Acute</td><td>Moderate</td><td>Schistocytes; <span class="k">kidney injury</span></td></tr>
<tr><td><b>DIC</b></td><td>Acute or chronic</td><td>Acute = severe, chronic = moderate</td><td><span class="k">Abnormal coags</span>; underlying trigger</td></tr>
<tr><td><b>HIT</b></td><td>Acute (5–10 days into heparin)</td><td>Moderate–severe</td><td><span class="k">Thrombosis, not bleeding</span></td></tr>
<tr><td>Splenomegaly</td><td>Subacute–chronic</td><td>Usually mild, can be moderate</td><td>Enlarged spleen</td></tr>
<tr><td>Marrow problem</td><td>Chronic</td><td>Depends on duration</td><td>Other cytopenias</td></tr></table>
`},
{t:"Immune thrombocytopenia (ITP)", lo:[4,5], y:"H", h:`
<p class="why">The most common cause of an isolated very low count in a well patient. It's a diagnosis of exclusion.</p>
<ul><li><b>Isolated</b> platelet count <span class="k">&lt;100 × 10⁹/L</span> (some use 150) with the other cell lines normal; <span class="k">diagnosis of exclusion</span>.</li>
<li>Primary or secondary. Newly diagnosed, persistent (3–12 months) or chronic (≥12 months).</li>
<li>~100 per million per year, half children and half adults.</li></ul>
<div class="cmp"><div><h5>Children</h5><ul><li>Peak ~5 years, boys = girls</li><li>Often after a <b>viral infection</b>, sudden</li><li><span class="k">70% resolve within 6 months</span></li></ul></div><div><h5>Adults</h5><ul><li>Insidious onset</li><li><b>Chronic</b>, relapsing–remitting</li><li>Women 2× men</li></ul></div></div>
<p><b>Mechanism</b>: autoantibodies coat platelets, which are eaten by macrophages in the spleen; the antibodies also impair megakaryocytes, so <b>production is suboptimal</b> too (TPO is not raised enough).</p>
<p><b>Presentation</b>: anything from no symptoms, to mucocutaneous purpura/bleeding, to serious hemorrhage.</p>
<p><b>Work-up</b> (to exclude other causes): full history and exam; CBC, INR, PTT, <b>blood film</b>; electrolytes, creatinine, liver enzymes; pregnancy test if appropriate; immunoglobulins; DAT, Rh(D) type, hemolysis markers.</p>
<p><b>Treatment</b>:</p>
<ol class="steps"><li><span class="k">Glucocorticoids first line</span> (prednisone, dexamethasone).</li>
<li><b>IVIg</b>: pooled from thousands of donors, expensive (~$5,000–10,000 per infusion), effect usually temporary.</li>
<li>Later lines: splenectomy, rituximab (anti-CD20), thrombopoietin mimetics (romiplostim, eltrombopag), immunosuppression (azathioprine).</li></ol>
<p class="small">Platelet transfusion in ITP only for emergency bleeding (see the massive bleeding lab).</p>
`},
{t:"Thrombotic microangiopathies: TTP, HUS, DIC", lo:[4,5], y:"H", h:`
<p class="why">All three show <b>low platelets + hemolytic anemia with schistocytes</b>. What separates them: ADAMTS-13, the kidneys, and the coagulation tests.</p>
<p>Thrombotic microangiopathies (TMAs, also called microangiopathic hemolytic anemias): tiny clots in small vessels use up platelets and shred red cells into fragments (<span class="k">schistocytes</span>).</p>
<table class="tbl"><tr><th></th><th>TTP</th><th>HUS</th><th>DIC</th></tr>
<tr><td>Cause</td><td><span class="k">Low ADAMTS-13</span> (autoimmune, congenital, pregnancy). Without it, ultra-large vWF multimers string platelets together. Secondary: drugs (quinine, ticlopidine, clopidogrel, cyclosporine, tacrolimus), pregnancy, infection, stem cell transplant</td><td><span class="k"><b>Shiga toxin</b></span> (e.g. <i>E. coli</i> O157:H7, "hamburger disease") damages glomerular endothelium → microthrombi in the kidney</td><td>Systemic activation of coagulation that <b>consumes</b> clotting factors and platelets. Triggers: <b>sepsis</b>, cancer (solid tumours, acute leukemia, especially <b>APL</b>), trauma, obstetric (abruption, amniotic fluid embolism)</td></tr>
<tr><td>Who</td><td>4–5 per million per year</td><td>2.1 per 100,000 per year; peak age <b>6 months–4 years</b></td><td>Anyone with the trigger</td></tr>
<tr><td>Picture</td><td>Very sick: thrombocytopenia, hemolysis, AKI ± neuro signs; platelets often &lt;10</td><td>Diarrheal illness then ↓ urine output, AKI; platelets moderate</td><td>Bleeding <b>and</b> thrombosis (arterial or venous)</td></tr>
<tr><td>Key test</td><td>Schistocytes + clinical suspicion, confirmed by low ADAMTS-13</td><td>Schistocytes + AKI after diarrhea, <b>normal ADAMTS-13</b></td><td><span class="k">ISTH score: underlying condition, platelets &lt;100, ↑ D-dimer, fibrinogen &lt;1 g/L, ↑ INR</span></td></tr>
<tr><td>Treatment</td><td><span class="k">Plasma exchange</span> (removes the antibody and big vWF multimers, replaces ADAMTS-13), steroids, rituximab. <b>No platelets</b></td><td>Supportive: monitoring, IV fluids; <b>avoid antibiotics</b> (some worsen it); avoid platelets; dialysis in some</td><td><b>Treat the cause</b>; supportive. If bleeding: cryo if fibrinogen &lt;1.0 g/L, platelets if &lt;50, FFP if INR &gt;1.5, RBC if Hb &lt;70–80 g/L</td></tr></table>
<p class="small">The DIC plasma threshold here (INR &gt;1.5) differs from the massive bleeding lab's general plasma threshold (INR ≥1.8). Each is the lecturer's own rule for its setting.</p>
`},
{t:"Heparin-induced thrombocytopenia (HIT)", lo:[4,5], y:"H", h:`
<p class="why">A platelet drop on day 5–10 of heparin is HIT until proven otherwise, and the danger is clotting, not bleeding.</p>
<ul><li><b>Immune-mediated drug reaction</b>: antibodies against the <span class="k">heparin–platelet factor 4 (PF4) complex</span> activate platelets → consumption and <b>venous and arterial thrombosis</b>.</li>
<li>Occurs in 0.2–3% of patients on heparin for &gt;4 days (usually days 5–10). <span class="k">10× more common with UFH than LMWH</span>. About 1 in 100 patients on therapeutic UFH for ≥1 week get HIT-related thrombosis.</li>
<li>VTE notes' rule: suspect it if platelets fall to &lt;100 or by &gt;50% on <b>days 5–15</b> of a first exposure, or within <b>48 h</b> of re-exposure within 100 days.</li></ul>
<p><b>Diagnosis</b>: clinical probability with the <b>4T score</b>, then anti-PF4 ELISA, ± confirmation by the functional serotonin release assay.</p>
<table class="tbl"><tr><th>4T (0–2 points each)</th><th>2 points</th></tr>
<tr><td>Thrombocytopenia</td><td>Fall &gt;50% and nadir ≥20</td></tr>
<tr><td>Timing</td><td>Clear onset days 5–10, or within 1 day if heparin in past 30 days</td></tr>
<tr><td>Thrombosis</td><td>New thrombosis, skin necrosis, systemic reaction after IV UFH bolus</td></tr>
<tr><td>oTher causes</td><td>None apparent</td></tr></table>
<p>Score <b>6–8 = high, 4–5 = intermediate, 0–3 = low</b>. The <span class="k">4T score and ELISA are sensitive but not specific; the serotonin release assay is sensitive and specific</span>.</p>
<p><b>Management</b>:</p>
<ol class="steps"><li><span class="k">Stop ALL heparin</span>, including flushes and all LMWH.</li>
<li>Start a <b>non-heparin anticoagulant</b>: fondaparinux, argatroban, danaparoid.</li>
<li><span class="k">No platelet transfusions</span>.</li>
<li>Start <b>warfarin only after platelets recover</b> (earlier → thrombosis, skin necrosis). The VTE notes: platelets &gt;100 for at least 2 days, and overlap until INR &gt;1.9 for 2 days.</li>
<li>Continue anticoagulation weeks to months; at least 3 months if there's a confirmed thrombosis.</li></ol>
`}
],
rr:["Thrombocytopenia: below reference (150–450). Mild 100–150, moderate 50–99, severe 10–49 (bleeding with procedures), <10 = spontaneous bleeding.","Pseudothrombocytopenia: EDTA clumping (~0.5%) → repeat in citrate.","Causes: production (aplasia, MDS, infiltration, B12, liver ↓TPO), destruction (ITP, TTP/HUS, DIC, HELLP, HIT), sequestration (spleen, rarely <50), dilution.","ITP: isolated <100, diagnosis of exclusion; kids post-viral, 70% resolve by 6 mo; adults chronic, F>M. Steroids first, IVIg, then splenectomy/rituximab/TPO mimetics.","TMA = low platelets + schistocytes. TTP: low ADAMTS-13, very sick → plasma exchange, no platelets. HUS: Shiga toxin (E. coli O157:H7), kids, AKI, normal ADAMTS-13 → supportive, no antibiotics.","DIC: sepsis, APL, trauma, obstetric; low platelets & fibrinogen, high D-dimer & INR; treat the cause; if bleeding cryo (fib <1), platelets (<50), FFP (INR >1.5).","HIT: anti-PF4/heparin antibodies, day 5–10, thrombosis not bleeding, 10× UFH>LMWH. 4T (6–8 high) → ELISA → SRA. Stop all heparin, non-heparin anticoagulant, no platelets, warfarin only after recovery."],
cards:[["Platelet count with risk of spontaneous bleeding?","Less than 10 × 10⁹/L."],["Platelet count range with bleeding risk mainly from trauma or procedures?","10–49 × 10⁹/L"],["What causes pseudothrombocytopenia?","EDTA-dependent antibodies making platelets clump in the tube."],["How do you confirm pseudothrombocytopenia?","Look for clumps on the film and repeat the CBC in a citrate tube."],["How low does splenic sequestration usually drop platelets?","Moderately; rarely below 50 × 10⁹/L."],["ITP definition?","Isolated platelet count <100 × 10⁹/L, other lines normal, other causes excluded."],["ITP in children vs adults?","Children: post-viral, acute, 70% resolve within 6 months. Adults: insidious, chronic relapsing, women 2×."],["First-line therapy for ITP?","Glucocorticoids (prednisone or dexamethasone)."],["Second-line therapies for ITP?","Splenectomy, rituximab, TPO mimetics (romiplostim, eltrombopag), immunosuppression."],["Two common features of all TMAs?","Thrombocytopenia and hemolytic anemia with schistocytes."],["What enzyme is deficient in TTP and what does it do?","ADAMTS-13; cleaves ultra-large von Willebrand factor multimers."],["Treatment of TTP?","Plasma exchange, steroids, rituximab; avoid platelet transfusion."],["Cause of typical HUS?","Shiga toxin, e.g. E. coli O157:H7 (undercooked hamburger)."],["ADAMTS-13 in HUS?","Normal."],["Treatment of HUS?","Supportive (fluids, monitoring, dialysis if needed); avoid antibiotics and platelets."],["Four triggers of DIC?","Sepsis, malignancy (especially APL), trauma, obstetric complications."],["ISTH DIC criteria from the lecture?","Underlying condition, platelets <100, raised D-dimer, fibrinogen <1 g/L, raised INR."],["Bleeding DIC: when to give cryoprecipitate?","Fibrinogen <1.0 g/L"],["Mechanism of HIT?","Antibodies to heparin–PF4 complexes activate platelets → consumption and thrombosis."],["Typical timing of HIT?","5–10 days after starting heparin (within 1 day if recent prior exposure)."],["Is HIT more common with UFH or LMWH?","UFH, about 10 times more."],["4T score categories?","Thrombocytopenia, Timing, Thrombosis, oTher causes; 6–8 high, 4–5 intermediate, 0–3 low."],["Which HIT test is both sensitive and specific?","Serotonin release assay."],["Management of HIT?","Stop all heparin; start non-heparin anticoagulant (argatroban, fondaparinux, danaparoid); no platelets; warfarin only after platelet recovery."],["Why not start warfarin early in HIT?","Can cause further thrombosis and skin necrosis (protein C falls first)."]]}
]},
{name:"3 · The clotting patient", lectures:[
{id:"w10-thrombosis", title:"Management of Venous Thromboembolism", who:"Dr. Michael J. Kovacs", y:3, mins:13,
big:"You can't diagnose VTE clinically: you estimate the pre-test probability (Wells), use a negative D-dimer to rule out the 'unlikely' patients, image the rest, then anticoagulate for at least 3 months, longer when the clot was unprovoked or cancer is active.",
los:["Understand clinical risk factors for venous thrombosis","Describe ways to prevent venous thrombosis","Understand how to diagnose venous thrombosis","Understand how to treat venous thrombosis"],
secs:[
{t:"VTE and Virchow's triad", lo:[1], y:"H", h:`
<p class="why">Risk factors drive both prophylaxis decisions and the Wells scores.</p>
<ul><li><b>Venous thromboembolism (VTE)</b> = <b>deep vein thrombosis (DVT)</b> + <b>pulmonary embolism (PE)</b>. Common; a leading cause of morbidity (post-thrombotic syndrome) and death. Incidence ~1 in 10,000 per year in young people, 1 in 1,000 in older people.</li>
<li>Clinically important leg DVT is <b>proximal</b>: popliteal vein or higher (popliteal, femoral, iliac). Those clots travel through the right heart to the lungs.</li>
<li><span class="k">&gt;50% of patients with PE have no DVT symptoms</span>.</li></ul>
<table class="tbl"><tr><th>Virchow's triad</th><th>Examples</th></tr>
<tr><td><span class="k"><b>Stasis</b></span></td><td>Immobility, bed rest, long travel</td></tr>
<tr><td><span class="k"><b>Injury</b></span> (vessel wall)</td><td>Trauma, surgery, catheters, chemotherapy or contrast dye</td></tr>
<tr><td><span class="k"><b>Hypercoagulability</b></span></td><td>Inherited (factor V Leiden, prothrombin gene, protein C/S/antithrombin deficiency), acquired (antiphospholipid antibodies), <b>cancer, pregnancy, hormones</b></td></tr></table>
`},
{t:"Preventing VTE", lo:[2], y:"H", h:`
<p class="why">Prophylaxis is ordered on nearly every admission; know who and with what.</p>
<ul><li>Most VTE is <b>not preventable</b> ("spontaneous": 75% on the slide, &gt;50% in the notes). ~30% occur in cancer patients and <b>10–20%</b> after surgery, trauma or hospitalisation.</li>
<li><span class="k">Consider prophylaxis for anyone admitted who isn't fully ambulatory</span>. Highest risk: <span class="k">hip fracture and hip/knee arthroplasty</span>. Lowest: non-cancer medical patients.</li></ul>
<table class="tbl"><tr><th>Risk</th><th>Prophylaxis</th></tr>
<tr><td>All</td><td>Early mobilisation</td></tr>
<tr><td>Low–intermediate</td><td><b>Dalteparin 2500 U SC daily</b></td></tr>
<tr><td>High</td><td><b>Dalteparin 5000 U SC daily</b>, or warfarin (INR 2.0–3.0, rarely used now), or fondaparinux 2.5 mg SC daily, or rivaroxaban/apixaban/edoxaban (after arthroplasty)</td></tr>
<tr><td>Very high bleeding risk (e.g. after neurosurgery)</td><td>External pneumatic compression devices</td></tr></table>
<p><b>Duration</b>: as long as the patient isn't ambulatory; <span class="k">at least 7–10 days after arthroplasty or hip fracture</span>, and <b>4–6 weeks</b> if cancer or past VTE. An extra 4 weeks of ASA 81 mg works as well as extended LMWH or rivaroxaban after arthroplasty.</p>
<p class="small">UFH 7500 U bid was the traditional low-risk choice but carries a 1–3% HIT risk, so LMWH is preferred. Cancer outpatients don't routinely get prophylaxis.</p>
`},
{t:"Diagnosing DVT", lo:[3], y:"H", h:`
<p class="why">The algorithm is the exam: Wells → D-dimer or ultrasound → treat or not.</p>
<p>Symptoms: leg pain and swelling. Signs: swelling, erythema, warmth. Look for other causes (cellulitis, Baker's cyst, external compression) and ask about PE symptoms. <span class="k">DVT can't be diagnosed on clinical grounds alone</span>, and an alternative diagnosis doesn't rule it out.</p>
<table class="tbl"><tr><th>Wells DVT model</th><th>Points</th></tr>
<tr><td>Active cancer (treatment within 6 months or palliative)</td><td>1</td></tr>
<tr><td>Paralysis, paresis or recent leg immobilisation</td><td>1</td></tr>
<tr><td>Bedridden &gt;3 days or major surgery within 4 weeks</td><td>1</td></tr>
<tr><td>Localised tenderness along the deep veins</td><td>1</td></tr>
<tr><td>Entire leg swollen</td><td>1</td></tr>
<tr><td>Calf swelling &gt;3 cm vs other side (10 cm below tibial tuberosity)</td><td>1</td></tr>
<tr><td>Pitting edema in the symptomatic leg only</td><td>1</td></tr>
<tr><td>Collateral superficial (non-varicose) veins</td><td>1</td></tr>
<tr><td>Previous DVT</td><td>1</td></tr>
<tr><td><b>Alternative diagnosis at least as likely</b></td><td><b>−2</b></td></tr></table>
<p><span class="k">DVT likely &gt;1; unlikely ≤1</span>.</p>
<p><b>Tests</b>: ascending venogram is the gold standard (invasive, radiation, 10% inadequate; almost never done). <span class="k">Compression ultrasound</span> is the workhorse: &gt;95% sensitive and specific for <b>proximal</b> DVT (a vein that won't compress = clot), but <b>one negative scan isn't enough</b> in everyone. <b>D-dimer</b>: a negative test helps exclude; <span class="k">a positive test means nothing</span> (ELISA ~100% sensitive, rapid tests ~90%).</p>
<ol class="steps"><li><b>Unlikely</b> → D-dimer. Negative → no DVT. Positive → ultrasound: positive = treat; negative = no DVT.</li>
<li><b>Likely</b> → ultrasound. Positive → treat. Negative → D-dimer: negative = no DVT; positive = <b>repeat ultrasound in 5–7 days</b> (positive = treat).</li></ol>
<p>This algorithm safely excludes DVT in 99%. If the ultrasound can't be done the same day, give one therapeutic LMWH dose (dalteparin 200 U/kg) while waiting. <span class="k">Don't anticoagulate while waiting for the repeat (serial) ultrasound</span>.</p>
<p class="small">The slide writes "DVT unlikely &lt;1"; the notes write ≤1. A score of exactly 1 is unlikely. Inpatients rarely have a negative D-dimer, so they usually go straight to imaging. Below the popliteal trifurcation, ultrasound is less accurate (~70%) and clots rarely cause important PE.</p>
`},
{t:"Diagnosing PE", lo:[3], y:"H", h:`
<p class="why">Same logic as DVT, but with CTPA or V/Q scan instead of ultrasound.</p>
<p>Symptoms: pleuritic chest pain, dyspnea, chest heaviness, syncope. Signs: tachycardia, hemoptysis. CXR and ECG help find other causes (pneumonia, pneumothorax, MI). <b>PE can't be diagnosed clinically</b>, but unlike DVT a convincing alternative diagnosis can rule it out.</p>
<table class="tbl"><tr><th>Wells PE model</th><th>Points</th></tr>
<tr><td>Clinical signs/symptoms of DVT</td><td>3</td></tr>
<tr><td>PE is the most likely diagnosis</td><td>3</td></tr>
<tr><td>Heart rate &gt;100</td><td>1.5</td></tr>
<tr><td>Surgery or bedridden ≥3 days in past 4 weeks</td><td>1.5</td></tr>
<tr><td>Previous DVT or PE</td><td>1.5</td></tr>
<tr><td>Hemoptysis</td><td>1</td></tr>
<tr><td>Active cancer</td><td>1</td></tr></table>
<p><span class="k">PE unlikely ≤4; likely &gt;4</span>.</p>
<div class="cmp"><div><h5>CT pulmonary angiogram (CTPA)</h5><ul><li>&gt;95% sensitive; a <b>negative</b> adequate scan rules out PE</li><li>Dye and more radiation; avoid in poor renal function</li><li>Finds small subsegmental and "incidental" clots of unclear importance</li><li>Best first test for most; preferred if CXR is abnormal</li></ul></div><div><h5>V/Q scan</h5><ul><li>Looks for <b>mismatch</b>: ventilated but not perfused</li><li>Normal = no PE; high probability = 90–95% PE</li><li>Low (10–15%) or intermediate (30–40%) = <b>non-diagnostic</b></li><li>Less radiation: young people (especially women) with a normal CXR. SPECT V/Q now usually reports positive/negative</li></ul></div></div>
<ol class="steps"><li>Estimate pre-test probability.</li>
<li><b>Unlikely + negative D-dimer → PE excluded</b>, no imaging.</li>
<li>Everyone else → V/Q or CTPA. Positive CTPA or high-probability V/Q → treat. Normal V/Q or negative CTPA → excluded.</li>
<li>Non-diagnostic V/Q (or inadequate CTPA) → <b>bilateral leg compression ultrasound</b>; positive → treat; if negative, PE is excluded unless pre-test probability is likely and D-dimer positive, in which case do a CTPA or repeat ultrasound in 7 days (no anticoagulation meanwhile).</li></ol>
<p class="small">Patients cleared by this algorithm have &lt;1% risk of VTE over 3 months. D-dimer should not be used to "screen" who to work up for PE. The slide writes "PE unlikely &lt;4"; standard Wells uses ≤4.</p>
`},
{t:"Treating VTE", lo:[4], y:"H", h:`
<p class="why">Two goals: relieve symptoms and prevent death from PE. Know the regimens and the special cases.</p>
<table class="tbl"><tr><th>Option</th><th>Regimen</th></tr>
<tr><td><b>LMWH → warfarin</b></td><td>LMWH SC (dalteparin 200 U/kg or tinzaparin 175 U/kg daily) for <span class="k">at least 5 days and until INR &gt;1.9</span>, with warfarin started at the same time (10 mg on days 1 and 2 by the nomogram), target <b>INR 2.0–3.0</b></td></tr>
<tr><td><b>Rivaroxaban</b></td><td><span class="k">15 mg PO bid × 21 days, then 20 mg daily</span></td></tr>
<tr><td><b>Apixaban</b></td><td><span class="k">10 mg PO bid × 7 days, then 5 mg bid</span></td></tr>
<tr><td><b>Edoxaban</b></td><td>60 mg PO daily <b>after 5 days of LMWH</b></td></tr></table>
<ul><li><span class="k">Minimum duration 3 months</span>. Overall recurrence ~5%, major bleeding ~2%.</li>
<li><b>Cancer</b>: LMWH, edoxaban or apixaban for 6 months (LMWH long-term beat warfarin).</li>
<li><b>Pregnancy</b>: therapeutic <b>LMWH</b> (doesn't cross the placenta). Warfarin is unsafe after 6 weeks' gestation; DOACs are unstudied and likely cross. Breastfeeding: warfarin and LMWH are safe, DOACs are not.</li>
<li>IV unfractionated heparin is rarely used now (more HIT and bleeding). Check a CBC every 2 days on LMWH or UFH (HIT, bleeding).</li>
<li>Dabigatran isn't recommended for VTE in this lecture (bid, GI upset, renal issues).</li>
<li><b>Thrombolysis</b> has a small role: limb-threatening DVT, or life-threatening PE (severe hemodynamic instability). It carries a much higher risk of intracranial bleeding and death.</li></ul>
<p><b>Ancillary care</b>: DVT is usually treated as an outpatient; elevate the leg, keep active, NSAID for pain, compression stockings to manage post-thrombotic syndrome. PE more often needs admission (instability, oxygen).</p>
<p><b>Cancer search</b> after unprovoked VTE: by history and physical only. Screening for occult cancer without clues isn't indicated (SOME trial).</p>
`},
{t:"How long to anticoagulate", lo:[4], y:"H", h:`
<p class="why">Duration depends on why the clot happened: a temporary cause gets 3 months, an unprovoked clot or active cancer gets longer.</p>
<table class="tbl"><tr><th>Recurrence risk</th><th>Example</th><th>Risk/year</th><th>Duration</th></tr>
<tr><td>Low</td><td>Reversible major risk factor (e.g. surgery, trauma); low-risk woman with idiopathic VTE</td><td>&lt;5%</td><td><span class="k">3 months</span></td></tr>
<tr><td>Moderate</td><td>Weak risk factor, no thrombophilia</td><td>&lt;10%</td><td>Minimum 6 months</td></tr>
<tr><td>High</td><td>Unprovoked, no thrombophilia</td><td>~10%</td><td>Minimum 6 months</td></tr>
<tr><td>Very high</td><td>Recurrent unprovoked; unprovoked with thrombophilia (except heterozygous factor V Leiden or prothrombin gene); men with idiopathic VTE; women with risk factors</td><td>&gt;10%</td><td>At least 6 months, <span class="k">usually lifelong</span></td></tr></table>
<p><b>Unprovoked ("idiopathic") VTE</b> is ~50% of cases. The <b>REVERSE study</b> (all treated ≥6 months): <span class="k">all men stay on</span> (&gt;30% recurrence). Women with ≥2 of <b>age &gt;65, BMI &gt;30, D-dimer &gt;250, signs of post-thrombotic syndrome</b> stay on; women with ≤1 can stop at 6 months (&lt;3% recurrence).</p>
<p><b>Cancer</b>: minimum 6 months; stop if cured; continue while on chemotherapy or hormones; after 6 months can switch from LMWH to oral therapy. Don't continue just because the cancer isn't cured.</p>
`},
{t:"Thrombophilia: who to test and when", lo:[1], y:"M", h:`
<p class="why">Know which defects are weak vs strong risk factors, and which tests the anticoagulant ruins.</p>
<table class="tbl"><tr><th>Thrombophilia</th><th>In VTE patients</th><th>In general population</th><th>Relative risk</th></tr>
<tr><td><b>Factor V Leiden</b> (AD)</td><td>10–20%</td><td>5% of Caucasians</td><td><span class="k">Weak</span>: 3–5× heterozygous, 80× homozygous</td></tr>
<tr><td><b>Prothrombin gene mutation</b> (AD)</td><td>5%</td><td>1–2% of Caucasians</td><td>Weak: 3–5× heterozygous, 80× homozygous</td></tr>
<tr><td><b>Protein C</b> deficiency (AD)</td><td>1–2%</td><td>1/400</td><td>Strong: 30–40×</td></tr>
<tr><td><b>Protein S</b> deficiency (AD)</td><td>1–2%</td><td>1/400</td><td>Strong: 30–40×</td></tr>
<tr><td><b>Antithrombin</b> deficiency (AD)</td><td>0.5%</td><td>1/1000</td><td>Strong: 40–50×</td></tr>
<tr><td><b>Antiphospholipid antibody / lupus anticoagulant</b> (acquired)</td><td>10%</td><td>1–2%</td><td><span class="k">Strong, arterial and venous: 80×</span></td></tr></table>
<p><b>Who to screen</b>: <span class="k">unprovoked VTE, young (&lt;55), recurrent events, family history, unusual site (brain, mesentery, upper limb)</span>.</p>
<p><b>When to draw</b>: antithrombin and lupus anticoagulant can't be measured on LMWH/heparin; <b>protein C and S can't be measured on warfarin</b> (falsely low); anti-Xa DOACs interfere with protein C, S, antithrombin and lupus anticoagulant if the last dose was &lt;48 h ago. <b>Factor V Leiden, prothrombin gene and antiphospholipid antibodies</b> (genetic and antibody tests) can be measured any time.</p>
<p class="small">The notes say lupus anticoagulant can be measured any time and DOACs need 24 h; the slide (more recent) says not on LMWH and 48 h for anti-Xa drugs. Use the slide.</p>
`}
],
rr:["VTE = DVT + PE; proximal DVT = popliteal or above; >50% of PE have no DVT symptoms. Virchow: stasis, injury, hypercoagulability.","Prophylaxis for any non-ambulatory inpatient. Dalteparin 2500 (low–int) or 5000 U (high: hip fracture, arthroplasty); ≥7–10 days post-arthroplasty, 4–6 weeks if cancer/past VTE.","Can't diagnose clinically. Wells DVT: likely >1. Unlikely + negative D-dimer = no DVT. Likely → US; negative US + positive D-dimer → repeat US 5–7 d (no anticoagulation meanwhile).","D-dimer: negative helps exclude; positive means nothing.","Wells PE: likely >4. Unlikely + neg D-dimer = excluded. Else CTPA or V/Q; non-diagnostic V/Q → bilateral leg US.","Treat: LMWH ≥5 d + warfarin to INR 2–3 (stop LMWH when INR >1.9), or rivaroxaban 15 bid ×21 d → 20 daily, apixaban 10 bid ×7 d → 5 bid, edoxaban 60 after 5 d LMWH. Minimum 3 months.","Cancer: LMWH/edoxaban/apixaban ≥6 months. Pregnancy: LMWH (no warfarin after 6 weeks, no DOACs). Thrombolysis only for limb- or life-threatening clots.","Duration: reversible cause 3 mo; unprovoked ≥6 mo; recurrent/thrombophilia usually lifelong. REVERSE: men stay on; women with ≥2 of age>65, BMI>30, D-dimer>250, PTS stay on.","Thrombophilia: FVL & prothrombin weak (3–5×); protein C/S (30–40×), AT (40–50×), APLA (80×, arterial too). Test if unprovoked, <55, recurrent, family hx, unusual site; no protein C/S on warfarin."],
cards:[["Virchow's triad?","Stasis, vessel wall injury, hypercoagulability."],["What makes a DVT 'proximal'?","Popliteal vein or higher."],["What fraction of PE patients have DVT symptoms?","Fewer than half (>50% have none)."],["Prophylactic dalteparin doses?","2500 U SC daily (low–intermediate risk); 5000 U SC daily (high risk)."],["Minimum prophylaxis after arthroplasty or hip fracture?","7–10 days (4–6 weeks if cancer or past VTE)."],["Can DVT be diagnosed clinically?","No; objective testing is always needed."],["Wells DVT: which item scores −2?","Alternative diagnosis at least as likely as DVT."],["Wells DVT cut-off for 'likely'?","Score greater than 1."],["Meaning of a positive D-dimer?","Nothing on its own; it is non-specific."],["DVT unlikely + negative D-dimer?","DVT excluded, no imaging needed."],["DVT likely, ultrasound negative, D-dimer positive: next step?","Repeat ultrasound in 5–7 days, without anticoagulation in the meantime."],["Wells PE cut-off for 'likely'?","Score greater than 4."],["What V/Q pattern indicates PE?","Mismatched defects: ventilated but not perfused."],["When is V/Q preferred over CTPA?","Young people (especially women) with a normal CXR; renal impairment."],["Non-diagnostic V/Q: next test?","Bilateral leg compression ultrasound."],["Rivaroxaban regimen for VTE?","15 mg bid for 21 days, then 20 mg daily."],["Apixaban regimen for VTE?","10 mg bid for 7 days, then 5 mg bid."],["When can LMWH stop during warfarin initiation?","After at least 5 days and once INR >1.9."],["Minimum duration of anticoagulation for VTE?","3 months."],["Anticoagulant for VTE in pregnancy?","Therapeutic LMWH."],["Duration for VTE with a reversible major risk factor?","3 months."],["REVERSE: who can stop after 6 months?","Women with 0–1 of: age >65, BMI >30, D-dimer >250, post-thrombotic signs."],["Weak vs strong inherited thrombophilias?","Weak: factor V Leiden, prothrombin gene (heterozygous). Strong: protein C, protein S, antithrombin deficiency."],["Why not test protein C or S on warfarin?","Warfarin lowers them, giving falsely low results."],["Indications for a thrombophilia screen?","Unprovoked VTE, age <55, recurrent, family history, unusual site."]]},

{id:"w10-anticoag", title:"Pharmacology and Reversal of Anticoagulants", who:"Dr. Martha Louzada", y:3, mins:12,
big:"Each anticoagulant hits a known spot in the cascade, and that target predicts everything else: heparins need antithrombin, warfarin starves the vitamin K–dependent factors, DOACs block Xa or thrombin directly. How it's cleared and how it's measured tell you who can take it, and the target tells you the antidote.",
los:["Discuss the mechanism of action of heparins","List the common side effects and complications of heparins","List possible antidotes to heparins","Outline the oral anticoagulants and their mechanisms of action","Overview the major adverse events and antidotes of oral anticoagulants","Overview the mechanism of action and therapeutic indications of fondaparinux and IV direct thrombin inhibitors"],
secs:[
{t:"Who gets anticoagulated, and the trade-off", lo:[4], y:"M", h:`
<p class="why">Anticoagulation is always a balance: preventing clots against causing bleeding.</p>
<p><b>Indications</b>: VTE treatment (provoked and unprovoked) and prophylaxis (surgical and medical patients), <b>atrial fibrillation</b> (stroke prevention), mechanical heart valves, arterial thrombosis.</p>
<p>Weigh <b>benefit</b> (preventing recurrent VTE or stroke) against <b>risk</b> (bleeding), plus patient preference, convenience and cost.</p>
<p><b>Shared contraindications</b>: <span class="k">active bleeding</span>, recent CNS surgery, <span class="k">platelets &lt;30 × 10⁹/L</span>. For warfarin also: known hemostatic defect, unreliable patient or no lab monitoring, liver disease (relative), <b>pregnancy</b>.</p>
`},
{t:"Unfractionated heparin (UFH)", lo:[1,2,3], y:"H", h:`
<p class="why">UFH is the short-acting, fully reversible, kidney-independent option: ICU, dialysis, bypass, cath lab.</p>
<ul><li>A mix of sulfated sugar chains (mean MW 15,000, range 3,000–30,000; ~45 sugars), from pig gut or beef lung.</li>
<li><b>Mechanism</b>: a specific <b>pentasaccharide</b> (in ~30% of chains) binds <span class="k">antithrombin</span> and changes its shape, speeding its inhibition of <b>thrombin and Xa &gt;1000-fold</b>.</li>
<li>To inhibit <b>thrombin</b>, the chain must also bridge to thrombin, which needs <b>≥18 sugars</b>. Xa inhibition needs only the pentasaccharide. So UFH (long chains) hits thrombin and Xa equally.</li>
<li>Half-life <b>60–90 min</b>; cleared by the liver/reticuloendothelial system, so <span class="k">safe in renal failure</span>.</li>
<li><b>Monitoring</b>: <span class="k">aPTT</span> 2–4× daily, target <b>60–80 s (1.5–2.5× baseline)</b>, or anti-Xa level 0.3–0.7 U/mL (expensive).</li>
<li><b>Reversal</b>: <span class="k">protamine sulfate</span> 10 mg per 1,000 units of heparin, IV slowly; works immediately. Max 100 mg at once: too much causes hypotension, anaphylactoid reactions and itself has a weak anticoagulant effect.</li></ul>
<p class="small">Main uses: coating for dialysis and bypass circuits, ECMO, acute coronary syndromes. Adverse effects: bleeding, osteoporosis, HIT (all more than with LMWH).</p>
`},
{t:"Low molecular weight heparin (LMWH)", lo:[1,2,3], y:"H", h:`
<p class="why">LMWH is the everyday injectable: predictable, no monitoring, home treatment, but the kidneys clear it.</p>
<ul><li>Made by breaking UFH into shorter chains (MW 3,000–7,000, mean 5,000 ≈ 15 sugars) that keep the pentasaccharide.</li>
<li>Still works through <b>antithrombin</b>, but most chains are too short to bridge thrombin: <span class="k">strong anti-Xa, weak anti-IIa</span> (anti-Xa:anti-IIa 2:1 to 4:1). That's why it <b>doesn't prolong the aPTT</b>.</li>
<li>Binds less to proteins and cells → &gt;90% bioavailable, predictable dose response, <b>no routine monitoring</b>. If needed (pregnancy, renal failure), measure <b>anti-Xa</b> levels at peak: 0.5–1.0 U/mL with twice-daily dosing, 1.0–2.0 U/mL once daily.</li>
<li>Dalteparin (Fragmin), tinzaparin (Innohep), enoxaparin (Lovenox). <b>Always SC</b>, dose by indication and product. Half-life 3–6 h, peak 3–5 h.</li>
<li><span class="k">Cleared by the kidneys</span>: half-life prolonged in renal failure.</li>
<li><b>Reversal</b>: protamine reverses the anti-IIa effect but <span class="k">only partly the anti-Xa effect</span>. If LMWH was given within 8 h: protamine 1 mg per 100 anti-Xa units (1 mg enoxaparin = 100 anti-Xa units); a second dose of 0.5 mg per 100 units if bleeding continues.</li></ul>
<table class="tbl"><tr><th></th><th>UFH</th><th>LMWH</th></tr>
<tr><td>Bleeding</td><td>Yes</td><td>Less</td></tr>
<tr><td>HIT</td><td>Yes</td><td><span class="k">3× less</span> (thrombocytopenia lecture: 10× less)</td></tr>
<tr><td>Osteoporosis</td><td>Yes</td><td>Less</td></tr>
<tr><td>Accumulates in renal failure</td><td>No</td><td><b>Yes</b></td></tr>
<tr><td>Predictable pharmacokinetics</td><td>No</td><td>Yes</td></tr>
<tr><td>Treatment at home</td><td>No</td><td>Yes</td></tr>
<tr><td>Monitoring</td><td>aPTT</td><td>Anti-Xa only if needed</td></tr></table>
<p class="small">Main LMWH uses: VTE treatment and prophylaxis; long-term treatment of cancer-associated thrombosis.</p>
`},
{t:"Warfarin (vitamin K antagonist)", lo:[4,5], y:"H", h:`
<p class="why">Warfarin's slow onset and narrow window explain the overlap with heparin, the INR checks and the reversal table.</p>
<ul><li><b>Mechanism</b>: blocks <b>VKORC1</b> (vitamin K epoxide reductase), so vitamin K can't be recycled. Without it, the liver can't carboxylate glutamate residues on <span class="k">II, VII, IX, X, protein C and protein S</span>; the factors can't bind calcium and phospholipid, so they don't work.</li>
<li>Its effect depends on each factor's half-life: <b>VII 3–8 h</b>, protein C 8–14 h, IX 24 h, protein S 30–42 h, X 40–50 h, <b>II 60–72 h</b>. The INR rises early (VII), but real anticoagulation needs thrombin (II) to fall, which takes days.</li>
<li>Proteins C and S fall early too, so warfarin alone is briefly <b>prothrombotic</b>: <span class="k">overlap with UFH or LMWH for 5–7 days</span>.</li>
<li>No standard dose (average ~4 mg/day): genetics, diet and many drug interactions change it. Binds albumin.</li>
<li><b>INR</b> every 1–2 days at first, then up to every 4–6 weeks. Targets: <span class="k">VTE, atrial fibrillation, peripheral arterial disease: 2.0–3.0</span>. Mechanical valves: <b>2.5–3.5</b> for mitral (or mitral + aortic), 2.0–3.0 for aortic or bioprosthetic.</li>
<li>Uses: VTE, atrial fibrillation, valvular disease, <b>mechanical valves (warfarin only, not DOACs)</b>, arterial thrombosis. Contraindicated in <b>pregnancy</b>.</li></ul>
<table class="tbl"><tr><th>Situation</th><th>Management</th></tr>
<tr><td>INR above range but &lt;5.0, no significant bleeding</td><td>Lower or omit a dose, monitor more often, resume at a lower dose (no change if only minimally high)</td></tr>
<tr><td>INR ≥5.0 but &lt;9.0, no significant bleeding</td><td>Omit 1–2 doses and monitor; or omit and give vitamin K ≤5 mg PO if bleeding risk is high; 2–4 mg PO if urgent surgery (INR falls within 24 h)</td></tr>
<tr><td>INR ≥9.0, no significant bleeding</td><td>Hold warfarin, vitamin K 5–10 mg PO (INR falls in 24–48 h), monitor</td></tr>
<tr><td><b>Serious bleeding</b> at any INR</td><td>Hold warfarin, <span class="k">vitamin K 10 mg slow IV + PCC</span> (or FFP); vitamin K can be repeated every 12 h</td></tr>
<tr><td><b>Life-threatening bleeding</b></td><td>Hold warfarin, <span class="k">PCC</span> (or FFP) + vitamin K 10 mg slow IV; repeat as needed by INR</td></tr></table>
`},
{t:"Direct oral anticoagulants (DOACs)", lo:[4,5], y:"H", h:`
<p class="why">DOACs are now first choice for most VTE and atrial fibrillation. Know the target, the renal clearance and the antidote for each.</p>
<table class="tbl"><tr><th></th><th>Warfarin</th><th>Rivaroxaban</th><th>Apixaban</th><th>Edoxaban</th><th>Dabigatran</th></tr>
<tr><td>Target</td><td>VKORC1</td><td><span class="k">Xa</span></td><td><span class="k">Xa</span></td><td><span class="k">Xa</span></td><td><span class="k">Thrombin (IIa)</span></td></tr>
<tr><td>Dosing</td><td>Variable, OD</td><td>Fixed, OD</td><td>Fixed, BID</td><td>Fixed, OD</td><td>Fixed, BID (prodrug)</td></tr>
<tr><td>Bioavailability</td><td>100%</td><td>60–80%</td><td>60%</td><td>60–80%</td><td>6%</td></tr>
<tr><td>Peak</td><td>4–5 days</td><td>2–4 h</td><td>1–2 h</td><td>1–3 h</td><td>1–3 h</td></tr>
<tr><td>Half-life</td><td>40 h</td><td>7–11 h</td><td>12 h</td><td>7–11 h</td><td>8–15 h</td></tr>
<tr><td>Renal clearance</td><td>0</td><td>33%</td><td>25%</td><td>50%</td><td>80%</td></tr>
<tr><td>Interactions</td><td>Numerous</td><td>3A4/P-gp</td><td>3A4/P-gp</td><td>3A4/P-gp</td><td>P-gp</td></tr></table>
<div class="cmp"><div><h5>Pros</h5><ul><li>Rapid onset, predictable effect, fixed dose</li><li>Specific target, wide therapeutic window</li><li>No routine monitoring, few food/drug interactions</li><li>Short half-life</li></ul></div><div><h5>Cons</h5><ul><li>Renal elimination (dabigatran most)</li><li>Hard to monitor; potential overuse</li><li>High cost</li><li>Short half-life (missed doses matter)</li></ul></div></div>
<p><b>Drug interactions</b>: <span class="k">P-gp or strong CYP3A4 inhibitors raise levels → bleeding</span> (amiodarone, verapamil, dronedarone, clarithromycin, azoles such as ketoconazole, ritonavir, cyclosporine, tacrolimus). Inducers lower levels → thrombosis (rifampin, carbamazepine, phenytoin, phenobarbital, St. John's wort).</p>
<p><b>Antidotes</b>: <span class="k">idarucizumab</span> for dabigatran (IV, single 5 g dose as two 2.5 g vials, for uncontrollable bleeding or urgent surgery); <span class="k">andexanet alfa</span> (ANNEXA-A and ANNEXA-R trials, FDA approved) for Xa inhibitors. PCC is used where andexanet isn't available.</p>
<p class="small">Dabigatran: GI upset, most renal accumulation, "least reversible" on the VTE lecture's slide (written before idarucizumab was widely available).</p>
`},
{t:"Fondaparinux and IV direct thrombin inhibitors", lo:[6], y:"M", h:`
<p class="why">These are the "special situations" drugs, above all HIT, where any heparin is forbidden.</p>
<table class="tbl"><tr><th></th><th>Fondaparinux</th><th>Hirudins (bivalirudin, lepirudin, desirudin)</th><th>Argatroban</th></tr>
<tr><td>What it is</td><td>Synthetic copy of heparin's pentasaccharide (MW 1728), higher affinity for AT</td><td>Leech protein (65 amino acids) and analogues; bind thrombin directly, irreversibly, at <b>two sites</b> (bivalent)</td><td>Small <b>univalent</b> direct thrombin inhibitor</td></tr>
<tr><td>Mechanism</td><td>AT-dependent, <span class="k">pure anti-Xa</span> (higher than LMWH)</td><td colspan="2"><span class="k">Direct thrombin inhibitors: don't need antithrombin</span>; also inhibit fibrin-bound thrombin (heparin can't)</td></tr>
<tr><td>Route / dose</td><td>SC. Prophylaxis 2.5 mg daily. Treatment &lt;50 kg 5 mg, 50–100 kg 7.5 mg, &gt;100 kg 10 mg daily</td><td>IV</td><td>IV infusion 1–2 µg/kg/min, no bolus (0.5 µg/kg/min in ICU/trauma)</td></tr>
<tr><td>Half-life</td><td><b>17 h</b> (peak ~5 h)</td><td>Hirudin 80 min; bivalirudin 25–35 min</td><td>45 min</td></tr>
<tr><td>Monitoring</td><td>Not needed</td><td>aPTT 1.5–2.5× baseline</td><td>aPTT 1.5–3.0× baseline, q6h for 24 h then at least q12h</td></tr>
<tr><td>Cleared by</td><td><span class="k">Kidneys</span> (unchanged in urine)</td><td>Kidneys (bivalirudin 20% renal, 80% enzymatic)</td><td><span class="k">Liver (80%)</span>, 20% renal</td></tr>
<tr><td>Reversal</td><td>None specific; recombinant FVIIa can be used</td><td>None</td><td>None</td></tr>
<tr><td>Limits</td><td>Long half-life in bleeding; renal failure</td><td>Immunogenic (anaphylaxis on re-exposure), ICH with thrombolytics in MI, expensive, needs admission</td><td>Hepatic failure; needs admission</td></tr></table>
<p>Uses of the IV DTIs: <span class="k">HIT</span> and acute coronary syndrome with PCI. Fondaparinux is also an alternative in HIT and when a patient reacts to LMWH.</p>
<div class="case">A woman on rivaroxaban for PE develops menorrhagia; switched to dalteparin, she gets a generalised rash, which continues on tinzaparin. On fondaparinux 7.5 mg SC daily the rash resolves: a synthetic pentasaccharide avoids reactions to heparin-derived products.</div>
`},
{t:"Reversal at a glance", lo:[3,5], y:"H", h:`
<p class="why">"Patient on X is bleeding: what do you give?" One table for the whole week.</p>
<table class="tbl"><tr><th>Drug</th><th>Monitor with</th><th>Reverse with</th></tr>
<tr><td>UFH</td><td>aPTT (anti-Xa)</td><td><span class="k">Protamine</span>: 10 mg per 1,000 U, max 100 mg; full reversal</td></tr>
<tr><td>LMWH</td><td>Anti-Xa (if needed)</td><td>Protamine: 1 mg per 100 anti-Xa U if &lt;8 h; <b>partial</b></td></tr>
<tr><td>Fondaparinux</td><td>–</td><td>No specific antidote; rFVIIa</td></tr>
<tr><td>Warfarin</td><td>INR</td><td><span class="k">PCC + IV vitamin K</span> (FFP if no PCC)</td></tr>
<tr><td>Dabigatran</td><td>–</td><td><span class="k">Idarucizumab</span></td></tr>
<tr><td>Rivaroxaban, apixaban, edoxaban</td><td>–</td><td><span class="k">Andexanet alfa</span> (or PCC)</td></tr>
<tr><td>Argatroban, bivalirudin</td><td>aPTT</td><td>None: short half-life, stop the infusion</td></tr></table>
`}
],
rr:["Heparins work via antithrombin. UFH: thrombin + Xa equally (≥18 sugars to bridge thrombin); LMWH: mostly anti-Xa (2–4:1), so no aPTT change.","UFH: t½ 60–90 min, liver clearance (safe in renal failure), aPTT 60–80 s (1.5–2.5×), protamine 10 mg/1000 U (max 100 mg).","LMWH: SC, t½ 3–6 h, no monitoring (anti-Xa if pregnant/renal), renally cleared, protamine only partial. Less bleeding, osteoporosis and HIT than UFH; home treatment.","Warfarin: blocks VKORC1 → ↓ II, VII, IX, X, C, S. VII falls first (3–8 h), II last (60–72 h); protein C falls early → overlap heparin 5–7 d.","INR 2–3 for VTE/AF; 2.5–3.5 mechanical mitral. Serious/life-threatening bleed: hold, vit K 10 mg IV + PCC (or FFP).","DOACs: rivaroxaban, apixaban, edoxaban = Xa; dabigatran = thrombin (80% renal, prodrug, 6% bioavailable). P-gp/3A4 inhibitors ↑ bleeding; inducers (rifampin, carbamazepine, phenytoin, St John's wort) ↑ clots.","Antidotes: idarucizumab (dabigatran, 5 g IV), andexanet (Xa inhibitors), protamine (heparins), PCC + vit K (warfarin).","Fondaparinux: synthetic pentasaccharide, pure anti-Xa, SC, t½ 17 h, renal, no antidote. IV DTIs (bivalirudin, argatroban: liver) need no AT; used for HIT and PCI."],
cards:[["How do heparins work?","Bind antithrombin through a pentasaccharide and accelerate its inhibition of thrombin and Xa (>1000×)."],["Why does UFH inhibit thrombin but LMWH mostly doesn't?","Thrombin inhibition needs chains ≥18 sugars to bridge AT and thrombin; most LMWH chains are shorter."],["UFH half-life and clearance?","60–90 minutes; liver/RES, so safe in renal failure."],["How is UFH monitored and the target?","aPTT, 60–80 s (1.5–2.5× baseline); or anti-Xa 0.3–0.7 U/mL."],["Protamine dose for UFH?","10 mg per 1,000 units heparin, slow IV, max 100 mg."],["Why does LMWH not prolong the aPTT?","High anti-Xa to anti-IIa ratio (2:1 to 4:1)."],["When would you measure anti-Xa levels on LMWH?","Pregnancy, renal failure (or extremes of weight)."],["How is LMWH cleared?","By the kidneys; accumulates in renal failure."],["Does protamine fully reverse LMWH?","No: reverses anti-IIa but only partially anti-Xa."],["Enzyme warfarin inhibits?","Vitamin K epoxide reductase (VKORC1)."],["Which vitamin K–dependent factor falls first on warfarin? Last?","Factor VII (t½ 3–8 h) first; prothrombin II (60–72 h) last."],["Why overlap warfarin with heparin?","Warfarin takes days to lower thrombin and lowers protein C early (prothrombotic); overlap 5–7 days."],["Target INR for VTE or atrial fibrillation?","2.0–3.0"],["Target INR for a mechanical mitral valve?","2.5–3.5"],["Warfarin, INR 6, no bleeding?","Omit 1–2 doses and monitor (or omit and give vitamin K ≤5 mg PO if high bleeding risk)."],["Warfarin with life-threatening bleeding?","Hold warfarin, give PCC (or FFP) plus vitamin K 10 mg slow IV."],["Which DOAC targets thrombin?","Dabigatran"],["Which DOAC has the highest renal clearance?","Dabigatran (80%)."],["Effect of rifampin or carbamazepine on DOACs?","Induce P-gp/CYP3A4, lower levels, raise thrombosis risk."],["Antidote for dabigatran and dose?","Idarucizumab 5 g IV (two 2.5 g vials)."],["Antidote for Xa inhibitors?","Andexanet alfa"],["Which anticoagulant for a mechanical heart valve?","Warfarin (VKA)"],["What is fondaparinux?","Synthetic heparin pentasaccharide; AT-dependent pure anti-Xa, SC, t½ 17 h, renally cleared."],["Do direct thrombin inhibitors need antithrombin?","No."],["Two main uses of IV direct thrombin inhibitors?","HIT and acute coronary syndrome/PCI."]]}
]},
{name:"4 · Reading the evidence", lectures:[
{id:"w10-appraisal", title:"Critical Appraisal: Clinical Trial Design", who:"Dr. Pallav Garg", y:2, mins:9,
big:"A trial result is only as good as its design: randomisation and blinding protect against bias and confounding, the analysis must follow what was randomised, and the numbers (p-value, confidence interval, ARR, NNT) tell you whether a difference is real and whether it matters.",
los:["Explain bias, chance and confounding, and how trial design minimises each","Describe randomisation, blinding and the strengths and limits of randomised trials","Distinguish superiority, non-inferiority and equivalence trials, and intention-to-treat from per-protocol analysis","Interpret endpoints, p-values, confidence intervals, type I and II error, power and sample size","Calculate absolute risk reduction, relative risk, relative risk reduction and number needed to treat","Distinguish internal from external validity and interpret subgroup analyses"],
secs:[
{t:"Evidence-based medicine and study designs", lo:[1], y:"M", h:`
<p class="why">Know where a randomised trial sits among study designs, and why it's only ethical when nobody knows the answer.</p>
<p><b>Evidence-based medicine</b> sits where three things overlap: the <b>best research evidence</b>, <b>clinical expertise</b> and <b>patient values</b>.</p>
<table class="tbl"><tr><th>Descriptive</th><th>Analytical: observational</th><th>Analytical: experimental</th></tr>
<tr><td>Correlational; qualitative studies (interviews); case studies and reports</td><td>Cohort, case-control, cross-sectional</td><td><span class="k">Randomised controlled trial</span>, non-randomised trial, community trial</td></tr></table>
<p><b>Equipoise</b>: an ethical concept. A trial is only ethical where there is <b>genuine uncertainty</b>. Two conditions: (1) no evidence that any treatment in the trial is better than another, and (2) no evidence that a therapy outside the trial is better than those being tested.</p>
`},
{t:"Bias, chance and confounding", lo:[1], y:"H", h:`
<p class="why">The three ways a result can be wrong. Each has a different fix.</p>
<table class="tbl"><tr><th></th><th>Chance</th><th>Bias</th></tr>
<tr><td>Type of error</td><td>Random</td><td><span class="k">Systematic</span>: favours some outcomes over others</td></tr>
<tr><td>Larger sample</td><td>Errors cancel out in the long run</td><td><span class="k">Does not cancel out</span>, whatever the sample size</td></tr>
<tr><td>Result</td><td><b>Imprecise</b></td><td><b>Inaccurate</b></td></tr></table>
<p><b>Bias</b> enters when data are gathered (sampling) or analysed, and undermines <b>internal validity</b>. Avoid it at the <b>design</b> stage. Types: selection bias; <b>lead time bias</b> (survival looks longer because screening found the disease earlier); <b>length time bias</b> (screening picks up more slowly progressing cases, so survival looks longer); information bias (recall, measurement, misclassification); publication bias. To minimise: randomise, double-blind, and analyse what was randomised (intention to treat).</p>
<p><b>Confounding</b>: an apparent direct, causal link between an exposure and an outcome that actually exists because of an unconsidered third variable. A confounder must:</p>
<ol class="steps"><li>be a risk factor for the outcome (disease);</li><li>be associated with the exposure in the population; and</li><li><span class="k">not lie on the causal pathway</span> between exposure and disease.</li></ol>
<p><b>Control for confounding</b>: in trials, <span class="k">randomisation</span>; in observational studies, restriction, matching, stratification, multivariable techniques.</p>
`},
{t:"Randomisation and blinding", lo:[2], y:"H", h:`
<p class="why">These are the two design features that make an RCT trustworthy.</p>
<div class="cmp"><div><h5>Randomised study</h5><ul><li>Treatment allocated <b>randomly</b> (e.g. drug-eluting vs bare metal stent), reducing bias</li><li>Measured <b>and unmeasured</b> covariates expected to balance between groups</li><li>Confounding is not a threat to internal validity; the observed difference is an unbiased estimate of the true difference</li></ul></div><div><h5>Observational study</h5><ul><li>Analysed by the treatment actually received</li><li>Why a patient got a treatment may be confounded (sicker patients got the older stent)</li></ul></div></div>
<p>A well-conducted RCT is the <span class="k">most reliable method and the highest level of evidence</span>, the gold standard for testing a hypothesis and making causal inferences. Disadvantages: patients aren't randomly <i>selected</i> from the population (so results may not generalise; e.g. the COURAGE trial), and trials are expensive and slow.</p>
<p><b>Blinding</b>: outcomes should be assessed without knowing the treatment assignment, especially when endpoints are <b>subjective</b>. Where no standard therapy exists, blinding needs a placebo.</p>
<table class="tbl"><tr><th>Term</th><th>Who doesn't know the allocation</th></tr>
<tr><td>Open label</td><td>Everyone knows</td></tr>
<tr><td>Single blind</td><td>Either the patient or the clinician</td></tr>
<tr><td><span class="k">Double blind</span></td><td>Patient and investigators</td></tr>
<tr><td>Triple blind</td><td>Patient, investigators and analysts</td></tr>
<tr><td>Unblinding</td><td>Allocation disclosed</td></tr></table>
`},
{t:"Trial phases, protocol and designs", lo:[2,3], y:"H", h:`
<table class="tbl"><tr><th>Phase</th><th>Objective</th><th>Usual number</th></tr>
<tr><td>1</td><td>Safety (not efficacy); find a tolerated dose</td><td>10–30</td></tr>
<tr><td>2</td><td>Efficacy and safety</td><td>50–100</td></tr>
<tr><td>3</td><td>Compare with standard therapy (or placebo if none) in a large trial</td><td>100–1,000</td></tr>
<tr><td>4</td><td>Post-marketing surveillance: late, rare adverse events</td><td>&gt;1,000</td></tr></table>
<p><b>A study protocol</b> covers: background and rationale, objective, design, eligibility, enrolment and randomisation, treatments, <b>primary and secondary endpoints</b>, clinical evaluations, statistics (sample size, power, analysis plan), data collection, data safety monitoring, and the plain-language consent form. The <b>CONSORT diagram</b> tracks every participant through enrolment, allocation, follow-up and analysis.</p>
<p><b>RCT designs</b>: placebo control (no standard therapy); standard therapy vs experimental; standard therapy + placebo vs standard + experimental (combination); <b>2 × 2 factorial</b> (placebo, A, B, A + B); <b>cross-over</b> (each patient gets both, with a washout between).</p>
<table class="tbl"><tr><th>Trial type</th><th>Aims to show the new treatment is…</th></tr>
<tr><td><b>Superiority</b></td><td>Better than the comparator</td></tr>
<tr><td><b>Non-inferiority</b></td><td>Not worse by more than a pre-stated margin (<span class="k">delta</span>)</td></tr>
<tr><td><b>Equivalence</b></td><td>Different only by a clinically unimportant amount: the true difference lies between a lower and upper margin</td></tr></table>
<p>The <b>non-inferiority margin (delta)</b> must be <span class="k"><b>pre-specified</b></span>, based on clinical judgement and statistics. It is the most efficacy you are willing to give up. A positive non-inferiority trial means the new therapy is better than, or no worse than the control by more than delta.</p>
`},
{t:"Intention-to-treat vs per-protocol", lo:[3], y:"H", h:`
<p class="why">"Analyse what you randomised" is the single most common appraisal question.</p>
<div class="cmp"><div><h5>Intention-to-treat (ITT)</h5><ul><li>Analyse by the group <b>assigned</b>, not by treatment received (includes those who got the wrong drug, stopped, died or were lost)</li><li>De facto standard; required by most journals and regulators</li><li><b>Pros</b>: keeps the balance from randomisation; <span class="k">unbiased estimate</span> of effect; closer to the real world</li><li><b>Cons</b>: may be too conservative with non-adherence; hard to interpret if many cross over</li></ul></div>
<div><h5>Per-protocol (PP)</h5><ul><li>Only patients who completed the assigned treatment</li><li>Usually gives a <b>larger</b> effect estimate</li><li><b>Concerns</b>: groups are no longer balanced (breaks randomisation); dropouts may differ (sicker patients excluded from the treated arm), making the drug look better; smaller sample, less power</li><li>Not real life: <span class="k">likely to exaggerate the effect</span></li></ul></div></div>
`},
{t:"Endpoints", lo:[4], y:"H", h:`
<ul><li><b>Primary endpoint</b>: the main outcome. It drives the sample size and power. Ideally <b>one</b>, defined before the study starts; clinically relevant, biologically important and assessable without bias; frequent enough to give power; assessed over a sensible time frame.</li>
<li>Usually <b>binary</b> ("success" or "failure"); groups are compared by the difference in event rates (P1 − P2). A superiority trial tests the <b>null hypothesis</b> H0: P1 − P2 = 0 against the alternative HA: P1 − P2 ≠ 0.</li>
<li><b>Composite endpoint</b>: two or more binary events (common in cardiovascular trials); a patient with <b>any</b> component counts, and <span class="k">all components are weighted equally</span>. Include the events of interest and "anything worse" such as death, to avoid competing-risk bias.</li></ul>
<div class="cmp"><div><h5>Composite: advantage</h5><ul><li>More events → <b>smaller sample size</b> for the same power</li></ul></div><div><h5>Composite: disadvantages</h5><ul><li>Components treated as equal regardless of clinical importance</li><li><span class="k">Misleading if the effect is driven by a softer component</span></li><li>Hard to interpret if components move in opposite directions (bleeding vs ischemic)</li></ul></div></div>
`},
{t:"P-values, confidence intervals, error and power", lo:[4], y:"H", h:`
<p class="why">Definitions to know word for word.</p>
<ul><li><span class="k">p-value</span>: the probability of observing what we observed, or something more extreme, <b>if the null hypothesis is true</b>. ≤0.05 is usually called significant; some trials demand more (e.g. 0.025).</li>
<li>Numbers matter, not just percentages: 10% vs 20% event rates give p = 0.53 with 10 patients (1 vs 2 events), 0.16 with 50, and <b>0.048</b> with 100.</li>
<li><b>Confidence interval</b>: if the 95% CI for the difference excludes zero, the result is significant at p &lt;0.05; the further it is from zero, the smaller the p-value. A CI crossing zero (e.g. p = 0.20) = superiority not shown.</li>
<li>One-sided test: difference expected in one direction only; needs a smaller sample. <b>Two-sided</b>: direction unknown; the usual choice.</li></ul>
<table class="tbl"><tr><th></th><th>What happens</th><th>Also called</th><th>Usual setting</th></tr>
<tr><td><span class="k">Type I error (α)</span></td><td>Finds a difference that isn't real</td><td>False positive</td><td>0.05</td></tr>
<tr><td><span class="k">Type II error (β)</span></td><td>Misses a difference that is real</td><td>False negative</td><td>–</td></tr>
<tr><td><b>Power</b> = 1 − β</td><td>Probability of finding a true difference</td><td>–</td><td>≥80%</td></tr></table>
<p><b>Sample size</b> depends on: the expected difference between groups (Δ = P1 − P2), the response rate in one (usually the control) group, α, power, one- vs two-sided test, and the expected drop-out and non-compliance.</p>
`},
{t:"Quantifying treatment effects: ARR, RRR, NNT", lo:[5], y:"H", h:`
<p class="why">You will be asked to calculate these. Practise with the lecture's stroke example.</p>
<table class="tbl"><tr><th>Measure</th><th>Formula</th></tr>
<tr><td>Absolute risk (AR)</td><td>Events in a group ÷ people in that group</td></tr>
<tr><td><span class="k">Absolute risk reduction (ARR)</span></td><td>AR control − AR treatment</td></tr>
<tr><td><span class="k">Relative risk (RR)</span></td><td>AR treatment ÷ AR control</td></tr>
<tr><td><span class="k">Relative risk reduction (RRR)</span></td><td>1 − RR = (AR control − AR treatment) ÷ AR control</td></tr>
<tr><td><span class="k">Number needed to treat (NNT)</span></td><td>1 ÷ ARR: how many must be treated to prevent one bad outcome</td></tr></table>
<div class="case">Stroke: placebo 20% per year, treatment 15% per year.<br>ARR = 0.20 − 0.15 = <b>0.05 (5%)</b>. RR = 0.15 ÷ 0.20 = <b>0.75</b>. RRR = 1 − 0.75 = <b>25%</b>. NNT = 1 ÷ 0.05 = <b>20</b>.</div>
<p class="small">The RRR (25%) sounds more impressive than the ARR (5%). Always ask for the absolute numbers.</p>
`},
{t:"Validity and subgroup analysis", lo:[6], y:"M", h:`
<div class="cmp"><div><h5>Internal validity</h5><ul><li>Was the method correct (randomisation, blinding, analysis)?</li></ul></div><div><h5>External validity</h5><ul><li>Is the sample representative of the population?</li><li>How <b>generalisable</b> are the findings?</li></ul></div></div>
<p><b>Subgroup analyses</b> ask whether the effect differs between types of patients. But:</p>
<ul><li>Many subgroups = <span class="k">multiple testing → false positives</span>.</li>
<li>Subgroups are <b>underpowered</b> → false negatives are common too.</li>
<li>Pre-specify them, interpret cautiously, and treat findings as <span class="k">hypothesis-generating</span>, to be tested in further trials.</li></ul>
`}
],
rr:["EBM = best evidence + clinical expertise + patient values. Equipoise: trials only where genuine uncertainty exists.","Chance = random, imprecise, shrinks with sample size. Bias = systematic, inaccurate, doesn't shrink; prevent it at design (randomise, blind, ITT).","Lead time bias: earlier detection inflates survival. Length time bias: screening finds slow disease.","Confounder: linked to exposure, risk factor for outcome, not on the causal path. Randomisation balances measured and unmeasured confounders.","Blinding: single (patient or clinician), double (patient + investigators), triple (+ analysts). Vital for subjective endpoints.","Phases: 1 safety/dose (10–30), 2 efficacy (50–100), 3 vs standard (100–1000), 4 post-marketing (>1000). Non-inferiority needs a pre-specified delta.","ITT: analyse as randomised, unbiased, conservative. Per-protocol: completers only, exaggerates effect.","p-value = probability of the result (or more extreme) if H0 true. Type I (α, 0.05) = false positive; type II (β) = false negative; power = 1 − β (≥80%).","ARR = ARc − ARt; RR = ARt/ARc; RRR = 1 − RR; NNT = 1/ARR. 20% vs 15%: ARR 5%, RR 0.75, RRR 25%, NNT 20.","Subgroups: multiple testing (false positives), underpowered (false negatives); hypothesis-generating only."],
cards:[["Three components of evidence-based medicine?","Best research evidence, clinical expertise, patient values."],["What is equipoise?","Genuine uncertainty about which treatment is better; required for a trial to be ethical."],["Bias vs chance?","Bias = systematic error, gives inaccurate results, not fixed by sample size. Chance = random error, gives imprecise results, shrinks with larger samples."],["Define lead time bias.","Apparent longer survival because screening detected disease earlier than clinical presentation."],["Define length time bias.","Apparent longer survival because screening picks up more slowly progressing cases."],["Three criteria for a confounder?","Risk factor for the outcome; associated with the exposure; not on the causal pathway."],["Why does randomisation control confounding?","Balances measured and unmeasured covariates between groups."],["Define double blind.","Both patient and investigators are unaware of treatment allocation."],["Main aim and size of a phase 1 trial?","Safety and tolerated dose; 10–30 patients."],["What is phase 4?","Post-marketing surveillance for late, rare adverse events (>1000 patients)."],["What is a non-inferiority margin (delta)?","Pre-specified maximum loss of efficacy acceptable for the new treatment to be called non-inferior."],["Define intention-to-treat analysis.","Analysis by assigned group, regardless of treatment actually received."],["Advantages of ITT?","Keeps randomisation balance, unbiased estimate, reflects the real world."],["Main problem with per-protocol analysis?","Breaks randomisation balance and tends to exaggerate the treatment effect."],["Advantage and main risk of a composite endpoint?","Smaller sample size; may be driven by a softer, less important component."],["Define the p-value.","Probability of observing the result, or more extreme, if the null hypothesis is true."],["Type I error?","False positive: finding a difference that doesn't exist (α, usually 0.05)."],["Type II error?","False negative: missing a true difference (β)."],["Define power and its usual minimum.","1 − β, the probability of detecting a true difference; usually ≥80%."],["Factors in a sample size calculation?","Expected difference, control event rate, α, power, one- vs two-sided, drop-out/non-compliance."],["95% CI for a difference excludes zero: meaning?","Statistically significant at p <0.05."],["Formula for NNT?","1 ÷ absolute risk reduction."],["Control 20%, treatment 15%: ARR, RR, RRR, NNT?","ARR 5%, RR 0.75, RRR 25%, NNT 20."],["Internal vs external validity?","Internal: was the method sound. External: are results generalisable to the population."],["Two problems with subgroup analyses?","Multiple testing → false positives; underpowered → false negatives."]]}
]}

]});
