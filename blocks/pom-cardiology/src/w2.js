// Week 2 · Rhythm: arrhythmias, syncope and antiarrhythmics (PoM 1 Cardiology)
BK.weeks.push({n:2, title:"Rhythm: arrhythmias, syncope and antiarrhythmics", blurb:"Why the heart beats too slowly or too fast (failed automaticity, block, re-entry and triggered beats), how to tell the rhythms apart on the ECG, how to sort a faint into benign or dangerous, and which drug, shock or pacemaker fixes each problem.", groups:[
{name:"1 · How rhythms go wrong", lectures:[
{id:"c2-mech", title:"Mechanisms of Arrhythmia", who:"Dr. Gula", y:2, mins:20,
big:"Every arrhythmia comes from a fault in starting the impulse (automaticity that fails, or tissue that fires on its own or is triggered) or in carrying it (block, or a circular path that keeps re-exciting the heart: re-entry).",
los:["Normal automaticity","Abnormal automaticity","Reentry as mechanism of tachycardia","Triggered activity as a mechanism of tachycardia"],
secs:[
{t:"The electrical system: starting and carrying the impulse", lo:[1], y:"M", h:`
<p class="why">This is the frame for the whole week: each rhythm problem is a failure of one of two jobs, and each job can fail "too slow" or "too fast".</p>
<p class="small">This is a conceptual lecture; its "Goals" slide is used as the objectives.</p>
<table class="tbl"><tr><th>Job</th><th>Fails by not working</th><th>Fails by overworking</th></tr>
<tr><td><b>Impulse initiation</b> (automaticity)</td><td>No impulse → <b>bradycardia</b></td><td>Rapid repetitive firing → <b>tachycardia</b></td></tr>
<tr><td><b>Impulse conduction</b></td><td>Conduction block → <b>bradycardia</b></td><td>Circular conduction (re-entry) → <b>tachycardia</b></td></tr></table>
<ol class="steps"><li>The impulse starts at the <b>SA node</b> (automaticity).</li>
<li>It spreads from the right to the left atrium.</li>
<li>It is <span class="k">slowed at the AV node</span>, the structure in the atrial septum that delays the impulse before the ventricles.</li>
<li>The His-Purkinje system activates the right and left ventricles <b>simultaneously</b>.</li></ol>
`},
{t:"Normal automaticity and the pacemaker hierarchy", lo:[1], y:"H", h:`
<p class="why">When the top pacemaker fails, the next one down takes over at its own slower rate; the rate of an escape rhythm tells you where it comes from.</p>
<p><b>Automaticity</b> is the ability of specialised cardiac tissue to start an impulse by <b>spontaneous depolarization</b>. The SA node decides when and how fast the heart beats, and its rate speeds up and slows down under <b>neural (autonomic) control</b>.</p>
<table class="tbl"><tr><th>Pacemaker (top to bottom)</th><th>Intrinsic rate</th></tr>
<tr><td>Sinus node</td><td><span class="k">40-90 bpm</span></td></tr>
<tr><td>Atrium</td><td>Abnormal (only in disease)</td></tr>
<tr><td>AV node</td><td><span class="k">35-50 bpm</span></td></tr>
<tr><td>His-Purkinje</td><td><span class="k">20-40 bpm</span></td></tr>
<tr><td>Ventricular muscle</td><td>Abnormal (only in disease)</td></tr></table>
<p class="small">The Bradycardia lecture gives ventricular tissue a rate of &lt;30 bpm rather than "abnormal"; the order is the same.</p>
`},
{t:"Abnormal automaticity", lo:[2], y:"M", h:`
<p class="why">Automaticity can fail (pauses, slow rates) or appear where it should not (an atrial or ventricular focus that fires on its own).</p>
<div class="cmp"><div><h5>Suppressed (too slow)</h5><ul><li><b>Sinus node disease</b>: ageing, <span class="k">sick sinus syndrome</span></li><li>Metabolic conditions that reduce sinus node automaticity</li><li>Result: pauses or junctional escape rhythms</li></ul></div><div><h5>New automatic tissue (too fast)</h5><ul><li><b>Atrial tachycardia</b>: an atrial focus fires rapidly and repetitively, <b>100-250 bpm</b></li><li>In <span class="k">ischemia or infarction</span>, partly depolarized ventricular muscle (or His-Purkinje tissue) becomes automatic → <b>ventricular tachycardia</b></li></ul></div></div>
<div class="case"><b>A 78-year-old woman monitored for syncope:</b> the strip shows a fast irregular rhythm with no P waves (atrial fibrillation) that suddenly stops, then a <b>6-second pause</b> with no sinus beat and no junctional escape. Suppressed automaticity → the pause → she faints.</div>
`},
{t:"Reentry: refractoriness and the circuit", lo:[3], y:"H", h:`
<p class="why">Re-entry is the most common cause of tachycardia, and the same four requirements explain AVNRT, AVRT, flutter, AF and scar VT.</p>
<p><b>Reentry</b> is re-stimulation of cardiac muscle by an impulse that travels an abnormal (usually circular) path and perpetuates itself. It is a <span class="k">common cause of tachycardia and does not cause bradycardia</span>.</p>
<p><b>Refractoriness</b> normally prevents it: the action potential has a long recovery phase, so although <span class="k">all ventricular muscle is activated in about 80 ms, it cannot be re-stimulated for about 400 ms</span>. Refractoriness is "antitachycardic".</p>
<div class="box"><b>Requirements for reentry</b><ol class="steps"><li>A potential <b>circuit</b>, usually two halves (limbs).</li>
<li><span class="k">Different refractoriness in each limb.</span></li>
<li><span class="k">Slow conduction</span> in one region, so tissue that was already activated has time to recover and be re-excited.</li>
<li>A temporary block in one direction: <b>uni-directional block</b>.</li></ol></div>
<p><b>How it starts:</b> a sinus beat runs down both limbs (bi-directional conduction). A <span class="k">premature beat</span> arrives early: the limb with the longer refractory period (β) is still refractory and blocks, while the impulse creeps down the slow limb (α). If the slowing is enough, β has recovered by the time the impulse reaches its far end, so the impulse travels <b>back up β</b> (retrograde) and round again: re-entry. Too little slowing and β is still refractory, so nothing happens.</p>
`},
{t:"Reentry circuits in the clinic", lo:[3], y:"H", h:`
<p class="why">Being able to name the two limbs of each circuit is how these rhythms are asked about.</p>
<table class="tbl"><tr><th>Tachycardia</th><th>The circuit</th></tr>
<tr><td><b>AV reentry (AVRT)</b></td><td>Atria, normal AV node and His-Purkinje, ventricles and an <span class="k">accessory AV pathway</span> (as in WPW)</td></tr>
<tr><td><b>AV nodal reentry (AVNRT)</b></td><td>Both limbs inside the AV node region (a fast and a slow pathway)</td></tr>
<tr><td><b>VT in healed MI</b></td><td>Slow conduction through the <span class="k">peri-infarct zone (scar)</span> and normal conduction around it</td></tr></table>
<div class="cmp"><div><h5>Orthodromic AVRT</h5><ul><li>Down the AV node and His-Purkinje, up the accessory pathway</li><li>Ventricles activated normally → <span class="k">narrow QRS</span></li></ul></div><div><h5>Antidromic AVRT</h5><ul><li>Down the accessory pathway, up the AV node</li><li>Ventricles activated from the pathway → <span class="k">wide QRS</span></li></ul></div></div>
`},
{t:"Triggered activity, long QT and torsades", lo:[4], y:"H", h:`
<p class="why">Triggered activity links the long QT interval to torsade de pointes, a lethal rhythm caused by many common drugs.</p>
<div class="cmp"><div><h5>Automaticity</h5><ul><li>Spontaneous impulse with <b>no external stimulus</b></li></ul></div><div><h5>Triggered activity</h5><ul><li>An abnormal action potential, from abnormal ionic currents, triggers re-depolarizations (<b>afterdepolarizations</b>) and repetitive firing</li></ul></div></div>
<p>Action potential currents: Na+ in (upstroke), Ca2+ in and K+ out (plateau), K+ out (repolarization) back to about −90 mV.</p>
<ol class="steps"><li><b>Long QT syndrome:</b> less K+ out, so repolarization is slow and the action potential (and the <span class="k">QT interval</span>) is prolonged.</li>
<li>During the long plateau, <span class="k">Na+ and/or Ca2+ channels recover and allow a new inward current</span>.</li>
<li>That current makes an <b>early afterdepolarization (EAD)</b>.</li>
<li>EADs fire repetitively → <span class="k">torsade de pointes</span> (polymorphic VT).</li></ol>
`}],
rr:["Electrical system has two jobs, initiation and conduction; each can fail too slow (bradycardia) or too fast (tachycardia).","Normal sequence: SA node → right then left atrium → slowing at the AV node → both ventricles together via His-Purkinje.","Pacemaker hierarchy: sinus 40-90, AV node 35-50, His-Purkinje 20-40 bpm; atrial and ventricular automaticity are abnormal.","Suppressed automaticity: sinus node disease (ageing, sick sinus syndrome), metabolic causes; pauses and junctional escape.","Abnormal automaticity: atrial tachycardia (100-250 bpm); ischemic or infarcted ventricle → VT.","Reentry causes tachycardia, never bradycardia; ventricle activated in 80 ms but refractory for ~400 ms.","Reentry needs a two-limb circuit, different refractoriness, slow conduction and uni-directional block; a premature beat starts it.","AVRT uses an accessory pathway (orthodromic narrow, antidromic wide); AVNRT stays in the AV node; scar VT uses the peri-infarct zone.","Triggered activity: long QT (less K+ out) → Na+/Ca2+ channels recover → EAD → torsade de pointes."],
cards:[["What are the two functions of the cardiac electrical system?","Impulse initiation and impulse conduction."],["Name two ways the electrical system can cause bradycardia.","Failure to initiate an impulse, or failure to conduct it (conduction block)."],["Name two ways it can cause tachycardia.","Abnormal rapid repetitive initiation, or circular conduction (re-entry)."],["Where does the impulse for each heartbeat normally start?","The sinus (SA) node."],["What structure in the atrial septum slows conduction before the His-Purkinje system?","The AV node."],["What is automaticity?","The ability of specialised cardiac tissue to start an impulse by spontaneous depolarization."],["Intrinsic rate of the sinus node?","40-90 bpm."],["Intrinsic rate of the AV node?","35-50 bpm."],["Intrinsic rate of the His-Purkinje system?","20-40 bpm."],["What condition is a lack of normal automaticity causing pauses or junctional escape rhythms?","Sinus node disease (sick sinus syndrome)."],["Rate range of atrial tachycardia?","100-250 bpm."],["Partly depolarized ventricular tissue after infarction can become automatic and cause what?","Ventricular tachycardia."],["What is re-entry?","Re-stimulation of cardiac muscle by an impulse travelling an abnormal (usually circular) path that perpetuates itself."],["Can re-entry cause bradycardia?","No. It causes tachycardia only."],["How long does ventricular activation take versus recovery?","About 80 ms to activate; about 400 ms before it can be re-stimulated."],["Four requirements for re-entry?","A two-limb circuit, different refractoriness in each limb, slow conduction in one region, and uni-directional block."],["What type of beat starts a re-entrant circuit?","A premature (early) beat that blocks in one limb and conducts down the other."],["What must differ between the two limbs for re-entry to continue?","Their refractoriness (and conduction speed)."],["Name three tachycardias caused by re-entry.","AV reentry (accessory pathway), AV nodal reentry, and scar-related VT."],["In VT after a remote MI, what are the two limbs?","Slow conduction through the scar (peri-infarct zone) and conduction around it through healthy muscle."],["Orthodromic vs antidromic AVRT: which gives a wide QRS?","Antidromic (down the accessory pathway, up the AV node)."],["What is triggered activity?","Repetitive firing triggered by afterdepolarizations from abnormal ionic currents in an abnormal action potential."],["Which current is reduced in long QT syndrome?","The outward K+ current, which slows repolarization."],["How does a long action potential lead to an EAD?","Na+ and/or Ca2+ channels recover during the long plateau and allow a new inward current."],["What arrhythmia do early afterdepolarizations cause?","Torsade de pointes (polymorphic VT)."]]},
]},
{name:"2 · Slow, fast and fainting", lectures:[
{id:"c2-brady", title:"Bradycardia: Diagnosis & Management", who:"Dr. Leong-Sit", y:3, mins:35,
big:"A slow heart has a flat battery (sinus node dysfunction: too few P waves) or broken wiring (AV block: P waves that do not reach the ventricles); treat it if it is dangerous (Mobitz II, complete block) or if it causes symptoms.",
los:["Understand the mechanisms of bradyarrhythmias","Understand concepts of automaticity and escape rhythms","Recognize the ECG manifestations of bradyarrhythmias","Recognize sinus node dysfunction","Recognize different types or degrees of AV block","Recognize bundle branch block","Know the basic principles of bradycardia management"],
secs:[
{t:"Rates and the two causes of bradycardia", lo:[1,3], y:"M", h:`
<p class="why">Before naming a slow rhythm you need its rate and the first sorting question: are there enough P waves?</p>
<table class="tbl"><tr><th>Rhythm</th><th>Rate</th><th>Cycle length</th></tr>
<tr><td>Normal</td><td>60-100 bpm</td><td></td></tr>
<tr><td>Tachycardia</td><td><span class="k">&gt;100 bpm</span></td><td>&lt;600 ms, &lt;3 large boxes</td></tr>
<tr><td>Bradycardia</td><td><span class="k">&lt;60 bpm</span></td><td>&gt;1000 ms, &gt;5 large boxes</td></tr></table>
<ul><li><b>Box method:</b> rate = 300 / number of large squares between QRS complexes (1 → 300, 2 → 150, 3 → 100, 4 → 75, 5 → 60).</li>
<li><b>10-second method:</b> count QRS complexes on a 10-second strip × 6.</li></ul>
<div class="cmp"><div><h5>1. Sinus node: "the battery"</h5><ul><li>Sinus bradycardia or arrest (sick sinus syndrome)</li><li><b>Not enough P waves</b> (and QRSs)</li></ul></div><div><h5>2. AV block: "the wiring"</h5><ul><li>Sinus node may be fine, but the impulse does not get through</li><li><span class="k">More P waves than QRS complexes</span></li><li>Block in AV node, His bundle or bundle branches</li></ul></div></div>
<p class="small">The SVT vs VT lecture defines bradycardia as less than 50 bpm; this lecture uses less than 60.</p>
`},
{t:"Escape rhythms", lo:[2,3], y:"H", h:`
<p class="why">Subsidiary pacemakers take over when the sinus node slows or the impulse is blocked; the QRS width and rate tell you the level.</p>
<table class="tbl"><tr><th>Level</th><th>ECG</th><th>Rate</th></tr>
<tr><td>Sinus node</td><td>P waves before each QRS</td><td>Normal</td></tr>
<tr><td><b>Junctional escape</b> (AV node)</td><td><span class="k">Narrow regular QRS</span>, no preceding P</td><td><span class="k">35-50 bpm</span></td></tr>
<tr><td><b>Ventricular escape</b></td><td><span class="k">Wide regular QRS</span></td><td><span class="k">20-40 bpm</span></td></tr>
<tr><td>Nothing</td><td>Asystole</td><td>0</td></tr></table>
<p class="small">The subsidiary pacemaker slide lists AV node 35-50, His/Purkinje 20-40 and ventricular tissue &lt;30 bpm; the escape slide gives ventricular escape as 20-40 bpm.</p>
`},
{t:"Sinus node dysfunction and sick sinus syndrome", lo:[4], y:"H", h:`
<p class="why">Sinus node dysfunction is common with ageing; whether it needs a pacemaker depends only on symptoms.</p>
<table class="tbl"><tr><th>Manifestation</th><th>What happens</th><th>Symptoms</th></tr>
<tr><td>Sinus bradycardia, <b>chronotropic incompetence</b></td><td>Inappropriate response to sympathetic drive: the rate fails to rise with exercise</td><td>Fatigue, exertional limitation</td></tr>
<tr><td>Sinus pauses, sinus arrest</td><td>Intermittent pauses (arrest &gt;3 s), often with a junctional escape</td><td>Presyncope, syncope</td></tr>
<tr><td>Conversion pauses</td><td>Sinus pause when a tachycardia stops: the sinus node takes a while to "wake up" (8 s in the slide example)</td><td>Presyncope, syncope</td></tr></table>
<div class="box"><b>Tachy-brady syndrome:</b> the "tachy" is often AF with rapid rates; the "brady" is sinus conversion pauses or sinus bradycardia. In the slide example, metoprolol for the fast AF was followed by conversion to a slow sinus rhythm: treating one half can worsen the other.</div>
<div class="warn"><span class="k">Sick sinus syndrome = sinus node dysfunction PLUS symptoms.</span> Asymptomatic sinus node dysfunction is strictly not SSS and is usually not an indication for treatment.</div>
`},
{t:"AV block: first and second degree", lo:[3,5], y:"H", h:`
<p class="why">Telling Mobitz I from Mobitz II from one strip decides between reassurance and a pacemaker.</p>
<p><b>Site matters:</b> block can be in the AV node or infranodal (His bundle, bundle branches); <span class="k">lower levels of block have a worse prognosis</span>.</p>
<table class="tbl"><tr><th>Type</th><th>ECG</th><th>Site and meaning</th></tr>
<tr><td><b>1st degree</b></td><td><span class="k">PR &gt;0.20 s; every P conducted</span></td><td>Usually AV node delay; influenced by autonomic tone</td></tr>
<tr><td><b>2nd degree Mobitz I (Wenckebach)</b></td><td><span class="k">Gradual PR prolongation, then a dropped QRS</span>; the cycle after the block has the <b>shortest PR</b></td><td>Usually AV node or high parasympathetic tone; often benign, no pacemaker unless symptomatic</td></tr>
<tr><td><b>2nd degree Mobitz II</b></td><td><span class="k">Fixed PR</span> before and after a suddenly dropped QRS</td><td>Likely infranodal; high progression to complete block; <span class="k">pacemaker usually indicated</span></td></tr>
<tr><td><b>2:1 AV block</b></td><td>Every second P not conducted; no two consecutive PRs to judge</td><td>AV nodal or infranodal; pacemaker likely indicated</td></tr></table>
<p>Second-degree block means at least one non-conducted P wave (more P waves than QRSs). Its hallmark is <b>group beating</b>: QRSs bunched in groups separated by the dropped beats.</p>
`},
{t:"Complete (3rd degree) AV block", lo:[3,5], y:"H", h:`
<p class="why">Complete block is the bradycardia most likely to kill, and its ECG (P waves marching through) is a favourite strip.</p>
<ol class="steps"><li><b>No P waves are conducted</b>, so there are more P waves than QRSs.</li>
<li><span class="k">AV dissociation</span>: QRSs are regular, the PR interval varies.</li>
<li>A <b>regular escape rhythm</b>: junctional (narrow) or ventricular (wide).</li></ol>
<div class="cmp"><div><h5>Block in the AV node</h5><ul><li>Normal QRS</li><li>Faster narrow escape, <span class="k">&gt;40 bpm</span></li></ul></div><div><h5>Block below the AV node</h5><ul><li>Often wide QRS</li><li>Slower wide escape, <span class="k">&lt;40 bpm</span></li></ul></div></div>
<ul><li><b>AF with complete block:</b> the hallmark is <span class="k">regular QRSs during AF</span> (AF alone is irregularly irregular).</li>
<li><b>Another risk:</b> QT lengthens at slow rates; long QT predisposes to <span class="k">torsade de pointes</span>, usually triggered by a PVC landing on the T wave ("R on T").</li></ul>
`},
{t:"Bundle branch and fascicular block", lo:[6], y:"H", h:`
<p class="why">BBB widens the QRS without slowing the rate; it signals conduction disease and is read from V1 and the axis.</p>
<p>In sinus rhythm with a <b>wide QRS</b>, one ventricle is depolarized late through muscle instead of through its bundle.</p>
<table class="tbl"><tr><th>Block</th><th>ECG clue</th></tr>
<tr><td><b>Left BBB</b> (delayed LV depolarization)</td><td><span class="k">Wide QRS, negative in V1</span> (tall broad R in V6)</td></tr>
<tr><td><b>Right BBB</b> (delayed RV depolarization)</td><td><span class="k">Wide QRS, positive in V1</span></td></tr>
<tr><td>Left anterior fascicular (hemi)block</td><td><span class="k">Left axis deviation</span></td></tr>
<tr><td>Left posterior fascicular (hemi)block</td><td><span class="k">Right axis deviation</span></td></tr></table>
<div class="box"><b>Axis in two leads.</b> Normal axis is −30° to +90°. Positive in I and aVF → 0 to +90 (normal). Positive in I and II → −30 to +90 (normal). <b>Positive in I, negative in aVF</b> (and negative in II) → left axis → left anterior hemiblock. An abnormal axis has many causes.</div>
`},
{t:"Managing bradycardia", lo:[7], y:"H", h:`
<p class="why">The decision is one question asked two ways: is it dangerous, or is it causing symptoms?</p>
<div class="cmp"><div><h5>Treat for mortality (sudden death risk)</h5><ul><li><span class="k">2nd degree AV block Mobitz II</span></li><li><span class="k">3rd degree AV block</span> (even if asymptomatic)</li></ul></div><div><h5>Treat for morbidity (symptoms)</h5><ul><li>Sinus node dysfunction</li><li>2nd degree Mobitz I</li></ul></div></div>
<p><b>No treatment needed:</b> asymptomatic sinus bradycardia, asymptomatic sinus pauses, asymptomatic Wenckebach, <span class="k">1st degree AV block and bundle branch block (always asymptomatic)</span>.</p>
<table class="tbl"><tr><th>Acute treatment</th><th>Chronic treatment</th></tr>
<tr><td><span class="k">IV atropine</span> (anticholinergic); IV isoproterenol (sympathomimetic); temporary transcutaneous pacing; temporary transvenous pacing wire</td><td><span class="k">Permanent pacemaker</span>; a two-lead device shows one pacing spike before the P wave and one before the QRS</td></tr></table>
<div class="box"><b>Summary:</b> malignant brady (Mobitz II, complete AVB) needs a pacemaker; symptomatic brady needs one if no reversible cause is found; asymptomatic non-malignant brady does not.</div>
`}],
rr:["Normal 60-100; tachy >100 (<3 large boxes); brady <60 (>5 boxes); rate = 300 / large boxes.","Two causes: sinus node (battery, too few P waves) and AV block (wiring, more P waves than QRSs).","Junctional escape: narrow regular QRS 35-50; ventricular escape: wide regular QRS 20-40; then asystole.","SND: sinus bradycardia/chronotropic incompetence (fatigue), pauses/arrest >3 s and conversion pauses (syncope); tachy-brady syndrome.","Sick sinus syndrome = SND + symptoms; asymptomatic SND needs no treatment.","1st degree: PR >0.20 s, all conducted. Mobitz I: PR lengthens then drops, benign. Mobitz II: fixed PR, infranodal, pacemaker. 2:1: pacemaker likely.","3rd degree: AV dissociation, regular escape; nodal >40 narrow, infranodal <40 wide; regular QRS in AF = complete block.","LBBB negative V1, RBBB positive V1; LAFB left axis, LPFB right axis; normal axis −30 to +90.","Pacemaker for Mobitz II and complete block (mortality) or symptomatic brady (morbidity); 1st degree and BBB need none.","Acute: atropine, isoproterenol, transcutaneous or transvenous pacing; chronic: permanent pacemaker."],
cards:[["Rate definitions of tachycardia and bradycardia?","Tachycardia >100 bpm; bradycardia <60 bpm."],["How do you estimate rate with the box method?","300 divided by the number of large squares between QRS complexes."],["Five large boxes between beats gives what rate?","60 bpm."],["What are the two main categories of bradycardia?","Sinus node dysfunction and AV block."],["Which bradycardia gives more P waves than QRS complexes?","AV block."],["ECG and rate of a junctional escape rhythm?","Narrow regular QRS at 35-50 bpm."],["ECG and rate of a ventricular escape rhythm?","Wide regular QRS at 20-40 bpm."],["What is chronotropic incompetence?","Failure of the sinus rate to rise appropriately with sympathetic drive; causes fatigue and exertional limitation."],["What is a sinus conversion pause?","A sinus pause when a tachycardia (often AF) stops, because the sinus node is slow to recover."],["Sinus pauses, chronotropic incompetence or sinus arrhythmia: which is NOT sinus node dysfunction?","Sinus arrhythmia (normal variation with breathing)."],["Define sick sinus syndrome.","Sinus node dysfunction plus symptoms."],["Does asymptomatic sinus node dysfunction need a pacemaker?","No."],["Define first-degree AV block.","PR interval >0.20 s (200 ms) with every P wave conducted."],["What is the hallmark of second-degree AV block on a strip?","Group beating (and at least one non-conducted P wave)."],["ECG of Mobitz I (Wenckebach)?","Progressive PR prolongation until a QRS is dropped; the next PR is the shortest."],["Usual site and significance of Mobitz I?","AV node or high vagal tone; often benign, pacemaker only if symptomatic."],["ECG of Mobitz II?","Fixed PR intervals with a suddenly non-conducted P wave."],["Why does Mobitz II usually need a pacemaker?","It is likely infranodal and has high progression to complete heart block."],["Why can 2:1 block not be called type I or II?","There are no two consecutive conducted PR intervals to compare."],["Three features of complete heart block?","More P waves than QRSs, AV dissociation (regular QRS, variable PR), and a regular escape rhythm."],["Escape rate and QRS for complete block in the AV node vs below it?","AV node: narrow, >40 bpm. Infranodal: often wide, <40 bpm."],["What clue shows complete heart block during AF?","Regular QRS complexes."],["Why can complete heart block cause torsade de pointes?","Slow rates lengthen the QT; a PVC on the T wave (R on T) can trigger torsade."],["LBBB vs RBBB in V1?","LBBB: wide QRS negative in V1. RBBB: wide QRS positive in V1."],["Which fascicular block gives left axis deviation?","Left anterior fascicular (hemi)block."],["QRS positive in I and negative in aVF means what axis?","Left axis (0 to −90); abnormal left axis suggests left anterior hemiblock."],["Which bradycardias are treated to prevent death?","Mobitz II and third-degree AV block."],["Which bradycardias never need treatment because they are always asymptomatic?","First-degree AV block and bundle branch block."],["Acute drug treatments for bradycardia?","IV atropine (anticholinergic) and IV isoproterenol (sympathomimetic)."],["Chronic treatment for symptomatic or malignant bradycardia?","A permanent pacemaker."]]},
{id:"c2-syncope", title:"Syncope", who:"Dr. Leong-Sit", y:3, mins:35,
big:"Most faints are benign vasovagal reflexes recognised from the history alone; the job is to spot the red flags (exertion, no warning, heart disease, abnormal ECG, family history of sudden death) that point to a cardiac cause with a much worse prognosis.",
los:["Understand the definition of syncope and related presentations","Understand the causes and differential diagnosis of syncope","Be familiar with the clinical presentation and management of syncope","Develop an approach to investigation of syncope"],
secs:[
{t:"Definitions", lo:[1], y:"M", h:`
<p class="why">"Blackout" means different things to different patients; pinning down what happened is the first step.</p>
<ul><li><b>Syncope:</b> <span class="k">transient loss of consciousness (LOC) with spontaneous recovery</span>, so it needs no intervention. Lay terms: blackout, faint, spell, collapse. It is <b>not</b> coma, cardiac arrest, drowsiness or a generalized seizure.</li>
<li><b>Presyncope:</b> the sensation of impending LOC without losing consciousness ("dizzy, lightheaded"); must be told apart from <b>vertigo</b>.</li>
<li><b>Prodrome:</b> the symptoms that come before syncope.</li></ul>
<p>Syncope is usually due to a <span class="k">reduction in cerebral blood flow (hypotension)</span>; presyncope can be a milder form of the same problem. Many conditions mimic syncope.</p>
`},
{t:"Causes and prognosis", lo:[2], y:"H", h:`
<p class="why">The cause predicts survival: vasovagal patients live as long as people who never faint, cardiac syncope does worst.</p>
<table class="tbl"><tr><th>Group</th><th>Share</th><th>Causes</th></tr>
<tr><td><b>Reflex</b> ("neurally-mediated", "neurocardiogenic")</td><td><span class="k">75%</span></td><td>Vasovagal, situational, orthostatic, carotid sinus hypersensitivity</td></tr>
<tr><td><b>Cardiac</b></td><td>15%</td><td>Structural/obstructive: <b>aortic stenosis, HOCM</b>, cardiac tumours. Arrhythmia: bradycardia, tachycardia</td></tr>
<tr><td>Neurologic</td><td>Rare</td><td>Seizure, CVA or TIA affecting the reticular activating system, intracranial hemorrhage</td></tr>
<tr><td>Other</td><td>Rare</td><td>Metabolic (hypoglycemia, hypoxia), pulmonary embolus, psychogenic (factitious)</td></tr></table>
<p><b>Prognosis</b> (survival curves, Soteriades 2002): <span class="k">cardiac syncope has the worst long-term survival</span>, then neurologic and unknown causes; vasovagal syncope tracks the no-syncope group.</p>
<p class="small">A second pie on the slides splits cardiac and neurally mediated syncope (95% of the total) into vasovagal 75%, arrhythmia 24% and obstructive 1%, with neuro 4% and other 1%. Its numbers do not match the 75%/15% pie exactly; both make the same point that reflex syncope is by far the most common.</p>
`},
{t:"The history decides", lo:[3,4], y:"H", h:`
<p class="why">History separates benign vasomotor syncope from malignant or reversible causes better than any test, so it comes before investigations.</p>
<ul><li><b>Confirm LOC</b>: not a fall, trip, weakness or dizziness.</li>
<li><b>Circumstances</b>: what were they doing?</li>
<li><b>Prodrome or sudden?</b> <span class="k">A prodrome suggests vasovagal; no warning suggests arrhythmia.</span></li>
<li><b>Recovery</b>: post-drome?</li>
<li>Witnesses.</li>
<li>Medical history: <b>structural heart disease</b>.</li>
<li>Family history: <span class="k">sudden unexplained death</span>.</li></ul>
<div class="case"><b>65-year-old woman, 6 faints over 17 years</b>, high cholesterol and osteoarthritis, on simvastatin and ibuprofen. What does she need first: echo, ambulatory monitor, tilt test, more history, or a pacemaker? <span class="k">More history.</span> History is the base of the work-up; investigations come after it.</div>
`},
{t:"Vasovagal syncope: presentation and mechanism", lo:[3], y:"H", h:`
<p class="why">Vasovagal syncope is the commonest cause; recognising its triggers, prodrome and reflex chain lets you reassure most patients without tests.</p>
<ul><li>Most common cause; usually <b>structurally normal hearts</b> in otherwise healthy people; any age (the teenager at school, the senior at church).</li>
<li><b>Common situations:</b> after eating, warm day, prolonged standing; <span class="k">post-exertion, post-cough, post-micturition</span>; triggered by pain, anxiety, stress, illness.</li>
<li><b>Prodrome:</b> fatigue, weakness, nausea, sweating, pallor, visual disturbance, abdominal discomfort. <b>Afterwards:</b> fatigue, malaise.</li></ul>
<ol class="steps"><li><b>Standing</b> → ↓ venous return → ↓ cardiac output.</li>
<li>Baroreceptors respond → ↑ sympathetic output → ↑ HR, ↑ SVR.</li>
<li>Then a paradoxical surge of <b>vagal output</b> from the brainstem.</li>
<li><span class="k">↓ HR and ↓ SVR → ↓ BP</span> → presyncope or syncope.</li></ol>
<p><b>Vagal effect on the ECG:</b> the parasympathetic system acts on both nodes at once, so the <span class="k">sinus P waves slow down and the AV node shows Wenckebach or AV block</span>.</p>
<div class="cmp"><div><h5>Pure vasodepressor</h5><ul><li>BP falls (↓ SVR), heart rate stays up</li></ul></div><div><h5>Cardioinhibitory / mixed</h5><ul><li>Heart rate falls too (sinus slowing, AV block)</li></ul></div></div>
<p><b>Situational syncope</b> is vasovagal syncope with a recognised trigger (micturition, cough, pain). Other "reactive" syncope: carotid hypersensitivity, postural tachycardia syndrome, postural hypotension, autonomic failure.</p>
`},
{t:"Managing vasovagal syncope", lo:[3], y:"H", h:`
<p class="why">Treatment is mostly reassurance and salt and water; the pacemaker trials are a lesson in placebo.</p>
<ul><li><b>Lifestyle first:</b> <span class="k">reassurance (VVS is generally benign), salt and water, trigger avoidance</span>.</li>
<li><b>Counter-pressure manoeuvres</b> during a prodrome: leg crossing, a foot up on a chair, squatting; these isometric contractions raise BP.</li>
<li><b>Drugs (weak evidence):</b> beta-blockers (a single randomized trial), fludrocortisone (anecdotal, conflicting), <b>midodrine</b> (decreases syncope and presyncope in randomized studies).</li>
<li><b>Pacemakers:</b> open trials looked good, but in double-blinded trials the benefit disappeared: <span class="k">surgical placebo is very effective at treating VVS</span>. A pacemaker is generally not warranted.</li></ul>
<div class="box"><b>Vasovagal summary:</b> most common cause; history is highly predictive; generally benign; pacemaker generally not warranted.</div>
`},
{t:"Red flags for cardiac syncope", lo:[2,3], y:"H", h:`
<p class="why">Any one red flag moves a patient from reassurance to cardiac investigation.</p>
<table class="tbl"><tr><th>Red flag</th><th>What it suggests</th></tr>
<tr><td><span class="k">Exertional syncope</span></td><td>Obstruction (<b>HOCM, aortic stenosis</b>) or arrhythmia (brady or tachy)</td></tr>
<tr><td><span class="k">Sudden syncope, no prodrome</span></td><td>Arrhythmia (brady or tachy: a "Stokes-Adams attack"); often causes injury</td></tr>
<tr><td>Structural heart disease</td><td>Known CAD or prior MI, poor LVEF: risk of malignant arrhythmia</td></tr>
<tr><td>Abnormal ECG</td><td>Brady risk: conduction disease (1st degree AV block, bifascicular block, LBBB). Tachy risk: pre-excitation (WPW), long QT, Brugada</td></tr>
<tr><td>Family history of sudden death</td><td>Inherited arrhythmias: <b>long QT syndrome</b> (torsade de pointes), <b>CPVT</b> (polymorphic VT); HOCM causes sudden death in young athletes</td></tr></table>
<p class="small">Exertional syncope is different from post-exertion syncope: fainting after exercise stops can be vasovagal, fainting during exercise is a red flag.</p>
`},
{t:"Investigating and treating cardiac syncope", lo:[4], y:"H", h:`
<p class="why">The aim is symptom-rhythm correlation: catching the rhythm at the moment the patient has symptoms.</p>
<ol class="steps"><li><b>Initial screening:</b> <span class="k">ECG</span>, routine bloodwork, imaging (<span class="k">echocardiography</span>, cardiac MRI or CT), because structural heart disease raises the risk of malignant arrhythmia.</li>
<li><b>Ambulatory monitoring:</b> patients are usually seen after the event, so record the rhythm during the next one. <b>Holter</b> (24-48 h), external loop/event recorder, <b>implantable loop recorder</b> (2-3 year battery, excellent for symptom-rhythm correlation).</li>
<li><b>Provocation:</b> tilt test, <b>stress test</b>, drug infusions, <b>electrophysiology study</b> (invasive: catheters through the veins into the heart to study the conduction system and induce arrhythmias).</li></ol>
<ul><li>A monitor is <span class="k">diagnostic when syncope happens during monitoring</span> and distracting when it does not. A proper symptom diary is essential.</li></ul>
<div class="box"><b>Treat the cause:</b> structural → surgical correction of the obstruction; bradycardia → usually a <b>pacemaker</b>; tachycardia → medications, catheter ablation or an <b>implantable defibrillator</b>.</div>
`}],
rr:["Syncope: transient LOC with spontaneous recovery, usually from reduced cerebral blood flow; presyncope: near-LOC (tell from vertigo).","Reflex syncope 75% (vasovagal, situational, orthostatic, carotid sinus); cardiac 15% (AS, HOCM, tumours, brady, tachy); neuro and other rare.","Cardiac syncope has the worst long-term survival; vasovagal matches people without syncope.","History first: confirm LOC, circumstances, prodrome vs sudden, recovery, witnesses, heart disease, family history of sudden death.","Vasovagal chain: standing → ↓ venous return → sympathetic ↑ → vagal surge → ↓ HR and ↓ SVR → ↓ BP.","Vagal ECG: sinus slowing plus Wenckebach/AV block at the same time; vasodepressor vs cardioinhibitory types.","VVS treatment: reassurance, salt and water, trigger avoidance, counter-pressure; midodrine has the best drug evidence; pacemaker not warranted (placebo effect).","Red flags: exertional, sudden (no prodrome), structural heart disease, abnormal ECG, family history of sudden death.","Work-up: ECG, echo, then symptom-rhythm correlation (Holter 24-48 h, loop recorder, ILR 2-3 y), then provocation (tilt, stress, EP study).","Treat cardiac causes: fix obstruction, pacemaker for brady, drugs/ablation/ICD for tachy."],
cards:[["Define syncope.","Transient loss of consciousness with spontaneous recovery (no intervention needed)."],["Define presyncope.","The sensation of impending loss of consciousness without actually losing it."],["What is a prodrome?","The symptoms that come before syncope."],["Usual mechanism of syncope?","Reduced cerebral blood flow (hypotension)."],["Most common cause of syncope?","Reflex (neurally mediated) syncope, mainly vasovagal (~75%)."],["Four types of reflex syncope?","Vasovagal, situational, orthostatic, carotid sinus hypersensitivity."],["Two structural/obstructive cardiac causes of syncope?","Aortic stenosis and hypertrophic obstructive cardiomyopathy (also cardiac tumours)."],["Which cause of syncope has the worst long-term prognosis?","Cardiac syncope."],["First step for a 65-year-old with 6 faints over 17 years?","More history."],["Common triggers of vasovagal syncope?","Prolonged standing, warmth, after meals, post-exertion, cough, micturition, pain, anxiety."],["Should vasovagal syncope happen during exercise?","No. Syncope during exertion is a red flag for a cardiac cause."],["Typical vasovagal prodrome?","Fatigue, weakness, nausea, sweating, pallor, visual disturbance, abdominal discomfort."],["Sequence of the vasovagal reflex?","Standing → less venous return and CO → sympathetic rise → vagal surge → lower HR and SVR → lower BP → syncope."],["ECG sign that a pause is vagal?","Sinus slowing and AV block (Wenckebach) at the same time."],["Vasodepressor vs cardioinhibitory vasovagal response?","Vasodepressor: BP falls with heart rate maintained. Cardioinhibitory: heart rate falls too."],["First-line management of vasovagal syncope?","Reassurance, salt and water, and trigger avoidance."],["Which drug has the best evidence for vasovagal syncope?","Midodrine."],["What did blinded pacemaker trials in vasovagal syncope show?","No real benefit: surgical placebo is very effective."],["Five red flags in syncope?","Exertional syncope, sudden syncope without prodrome, structural heart disease, abnormal ECG, family history of sudden death."],["Why does sudden syncope suggest arrhythmia?","Arrhythmic syncope gives no warning (Stokes-Adams attack) and often causes injury."],["Two inherited arrhythmias that cause syncope or sudden death?","Long QT syndrome (torsade de pointes) and CPVT (polymorphic VT)."],["ECG findings that raise concern for tachyarrhythmia in syncope?","Pre-excitation (WPW), long QT, Brugada pattern."],["Initial cardiac investigations for syncope with red flags?","ECG, routine bloodwork and imaging (echocardiogram)."],["What is symptom-rhythm correlation?","Recording the heart rhythm at the time of symptoms to confirm or exclude an arrhythmic cause."],["How long does a Holter record?","24-48 hours."],["Battery life of an implantable loop recorder?","2-3 years."],["When is an ambulatory monitor diagnostic?","When syncope occurs during the monitoring period."],["What does an electrophysiology study do?","Catheters in the heart study the conduction system and try to induce arrhythmias."],["Treatment of cardiac syncope by cause?","Obstruction: surgery; bradycardia: pacemaker; tachycardia: drugs, ablation or ICD."]]},

{id:"c2-svtvt", title:"SVT vs VT", who:"Dr. Skanes", y:3, mins:35,
big:"A narrow-QRS tachycardia comes from above the ventricles (SVT): unpleasant but not deadly; a wide-QRS tachycardia is VT until proven otherwise and can cause collapse and sudden death, especially in a damaged heart.",
los:["Recognize ECG of SVT (narrow QRS tachycardia) and VT (wide QRS tachycardia)","Understand broadly different underlying mechanisms","Appreciate the relationship of the arrhythmia (SVT / VT) to underlying heart disease and risk of cardiac arrest","Recognize that the treatment depends on mechanism and risk"],
secs:[
{t:"Narrow vs wide: why the distinction matters", lo:[1,3], y:"H", h:`
<p class="why">QRS width is the first thing to look at in any fast rhythm, because it sorts benign from potentially lethal.</p>
<div class="cmp"><div><h5>SVT: "fast beat from the top chambers"</h5><ul><li>Ventricles activated through the AV node and His-Purkinje → <span class="k">narrow QRS (&lt;110 ms)</span></li><li>Sudden races, 100 to &gt;200 bpm</li><li>Usually good BP; <span class="k">recurrent symptoms but no sudden death</span>; excellent prognosis</li></ul></div><div><h5>VT: "fast beat from the ventricles"</h5><ul><li>Starts in the ventricle → <span class="k">wide QRS</span></li><li>Same heart rates</li><li>BP not always good; <span class="k">can cause hemodynamic collapse and sudden death</span>, especially with a bad heart</li></ul></div></div>
<ul><li>SVT can <b>mimic VT</b> if the QRS is wide from rate-related bundle branch block (<b>aberrancy</b>) or a fixed BBB; it still has an excellent prognosis.</li>
<li>Tachycardia is &gt;100 bpm (less than 3 large squares between beats); sinus tachycardia, SVT (including AF) and VT are the three groups.</li></ul>
<div class="case"><b>32-year-old woman,</b> previously well, sudden heart racing after dropping her son at hockey; light-headed, neck pounding, anxious; only vitamins and herbal remedies; in the ER after 2 hours. A narrow complex regular tachycardia: SVT.</div>
`},
{t:"Types of SVT: AV node independent or dependent", lo:[2], y:"H", h:`
<p class="why">Whether the rhythm needs the AV node decides whether blocking the node will stop it or only slow it.</p>
<table class="tbl"><tr><th>Group</th><th>Rhythms</th><th>When the AV node is blocked</th></tr>
<tr><td><b>Atrial tachycardia</b> ("AV node independent")</td><td>Ectopic atrial tachycardia, atrial flutter, atrial fibrillation</td><td><span class="k">Atrial activity continues</span>; P (or flutter) waves keep coming, only the ventricular rate slows</td></tr>
<tr><td><b>Junctional reentrant tachycardia</b> ("AV node dependent", "PAT")</td><td><b>AV node reentry (AVNRT)</b>, <b>atrioventricular reentry (AVRT)</b></td><td><span class="k">The tachycardia stops</span>, because the node is part of the circuit</td></tr></table>
<ul><li><b>Sinus tachycardia</b> is also on the SVT list.</li>
<li><b>Atrial tachycardia:</b> a focus elsewhere in the atrium gives a P wave whose <b>form differs from the sinus P wave</b>.</li>
<li><b>Atrial flutter:</b> a single organized wave circulating in the atrium; the AV node delays it, so only some flutter waves conduct.</li>
<li><b>AVNRT:</b> a circuit using a <b>fast and a slow pathway</b> in the AV node region.</li>
<li><b>AVRT:</b> a circuit through the atria, AV node, ventricles and an <b>accessory pathway</b> ("pathway mediated"); with a normal ST-T, a retrograde P wave may be seen after the QRS.</li></ul>
`},
{t:"Managing SVT", lo:[4], y:"H", h:`
<p class="why">Adenosine is both the diagnostic test and the treatment for a regular narrow complex tachycardia.</p>
<table class="tbl"><tr><th>Acute</th><th>Chronic</th></tr>
<tr><td><b>Block the AV node (IV):</b> 1. vagal manoeuvre (carotid sinus massage); 2. <span class="k">adenosine</span>; 3. verapamil, diltiazem; 4. amiodarone<br><b>Restore sinus:</b> cardioversion, procainamide, ibutilide</td><td>No therapy if infrequent and minimally symptomatic; empirical beta-blockers or calcium channel blockers; <span class="k">catheter ablation</span></td></tr></table>
<p>In the hockey-mom case, <b>adenosine</b> blocked the AV node, the re-entrant circuit broke after a brief pause, and sinus rhythm returned. AF is managed separately.</p>
<p><b>Electrophysiology study and catheter ablation</b> map the circuit with catheters and destroy the tissue it depends on.</p>
`},
{t:"Wide complex tachycardia: VT or SVT with aberrancy", lo:[1,2], y:"H", h:`
<p class="why">A wide QRS tachycardia has three possible causes; treating it as VT is the safe default.</p>
<div class="box"><b>Wide complex tachycardia: three causes</b><ol class="steps"><li><span class="k">VT</span> (monomorphic)</li><li>SVT over an <b>accessory pathway</b></li><li>SVT with <b>bundle branch block</b> (aberrancy)</li></ol></div>
<p><b>Pre-excitation (WPW):</b> if the impulse travels over the AV node <i>and</i> an accessory AV pathway, the pathway activates part of the ventricle early, giving a slurred start to the QRS, the <span class="k">delta wave</span>, and a fused, wider QRS.</p>
<table class="tbl"><tr><th>Accessory pathway pattern</th><th>QRS</th></tr>
<tr><td>Down the AV node, up the pathway</td><td>Narrow regular SVT</td></tr>
<tr><td>Same, with bundle branch block</td><td>Wide</td></tr>
<tr><td>Down the pathway, up the AV node</td><td>Wide (fully pre-excited)</td></tr>
<tr><td>AF conducting down the node and the pathway</td><td>Wide, irregularly irregular</td></tr></table>
<p class="small">Advanced (optional on the slides): aberrant SVT should have P waves at least as many as QRSs, a QRS that looks like a typical LBBB or RBBB, and respond to adenosine or vagal manoeuvres. VT can mimic a BBB, but only "sort of". The slide gives aberrant QRS width as ≤120 ms, which does not fit with "wide"; take the other three points.</p>
<div class="warn"><span class="k">Most wide QRS tachycardias with no apparent P wave are VT</span> (especially with a history of heart disease) and are best treated as such.</div>
`},
{t:"VT syndromes and prognosis", lo:[3], y:"H", h:`
<p class="why">The type of VT points to the underlying heart disease, and the heart disease sets the prognosis.</p>
<table class="tbl"><tr><th>Syndrome</th><th>Substrate</th></tr>
<tr><td><b>Monomorphic VT</b> (all QRSs alike)</td><td>Organic heart disease (CAD, cardiomyopathy); or <b>idiopathic VT</b>, a primary electrical problem in a usually normal heart</td></tr>
<tr><td><b>Polymorphic VT</b> (QRS changes beat to beat)</td><td>Repolarization (QT) syndromes; ischemia, cardiomyopathy, "genetic" heart disease</td></tr>
<tr><td><b>Ventricular fibrillation</b></td><td>Chaotic ventricular activity</td></tr></table>
<p>Polymorphic VT and VF generally present with <span class="k">syncope or cardiac arrest, NOT palpitations</span>. Acute ischemia is one cause of polymorphic VT (the slides' man with chest pain).</p>
<p><b>Torsade de pointes</b> is polymorphic VT with a prolonged QT, which may be <b>congenital</b> (long QT syndrome) or <b>acquired</b> (certain drugs, electrolyte imbalance).</p>
<ul><li>Prognosis depends mainly on <span class="k">LV function</span> (good LV, good prognosis).</li>
<li>The extent of coronary stenosis is a major factor: sometimes treatable (revascularization, statins, risk reduction) if not fixable.</li>
<li>QT syndromes can cause sudden death despite a good LV; their prognosis is largely genetic (family history matters).</li></ul>
`},
{t:"Treating VT", lo:[4], y:"H", h:`
<p class="why">Unstable or uncertain always means electricity; the drug choice depends on the type of VT.</p>
<table class="tbl"><tr><th>Acute</th><th>Chronic</th></tr>
<tr><td>1. Adenosine is OK to assist diagnosis if uncertain<br>2. <b>Lidocaine IV</b>: monomorphic ischemic VT<br>3. <b>Procainamide IV</b>: any monomorphic VT<br>4. <b>Amiodarone IV</b>: refractory VT (especially polymorphic not related to QT) or VF<br>5. <span class="k">Cardioversion: always appropriate for deteriorating hemodynamics or uncertainty</span></td><td>Oral antiarrhythmics (sotalol, propafenone, amiodarone); <span class="k">implantable defibrillator (ICD)</span>; catheter ablation; special care for long QT and other repolarization syndromes</td></tr></table>
<div class="case"><b>73-year-old man, MI 4 years ago,</b> on bisoprolol, atorvastatin and an ACE inhibitor: sudden severe light-headedness, then heart racing; BP 90/60, HR 160, a little tachypneic. Prior MI plus a wide complex tachycardia: treat as VT.</div>
<p>Aggressive VT therapy (ablation, defibrillator) is used when symptoms are severe or the rhythm is potentially life-threatening.</p>
`}],
rr:["SVT: narrow QRS (<110 ms), 100->200 bpm, recurrent symptoms, no sudden death. VT: wide QRS, can collapse and cause sudden death.","SVT can mimic VT if the QRS is wide from aberrancy (rate-related BBB) or fixed BBB.","AV node independent SVT (atrial tachycardia, flutter, AF): continues when the AV node is blocked; dependent (AVNRT, AVRT) stops.","Atrial tachycardia: different P wave form; flutter: one organized atrial wave; AVNRT: fast and slow pathways; AVRT: accessory pathway.","Acute SVT: vagal manoeuvre, adenosine, verapamil/diltiazem, amiodarone; restore sinus with cardioversion, procainamide, ibutilide. Chronic: nothing, BB/CCB, ablation.","Wide complex tachycardia: VT, SVT over an accessory pathway, or SVT with BBB; WPW shows a delta wave.","No P waves + wide QRS (especially with heart disease) = treat as VT.","Monomorphic VT: CAD, cardiomyopathy or idiopathic; polymorphic: QT syndromes, ischemia; polymorphic VT/VF present with syncope or arrest.","VT prognosis depends on LV function and coronary disease; QT syndromes are largely genetic.","Acute VT: lidocaine (ischemic), procainamide (any monomorphic), amiodarone (refractory, VF), cardioversion if unstable or unsure. Chronic: drugs, ICD, ablation."],
cards:[["What QRS width defines a narrow complex tachycardia on these slides?","Less than 110 ms."],["Why is SVT narrow?","The ventricles are activated normally through the AV node and His-Purkinje system."],["Prognosis of SVT?","Excellent: recurrent symptoms but no sudden death."],["Main danger of VT?","Hemodynamic collapse and sudden death, especially with a damaged heart."],["How can SVT produce a wide QRS?","Aberrancy (rate-related bundle branch block) or a fixed bundle branch block, or conduction over an accessory pathway."],["Which SVTs are AV node independent?","Ectopic atrial tachycardia, atrial flutter, atrial fibrillation."],["Which SVTs are AV node dependent?","AV node reentry (AVNRT) and atrioventricular reentry (AVRT)."],["What happens to atrial tachycardia when the AV node is blocked?","Atrial activity continues; only the ventricular response slows."],["What happens to AVNRT or AVRT when the AV node is blocked?","The tachycardia terminates."],["How does atrial tachycardia look different from sinus tachycardia?","The P wave has a different form because the impulse starts outside the sinus node."],["What circuit causes atrial flutter?","A single organized wave circulating in the atrium."],["Two pathways in AVNRT?","A fast pathway and a slow pathway in the AV node region."],["What extra structure does AVRT need?","An accessory AV pathway."],["Acute AV nodal blocking options for SVT?","Vagal manoeuvre (carotid sinus massage), IV adenosine, IV verapamil or diltiazem, amiodarone."],["Three ways to restore sinus rhythm in SVT?","Cardioversion, procainamide, ibutilide."],["Definitive chronic therapy for recurrent SVT?","Catheter ablation."],["Three causes of a wide complex tachycardia?","VT, SVT over an accessory pathway, SVT with bundle branch block."],["What is a delta wave?","A slurred QRS upstroke from early ventricular activation over an accessory pathway (pre-excitation, WPW)."],["Safest assumption for a wide QRS tachycardia with no P waves?","It is VT; treat as VT."],["Monomorphic vs polymorphic VT?","Monomorphic: every QRS looks the same. Polymorphic: QRS shape changes beat to beat."],["Usual substrate of monomorphic VT?","Organic heart disease (CAD, cardiomyopathy); sometimes idiopathic in a normal heart."],["How do polymorphic VT and VF usually present?","Syncope or cardiac arrest, not palpitations."],["Two causes of a prolonged QT leading to torsade?","Congenital long QT syndrome, or acquired (drugs, electrolyte imbalance)."],["Main determinant of prognosis in VT?","Left ventricular function."],["IV drug for monomorphic ischemic VT?","Lidocaine."],["IV drug for any monomorphic VT?","Procainamide."],["IV drug for refractory VT or VF?","Amiodarone."],["When is cardioversion appropriate in VT?","Always, if hemodynamics deteriorate or the diagnosis is uncertain."],["Chronic therapies for VT?","Oral antiarrhythmics (sotalol, propafenone, amiodarone), ICD, catheter ablation."]]}
]},
{name:"3 · Treating rhythm", lectures:[
{id:"c2-af", title:"Atrial Fibrillation", who:"Dr. Skanes", y:3, mins:25,
big:"AF is chaotic re-entry in the atria that causes three problems (clots and stroke, a fast irregular ventricular rate, and loss of the atrial kick), and each has its own treatment: anticoagulation by CHADS-65, rate control at the AV node, and rhythm control by drugs or cardioversion.",
los:["Recognize the ECG manifestations of atrial fibrillation","Understand the pathophysiologic sequellae","Have an approach to the Etiology","Understand the approach to therapy: stroke prophylaxis, rate control, rhythm control"],
secs:[
{t:"Recognising AF on the ECG", lo:[1], y:"H", h:`
<p class="why">AF is the most common sustained arrhythmia, and its two ECG features are among the most tested strips.</p>
<p>Normally, regular organized atrial activity gives a discrete P wave and regular QRSs. In AF, <b>multiple re-entrant circuits meander through the atria</b>, causing:</p>
<ul><li><span class="k">Fibrillatory waves</span>: disorganized, continuous atrial activity (they can be very small).</li>
<li><span class="k">Irregularly irregular RR (QRS-QRS) intervals</span>, often fast (160-180 bpm untreated).</li>
<li>AF can be fast or slow, but the ECG features are the same.</li></ul>
<div class="cmp"><div><h5>Atrial flutter</h5><ul><li><b>Single organized wave</b> in the atrium</li><li>Regular, organized flutter "P" waves</li></ul></div><div><h5>Atrial fibrillation</h5><ul><li>Multiple chaotic waves</li><li>No organized P waves; irregular QRSs</li></ul></div></div>
`},
{t:"Epidemiology, causes and patterns", lo:[3], y:"M", h:`
<p class="why">Finding and reversing the cause (high BP, valve disease, thyroid, alcohol) makes AF easier to treat.</p>
<ul><li>The <b>most common sustained arrhythmia</b>; 1/3 of hospital admissions for arrhythmia and more hospital days than any other arrhythmia.</li>
<li>A significant stroke risk factor: <span class="k">about 4% per year on average</span> (range 1% to ~10%).</li>
<li>Age-dependent, with rising risk beyond the fifth decade.</li></ul>
<div class="cmp"><div><h5>Cardiac causes</h5><ul><li><span class="k">Hypertension</span></li><li>Ischemic heart disease</li><li>Valve disease: rheumatic (mitral stenosis); non-rheumatic (mitral regurgitation, aortic stenosis)</li><li>Sick sinus syndrome</li><li>Cardiomyopathy: dilated, hypertrophic</li></ul></div><div><h5>Non-cardiac causes</h5><ul><li>Alcohol</li><li>Metabolic: <b>thyroid disease</b></li><li>Pulmonary: COPD, pneumonia, sleep apnea</li></ul></div></div>
<table class="tbl"><tr><th>Pattern</th><th>Features</th></tr>
<tr><td><b>Paroxysmal</b></td><td><span class="k">Self-terminating</span>, highly symptomatic episodes of minutes to hours; well in sinus rhythm</td></tr>
<tr><td><b>Persistent</b></td><td>Does not stop spontaneously; <span class="k">antiarrhythmic drugs or DC cardioversion needed</span></td></tr>
<tr><td><b>Chronic (permanent)</b></td><td>In AF all the time; drugs slow the rate and control symptoms; <span class="k">no attempt to restore sinus rhythm</span></td></tr></table>
`},
{t:"Three consequences of AF", lo:[2], y:"H", h:`
<p class="why">Every AF treatment targets one of these three problems, so learning them is learning the management.</p>
<ol class="steps"><li><b>Thromboembolism:</b> chaotic activation → disorganized mechanical function and <b>stasis</b>; the causes of AF also enlarge the left atrium, adding to stasis. Clot forms in the <span class="k">left atrial appendage (LAA)</span> and can embolize → stroke.</li>
<li><b>Rapid irregular ventricular rate:</b> the normal AV node lets through <span class="k">130-170 bpm</span> → palpitations, dyspnea, chest discomfort. AF can also give a normal rate or bradycardia, so slowing is needed only if the AV node lets too much through.</li>
<li><b>Loss of AV synchrony (atrial "kick"):</b> no atrial contribution to LV filling; in some heart diseases this lowers filling and cardiac output → breathlessness, exertional dyspnea, fatigue.</li></ol>
<table class="tbl"><tr><th>Problem</th><th>Treatment</th></tr>
<tr><td>Poor atrial contraction, thrombus risk</td><td><span class="k">Anticoagulation</span> (stroke prophylaxis)</td></tr>
<tr><td>Rapid ventricular rate</td><td><span class="k">Rate control</span> with AV nodal blocking drugs</td></tr>
<tr><td>Loss of AV synchrony</td><td><span class="k">Rhythm control</span>: antiarrhythmic drugs, DC cardioversion</td></tr></table>
`},
{t:"Stroke prevention: CHADS-65", lo:[4], y:"H", h:`
<p class="why">Deciding who needs an anticoagulant is the most important AF decision, because it prevents strokes.</p>
<div class="box"><b>CCS "CHADS-65" pathway</b> (non-valvular AF; work top to bottom and stop at the first "yes")<ol class="steps"><li><span class="k">Age ≥65?</span> → oral anticoagulant (<b>DOAC preferred over warfarin</b>).</li>
<li>If &lt;65: any CHADS2 risk factor (<b>prior stroke/TIA, hypertension, CHF, diabetes</b>)? → oral anticoagulant (DOAC preferred).</li>
<li>If &lt;65 with no CHADS2 factor: coronary or peripheral arterial disease? → <b>antiplatelet (ASA 81 mg)</b>.</li>
<li>Otherwise → no antithrombotic therapy.</li></ol></div>
<p><span class="k">Warfarin (not a DOAC) is used for mechanical valves or moderate-severe mitral stenosis</span> (valvular AF), which is outside the algorithm. Mitral stenosis is a strong stroke risk factor.</p>
<table class="tbl"><tr><th>Drug</th><th>Target</th></tr>
<tr><td>Warfarin</td><td>Reduces vitamin K-dependent clotting factors</td></tr>
<tr><td>Apixaban, rivaroxaban</td><td>Factor Xa</td></tr>
<tr><td>Dabigatran</td><td>Thrombin</td></tr>
<tr><td>ASA</td><td>Platelet aggregation; reduces stroke, but less than warfarin</td></tr></table>
<p>In trials, the newer agents (dabigatran 150, rivaroxaban) had stroke rates at least as low as warfarin.</p>
<p class="small">Older slides in this deck use the CHADS2 approach (CHF, hypertension, age over 75, diabetes, prior stroke/TIA; with any one risk factor, warfarin; ASA less effective). The CHADS-65 slides say they replace the older age-75 cut-off; learn CHADS-65 and DOAC-first.</p>
`},
{t:"Rate control", lo:[4], y:"H", h:`
<p class="why">Slowing the AV node treats the rapid rate, which causes most of the symptoms.</p>
<ul><li>Slow the rate by reducing conduction at the <b>AV node</b>.</li>
<li><span class="k">AV nodal blocking agents: beta-blockers, calcium channel blockers, digoxin.</span></li>
<li>Goal on the slide: from 160-180 bpm down to <b>60-80 bpm</b>, still irregular.</li></ul>
`},
{t:"Rhythm control and cardioversion", lo:[4], y:"H", h:`
<p class="why">Restoring sinus rhythm brings back the atrial kick, but shocking a heart that may hold a clot can cause a stroke.</p>
<p><b>Rhythm control</b> converts back to sinus rhythm, organizes atrial activity to end AF and prevents a return to AF. Drugs: <span class="k">Class I (flecainide, propafenone) and Class III (sotalol, amiodarone, dronedarone)</span>.</p>
<p><b>DC cardioversion:</b> a synchronized electrical shock (50-200 J) with the patient anaesthetized (propofol) and paddles anterior and posterior; the patient wakes in sinus rhythm.</p>
<div class="warn"><span class="k">AF &lt;48 hours: cardioversion without anticoagulation is OK. AF &gt;48 hours or unknown: enough time for thrombus, so rate control and 3 weeks of anticoagulation before cardioversion.</span></div>
`},
{t:"Putting it together: a case", lo:[4], y:"M", h:`
<p class="why">This case shows the three-part plan applied in the ER.</p>
<div class="case"><b>42-year-old man</b> with rapid palpitations and dyspnea for 12 hours; hypertension for years on enalapril; rapid AF at 140-160 bpm; BP 110/85.</div>
<ul><li><b>Goals:</b> reduce stroke risk; relieve symptoms by rate or rhythm control, depending on the pattern of AF.</li>
<li><b>Rate:</b> acutely IV metoprolol or diltiazem; oral metoprolol or diltiazem on discharge.</li>
<li><b>Antithrombotic:</b> he has hypertension (CHADS = 1), so <span class="k">he needs oral anticoagulation</span>, for example apixaban 5 mg bid.</li>
<li><b>Rhythm control?</b> Only 12 hours, so feasible; young with symptoms: a judgement call.</li></ul>
`}],
rr:["AF: multiple re-entrant circuits → fibrillatory waves and irregularly irregular RR; flutter is one organized wave.","Most common sustained arrhythmia; stroke risk ~4%/year (1-10%); rises with age.","Causes: hypertension, IHD, valve disease (MS, MR, AS), SSS, cardiomyopathy; alcohol, thyroid, lung disease.","Paroxysmal (self-terminating), persistent (needs drugs or cardioversion), permanent (rate control only).","Three problems: LAA clot and stroke, rapid rate (130-170 via the AV node), loss of atrial kick.","CHADS-65: age ≥65 → OAC; <65 with stroke/TIA, HTN, CHF or diabetes → OAC; <65 with CAD/PAD only → ASA 81; otherwise nothing. DOAC preferred.","Warfarin for mechanical valves or moderate-severe mitral stenosis.","Rate control: beta-blockers, CCBs, digoxin (block the AV node).","Rhythm control: Class I (flecainide, propafenone), Class III (sotalol, amiodarone, dronedarone), DC cardioversion 50-200 J.","Cardiovert without anticoagulation only if AF <48 h; otherwise 3 weeks of anticoagulation first."],
cards:[["Two ECG features of atrial fibrillation?","Fibrillatory waves (no organized P waves) and irregularly irregular RR intervals."],["Mechanism of AF?","Multiple re-entrant circuits meandering through the atria."],["Atrial flutter vs fibrillation?","Flutter: a single organized atrial wave with regular flutter waves. Fibrillation: multiple chaotic waves."],["Rapid regular atrial activity suggests which rhythm?","Atrial flutter, not AF."],["Average annual stroke risk in AF?","About 4% per year (range 1% to about 10%)."],["Name four cardiac causes of AF.","Hypertension, ischemic heart disease, valve disease (mitral stenosis, MR, AS), sick sinus syndrome, cardiomyopathy."],["Name three non-cardiac causes of AF.","Alcohol, thyroid disease, lung disease (COPD, pneumonia, sleep apnea)."],["Define paroxysmal AF.","Self-terminating, highly symptomatic episodes lasting minutes to hours."],["Define persistent AF.","AF that does not stop on its own and needs drugs or DC cardioversion."],["Define permanent (chronic) AF.","Always in AF; rate is controlled and no attempt is made to restore sinus rhythm."],["Three pathophysiologic problems in AF?","Thromboembolism, rapid irregular ventricular rate, loss of atrial kick."],["Where do clots form in AF?","In the left atrial appendage."],["Ventricular rate allowed by a normal AV node in AF?","About 130-170 bpm."],["Symptoms of losing the atrial kick?","Breathlessness, exertional dyspnea and fatigue from reduced LV filling and output."],["First question in CHADS-65?","Is the patient 65 or older? If yes, oral anticoagulant."],["What does a patient under 65 with hypertension and AF need?","An oral anticoagulant (DOAC preferred)."],["What does a patient under 65 with AF and only coronary artery disease need?","Antiplatelet therapy: ASA 81 mg."],["CHADS2 risk factors used in CHADS-65?","Prior stroke/TIA, hypertension, CHF, diabetes."],["Which anticoagulant for AF with a mechanical valve or moderate-severe mitral stenosis?","Warfarin (not a DOAC)."],["Targets of apixaban/rivaroxaban and dabigatran?","Apixaban and rivaroxaban: factor Xa. Dabigatran: thrombin."],["Three AV nodal blocking drug groups for rate control?","Beta-blockers, calcium channel blockers, digoxin."],["Class I and Class III drugs for rhythm control in AF?","Class I: flecainide, propafenone. Class III: sotalol, amiodarone, dronedarone."],["Energy and set-up for DC cardioversion?","Synchronized 50-200 J shock under anaesthesia (propofol), paddles anterior and posterior."],["When can AF be cardioverted without anticoagulation?","When it has lasted less than 48 hours."],["AF of unknown duration: what before cardioversion?","Rate control and 3 weeks of anticoagulation."],["Why not cardiovert AF of more than 48 hours straight away?","A left atrial thrombus may have formed and could embolize when sinus rhythm returns."],["42-year-old with AF and hypertension: anticoagulate?","Yes: CHADS = 1, give an oral anticoagulant such as apixaban."]]},

{id:"c2-antiarr", title:"Antiarrhythmic Therapy", who:"Dr. Champion", y:3, mins:55,
big:"Antiarrhythmics are classed by the channel they block on the action potential (I Na+, II beta, III K+, IV Ca2+, plus adenosine and digoxin), and they are used only after treating the cause, deciding the goal and weighing the risk, because every one of them can also cause arrhythmias.",
los:["Review mechanisms of arrhythmias","Describe principles of therapy in the clinical use of antiarrhythmic drugs","Classify antiarrhythmic drugs via mechanism of action","Describe the mechanism of action, indications and adverse effects of lidocaine and procainamide","Describe the mechanism of action, indications and adverse effects of beta blockers","Describe the mechanism of action, indications and adverse effects of amiodarone and sotalol","Describe the mechanism of action, indications and adverse effects of calcium channel blockers (verapamil/diltiazem, non-dihydropyridine)","Describe the mechanism of action, indications and adverse effects of adenosine","Describe the mechanism of action, indications and adverse effects of digoxin"],
secs:[
{t:"The action potential and where drugs act", lo:[1,3], y:"H", h:`
<p class="why">Each drug class blocks one phase of the action potential, which predicts both what it does to the ECG and what it is used for.</p>
<table class="tbl"><tr><th>Myocyte phase</th><th>Current</th><th>Drug class</th></tr>
<tr><td>0: rapid depolarization</td><td>Na+ in</td><td><b>Class I</b> blocks Na+ channels</td></tr>
<tr><td>1: initial rapid repolarization</td><td></td><td></td></tr>
<tr><td>2: plateau</td><td>K+ out and slow Ca2+ in</td><td></td></tr>
<tr><td>3: repolarization</td><td>K+ out</td><td><b>Class III</b> blocks K+ channels</td></tr>
<tr><td>4: resting potential (~−90 mV)</td><td></td><td></td></tr></table>
<div class="box"><span class="k">Slower phase 0 → wider QRS. Longer plateau → longer QT.</span></div>
<p><b>Pacemaker cells</b> (sinus node, AV junction) depolarize automatically. Drugs change their automaticity by: <b>decreasing the slope</b> of depolarization (<b>beta-blockers</b>, especially with sympathetic activation); <b>raising the threshold</b> (<b>calcium channel blockers</b>); prolonging the action potential; or hyperpolarizing the membrane (parasympathetic effect).</p>
<table class="tbl"><tr><th>Mechanism</th><th>Examples</th></tr>
<tr><td>Automaticity</td><td>Brady (sick sinus syndrome, usually a pacemaker) or tachy (atrial tachycardia, VT; affected by BB and CCB); enhanced normal automaticity = sinus tachycardia</td></tr>
<tr><td>Reentry</td><td>Sinus node reentry, AVNRT, AF, VT, VF, accessory pathways</td></tr>
<tr><td>Triggered activity</td><td><span class="k">Early afterdepolarizations</span> with long QT → torsade de pointes; <span class="k">delayed afterdepolarizations</span> from intracellular Ca2+ overload (for example digoxin toxicity)</td></tr></table>
`},
{t:"Principles of therapy", lo:[2], y:"H", h:`
<p class="why">Many arrhythmias are fixed without an antiarrhythmic, and some are made worse by one.</p>
<ol class="steps"><li><b>Identify and treat precipitating factors:</b> <span class="k">electrolyte abnormalities (low K+, low Mg2+), ischemia, hypoxemia, catecholamines</span>; weight, alcohol, smoking; drugs that prolong QT or are proarrhythmic.</li>
<li><b>Decide the goal:</b> <span class="k">not all arrhythmias need treatment</span>. Sinus tachycardia: treat the cause (anxiety, hypoxia, pain, bleeding). PACs and PVCs are common and usually harmless. AF: rate or rhythm control (no mortality difference, so the choice depends on the patient) plus stroke prevention.</li>
<li><b>Minimize risk:</b> drug-drug interactions; renal dysfunction (renally cleared drugs such as <b>digoxin and sotalol</b> accumulate); narrow therapeutic windows; consider non-drug therapy (pacemaker, ICD, cardioversion, ablation).</li></ol>
<div class="case"><b>CAST trial:</b> suppressing asymptomatic PVCs after MI with Class I drugs (encainide or flecainide) <span class="k">increased mortality</span> compared with placebo.</div>
`},
{t:"Proarrhythmia", lo:[2], y:"H", h:`
<p class="why">Drug-induced arrhythmia, especially torsade from QT-prolonging drugs, is a common, preventable hospital problem.</p>
<p><b>Proarrhythmia</b> is the ability of drugs (antiarrhythmics included) to cause or worsen arrhythmias. It can appear within days of starting, after a dose change, through interactions, or late in chronic therapy; heart failure raises the risk.</p>
<ul><li><b>Digoxin</b> toxicity: virtually any arrhythmia (bradycardia from the vagal effect, AV block, tachyarrhythmias, triggered activity).</li>
<li><b>Torsade de pointes:</b> polymorphic VT with long QT. Caused by antiarrhythmics that prolong QT (<b>sotalol, ibutilide</b>) and by non-cardiac drugs: <span class="k">antipsychotics, some antibiotics, antiemetics, methadone</span>. Precipitated by <span class="k">bradycardia, hypokalemia, hypomagnesemia</span>.</li>
<li><b>Drug-induced bradycardia:</b> AV block with digoxin; bradycardia with beta-blockers or CCBs, especially in combination.</li></ul>
<p><b>Prevention:</b> check and monitor the QT; smallest effective dose; caution with combinations; adjust for renal function (digoxin); correct electrolytes.</p>
`},
{t:"Vaughan Williams classification", lo:[3], y:"H", h:`
<p class="why">The four classes are the vocabulary for every antiarrhythmic question.</p>
<table class="tbl"><tr><th>Class</th><th>Action</th><th>Examples</th><th>Clinical use</th></tr>
<tr><td><b>I</b></td><td>Na+ channel block (phase 0)</td><td>Procainamide (IA), lidocaine (IB), flecainide, propafenone (IC)</td><td>Procainamide: SVT and VT; lidocaine: VT (ischemia)</td></tr>
<tr><td><b>II</b></td><td>Beta-receptor block</td><td>Metoprolol ("lol" drugs)</td><td>Slow rate in AF and atrial tachyarrhythmias</td></tr>
<tr><td><b>III</b></td><td>K+ channel block (prolong repolarization)</td><td>Amiodarone, sotalol, ibutilide</td><td>Supraventricular and ventricular arrhythmias</td></tr>
<tr><td><b>IV</b></td><td>Ca2+ channel block (non-dihydropyridine)</td><td>Verapamil, diltiazem</td><td>Slow AV node conduction</td></tr></table>
<p><b>Limits:</b> many drugs fit several classes (<span class="k">sotalol is II + III; amiodarone has effects of all four</span>); metabolites can act in another class (procainamide → NAPA, Class III); some drugs fit nowhere (<b>atropine</b> for bradycardia, <b>digoxin</b> for AF rate, <b>adenosine</b> as a short AV nodal blocker). A modified classification (2018, classes 0 to VII) exists; you do not need its details.</p>
<p class="small">The classification table slide labels lidocaine "1c"; the lecture notes call it Class IB (and say not to worry about the subclasses). Lidocaine is IB.</p>
`},
{t:"Class I: procainamide and lidocaine", lo:[4], y:"H", h:`
<p class="why">Two Na+ channel blockers with opposite reach: procainamide works above and below the AV node, lidocaine only in the ventricle.</p>
<div class="cmp"><div><h5>Procainamide (IA)</h5><ul><li>Blocks open Na+ channels, slows phase 0, prolongs the action potential</li><li>Active metabolite <b>NAPA</b> (Class III, renally excreted) → <span class="k">prolonged QT</span>; toxicity → <span class="k">wider QRS</span></li><li>Use: <b>supraventricular and ventricular</b> arrhythmias; may convert new AF to sinus; in ACLS for SVT and VT</li><li>IV loading dose given slowly (hypotension), then infusion; not used orally (bone marrow effects)</li><li>Adverse: hypotension with rapid dosing, proarrhythmia</li></ul></div><div><h5>Lidocaine (IB)</h5><ul><li>Na+ block specific to <span class="k">ventricular myocytes</span>: <b>useless in atrial arrhythmias</b>; little effect on PR, QRS, QT</li><li>Use: ventricular arrhythmias with acute ischemia; refractory VF (amiodarone may be better); not for routine prophylaxis in MI</li><li><b>Not oral</b>: extensive first-pass liver metabolism</li><li>t½ 1-2 h (10 h+ in cardiogenic shock): <span class="k">reduce dose with low cardiac output</span> (less liver blood flow); infusion after loading</li><li>Toxicity: <span class="k">CNS</span> (dizziness, paresthesia, confusion, seizures, coma), cardiovascular collapse; severe toxicity treated with IV lipid ("lipid rescue")</li><li>Also a local anesthetic</li></ul></div></div>
<p>Class IC (flecainide, propafenone) mainly slows phase 0 with little effect on repolarization; propafenone can treat AF but may worsen heart failure, cause bradycardia and be proarrhythmic.</p>
`},
{t:"Class II: beta-blockers", lo:[5], y:"H", h:`
<p class="why">Beta-blockers are the one antiarrhythmic class that saves lives in heart disease.</p>
<ul><li>Slow the sinus rate; prolong AV node conduction and refractoriness; modulate the sympathetic nervous system. The effect is a class effect (metoprolol, propranolol).</li>
<li>Useful in re-entrant arrhythmias involving the AV node, stress-triggered (sympathetic) arrhythmias, and <b>rate control in AF</b>.</li>
<li><span class="k">The only antiarrhythmics shown to decrease cardiac mortality and sudden death in heart failure or ischemic heart disease</span>: a good choice for any patient after MI or with systolic heart failure.</li></ul>
`},
{t:"Class III: amiodarone and sotalol", lo:[6], y:"H", h:`
<p class="why">Amiodarone is the most-used and most side-effect-laden antiarrhythmic; its unusual kinetics and organ toxicities are classic exam material.</p>
<p><b>Amiodarone</b> is Class III but has effects of all four classes (Na+ block; beta block with slight alpha block; K+ block prolonging the action potential and refractory period; Ca2+ block slowing the AV node). It makes action potentials more uniform, and despite the K+ block <span class="k">ventricular proarrhythmia and QT problems are rare</span>.</p>
<ul><li><b>Uses:</b> IV for SVT and refractory ventricular arrhythmias; emergency rate control in rapid AF (it may convert AF to sinus, so mind anticoagulation); maintain sinus rhythm; <b>VT/VF in cardiac arrest</b> with defibrillation (ACLS: 300 mg then 150 mg); with an ICD to reduce shocks. After MI it reduces arrhythmias but not overall survival; it does not increase mortality in heart failure.</li>
<li><b>Kinetics:</b> t½ about 24 h after one IV dose but <span class="k">months with chronic oral use (accumulates in tissue)</span>, so a <b>loading dose</b> is needed; ~50% bioavailability; hepatic metabolism; no renal dose change.</li></ul>
<table class="tbl"><tr><th>Adverse effect</th><th>Detail</th></tr>
<tr><td>Acute</td><td>Hypotension with a fast IV bolus; bradycardia</td></tr>
<tr><td><b>Pulmonary toxicity</b></td><td><span class="k">Most serious</span> (~1%/year): pneumonitis, fibrosis; can be irreversible and fatal; stop the drug. Baseline PFTs, yearly CXR</td></tr>
<tr><td><b>Thyroid</b></td><td>Iodine-containing: <span class="k">hyper- or hypothyroidism</span>; baseline and yearly TFTs</td></tr>
<tr><td>Other</td><td>Corneal microdeposits, skin discoloration, GI effects, neuropathy, photophobia, sleep disturbance, raised liver enzymes</td></tr>
<tr><td>Interactions</td><td>Raises digoxin, phenytoin, procainamide levels; <b>raises INR with warfarin</b>; bradycardia with BB or CCB</td></tr></table>
<p><b>Sotalol</b> is a non-selective beta-blocker with K+ channel block (II + III): slows the AV node and automaticity, <span class="k">prolongs QT → torsade (up to 4%)</span>. Check QT before starting and do not use if long. Oral, ~100% bioavailable, <b>renally excreted</b> (adjust dose), t½ 10-12 h. Used for AF (most common use) and ventricular tachyarrhythmias; beta-blocker side effects too (bradycardia, fatigue, bronchospasm).</p>
`},
{t:"Class IV: verapamil and diltiazem", lo:[7], y:"H", h:`
<p class="why">Calcium channel blockers are excellent at the AV node and dangerous in a wide complex tachycardia.</p>
<ul><li>Non-dihydropyridines only: <b>verapamil, diltiazem</b>. Nifedipine and amlodipine are not antiarrhythmics.</li>
<li>Block the slow Ca2+ channel in the sinus and AV nodes: slower phase 4, slower sinus rate, <span class="k">longer AV node conduction and refractoriness</span>.</li>
<li>Uses: re-entrant arrhythmias involving the AV or sinus node; <b>rate control in AF/flutter</b>. <span class="k">Not for ventricular arrhythmias.</span></li>
<li>Adverse: hypotension, negative inotropy (verapamil &gt; diltiazem; <b>avoid in heart failure</b>), bradycardia, AV block, even asystole, especially with a beta-blocker.</li></ul>
<div class="warn"><b>Clinical rule 1:</b> in a wide complex tachycardia it is safer to assume VT than SVT with aberrancy. <b>Rule 2:</b> remember rule 1. <span class="k">Never give an IV calcium channel blocker in a wide complex tachycardia unless you are sure it is not VT</span>: it can cause hemodynamic collapse. In WPW with conduction down the accessory pathway, a CCB may speed the ventricular rate.</div>
`},
{t:"Adenosine and digoxin", lo:[8,9], y:"H", h:`
<p class="why">The two "unclassified" drugs both act on the AV node, but one works for seconds and the other takes hours.</p>
<div class="cmp"><div><h5>Adenosine</h5><ul><li>Endogenous nucleoside; acts on <b>A1 receptors</b>, opens K+ channels and hyperpolarizes → <span class="k">brief AV node block</span></li><li>Terminates re-entrant SVT (AVNRT, AVRT) → sinus</li><li>In AF or sinus tachycardia: <b>transient slowing only</b>, which helps diagnosis (also for a regular monomorphic wide complex tachycardia); <span class="k">will not convert AF and does not work in VT</span></li><li>Rapid IV bolus with a big flush and continuous ECG: 6 mg, then double (12 mg); onset and t½ in seconds</li><li>Adverse: flushing, chest tightness, dyspnea, headache, sense of doom, transient asystole (warn the patient); <span class="k">bronchospasm in asthma/COPD</span> (relative contraindication)</li><li>A vagal manoeuvre first is a reasonable try</li></ul></div><div><h5>Digoxin</h5><ul><li>Inhibits Na+/K+ ATPase → more intracellular Ca2+ → mild positive inotropy</li><li>Indirect <b>vagal effect</b> → slower AV node conduction</li><li>Use: <b>AF rate control</b>, useful with heart failure; fewer HF admissions (DIG trial) but no mortality change</li><li><span class="k">Will not convert AF</span> or prevent recurrence; vagal effect overcome by sympathetic drive (acutely ill, exercising), so best for sedentary elderly; slow onset even IV</li><li>t½ ~36 h (&gt;4 days in renal failure); <b>renally excreted</b>; narrow therapeutic index; many interactions (amiodarone, spironolactone and others); low K+ raises toxicity</li><li>Toxicity: nausea, <b>yellow vision, halos</b>, delirium; any arrhythmia (classically <b>atrial tachycardia with AV block</b>, ventricular bigeminy, AV block, DADs); antidote: digoxin Fab fragments</li></ul></div></div>
`},
{t:"Cases: stable, unstable or dead", lo:[2,3,4,5,6,7,8,9], y:"H", h:`
<p class="why">The first question in any tachycardia decides the treatment before you even name the rhythm.</p>
<div class="box"><span class="k">Stable → drugs. Unstable → electricity (cardioversion/defibrillation). Dead → CPR + electricity + drugs.</span></div>
<table class="tbl"><tr><th>Case</th><th>Rhythm and status</th><th>Management</th></tr>
<tr><td>1. Middle-aged man with "heartburn" collapses</td><td>Wide complex tachycardia, no response: dead</td><td>CPR, shock, CPR, shock, epinephrine and amiodarone. After ROSC (sinus on the second 200 J shock): antiplatelet and emergent PCI (thrombolysis if no PCI)</td></tr>
<tr><td>2. Day after a liver biopsy: HR 178, BP 86/56, comfortable</td><td>Regular narrow complex tachycardia: stable</td><td><span class="k">Adenosine</span></td></tr>
<tr><td>3. 76-year-old after hip ORIF, chronic AF on metoprolol, may have missed doses: HR 145, BP 140/78, no symptoms</td><td>Fast chronic AF: stable</td><td>Slow the rate; options include adenosine (wears off), verapamil, diltiazem, digoxin, metoprolol, amiodarone; the algorithm slide that follows circles <b>beta-blocker or CCB</b>, and he already takes metoprolol</td></tr>
<tr><td>4. Code blue; K+ 3.2 on methadone, haloperidol and levofloxacin</td><td>Polymorphic VT: <span class="k">torsade de pointes</span>; dead</td><td>CPR and defibrillation; then check the QT, <span class="k">consider Mg2+</span>, correct K+ slowly, stop QT-prolonging drugs</td></tr></table>
<p><b>Tachycardia with a pulse (ACLS):</b> unstable (hypotension, altered mental status, shock, ischemic chest pain, acute heart failure) → <b>synchronized cardioversion</b>. Stable and <b>wide QRS ≥0.12 s</b> → adenosine only if regular and monomorphic, an antiarrhythmic infusion (procainamide, amiodarone, sotalol), expert help. Stable and narrow → vagal manoeuvres, adenosine (if regular), beta-blocker or CCB.</p>
<p class="small">Adenosine repeats: the slide says a second, double dose is the last try; the lecture notes say 12 mg can be repeated once more.</p>
`}],
rr:["Phase 0 Na+ in (Class I → wider QRS); phase 3 K+ out (Class III → longer QT); BB lower pacemaker slope, CCB raise threshold.","Triggered activity: EADs with long QT (torsade); DADs from Ca2+ overload (digoxin toxicity).","Principles: treat precipitants (low K+/Mg2+, ischemia, hypoxemia, catecholamines, drugs), decide the goal, minimize risk; CAST: suppressing PVCs after MI raised mortality.","Proarrhythmia: digoxin (any arrhythmia); QT drugs (sotalol, ibutilide, antipsychotics, antibiotics, antiemetics, methadone) → torsade, worse with brady, low K+, low Mg2+.","VW: I Na+ (procainamide, lidocaine), II beta (metoprolol), III K+ (amiodarone, sotalol), IV Ca2+ (verapamil, diltiazem); sotalol II+III, amiodarone all four.","Procainamide: SVT and VT, wide QRS and long QT (NAPA), hypotension. Lidocaine: ventricular only, IV only, CNS toxicity, lower dose in low output.","Beta-blockers: only antiarrhythmics that reduce mortality and sudden death in HF and IHD.","Amiodarone: all classes, low proarrhythmia, very long t½ (loading dose); lungs (fibrosis, most serious), thyroid (hyper/hypo), cornea, skin; raises INR and digoxin.","Sotalol: II+III, prolongs QT (torsade), renal excretion. Verapamil/diltiazem: AV node, not ventricular, avoid in HF, never IV in wide complex tachycardia.","Adenosine: 6 then 12 mg rapid IV; ends AVNRT/AVRT, slows AF briefly, useless in VT; bronchospasm. Digoxin: vagal AV block, rate control only, renal, yellow vision."],
cards:[["Which phase does Class I block, and what happens to the QRS?","Phase 0 (Na+ in); the QRS widens."],["Which phase does Class III prolong, and what happens on the ECG?","Repolarization (plateau/phase 3, K+ out); the QT lengthens."],["How do beta-blockers change pacemaker cells?","They decrease the slope of depolarization, slowing the rate."],["Which triggered activity does digoxin toxicity cause?","Delayed afterdepolarizations from intracellular Ca2+ overload."],["Three basic principles of antiarrhythmic therapy?","Treat precipitating factors, decide the goal, minimize risk."],["Name four precipitants of arrhythmia to correct first.","Electrolyte abnormalities (low K+, Mg2+), ischemia, hypoxemia, catecholamines (and offending drugs)."],["How is sinus tachycardia treated?","Treat the underlying cause; do not slow the rate itself."],["What did the CAST trial show?","Suppressing asymptomatic PVCs after MI with Class I drugs increased mortality."],["What is proarrhythmia?","A drug-induced or drug-aggravated arrhythmia."],["Name non-cardiac drug groups that prolong QT.","Antipsychotics (haloperidol), some antibiotics (levofloxacin), antiemetics, methadone."],["Three factors that precipitate torsade de pointes?","Bradycardia, hypokalemia, hypomagnesemia."],["Vaughan Williams Class II drugs and effect?","Beta-blockers (metoprolol): slow sinus rate and AV node conduction."],["Which antiarrhythmic has beta-blocking and K+ channel blocking actions?","Sotalol (Class II and III)."],["Which antiarrhythmic has effects of all four classes?","Amiodarone."],["Name three drugs that do not fit the Vaughan Williams classes.","Atropine, digoxin, adenosine."],["Procainamide's metabolite and its effect?","N-acetyl procainamide (NAPA), Class III action: prolongs QT; renally excreted."],["Sign of procainamide toxicity on ECG?","Widening of the QRS."],["Why is lidocaine useless in atrial fibrillation?","It acts only on ventricular myocytes."],["Why is lidocaine not given orally?","Extensive first-pass liver metabolism."],["Why lower lidocaine dose in cardiogenic shock?","Low cardiac output reduces liver blood flow, slowing its hepatic clearance."],["Main toxicity of lidocaine?","CNS toxicity (dizziness, paresthesia, confusion, seizures, coma) and cardiovascular collapse."],["Which antiarrhythmics reduce mortality and sudden death in HF and IHD?","Beta-blockers."],["Why does oral amiodarone need a loading dose?","It accumulates in tissues with a half-life of months."],["Most serious adverse effect of amiodarone?","Pulmonary toxicity (pneumonitis, fibrosis), which can be fatal."],["Why does amiodarone affect the thyroid?","It contains iodine; it can cause hyper- or hypothyroidism."],["Monitoring on long-term amiodarone?","Baseline PFTs and yearly CXR; baseline and yearly thyroid tests."],["Amiodarone interaction with warfarin?","It raises the INR."],["Main proarrhythmic risk of sotalol?","QT prolongation and torsade de pointes (up to ~4%)."],["How is sotalol eliminated?","Renally; adjust the dose in renal dysfunction."],["Which CCBs are antiarrhythmics?","Non-dihydropyridines: verapamil and diltiazem."],["Are verapamil and diltiazem used for VT?","No; they are for supraventricular arrhythmias only."],["Why never give IV verapamil in a wide complex tachycardia?","If it is VT it can cause hemodynamic collapse."],["Receptor and mechanism of adenosine?","A1 receptors: opens K+ channels, hyperpolarizes, briefly blocks the AV node."],["Adenosine dosing?","6 mg rapid IV push with flush, then 12 mg if needed."],["Effect of adenosine on AF?","Transient slowing only; it does not convert AF."],["Relative contraindication to adenosine?","Asthma/COPD (bronchospasm)."],["Two mechanisms of digoxin?","Na+/K+ ATPase inhibition (more Ca2+, inotropy) and an indirect vagal effect on the AV node."],["Why is digoxin poor for rate control in active patients?","Its vagal effect is overcome by sympathetic drive."],["Classic signs of digoxin toxicity?","Nausea, yellow vision, halos, delirium; atrial tachycardia with AV block, bigeminy."],["Antidote for life-threatening digoxin toxicity?","Digoxin antibody (Fab) fragments."],["Stable, unstable, dead: matching treatment?","Stable: drugs. Unstable: electricity. Dead: CPR, electricity and drugs."],["Management of torsade de pointes after ROSC?","Check QT, consider Mg2+, correct K+ slowly, stop QT-prolonging drugs."]]}

]}
]});
