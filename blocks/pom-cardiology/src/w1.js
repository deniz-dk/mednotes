// Week 1 · The normal heart: structure, electricity, flow and drugs (Jan 4 to 8, 2027)
BK.weeks.push({n:1, title:"The normal heart: structure, electricity, flow and drugs", blurb:"How the heart is built and wired, how its cells fire and how the ECG records them, how the pump fills and ejects and how blood pressure and flow are controlled, and the first cardiovascular and autonomic drugs that act on all of it.", groups:[
{name:"1 · Anatomy and electricity", lectures:[
{id:"c1-ephys", title:"Cardiac Electrical Physiology", who:"Dr. Granton", y:3, mins:20,
big:"Potassium leaking out makes a resting cardiac cell about −90 mV inside; fast sodium channels make the upstroke, slow calcium channels make the plateau that skeletal muscle lacks, and SA node cells leak positive ions until they fire on their own, so the beat they start runs SA node → AV node → bundle of His → bundle branches → Purkinje fibres.",
los:["Describe an action potential and define its components.","Compare and contrast a cardiac action potential with that of skeletal muscle cells.","List the ion channels involved in each phase of the cardiac action potential.","Describe the concept of rhythmicity.","Outline the normal cardiac conduction system and describe the usual sequence of electrical transmission."],
secs:[
{t:"Membrane potential and the action potential", lo:[1], y:"H", h:`
<p class="why">Every ECG wave, arrhythmia and antiarrhythmic drug in this block is a change to this resting potential or to the channels that disturb it.</p>
<table class="tbl"><tr><th>Ion</th><th>Inside</th><th>Outside</th></tr>
<tr><td>K+</td><td><b>140 mEq/L</b></td><td>4 mEq/L</td></tr>
<tr><td>Na+</td><td>14 mEq/L</td><td><b>140 mEq/L</b></td></tr></table>
<ul><li>The <b>Na+/K+ pump</b> (ATP) moves 3 Na+ out for 2 K+ in and keeps these gradients.</li>
<li>An ion's effect on the membrane potential depends on three things: its <b>charge</b>, the membrane's <b>permeability</b> to it, and its <b>concentration</b> on each side.</li>
<li>At rest the leak channels are far more permeable to K+ than Na+. K+ leaks out until the negative charge left inside balances the pull of its gradient, so <span class="k">the resting membrane potential is negative inside (about −90 mV) and potassium matters far more than sodium</span>. The pump adds a little.</li></ul>
<p><b>Parts of an action potential</b> (a rapid change in electrical potential across a membrane that spreads along it):</p>
<ol class="steps"><li><b>Resting:</b> the membrane is polarized.</li>
<li><b>Depolarization:</b> a stimulus reaches <b>threshold</b>, <span class="k">voltage-gated Na+ channels open</span> and Na+ rushes in, so the inside turns positive.</li>
<li><b>Repolarization:</b> Na+ channels close (inactivate) and voltage-gated K+ channels open slowly, returning the cell toward rest.</li></ol>
<p>Na+ channels have an <b>activation gate</b> and an <b>inactivation gate</b>: resting (−90 mV, closed but ready), activated (open), then inactivated (closed and not ready). The <span class="k">absolute refractory period</span> is the brief time when no stimulus, however strong, can fire another action potential, because the Na+ channels (Ca2+ channels in some cells) are inactivated.</p>
<div class="box"><b>Clinical link:</b> local anesthetics (lidocaine, procaine) <span class="k">block voltage-gated Na+ channels</span>, so pain fibres cannot fire.</div>
`},
{t:"Cardiac vs skeletal action potentials", lo:[2], y:"H", h:`
<p class="why">The plateau is what makes heart muscle different: it lengthens each beat and the refractory period, and it is where calcium for contraction comes in.</p>
<div class="cmp"><div><h5>Both</h5><ul><li><b>Fast voltage-gated Na+ channels</b> cause the rapid initial spike</li></ul></div><div><h5>Cardiac only</h5><ul><li>A <span class="k">plateau</span> from <b>slow voltage-gated Ca2+ channels</b>, which open more slowly and hold the membrane positive</li><li>Much longer duration than a skeletal muscle action potential</li></ul></div></div>
<p>In the plateau, Ca2+ coming in <span class="k">balances the K+ going out</span>, so the potential stays flat. When the Ca2+ channels finally close, K+ efflux wins and repolarization resumes. Calcium influx is the main reason the cardiac action potential looks different from skeletal muscle.</p>
`},
{t:"The five phases and their channels", lo:[3], y:"H", h:`
<p class="why">"Which ion moves in which phase" is the most-asked question from this lecture, and every antiarrhythmic class later is named for the phase it blocks.</p>
<table class="tbl"><tr><th>Phase</th><th>Name</th><th>Channels</th></tr>
<tr><td><b>0</b></td><td>Depolarization</td><td><span class="k">Fast Na+ channels open: Na+ rushes in</span></td></tr>
<tr><td><b>1</b></td><td>Early repolarization</td><td>Fast Na+ channels close (inactivate); K+ channels open, K+ leaves</td></tr>
<tr><td><b>2</b></td><td>Plateau</td><td><span class="k">Slow Ca2+ channels open: Ca2+ enters</span>, balancing K+ efflux</td></tr>
<tr><td><b>3</b></td><td>Late repolarization</td><td>Ca2+ channels close; K+ keeps flowing out</td></tr>
<tr><td><b>4</b></td><td>Resting membrane potential</td><td>Leak channels and the Na+/K+ pump hold about −90 mV</td></tr></table>
<p>The slow Ca2+ channels actually begin opening during phase 0 and are shut off by the rising cytosolic Ca2+.</p>
<div class="warn"><b>Clinical relevance:</b> the phases depend on the ion balance across the membrane, so derangements cause heart failure and life-threatening arrhythmias. <span class="k">Never give potassium rapidly</span>: a fast K+ bolus will almost certainly cause cardiac arrest.</div>
`},
{t:"Rhythmicity: why the SA node paces", lo:[4], y:"H", h:`
<p class="why">Explains why the heart beats on its own, why heart rate can be changed by nerves, and what happens when the pacemaker fails.</p>
<p>The <b>sino-atrial (SA) node</b>, in the right atrium just below the opening of the superior vena cava, is the <span class="k">natural pacemaker</span>. Its fibres excite themselves:</p>
<ol class="steps"><li>Its resting potential is only about <span class="k">−55 to −60 mV</span>.</li>
<li>A greater <span class="k">"leak" of Na+ and Ca2+ into the cell</span> than in other cardiac or skeletal cells makes the potential drift upward.</li>
<li>At a threshold of about <b>−40 mV</b>, voltage-gated Ca2+ channels open and an action potential fires.</li>
<li>Repolarization: inward channels inactivate and voltage-gated K+ channels open.</li></ol>
<ul><li>Other parts of the conduction system can also depolarize spontaneously (if the SA node fails, the <b>AV node</b> can take over), but at a <span class="k">slower intrinsic rate</span>. These are the heart's backup pacemakers.</li>
<li>If the backups also fail: cardiogenic shock or cardiac arrest, needing an emergency <b>artificial pacemaker</b>, either on the chest wall or by a wire into the right ventricle.</li></ul>
<p class="small">The notes say Ca2+ channels fire the SA node action potential at threshold, and later that repolarization follows "sodium channel" inactivation; either way, the slow inward current, not the fast Na+ spike, drives nodal firing.</p>
`},
{t:"The conduction system and timing", lo:[5], y:"H", h:`
<p class="why">The path and its delays are the map you read every ECG against: a long PR is AV node delay, a wide QRS is slow spread through the ventricles.</p>
<ol class="steps"><li><b>SA node</b> fires and the impulse spreads through atrial muscle.</li>
<li><b>Internodal pathways</b> carry it to the <b>AV node</b>.</li>
<li><b>AV bundle (bundle of His)</b> leaves the AV node. There is a <span class="k">delay at the AV node and AV bundle</span> before the ventricles.</li>
<li>The impulse races down the <b>right and left bundle branches</b> into the <b>Purkinje fibres</b>, which penetrate about a third of the way into the muscle and become continuous with it.</li></ol>
<p>The AV node normally conducts <span class="k">in one direction only</span>, atria to ventricles.</p>
<table class="tbl"><tr><th>Segment</th><th>Time</th></tr>
<tr><td>SA node → AV node</td><td>0.03 s</td></tr>
<tr><td>AV node → Purkinje system</td><td><b>0.13 s</b> (the longest step)</td></tr>
<tr><td>Purkinje → ventricular muscle</td><td>0.03 s</td></tr>
<tr><td>Through the muscle</td><td>0.03 s</td></tr>
<tr><td>SA node → most ventricular muscle</td><td>about 0.19 s</td></tr></table>
<p class="small">The notes give the whole trip as 0.19 s, but the four listed steps add up to 0.22 s; learn the order and that the AV delay is the biggest piece.</p>
`},
{t:"Case readings: drugs and potassium on the action potential", lo:[1,3], y:"M", h:`
<p class="why">The two case reports attached to this module show the channel physiology at the bedside: one poison blocks Na+ channels, the other changes the resting potential.</p>
<p class="small">These are background readings that came with the module; the slides do not test them directly.</p>
<div class="case"><b>Tricyclic antidepressant (TCA) overdose:</b> seizures, then a wide-complex tachycardia and repeated pulseless VT arrests. TCAs <span class="k">block cardiac fast Na+ channels</span> (a quinidine-like effect), so phase 0 slows and the <b>QRS widens</b> (its width predicts severity); the QT and PR also lengthen. They are also anticholinergic and block NE reuptake (the commonest rhythm is <b>sinus tachycardia</b>) and block α receptors (hypotension). <span class="k">Sodium bicarbonate is first line</span> (narrows the QRS, raises BP); lidocaine (class Ib) is for refractory arrhythmias, while class Ia and Ic Na+ blockers are avoided.</div>
<div class="case"><b>Hyperkalemia (K+ 10 mEq/L) mistaken for VT</b> in a dialysis patient with a QRS of 238 ms. A high outside K+ makes the resting potential <b>less negative</b> (−90 → −80 mV), so fewer Na+ channels are available, phase 0 rises slowly and conduction slows. Faster K+ efflux shortens repolarization.</div>
<table class="tbl"><tr><th>Serum K+ (mEq/L)</th><th>ECG</th></tr>
<tr><td>&gt; 5.5</td><td><span class="k">Narrow-based, peaked T waves</span> (earliest sign; only some patients show it)</td></tr>
<tr><td>&gt; 6.5</td><td>Wide QRS, long PR (may look like a bundle branch block)</td></tr>
<tr><td>8-9</td><td>SA node drives the ventricles with no atrial activity: no P waves, wide QRS, mimics VT</td></tr>
<tr><td>~10</td><td>Junctional rhythm, then QRS merges with T into a <b>sine wave</b></td></tr></table>
<p><b>Treatment in three steps:</b> (1) <span class="k">IV calcium first</span> to stabilize the membrane (works in 1-3 min, lasts 30-60 min); (2) shift K+ into cells: insulin with dextrose (Na+/K+ pump), β2 agonist (albuterol), bicarbonate only with severe acidosis; (3) remove K+: exchange resin, or dialysis.</p>
`}],
rr:["K+ 140 inside / 4 outside; Na+ 140 outside / 14 inside; kept by the Na+/K+ pump (3 Na+ out, 2 K+ in).","Resting potential about −90 mV, negative inside, set mainly by K+ because the membrane is most permeable to it.","Three determinants of an ion's effect: charge, permeability, concentration gradient.","Threshold → voltage-gated Na+ channels open (depolarization); Na+ inactivation + slow K+ opening (repolarization); absolute refractory period = Na+ channels inactivated.","Cardiac AP has a plateau from slow voltage-gated Ca2+ channels; both cardiac and skeletal have the fast Na+ spike.","Phase 0 Na+ in; 1 Na+ closes, K+ out; 2 Ca2+ in (plateau); 3 Ca2+ closes, K+ out; 4 rest.","SA node: resting −55 to −60 mV, Na+ and Ca2+ leak in, fires at about −40 mV; backups (AV node) are slower.","SA → atria → internodal pathways → AV node (delay, one-way) → His → bundle branches → Purkinje; about 0.19 s.","Never give K+ rapidly; lidocaine blocks Na+ channels.","TCA overdose: Na+ channel block → wide QRS, treat with bicarbonate; hyperkalemia: peaked T → wide QRS → sine wave, treat with calcium first."],
cards:[["What sets the resting membrane potential of a cardiac cell?","Mainly K+ leaking out down its gradient (the membrane is far more permeable to K+); the Na+/K+ pump contributes."],["Approximate resting potential of a ventricular myocyte?","About −90 mV (negative inside)."],["Intracellular and extracellular K+ concentrations?","About 140 mEq/L inside and 4 mEq/L outside."],["Three factors that decide how an ion affects the membrane potential?","Its charge, the membrane's permeability to it, and its concentration on each side."],["What opens at threshold to depolarize a nerve or myocyte?","Voltage-gated (fast) Na+ channels."],["What causes repolarization in a typical action potential?","Na+ channels inactivate and voltage-gated K+ channels open slowly."],["Why is there an absolute refractory period?","Voltage-gated Na+ channels (Ca2+ channels in some cells) are inactivated and cannot reopen yet."],["How do local anesthetics work?","They block voltage-gated Na+ channels, making them harder to open."],["What causes the plateau of the cardiac action potential?","Slow voltage-gated Ca2+ channels: Ca2+ influx balances K+ efflux."],["What do cardiac and skeletal action potentials share?","A rapid initial spike from fast voltage-gated Na+ channels."],["Phase 0 of the cardiac action potential?","Depolarization: fast Na+ channels open, Na+ rushes in."],["Phase 1?","Early repolarization: fast Na+ channels close, K+ channels open and K+ leaves."],["Phase 2?","Plateau: slow Ca2+ channels open and Ca2+ enters."],["Phase 3?","Late repolarization: Ca2+ channels close while K+ keeps flowing out."],["Phase 4?","Resting membrane potential."],["What closes the slow Ca2+ channels?","Rising cytosolic Ca2+ (they start opening in phase 0)."],["Why must potassium never be given as a rapid IV bolus?","A sudden rise in K+ disrupts the action potential and will almost certainly cause cardiac arrest."],["Where is the SA node?","In the right atrium just below the opening of the superior vena cava."],["Resting potential of SA node cells?","About −55 to −60 mV."],["Why can SA node cells fire on their own?","A greater leak of Na+ and Ca2+ into the cell makes the potential drift up to threshold (about −40 mV)."],["What takes over if the SA node fails?","Other conduction tissue such as the AV node, at a slower intrinsic rate."],["Order of normal conduction?","SA node → atria/internodal pathways → AV node → AV bundle (His) → right and left bundle branches → Purkinje fibres."],["Where is conduction delayed?","At the AV node and AV bundle (AV node to Purkinje about 0.13 s)."],["In which direction does the AV node normally conduct?","One direction only: atria to ventricles."],["How long from SA node to most ventricular muscle?","About 0.19 s."],["Why does a TCA overdose widen the QRS, and what is first-line treatment?","TCAs block cardiac fast Na+ channels; give sodium bicarbonate."],["Earliest ECG sign of hyperkalemia?","Narrow-based peaked T waves (K+ above about 5.5)."],["Why does hyperkalemia slow conduction?","The resting potential becomes less negative, so fewer Na+ channels are available and phase 0 rises slowly."],["First treatment for hyperkalemia with ECG changes?","IV calcium to stabilize the membrane, then shift K+ into cells (insulin with dextrose), then remove it."]]},

{id:"c1-ecg", title:"Introduction to ECGs", who:"Dr. Gula", y:3, mins:25,
big:"The ECG is the sum of the heart's electrical vectors seen from 12 directions: a wave heading toward a lead's positive pole writes upward, so the P, QRS and T waves, their intervals and the leads they change tell you rate, conduction, chamber size and where the heart is ischemic.",
los:["Relate cardiac activation to the P wave, QRS complex and T wave","Name the 12 leads and the regions of the left ventricle each group views","Read ECG paper for time and voltage and calculate heart rate","Know the normal PR, QRS and QT intervals","Recognise the ECG changes of ischemia, infarction, chamber hypertrophy and bundle branch block"],
secs:[
{t:"How the ECG sees the heart", lo:[1], y:"H", h:`
<p class="small">This module has no objectives slide; the objectives above are built from its headings and question slides. The recommended Dubin ECG textbook that goes with it was not available, so these notes use the slides only.</p>
<p class="why">Once you know why a wave points up or down in a lead, every pattern later (axis, bundle branch block, infarct location) is just geometry.</p>
<p>Sinus activation runs <b>SA node → AV node → bundle of His → right and left bundle branches → Purkinje fibres</b>. Each cell's local signal has three parts (depolarization, plateau, repolarization); the surface ECG is the <span class="k">vector sum of the whole heart</span>.</p>
<table class="tbl"><tr><th>Wave of depolarization relative to the lead's positive electrode</th><th>Deflection</th></tr>
<tr><td>Heading toward it</td><td><span class="k">Upright (positive)</span></td></tr>
<tr><td>Heading away from it</td><td>Downward (negative)</td></tr>
<tr><td>Perpendicular to it</td><td>Biphasic (up and down)</td></tr></table>
<p>The slides show this with an "eye" placed at the apex (tall R), above the atria looking down (deep negative QRS) and side-on (biphasic QRS).</p>
`},
{t:"The 12 leads", lo:[2], y:"H", h:`
<p class="why">Each group of leads watches one wall of the left ventricle, so the leads that change tell you which coronary territory is in trouble.</p>
<div class="cmp"><div><h5>Limb leads (frontal plane)</h5><ul><li><b>Bipolar: I, II, III</b>, the sides of Einthoven's triangle (right arm, left arm, foot): I runs right arm → left arm, II right arm → foot, III left arm → foot</li><li><b>Unipolar (augmented): aVR, aVL, aVF</b></li></ul></div><div><h5>Chest leads (horizontal plane)</h5><ul><li><b>V1-V6</b>, unipolar leads "looking" into the heart across the chest from right of the sternum to the left side</li></ul></div></div>
<table class="tbl"><tr><th>LV region</th><th>Leads</th></tr>
<tr><td>Anterior</td><td><span class="k">V1, V2, V3</span></td></tr>
<tr><td>Lateral</td><td><span class="k">I, aVL, V4, V5, V6</span></td></tr>
<tr><td>Inferior</td><td><span class="k">II, III, aVF</span></td></tr></table>
<p>The position of each lead on a conventional 12-lead printout is always the same (I, II, III down the first column; aVR, aVL, aVF; V1-V3; V4-V6), with a lead II rhythm strip along the bottom.</p>
`},
{t:"Reading the paper: time, voltage, rate", lo:[3], y:"H", h:`
<p class="why">Heart rate from the paper is asked in nearly every ECG question; you should be able to do it in seconds.</p>
<ul><li>Paper speed <b>25 mm/s</b>; amplitude <b>1 mV/cm</b> (the calibration signal at the start shows this).</li>
<li><span class="k">Small box = 40 ms and 0.1 mV</span>; large box (5 small) = 0.2 s and 0.5 mV.</li>
<li>A small spike marks each lead change-over.</li></ul>
<table class="tbl"><tr><th>Large boxes between beats</th><th>RR interval</th><th>Rate (bpm)</th></tr>
<tr><td>1</td><td>0.2 s</td><td>300</td></tr><tr><td>2</td><td>0.4 s</td><td>150</td></tr><tr><td>3</td><td>0.6 s</td><td>100</td></tr><tr><td>4</td><td>0.8 s</td><td>75</td></tr><tr><td>5</td><td>1.0 s</td><td>60</td></tr><tr><td>6</td><td>1.2 s</td><td>50</td></tr></table>
<div class="box"><span class="k">Heart rate (bpm) = 60 / RR (seconds)</span>, or 300 ÷ large boxes between beats ("300, 150, 100, 75, 60, 50").</div>
`},
{t:"Waves and the three key intervals", lo:[1,4], y:"H", h:`
<p class="why">Normal ranges are what you compare against: a long PR, wide QRS or long QT each points to a different problem.</p>
<table class="tbl"><tr><th>Wave</th><th>What it is</th></tr>
<tr><td>P</td><td>Atrial depolarization</td></tr>
<tr><td>QRS</td><td>Ventricular depolarization (Q first downward, R first upward, S downward after R)</td></tr>
<tr><td>ST segment</td><td>Ventricular plateau; normally level with the baseline</td></tr>
<tr><td>T</td><td>Ventricular repolarization</td></tr>
<tr><td>U</td><td>A small wave after T, sometimes seen</td></tr></table>
<table class="tbl"><tr><th>Interval (ms)</th><th>Normal</th></tr>
<tr><td>PR interval</td><td><span class="k">120-200</span></td></tr>
<tr><td>QRS duration</td><td><span class="k">80-120</span></td></tr>
<tr><td>QT duration (corrected, QTc)</td><td><span class="k">≤ 440 male, ≤ 460 female</span></td></tr></table>
`},
{t:"Ischemia and infarction", lo:[5], y:"H", h:`
<p class="why">The ST segment is the first thing to check in chest pain: ST elevation means a heart attack needing urgent reperfusion.</p>
<p>Ischemia and infarction change the <b>Q wave, ST segment or T wave</b>, depending on timing and severity:</p>
<table class="tbl"><tr><th>Change</th><th>Meaning</th></tr>
<tr><td><b>ST elevation</b></td><td><span class="k">Transmural infarction</span></td></tr>
<tr><td><b>ST depression</b></td><td><span class="k">Subendocardial ischemia</span>, not necessarily infarction</td></tr>
<tr><td><b>T wave inversion</b></td><td>Ischemia, or evolving changes after an infarction</td></tr>
<tr><td><b>Q waves</b></td><td><span class="k">Completed transmural infarction</span> (they persist on later ECGs)</td></tr></table>
<p>The examples on the slides: strips from III and aVF showing ST elevation, T inversion and Q waves; a 12-lead with <b>ST elevation in V1-V3</b> (anterior); and one with <b>ST elevation in II, III, aVF</b> (inferior) with ST depression in I and aVL on the opposite side.</p>
`},
{t:"Hypertrophy and bundle branch block", lo:[5], y:"H", h:`
<p class="why">More muscle means more voltage, and a blocked bundle means late, slow activation of one ventricle: both are pattern questions you can reason out from the leads.</p>
<p><b>Hypertrophy principles:</b> any of the four chambers can hypertrophy; <span class="k">increased muscle mass means increased voltage</span>; look in the leads that sample that chamber.</p>
<table class="tbl"><tr><th>Chamber</th><th>ECG</th></tr>
<tr><td>Right atrium</td><td>Tall P in II, III, aVF</td></tr>
<tr><td>Left atrium</td><td>Long, notched or biphasic P in I, II or V1</td></tr>
<tr><td>Left ventricle</td><td><span class="k">Large S in V1 + large R in V6</span></td></tr>
<tr><td>Right ventricle</td><td><span class="k">Large R in V1-V3</span></td></tr></table>
<p><b>Bundle branches (wide QRS when blocked).</b> Normal sequence: (1) the LBB activates the septum, (2) the RBB activates the RV, (3) the LBB activates the LV.</p>
<div class="cmp"><div><h5>Right bundle branch block</h5><ul><li>LBB activates the septum and LV normally</li><li><span class="k">RV is activated late, through the LBB</span></li></ul></div><div><h5>Left bundle branch block</h5><ul><li>RBB activates the RV</li><li><span class="k">Septum and LV are activated late, through the RBB</span></li></ul></div></div>
`},
{t:"Practice ECGs from the slides", lo:[3,5], y:"M", h:`
<p class="why">The lecture ends with a run of real tracings and short stems; use them to practise a routine: rate, rhythm (P before every QRS?), PR, QRS width, ST and T, voltage.</p>
<p class="small">The slides give the stems and tracings but no answer key; the right column says what to look for, and names a finding only where the tracing shows it plainly.</p>
<table class="tbl"><tr><th>Stem</th><th>What to look for</th></tr>
<tr><td>"What is the primary abnormality?" (two 12-leads)</td><td>First: ST elevation in V1-V3 (anterior). Second: the same wide-QRS pattern as the right bundle branch block slide</td></tr>
<tr><td>58 F, fatigue</td><td>A slow rate: count large boxes between beats</td></tr>
<tr><td>66 F, fatigue and dizzy spells; 68 F, dizziness and two syncopal episodes</td><td>Does every P wave give a QRS? Is the QRS wide?</td></tr>
<tr><td>55 F, hypertension</td><td>Voltage: S in V1 and R in V6 (left ventricular hypertrophy pattern)</td></tr>
<tr><td>24 F, heart races when bending forward, stopped by holding her breath</td><td>A fast, regular, <b>narrow-QRS</b> tachycardia</td></tr>
<tr><td>72 M, palpitations and dizziness after a prior MI</td><td>A fast, regular, <b>wide-QRS</b> tachycardia</td></tr>
<tr><td>22 M, pleuritic chest pain relieved sitting up and leaning forward</td><td>ST elevation spread across many leads, not one coronary territory</td></tr></table>
<p>The other stems (55 M and 27 M pre-op, 32 M palpitations, 54 F occasional racing) are for the same routine; these rhythms are taught in Week 2.</p>
`}],
rr:["A depolarization wave heading toward a lead's positive pole writes upward; away, downward; perpendicular, biphasic.","Limb leads I, II, III (bipolar) and aVR, aVL, aVF (unipolar) in the frontal plane; V1-V6 across the chest.","Anterior V1-V3; lateral I, aVL, V4-V6; inferior II, III, aVF.","25 mm/s; small box 40 ms and 0.1 mV; large box 0.2 s.","HR = 60/RR (s) = 300 ÷ large boxes: 300, 150, 100, 75, 60, 50.","PR 120-200 ms; QRS 80-120 ms; QTc ≤ 440 (male), ≤ 460 (female).","ST elevation = transmural infarction; ST depression = subendocardial ischemia; T inversion = ischemia or evolving infarct; Q waves = completed infarction.","More muscle = more voltage: LVH large S V1 + large R V6; RVH large R V1-V3; RA tall P in II, III, aVF; LA notched or biphasic P.","RBBB: RV activated late through the LBB; LBBB: septum and LV activated late through the RBB; both widen the QRS."],
cards:[["What does a positive (upright) deflection mean?","The wave of depolarization is moving toward that lead's positive electrode."],["What deflection does a wave perpendicular to a lead produce?","A biphasic (up and down) complex."],["Which are the bipolar limb leads?","I, II and III (Einthoven's triangle)."],["Which are the unipolar limb leads?","aVR, aVL and aVF."],["Which leads view the anterior LV?","V1, V2, V3."],["Which leads view the lateral LV?","I, aVL, V4, V5, V6."],["Which leads view the inferior LV?","II, III, aVF."],["ECG abnormalities in II, III and aVF point to which region?","The inferior wall of the heart."],["Standard paper speed and calibration?","25 mm/s; 1 mV per cm."],["Duration and voltage of one small box?","40 ms and 0.1 mV."],["Duration of one large box?","0.2 s (200 ms)."],["Heart rate formula from the RR interval?","HR = 60 / RR in seconds."],["Rate with 4 large boxes between beats?","75 bpm."],["Rate with 5 large boxes between beats?","60 bpm."],["Rate with 3 large boxes between beats?","100 bpm."],["What does the P wave represent?","Atrial depolarization."],["What does the T wave represent?","Ventricular repolarization."],["Normal PR interval?","120-200 ms."],["Normal QRS duration?","80-120 ms."],["Normal QTc?","≤ 440 ms in males, ≤ 460 ms in females."],["What does ST elevation mean?","Transmural infarction."],["What does ST depression mean?","Subendocardial ischemia, not necessarily infarction."],["What do Q waves imply?","A completed transmural infarction; they persist on later ECGs."],["Which infarct sign persists on later ECGs?","Q waves."],["ECG sign of right ventricular hypertrophy?","Large R waves in V1-V3."],["ECG sign of left ventricular hypertrophy?","Large S in V1 plus large R in V6."],["ECG sign of right atrial enlargement?","Tall P waves in II, III and aVF."],["ECG sign of left atrial enlargement?","Long, notched or biphasic P waves in I, II or V1."],["In RBBB, how is the right ventricle activated?","Late, through the left bundle branch."],["In LBBB, which parts are activated late?","The septum and the LV, through the right bundle branch."]]},

{id:"c1-anat", title:"Anatomy of the Heart and Mediastinum", who:"Dr. Martin", y:2, mins:30,
big:"The heart sits in the middle mediastinum inside a three-layer pericardial sac; know each chamber's features, where each valve is heard, which coronary branch feeds which wall, and that cardiac pain rides the T1-T4/5 sympathetics while pericardial pain rides the phrenic nerves (C3-C5).",
los:["Describe the subdivisions of the mediastinum and their major contents","Describe the layers and innervation of the pericardial sac and relate them to pericarditis, tamponade and pericardiocentesis","Identify the chambers, internal features, septa and valves of the heart and where each valve is auscultated","Describe the coronary arteries, cardiac veins and coronary dominance","Describe the conduction system and autonomic innervation of the heart and the pathway of referred cardiac pain"],
secs:[
{t:"Mediastinum: borders and compartments", lo:[1], y:"H", h:`
<p class="small">The slides mark sections by "LO" number but have no objectives list; the objectives above are built from their headings and the mini text notes.</p>
<p class="why">Compartment questions ("which of these is NOT in the posterior mediastinum?") are classic, and the borders tell you what a widened mediastinum on X-ray could be.</p>
<p>The <b>mediastinum</b> ("middle space") lies between the two pleural sacs; every thoracic structure except the lungs is in it. A plane from the <span class="k">sternal angle to the T4/T5 disc</span> divides it.</p>
<table class="tbl"><tr><th>Part</th><th>Borders</th><th>Major contents</th></tr>
<tr><td><b>Superior</b></td><td>Superior thoracic aperture to the sternal angle/T4</td><td>Thymus, brachiocephalic veins, SVC, aortic arch and branches, vagus and phrenic nerves, left recurrent laryngeal nerve, ligamentum arteriosum, trachea, esophagus, thoracic duct</td></tr>
<tr><td><b>Anterior</b> (inferior)</td><td>Sternum to pericardial sac; smallest</td><td><span class="k">Thymus</span>, fat, lymph nodes, internal thoracic vessels</td></tr>
<tr><td><b>Middle</b> (inferior)</td><td>Within the pericardial sac</td><td>Heart, ascending aorta, pulmonary vessels, terminal SVC, phrenic nerves and pericardiophrenic vessels</td></tr>
<tr><td><b>Posterior</b> (inferior)</td><td>Pericardial sac and lung roots to the thoracic vertebrae</td><td><span class="k">Descending aorta, esophagus, thoracic duct, vagus nerves, azygos system, sympathetic chain</span>, thoracic splanchnic nerves</td></tr></table>
<p>Structures can pass through more than one part (the esophagus and thoracic duct run superior and posterior).</p>
`},
{t:"Pericardial sac, pericarditis and tamponade", lo:[2], y:"H", h:`
<p class="why">The layer order is tested with pericardiocentesis, and the nerve supply explains why pericarditis hurts in the shoulder.</p>
<table class="tbl"><tr><th>Layer (outside → in)</th><th>Features</th></tr>
<tr><td><b>Fibrous pericardium</b></td><td>Dense, inelastic outer layer; attaches to the diaphragm, anchors the heart, prevents overstretching</td></tr>
<tr><td><b>Parietal serous pericardium</b></td><td>Lines the inside of the fibrous pericardium</td></tr>
<tr><td><b>Pericardial cavity</b></td><td>Thin film of serous fluid that reduces friction</td></tr>
<tr><td><b>Visceral serous pericardium</b></td><td>Lines the heart and roots of the great vessels; secretes the fluid</td></tr></table>
<p>The heart is <span class="k">inside the pericardial sac but NOT inside the pericardial cavity</span>; effusion fluid collects between the parietal and visceral layers.</p>
<table class="tbl"><tr><th>Innervation</th><th>Nerve</th></tr>
<tr><td>Sensory</td><td><span class="k">Phrenic nerves (C3-C5)</span>: pain radiates to the ipsilateral supraclavicular region (top of the shoulder)</td></tr>
<tr><td>Sympathetic</td><td>Cardiopulmonary splanchnic nerves (T1-T4)</td></tr>
<tr><td>Parasympathetic</td><td>Vagus nerve</td></tr></table>
<ul><li><b>Pericarditis:</b> the inflamed surface becomes rough, giving a rustling <b>friction</b> sound on auscultation; some causes produce an <b>effusion</b>.</li>
<li><b>Cardiac tamponade:</b> fluid or blood in the sac (from cardiomegaly, illness or a wound) <span class="k">compresses the heart, stops it filling and lowers cardiac output</span>; potentially lethal.</li>
<li><b>Pericardiocentesis:</b> a wide-bore needle in the <b>5th or 6th intercostal space near the sternum</b> or via the infrasternal angle; to reach the fluid it passes the fibrous and then the <b>parietal</b> layer.</li></ul>
`},
{t:"Chambers and their features", lo:[3], y:"H", h:`
<p class="why">These named features come back as landmarks: the fossa ovalis in congenital disease, papillary muscles in mitral regurgitation, the moderator band in conduction.</p>
<p>The heart rests on the diaphragm in the inferior middle mediastinum, apex to the left. Anteriorly you see mostly the <b>right ventricle</b>, the right atrium, part of the LV and the left auricle; the <b>left atrium forms most of the base</b> (posterior).</p>
<table class="tbl"><tr><th>Chamber</th><th>Key features</th></tr>
<tr><td><b>Right atrium</b></td><td>Pectinate muscles in the auricle and front, separated from the smooth back wall by the <b>crista terminalis</b>; <b>fossa ovalis</b> on the interatrial septum; receives the SVC (upper body), IVC (lower body, largest vein) and <b>coronary sinus</b> (opens between the tricuspid valve and IVC)</td></tr>
<tr><td><b>Right ventricle</b></td><td>Tricuspid valve on a fibrous ring, cusps tied by chordae tendineae to <b>three papillary muscles</b> (anterior, posterior, septal); trabeculae carneae; <span class="k">septomarginal trabecula (moderator band)</span> carrying conduction fibres to the anterior papillary muscle; smooth <b>conus arteriosus</b> → pulmonary valve (3 cusps) → pulmonary trunk</td></tr>
<tr><td><b>Left atrium</b></td><td>Smooth wall, slightly thicker than the RA; pectinate muscles only in the small left auricle; receives <b>four pulmonary veins</b></td></tr>
<tr><td><b>Left ventricle</b></td><td>Mitral (bicuspid) valve with <b>two papillary muscles</b> (anterior, posterior) that contract with the LV; fine trabeculae carneae; <span class="k">thicker wall than the RV</span> because it pumps against systemic pressure; aortic valve (left, right, posterior cusps)</td></tr></table>
<ul><li>Pulmonary arteries are the <b>only arteries carrying deoxygenated blood</b>; pulmonary veins the only veins carrying oxygenated blood.</li>
<li>Pulmonary trunk: anterior and to the left; aorta to its right. SVC drains the upper third of the body, IVC the lower two thirds.</li>
<li>When the ventricle contracts, the papillary muscles contract too, tensing the chordae so the cusps are not pushed back into the atrium.</li></ul>
`},
{t:"Septa and septal defects", lo:[3], y:"M", h:`
<p class="why">Septal defects are the shunts you will meet again in congenital heart disease.</p>
<div class="cmp"><div><h5>Interatrial septum</h5><ul><li><b>Fossa ovalis</b> on its right side: remnant of the fetal foramen ovale, which shunted blood to the left heart past the lungs</li><li><b>ASD</b>: often incomplete closure (<b>patent foramen ovale</b>), may go unnoticed; a big one shunts left → right, causing right-sided hypertrophy and a dilated pulmonary trunk</li></ul></div><div><h5>Interventricular septum</h5><ul><li>Thin posterosuperior <b>membranous</b> part and a large <b>muscular</b> part</li><li><b>VSD</b>: <span class="k">the most common heart defect</span>; can cause pulmonary hypertension and right heart failure; common in Down syndrome</li></ul></div></div>
`},
{t:"Valves: timing and auscultation", lo:[3], y:"H", h:`
<p class="why">You listen where the sound travels, not where the valve sits; these four spots are your exam routine for every murmur.</p>
<div class="cmp"><div><h5>Systole (contraction)</h5><ul><li><b>AV valves closed</b></li><li>Semilunar valves open: blood leaves the heart</li></ul></div><div><h5>Diastole (relaxation)</h5><ul><li><b>AV valves open</b>: ventricles fill</li><li>Semilunar valves closed</li></ul></div></div>
<table class="tbl"><tr><th>Valve</th><th>Surface location</th><th>Best heard</th></tr>
<tr><td>Pulmonary</td><td>3rd rib</td><td><span class="k">Left 2nd/3rd intercostal space</span></td></tr>
<tr><td>Aortic</td><td>3rd intercostal space</td><td><span class="k">Right 2nd intercostal space</span></td></tr>
<tr><td>Mitral</td><td>4th rib</td><td><span class="k">Apex, left 5th intercostal space</span></td></tr>
<tr><td>Tricuspid</td><td>4th intercostal space</td><td><span class="k">Lower left sternal border</span></td></tr></table>
`},
{t:"Coronary arteries, veins and dominance", lo:[4], y:"H", h:`
<p class="why">Matching a wall of the heart to its artery is how you read an infarct, and the nodal arteries explain why an RCA infarct can cause heart block.</p>
<p>The <b>right and left coronary arteries</b> are the first branches of the ascending aorta, from the aortic sinuses.</p>
<table class="tbl"><tr><th>Artery</th><th>Branch</th><th>Supplies</th></tr>
<tr><td rowspan="4"><b>Right coronary</b> (in the coronary sulcus)</td><td>SA nodal</td><td>SA node (and pulmonary trunk)</td></tr>
<tr><td>Right marginal</td><td>RV (lateral) and apex</td></tr>
<tr><td>Posterior interventricular (posterior descending)</td><td>RV, LV and the <span class="k">posterior third of the septum</span></td></tr>
<tr><td>AV nodal</td><td>AV node</td></tr>
<tr><td rowspan="2"><b>Left coronary</b> (short, in the coronary sulcus)</td><td>Anterior interventricular (<b>LAD</b>)</td><td>RV, LV and the <span class="k">anterior two thirds of the septum</span>; anastomoses with the posterior interventricular</td></tr>
<tr><td>Circumflex</td><td>LA and LV (gives the left marginal); anastomoses with the RCA</td></tr></table>
<p><b>Cardiac veins:</b> great cardiac vein (with the LAD and circumflex), middle cardiac (with the posterior interventricular), small cardiac (with the RCA) all drain into the <span class="k">coronary sinus</span>, the "main vein", which runs left to right in the posterior coronary groove into the <b>right atrium</b>.</p>
<p><b>Coronary dominance</b> refers to which artery gives the <b>posterior interventricular artery</b>: <b>right dominant</b> (from the RCA) or <b>left dominant</b> (from the circumflex). It matters because the dominant artery feeds the posterior septum and, usually, the AV node.</p>
<p class="small">The dominance slide is fill-in-the-blank; the answers above follow its two pictures and the notes' description of the RCA and circumflex branches.</p>
`},
{t:"Conduction, autonomic supply and referred pain", lo:[5], y:"H", h:`
<p class="why">Why heart attack pain is felt in the chest and left arm, and why pericarditis pain goes to the shoulder, both come from this wiring.</p>
<ol class="steps"><li><b>SA node</b> ("pacemaker") in the right atrial wall at the SVC-RA junction.</li>
<li>Three <b>internodal tracts</b> → <b>AV node</b> in the inferior interatrial septum.</li>
<li><b>AV bundle (bundle of His)</b>: <span class="k">the only electrical connection between atria and ventricles</span>.</li>
<li>Right and left <b>bundle branches</b> down the interventricular septum toward the apex.</li>
<li><b>Purkinje fibres</b> spread it from the apex through the rest of the myocardium; the <b>moderator band</b> carries fibres across the RV to the anterior papillary muscle.</li></ol>
<div class="cmp"><div><h5>Sympathetic</h5><ul><li><b>Cardiopulmonary splanchnics, T1-T4/5</b>, via the cardiac plexus</li><li><span class="k">↑ SA rate, ↑ force, dilates coronary vessels</span></li></ul></div><div><h5>Parasympathetic</h5><ul><li><b>Vagus nerves</b></li><li><span class="k">↓ SA rate, ↓ force, constricts coronary vessels</span></li><li>Also carries reflexes from baroreceptors and chemoreceptors</li></ul></div></div>
<div class="box"><b>Referred pain:</b> ischemia and metabolic byproducts stimulate general visceral afferents, which travel <span class="k">back along the sympathetic pathway to the T1-T4/5 dorsal roots</span>; the brain reads it as body-wall pain in the T1-T4/5 dermatomes (chest, inner left arm). Pericardial pain travels in the <b>phrenic nerves</b> and is referred to <b>C3-C5</b>.</div>
`},
{t:"Superior and posterior mediastinum structures", lo:[1], y:"M", h:`
<p class="why">These vessels and nerves explain clinical signs like hoarseness from an aortic aneurysm or a low arm pressure from a subclavian stenosis.</p>
<ul><li><b>Aortic arch</b> (begins at the sternal angle) gives three branches: <span class="k">brachiocephalic trunk</span> (→ right common carotid + right subclavian), <b>left common carotid</b>, <b>left subclavian</b>. A left subclavian stenosis lowers the left brachial pressure.</li>
<li><b>Brachiocephalic veins</b> form (internal jugular + subclavian) behind the sternoclavicular joints and join behind the 1st costal cartilage to form the <b>SVC</b>; the azygos vein drains into the SVC just above the pericardium.</li>
<li><b>Azygos system</b> (azygos, hemiazygos, accessory hemiazygos): <span class="k">collateral venous return if the IVC is obstructed</span>.</li>
<li><b>Phrenic nerves</b> (C3-C5, to the diaphragm) pass <b>anterior</b> to the lung root; <b>vagus nerves</b> pass <b>posterior</b> to it, which tells them apart. Near the diaphragm the vagi form the anterior and posterior vagal trunks.</li>
<li><b>Left recurrent laryngeal nerve</b> loops under the aortic arch (by the <b>ligamentum arteriosum</b>, remnant of the ductus arteriosus) and climbs between trachea and esophagus; the right one loops around the right subclavian and is not in the superior mediastinum.</li>
<li><b>Trachea</b> bifurcates at the carina at the sternal angle; not part of the posterior mediastinum.</li>
<li><b>Esophagus</b> runs behind the trachea, first right of the aorta, then in front of it, then left; innervated by the vagus.</li>
<li><b>Thoracic duct</b> enters via the aortic hiatus right of the aorta, runs between aorta and esophagus, and drains <b>all but the upper right quadrant</b> into the junction of the left internal jugular and left subclavian veins.</li>
<li><b>Descending aorta</b> runs left of T5-T12 to the aortic hiatus. <b>Sympathetic trunk</b>: 12 thoracic ganglia; thoracic splanchnics pass through without synapsing: greater (T5-T9), lesser (T10-T11), least (T12).</li></ul>
`}],
rr:["Sternal angle-T4/5 plane divides superior from inferior mediastinum; inferior = anterior (thymus, fat, nodes), middle (heart in pericardium), posterior (descending aorta, esophagus, thoracic duct, vagus, azygos, sympathetic chain).","Pericardium out → in: fibrous, parietal serous, cavity (fluid), visceral serous; the heart is in the sac but not the cavity.","Pericardial sensation: phrenic C3-C5 (shoulder pain); sympathetic T1-T4; parasympathetic vagus.","Tamponade compresses the heart and lowers CO; pericardiocentesis at the 5th/6th ICS by the sternum or infrasternal angle.","RA: crista terminalis, pectinate muscles, fossa ovalis, coronary sinus opening; RV: 3 papillary muscles, moderator band, conus arteriosus; LA: 4 pulmonary veins, forms the base; LV: 2 papillary muscles, thickest wall.","VSD is the most common heart defect; ASD often a patent foramen ovale.","Auscultation: aortic R 2nd ICS; pulmonary L 2nd/3rd ICS; tricuspid lower left sternal border; mitral apex L 5th ICS.","RCA: SA nodal, right marginal, posterior interventricular (posterior 1/3 septum), AV nodal; LCA: LAD (anterior 2/3 septum), circumflex.","Great, middle and small cardiac veins → coronary sinus → right atrium; dominance = origin of the posterior interventricular artery.","Bundle of His is the only electrical link atria-ventricles; sympathetic T1-T4/5 speeds and strengthens, vagus slows; cardiac pain referred to T1-T4/5 dermatomes."],
cards:[["What level divides the superior and inferior mediastinum?","A plane through the sternal angle and the T4/T5 disc."],["Contents of the anterior mediastinum?","Thymus, fat, lymph nodes and internal thoracic vessels."],["Contents of the posterior mediastinum?","Descending aorta, esophagus, thoracic duct, vagus nerves, azygos system, sympathetic trunk and thoracic splanchnic nerves."],["What is in the middle mediastinum?","The pericardium and heart, ascending aorta, pulmonary vessels, terminal SVC and phrenic nerves."],["Order of pericardial layers from superficial to deep?","Fibrous → parietal serous → (pericardial cavity) → visceral serous."],["Deepest layer a pericardiocentesis needle crosses to reach the fluid?","The parietal pericardium."],["Sensory nerve of the pericardium and where its pain is felt?","Phrenic nerve (C3-C5); ipsilateral supraclavicular region / top of the shoulder."],["What is cardiac tamponade?","Fluid or blood in the pericardial sac compressing the heart so it cannot fill, lowering cardiac output."],["Where is a pericardiocentesis needle inserted?","5th or 6th intercostal space near the sternum, or via the infrasternal angle."],["What does the crista terminalis separate?","The pectinate (muscular) part of the right atrium from its smooth posterior wall."],["What is the fossa ovalis?","The remnant of the fetal foramen ovale on the right side of the interatrial septum."],["Three veins that drain into the right atrium?","SVC, IVC and coronary sinus."],["What does the moderator band carry?","Part of the conduction system (right bundle fibres) across the RV to the anterior papillary muscle."],["Most common congenital heart defect?","Ventricular septal defect."],["Where is the aortic valve best heard?","Right 2nd intercostal space."],["Where is the pulmonary valve best heard?","Left 2nd/3rd intercostal space."],["Where is the mitral valve best heard?","At the apex, left 5th intercostal space."],["Where is the tricuspid valve best heard?","Lower left sternal border."],["Branches of the right coronary artery?","SA nodal, right marginal, posterior interventricular, AV nodal."],["What supplies the anterior two thirds of the septum?","The LAD (anterior interventricular artery)."],["What supplies the lateral RV and apex?","The right marginal artery."],["Where do the cardiac veins drain?","Into the coronary sinus, which empties into the right atrium."],["What does coronary dominance refer to?","Which artery gives off the posterior interventricular artery (RCA = right dominant, circumflex = left dominant)."],["What is the only electrical connection between atria and ventricles?","The AV bundle (bundle of His)."],["Effects of cardiac sympathetics?","↑ SA rate, ↑ force of contraction, coronary dilation."],["Effects of the vagus on the heart?","↓ SA rate, ↓ force, coronary constriction."],["Why does MI pain spread to the left arm?","Visceral afferents run back along the sympathetics to T1-T4/5, so pain is referred to those dermatomes."],["What does the azygos system provide if the IVC is blocked?","A collateral route for venous return to the heart."],["How can you tell phrenic from vagus nerves at the lung root?","Phrenic passes anterior to the lung root, vagus posterior."],["Which recurrent laryngeal nerve hooks under the aortic arch?","The left."]]}
]},
{name:"2 · The pump and the circulation", lectures:[
{id:"c1-phys", title:"Introduction to Cardiac Physiology", who:"Dr. Champion", y:3, mins:65,
big:"The right and left hearts pump the same output in series through low- and high-pressure circuits; each beat runs through seven phases in which valve opening and closing set the pressures, volumes, heart sounds and JVP waves, and the pressure-volume loop shows the whole cycle at once.",
los:["Identify chambers and valves of the heart","Describe the path of blood flow between heart and systemic and pulmonary circulation","Compare series and parallel arrangement of blood vessels","Identify types of blood vessels and differentiate between them with respect to size, capacitance and resistance","Describe the pressure profile in the pulmonary and systemic circulation","Describe the phases of the cardiac cycle, apply this information to clinical context","Describe the changes of ventricular pressure, ventricular volume, and atrial pressures and volumes during the cardiac cycle"],
secs:[
{t:"Blood flow: series and parallel", lo:[1,2,3], y:"H", h:`
<p class="why">"Series" is why the right and left hearts must pump the same amount; "parallel" is why one organ can get more blood without stealing from the rest.</p>
<p>Venous blood (oxygen saturation about 75%) enters the <b>right atrium</b> from the SVC and IVC → tricuspid valve → <b>right ventricle</b> → pulmonary valve → pulmonary artery → lungs (oxygenation and CO2 removal) → pulmonary veins → <b>left atrium</b> → mitral valve → <b>left ventricle</b> → aortic valve → aorta.</p>
<div class="cmp"><div><h5>Pulmonary circulation</h5><ul><li><b>Low pressure</b> (PA about 25/10, mean &lt; 20; mean &gt; 25 mmHg = pulmonary hypertension)</li><li>RV and LV are separated by it and <span class="k">in series: their outputs are matched</span></li><li>R total = R1 + R2 + R3</li></ul></div><div><h5>Systemic circulation</h5><ul><li><b>High pressure</b> (about 120/80)</li><li>Organs in <span class="k">parallel</span>: each organ's flow can be controlled on its own (<b>autoregulation</b>), and all get blood of the same O2 content</li><li>Allows redistribution</li></ul></div></div>
<p>Pressure = Flow × Resistance. Cardiac output is the same in both circuits, so the lower pulmonary pressure reflects its much lower resistance. The <b>liver</b> is the exception to "parallel": it gets both arterial blood (hepatic artery) and portal venous blood from the gut.</p>
<ul><li>Organs with high metabolic needs (brain) get a lot of flow for their size; the <b>kidneys</b> get about 20-25% of output to filter blood.</li>
<li>The heart gets about 3-5% but <span class="k">extracts the most oxygen</span>: coronary sinus pO2 about 28-30 (saturation 55-60%) vs average venous pO2 about 40 (70-75%).</li>
<li>In hypovolemic or cardiogenic <b>shock</b>, flow is redistributed to heart, brain and breathing muscles and away from skin, muscle, kidney and gut (cool skin, slow capillary refill, low urine output).</li>
<li>RV and LV outputs are not matched when blood crosses a <b>septal defect</b> (a shunt); the slide also lists pulmonary edema, shock and pulmonary embolism as examples to discuss.</li></ul>
`},
{t:"Oxygen delivery and consumption", lo:[2], y:"H", h:`
<p class="why">Getting oxygen to cells is the whole point of the circulation; these two equations show which knobs (flow, hemoglobin, saturation) matter.</p>
<div class="box"><span class="k">Oxygen delivery = cardiac output × arterial oxygen content</span><br>CaO2 = (Hb × SaO2 × 1.34) + (PaO2 × 0.031)</div>
<ul><li><span class="k">Most oxygen is bound to hemoglobin</span>; very little is dissolved. So an arterial saturation over 90% gives an essentially normal oxygen content, and pulse oximetry is a key measure.</li>
<li>Arterial blood holds about <b>200 mL O2 per litre</b>; at a CO of 5 L/min that is about <b>1 L O2/min delivered</b>.</li>
<li>Consumption is about <b>250 mL/min</b>, so about <b>25%</b> is extracted; venous pO2 is about 40 mmHg (saturation about 75%).</li>
<li>Venous pO2 reflects the balance of supply and demand: it falls if delivery falls or consumption rises (exercise, fever).</li>
<li>Microvascular perfusion at the tissue level also matters for delivery to cells.</li></ul>
<p class="small">The slide writes the dissolved-oxygen constant as .03; the notes give .031.</p>
`},
{t:"Types of vessels and capacitance", lo:[4,5], y:"H", h:`
<p class="why">Where the resistance and the volume sit decides how blood pressure is controlled and how you compensate for blood loss.</p>
<table class="tbl"><tr><th>Vessel</th><th>Properties</th></tr>
<tr><td><b>Arteries</b></td><td>High pressure, rapid transit, <b>distensible</b> (stiffen with age → isolated systolic hypertension, wide pulse pressure)</td></tr>
<tr><td><b>Arterioles</b></td><td>Muscular walls; <span class="k">resistance vessels</span>: constrict and dilate to control microvascular flow; <b>most of the pressure drop</b> occurs here</td></tr>
<tr><td><b>Capillaries</b></td><td>Tiny but so many that the <span class="k">cross-sectional area is huge</span>, so flow is slow (about 1000× slower than the aorta) and non-pulsatile; thin walls, no smooth muscle; length 0.3-1 mm; the exchange system; <span class="k">capillary pressure about 20 mmHg</span></td></tr>
<tr><td><b>Venules and veins</b></td><td>Low pressure, <b>compliant</b> (compliance = Δvolume/Δpressure), valves, can constrict and dilate; <span class="k">capacitance vessels holding most of the blood volume</span> (about 60-70%)</td></tr></table>
<p><b>Capacitance:</b> total body fluid is about 60% of body weight (about 48 L) but blood volume is only about <b>5 L</b>, mostly venous. Vasodilation increases capacitance (blood pools); vasoconstriction decreases it. In hypovolemia the <span class="k">veins constrict to keep venous return and cardiac output up</span> and arterioles constrict to hold BP, which is why BP stays normal after donating 500 mL of blood.</p>
<p><b>Capillary refill</b> (blanch and release, normal return in 2-3 s) is prolonged by peripheral vasoconstriction and low-flow states, and also by cold, edema and age. External pressure above about 20-30 mmHg for long periods (bony prominences) causes ischemic <b>pressure sores</b>.</p>
`},
{t:"The cardiac cycle, phase by phase", lo:[6,7], y:"H", h:`
<p class="why">Almost every valve, heart sound, murmur and JVP question this block is answered by knowing what happens in each of these seven phases.</p>
<p><b>Systole</b> = contraction; <b>diastole</b> = relaxation and filling of the ventricles. Atrial systole happens during ventricular diastole. Electrical events (ECG) come slightly <b>before</b> the mechanical events they trigger.</p>
<table class="tbl"><tr><th>Phase</th><th>Valves</th><th>What happens</th><th>Markers</th></tr>
<tr><td><b>1 Atrial systole</b></td><td>AV open, semilunar closed</td><td>Tops up the ventricle (about 10% of filling at rest)</td><td>P wave; <b>a</b> wave; S4 may be heard</td></tr>
<tr><td><b>2 Isovolumetric contraction</b></td><td><span class="k">All closed</span></td><td>Ventricle contracts, pressure rises fast, volume unchanged (= <b>EDV</b>)</td><td>QRS; AV valves close = <b>S1</b>; <b>c</b> wave</td></tr>
<tr><td><b>3 Rapid ejection</b></td><td>Semilunar open, AV closed</td><td>Ventricular pressure exceeds aortic/PA pressure; about 70% of emptying in the first third; LV-aorta gradient small (large in aortic stenosis)</td><td>Atria filling</td></tr>
<tr><td><b>4 Reduced ejection</b></td><td>Semilunar open</td><td>Ejection slows; ventricles repolarize</td><td>T wave; <b>v</b> wave builds</td></tr>
<tr><td><b>5 Isovolumetric relaxation</b></td><td><span class="k">All closed</span></td><td>Pressure falls, volume unchanged (= <b>ESV</b>); <span class="k">active, energy-dependent</span></td><td>Aortic/pulmonary valves close = <b>S2</b></td></tr>
<tr><td><b>6 Rapid filling</b></td><td>AV open</td><td>Ventricular pressure falls below atrial pressure; fast inflow</td><td>S3 may be heard; y descent</td></tr>
<tr><td><b>7 Reduced filling (diastasis)</b></td><td>AV open</td><td>Slow filling, gradual pressure rise</td><td></td></tr></table>
<ul><li>Relaxation uses energy to pump Ca2+ back into the sarcoplasmic reticulum; if the ventricle does not relax well it does not fill well: <span class="k">diastolic dysfunction</span>. Ischemia can cause it suddenly ("flash" pulmonary edema).</li>
<li>Atrial systole matters more when diastole is short (<b>high heart rate</b>) or the ventricle is <b>stiff</b> (up to 40% of filling, the "atrial kick"). In <span class="k">atrial fibrillation there is no atrial systole</span> (irregularly irregular rhythm).</li>
<li>During systole the aortic and LV pressures are almost equal; in diastole aortic pressure stays about 80 while LV pressure is about 10. LV volume is nearly maximal before atrial systole.</li>
<li>The right heart runs the same cycle at much lower pressures.</li></ul>
`},
{t:"Volumes and ejection fraction", lo:[6,7], y:"H", h:`
<p class="why">EF is the single number used to classify heart failure, and the calculation is an easy exam mark.</p>
<table class="tbl"><tr><th>Measure</th><th>Normal (LV)</th></tr>
<tr><td>End-diastolic volume (EDV)</td><td><span class="k">about 120 mL</span></td></tr>
<tr><td>End-systolic volume (ESV)</td><td><span class="k">about 50 mL</span> (the ventricle never empties)</td></tr>
<tr><td>Stroke volume (SV = EDV − ESV)</td><td>about 70 mL</td></tr>
<tr><td>Cardiac output (HR × SV)</td><td>about 5 L/min</td></tr></table>
<div class="box"><span class="k">Ejection fraction = SV / EDV</span>, about 60%.</div>
<table class="tbl"><tr><th>EF (measured by echo, nuclear scan or catheterization)</th><th>Meaning</th></tr>
<tr><td><span class="k">about 50-60%</span></td><td>Normal</td></tr>
<tr><td>30-35%</td><td>Moderately impaired</td></tr>
<tr><td>&lt; 25%</td><td>Severely decreased</td></tr></table>
<p>EF is a continuum. Caution: patients can have heart failure with a <span class="k">normal EF</span> (diastolic failure, HFpEF).</p>
<div class="case"><b>Slide questions:</b> EDV 100, SV 50 → EF 50%. EDV 200, SV 50 → EF 25%, ESV 150 (a dilated, failing ventricle keeping SV by being big). EDV 100, SV 25 → EF 25%.</div>
<p class="small">One slide gives a normal SV of about 60 mL and another about 70 mL; 70 mL matches the EDV 120 and ESV 50 the slides use.</p>
`},
{t:"Pressure-volume loops", lo:[6], y:"H", h:`
<p class="why">The loop puts the whole cycle on one picture, and how it shifts tells systolic from diastolic failure at a glance.</p>
<p>Volume on the x-axis, LV pressure on the y-axis; the loop runs <b>counter-clockwise</b>:</p>
<table class="tbl"><tr><th>Segment</th><th>Phase</th><th>Ends when</th></tr>
<tr><td>Bottom, left → right (A → C)</td><td><b>Diastolic filling</b>: volume rises with little pressure change at first; the slope is the ventricle's diastolic compliance</td><td>Mitral valve closes (EDV)</td></tr>
<tr><td>Right side, up (C → D)</td><td><b>Isovolumetric contraction</b>: all valves closed</td><td>Aortic valve opens</td></tr>
<tr><td>Top, right → left (D → F)</td><td><b>Ejection</b>: pressure peaks then falls as volume drops</td><td>Aortic valve closes (ESV)</td></tr>
<tr><td>Left side, down (F → A)</td><td><b>Isovolumetric relaxation</b></td><td>Mitral valve opens</td></tr></table>
<p>The loop's <b>width = stroke volume</b>. In the slide example the loop runs from about 50 to 135 mL.</p>
<div class="cmp"><div><h5>Systolic failure (HFrEF)</h5><ul><li><span class="k">Dilated ventricle, ↑ EDV</span></li><li>↑ EDP</li><li><span class="k">↓ SV, ↓ EF</span></li><li>Loop shifts right and narrows</li></ul></div><div><h5>Diastolic failure (HFpEF)</h5><ul><li><span class="k">Stiff, non-compliant ventricle</span></li><li><span class="k">↑ EDP for the same EDV</span></li><li>SV and EF preserved</li><li>Filling curve shifts up</li></ul></div></div>
<p><b>Pulmonary edema</b> ("wet lungs"): a high LVEDP is transmitted back to the lung capillaries, fluid leaks into the interstitium and alveoli, the lungs stiffen (more work to breathe, shortness of breath), oxygen falls (hypoxia) and infiltrates appear on chest X-ray.</p>
`},
{t:"Pressures, pulses and the JVP", lo:[5,7], y:"H", h:`
<p class="why">Normal pressures are the reference for every catheter and echo number later, and the arterial and venous waveforms are bedside signs you will examine.</p>
<table class="tbl"><tr><th>Site</th><th>Pressure (mmHg)</th><th>O2 saturation</th></tr>
<tr><td>Right atrium</td><td>1-5</td><td>75%</td></tr><tr><td>Right ventricle</td><td>25/5</td><td>75%</td></tr><tr><td>Pulmonary artery</td><td>20/10</td><td>75%</td></tr>
<tr><td>Left atrium</td><td>3-12</td><td>95%</td></tr><tr><td>Left ventricle</td><td><span class="k">120/12</span></td><td>95%</td></tr><tr><td>Aorta</td><td>120/70</td><td>95%</td></tr></table>
<p>Atrial pressures are normally &lt; 10 (left slightly above right). Diastolic pressure is much higher in the aorta and PA than in the ventricles because the <b>semilunar valves are competent</b>; in aortic regurgitation the diastolic pressure falls.</p>
<p><b>Aortic pressure:</b> systolic (peak), diastolic (lowest, just before ejection), the <span class="k">dicrotic notch (aortic valve closure)</span>, and:</p>
<div class="box"><span class="k">MAP ≈ DBP + 1/3 (SBP − DBP)</span>: 120/80 gives 93, not 100, because more time is spent in diastole. <b>Pulse pressure</b> = SBP − DBP; it falls with low cardiac output or high vascular resistance.</div>
<p>The elastic aorta absorbs some pressure; a stiff aorta (aging, atherosclerosis) widens pulse pressure and causes systolic hypertension. In <b>aortic dissection</b>, treatment lowers BP and the rate of pressure rise (dP/dt), for example with β-blockers; proximal dissections need emergency surgery.</p>
<table class="tbl"><tr><th>CVP / JVP wave</th><th>Cause</th><th>ECG timing</th></tr>
<tr><td><b>a</b></td><td>Atrial contraction</td><td>Just after the P wave</td></tr>
<tr><td><b>c</b></td><td>Tricuspid valve bulging back during isovolumetric contraction</td><td>End of QRS</td></tr>
<tr><td>x descent</td><td>Atrial relaxation, RV moving down</td><td></td></tr>
<tr><td><b>v</b></td><td>Atrial filling just before the tricuspid opens</td><td>End of T</td></tr>
<tr><td>y descent</td><td>Tricuspid opens, atrium empties</td><td>Before the next P</td></tr></table>
<p>The <b>JVP ≈ right atrial pressure</b>; a central venous catheter (internal jugular or subclavian) measures it directly. <span class="k">It measures pressure, not volume.</span> Clinically the JVP looks biphasic because a and c merge.</p>
`},
{t:"Heart sounds", lo:[6], y:"H", h:`
<p class="why">S1 and S2 frame systole for every murmur; S3 and S4 tell you whether a ventricle is dilated or stiff.</p>
<table class="tbl"><tr><th>Sound</th><th>Cause and timing</th><th>Clinical points</th></tr>
<tr><td><b>S1</b></td><td><span class="k">Mitral and tricuspid closure</span> (start of systole)</td><td>Mitral closes slightly first; audible split if tricuspid closure is delayed (RBBB); louder with mitral stenosis or tachycardia. Normal valves are heard closing, not opening (except an opening snap in mitral stenosis)</td></tr>
<tr><td><b>S2</b></td><td><span class="k">Aortic and pulmonary closure</span>: A2 then P2</td><td>Physiological split, wider on <b>inspiration</b> (more venous return lengthens RV ejection). Single S2: pulmonary hypertension. Wide split: RBBB, pulmonary stenosis, mitral regurgitation. <b>Paradoxical</b> (P2 before A2): aortic stenosis, LBBB</td></tr>
<tr><td><b>S3</b></td><td>Rapid filling, early diastole</td><td>Normal in children and young adults; in adults usually abnormal: <span class="k">dilated ventricle</span> (dilated heart failure, post-MI). Rhythm "MON-TRE-al"</td></tr>
<tr><td><b>S4</b></td><td>Atrial contraction, late diastole</td><td>Blood forced into a <span class="k">stiff, hypertrophied ventricle</span> (chronic hypertension, aortic stenosis, ischemia); needs atrial contraction, so <b>absent in atrial fibrillation</b>. Rhythm "tor-ON-to"; S3 + S4 = "Sas-KATCH-e-wan"</td></tr></table>
`},
{t:"Applying it: pressure in closed spaces", lo:[6], y:"L", h:`
<p class="why">The question slides apply capillary pressure (about 20 mmHg) and the series circulation to bedside problems.</p>
<ul><li>If the pressure around tissue exceeds capillary pressure, perfusion fails: raised <b>intracranial pressure</b> (&gt; 20 mmHg is high, causing brain injury), <b>intra-abdominal hypertension</b> (abdominal compartment syndrome: poor kidney and gut perfusion, respiratory and circulatory collapse), compartment syndrome of a limb, an over-inflated endotracheal tube cuff.</li>
<li>Decreased capillary refill: think cold, hypovolemia, low cardiac output.</li>
<li>Higher LV diastolic pressures in left heart failure are passed back to the lungs and the RV must pump against them: <span class="k">the most common cause of right heart failure is left heart failure</span>.</li></ul>
`}],
rr:["RV and LV are in series (outputs matched); systemic organs are in parallel (independent control, autoregulation).","Pulmonary circuit low pressure (PA ~25/10, mean > 25 = pulmonary hypertension); systemic ~120/80.","O2 delivery = CO × CaO2; CaO2 = Hb × SaO2 × 1.34 + PaO2 × 0.031; most O2 is on hemoglobin; ~25% extracted.","Arterioles = resistance (biggest pressure drop); capillaries = huge area, slow flow, ~20 mmHg; veins = capacitance (~60-70% of blood).","Seven phases: atrial systole, isovolumetric contraction (S1, c wave, QRS), rapid then reduced ejection (T, v wave), isovolumetric relaxation (S2, active), rapid filling (S3), diastasis.","EDV ~120, ESV ~50, SV ~70, EF = SV/EDV, normal 50-60%; HFpEF has heart failure with normal EF.","PV loop counter-clockwise; width = SV; systolic failure: dilated, ↑EDV, ↓EF; diastolic failure: ↑EDP at the same EDV.","MAP ≈ DBP + 1/3 PP (120/80 → 93); dicrotic notch = aortic closure; pulse pressure ↓ with low CO.","JVP: a = atrial contraction, c = tricuspid bulge, v = atrial filling, y = tricuspid opens; JVP ≈ RA pressure, a pressure not a volume.","S3 = dilated ventricle (normal in young); S4 = stiff ventricle, absent in AF; S2 splits more on inspiration; most common cause of right HF is left HF."],
cards:[["If systemic cardiac output is 5 L/min, what is pulmonary blood flow?","5 L/min (unless there is a shunt)."],["Formula for oxygen delivery?","Cardiac output × arterial oxygen content."],["Formula for arterial O2 content?","(Hb × SaO2 × 1.34) + (PaO2 × 0.031)."],["Where is most oxygen carried in blood?","Bound to hemoglobin."],["Which organ extracts the most oxygen?","The heart (coronary sinus saturation about 55-60%)."],["Which vessels are the resistance vessels?","Arterioles."],["Where is the largest pressure drop?","Across the arterioles."],["Approximate capillary pressure?","About 20 mmHg."],["Which vessels hold most of the blood volume?","Veins and venules (capacitance vessels)."],["Why is BP normal after donating 500 mL of blood?","Veins constrict to keep venous return and arterioles constrict to keep BP."],["Name the seven phases of the cardiac cycle.","Atrial systole, isovolumetric contraction, rapid ejection, reduced ejection, isovolumetric relaxation, rapid filling, reduced filling (diastasis)."],["When are all four valves closed?","Isovolumetric contraction and isovolumetric relaxation."],["What begins isovolumetric contraction?","Closure of the mitral (and tricuspid) valve."],["Is ventricular relaxation passive?","No: it is active and energy-dependent (Ca2+ pumped back into the SR)."],["When does atrial systole matter most for filling?","High heart rate, stiff ventricle (hypertrophy, aortic stenosis, HCM) and mitral stenosis."],["What happens to atrial systole in atrial fibrillation?","It is lost: no organized atrial contraction."],["Normal EDV, ESV and SV?","About 120, 50 and 70 mL."],["Ejection fraction formula and normal value?","EF = SV / EDV; normal about 50-60%."],["EDV 200 mL, SV 50 mL: EF and ESV?","EF 25%; ESV 150 mL."],["Which way does a PV loop run, and what is its width?","Counter-clockwise; its width is the stroke volume."],["PV loop in systolic failure?","Shifted right (↑EDV, ↑EDP), narrower (↓SV, ↓EF)."],["PV loop in diastolic failure?","Higher EDP for the same EDV; SV and EF preserved."],["Why does left heart failure cause pulmonary edema?","High LVEDP is transmitted back to the pulmonary capillaries, pushing fluid into the lungs."],["What is the dicrotic notch?","The notch in the aortic pressure trace at aortic valve closure."],["MAP for 120/80?","About 93 mmHg (DBP + 1/3 pulse pressure)."],["What causes the a, c and v waves of the JVP?","a: atrial contraction; c: tricuspid valve bulging into the RA in early systole; v: atrial filling before the tricuspid opens."],["What causes S1 and S2?","S1: mitral and tricuspid closure. S2: aortic and pulmonary closure."],["Why does S2 split more on inspiration?","More venous return to the RV lengthens RV ejection, delaying P2."],["What does an S3 suggest in an adult?","A dilated ventricle (e.g. dilated heart failure, post-MI)."],["What does an S4 suggest, and when is it absent?","A stiff hypertrophied ventricle; absent in atrial fibrillation."],["Most common cause of right heart failure?","Left heart failure."]]},

{id:"c1-pump", title:"The Heart as a Pump", who:"Dr. Champion", y:3, mins:45,
big:"Cardiac output is heart rate × stroke volume, and stroke volume is set by preload (stretch: Frank-Starling), afterload (wall tension: Laplace) and contractility; the ventricle adapts to chronic pressure overload by thickening and to volume overload by dilating, and a stiff or failing ventricle responds badly on every count.",
los:["Define cardiac output, stroke volume, preload, afterload and contractility (inotropy) and ejection fraction","List factors that determine preload, afterload and inotropy, and predict effects of changes of preload, afterload and contractility on cardiac output","Describe and predict effect of heart rate on cardiac output","Describe the Frank-Starling mechanism, and apply to clinical scenario","Describe the process and types of ventricular hypertrophy, discuss compensatory and decompensatory mechanisms involved in hypertrophy","Define compliance, and apply to patients with heart disease including diastolic heart failure and acute pulmonary edema associated with ischemia","Compare and contrast the right and left ventricles"],
secs:[
{t:"Cardiac output and heart rate", lo:[1,3], y:"H", h:`
<p class="why">Heart rate is the quickest way the body changes output, but faster is not always better: this is the reasoning behind rate control in angina and atrial fibrillation.</p>
<div class="box"><span class="k">CO = HR × SV</span> (normal about 5 L/min). <b>Cardiac index</b> = CO / body surface area (normal 2.5-4 L/min/m²). Slide example: HR 78 × SV 76 mL = 5.93 L/min; BSA 1.92 m² → <b>CI 3.1</b>.</div>
<ul><li>The <b>SA node</b> sets the rate; its intrinsic rate is about 100-115 (slide: "~110+").</li>
<li><span class="k">Vagal (parasympathetic) input slows it</span> to a resting 60-80 (athletes 50-60, more vagal tone); atropine raises it by 20-40. <b>Sympathetic</b> input speeds it.</li>
<li><b>Heart transplant</b>: denervated, so no vagal input (higher resting rate), but it still responds to circulating catecholamines.</li>
<li><b>Force-frequency (Bowditch, treppe or staircase) effect</b>: a higher rate increases the force of contraction (likely more intracellular Ca2+), up to a maximum; it is weak or absent in a <b>failing ventricle</b>.</li></ul>
<div class="cmp"><div><h5>Too slow (bradycardia)</h5><ul><li>Low CO unless SV rises</li></ul></div><div><h5>Too fast (tachycardia)</h5><ul><li>↑ myocardial O2 consumption</li><li><span class="k">Less diastolic time</span>: less filling and less LV coronary perfusion (which happens mainly in diastole)</li><li>Result: <b>demand ischemia</b></li></ul></div></div>
<p><b>Aging:</b> lower maximal heart rate, stiffer aorta, less compliant ventricle, lower maximal oxygen consumption.</p>
`},
{t:"Preload and the Frank-Starling mechanism", lo:[1,2,4], y:"H", h:`
<p class="why">Frank-Starling explains why giving fluid raises output in a healthy heart but floods the lungs of a failing one.</p>
<p><span class="k">Preload = end-diastolic volume (EDV)</span>, the stretch on the fibres before contraction. It is a volume.</p>
<ul><li><b>Starling's law:</b> the energy of contraction depends on the length of the muscle fibre. Cardiac cells have an <b>optimal sarcomere length</b>; beyond it, tension does not rise.</li>
<li>For the heart: <span class="k">an increase in preload (EDV) increases stroke volume</span>, with a plateau at high EDV. Most of us work on the rising part of the curve.</li>
<li>EDV cannot easily be measured, so we use surrogates (signs of hypovolemia, central venous pressure).</li>
<li>Too little: the heart is underfilled. Too much: overstretch and decompensation, high LV diastolic pressure and congestion (<b>pulmonary edema</b>).</li>
<li><b>Family of curves:</b> the <span class="k">failing heart's curve is shifted down and flattened</span>: lower SV at any preload and little gain from more volume.</li></ul>
`},
{t:"Determinants of preload", lo:[2], y:"H", h:`
<p class="why">This list is how you predict what any intervention (fluid, standing, ventilation, atrial fibrillation) does to filling.</p>
<table class="tbl"><tr><th>Determinant</th><th>Effect on preload</th></tr>
<tr><td>Circulating blood volume</td><td>More volume → more preload; hypovolemia (absolute or relative) lowers it</td></tr>
<tr><td>Venous tone</td><td>Veins hold most blood; venoconstriction moves it to the heart (↑ RV preload)</td></tr>
<tr><td>Ventricular compliance</td><td>A compliant ventricle holds more at a given pressure</td></tr>
<tr><td>Afterload</td><td>An acute rise leaves more blood behind after ejection → ↑ EDV</td></tr>
<tr><td>Contractility</td><td>More ejected → less left to add to EDV</td></tr>
<tr><td>Atrial contraction ("kick")</td><td>Adds filling; vital with a stiff ventricle</td></tr>
<tr><td>Intrathoracic pressure (RV)</td><td>High pressure (Valsalva, positive-pressure ventilation) reduces venous return</td></tr>
<tr><td>Diastolic (filling) time; valve disease</td><td>Short diastole or a stenotic valve reduces filling</td></tr></table>
<div class="case"><b>"I feel faint"</b> (bleeding): the sympathetic system and RAAS try to hold BP, CO and tissue perfusion. Expect <span class="k">↑ heart rate, slow capillary refill, BP maintained at first</span> by arteriolar constriction and venoconstriction (less capacitance), low urine output; then BP falls when compensation runs out.</div>
`},
{t:"Afterload and the law of Laplace", lo:[1,2], y:"H", h:`
<p class="why">Afterload is why hypertension and aortic stenosis thicken the LV and why a pulmonary embolism can make the RV fail in minutes.</p>
<div class="box"><b>Afterload</b> = the wall tension the ventricle must develop to eject blood.<br><span class="k">Tension = (pressure × radius) / (wall thickness × 2)</span> (law of Laplace)</div>
<ul><li>Clinically simplified to the pressure the ventricle pumps against (MAP for the LV).</li>
<li>Tension rises with higher pressure or a bigger (dilated) ventricle, and falls with a thicker wall. So preload (radius) is part of afterload: the two are interdependent.</li>
<li>The LV's afterload is normally higher than the RV's, partly offset by its thicker wall.</li></ul>
<table class="tbl"><tr><th>Increases LV afterload</th><th>Increases RV afterload</th></tr>
<tr><td><span class="k">Hypertension, aortic stenosis</span></td><td><span class="k">Pulmonary hypertension, pulmonary embolism</span></td></tr></table>
<ul><li>A <b>normal heart</b> tolerates afterload changes well; a <span class="k">failing heart is very sensitive to afterload</span> (SV falls steeply as afterload rises).</li>
<li><b>Acute response</b> to a rise: the ventricle dilates (↑ EDV and ↑ ESV) and SV may fall. Example: a large <b>pulmonary embolism</b> → <span class="k">acutely dilated RV on echo</span>, right heart failure.</li></ul>
`},
{t:"Hypertrophy and remodeling", lo:[5], y:"H", h:`
<p class="why">Matching the type of hypertrophy to its cause (pressure vs volume) is a reliable exam question, and remodeling is what modern heart failure drugs reverse.</p>
<p>Hypertrophy = increased ventricular mass. Adult myocytes rarely divide, so <span class="k">cells grow (more sarcomeres) rather than multiply</span>.</p>
<table class="tbl"><tr><th>Type</th><th>Stimulus and examples</th><th>Change</th></tr>
<tr><td><b>Concentric</b></td><td><span class="k">Pressure overload</span>: chronic hypertension, aortic stenosis</td><td>Sarcomeres added in parallel; <b>thicker wall, same radius</b></td></tr>
<tr><td><b>Eccentric (dilated)</b></td><td><span class="k">Volume overload</span>: aortic or mitral regurgitation, dilated cardiomyopathy, end-stage heart failure</td><td>Sarcomeres added in series; <b>dilated chamber</b>, wall thickness unchanged (still heavier)</td></tr>
<tr><td><b>Physiologic</b> ("athlete's heart")</td><td>Exercise training</td><td>Thicker wall and bigger chamber with normal function; low resting HR (vagal tone); <b>reversible</b>, not dangerous on its own</td></tr>
<tr><td>Hypertrophic cardiomyopathy</td><td>Listed as a separate type</td><td></td></tr></table>
<div class="cmp"><div><h5>Concentric hypertrophy: good</h5><ul><li>Compensatory: the thicker wall <b>brings wall stress (afterload) back toward normal</b></li></ul></div><div><h5>Concentric hypertrophy: bad</h5><ul><li><span class="k">Stiffer, less compliant ventricle</span> that fills poorly</li><li>Prone to ischemia: more muscle per capillary, harder to perfuse</li></ul></div></div>
<p>"Is hypertrophy good or bad? The answer is yes." Other causes of dilated cardiomyopathy: infection (viral), toxins (chemotherapy, alcohol, cocaine), vitamin deficiency, genetic. As the LV dilates the mitral annulus stretches and <b>secondary mitral regurgitation</b> adds more volume load: a vicious circle.</p>
<p><b>Remodeling</b> = change in mass, volume and shape as a response to load or injury (MI, hypertension, valve disease), driven by <b>angiotensin II, aldosterone and cytokines (TNF, IL-6)</b>, with interstitial fibrosis, collagen deposition and apoptosis. It can reverse, for example with ACE inhibitors/ARBs and β-blockers. After an MI: early infarct expansion and thinning, then late hypertrophy, scar and progressive dilation.</p>
`},
{t:"Compliance and diastolic dysfunction", lo:[6], y:"H", h:`
<p class="why">Compliance explains heart failure with a normal EF and the sudden pulmonary edema of acute ischemia.</p>
<div class="box"><span class="k">Compliance = Δ volume / Δ pressure</span> (the slope of the pressure-volume relationship; the inverse of stiffness).</div>
<div class="cmp"><div><h5>Decreased compliance (stiff)</h5><ul><li><b>Hypertrophy</b> (hypertension, aortic stenosis, HCM)</li><li><b>Ischemia</b></li><li>Scar tissue</li></ul></div><div><h5>Increased compliance</h5><ul><li><b>Dilation</b> (volume overload, aortic insufficiency)</li></ul></div></div>
<ul><li>A stiff ventricle has a <span class="k">higher end-diastolic pressure for the same volume</span>; that pressure backs up into the lungs.</li>
<li><b>HFpEF</b> (heart failure with preserved EF): normal systolic function, impaired diastolic function, but the same symptoms (pulmonary edema, shortness of breath).</li>
<li><b>Acute ischemia</b> suddenly lowers compliance (relaxation needs energy to pump Ca2+ into the SR), so EDP jumps at the same EDV: <span class="k">"flash" pulmonary edema</span>.</li>
<li>With chronic concentric hypertrophy, <b>atrial contraction</b> becomes more important for filling.</li>
<li>Diastole has four phases: isovolumetric relaxation, rapid filling, slow filling (diastasis), atrial contraction.</li>
<li><b>Cardiogenic</b> pulmonary edema comes from high left atrial/ventricular pressure; <b>non-cardiogenic</b> from other causes (near-drowning, aspiration, inhalation injury, ARDS).</li></ul>
`},
{t:"Contractility", lo:[1,2], y:"H", h:`
<p class="why">Contractility is the third lever on stroke volume, and the story of inotropes is a warning that making the heart work harder can shorten life.</p>
<ul><li><b>Contractility (inotropy)</b>: the intrinsic ability of the muscle to shorten in response to an action potential, <span class="k">independent of preload and afterload</span>.</li>
<li><span class="k">More contractility raises stroke volume at any given preload</span> (the Frank-Starling curve shifts up); it also raises the rate of pressure rise (dP/dt) in isovolumetric contraction.</li>
<li>Increased by <b>sympathetic activation</b> and circulating catecholamines (exercise); the parasympathetic system has little effect on ventricular contraction. Most pathways work through Ca2+.</li>
<li>Reduced acutely (MI) or chronically (<b>systolic heart failure</b>): seen as a low EF; the curve is <b>flattened and shifted down/right</b>.</li></ul>
<div class="warn">The failing ventricle is bad "all round": <span class="k">very sensitive to afterload, less responsive to preload, little or no treppe</span>.</div>
<p><b>Inotropes</b> (epinephrine, dobutamine: β agonists) support output in cardiogenic shock, at the cost of more O2 demand, tachycardia and arrhythmias. Long-term use in chronic heart failure increased mortality, even though the echo looked better.</p>
`},
{t:"Right vs left ventricle", lo:[7], y:"M", h:`
<p class="why">The two ventricles fail with different signs, and the RV's thin wall explains its acute dilation in pulmonary embolism.</p>
<table class="tbl"><tr><th></th><th>Right ventricle</th><th>Left ventricle</th></tr>
<tr><td>Pumps into</td><td>Low-pressure, low-resistance lungs (pulmonary hypertension: mean PA &gt; 25 mmHg or PVR &gt; 3 Wood units)</td><td>High-pressure systemic circulation (MAP about 65 or more)</td></tr>
<tr><td>Wall</td><td>Thinner, less muscular</td><td>Thicker</td></tr>
<tr><td>Coronary flow</td><td>Throughout systole and diastole</td><td><b>Mainly early diastole</b> (brief reversal in systole)</td></tr>
<tr><td>Failure signs</td><td>↑ JVP, liver congestion, ascites, <b>peripheral edema</b></td><td><b>Pulmonary edema</b>, shortness of breath, fatigue</td></tr></table>
<ul><li>The RV hypertrophies with chronic pulmonary hypertension, and dilates acutely with a pulmonary embolism; a dilated RV can push the septum into the LV and impair its filling (<b>ventricular interdependence</b>).</li>
<li>Patients can have left, right or biventricular failure; <span class="k">the commonest cause of right heart failure is chronic left heart failure</span>.</li></ul>
`}],
rr:["CO = HR × SV (~5 L/min); CI = CO/BSA (2.5-4 L/min/m²); example 78 × 76 mL = 5.93 L/min, CI 3.1.","SA intrinsic ~100-115; vagal tone brings rest to 60-80; transplant hearts run faster but respond to catecholamines.","Treppe (Bowditch): ↑HR ↑force up to a maximum; absent in failure. Tachycardia cuts diastole: less filling and coronary flow → demand ischemia.","Preload = EDV; Frank-Starling: ↑EDV → ↑SV to a plateau; failing heart curve down and flat.","Preload determinants: volume, venous tone, compliance, afterload, contractility, atrial kick, intrathoracic pressure, filling time, valves.","Afterload = wall tension = P × r / (2 × wall thickness); ↑LV with hypertension and AS, ↑RV with pulmonary hypertension and PE; failing heart very afterload-sensitive.","Concentric hypertrophy = pressure overload (thick wall, stiff); eccentric = volume overload (dilated: AR, MR, DCM); physiologic = athlete, reversible.","Remodeling driven by Ang II, aldosterone, cytokines; reversible with ACEi/ARB and β-blockers.","Compliance = ΔV/ΔP; ↓ with hypertrophy, ischemia, scar; HFpEF = normal EF, high EDP; ischemia → flash pulmonary edema.","Contractility shifts the Frank-Starling curve up, independent of preload/afterload; RV failure → edema and ↑JVP, LV failure → pulmonary edema."],
cards:[["Formula for cardiac output?","CO = heart rate × stroke volume."],["What is cardiac index?","CO divided by body surface area; normal 2.5-4 L/min/m²."],["HR 78, SV 76 mL, BSA 1.92 m²: CI?","About 3.1 L/min/m² (CO 5.93 L/min)."],["What brings resting HR below the SA intrinsic rate?","Vagal (parasympathetic) tone."],["Why does a transplanted heart have a higher resting HR?","It is denervated: no vagal input."],["What is the treppe (Bowditch) phenomenon?","A higher heart rate increases force of contraction (force-frequency relationship), up to a maximum."],["Why can tachycardia cause ischemia?","More O2 demand plus less diastolic time for filling and LV coronary perfusion (demand ischemia)."],["Define preload.","End-diastolic volume of the ventricle."],["State the Frank-Starling mechanism for the heart.","Increasing preload (EDV) increases stroke volume, up to a plateau."],["Frank-Starling curve of a failing heart?","Shifted down and flattened: less SV and little response to more preload."],["Name five determinants of preload.","Any five: blood volume, venous tone, ventricular compliance, afterload, contractility, atrial contraction, intrathoracic pressure, diastolic time, valve disease."],["Define afterload.","The wall tension the ventricle must develop to eject blood."],["Law of Laplace for wall tension?","Tension = (pressure × radius) / (wall thickness × 2)."],["Two causes of increased LV afterload?","Hypertension and aortic stenosis."],["Two causes of increased RV afterload?","Pulmonary hypertension and pulmonary embolism."],["Echo finding in a large acute pulmonary embolism?","A dilated right ventricle."],["What type of hypertrophy does chronic hypertension cause?","Concentric (pressure overload)."],["What type of hypertrophy does aortic or mitral regurgitation cause?","Eccentric (volume overload)."],["Hypertrophy in a trained athlete?","Physiologic: reversible, normal function, low resting HR."],["One benefit and two harms of concentric hypertrophy?","Benefit: normalizes wall stress. Harms: stiff ventricle (poor filling) and ischemia."],["Mediators of ventricular remodeling?","Angiotensin II, aldosterone and cytokines (TNF, IL-6)."],["Define compliance.","Change in volume divided by change in pressure."],["Three causes of decreased ventricular compliance?","Hypertrophy, ischemia, scar tissue."],["What is HFpEF?","Heart failure with preserved EF: normal systolic function but impaired diastolic filling."],["Why does acute ischemia cause flash pulmonary edema?","Relaxation fails (needs energy), compliance falls and EDP rises sharply at the same volume."],["Define contractility.","The intrinsic ability of myocytes to shorten, independent of preload and afterload."],["Effect of increased contractility on the Frank-Starling curve?","Shifts it up: more SV at any preload."],["Three ways the failing ventricle is 'bad all round'?","Very sensitive to afterload, poorly responsive to preload, little or no treppe."],["When does the LV receive most coronary flow?","Early diastole."],["Signs of right heart failure?","Raised JVP, liver congestion, ascites and peripheral edema."]]},

{id:"c1-flow", title:"BP Regulation and Vascular Flow", who:"Dr. Koschinsky", y:3, mins:35,
big:"Flow = ΔP / resistance, and resistance rises with viscosity and length but with the fourth power of a shrinking radius; the autonomic baroreflex holds blood pressure second to second, the kidney and hormones hold it over days, and each tissue fine-tunes its own flow with metabolites, nitric oxide and endothelin.",
los:["Describe the function and organization of the circulatory system and the properties of its vessels","Use ΔP = flow × resistance and calculate mean arterial pressure","Explain how blood viscosity, vessel length and radius, turbulence and hematocrit affect flow and resistance","Compare acute (baroreceptor) and chronic (renal and hormonal) regulation of blood pressure, including the roles of AVP and ANP","Explain local control of vascular resistance and blood flow: metabolic, autoregulation, active and reactive regulation, and the roles of nitric oxide and endothelin"],
secs:[
{t:"Organization of the circulation", lo:[1], y:"M", h:`
<p class="small">The objectives above are built from the lecture outline and its "readiness questions"; the slides have no separate objectives list.</p>
<p class="why">The design (organs in parallel, autonomic control overall, local control in each bed) is the framework for the rest of the lecture.</p>
<ul><li><b>Functions:</b> transport O2, electrolytes and nutrients; carry hormones and metabolites; move heat from core to surface; remove wastes (nitrogenous waste, CO2).</li>
<li><span class="k">Organs are in parallel, while the heart and lungs are in series.</span> Overall control is by the autonomic nervous system; local control by metabolites and hormones. Goal: O2 delivery to each organ according to its needs. Lymphatics return excess fluid.</li>
<li>Series: R total = R1 + R2 + R3. Parallel: 1/R total = 1/R1 + 1/R2 + 1/R3, so adding beds in parallel lowers total resistance.</li></ul>
<table class="tbl"><tr><th>Vessel</th><th>Features</th></tr>
<tr><td>Elastic (conducting) arteries</td><td>Large, thick, near the heart; many elastic fibres: a <b>pressure reservoir</b></td></tr>
<tr><td>Muscular (distributing) arteries</td><td>Deliver blood to organs; more smooth muscle (vasoconstriction)</td></tr>
<tr><td>Arterioles</td><td>Control blood into capillaries under neural, hormonal and local control</td></tr>
<tr><td>Capillaries</td><td>Bring blood close to tissue for diffusion; largest total area, slowest velocity</td></tr></table>
<p>There are about 100,000 miles of blood vessels in an adult.</p>
`},
{t:"Flow, pressure and resistance", lo:[2], y:"H", h:`
<p class="why">This one equation, rearranged, gives cardiac output, vascular resistance and blood pressure; know any two and you have the third.</p>
<div class="box"><span class="k">ΔP = Flow × Resistance</span>, so Flow = ΔP / R and R = ΔP / Flow.<br>For the whole body: ΔP = MAP − mean right atrial pressure; Flow = cardiac output (HR × SV); R = systemic vascular resistance: <b>SVR = ΔP / CO</b>.</div>
<div class="case"><b>Try it (kidney):</b> renal flow 500 mL/min, renal artery pressure 100 mmHg, renal vein 10 mmHg → R = (100 − 10) / 500 = <b>0.18 mmHg/mL/min</b>.</div>
<div class="box"><b>MAP = [SBP + 2(DBP)] / 3</b> (the average arterial pressure over a cardiac cycle; direct measurement is invasive). It is set by CO and SVR.</div>
<ul><li><b>Vascular compliance</b> (volume vs pressure) is <span class="k">20-30 times greater in veins than arteries</span>.</li>
<li>Each organ regulates its own supply by changing its resistance; small regional changes in arteriole diameter are balanced by changes elsewhere, which <b>preserves SVR and MAP</b>.</li>
<li><b>Pressure profile:</b> averages 100 mmHg in the aorta; arteries 100 → 35; capillaries 35 at the start → 10-15 at the end; veins 15 → 0. <span class="k">The greatest drop is in the arterioles.</span> The pulmonary side peaks about 20.</li>
<li>Most blood is in the veins, which act as a reservoir.</li></ul>
`},
{t:"Poiseuille, viscosity and turbulence", lo:[3], y:"H", h:`
<p class="why">The fourth power of the radius is why small changes in arteriole tone move blood pressure so much, and turbulence is the sound of a bruit or murmur.</p>
<div class="box"><b>Poiseuille (laminar flow, straight tubes):</b> <span class="k">R = 8ηλ / πr⁴</span> (η viscosity, λ length, r radius). Halving the radius raises resistance 16-fold.</div>
<ul><li>Blood flow is normally <b>laminar</b>: slowest at the wall, fastest in the centre.</li>
<li><b>Turbulence</b> increases with <span class="k">high velocity and low viscosity</span>, which disrupt laminar flow; turbulent flow needs more perfusion pressure for the same flow.</li>
<li>Obstructions cause turbulence and sounds (<b>bruits, hums</b>): atherosclerotic plaque (often at branch points), stenotic heart valves; high cardiac output in pregnancy too.</li></ul>
<p><b>Hematocrit</b> = packed red cell volume / total volume: normal about <span class="k">45% in men, 40% in women</span>. It makes blood about 3-4 times as viscous as water and is the basis for laminar flow. Resistance is directly proportional to viscosity: polycythemia raises it; <b>anemia</b> lowers viscosity and increases turbulence.</p>
`},
{t:"Acute control: the baroreceptor reflex", lo:[4], y:"H", h:`
<p class="why">The baroreflex is what keeps you conscious when you stand up or bleed; know its sensors, nerves and outputs.</p>
<p><span class="k">Acutely, blood pressure is controlled by the autonomic nervous system</span>, which adjusts both CO (HR, preload, contractility) and SVR (afterload).</p>
<ol class="steps"><li><b>Sensors:</b> stretch receptors in the <span class="k">carotid sinus (glossopharyngeal nerve, IX, via Hering's nerve)</span> and the <span class="k">aortic arch (vagus nerve, X)</span>.</li>
<li><b>Centre:</b> the cardiovascular centre in the medulla oblongata.</li>
<li><b>Outputs:</b> vagus (parasympathetic) to the SA and AV nodes; sympathetic fibres down the spinal cord, through a sympathetic trunk ganglion and the <b>cardiac accelerator nerves</b> to the SA node, AV node and ventricles, and to the arterioles.</li></ol>
<div class="cmp"><div><h5>BP falls</h5><ul><li>Less baroreceptor firing</li><li>↑ sympathetic, ↓ vagal</li><li>↑ HR, ↑ contractility, vasoconstriction → BP up</li></ul></div><div><h5>BP rises</h5><ul><li>More firing</li><li>↑ vagal, ↓ sympathetic</li><li>↓ HR, ↓ SV, vasodilation → BP down</li></ul></div></div>
<div class="case"><b>Case:</b> a 30-year-old falls from a balcony and displaces C5/C6. BP 70/30, <b>HR 45</b>, low urine output, no movement or sensation below the collar line. Shock with a <b>slow</b> heart rate points to <span class="k">neurogenic shock</span>: the cord injury cuts the sympathetic outflow from the thoracic cord below it, so vessels dilate and the vagus slows the heart unopposed.</div>
<p class="small">The slide asks "what type of shock is this?" without giving the answer; the explanation follows the lecture's own baroreflex and sympathetic anatomy.</p>
`},
{t:"Chronic control: kidney, RAAS, AVP and ANP", lo:[4], y:"H", h:`
<p class="why">Long-term blood pressure is a volume problem run by the kidney; these hormones are the targets of most antihypertensives.</p>
<p><span class="k">Chronically, blood pressure is controlled by renal and hormonal mechanisms</span> (the autonomic system still plays a part).</p>
<ol class="steps"><li>Dehydration, Na+ deficiency or hemorrhage → ↓ blood volume → ↓ BP.</li>
<li><b>Juxtaglomerular cells</b> of the kidney release <b>renin</b>.</li>
<li>Renin converts <b>angiotensinogen</b> (liver) to <b>angiotensin I</b>.</li>
<li><b>ACE</b> (lungs) converts it to <b>angiotensin II</b> → vasoconstriction of arterioles, and the <b>adrenal cortex</b> releases <b>aldosterone</b> (also stimulated by <span class="k">↑ extracellular K+</span>).</li>
<li>Aldosterone: kidneys reabsorb more Na+ and water and secrete K+ and H+ → ↑ blood volume → BP back to normal.</li></ol>
<table class="tbl"><tr><th>Hormone</th><th>Trigger</th><th>Action</th></tr>
<tr><td><b>AVP / ADH</b> (vasopressin)</td><td>Water deficit → ↑ extracellular osmolarity → osmoreceptors</td><td>Released from the <b>posterior pituitary</b>; ↑ water permeability of distal tubules and collecting ducts → <span class="k">more water reabsorbed</span>, less excreted</td></tr>
<tr><td><b>ANP</b> (atrial natriuretic peptide)</td><td><span class="k">Atrial stretch</span> from increased blood volume</td><td>↑ GFR and ↓ Na+ reabsorption in the collecting ducts → lowers blood volume</td></tr></table>
`},
{t:"Local control of vascular resistance", lo:[5], y:"H", h:`
<p class="why">Local control lets working muscle and the brain get the flow they need regardless of what the rest of the body is doing.</p>
<ul><li><b>Metabolic hypothesis:</b> vasodilator metabolites (<b>H+, K+, adenosine</b>) build up with metabolism → ↓ resistance → ↑ flow. <span class="k">↑ O2 consumption → ↑ vasodilators → ↑ blood flow</span>.</li>
<li><b>Autoregulation:</b> <span class="k">flow is held constant over a range of pressures</span>. In the brain, flow stays about 50 mL/100 g/min between roughly 50 and 150 mmHg; below, vessels collapse (ischemia); above, forced dilation, more flow and vasogenic edema.</li>
<li><b>Active regulation:</b> flow rises in proportion to metabolic demand (oxygen consumption).</li>
<li><b>Reactive regulation (reactive hyperemia):</b> a response "after the fact": when an occlusion is released, flow rises <b>above</b> baseline; the longer the occlusion, the bigger the rise (ischemia/reperfusion injury in the heart).</li></ul>
`},
{t:"Smooth muscle, nitric oxide and endothelin", lo:[5], y:"H", h:`
<p class="why">This pathway explains how nitroglycerin and sildenafil work, and why combining them can be fatal.</p>
<ul><li>Vascular smooth muscle tone is set by <b>intracellular Ca2+</b>, which enters by voltage-gated channels, receptor-mediated channels (hormones) and stretch channels (basal tone).</li>
<li><span class="k">↑ [Ca2+]i → vasoconstriction</span>; <span class="k">↓ [Ca2+]i → vasodilation</span>, which nitric oxide produces through cGMP.</li></ul>
<ol class="steps"><li>Endothelial cells (and non-adrenergic non-cholinergic nerves) release <b>nitric oxide</b>, also called <b>EDRF</b> (endothelium-derived relaxing factor).</li>
<li>NO activates <b>guanylate cyclase</b>: GTP → <b>cGMP</b>.</li>
<li>cGMP relaxes smooth muscle.</li>
<li><b>PDE5</b> breaks cGMP down; <span class="k">sildenafil (Viagra) inhibits PDE5</span>, keeping cGMP high. Nitroglycerin works on the same pathway.</li></ol>
<p><b>Endothelin-1 (ET-1):</b> a <span class="k">long-acting vasoconstrictor</span>; the dual receptor antagonist <b>bosentan</b> is used for pulmonary hypertension.</p>
<p class="small">The smooth muscle slide lists "↑ cAMP" with resting tone and constriction; in vascular smooth muscle cAMP (for example from β2 stimulation) generally relaxes, so treat that part of the slide with caution.</p>
`}],
rr:["Organs in parallel, heart and lungs in series; series R adds, parallel 1/R adds.","ΔP = flow × R; body: (MAP − RA pressure) = CO × SVR; kidney example R = 90/500 = 0.18 mmHg/mL/min.","MAP = (SBP + 2 DBP)/3; greatest pressure drop in arterioles; veins 20-30× more compliant than arteries.","Poiseuille: R = 8ηλ/πr⁴; halve the radius → 16× resistance.","Turbulence ↑ with high velocity, low viscosity (anemia), obstructions (bruits), stenotic valves, pregnancy.","Hematocrit ~45% men, ~40% women; viscosity 3-4× water; resistance ∝ viscosity.","Acute BP control = ANS: carotid sinus (IX) and aortic arch (X) baroreceptors → medulla → vagus and sympathetic (cardiac accelerator nerves).","Chronic BP control = kidney and hormones: RAAS (aldosterone also triggered by ↑K+); ADH from posterior pituitary for high osmolarity; ANP from stretched atria.","Local: metabolites (H+, K+, adenosine), autoregulation (constant flow over a pressure range), active (∝ VO2), reactive hyperemia (after occlusion).","↑[Ca2+]i constricts; NO → guanylate cyclase → cGMP relaxes; sildenafil blocks PDE5; endothelin-1 constricts (bosentan blocks)."],
cards:[["Arrangement of organs vs heart and lungs?","Organs are in parallel; heart and lungs are in series."],["Total resistance of resistors in parallel?","1/R total = 1/R1 + 1/R2 + 1/R3 (lower than any single one)."],["Relationship between flow, pressure and resistance?","ΔP = flow × resistance (flow = ΔP/R)."],["What is ΔP for the whole systemic circulation?","MAP minus mean right atrial pressure."],["Formula for SVR?","SVR = ΔP / CO."],["Renal flow 500 mL/min, artery 100 mmHg, vein 10 mmHg: renal resistance?","0.18 mmHg/mL/min."],["MAP formula used in this lecture?","MAP = [SBP + 2(DBP)] / 3."],["In which vascular bed is the greatest pressure drop?","The arterioles."],["How much more compliant are veins than arteries?","About 20-30 times."],["Poiseuille's equation for resistance?","R = 8ηλ / πr⁴."],["Which change most alters resistance: doubling viscosity, length, or halving radius?","Halving radius (16-fold increase)."],["Two blood properties that increase turbulence?","High velocity and low viscosity."],["Does polycythemia increase turbulence?","No: higher viscosity favours laminar flow (anemia increases turbulence)."],["Normal hematocrit?","About 45% in men and 40% in women."],["What controls BP acutely vs chronically?","Acutely the autonomic nervous system; chronically renal and hormonal mechanisms."],["Nerve from the carotid sinus baroreceptors?","Glossopharyngeal (IX), via Hering's nerve."],["Nerve from the aortic arch baroreceptors?","Vagus (X)."],["Baroreflex response to a fall in BP?","↑ sympathetic and ↓ vagal output: ↑HR, ↑contractility, vasoconstriction."],["Shock with bradycardia after a cervical cord injury?","Neurogenic shock: loss of sympathetic outflow with unopposed vagal tone."],["Besides low BP, what stimulates aldosterone release?","High extracellular K+."],["Which hormones raise BP by increasing water reabsorption by the kidney?","Aldosterone (via Na+ retention) and vasopressin (ADH/AVP); angiotensin II acts mainly by vasoconstriction and by releasing aldosterone."],["Where is ADH released and what does it do?","Posterior pituitary; increases water permeability of distal tubules and collecting ducts."],["What releases ANP and what does it do?","Stretched atrial muscle; ↑ GFR and ↓ Na+ reabsorption, lowering blood volume."],["Three vasodilator metabolites?","H+, K+ and adenosine."],["Define autoregulation.","Keeping organ blood flow constant over a range of perfusion pressures."],["Define reactive hyperemia.","The rise in flow above baseline after an occlusion is released."],["Active regulation of blood flow?","Flow increases in response to increased metabolic demand (O2 consumption)."],["Effect of increased smooth muscle intracellular Ca2+?","Vasoconstriction."],["How does nitric oxide relax smooth muscle?","Activates guanylate cyclase to make cGMP, lowering intracellular Ca2+."],["Mechanism of sildenafil?","Inhibits PDE5, preventing breakdown of cGMP."],["What is endothelin-1 and which drug blocks it?","A long-acting vasoconstrictor; bosentan (dual receptor antagonist) for pulmonary hypertension."]]},

{id:"c1-micro", title:"Microcirculation", who:"Dr. Feng", y:2, mins:20,
big:"Capillaries are the exchange end of the circulation: oxygen moves by bulk flow to them and by diffusion out of them, delivery depends on flow (Fick), hematocrit and red cell flexibility, and fluid filtered out at the arteriolar end comes back at the venous end or through the lymphatics.",
los:["Distinguish between the roles of the macrocirculation and the microcirculation","Distinguish between the movement of material by bulk flow vs. diffusion","Describe how oxygen delivery to tissues is affected by blood hematocrit and blood viscosity","Describe how oxygen delivery to tissues is affected by red blood cell deformability","Describe how oxygen delivery to tissues is affected by flow properties of blood in small vessels and heterogeneity of flow in microvascular beds"],
secs:[
{t:"Macro vs micro, bulk flow vs diffusion", lo:[1,2], y:"H", h:`
<p class="why">Distinguishing how material moves (along vs across the vessel) tells you which factor to fix when tissues are starved.</p>
<p>The CV system has a pump (driver), conducting vessels, resistance vessels, an exchange system and a reservoir. The microcirculation is the network of <b>arterioles, capillaries and venules</b>.</p>
<div class="cmp"><div><h5>Macrocirculation</h5><ul><li>Transports material <b>between organs</b></li><li>Long distances, movement within vessels</li></ul></div><div><h5>Microcirculation</h5><ul><li>Distributes and exchanges material <b>within organs</b></li><li>Short intercapillary distances; movement within capillaries and <b>across the wall</b> (diffusion, ultrafiltration)</li></ul></div></div>
<table class="tbl"><tr><th></th><th>Bulk flow</th><th>Diffusion</th></tr>
<tr><td>Direction</td><td>Along the vessel</td><td>Across the wall (and in all directions)</td></tr>
<tr><td>Driven by</td><td><span class="k">Pressure gradient</span></td><td><span class="k">Concentration (partial pressure) gradient</span></td></tr>
<tr><td>Limited by</td><td>Resistance (geometry, viscosity)</td><td>Molecular movement (molecular weight, temperature, viscosity)</td></tr></table>
<ul><li>Capillary endothelium is highly permeable; A-V anastomoses can bypass the bed.</li>
<li><span class="k">Major factors for exchange: diffusion distance and capillary density.</span> RBCs squeeze through capillaries, and multi-directional flow evens out exchange.</li>
<li>Diffusion to tissues depends on blood flow, the inside-outside concentration gradient, and the vessel's area and permeability.</li>
<li>The <b>lung</b> is the ideal exchange organ: large area, short distance, fast flow.</li></ul>
`},
{t:"The Fick principle", lo:[2], y:"H", h:`
<p class="why">Fick links flow to how much a tissue can take up, and it is the classic way to measure cardiac output.</p>
<div class="box"><span class="k">Uptake (or secretion) = Flow × ([arterial] − [venous])</span><br>For any substance X: X = Q ([X]a − [X]v).</div>
<ul><li>More flow brings more arterial oxygen per minute, so exchange by diffusion (dO2/dt) can increase.</li>
<li><span class="k">The Fick principle is used to measure cardiac output</span> (O2 uptake divided by the arterial-venous O2 difference).</li></ul>
`},
{t:"Hematocrit, viscosity and RBC deformability", lo:[3,4], y:"H", h:`
<p class="why">More red cells carry more oxygen but thicken the blood; the trade-off sets an optimum, and stiff red cells (sickle cells) block small vessels.</p>
<p>From Poiseuille, flow depends on perfusion pressure (the heart's job), geometry (length, <b>r⁴</b>) and <b>viscosity</b>, which depends on hematocrit and RBC deformability.</p>
<ul><li><b>Low hematocrit:</b> not enough O2-carrying capacity per volume.</li>
<li><b>High hematocrit:</b> viscosity too high for adequate flow.</li>
<li><span class="k">O2 delivery is best when hematocrit / viscosity is maximal, at about 40%.</span></li>
<li><b>RBC deformability</b> lets cells squeeze through capillaries narrower than themselves and through the spleen's interendothelial slits from the reticular meshwork into the venous sinus; rigid cells raise viscosity steeply.</li></ul>
`},
{t:"Flow in small vessels: plasma skimming", lo:[5], y:"M", h:`
<p class="why">Blood is not uniform in small vessels: the hematocrit in a capillary can be far lower than in the artery feeding it.</p>
<ul><li>When blood (hematocrit 40%) enters a small vessel a <b>parabolic flow profile</b> develops: high shear and low velocity at the wall, low shear and high velocity in the centre.</li>
<li>Cells move to the centre and travel <b>faster</b> via the low-shear path; plasma runs along the walls.</li>
<li><span class="k">Plasma skimming</span>: at branches, side vessels draw off plasma-rich blood, so RBCs separate from plasma and capillary hematocrits vary (<b>heterogeneity</b> of flow in the bed).</li></ul>
`},
{t:"Capillary fluid exchange and lymphatics", lo:[5], y:"H", h:`
<p class="why">The balance of pressures across the capillary, and the lymphatics that mop up the rest, explain edema.</p>
<ul><li>Fluid moves according to transmural differences in <b>fluid pressures</b> (capillary Pc vs tissue Pt) and <b>oncotic pressures</b> (πc vs πt).</li>
<li><span class="k">Net fluid OUT at the arteriolar end, net fluid IN at the venous end</span>; the excess becomes interstitial fluid (lymph).</li>
<li>With MAP constant, changing the resistance of one bed changes its perfusion pressure and flow (↓ R → ↑ capillary perfusion).</li></ul>
<p><b>Lymphatics</b> ("the other return"):</p>
<ul><li>One-way drainage from <b>blind ends</b>; maintain circulatory homeostasis and prevent edema (the "safety factor").</li>
<li>Distal lymphatics have <b>valves but no smooth muscle</b>; tubular ones have some smooth muscle.</li>
<li>Lymph reaches the <b>subclavian veins</b> mainly by surrounding muscle contraction and respiratory movement (elastic recoil).</li>
<li><b>Edema</b> forms with high capillary hydrostatic pressure or loss of large molecules from vessels (capillary damage, angiogenesis such as in tumours).</li>
<li><b>Interstitial compliance</b> (ΔV/ΔP) is high in subcutaneous tissue (swells easily) and low in the brain (pressure rises fast).</li>
<li><span class="k">Lymph flow rises steeply (about 10-fold) with small rises in interstitial pressure</span> from its normal slightly negative value toward 0 mmHg.</li></ul>
`}],
rr:["Microcirculation = arterioles, capillaries, venules; exchange within organs over short distances.","Bulk flow along vessels by pressure gradient; diffusion across walls by concentration gradient.","Major exchange factors: diffusion distance and capillary density; lung = large area, short distance, fast flow.","Fick: uptake = flow × (arterial − venous); used to measure cardiac output.","Optimal O2 delivery at hematocrit ~40% (max hematocrit/viscosity).","RBC deformability lets cells pass capillaries and splenic slits.","Parabolic profile: cells central and fast; plasma skimming at branches causes uneven capillary hematocrit.","Net filtration out at the arteriolar end, reabsorption at the venous end; lymph returns the rest.","Lymphatics: blind-ended, valved, driven by muscle and breathing to the subclavian veins; flow rises ~10× with small ↑ interstitial pressure.","Edema: high capillary pressure or protein leak (capillary damage, angiogenesis)."],
cards:[["Role of the macrocirculation vs microcirculation?","Macro: transport between organs over long distances. Micro: distribution and exchange within organs."],["Which vessels make up the microcirculation?","Arterioles, capillaries and venules."],["What drives bulk flow?","A pressure gradient along the vessel."],["What drives diffusion?","A concentration (partial pressure) gradient across the wall."],["Two major factors for material exchange in tissue?","Diffusion distance and capillary density."],["Why is the lung an ideal exchange organ?","Large area, short diffusion distance and fast flow."],["State the Fick principle.","Uptake = flow × (arterial − venous concentration)."],["What is the Fick principle used to measure?","Cardiac output."],["Problem with a low hematocrit?","Not enough O2-carrying capacity per volume."],["Problem with a high hematocrit?","Viscosity too high for adequate flow."],["At what hematocrit is O2 delivery optimal?","About 40%, where hematocrit/viscosity is maximal."],["Why does RBC deformability matter?","Cells must squeeze through narrow capillaries and splenic slits; rigid cells raise viscosity."],["Flow profile in a small vessel?","Parabolic: fastest in the centre, slowest at the wall."],["What is plasma skimming?","Separation of RBCs from plasma at branches, so side capillaries get plasma-rich blood."],["Where does net fluid leave and re-enter the capillary?","Leaves at the arteriolar end, re-enters at the venous end."],["Two forces governing capillary fluid exchange?","Hydrostatic (fluid) pressure and oncotic pressure differences."],["How is lymph moved to the veins?","Surrounding muscle contraction and respiratory movements (valves keep it one-way)."],["What happens to lymph flow when interstitial pressure rises slightly?","It increases greatly (about 10-fold)."],["Tissue with high vs low interstitial compliance?","High: subcutaneous tissue. Low: brain."],["Two causes of edema from the lecture?","High capillary hydrostatic pressure and loss of large molecules (capillary damage, angiogenesis)."]]}
]},
{name:"3 · Cardiovascular drugs", lectures:[
{id:"c1-pharm", title:"Introduction to Cardiovascular Pharmacology", who:"Dr. Champion", y:3, mins:55,
big:"Most heart drugs block a stress system or relax a vessel: ACE inhibitors, ARBs and MRAs block RAAS, β-blockers block the sympathetic drive, nitrates and dihydropyridines dilate vessels, non-dihydropyridines and digoxin slow the AV node; each class has a signature side effect and contraindication that exams love.",
los:["For each class (ACE inhibitors, ARBs, aldosterone antagonists, digitalis, nitrates, calcium channel blockers, beta blockers), describe the mechanism of action","Describe the classification of each class","Describe the clinical indications of each class","Describe the pharmacologic properties of each class","Describe the adverse effects and contraindications of each class","Apply this information to clinical cases"],
secs:[
{t:"RAAS: what the drugs block", lo:[1], y:"H", h:`
<p class="why">Three of this lecture's drug classes act on one pathway; knowing where each one cuts it predicts their effects and side effects.</p>
<ul><li><b>Renin</b> is released from juxtaglomerular cells in response to <b>sympathetic activity (β1)</b>, low BP, low blood volume and low Na+ reabsorption (diuretics, Na+ depletion).</li>
<li>Renin: angiotensinogen → angiotensin I (inert). <span class="k">ACE converts angiotensin I → angiotensin II and also breaks down bradykinin</span> (a vasodilator).</li>
<li><b>Angiotensin II</b> (on AT1 receptors): vasoconstriction; ↑ aldosterone (salt and water retention); ↑ sympathetic activity; myocardial remodeling (hypertrophy, fibrosis); also kidney protein leak, inflammation, coagulation, and efferent arteriole constriction that maintains GFR.</li>
<li><b>Aldosterone</b>: Na+ and water retention, K+ excretion, vasoconstriction, cardiac fibrosis.</li></ul>
<p>In heart failure, hypovolemia and most shock (not septic shock, which is vasodilated), RAAS and the SNS switch on: <span class="k">helpful acutely, harmful chronically</span>. RAAS also works locally in tissues.</p>
`},
{t:"ACE inhibitors and ARBs", lo:[1,2,3,5,6], y:"H", h:`
<p class="why">These are first-line in hypertension, HFrEF and post-MI, and their side effects (cough, angioedema, high K+) are the most-tested drug facts of the week.</p>
<div class="cmp"><div><h5>ACE inhibitors ("-pril")</h5><ul><li>Enalapril, captopril, ramipril, perindopril, lisinopril</li><li>Block Ang II formation <b>and</b> bradykinin breakdown</li><li>Vasodilation, ↓ aldosterone, ↓ SNS, salt and water loss, ↓ remodeling</li><li>Class effect: choose by half-life and cost</li></ul></div><div><h5>ARBs ("-sartan")</h5><ul><li>Valsartan, losartan, candesartan, irbesartan, telmisartan</li><li>Block the <b>AT1 receptor</b>; no effect on bradykinin</li><li>Same actions; ACEi first line, ARB when ACEi cough is not tolerated</li></ul></div></div>
<p><b>Indications (both):</b> <span class="k">hypertension, heart failure with reduced EF (HFrEF), post-MI, kidney protection in diabetes</span> (proteinuria). ACE inhibitors are <b>not antianginal</b>.</p>
<table class="tbl"><tr><th>Adverse effect</th><th>Notes</th></tr>
<tr><td>Hypotension</td><td>Increase doses slowly</td></tr>
<tr><td>Worsening kidney function</td><td>Usually reversible (lower BP, efferent dilation lowers GFR); can be severe with renal artery stenosis</td></tr>
<tr><td><span class="k">Hyperkalemia</span></td><td>Worse with renal dysfunction or aldosterone blockers</td></tr>
<tr><td><span class="k">Dry cough</span></td><td>Bradykinin; 5-20% on ACEi; much less with ARBs</td></tr>
<tr><td><span class="k">Angioedema</span></td><td>Tongue and airway swelling, ~0.1%, can kill; bradykinin; much rarer with ARBs</td></tr></table>
<p><b>Contraindications:</b> <span class="k">pregnancy (all trimesters; both classes)</span>, hyperkalemia, severe renal dysfunction, renal artery stenosis (relative), hypotension, allergy or previous angioedema.</p>
<div class="warn"><span class="k">Do not combine an ACEi with an ARB</span>: no clinical benefit, more hypotension, hyperkalemia and kidney injury.</div>
<p>Related: <b>ARNI</b> (sacubitril-valsartan) adds neprilysin inhibition, raising natriuretic peptides, bradykinin and adrenomedullin, for symptomatic HFrEF. <b>Aliskiren</b> is a direct renin inhibitor with an unclear role.</p>
`},
{t:"Mineralocorticoid receptor antagonists", lo:[1,3,5], y:"H", h:`
<p class="why">MRAs save lives in heart failure but are a common cause of dangerous hyperkalemia, especially with an ACEi.</p>
<p>Aldosterone (an adrenal steroid released by angiotensin II) binds mineralocorticoid receptors: Na+ and water retention, K+ excretion, inflammation and fibrosis. <b>Spironolactone</b> and <b>eplerenone</b> block it ("potassium-sparing", but a weak diuretic).</p>
<ul><li><b>Indications:</b> <span class="k">HFrEF (improved mortality added to usual therapy in 3-year RCTs of spironolactone and eplerenone)</span>; post-MI with EF &lt; 40%; add-on for hypertension; ascites in cirrhosis (with furosemide); hypokalemia from diuretics.</li>
<li><b>Adverse effects:</b> <span class="k">hyperkalemia</span> (more with renal dysfunction, ACEi/ARB, NSAIDs; monitor K+) and <span class="k">gynecomastia</span> with spironolactone (antiandrogen).</li>
<li>Spironolactone is inexpensive; <b>eplerenone</b> causes less gynecomastia but costs more, so it is reserved for severe or painful gynecomastia.</li>
<li><b>Contraindications:</b> existing hyperkalemia; renal failure (relative).</li></ul>
<div class="case"><b>A cautionary tale:</b> after the spironolactone trial was published, prescriptions rose sharply, and so did admissions and deaths from hyperkalemia. Trial patients were selected and monitored; real patients often were not.</div>
`},
{t:"Digoxin", lo:[1,3,4,5], y:"H", h:`
<p class="why">Digoxin's two mechanisms explain its two uses, and its narrow window explains why toxicity questions keep appearing.</p>
<ol class="steps"><li><span class="k">Inhibits the Na+/K+ ATPase</span> → intracellular Na+ rises → the Na+/Ca2+ exchanger pushes less Ca2+ out → more Ca2+ stored in the SR → <b>stronger contraction</b>.</li>
<li><b>Indirect vagal effect</b> → slower SA node rate and <span class="k">slower conduction through the AV node</span>.</li></ol>
<table class="tbl"><tr><th>Use</th><th>Points</th></tr>
<tr><td>Symptomatic HFrEF (after other therapy is optimized)</td><td>Inotrope; <span class="k">no effect on overall mortality</span> but fewer admissions for pulmonary edema; low doses and low levels are the target (higher levels do not help and may harm)</td></tr>
<tr><td>Atrial fibrillation rate control</td><td>Slows AV conduction; <b>does not convert</b> AF to sinus rhythm; poor control during exercise or high sympathetic drive; β-blockers and CCBs are now used more</td></tr></table>
<ul><li><b>Pharmacokinetics:</b> <span class="k">narrow therapeutic-toxic window</span>; t½ about 36 h, longer with kidney dysfunction (<b>renally excreted</b>); drug interactions raise levels (amiodarone, quinidine, verapamil).</li>
<li><b>Toxicity predisposed by:</b> renal dysfunction, interactions, <span class="k">low K+ (and Mg2+) or high Ca2+</span>.</li>
<li><b>Adverse effects:</b> the ECG "digoxin effect"; <b>arrhythmias of any kind</b>; nausea, vomiting, confusion, <b>yellow-green vision and halos</b>. It worsens AV block. Antibody fragments (Digibind) treat severe toxicity.</li></ul>
<p>Summary: "in heart failure, less is more."</p>
`},
{t:"Nitrates and hydralazine", lo:[1,2,3,5], y:"H", h:`
<p class="why">Nitroglycerin is the first drug given for angina; the PDE5 interaction and tolerance are the classic traps.</p>
<p><b>Mechanism:</b> nitrates become <b>nitric oxide</b> in the cell → guanylate cyclase → <span class="k">↑ cGMP</span> → lower intracellular Ca2+ → vasodilation.</p>
<ul><li><b>Arterial and venous dilation</b>; at low doses mostly <b>venodilation</b>, so preload falls (less wall stress and O2 demand); lower BP cuts afterload too.</li>
<li><b>Coronary dilation</b>: redistributes flow via collaterals and to the subendocardium; <b>↓ coronary spasm</b>.</li>
<li>Can backfire: <b>reflex tachycardia</b> (less diastolic coronary filling) and hypotension (less coronary supply).</li></ul>
<p><b>Indications:</b> myocardial ischemia (angina), coronary spasm, MI with pulmonary edema and ongoing ischemia.</p>
<table class="tbl"><tr><th>Form</th><th>Use</th></tr>
<tr><td>IV infusion</td><td>Minutes-long t½; titrate in unstable patients</td></tr>
<tr><td>Sublingual tablet or spray</td><td>Acts within about 2 min: acute angina</td></tr>
<tr><td>Transdermal patch</td><td>Chronic therapy; taken off at night</td></tr>
<tr><td>Isosorbide dinitrate (tablet)</td><td>Converted in the liver to the mononitrate: slower onset, longer t½</td></tr></table>
<ul><li><b>Tolerance</b> with frequent or long-term use (within 24-48 h on a continuous infusion): prevented by a <span class="k">nitrate-free interval of about 10 hours</span> (patch off at night; dinitrate on an eccentric schedule).</li>
<li><b>Adverse effects:</b> <span class="k">headache</span>, flushing, hypotension, reflex tachycardia, withdrawal with rebound angina; methemoglobinemia at large doses.</li>
<li><b>Contraindications:</b> low BP and <span class="k">recent PDE5 inhibitor</span> (sildenafil: cGMP breakdown blocked, so profound hypotension).</li>
<li>Nitrates also relieve esophageal spasm, so pain relief does not prove ischemia.</li></ul>
<p><b>Hydralazine:</b> an arterial vasodilator for hypertension; combined with nitrates in HFrEF patients who cannot take ACEi/ARBs (and may benefit Black patients with HFrEF). Adverse effects: headache, reflex tachycardia, low BP, <b>lupus-like syndrome</b>.</p>
`},
{t:"Calcium channel blockers", lo:[1,2,3,5], y:"H", h:`
<p class="why">The two CCB families do opposite jobs: one is a pure vasodilator, the other slows the heart, so mixing them up is a common exam error.</p>
<p>CCBs block <b>L-type</b> Ca2+ channels (the phase 2 plateau channel) in vascular smooth muscle, myocytes and the SA and AV nodes.</p>
<div class="cmp"><div><h5>Dihydropyridines ("-pine")</h5><ul><li><b>Amlodipine</b>, nifedipine, nimodipine</li><li><span class="k">Potent vasodilators</span> (systemic and coronary); little or no effect on contractility; basically <b>no effect on SA node or conduction</b></li><li>Use: <b>hypertension</b></li><li>AE: headache, low BP, <b>edema</b>, flushing, reflex tachycardia (short-acting nifedipine avoided)</li></ul></div><div><h5>Non-dihydropyridines</h5><ul><li><b>Verapamil, diltiazem</b></li><li>Weaker vasodilators; <span class="k">↓ contractility, slow the SA node and AV conduction</span>, ↑ AV refractory period</li><li>Use: <b>rate control in atrial fibrillation</b>, SVT</li><li>AE: <b>bradycardia</b>, heart block, worse cardiac output (<span class="k">do not use in HFrEF</span>), edema; caution with β-blockers</li></ul></div></div>
<p>For angina, β-blockers come first; CCBs are preferred for vasospastic (Prinzmetal's) angina.</p>
`},
{t:"Adrenergic receptors and beta blockers", lo:[1,2,3,5], y:"H", h:`
<p class="why">β-blockers are in almost every cardiac regimen; their benefit and their harms both follow from which receptor they block.</p>
<table class="tbl"><tr><th>Receptor</th><th>Main effect</th></tr>
<tr><td>α1</td><td><span class="k">Vasoconstriction</span>; prostate contraction</td></tr>
<tr><td>α2</td><td>Mostly presynaptic: negative feedback, <b>inhibits NE release</b></td></tr>
<tr><td>β1</td><td><span class="k">↑ heart rate, contractility and conduction velocity</span></td></tr>
<tr><td>β2</td><td>Smooth muscle relaxation: <b>vasodilation, bronchodilation</b>, uterine relaxation</td></tr></table>
<p>Postganglionic sympathetic fibres release <b>norepinephrine</b>; the adrenal medulla releases <b>epinephrine</b>; sweat glands are sympathetic but use <b>acetylcholine</b>. Adrenergic receptors are G protein coupled.</p>
<table class="tbl"><tr><th>Class</th><th>Example</th></tr>
<tr><td>Non-selective (β1 + β2)</td><td><b>Propranolol</b></td></tr>
<tr><td>Cardioselective (β1 ≫ β2)</td><td><b>Metoprolol</b> (still can worsen bronchospasm in asthma)</td></tr>
<tr><td>Third generation (α + β1 + β2)</td><td><b>Carvedilol, labetalol</b></td></tr></table>
<p><b>Indications:</b> angina (↓ HR and contractility = ↓ O2 demand, and longer diastole), <span class="k">post-MI (↓ mortality)</span>, <span class="k">HFrEF (↓ mortality; start low, titrate up, once stable)</span>, <b>rate control in AF</b>, hypertension (not first line; useful with HFrEF or post-MI); also aortic dissection, thyrotoxicosis, migraine, HCM, portal hypertension.</p>
<ul><li><b>Adverse effects:</b> bronchospasm (β2; usually tolerated in COPD), <b>bradycardia</b>, worsening heart failure, fatigue, headache, cold extremities, erectile dysfunction; <span class="k">abrupt withdrawal → rebound tachycardia or ischemia</span> (receptor upregulation).</li>
<li><b>Contraindications:</b> bradycardia, hypotension, cardiogenic shock, symptomatic poorly controlled heart failure, <b>severe reactive airway disease</b>, severe peripheral vascular disease.</li></ul>
`},
{t:"HFrEF: putting the classes together", lo:[3,6], y:"M", h:`
<p class="why">The notes preview heart failure treatment: it is the clearest example of drugs that block neurohormones beating drugs that make the heart work harder.</p>
<ul><li>HFrEF is now seen as <b>neurohormonal activation</b> (SNS, RAAS, vasopressin) plus remodeling, not just a weak pump.</li>
<li><span class="k">Drugs shown to decrease mortality in HFrEF: β-blockers, ACEi (or ARB or ARNI), and MRAs</span>; SGLT2 inhibitors are now recommended too (including in HFpEF).</li>
<li><b>Diuretics</b> relieve congestion; <span class="k">digoxin reduces admissions but not mortality</span>.</li>
<li>Drugs that make the heart work harder (PDE3 inhibitors such as milrinone) raised mortality; not every vasodilator helps (amlodipine does not improve survival).</li>
<li>Devices for some: implantable defibrillators (arrhythmic death) and cardiac resynchronization (biventricular pacing) for a wide QRS.</li></ul>
<table class="tbl"><tr><th>NYHA class</th><th>Symptoms</th></tr>
<tr><td>I</td><td>None with ordinary activity</td></tr><tr><td>II</td><td>Mild limitation</td></tr><tr><td>III</td><td>Marked limitation</td></tr><tr><td>IV</td><td>With any activity or at rest</td></tr></table>
`}],
rr:["ACE converts Ang I → Ang II and breaks down bradykinin; ACEi raise bradykinin (cough, angioedema), ARBs don't.","ACEi/ARB indications: hypertension, HFrEF, post-MI, diabetic kidney protection; ARB when ACEi cough.","ACEi/ARB AEs: hypotension, renal dysfunction, hyperkalemia, cough, angioedema; contraindicated in pregnancy; never combine.","MRAs (spironolactone, eplerenone): ↓ mortality in HFrEF; hyperkalemia; gynecomastia (less with eplerenone).","Digoxin: blocks Na+/K+ ATPase (↑Ca2+, inotropy) + vagal AV slowing; no mortality benefit; narrow window, t½ 36 h, renal; low K+ and high Ca2+ cause toxicity; yellow-green vision.","Nitrates: NO → ↑cGMP; mainly venodilators; headache; tolerance → ~10 h nitrate-free interval; never with PDE5 inhibitors.","Hydralazine: arterial vasodilator; with nitrates if ACEi/ARB not tolerated; lupus-like syndrome.","DHP CCBs (amlodipine): vasodilate, edema, no nodal effect. Non-DHP (verapamil, diltiazem): slow SA/AV, ↓ contractility, AF rate control, avoid in HFrEF.","α1 constricts; α2 ↓NE release; β1 ↑HR/contractility/conduction; β2 dilates vessels and bronchi.","β-blockers: propranolol (non-selective), metoprolol (β1), carvedilol/labetalol (α+β); ↓ mortality post-MI and in HFrEF; rebound on abrupt stop; avoid in severe asthma."],
cards:[["Two actions of angiotensin-converting enzyme?","Converts angiotensin I to angiotensin II, and breaks down bradykinin."],["Four indications for ACE inhibitors and ARBs?","Hypertension, HFrEF, post-MI, kidney protection in diabetes."],["Why do ACE inhibitors cause cough and angioedema?","They raise bradykinin."],["When is an ARB chosen over an ACE inhibitor?","When the ACE inhibitor causes cough (not tolerated)."],["Why do ACEi/ARBs cause hyperkalemia?","They reduce aldosterone, so less K+ is excreted."],["Absolute contraindication to ACEi and ARBs in a young woman?","Pregnancy (all trimesters)."],["Should ACE inhibitors and ARBs be combined?","No: no benefit and more hypotension, hyperkalemia and renal injury."],["Which RAAS drug combination most raises the risk of hyperkalemia?","An MRA (spironolactone) with an ACEi or ARB, especially with renal dysfunction."],["Main use and two adverse effects of spironolactone?","HFrEF (↓ mortality); hyperkalemia and gynecomastia."],["Advantage of eplerenone over spironolactone?","Less gynecomastia (but more expensive)."],["What happened after the spironolactone heart failure trial?","Prescriptions rose and so did hyperkalemia admissions and deaths."],["Digoxin's two mechanisms?","Na+/K+ ATPase inhibition (↑ intracellular Ca2+, more contractility) and an indirect vagal effect (slows SA node and AV conduction)."],["Does digoxin reduce mortality in heart failure?","No; it reduces admissions for pulmonary edema."],["Does digoxin convert atrial fibrillation?","No; it only slows the ventricular rate."],["Electrolyte disturbances that predispose to digoxin toxicity?","Low K+, low Mg2+ and high Ca2+."],["Classic visual symptom of digoxin toxicity?","Yellow-green vision with halos."],["How do nitrates cause vasodilation?","They form nitric oxide, which raises cGMP via guanylate cyclase."],["Do low-dose nitrates mainly dilate veins or arteries?","Veins (preload reduction)."],["How is nitrate tolerance prevented?","A nitrate-free interval of about 10 hours (e.g. patch off at night)."],["Most common side effect of nitrates?","Headache."],["Why are nitrates contraindicated after sildenafil?","Both raise cGMP (sildenafil blocks its breakdown), causing profound hypotension."],["Which CCBs slow AV conduction and are used for AF rate control?","Non-dihydropyridines: verapamil and diltiazem."],["Main action and common side effect of amlodipine?","Vasodilation; peripheral edema (also headache)."],["Which CCBs should be avoided in HFrEF?","Non-dihydropyridines (verapamil, diltiazem): they reduce contractility."],["Effect of α1 vs α2 receptor activation?","α1: vasoconstriction. α2: presynaptic inhibition of NE release."],["Effect of β1 vs β2 activation?","β1: ↑ HR, contractility and conduction. β2: vasodilation and bronchodilation."],["Example of a non-selective, a cardioselective and a third-generation β-blocker?","Propranolol; metoprolol; carvedilol (or labetalol)."],["Two conditions where β-blockers reduce mortality?","Post-MI and HFrEF."],["Why not stop a β-blocker abruptly?","Upregulated receptors cause rebound tachycardia, hypertension or ischemia."],["Four drug classes that lower mortality in HFrEF?","β-blockers, ACEi/ARB (or ARNI), MRAs, and SGLT2 inhibitors."]]},

{id:"c1-autopharm", title:"Cholinergic and Adrenergic Pharmacology", who:"Dr. Champion", y:2, mins:45,
big:"Acetylcholine works at nicotinic receptors (ganglia, muscle) and muscarinic receptors (parasympathetic targets, sweat glands), norepinephrine and epinephrine at α and β receptors; predict any drug's effects, and its toxidrome, from which receptor it stimulates or blocks.",
los:["Compare and contrast the sympathetic and parasympathetic nervous systems","Describe the clinical effects of activation of the parasympathetic nervous system","Identify cholinergic neurons and describe the steps of cholinergic transmission","Compare and contrast muscarinic and nicotinic receptors","Describe the mechanism and clinical effects of cholinomimetics (direct acting and acetylcholinesterase inhibitors) and cholinoceptor blockers (muscarinic and neuromuscular blockers)","Describe the clinical (cardiovascular) effects of activation of alpha and beta receptors, and define desensitization and downregulation","Describe the mechanism and clinical effects of adrenergic agonists (catecholamines and sympathomimetics) and adrenergic blockers, and apply them to clinical situations"],
secs:[
{t:"Sympathetic vs parasympathetic", lo:[1,2], y:"H", h:`
<p class="why">Every toxidrome question starts here: list what each division does to each organ, then ask which one a drug mimics or blocks.</p>
<table class="tbl"><tr><th></th><th>Parasympathetic ("rest and digest")</th><th>Sympathetic ("fight or flight")</th></tr>
<tr><td>Outflow</td><td><span class="k">Craniosacral: CN III, VII, IX, X and S2-S4</span></td><td><b>Thoracolumbar</b></td></tr>
<tr><td>Fibres</td><td>Long preganglionic, short postganglionic; ganglia on or near the organ (local action)</td><td>Short preganglionic, long postganglionic; paravertebral ganglia (widespread action)</td></tr>
<tr><td>Transmitter at target</td><td>ACh</td><td>NE (ACh at sweat glands; adrenal medulla releases epinephrine)</td></tr>
<tr><td>Eye</td><td>Miosis</td><td>Mydriasis, far vision</td></tr>
<tr><td>Glands</td><td>↑ salivation, lacrimation</td><td>↓ saliva; sweating (cholinergic fibres)</td></tr>
<tr><td>Bronchi</td><td>Bronchoconstriction, bronchorrhea</td><td>Bronchodilation</td></tr>
<tr><td>Heart</td><td><b>Bradycardia</b></td><td>↑ rate and contractility; vasoconstriction</td></tr>
<tr><td>Gut and bladder</td><td>↑ motility and secretion, bladder contraction, sphincters relax</td><td>Inhibits; sphincters constrict</td></tr></table>
<div class="mn"><b>SLUDGE</b> (massive parasympathetic activation): <b>S</b>alivation, <b>L</b>acrimation, <b>U</b>rination, <b>D</b>efecation, <b>G</b>I upset, <b>E</b>mesis; plus bronchorrhea, bronchoconstriction, bradycardia and miosis.</div>
<p>The vagus supplies the heart, airways and gut (except the distal colon). The division into SNS and PSNS is anatomical; <b>neurons are classified by their transmitter</b> (cholinergic vs adrenergic).</p>
`},
{t:"Cholinergic neurons and transmission", lo:[3], y:"H", h:`
<p class="why">Each step of transmission is a drug or toxin target, from botulinum toxin to the nerve agents.</p>
<p><b>Cholinergic neurons (release ACh):</b></p>
<ol class="steps"><li>All motor neurons to skeletal muscle.</li>
<li><span class="k">All preganglionic neurons, sympathetic and parasympathetic, including those to the adrenal medulla.</span></li>
<li>All postganglionic parasympathetic neurons.</li>
<li>Some postganglionic sympathetic neurons (<b>sweat glands</b>).</li>
<li>Central cholinergic neurons.</li></ol>
<p><b>Steps of transmission:</b> (1) <b>synthesis</b> from acetyl CoA + choline (choline acetyltransferase); (2) <b>storage</b> in vesicles; (3) <b>release</b>, needing depolarization and Ca2+ influx; (4) <b>receptor activation</b>; (5) <span class="k">rapid inactivation by acetylcholinesterase</span> (membrane bound, milliseconds), with choline recycled into the neuron.</p>
<ul><li><b>Botulinum toxin</b> blocks Ca2+-dependent release: weakness, dry mouth, urinary retention and <b>dilated</b> pupils (not miosis). Used clinically (Botox) for spasm, cosmetics, migraine; lasts 2-4 months.</li>
<li><b>Plasma (pseudo)cholinesterase</b> is a second, circulating enzyme: it breaks down <b>succinylcholine</b> (deficiency = prolonged paralysis) and is measured in suspected anticholinesterase poisoning.</li></ul>
`},
{t:"Nicotinic vs muscarinic receptors", lo:[4], y:"H", h:`
<p class="why">Both receptors bind ACh but sit in different places and work differently, so drugs can hit one and spare the other.</p>
<table class="tbl"><tr><th></th><th>Nicotinic (N)</th><th>Muscarinic (M)</th></tr>
<tr><td>Location</td><td><span class="k">Autonomic ganglia (SNS and PSNS, including adrenal medulla), neuromuscular junction, brain</span></td><td><span class="k">All postganglionic parasympathetic targets, sweat glands, brain</span></td></tr>
<tr><td>Type</td><td><b>Ligand-gated Na+ channel</b> (5 subunits): opens instantly for milliseconds</td><td><b>G protein-coupled</b>: delayed, longer-lasting response via second messengers</td></tr>
<tr><td>Subtypes</td><td>Ganglionic (NN) differs from muscle (NM), so NMJ blockers spare ganglia</td><td>M1 CNS; <b>M2 heart</b>, smooth muscle; M3 glands, smooth muscle</td></tr>
<tr><td>Special</td><td>Prolonged activation → depolarization block</td><td></td></tr></table>
`},
{t:"Cholinomimetics and AChE inhibitors", lo:[5], y:"H", h:`
<p class="why">Cholinergic excess (SLUDGE plus paralysis) is the picture of nerve agent and insecticide poisoning.</p>
<p><b>Direct-acting:</b></p>
<ul><li><b>Bethanechol</b>: synthetic muscarinic agonist, broken down slowly; bladder stimulant (non-obstructive urinary retention). Expect SLUDGE-type side effects (cramps, diarrhea, sweating, urgency, bronchoconstriction).</li>
<li><b>Muscarine</b> (Amanita mushroom) causes SLUDGE.</li>
<li><b>Nicotine</b>: stimulates ganglionic and CNS nicotinic receptors (↑ sympathetic outflow, HR, BP; alertness; addiction); toxic doses <b>stimulate then block</b>: early nausea, salivation, tachycardia, hypertension; later bradycardia, hypotension, paralysis, coma.</li></ul>
<p><b>Indirect-acting: acetylcholinesterase inhibitors</b> let ACh build up at every cholinergic synapse. Reversible (edrophonium, neostigmine, pyridostigmine) or <b>irreversible</b> (organophosphates: insecticides, nerve agents such as sarin).</p>
<table class="tbl"><tr><th>Receptor</th><th>Effects of AChE inhibition</th></tr>
<tr><td>Muscarinic</td><td><span class="k">SLUDGE, bradycardia, miosis, bronchospasm, bronchorrhea</span></td></tr>
<tr><td>Nicotinic</td><td>NMJ: <b>fasciculations then weakness and paralysis</b>; ganglia: hypertension, variable HR</td></tr>
<tr><td>CNS (if it crosses the BBB)</td><td>Restlessness, confusion, seizures, psychosis, coma</td></tr></table>
<p><b>Uses:</b> <span class="k">myasthenia gravis</span> (antibodies to NMJ receptors; more ACh improves strength, but too much also causes weakness, so look for muscarinic clues); dementia (does not change its course; trial only); glaucoma (miosis opens aqueous outflow); <b>reversal of non-depolarizing neuromuscular blockers</b> (given with atropine or glycopyrrolate to block the muscarinic effects).</p>
`},
{t:"Muscarinic blockers and the anticholinergic toxidrome", lo:[5], y:"H", h:`
<p class="why">Many common drugs are anticholinergic, and the toxidrome is a frequent emergency and exam picture.</p>
<ul><li><b>Atropine</b> (belladonna alkaloid): competitive muscarinic antagonist; clinically to <span class="k">increase heart rate</span> (1-2 mg for bradycardia) and as the <b>antidote to AChE inhibitor poisoning</b>; toxic in large doses.</li>
<li><b>Ipratropium</b>: quaternary ammonium, does not cross the BBB; inhaled bronchodilator for asthma and COPD, often with a β2 agonist.</li>
<li><b>Tolterodine</b> (overactive bladder): small benefit (0.6-1 fewer voids a day) with typical side effects (dry mouth, constipation, blurred vision).</li>
<li>Glycopyrrolate is atropine-like without crossing the BBB.</li></ul>
<div class="mn"><b>Anticholinergic toxidrome:</b> hot as a hare (no sweating, fever), dry as a bone, red as a beet (flushed), blind as a bat (dilated pupils, no accommodation), mad as a hatter (delirium); also ileus and urinary retention, tachycardia.</div>
<div class="cmp"><div><h5>Anticholinergic</h5><ul><li><span class="k">Hot, DRY skin (no sweating)</span>, dilated pupils, tachycardia</li></ul></div><div><h5>Sympathomimetic (e.g. cocaine)</h5><ul><li>Similar tachycardia, hypertension and dilated pupils, but <b>sweaty</b></li></ul></div></div>
<p>Over-the-counter diphenhydramine (Benadryl) and dimenhydrinate (Gravol) are anticholinergic: they <span class="k">raise the risk of delirium in older adults</span>. A <b>prescribing cascade</b> is a new drug given for another drug's side effect (AChE inhibitor → incontinence → anticholinergic; ACEi → cough remedy; CCB → diuretic for edema); an Ontario study found it in more than 5% of people over 66.</p>
`},
{t:"Neuromuscular blockers", lo:[5], y:"M", h:`
<p class="why">Muscle relaxants act only at the NMJ nicotinic receptor, and the two types are reversed and complicated differently.</p>
<div class="cmp"><div><h5>Depolarizing: succinylcholine</h5><ul><li>Two ACh molecules joined; binds and holds the receptor open: <b>fasciculations, then paralysis</b></li><li>Not broken down by tissue AChE; <b>metabolized by plasma cholinesterase</b></li><li>Onset within 60 s, gone within about 5 min</li><li>K+ release can cause <b>sudden hyperkalemia</b>: avoid with existing hyperkalemia or spinal cord injury</li></ul></div><div><h5>Non-depolarizing ("-ium")</h5><ul><li>Rocuronium, vecuronium, cisatracurium; curare is the prototype</li><li><b>Competitive antagonists</b> at the NMJ nicotinic receptor</li><li>Slower onset, longer action (20-60+ min)</li><li><span class="k">Reversed by an AChE inhibitor plus an atropine-type drug</span></li></ul></div></div>
<p>Ganglionic blockers were once antihypertensives but are no longer used.</p>
`},
{t:"Adrenergic receptors, desensitization and downregulation", lo:[6], y:"H", h:`
<p class="why">Receptor effects predict every adrenergic drug, and receptor downregulation explains tachyphylaxis and β-blocker rebound.</p>
<table class="tbl"><tr><th>Receptor</th><th>Tissue</th><th>Action</th></tr>
<tr><td>α1</td><td>Vascular, genitourinary smooth muscle</td><td><span class="k">Vasoconstriction</span>, contraction</td></tr>
<tr><td>α2</td><td>Presynaptic nerve; platelets</td><td><span class="k">Inhibits NE release</span>; platelet aggregation</td></tr>
<tr><td>β1</td><td>Heart</td><td><span class="k">↑ contractility, ↑ rate, ↑ AV conduction</span></td></tr>
<tr><td>β2</td><td>Smooth muscle (airway, uterus, vessels); muscle; liver</td><td>Relaxation (bronchodilation, vasodilation); K+ uptake; glycogenolysis</td></tr>
<tr><td>β3</td><td>Fat</td><td>Lipolysis</td></tr>
<tr><td>D1</td><td>Renal vessels</td><td>Vasodilation</td></tr></table>
<ul><li><b>Desensitization</b>: loss of response with continuous agonist exposure (clinically <b>tachyphylaxis</b>; refractory vasodilation in septic shock; nitrates).</li>
<li>Mechanisms: <b>phosphorylation</b> of the receptor (fast, reversible; via protein kinase A or β-adrenergic receptor kinase), <b>sequestration</b> (internalized within minutes), <b>downregulation</b> (actual loss of receptors over hours to days).</li>
<li>In <b>heart failure</b>, high catecholamines lower cardiac β-receptor density (β1/β2 ratio 80/20 → 60/40).</li>
<li>β-blockade does the reverse: <span class="k">upregulation (within 30 min), so stopping a β-blocker abruptly risks rebound tachycardia or ischemia</span>.</li></ul>
`},
{t:"Adrenergic agonists", lo:[7], y:"H", h:`
<p class="why">Pressors and inotropes are chosen by receptor profile; you will meet each in resuscitation, shock and anaphylaxis.</p>
<p><b>Catecholamines</b> (not effective orally; IV, SC or IM):</p>
<table class="tbl"><tr><th>Drug</th><th>Receptors</th><th>Use</th></tr>
<tr><td><b>Epinephrine</b></td><td>α and β</td><td><span class="k">Cardiac arrest (1 mg IV every 5 min, for α vasoconstriction to keep aortic, coronary and brain perfusion pressure)</span>; <span class="k">anaphylaxis</span> (α: BP; β2: bronchodilation; β1: output; ↓ mediator release), given SC/IM (EpiPen 0.3 mg adult, 0.15 mg junior); with lidocaine to reduce bleeding (not where collateral flow is poor)</td></tr>
<tr><td><b>Norepinephrine</b></td><td>α ≫ β1, little β2</td><td><b>Vasodilated septic shock</b>; give centrally: extravasation causes <span class="k">tissue necrosis</span> (true of all potent α vasoconstrictors)</td></tr>
<tr><td><b>Dopamine</b></td><td>D (renal, splanchnic dilation), β, α at high doses</td><td>Raise BP and output in shock; no CNS effect (no BBB crossing)</td></tr>
<tr><td><b>Dobutamine</b> (synthetic)</td><td>β1 and β2</td><td>Raise output in <b>cardiogenic shock</b></td></tr></table>
<p><b>Sympathomimetics</b> (no catechol structure; work orally):</p>
<ul><li><b>Phenylephrine</b>: α1 agonist; nasal decongestant (prolonged spray → downregulation and rebound congestion); IV vasopressor.</li>
<li><b>Ephedrine</b> (and pseudoephedrine): mixed α/β, <b>indirect</b> (releases stored NE, so tachyphylaxis); cold remedies; can raise BP, anxiety, palpitations.</li>
<li><b>Clonidine</b>: <span class="k">central α2 agonist → less sympathetic outflow</span>; hypertension (not first or second line); sedation, dry mouth.</li>
<li><b>Salbutamol (albuterol)</b>: β2 agonist bronchodilator, usually inhaled; tremor, tachycardia and palpitations (some β1 effect and reflex).</li></ul>
`},
{t:"Adrenergic blockers and unopposed alpha", lo:[7], y:"M", h:`
<p class="why">Giving a β-blocker into a sea of catecholamines can raise blood pressure: the classic trap in cocaine toxicity and pheochromocytoma.</p>
<ul><li><b>α1 blockade</b> causes vasodilation and lower BP (offset by reflex tachycardia). Blocking α2 alone would raise BP, but mixed α1/α2 blockade lowers it.</li>
<li><b>Phenoxybenzamine</b>: irreversible α1/α2 blocker (effect lasts the life of the receptor, about 24 h); <b>pheochromocytoma</b>. <b>Phentolamine</b>: competitive α blocker, same use.</li>
<li><b>Prazosin</b>: selective α1 blocker antihypertensive; <b>orthostatic hypotension</b> (start tiny doses); no outcome benefit in heart failure.</li>
<li><b>Pheochromocytoma</b>: rare catecholamine-secreting tumour (episodic hypertension, sweating, headache); urine metanephrines and VMA, then CT or MRI.</li></ul>
<div class="warn"><b>Unopposed α effect:</b> with high α and β stimulation (pheochromocytoma, <b>cocaine</b>, which blocks NE reuptake), a β-blocker removes β2 vasodilation and leaves α constriction, so <span class="k">BP rises paradoxically; β-blockers are relatively contraindicated in acute cocaine toxicity</span>.</div>
<p class="small">The notes say phenoxybenzamine "activates alpha receptors irreversibly"; it is an irreversible blocker, as the rest of the same paragraph makes clear.</p>
`}],
rr:["PSNS craniosacral (CN III, VII, IX, X, S2-S4), long pre/short post; SNS thoracolumbar, short pre/long post; adrenal medulla releases epinephrine.","SLUDGE + bradycardia, miosis, bronchospasm, bronchorrhea = cholinergic excess.","Cholinergic neurons: all motor, all preganglionic (incl. adrenal), all postganglionic PSNS, sympathetic sweat glands, central.","ACh: synthesis → vesicles → Ca2+-triggered release → receptor → AChE breakdown (choline recycled); botulinum blocks release.","Nicotinic = Na+ ion channel (ganglia, NMJ, brain); muscarinic = GPCR (PSNS targets, sweat glands, brain; M2 heart).","AChE inhibitors: muscarinic (SLUDGE) + nicotinic (fasciculations → paralysis) + CNS; sarin, organophosphates; uses: myasthenia, NMB reversal, glaucoma.","Atropine raises HR and treats AChE inhibitor poisoning; anticholinergic toxidrome: hot, dry, red, blind, mad, no sweating (vs sweaty sympathomimetic).","Succinylcholine: depolarizing, plasma cholinesterase, hyperkalemia; non-depolarizing (-ium): competitive, reversed by AChE inhibitor + atropine.","α1 vasoconstriction, α2 ↓NE release, β1 heart, β2 bronchi and vessels; desensitization → downregulation; β-blocker withdrawal rebound.","Epinephrine: arrest and anaphylaxis; norepinephrine: septic shock, necrosis if extravasated; dobutamine: cardiogenic shock; clonidine central α2; β-blockers in cocaine → unopposed α."],
cards:[["Cranial nerves carrying parasympathetic outflow?","III, VII, IX and X (plus sacral S2-S4)."],["What does SLUDGE stand for?","Salivation, lacrimation, urination, defecation, GI upset, emesis."],["Transmitter released by preganglionic neurons to the adrenal medulla?","Acetylcholine."],["Which sympathetic targets use acetylcholine?","Sweat glands (muscarinic receptors)."],["Five steps of cholinergic transmission?","Synthesis, storage in vesicles, Ca2+-dependent release, receptor activation, breakdown by acetylcholinesterase."],["How does botulinum toxin act, and what happens to the pupils?","Blocks Ca2+-dependent ACh release; pupils dilate (not constrict)."],["Where are nicotinic receptors found?","Autonomic ganglia (including adrenal medulla), the neuromuscular junction and the brain."],["Where are muscarinic receptors found?","Postganglionic parasympathetic targets, sweat glands and the brain."],["Receptor type: nicotinic vs muscarinic?","Nicotinic: ligand-gated Na+ ion channel. Muscarinic: G protein-coupled."],["Use and expected side effects of bethanechol?","Bladder stimulant for urinary retention; SLUDGE-type effects (cramps, diarrhea, sweating)."],["Nicotinic effects of AChE inhibitor poisoning?","Muscle fasciculations, then weakness and paralysis (and ganglionic hypertension)."],["Why do AChE inhibitors help myasthenia gravis?","They raise ACh at the NMJ to overcome receptor antibodies."],["Why is atropine given with neostigmine when reversing paralysis?","To block the muscarinic effects (bradycardia, secretions) of the AChE inhibitor."],["Two clinical uses of atropine?","Bradycardia and AChE inhibitor poisoning."],["The anticholinergic toxidrome?","Hot as a hare, dry as a bone, red as a beet, blind as a bat, mad as a hatter."],["How do you tell sympathomimetic from anticholinergic toxicity?","Sympathomimetic patients sweat; anticholinergic patients have dry skin."],["Which common OTC drugs are anticholinergic and risky in the elderly?","Diphenhydramine (Benadryl) and dimenhydrinate (Gravol): delirium."],["What is a prescribing cascade?","A new drug prescribed to treat an adverse effect of another drug, mistaken for a new condition."],["How does succinylcholine cause paralysis, and what breaks it down?","Persistent depolarization of the NMJ; plasma (pseudo)cholinesterase."],["How are non-depolarizing neuromuscular blockers reversed?","With an AChE inhibitor (plus atropine or glycopyrrolate)."],["What is desensitization?","Loss of response with continuous exposure to an agonist (tachyphylaxis)."],["What happens to β-receptors in heart failure?","Density falls and the β1/β2 ratio shifts from 80/20 to 60/40."],["Why use epinephrine in cardiac arrest?","Its α vasoconstriction maintains aortic, coronary and brain perfusion pressure."],["Drug of choice for anaphylaxis and why?","Epinephrine: α maintains BP, β2 bronchodilates, β1 boosts output."],["Why are potent vasopressors given through a central line?","Extravasation of an α agonist causes intense vasoconstriction and tissue necrosis."],["Receptor profile and use of dobutamine?","Mostly β1 and β2 agonist; raises cardiac output in cardiogenic shock."],["Receptor profile and main use of norepinephrine?","α ≫ β1, little β2: vasoconstriction for vasodilated (septic) shock, given centrally."],["Mechanism and side effects of clonidine?","Central α2 agonist reducing sympathetic outflow; sedation and dry mouth."],["Use of phenoxybenzamine?","Pheochromocytoma (irreversible α blocker)."],["Why avoid β-blockers in acute cocaine toxicity?","Unopposed α vasoconstriction raises BP."]]}
]}

]});
