// Week 3 · Valves, hypertension and the pericardium (PoM 1 Cardiology)
BK.weeks.push({n:3, title:"Valves, hypertension and the pericardium", blurb:"How to hear and grade the four left-sided valve lesions and when to repair or replace them, then how blood pressure goes up and is brought down, which imaging test answers which question, and how endocarditis and pericardial disease present.", groups:[
{name:"1 · Heart sounds and murmurs", lectures:[
{id:"c3-murmurs", title:"Introduction to Valvular Disease and Heart Sounds", who:"Dr. Blissett", y:3, mins:50,
big:"Every murmur can be pinned down in four steps: when it happens (systole or diastole), where it is loudest (border, base or apex), which three lesions live there, and which bedside clue (radiation, S2, extra sounds, apex beat, inspiration) separates them.",
los:["Describe and understand the physiological basis of the normal heart sounds (S1 and S2)","Describe and understand the physiological basis of the additional heart sounds (S3 and S4)","Describe and understand the physiological basis for cardiac murmurs","Classify murmurs"],
secs:[
{t:"S1 and S2: the normal heart sounds", lo:[1], y:"H", h:`
<p class="why">Every murmur is timed against S1 and S2, so you must know which valves make each sound before anything else makes sense.</p>
<ul><li>The normal heart says <b>"lub dub"</b>. Systole sits between S1 and S2; diastole runs from S2 to the next S1 (and is the longer gap).</li>
<li><span class="k">S1 ("lub") = closure of the mitral and tricuspid valves</span> at the start of systole. Slide mnemonic: <b>"MT"</b>.</li>
<li><span class="k">S2 ("dub") = closure of the aortic and pulmonary valves</span> at the end of systole. Mnemonic: <b>"AP"</b>.</li></ul>
<div class="box"><b>Timeline:</b> S1 (MT shut) → <b>systole</b> (ventricles eject) → S2 (AP shut) → <b>diastole</b> (ventricles fill) → next S1.</div>
`},
{t:"S3 and S4: the extra sounds", lo:[2], y:"H", h:`
<p class="why">An extra sound tells you what the ventricle is like (overfilled or stiff) before you even work out the murmur.</p>
<div class="cmp"><div><h5>S3: volume-loaded ventricle</h5><ul><li>Comes just <b>after S2</b>, early in diastole</li><li>Rhythm: <b>"Ken-tuc-ky"</b> (S1, S2, S3)</li><li>Seen in the murmur schema with <span class="k">mitral regurgitation and aortic regurgitation</span></li></ul></div><div><h5>S4: stiff, non-compliant ventricle</h5><ul><li>Comes just <b>before S1</b>, late in diastole (with atrial contraction)</li><li>Rhythm: <b>"Ten-nes-see"</b> (S4, S1, S2)</li><li>Seen with <span class="k">aortic stenosis and hypertrophic cardiomyopathy</span> (thick LV)</li></ul></div></div>
<p class="mn"><b>Memory hook:</b> S3 = too much volume; S4 = too stiff. Both are diastolic events because both are about filling.</p>
`},
{t:"What a murmur is and how to describe it", lo:[3,4], y:"H", h:`
<p class="why">A murmur is described with the same four headings every time; examiners give you those headings in the stem.</p>
<p>A <b>murmur</b> is the sound of either <span class="k">increased flow through normal structures, or turbulent flow through abnormal structures</span> (leaky or tight valves). Leaky = regurgitant; tight = stenotic.</p>
<table class="tbl"><tr><th>Describe</th><th>Options</th></tr>
<tr><td>Timing</td><td><b>Systole, diastole or both</b> (the first and most useful step)</td></tr>
<tr><td>Location</td><td>Sternal <b>border</b>, <b>base</b> (top of the heart: aortic and pulmonic areas), <b>apex</b></td></tr>
<tr><td>Intensity</td><td>Grading scales (below)</td></tr>
<tr><td>Shape</td><td><b>Ejection</b> (crescendo-decrescendo), <b>holosystolic</b>, <b>decrescendo</b></td></tr></table>
<table class="tbl"><tr><th>Grade</th><th>Systolic (I-VI)</th><th>Diastolic (I-IV)</th></tr>
<tr><td>I</td><td colspan="2">Barely audible</td></tr>
<tr><td>II</td><td colspan="2">Audible</td></tr>
<tr><td>III</td><td colspan="2">Loud but no palpable thrill</td></tr>
<tr><td>IV</td><td colspan="2"><span class="k">Thrill present</span></td></tr>
<tr><td>V</td><td>Heard with the stethoscope tilted off the chest</td><td>(not used)</td></tr>
<tr><td>VI</td><td>Heard with the stethoscope away from the chest</td><td>(not used)</td></tr></table>
<p>The four auscultation areas on the slides: <b>aortic</b> (right upper sternal border), <b>pulmonic</b> (left upper sternal border), <b>tricuspid</b> (lower left sternal border) and <b>mitral</b> (apex, at the midclavicular line).</p>
`},
{t:"Palpating the precordium", lo:[4], y:"M", h:`
<p class="why">Half the clues that separate look-alike murmurs come from your hand, not your stethoscope.</p>
<ul><li><b>Thrill:</b> a palpable vibration (a murmur of grade IV or more). Feel with the <b>base of the fingers or the hypothenar eminence</b>.</li>
<li><b>RV heave:</b> a lift at the left sternal border from <b>RV enlargement</b> or <b>left atrial enlargement</b>.</li></ul>
<table class="tbl"><tr><th>Apex beat (point of maximal impulse)</th><th>Normal</th><th>Abnormal</th></tr>
<tr><td>Location</td><td><span class="k">5th intercostal space, midclavicular line</span></td><td>Displaced (dilated LV)</td></tr>
<tr><td>Amplitude</td><td>Normal</td><td>Decreased or tapping</td></tr>
<tr><td>Duration</td><td>&lt; 2/3 of systole</td><td><span class="k">Sustained</span> (pressure load, e.g. AS)</td></tr>
<tr><td>Size</td><td>Size of a quarter</td><td>Diffuse</td></tr></table>
<p>A <b>triple apex beat</b> is the slides' palpation clue for <b>hypertrophic cardiomyopathy</b>.</p>
`},
{t:"Systolic murmur at the border", lo:[4], y:"H", h:`
<p class="why">Three lesions cause a systolic murmur at the sternal border; inspiration and palpation sort them.</p>
<table class="tbl"><tr><th>Clue</th><th>Tricuspid regurgitation</th><th>Ventricular septal defect</th><th>Hypertrophic cardiomyopathy</th></tr>
<tr><td>Change with inspiration</td><td><span class="k">Increases</span></td><td>No change</td><td>No change</td></tr>
<tr><td>Palpation of precordium</td><td>RV heave</td><td><span class="k">Parasternal thrill</span></td><td>Triple apex beat</td></tr></table>
<p>Why TR gets louder: inspiration draws more blood into the right heart, so a right-sided leak carries more flow.</p>
<div class="case"><b>Slide cases:</b> border, no change with inspiration, parasternal thrill → <b>VSD</b>. Border, louder on inspiration, RV heave → <b>TR</b>. Border, no change, triple apex beat (± S4) → <b>HCM</b>.</div>
`},
{t:"Systolic murmur at the base", lo:[4], y:"H", h:`
<p class="why">Aortic stenosis is the classic base murmur; the S2 and the apex beat are what give it away.</p>
<table class="tbl"><tr><th>Clue</th><th>Aortic stenosis</th><th>Atrial septal defect</th><th>Hypertrophic cardiomyopathy</th></tr>
<tr><td>Radiation</td><td><span class="k">Carotids</span></td><td>None</td><td>Border, apex</td></tr>
<tr><td>Apex beat</td><td><span class="k">Sustained</span></td><td>Normal</td><td>Triple apex beat</td></tr>
<tr><td>S2</td><td><span class="k">Single S2</span></td><td><span class="k">Wide, fixed split S2</span></td><td>Normal</td></tr>
<tr><td>Extra sounds</td><td>± S4</td><td>None</td><td>± S4</td></tr></table>
<div class="case"><b>Slide cases:</b> base → carotids, single S2, S4, sustained apex → <b>AS</b>. Base, no radiation, wide fixed S2, normal apex → <b>ASD</b>. Base → border and apex, normal S2, S4, triple apex beat → <b>HCM</b>.</div>
`},
{t:"Systolic murmur at the apex", lo:[4], y:"H", h:`
<p class="why">Mitral regurgitation and mitral valve prolapse share the apex; the shape of the murmur and the click separate them.</p>
<table class="tbl"><tr><th>Clue</th><th>Mitral regurgitation</th><th>Mitral valve prolapse</th><th>Hypertrophic cardiomyopathy</th></tr>
<tr><td>Radiation</td><td><span class="k">Axilla</span></td><td>± axilla</td><td>Base, border</td></tr>
<tr><td>Character</td><td><span class="k">Holosystolic</span></td><td>Late peaking</td><td>Holosystolic</td></tr>
<tr><td>Extra sounds</td><td>± S3</td><td><span class="k">Mid-systolic click</span></td><td>± S4</td></tr>
<tr><td>Apex beat</td><td>Displaced</td><td>Normal</td><td>Triple apex beat</td></tr></table>
<p>HCM appears in all three systolic tables: it can be loudest anywhere, and the <b>triple apex beat</b> plus S4 is its constant clue.</p>
<div class="case"><b>Slide cases:</b> apex → axilla, holosystolic, S3 → <b>MR</b>. Apex, no radiation, mid-systolic click then a late-peaking murmur → <b>MVP</b>.</div>
`},
{t:"Diastolic murmurs and the pericardial rub", lo:[3,4], y:"H", h:`
<p class="why">Only two lesions cause a diastolic murmur in this schema, so location and character settle it quickly.</p>
<table class="tbl"><tr><th>Clue</th><th>Aortic regurgitation</th><th>Mitral stenosis</th></tr>
<tr><td>Location</td><td><b>Border</b></td><td><b>Apex</b></td></tr>
<tr><td>Character</td><td><span class="k">High pitched</span></td><td><span class="k">Rumble</span></td></tr>
<tr><td>Apex beat</td><td>Displaced</td><td>Difficult to palpate</td></tr>
<tr><td>Extra sounds</td><td>± S3</td><td><span class="k">Opening snap</span></td></tr></table>
<div class="case"><b>Slide cases:</b> diastolic, apex, rumble, apex hard to feel, opening snap → <b>MS</b> (little blood reaches the small LV). Diastolic, border, high pitched, displaced apex, S3 → <b>AR</b> (big volume-loaded LV).</div>
<p><b>Pericardial rub</b> (systolic <i>and</i> diastolic): <span class="k">triphasic, scratchy, loudest at the border</span>. It is the one sound in the schema that fills both phases.</p>
`}],
rr:["S1 = mitral and tricuspid closure (MT); S2 = aortic and pulmonary closure (AP).","S3 (Ken-tuc-ky, early diastole) = volume-loaded ventricle: MR, AR. S4 (Ten-nes-see, before S1) = stiff ventricle: AS, HCM.","Murmur = more flow through normal structures or turbulent flow through leaky or tight valves.","Describe by timing, location, intensity (systolic I-VI, diastolic I-IV; IV = thrill) and shape.","Apex beat: 5th ICS midclavicular line, < 2/3 systole, quarter-sized; displaced, sustained, tapping or diffuse is abnormal.","Systolic at border: TR (louder with inspiration, RV heave), VSD (parasternal thrill), HCM (triple apex beat).","Systolic at base: AS (carotids, single S2, sustained apex, S4), ASD (wide fixed S2), HCM.","Systolic at apex: MR (axilla, holosystolic, S3, displaced apex), MVP (mid-systolic click, late peaking), HCM.","Diastolic: AR (border, high pitched, displaced apex, S3) vs MS (apex, rumble, opening snap, apex hard to feel).","Pericardial rub: systolic and diastolic, triphasic, scratchy, loudest at the border."],
cards:[["Which valves close to make S1?","Mitral and tricuspid (MT)."],["Which valves close to make S2?","Aortic and pulmonary (AP)."],["Is systole between S1 and S2 or between S2 and S1?","Between S1 and S2."],["What does an S3 indicate?","A volume-loaded ventricle."],["What does an S4 indicate?","A stiff, non-compliant ventricle."],["Mnemonic rhythm for S3 and for S4?","S3: Ken-tuc-ky. S4: Ten-nes-see."],["Two physiological bases of a murmur?","Increased flow through normal structures, or turbulent flow through abnormal (leaky or tight) structures."],["Four headings for classifying a murmur?","Timing, location, intensity, shape."],["Which grade first has a palpable thrill?","Grade IV."],["How high do the systolic and diastolic grading scales go?","Systolic I-VI; diastolic I-IV."],["Systolic grade VI means?","Audible with the stethoscope away from the chest."],["How do you feel for a thrill?","With the base of the fingers or the hypothenar eminence."],["Normal apex beat location and duration?","5th intercostal space, midclavicular line; lasts less than 2/3 of systole."],["Two causes of an RV heave on the slides?","RV enlargement and left atrial enlargement."],["Systolic murmur at the border that increases with inspiration, RV heave?","Tricuspid regurgitation."],["Systolic murmur at the border, no change with inspiration, parasternal thrill?","Ventricular septal defect."],["Palpation clue for hypertrophic cardiomyopathy?","Triple apex beat."],["Systolic murmur at the base radiating to the carotids, single S2, S4, sustained apex?","Aortic stenosis."],["Systolic murmur at the base with a wide, fixed split S2?","Atrial septal defect."],["Systolic murmur at the apex radiating to the axilla, holosystolic, S3?","Mitral regurgitation."],["Mid-systolic click followed by a late-peaking apical murmur?","Mitral valve prolapse."],["Diastolic rumble at the apex with an opening snap?","Mitral stenosis."],["Why is the apex beat hard to feel in mitral stenosis?","Little blood enters the LV, so it is small and underfilled."],["High-pitched diastolic murmur at the border with a displaced apex and S3?","Aortic regurgitation."],["Which sound is triphasic, scratchy and heard in both systole and diastole?","Pericardial rub."],["Which two lesions are the diastolic murmurs in the schema?","Aortic regurgitation and mitral stenosis."]]}
]},
{name:"2 · The four valve lesions and their repair", lectures:[
{id:"c3-as", title:"Aortic Stenosis", who:"Dr. De", y:3, mins:15,
big:"A narrowed aortic valve makes the LV push against a fixed obstruction: the LV thickens to cope, the patient stays well for years, and once angina, syncope or dyspnea appears survival falls fast unless the valve is replaced.",
los:["Understand the clinical presentation of aortic stenosis (AS)","Examine how to diagnose AS","Explore the symptoms of AS with understanding of when patients need surgery"],
secs:[
{t:"What stenosis does to the LV", lo:[1], y:"H", h:`
<p class="why">Every sign and symptom of AS follows from one problem: a pressure load on the LV and the hypertrophy it causes.</p>
<ul><li>The normal aortic valve has <b>three cusps</b> and takes a large pressure every beat, so it suffers a lot of wear and tear.</li>
<li><b>Aortic sclerosis</b> = thickening or calcification of the valve <b>without obstruction</b> to flow; it rises with age (almost 50% of people over 85).</li>
<li>Normally there is only a very small gradient between LV and aorta in systole. In AS, ejection is obstructed, so a <span class="k">pressure gradient from LV to aorta</span> appears. Its size depends on the <b>severity of stenosis</b> and the <b>flow across the valve</b> (cardiac output).</li>
<li>Result: <span class="k">increased afterload</span> on the LV (a pressure load, not a volume load).</li></ul>
<div class="box"><b>Laplace:</b> wall tension = (pressure × radius) / (2 × wall thickness). Higher LV pressure raises tension, so the wall thickens to bring it back down.</div>
<div class="cmp"><div><h5>Compensatory LVH: good</h5><ul><li>Keeps wall stress (afterload) near normal</li><li>Contractility is maintained until late</li></ul></div><div><h5>Compensatory LVH: bad</h5><ul><li>↓ LV compliance (stiff: S4)</li><li>↑ oxygen demand</li><li>↓ coronary blood flow</li></ul></div></div>
`},
{t:"Causes: calcific and bicuspid", lo:[1], y:"M", h:`
<p class="why">Age at presentation points to the cause: an older patient has calcific AS, a middle-aged man often has a bicuspid valve.</p>
<div class="cmp"><div><h5>Degenerative (calcific)</h5><ul><li>Cause unclear ("wear and tear")</li><li><span class="k">Pathophysiology similar to atherosclerosis</span>, with calcium deposition</li><li>Presents late: <b>60s to 80s</b></li><li>Genetic markers are being identified</li><li>Treatments aimed at atherosclerotic regression have <b>not</b> helped</li></ul></div><div><h5>Congenital (bicuspid)</h5><ul><li><span class="k">1% of the population</span>; male preponderance</li><li>Presents in the <b>40s and 50s</b></li><li>1/3 AS, 1/3 AR, 1/3 clinically insignificant</li><li>Abnormal aorta: dilated, intrinsic defect in the media</li><li>Two fibrosed, calcified cusps with a slit-like orifice</li></ul></div></div>
`},
{t:"Clinical findings", lo:[1,2], y:"H", h:`
<p class="why">The exam can tell you not just that AS is present but roughly how severe it is.</p>
<ul><li><b>Systolic</b> ejection murmur at the base, radiating to the carotids. <span class="k">The later the murmur peaks, the more severe the stenosis</span>; loudness is not the severity marker.</li>
<li><b>S2:</b> as the valve stiffens, the aortic component (A2) gets softer and later, so S2 becomes soft or <b>single</b>.</li>
<li><span class="k">Pulsus parvus et tardus</span>: a small, delayed carotid pulse.</li>
<li><b>LV heave</b> (sustained apex beat) from hypertrophy.</li>
<li><b>S4</b> from the stiff hypertrophied LV.</li></ul>
<p class="small">The slide's picture shows A2 moving after P2 in severe AS; the slides do not name this or test it further.</p>
`},
{t:"Diagnosis and grading severity", lo:[2], y:"H", h:`
<p class="why">Echo numbers decide severity and, with symptoms, timing of surgery.</p>
<ul><li><b>ECG: not diagnostic.</b></li>
<li><span class="k">Echocardiogram is the diagnostic test of choice</span>: valve gradients, valve area, LV function, other valve disease, LVH, aortic root size.</li>
<li>Gradients (peak and mean) come from <b>Doppler</b>: blood velocity through the valve is converted to a pressure gradient. Valve area can come from echo or cardiac catheterization.</li>
<li>Severity is graded by <b>valve area, gradient and symptoms</b>.</li></ul>
<table class="tbl"><tr><th>Severity</th><th>Valve area</th><th>Mean gradient</th></tr>
<tr><td>Normal</td><td>3.0-4.0 cm²</td><td>&lt; 5 mmHg</td></tr>
<tr><td>Mild</td><td>&gt; 1.5 cm²</td><td>&lt; 25 mmHg</td></tr>
<tr><td>Moderate</td><td>1.0-1.5 cm²</td><td>25-40 mmHg</td></tr>
<tr><td>Severe</td><td><span class="k">&lt; 1.0 cm²</span></td><td><span class="k">&gt; 40 mmHg</span></td></tr>
<tr><td>Critical</td><td>&lt; 0.6 cm²</td><td></td></tr></table>
<p>Smaller area and bigger gradient both mean worse stenosis.</p>
`},
{t:"Symptoms and natural history", lo:[3], y:"H", h:`
<p class="why">Symptoms, not the murmur, decide prognosis and surgery: this is the most tested fact of the lecture.</p>
<p>The key to natural history is the <span class="k">presence or absence of symptoms</span>. Classic triad: <b>Angina, Syncope, Dyspnea</b> ("ASD").</p>
<table class="tbl"><tr><th>Symptom</th><th>Why it happens</th><th>50% survival</th></tr>
<tr><td>Angina</td><td>Can occur with normal coronaries: less coronary reserve (LV flow is mostly diastolic), low coronary perfusion pressure from high cavity pressure, long systole, maybe fewer capillaries, high O2 use</td><td><b>5 years</b></td></tr>
<tr><td>Syncope</td><td>Often on exercise: vessels dilate but stroke volume cannot rise, so BP (CO × resistance) falls; sometimes arrhythmia or baroreceptor effects</td><td><b>3 years</b></td></tr>
<tr><td>Dyspnea (CHF)</td><td>Systolic and diastolic dysfunction, pressure overload, less coronary reserve</td><td><span class="k">2 years (worst)</span></td></tr></table>
<ul><li><b>Asymptomatic:</b> survival similar to the general population, &lt; 1% sudden cardiac death.</li>
<li><b>Symptomatic:</b> sudden cardiac death about <b>10% per year</b> with angina, higher with CHF.</li></ul>
`},
{t:"Treatment and valve choice", lo:[3], y:"H", h:`
<p class="why">There is no drug for AS; the only question is when to replace the valve and with what.</p>
<ul><li><b>Asymptomatic AS:</b> follow for symptoms; no clear benefit of medical or surgical treatment.</li>
<li><span class="k">Symptomatic AS: valve replacement is indicated.</span> Survival without surgery drops steeply within 2-3 years.</li></ul>
<div class="cmp"><div><h5>Bioprosthetic valve</h5><ul><li>Porcine cusps or bovine pericardium sewn onto a synthetic frame</li><li><span class="k">Limited lifespan, about 15 years</span></li><li>No long-term anticoagulation</li></ul></div><div><h5>Mechanical valve</h5><ul><li>Long life expectancy</li><li><span class="k">Oral anticoagulation, INR 2-3</span></li></ul></div></div>
<p>Valve choice and TAVI versus surgery are covered in Surgical Management of Valvular Disease.</p>
`}],
rr:["Aortic sclerosis = thickened or calcified valve without obstruction; ~50% over 85.","AS: LV-aorta gradient (depends on severity and flow) → ↑ afterload → compensatory LVH (Laplace).","LVH: normalises wall stress but ↓ compliance, ↑ O2 demand, ↓ coronary flow; contractility kept until late.","Calcific AS: atherosclerosis-like, 60s-80s, therapy aimed at atherosclerotic regression no benefit. Bicuspid: 1%, men, 40s-50s, 1/3 AS, 1/3 AR, 1/3 insignificant, dilated aorta.","Exam: systolic murmur, later peak = more severe; soft or single S2; pulsus parvus et tardus; LV heave; S4.","ECG not diagnostic; echo is the test of choice (Doppler gradients, area, LV function, root).","Severe: area < 1.0 cm², mean gradient > 40 mmHg; critical < 0.6 cm².","Symptoms ASD: 50% survival angina 5 y, syncope 3 y, dyspnea/CHF 2 y.","Asymptomatic: normal survival, < 1% SCD; symptomatic: SCD ~10%/year.","Symptomatic → valve replacement. Bioprosthetic ~15 y, no anticoagulation; mechanical lasts, warfarin INR 2-3."],
cards:[["Define aortic sclerosis.","Thickening or calcification of the aortic valve without obstruction to flow."],["How common is aortic sclerosis over 85?","Almost 50%."],["Two things that determine the LV-aortic gradient in AS?","Severity of stenosis and flow across the valve (cardiac output)."],["Is AS a pressure or volume load on the LV?","Pressure load (increased afterload)."],["State the Laplace relation used for LV wall tension.","Tension = (pressure × radius) / (2 × wall thickness)."],["Three harmful effects of LVH in AS?","Decreased compliance, increased O2 demand, decreased coronary blood flow."],["When does LV contractility fail in AS?","Late in the course."],["Pathophysiology of degenerative AS resembles what?","Atherosclerosis (with calcium deposition)."],["Typical age for calcific vs bicuspid AS?","Calcific 60s-80s; bicuspid 40s-50s."],["Prevalence of bicuspid aortic valve?","About 1% of the population (male preponderance)."],["What happens to bicuspid valves over time?","1/3 AS, 1/3 AR, 1/3 clinically insignificant."],["Aortic abnormality with bicuspid valves?","Dilated aorta with an intrinsic defect of the media."],["Which feature of the AS murmur tracks severity?","How late it peaks (later = more severe), not loudness."],["What is pulsus parvus et tardus?","A small, delayed (slow-rising) pulse, seen in AS."],["Which extra heart sound occurs in AS and why?","S4, from the stiff hypertrophied LV."],["Diagnostic test of choice for AS?","Echocardiogram."],["Is the ECG diagnostic for AS?","No."],["How are AS gradients measured on echo?","Doppler velocities converted to peak and mean gradients."],["Severe AS valve area and mean gradient?","Valve area < 1.0 cm²; mean gradient > 40 mmHg."],["Normal aortic valve area?","3.0-4.0 cm²."],["Critical AS valve area?","< 0.6 cm²."],["Classic AS symptom triad?","Angina, syncope, dyspnea (ASD)."],["Which AS symptom carries the worst prognosis?","Dyspnea (heart failure): 50% survival at 2 years."],["50% survival after angina and after syncope in AS?","Angina 5 years; syncope 3 years."],["Why can AS cause angina with normal coronaries?","Less coronary reserve: high cavity pressure lowers perfusion pressure, long systole shortens diastolic flow, high O2 demand."],["Mechanism of exertional syncope in AS?","Exercise vasodilation without a rise in stroke volume, so BP falls."],["Management of asymptomatic AS?","Follow for symptoms; no clear benefit of medical or surgical treatment."],["Management of symptomatic AS?","Aortic valve replacement."],["Lifespan of a bioprosthetic valve?","About 15 years; no long-term anticoagulation."],["Anticoagulation target for a mechanical valve on the AS slides?","Oral anticoagulation, INR 2-3."]]},

{id:"c3-ar", title:"Aortic Regurgitation", who:"Dr. De", y:3, mins:15,
big:"A leaky aortic valve sends blood back into the LV every diastole: chronically the LV grows big and thick and the pulse pressure widens, staying silent for years, but an acute leak hits a normal-sized LV and floods the lungs.",
los:["Understand different causes of aortic regurgitation (AR)","Examine how to diagnose AR using diagnostic test and physical examination","Explore the symptoms of AR with understanding of when patients need surgery"],
secs:[
{t:"Causes: leaflet or root", lo:[1], y:"H", h:`
<p class="why">The cause decides the operation: a bad leaflet means a new valve, a big root means a valve-sparing repair.</p>
<table class="tbl"><tr><th>Leaflet problem</th><th>Aortic root problem</th></tr>
<tr><td>Calcific degeneration</td><td><span class="k">Degeneration (age related): the most common cause</span></td></tr>
<tr><td>Bicuspid aortic valve</td><td>Hypertension</td></tr>
<tr><td>Endocarditis</td><td>Cystic medial necrosis (Marfan's)</td></tr>
<tr><td>Lupus</td><td>Bicuspid aortic valve aortopathy</td></tr></table>
<ul><li>The commonest leaflet causes are <b>calcific degeneration and bicuspid valve</b>.</li>
<li><span class="k">Root enlargement is the leading cause of AR in the western world leading to aortic valve replacement</span>; Marfan's is also common.</li>
<li><b>Annulo-aortic ectasia:</b> the root and annulus dilate, the three cusps cannot meet to seal, and the valve leaks. Usually idiopathic, sometimes linked to chronic hypertension.</li></ul>
`},
{t:"Chronic AR: a volume-loaded LV", lo:[1,3], y:"H", h:`
<p class="why">The wide pulse pressure and the big displaced apex both come from the same to-and-fro flow.</p>
<ol class="steps"><li>The LV empties into the aorta, and blood falls <b>back into the LV</b> in diastole: a <span class="k">volume overload</span>.</li>
<li>The LV dilates, raising wall stress (Laplace), so <b>LVH</b> develops to normalise it: a <b>large cavity with LVH</b>.</li>
<li>Systolic function is <b>well preserved initially</b>.</li>
<li><span class="k">Widened pulse pressure</span>: systolic pressure rises (large stroke volume) and diastolic pressure falls (run-off from the aorta back into the LV).</li>
<li>After a <b>long asymptomatic period</b>, the LV starts to fail and CHF follows.</li></ol>
<div class="cmp"><div><h5>Chronic AR</h5><ul><li>Volume load</li><li>Big LV plus LVH</li></ul></div><div><h5>AS (for contrast)</h5><ul><li>Pressure load</li><li>Thick LV, normal cavity</li></ul></div></div>
`},
{t:"Examining chronic AR", lo:[2], y:"H", h:`
<p class="why">Two findings make the diagnosis at the bedside: a diastolic murmur and the signs of a big LV with a wide pulse pressure.</p>
<ul><li><b>Murmur:</b> <span class="k">diastolic, soft, high pitched</span>, heard best along the <b>3rd intercostal space</b>, at <b>end-expiration with the patient leaning forward</b>.</li>
<li>Leaflet abnormality: loudest <b>left</b> of the sternum; root abnormality: <b>right</b> of the sternum.</li>
<li><span class="k">Length of the murmur correlates with severity; loudness does not.</span></li>
<li><b>Apex displaced</b> down and out (laterally and caudally) by the dilated LV.</li>
<li><b>S4</b> from LVH; <b>S3</b> once in CHF.</li></ul>
<table class="tbl"><tr><th>Wide pulse pressure sign</th><th>What you find</th></tr>
<tr><td>Quincke's</td><td>Capillary pulsations</td></tr>
<tr><td>Muller</td><td>Systolic pulsations of the uvula</td></tr>
<tr><td>Duroziez</td><td>Systolic murmur when the femoral artery is compressed proximally, diastolic murmur when compressed distally</td></tr>
<tr><td>Traube</td><td>Pistol-shot sounds over the femoral artery</td></tr>
<tr><td>Corrigan's</td><td><span class="k">Collapsing pulse</span></td></tr></table>
<p class="warn">When CHF develops the pulse pressure <b>narrows</b> and these signs fade; the length of the murmur stays a good clue to severity.</p>
`},
{t:"Symptoms and tests", lo:[2,3], y:"M", h:`
<p class="why">Symptoms appear late and mark a failing LV, which is why echo surveillance matters.</p>
<ul><li>Long asymptomatic period.</li>
<li><span class="k">Exertional dyspnea and fatigue are early symptoms</span>, as LV systolic function starts to fail.</li>
<li>Then CHF: orthopnea and PND.</li>
<li>Angina can occur (low diastolic pressure and LVH).</li></ul>
<table class="tbl"><tr><th>Test</th><th>Finding</th></tr>
<tr><td>ECG</td><td>LVH (not that helpful)</td></tr>
<tr><td>CXR</td><td>Large LV</td></tr>
<tr><td><b>Echo</b></td><td><span class="k">The diagnostic test</span>: cause, severity, LV response, aortic root size, other valve lesions</td></tr></table>
`},
{t:"When to operate", lo:[3], y:"H", h:`
<p class="why">Waiting for symptoms is too late in AR if the LV is already failing, so numbers trigger surgery in asymptomatic patients.</p>
<ul><li>Management depends on symptoms. Asymptomatic: <b>good prognosis</b>; <span class="k">no medications have been shown to improve survival</span>; endocarditis prophylaxis.</li>
<li><b>Symptomatic patients: surgery.</b></li>
<li>Patients do poorly if operated on once the LV is already failing, so <b>operate in asymptomatic patients</b> if the LV is starting to fail or has dilated significantly:</li></ul>
<div class="box"><span class="k">LVEF &lt; 50%, LVESD 50 mm, LVEDD 65 mm</span> (LV end-systolic and end-diastolic diameters). LVH alone is not one of the triggers.</div>
<div class="cmp"><div><h5>Leaflets are the problem</h5><ul><li>Aortic valve replacement</li></ul></div><div><h5>Root is dilated</h5><ul><li>Aortic valve-sparing operation</li></ul></div></div>
<p>The survival curve on the slides falls with NYHA class: worse symptoms, worse survival.</p>
`},
{t:"Acute AR", lo:[1,2,3], y:"H", h:`
<p class="why">Acute AR looks nothing like chronic AR: no big heart, no wide pulse pressure, maybe no murmur, and it needs emergency surgery.</p>
<ul><li>Causes: <span class="k">endocarditis</span> (e.g. a perforated cusp) and <span class="k">aortic dissection</span>.</li>
<li>Sudden onset <b>dyspnea and hypotension</b>; the murmur is <b>short</b> and may be inaudible.</li></ul>
<ol class="steps"><li>LV is of <b>normal size and compliance</b> (no time to adapt).</li>
<li>The leak causes a sudden rise in <b>LV end-diastolic pressure (LVEDP)</b>.</li>
<li>That pressure passes back to the left atrium and the pulmonary circulation.</li>
<li><span class="k">Pulmonary edema</span>: surgery is usually indicated emergently.</li></ol>
<p class="small">Some student material lists rheumatic fever as a cause of acute AR; this year's slides give only endocarditis and dissection.</p>
`}],
rr:["AR causes: leaflet (calcific, bicuspid, endocarditis, lupus) or root (age-related degeneration, hypertension, Marfan's, bicuspid aortopathy).","Root enlargement is the leading cause of AR leading to AVR in the western world; age-related degeneration is most common.","Chronic AR = volume overload → LV dilation + LVH, preserved systolic function, long asymptomatic period.","Wide pulse pressure: ↑ systolic (large SV), ↓ diastolic (run-off into LV).","Murmur: diastolic, soft, high pitched, 3rd ICS, end-expiration leaning forward; length (not loudness) = severity.","Apex displaced down and out; S4 (LVH), S3 (CHF). Quincke, Muller, Duroziez, Traube, Corrigan (collapsing pulse).","CHF narrows pulse pressure and the peripheral signs fade.","Early symptoms: exertional dyspnea and fatigue. Echo is the diagnostic test; ECG LVH, CXR large LV.","No drug improves survival. Operate if symptomatic, or asymptomatic with LVEF < 50%, LVESD 50 mm, LVEDD 65 mm.","Leaflet → AVR; root → valve-sparing. Acute AR (endocarditis, dissection): normal LV, ↑ LVEDP, pulmonary edema, emergent surgery."],
cards:[["Two broad mechanisms of AR?","A leaflet problem or dilatation of the aortic root."],["Four leaflet causes of AR?","Calcific degeneration, bicuspid valve, endocarditis, lupus."],["Four root causes of AR?","Age-related degeneration, hypertension, cystic medial necrosis (Marfan's), bicuspid aortopathy."],["Most common cause of root enlargement?","Age-related (degenerative) enlargement of the aorta."],["What is annulo-aortic ectasia?","Dilation of the aortic root and annulus so the cusps cannot seal; usually idiopathic, sometimes with chronic hypertension."],["Is chronic AR a pressure or volume load?","Volume overload of the LV."],["Why does pulse pressure widen in chronic AR?","Systolic rises from the large stroke volume; diastolic falls from run-off back into the LV."],["Where and how is the AR murmur heard best?","Along the 3rd intercostal space, end-expiration, patient leaning forward."],["AR murmur right of the sternum suggests?","A root abnormality (left of the sternum suggests a leaflet problem)."],["Which feature of the AR murmur tracks severity?","Its length, not its loudness."],["Where is the apex in chronic AR?","Displaced down and out (laterally and caudally)."],["When does S3 appear in AR?","When the patient is in CHF (S4 reflects LVH)."],["Quincke's sign?","Capillary pulsations."],["Muller sign?","Systolic pulsations of the uvula."],["Duroziez sign?","Systolic murmur with proximal femoral compression, diastolic murmur with distal compression."],["Traube sign?","Pistol-shot sounds over the femoral artery."],["Corrigan's sign?","Collapsing pulse."],["What happens to AR exam signs when CHF develops?","Pulse pressure narrows and the signs start to disappear."],["Early symptoms of chronic AR?","Exertional dyspnea and fatigue."],["Why can AR cause angina?","Low diastolic pressure and LVH."],["Diagnostic test for AR?","Echocardiogram (cause, severity, LV response, root size, other valves)."],["Do any medications improve survival in AR?","No."],["Three numbers that trigger surgery in asymptomatic AR?","LVEF < 50%, LVESD 50 mm, LVEDD 65 mm."],["Is LVH alone an indication for AR surgery?","No."],["Operation for AR from a dilated root?","Aortic valve-sparing operation."],["Two causes of acute AR?","Endocarditis and aortic dissection."],["Presentation of acute AR?","Sudden dyspnea, hypotension, short or inaudible murmur."],["Why does acute AR cause pulmonary edema?","The normal-sized LV cannot accommodate the leak, so LVEDP rises and is transmitted to the LA and lungs."],["Urgency of surgery in acute AR?","Usually emergent."]]},

{id:"c3-ms", title:"Mitral Stenosis", who:"Dr. Thain", y:3, mins:30,
big:"Mitral stenosis is almost always the late scar of rheumatic fever: the tight valve dams blood in a big left atrium (AF, clot, stroke) and backs pressure into the lungs and right heart, while the small LV starves of filling.",
los:["List the common causes of mitral stenosis","Describe the pathophysiology of rheumatic heart disease","Describe the diagnosis of acute rheumatic fever","Describe the hemodynamic consequences of mitral stenosis","List and explain the symptoms of patients with mitral valve stenosis","List and explain the physical signs in patients with mitral valve stenosis","Describe the investigation of patients with mitral valve disease","Describe the medical options for treatment in mitral valve stenosis","Describe the non-medical / surgical options for treatment in mitral valve stenosis"],
secs:[
{t:"Causes of mitral stenosis", lo:[1], y:"H", h:`
<p class="why">Ask "rheumatic or not?" first: it decides whether balloon valvuloplasty is even possible.</p>
<ul><li><span class="k">Rheumatic fever / rheumatic heart disease: the cause in 99% of cases</span></li>
<li>Calcification of the mitral annulus (<b>mitral annular calcification, MAC</b>) or of the leaflets</li>
<li><b>Radiation-induced</b> valve disease (a late problem in survivors of Hodgkin's lymphoma)</li>
<li>Congenital mitral stenosis; others very rare</li></ul>
<div class="cmp"><div><h5>Developing world</h5><ul><li><b>Very common</b></li><li>Short asymptomatic period between rheumatic fever and symptomatic MS</li></ul></div><div><h5>Western world (Canada)</h5><ul><li><span class="k">Relatively uncommon</span></li><li>Long asymptomatic period (about 15 years) before valve disease shows</li></ul></div></div>
`},
{t:"Rheumatic fever: pathogenesis and Jones criteria", lo:[2,3], y:"H", h:`
<p class="why">Rheumatic fever is an immune mistake, and its diagnosis is a criteria count you are expected to know.</p>
<ul><li>Trigger: <span class="k">group A streptococcal pharyngitis</span>.</li>
<li>Mechanism: <span class="k">autoimmune, by molecular mimicry</span>: antistreptococcal antibodies cross-react with the heart, causing valve vegetations (valvulitis), myocardial Aschoff bodies and fibrinous pericarditis.</li>
<li>Female preponderance.</li></ul>
<table class="tbl"><tr><th>Major criteria (how often)</th><th>Minor criteria</th></tr>
<tr><td>Arthritis, usually migratory (60-80%)</td><td>Arthralgia</td></tr>
<tr><td>Carditis / valvulitis (50-80%)</td><td>Fever</td></tr>
<tr><td>CNS involvement, e.g. Sydenham chorea (10-30%)</td><td>Elevated acute phase reactants (ESR, CRP)</td></tr>
<tr><td>Subcutaneous nodules (0-10%)</td><td>Prolonged PR interval on ECG</td></tr>
<tr><td>Erythema marginatum (&lt; 6%)</td><td></td></tr></table>
<div class="box"><b>Revised Jones criteria:</b> recent streptococcal pharyngitis (usually within 2-4 weeks) <b>plus</b> <span class="k">2 major, or 1 major and 2 minor</span>. Fever and arthralgia are minor; the rash (erythema marginatum) is major but rare.</div>
<p><b>Chronic rheumatic MS pathology:</b> <span class="k">fusion of the leaflet commissures</span>; thickening, fibrosis and calcification of the cusps; thickening, fusion and shortening of the chordae tendineae.</p>
<p><b>Rheumatic valve pattern:</b> 25% MS only, 40% MS plus MR, 35% multivalvular. Mitral ≫ aortic ≫ tricuspid &gt; pulmonic.</p>
`},
{t:"Hemodynamics of mitral stenosis", lo:[4], y:"H", h:`
<p class="why">Each symptom and sign is a consequence upstream (left atrium, lungs, right heart) or downstream (small LV, low output) of the tight valve.</p>
<table class="tbl"><tr><th>Where</th><th>What happens</th></tr>
<tr><td>Left atrium</td><td><span class="k">Dilated, with slow swirling, hypercoagulable blood</span> (seen on echo as spontaneous contrast, LASEC) and <b>thrombus in the left atrial appendage</b></td></tr>
<tr><td>Valve</td><td>Thickened leaflets, shortened fused chordae, high-velocity jet through the narrow orifice</td></tr>
<tr><td>Lungs</td><td>Distended pulmonary veins with increased pressure → pulmonary hypertension</td></tr>
<tr><td>Right heart</td><td>RV hypertrophy from pulmonary hypertension; RA enlargement from secondary tricuspid regurgitation</td></tr>
<tr><td>Left ventricle</td><td><span class="k">Small, underfilled</span>, reduced compliance → <b>reduced systemic cardiac output</b></td></tr></table>
<p class="warn">Key point: MS is a <span class="k">risk factor for stroke</span> through left atrial appendage thrombus. MS does <b>not</b> cause LV hypertrophy or LV failure; the LV is the victim of underfilling.</p>
`},
{t:"Symptoms", lo:[5], y:"H", h:`
<p class="why">MS can creep in as tiredness, or declare itself when the body suddenly needs more cardiac output.</p>
<ul><li><span class="k">Exertional dyspnea: the most common symptom</span> (low cardiac output plus high pulmonary pressures); fatigue.</li>
<li>Left heart failure: PND and orthopnea.</li>
<li><b>Hemoptysis:</b> rupture of thin-walled, dilated bronchial veins.</li>
<li>Right heart failure: ascites, peripheral edema.</li>
<li>Chest pain: RVH and pulmonary hypertension.</li>
<li><b>Hoarseness:</b> compression of the left recurrent laryngeal nerve (by the big left atrium).</li></ul>
<div class="box"><b>High-output states unmask MS:</b> <span class="k">pregnancy, anemia, hyperthyroidism, fever</span>. They raise cardiac output and heart rate, and a faster heart shortens the diastolic time the LV needs to fill across the tight valve.</div>
<p>MS can present non-specifically (lethargy, fatigue) or with classic heart failure, and it can give right heart signs even though the valve is on the left.</p>
`},
{t:"Physical signs", lo:[6], y:"H", h:`
<p class="why">Put the signs together and MS is a bedside diagnosis: AF, malar flush, loud S1, loud P2 and a diastolic rumble.</p>
<ul><li>Pulse: <span class="k">atrial fibrillation</span> (dilated LA).</li>
<li><b>Malar flush:</b> rosy cheeks from cutaneous vasodilatation.</li>
<li>Left heart failure (pulmonary congestion, poor output) and right heart failure (<b>high JVP</b>, significant TR, peripheral edema, ascites).</li>
<li><b>S1 loud</b> early, while the valve is still mobile; it softens as the valve stiffens.</li>
<li><b>S2 louder</b> (loud P2) once pulmonary hypertension develops.</li>
<li><span class="k">Diastolic murmur</span>: a low rumble at the apex with an opening snap; the apex beat is hard to feel (small LV).</li></ul>
`},
{t:"Investigations", lo:[7], y:"H", h:`
<p class="why">The CXR and ECG give clues, but only echo shows the valve and grades it.</p>
<ul><li><b>ECG:</b> left atrial enlargement, atrial fibrillation.</li>
<li><b>CXR (very helpful):</b> left atrial enlargement with a <span class="k">double density (double border) sign</span>, straightening of the left heart border, splaying of the carina (elevated left main bronchus), RV enlargement.</li>
<li><span class="k">Transthoracic echo: the test of choice</span>. It shows valve morphology, function (stenosis, regurgitation or both), severity, effects on other structures (LA size, pulmonary pressure, RV size and function) and the likely cause (rheumatic vs calcific).</li></ul>
<table class="tbl"><tr><th>Echo severity</th><th>Mild</th><th>Moderate</th><th>Severe</th></tr>
<tr><td>Valve area (specific)</td><td>&gt; 1.5 cm²</td><td>1.0-1.5 cm²</td><td><span class="k">&lt; 1.0 cm²</span></td></tr>
<tr><td>Mean gradient (supportive)</td><td>&lt; 5 mmHg</td><td>5-10 mmHg</td><td>&gt; 10 mmHg</td></tr>
<tr><td>PA pressure (supportive)</td><td>&lt; 30 mmHg</td><td>30-50 mmHg</td><td>&gt; 50 mmHg</td></tr></table>
<p class="small">Mitral gradients are much smaller than aortic ones: a mean gradient over 10 mmHg is already severe MS, against over 40 mmHg for AS.</p>
`},
{t:"Treatment", lo:[8,9], y:"H", h:`
<p class="why">Drugs only relieve congestion, control rate and prevent clots; the valve itself needs a balloon or surgery.</p>
<table class="tbl"><tr><th>Rhythm</th><th>Medical therapy</th></tr>
<tr><td>Normal sinus rhythm</td><td><span class="k">Salt restriction and diuretics</span> if there is pulmonary congestion</td></tr>
<tr><td>Atrial fibrillation</td><td><span class="k">Beta blockers</span> to slow the rate and lengthen diastolic filling; <span class="k">anticoagulate</span></td></tr></table>
<p><b>Intervention</b> (percutaneous or surgical) is indicated for <span class="k">severe mitral stenosis with symptoms</span>.</p>
<div class="cmp"><div><h5>Percutaneous mitral balloon valvuloplasty</h5><ul><li><span class="k">Only for rheumatic MS</span>: severe, with less than moderate MR</li><li>Delays or may avoid surgery</li><li>Contraindications: <b>left atrial thrombus</b>, <b>significant MR</b></li></ul></div><div><h5>Surgery</h5><ul><li>Mitral valve replacement: mechanical or bioprosthetic</li><li><b>MAZE</b> procedure to restore and keep sinus rhythm</li><li>Left atrial appendectomy</li></ul></div></div>
<table class="tbl"><tr><th>Favours a mechanical valve</th><th>Favours a bioprosthetic valve</th></tr>
<tr><td>Young age</td><td>Older age or reduced life expectancy</td></tr>
<tr><td>Another reason for anticoagulation (e.g. AF)</td><td>Avoiding anticoagulation; history of bleeding problems</td></tr></table>
`}],
rr:["MS: rheumatic in 99%; others MAC, leaflet calcification, radiation (Hodgkin's survivors), congenital.","Rare in Canada (long ~15 y latency), common in the developing world (short latency); female preponderance.","Rheumatic fever: group A strep pharyngitis → molecular mimicry → valvulitis, Aschoff bodies, pericarditis.","Jones: recent strep (2-4 weeks) + 2 major or 1 major + 2 minor. Major: migratory arthritis, carditis, chorea, nodules, erythema marginatum. Minor: arthralgia, fever, ESR/CRP, long PR.","Pathology: commissural fusion, thick calcified cusps, short fused chordae. 25% MS, 40% MS+MR, 35% multivalve; mitral ≫ aortic.","Hemodynamics: big LA (AF, LAA thrombus, stroke) → pulmonary hypertension → RVH, TR; small LV, low CO.","Symptoms: exertional dyspnea most common; hemoptysis, hoarseness, right HF; unmasked by pregnancy, anemia, hyperthyroidism, fever.","Signs: AF, malar flush, loud S1 (fades), loud P2, diastolic rumble with opening snap.","CXR: double density, straight left heart border, splayed carina. TTE is the test of choice; severe = area < 1.0 cm², gradient > 10, PA > 50.","Rx: diuretics/salt (sinus); beta blocker + anticoagulation (AF). Severe symptomatic: balloon valvuloplasty (rheumatic, no LA clot, < moderate MR) or MVR ± MAZE, LAA removal."],
cards:[["Most common cause of mitral stenosis?","Rheumatic heart disease (99% of cases)."],["Name three non-rheumatic causes of MS.","Mitral annular calcification, leaflet calcification, radiation (e.g. after Hodgkin's lymphoma), congenital."],["Is MS common in Canada?","No, it is relatively uncommon in the western world."],["Latency between rheumatic fever and MS in the western world?","About 15 years."],["Organism behind rheumatic fever?","Group A streptococcus (pharyngitis)."],["Mechanism of rheumatic heart disease?","Autoimmune cross-reaction (molecular mimicry) between antistreptococcal antibodies and the heart."],["Five major Jones criteria?","Migratory arthritis, carditis/valvulitis, CNS involvement (Sydenham chorea), subcutaneous nodules, erythema marginatum."],["Four minor Jones criteria?","Arthralgia, fever, elevated ESR/CRP, prolonged PR interval."],["Jones criteria combination for diagnosis?","Recent strep pharyngitis plus 2 major, or 1 major and 2 minor."],["Is fever a major Jones criterion?","No, it is minor."],["How common is erythema marginatum?","Under 6% of cases."],["Classic pathological change in rheumatic MS?","Fusion of the leaflet commissures (with thickening, calcification and fused, shortened chordae)."],["Order of valve involvement in rheumatic disease?","Mitral ≫ aortic ≫ tricuspid > pulmonic."],["Why is MS a stroke risk?","Dilated LA with stagnant blood (and often AF) forms left atrial appendage thrombus that can embolise."],["Does MS cause LV hypertrophy?","No; the LV is small and underfilled."],["Most common symptom of MS?","Exertional dyspnea."],["Cause of hemoptysis in MS?","Rupture of thin-walled dilated bronchial veins."],["Cause of hoarseness in MS?","Compression of the left recurrent laryngeal nerve."],["Four high-output states that unmask MS?","Pregnancy, anemia, hyperthyroidism, fever."],["What is malar flush?","Rosy cheeks from cutaneous vasodilatation."],["How does S1 change over time in MS?","Loud early while the valve is mobile; softens as it stiffens."],["Why is P2 loud in MS?","Pulmonary hypertension."],["Three CXR signs of left atrial enlargement in MS?","Double density sign, straightening of the left heart border, splaying of the carina."],["Test of choice for MS?","Transthoracic echocardiography."],["Severe MS by valve area?","< 1.0 cm²."],["Severe MS mean gradient and PA pressure?","Mean gradient > 10 mmHg; PA pressure > 50 mmHg."],["Medical therapy for MS in sinus rhythm?","Salt restriction and diuretics if congested."],["Why beta blockers in MS with AF?","Slow the rate to lengthen diastolic filling time."],["Indication for valve intervention in MS?","Severe MS with symptoms."],["Which MS can get balloon valvuloplasty?","Severe rheumatic MS with less than moderate MR."],["Two contraindications to balloon valvuloplasty?","Left atrial thrombus and significant mitral regurgitation."],["What is the MAZE procedure for?","Restoring and maintaining sinus rhythm."],["Two factors favouring a mechanical valve?","Young age; another indication for anticoagulation (e.g. AF)."],["Three factors favouring a bioprosthetic valve?","Older age or reduced life expectancy, avoiding anticoagulation, history of bleeding."]]},

{id:"c3-mr", title:"Mitral Regurgitation", who:"Dr. Mathew", y:3, mins:35,
big:"A leaky mitral valve lets the LV eject backward into the low-pressure left atrium: chronically the LA and LV enlarge quietly until the LV fails, but an acute leak (ruptured papillary muscle or chordae) floods the lungs at once; repair beats replacement when anatomy allows.",
los:["Identify the normal anatomy of the mitral valve","Explain how changes to the mitral valve and surrounding structures can lead to mitral regurgitation","Identify the presenting clinical signs and symptoms of a patient with mitral regurgitation","Understand physical exam findings in patients with acute and chronic mitral regurgitation","Order appropriate investigations for a patient with suspected mitral regurgitation","Identify appropriate medical therapy for a patient with mitral regurgitation","Understand the indications for mitral valve intervention, and refer patients appropriately"],
secs:[
{t:"Mitral valve anatomy", lo:[1], y:"M", h:`
<p class="why">MR can come from any part of the apparatus, so the parts list is your differential.</p>
<ul><li><b>Mitral annulus</b> (fibrous ring), <b>leaflets</b> (anterior; posterior with 3 lobes, P1-P3), <b>chordae tendineae</b>, <b>papillary muscles</b> (anterolateral and posteromedial).</li>
<li>The anatomy of the <span class="k">left atrium and left ventricle also affects valve function</span>. (The moderator band is in the RV and is not part of it.)</li></ul>
`},
{t:"Pathophysiology and classification", lo:[2], y:"H", h:`
<p class="why">Whether the LA has had time to stretch decides whether MR is silent or an emergency.</p>
<ol class="steps"><li>In systole the LV ejects into <b>both the aorta and the left atrium</b>, a low-pressure chamber.</li>
<li>That blood returns to the LV, so the <b>LV dilates</b> over time (volume load). LV systolic function is maintained at first, then fails.</li>
<li>LA pressure rises and passes back to the lungs; <span class="k">how fast pulmonary pressure rises depends on LA compliance</span> (acute vs chronic). Pulmonary hypertension eventually develops.</li></ol>
<div class="cmp"><div><h5>Primary MR</h5><ul><li><span class="k">Intrinsic valve pathology</span> (e.g. prolapse, endocarditis, rheumatic)</li></ul></div><div><h5>Secondary MR</h5><ul><li><span class="k">A normal valve distorted</span> by dilatation or dysfunction of the ventricle or atrium</li></ul></div></div>
<p>MR is also classed as <b>acute or chronic</b>.</p>
`},
{t:"Causes of acute and chronic MR", lo:[2], y:"H", h:`
<p class="why">Acute MR has a short list of mechanical failures; chronic MR is usually a floppy valve.</p>
<div class="cmp"><div><h5>Acute MR</h5><ul><li><span class="k">Ischemic papillary muscle dysfunction or rupture</span> (after MI)</li><li>Infective endocarditis with ruptured chordae</li><li>Acute rheumatic fever</li><li>Myxomatous rupture of the chordae</li><li>Acute LV dilation (myocarditis, ischemia)</li><li>Mechanical failure of a prosthetic mitral valve</li></ul></div><div><h5>Chronic MR</h5><ul><li><span class="k">Mitral valve prolapse (myxomatous mitral valve disease)</span></li><li>Infective endocarditis</li><li>Rheumatic mitral valve disease</li><li>Cardiomyopathy</li><li>Ischemic heart disease</li></ul></div></div>
<p><b>Myxomatous valve:</b> leaflets thickened but soft and pliable, redundant and "hooded", billowing up into the LA; chordae elongated and thin. Function: upward <b>prolapse</b> ± regurgitation. Histology: myxomatous degeneration.</p>
`},
{t:"Presentation: acute vs chronic", lo:[3,4], y:"H", h:`
<p class="why">Symptoms come from low forward output plus high pulmonary pressure; their speed tells you which kind of MR you face.</p>
<div class="cmp"><div><h5>Acute MR</h5><ul><li>↓ stroke volume, <span class="k">marked ↑ LA pressure</span></li><li><b>Pulmonary edema</b></li><li>Sudden dyspnea, hypotension, heart failure or cardiogenic shock</li></ul></div><div><h5>Chronic MR</h5><ul><li>Initially asymptomatic; slow onset</li><li>Dyspnea, fatigue, orthopnea, palpitations (AF)</li></ul></div></div>
`},
{t:"Physical exam", lo:[4], y:"H", h:`
<p class="why">The MR murmur and its company (normal carotid, S3, displaced apex) separate it from AS and from tricuspid lesions.</p>
<ul><li><span class="k">Holosystolic (pansystolic), high-pitched, blowing murmur, best at the apex</span>, radiating to the axilla.</li>
<li>Accentuated with the patient in the <span class="k">left lateral decubitus</span> position.</li>
<li>In <b>acute MR it may be soft or inaudible</b>: LV and LA pressures equalise quickly.</li>
<li><span class="k">Carotid upstroke normal</span> (vs aortic stenosis).</li>
<li><b>Loud P2</b> (pulmonary hypertension); <b>S3</b> (rapid filling of the LV in diastole).</li>
<li>Apical impulse enlarged, sustained or displaced with LV dilatation; a diffuse precordial lift can occur in severe MR from LA enlargement.</li></ul>
`},
{t:"Investigations", lo:[5], y:"H", h:`
<p class="why">Echo makes the diagnosis and also measures what decides surgery: severity, LV size and function.</p>
<table class="tbl"><tr><th>Test</th><th>Finding</th></tr>
<tr><td>ECG</td><td>Non-specific: left atrial enlargement, atrial fibrillation</td></tr>
<tr><td>CXR</td><td>Cardiomegaly, LA enlargement; <b>pulmonary edema in acute MR</b></td></tr>
<tr><td><b>Echocardiogram</b></td><td><span class="k">Diagnostic</span>: cause, severity, LV size and systolic function, LA size, pulmonary pressures, RV size and function</td></tr></table>
`},
{t:"Management and indications for surgery", lo:[6,7], y:"H", h:`
<p class="why">Drugs do little; the skill is sending the patient for surgery before the LV fails.</p>
<p><b>Medical therapy is limited:</b> diuresis for volume overload; blood pressure control; in AF, <span class="k">anticoagulate and control rate</span>; endocarditis prophylaxis.</p>
<table class="tbl"><tr><th>Mitral valve surgery</th></tr>
<tr><td><span class="k">Recommended: symptomatic chronic severe primary MR</span></td></tr>
<tr><td>Recommended: asymptomatic chronic severe primary MR with <b>mild or moderate</b> LV dysfunction</td></tr>
<tr><td><span class="k">Generally not favourable once LV dysfunction is severe</span></td></tr>
<tr><td>Mitral valve <b>repair is favoured over replacement</b> when anatomy is suitable</td></tr></table>
<p>The slides' survival curves fall with ejection fraction (EF ≥ 60% best, &lt; 50% worst), which is why surgery should come before the LV fails.</p>
<div class="cmp"><div><h5>Why repair</h5><ul><li>Avoids a prosthetic valve</li><li>No anticoagulation</li><li>Less endocarditis</li></ul></div><div><h5>Transcatheter repair (MitraClip)</h5><ul><li>Surgical repair remains the procedure of choice if suitable</li><li><span class="k">MitraClip when surgical risk is too high</span> and valve anatomy is favourable</li><li>Growing trial evidence (Everest II, COAPT)</li></ul></div></div>
`}],
rr:["Mitral apparatus: annulus, anterior and posterior (3-lobed) leaflets, chordae, papillary muscles; LA and LV shape matter too.","MR: LV ejects into aorta and low-pressure LA → LV dilates; systolic function kept, then fails; LA pressure → pulmonary hypertension.","Rise in pulmonary pressure depends on LA compliance (acute vs chronic).","Primary = intrinsic valve disease; secondary = normal valve distorted by LV or LA dilatation.","Acute causes: papillary muscle rupture (MI), endocarditis with chordal rupture, acute rheumatic fever, myxomatous chordal rupture, acute LV dilation, prosthetic failure.","Chronic causes: MVP (myxomatous), endocarditis, rheumatic, cardiomyopathy, ischemic disease.","Acute: ↓ SV, marked ↑ LAP, pulmonary edema, shock. Chronic: slow dyspnea, fatigue, orthopnea, palpitations.","Murmur: holosystolic, high-pitched, blowing, apex, left lateral decubitus; soft in acute MR. Normal carotid upstroke, loud P2, S3, displaced apex.","ECG LAE/AF; CXR cardiomegaly (edema if acute); echo is diagnostic.","Rx: diuretics, BP control, AF anticoagulation + rate control. Surgery for symptomatic severe primary MR, or asymptomatic with mild-moderate LV dysfunction; not once LV dysfunction is severe; repair > replacement; MitraClip if surgical risk too high."],
cards:[["Four components of the mitral valve apparatus?","Annulus, leaflets, chordae tendineae, papillary muscles."],["How many lobes does the posterior mitral leaflet have?","Three."],["Which structure listed with the valve does not affect mitral function?","The moderator band (it is in the RV)."],["Why does the LV dilate in chronic MR?","The regurgitant blood returns to the LV each beat (volume overload)."],["What determines how fast pulmonary pressure rises in MR?","Left atrial compliance (acute vs chronic)."],["Define primary MR.","MR from intrinsic valve pathology."],["Define secondary MR.","Distortion of a normal valve by dilatation or impairment of the ventricle or atrium."],["Classic cause of acute MR after an MI?","Ischemic papillary muscle dysfunction or rupture."],["Most common chronic MR cause on the slides?","Mitral valve prolapse (myxomatous mitral valve disease)."],["Describe a myxomatous mitral valve.","Thickened but soft redundant leaflets that hood and billow into the LA, with long thin chordae."],["Presentation of acute MR?","Sudden dyspnea, hypotension, pulmonary edema, heart failure or cardiogenic shock."],["Symptoms of chronic MR?","Initially none; then dyspnea, fatigue, orthopnea, palpitations."],["Does LA pressure rise or fall in MR?","Rise."],["Describe the MR murmur.","Holosystolic, high-pitched, blowing, best at the apex, radiating to the axilla."],["Position that accentuates the MR murmur?","Left lateral decubitus."],["Why may the murmur be soft in acute MR?","LV and LA pressures equalise."],["Carotid upstroke in MR vs AS?","Normal in MR; small and delayed in AS."],["Why is there an S3 in MR?","Rapid filling of the LV in diastole."],["Cause of a diffuse precordial lift in severe MR?","Left atrial enlargement."],["ECG findings in MR?","Non-specific: left atrial enlargement, atrial fibrillation."],["CXR finding special to acute MR?","Pulmonary edema."],["Diagnostic test of choice for MR?","Echocardiogram."],["Four elements of medical therapy for MR?","Diuresis, BP control, anticoagulation and rate control for AF, endocarditis prophylaxis."],["Two recommended indications for MV surgery in chronic severe primary MR?","Symptoms; or no symptoms with mild or moderate LV dysfunction."],["Is surgery favourable once LV dysfunction is severe?","No, generally not."],["Repair or replacement for MR when anatomy is suitable?","Repair."],["Three advantages of mitral repair?","No prosthesis, no anticoagulation, less endocarditis."],["When is MitraClip used?","Surgical risk too high and favourable valve anatomy."],["Treatment of choice for severe symptomatic MR with normal LV and suitable anatomy?","Surgical mitral valve repair."]]},

{id:"c3-valvesurg", title:"Surgical Management of Valvular Disease", who:"Dr. Nagpal", y:2, mins:50,
big:"Severe symptomatic AS has no medical treatment and needs a new valve (surgical or transcatheter), while a leaky myxomatous mitral valve should be repaired early; when a valve must be replaced, the choice of prosthesis trades durability against lifelong anticoagulation.",
los:["Review epidemiology and pathophysiology of AS","Demonstrate an understanding of management of severe AS","Discuss treatment options for AS","Review epidemiology and pathophysiology of MR","Demonstrate an understanding of management of severe MR","Discuss treatment options for MR","Understand indications and advantages of valve repair","Review prosthetic options for valve replacement","Discuss treatment options (choosing a prosthesis)"],
secs:[
{t:"Severe AS: why and when to intervene", lo:[1,2], y:"H", h:`
<p class="why">The natural history numbers are the reason every symptomatic patient with severe AS is offered a valve.</p>
<ul><li><span class="k">AS is the most common acquired heart valve disease</span>: obstruction from LV to aorta causing angina, syncope, heart failure and sudden cardiac death.</li>
<li>Pressure overload → LVH → myocardial mass outgrows its O2 supply → <b>ischemia</b>.</li>
<li>Mean survival after symptom onset: <span class="k">angina 5 years, syncope 3 years, CHF 2 years</span>. The slide also gives overall survival of 75% at 3 years; with AVR, survival returns to that of the age-matched general population.</li></ul>
<div class="box"><b>Medical therapy?</b> None. <span class="k">Severe AS = aortic valve intervention.</span></div>
<table class="tbl"><tr><th>Indications for intervention</th></tr>
<tr><td>Severe AS with <b>any symptoms</b> (angina, syncope, dyspnea)</td></tr>
<tr><td>Asymptomatic severe AS with <b>signs of LV compromise</b></td></tr></table>
`},
{t:"SAVR versus TAVI", lo:[3], y:"H", h:`
<p class="why">Two ways to replace the aortic valve; the patient's age and surgical risk pick between them.</p>
<div class="cmp"><div><h5>Surgical AVR (SAVR)</h5><ul><li>Median sternotomy, cardiopulmonary bypass, cardioplegic arrest, sutured anastomosis</li><li>Mortality risk <b>1-2%</b>; 4-5 days in hospital; 1 month recovery</li><li>Dramatic improvement in quality of life (symptoms resolve) and long-term survival</li></ul></div><div><h5>Transcatheter AVI (TAVI)</h5><ul><li>Femoral arterial (or alternative) access</li><li>Fluoroscopic and echo guidance</li><li><b>Rapid ventricular pacing</b> while the valve is placed</li><li>Access site hemostasis</li></ul></div></div>
<table class="tbl"><tr><th>TAVI complication</th><th>Why</th></tr>
<tr><td>Heart block; VSD or LV-RA fistula</td><td>Injury to the membranous septum</td></tr>
<tr><td>Mitral regurgitation</td><td>Injury to the anterior leaflet of the mitral valve</td></tr>
<tr><td>Coronary obstruction / MI; <span class="k">paravalvular leak</span></td><td>Inadequate seating of the prosthesis</td></tr></table>
<div class="box"><span class="k">SAVR is the gold standard for patients expected to survive more than 5-7 years.</span> <span class="k">TAVI is the standard of care for moderate to high risk, elderly patients</span> with severe AS; long-term data in low-risk patients are awaited. The heart team chooses the approach.</div>
<p class="small">The slides show TAVI valves with lower gradients and larger orifice areas than surgical bioprostheses through 6 years, but long-term durability is still being studied.</p>
`},
{t:"Severe MR: repair and its timing", lo:[4,5,6], y:"H", h:`
<p class="why">Degenerative MR is the success story of valve repair: fixed early, life expectancy returns to normal.</p>
<ul><li>MR = reversal of flow into the LA in systole → volume overload → rising LA pressure and LA dilatation (<b>AF</b>), pulmonary congestion; the LA acts as a low-resistance outlet for the LV; LV dimensions grow and the LV fails.</li>
<li>Causes: <b>degenerative (myxomatous)</b>, ischemic, endocarditis, rheumatic.</li>
<li><b>Myxomatous MV disease:</b> about <b>2% of the population</b>, causes leaflet prolapse, <span class="k">highly amenable to repair</span>, and repair can <span class="k">restore normal life expectancy</span>.</li></ul>
<table class="tbl"><tr><th>Surgical candidates</th></tr>
<tr><td>Severe, symptomatic MR</td></tr><tr><td>Declining LV function</td></tr><tr><td>Dilating LV</td></tr><tr><td>New-onset atrial fibrillation</td></tr><tr><td>Severe pulmonary hypertension</td></tr></table>
<ul><li><b>Repair techniques:</b> quadrangular resection ± sliding plasty, triangular resection, neochordae reconstruction, folding plasty, "haircut" resection with chordal transfer, edge-to-edge.</li>
<li><b>Operate early:</b> it preserves survival. A <b>flail</b> mitral valve brings more morbidity and mortality, and surgery is unavoidable. <span class="k">Mitral replacement does not confer the same survival benefit as repair.</span></li>
<li><b>Minimally invasive</b> (3-4 cm mini-thoracotomy, videoscopic or robotic): avoids sternotomy, <span class="k">faster recovery and shorter stay</span>, better cosmesis and visualisation, excellent repairs; the same approach can replace the valve (tissue or mechanical).</li>
<li><b>Transcatheter:</b> MitraClip (edge-to-edge) and transcatheter mitral replacement (e.g. Tiara, first-in-man December 2014); many devices are in development.</li></ul>
<p>Myxomatous MR can be repaired with excellent long-term results; mitral replacement is kept for other indications.</p>
`},
{t:"Why repair beats replacement", lo:[7], y:"H", h:`
<p class="why">Slide motto: "the most perfect valve is your own".</p>
<div class="cmp"><div><h5>Risks of any prosthesis</h5><ul><li>Structural valve deterioration (SVD)</li><li>Non-structural dysfunction: paravalvular leak, pannus ingrowth</li><li>Thrombosis, thromboembolism, bleeding</li><li>Prosthetic valve endocarditis; death</li><li>Effect on survival, quality of life, inferior hemodynamics, morbidity</li></ul></div><div><h5>Advantages of repair</h5><ul><li>Better hemodynamics</li><li>Durability</li><li>Freedom from infection</li><li>Freedom from thrombosis and thromboembolism</li><li>Fewer bleeding complications (no anticoagulation)</li></ul></div></div>
<p><span class="k">Insufficient (leaky) valves can commonly be repaired; stenotic valves need to be replaced.</span> Valve repair restores life expectancy. Evidence is coming that aortic valve repair (valve-sparing root replacement) also preserves survival: tricuspid valves 89% at 10 years, 76% at 15, 70% at 20; bicuspid valves 99% at 5 years, 91% at 10.</p>
`},
{t:"Choosing a prosthetic valve", lo:[8,9], y:"H", h:`
<p class="why">When a valve must be replaced, the prosthesis is chosen with the patient, weighing durability against lifelong anticoagulation.</p>
<p><b>Options:</b> mechanical; bioprosthetic (porcine, bovine pericardial, stentless); allograft (homograft); autograft (<b>Ross procedure</b>, using the patient's pulmonary valve); percutaneous valves (aortic; pulmonary for congenital disease).</p>
<p><b>The ideal valve</b> would be durable, easy to implant, not thrombogenic, not prone to endocarditis, widely available and behave like a native valve (no extra work for the heart, no residual gradient, near-normal flow, no hemolysis, no activation of coagulation or inflammation). No valve does all of this.</p>
<table class="tbl"><tr><th>Mechanical type</th><th>Features</th></tr>
<tr><td>Caged-ball (1960s, Starr-Edwards)</td><td>Silicone ball; rarely fails mechanically, but more thromboembolism, partial flow obstruction, LVOT obstruction (mitral)</td></tr>
<tr><td>Monoleaflet tilting disc (1970s to now, Medtronic Hall)</td><td>Single pyrolite leaflet, titanium housing; opens 60-80°</td></tr>
<tr><td>Bileaflet (St Jude, Carbomedics, On-X)</td><td>Two pyrolite leaflets; retrograde washing reduces stasis at the pivots (lower thrombogenicity); opens 75-85°</td></tr></table>
<div class="cmp"><div><h5>Mechanical</h5><ul><li>✔ Freedom from structural failure, <span class="k">excellent durability</span></li><li>✔ Low profile, easy to implant, fits a small root</li><li>✘ <span class="k">Lifelong anticoagulation and monitoring</span></li><li>✘ Thromboembolism</li></ul></div><div><h5>Bioprosthetic (xenograft)</h5><ul><li>Porcine (e.g. Medtronic Mosaic) or bovine pericardium (e.g. Edwards Magna) on stents, glutaraldehyde and anti-calcium treated</li><li>✔ <span class="k">No anticoagulation</span>; long track record with low thromboembolism, thrombosis, endocarditis</li><li>✘ <span class="k">Structural valve deterioration</span></li></ul></div></div>
<p>Late survival on the slides is slightly better with mechanical than biologic prostheses (P = .03, 15-year follow-up).</p>
<div class="case"><b>Slide practice cases (which valve?):</b> 80-year-old man, severe calcific AS; 55-year-old man, bicuspid aortic valve; 40-year-old woman on dialysis with rheumatic mitral stenosis; 27-year-old woman with mitral valve endocarditis. Work them with the slide principles: age and expected survival, whether the valve is stenotic (replace) or leaky (repair), and whether anticoagulation is acceptable.</div>
<p class="small">The slides pose these cases without giving answers; check the answers given in the live session.</p>
`}],
rr:["AS is the most common acquired valve disease; no medical therapy; severe AS = valve intervention.","Mean survival: angina 5 y, syncope 3 y, CHF 2 y; AVR returns survival to age-matched normal.","Intervene for severe AS with any symptoms, or asymptomatic with LV compromise.","SAVR: sternotomy, bypass, cardioplegia; 1-2% mortality, 4-5 days, 1 month recovery; gold standard if expected survival > 5-7 y.","TAVI: femoral access, rapid pacing; standard for moderate-high risk elderly; complications: heart block, VSD, MR, coronary obstruction, paravalvular leak.","Myxomatous MV disease: 2% of people, prolapse, highly repairable, repair restores normal life expectancy.","MR surgery for: severe symptomatic MR, declining LV function, dilating LV, new AF, severe pulmonary hypertension; operate early (flail = surgery).","Repair > replacement: hemodynamics, durability, no infection, no thrombosis, less bleeding; leaky valves are repaired, stenotic valves replaced.","Minimally invasive mitral surgery: no sternotomy, faster recovery, shorter stay; MitraClip and Tiara are transcatheter options.","Mechanical: durable but lifelong anticoagulation and thromboembolism. Bioprosthetic: no anticoagulation but structural deterioration."],
cards:[["Most common acquired heart valve disease?","Aortic stenosis."],["Medical therapy for severe AS?","None; severe AS needs aortic valve intervention."],["Two indications for AS intervention?","Severe AS with any symptoms, or asymptomatic severe AS with signs of LV compromise."],["Why does AS cause ischemia?","LVH: myocardial mass outgrows its O2 supply."],["What happens to survival after AVR?","It returns to that of the age-corrected general population."],["Four elements of SAVR?","Median sternotomy, cardiopulmonary bypass, cardioplegic arrest, sutured anastomosis."],["SAVR mortality and recovery?","1-2% mortality; 4-5 days in hospital; about 1 month recovery."],["Four steps of TAVI?","Femoral (or alternative) access, fluoroscopic/echo guidance, rapid ventricular pacing, access site hemostasis."],["Injury to which structure during TAVI causes heart block?","The membranous septum."],["Complication of inadequate seating of a TAVI valve?","Coronary obstruction/MI or paravalvular leak."],["Which patients get SAVR as gold standard?","Those expected to survive more than 5-7 years."],["Who is TAVI the standard of care for?","Moderate to high risk, elderly patients with severe AS."],["Prevalence of myxomatous mitral valve disease?","About 2% of the population."],["Five indications for mitral surgery in MR on the surgical slides?","Severe symptomatic MR, declining LV function, dilating LV, new-onset AF, severe pulmonary hypertension."],["Name three mitral repair techniques.","Quadrangular resection ± sliding plasty, triangular resection, neochordae, folding plasty, chordal transfer, edge-to-edge."],["Does mitral replacement give the same survival benefit as repair?","No."],["Is surgery avoidable with a flail mitral valve?","No; flail valves carry more morbidity and mortality and need surgery."],["Main benefit of minimally invasive valve surgery?","Faster recovery (shorter stay, quicker return to activity), no sternotomy, better cosmesis."],["Name two transcatheter mitral therapies.","MitraClip (edge-to-edge repair) and transcatheter replacement (e.g. Tiara)."],["Which valves can commonly be repaired, and which must be replaced?","Insufficient (leaky) valves are repaired; stenotic valves are replaced."],["Five advantages of valve repair over replacement?","Hemodynamics, durability, freedom from infection, freedom from thrombosis/thromboembolism, fewer bleeding complications."],["Name four risks of a prosthetic valve.","Structural deterioration, paravalvular leak or pannus, thrombosis/thromboembolism/bleeding, prosthetic valve endocarditis."],["What is the Ross procedure?","Aortic valve replacement with the patient's own pulmonary valve (autograft)."],["Three generations of mechanical valve design?","Caged-ball, monoleaflet tilting disc, bileaflet."],["Main advantage and disadvantage of a mechanical valve?","Excellent durability; lifelong anticoagulation (and thromboembolism)."],["Main advantage and disadvantage of a bioprosthetic valve?","No anticoagulation; structural valve deterioration."],["Which prosthesis showed slightly better late survival on the slides?","Mechanical (P = .03)."]]}
]}
]});
