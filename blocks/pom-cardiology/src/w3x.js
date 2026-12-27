// Week 3 (second half) · hypertension; imaging, infective endocarditis and the pericardium
BK.weeks.find(w=>w.n===3).groups.push(
{name:"3 · Hypertension",lectures:[
{id:"c3-htnphys",title:"Physiology of Hypertension",who:"Dr. Dresser",y:3,mins:40,
big:"Hypertension is the most common reversible cause of cardiovascular disease; diagnosing it means proving the BP is truly high (out of office, measured properly), looking for an aggravating cause, and then judging the patient's overall risk.",
los:["Describe the importance of hypertension as a reversible cause of cardiovascular disease","Describe physiological factors that contribute to elevated blood pressure","Distinguish between \"Primary\" and \"Secondary\" hypertension","Understand the role of history, physical examination, and laboratory investigations in defining the etiology of hypertension"],
secs:[
{t:"Why hypertension matters",lo:[1],y:"M",h:`
<p class="why">This is the burden that justifies everything else in the two hypertension lectures: it is common, silent and treatable.</p>
<ul><li>High blood pressure is the <span class="k">leading risk factor for global disability-adjusted life-years (DALYs)</span> (Lancet 2012, 20 leading risk factors).</li>
<li>Hypertension is the <b>leading diagnosis for physician office visits in Canada</b> (18.9 million visits a year, ahead of depression, diabetes, routine exams and URTI).</li>
<li>For stroke, hypertension is the <span class="k">most prevalent risk factor (35%)</span> with a relative risk of about 4. Atrial fibrillation carries the highest relative risk (about 10) but only 2% prevalence.</li></ul>
<div class="box">Hypertension is a risk factor for <b>cerebrovascular disease (→ dementia), CHF, atrial fibrillation, renal failure, coronary artery disease, peripheral vascular disease and erectile dysfunction</b>.</div>
`},
{t:"BP as a regulated system",lo:[2],y:"H",h:`
<p class="why">Every antihypertensive pulls one of these levers, so this physiology is the map for the treatment lecture.</p>
<div class="box"><span class="k">Blood pressure = cardiac output × peripheral resistance</span>, and cardiac output = heart rate × stroke volume. Stroke volume depends on <b>preload</b>, set mainly by the patient's <b>volume status</b> (Frank-Starling: more stretch, more output, until the ventricle is overdistended and output falls).</div>
<p>When BP falls, two responses bring it back:</p>
<div class="cmp"><div><h5>Fast response</h5><ul><li><b>Carotid baroreceptors</b> sense the drop</li><li>↓ parasympathetic, ↑ sympathetic</li><li>→ ↑ cardiac output and vasoconstriction</li></ul></div><div><h5>Slow response</h5><ul><li>Kidney releases <b>renin</b>: angiotensinogen (liver) → angiotensin I → (ACE) → <b>angiotensin II</b></li><li>Angiotensin II on the <span class="k">AT1 receptor</span>: vasoconstriction and aldosterone (adrenal cortex)</li><li>Aldosterone: <span class="k">Na+ retention, K+ excretion</span> → ↑ preload</li></ul></div></div>
<p>The real system has many more interacting loops (thirst, ADH, capillary dynamics, autonomic control), which is why BP is tightly regulated and why one drug rarely fixes it.</p>
`},
{t:"Measuring BP: variability and methods",lo:[4],y:"H",h:`
<p class="why">BP moves all day and depends on who measures it and how, so one reading cannot make the diagnosis.</p>
<ul><li>24-hour ambulatory monitoring shows large swings through the day and a normal <b>nocturnal dip</b>.</li>
<li>Observer error is real: in one trial two nurses' readings differed by <b>22 mmHg</b>.</li>
<li>With age, systolic BP keeps rising while diastolic BP levels off and then falls from around the 50s to 60s, so the <b>pulse pressure widens</b>.</li></ul>
<table class="tbl"><tr><th>Method</th><th>Notes</th></tr>
<tr><td>Office, manual (OBP/OBPM)</td><td><b>Inaccurate</b>: talking during readings, a single reading, no rest beforehand, rapid cuff deflation, digit preference (rounding to 0 or 5), patient anxiety</td></tr>
<tr><td>Office automated (AOBP)</td><td>Removes much of the observer effect</td></tr>
<tr><td>Ambulatory (ABP/ABPM)</td><td>Preferred out-of-office test; <span class="k">night-time BP predicts CV risk best</span></td></tr>
<tr><td>Home (HBP/HBPM)</td><td>Better predictor of CV risk than office BP</td></tr></table>
<ul><li>Routine clinical BP is on average <span class="k">9/6 mmHg higher</span> than standardized research BP.</li>
<li>Measure seated in a chair with the arm supported, <b>never on an exam table or in a hospital bed</b>.</li>
<li><span class="k">HBPM and ABPM predict CV risk better than office BP</span>. Per 10 mmHg of 24-hour ABPM systolic BP, the hazard ratio is 1.12 for daytime and 1.21 for night-time.</li></ul>
`},
{t:"Diagnosing hypertension",lo:[1,4],y:"H",h:`
<p class="why">The diagnostic pathway is the most testable part of this lecture: which reading at which visit makes the diagnosis.</p>
<div class="cmp"><div><h5>Elevated blood pressure</h5><p>A level of BP <b>associated with an increase in long-term risk</b>.</p></div><div><h5>Hypertension</h5><p>A level of BP <span class="k">at which treatment is associated with a decrease in long-term risk</span>.</p></div></div>
<ol class="steps"><li><b>Visit 1</b> (after an elevated office, home or pharmacy reading): history, exam and tests. <span class="k">BP ≥180/110 = hypertension</span> at once.</li>
<li>If <b>AOBP ≥135/85 or OBPM ≥140/90</b> → out-of-office assessment (<span class="k">ABPM preferred</span>, or an HBPM diagnostic series). If below → no hypertension, recheck yearly.</li>
<li><b>Visit 2 (within 1 month)</b>: <span class="k">daytime ABPM or HBPM ≥135/85, or 24-hour ABPM ≥130/80 = hypertension</span>. If not: <b>white coat hypertension</b> (if HBPM averaged &lt;135/85, confirm with ABPM or repeat HBPM).</li>
<li>Alternate route if ABPM or HBPM is not available (office readings): visit 3 ≥160/100 = hypertension; otherwise visits 4-5 ≥140/90 = hypertension.</li></ol>
<p>Why these numbers: in MRFIT, cardiovascular mortality climbs steadily with SBP and DBP; even <b>high-normal BP (130-139)</b> carries more events than &lt;120; and across trials, the bigger the SBP reduction, the larger the fall in stroke.</p>
`},
{t:"Primary and secondary causes",lo:[3,4],y:"H",h:`
<p class="why">Most hypertension has no single cause, but the identifiable and aggravating causes are common enough that every patient is screened for them.</p>
<table class="tbl"><tr><th>Cause (Dresser's clinic estimate)</th><th>Share</th></tr>
<tr><td>Essential (primary) hypertension</td><td><span class="k">70%</span></td></tr>
<tr><td>Obstructive sleep apnea</td><td><span class="k">10%</span></td></tr>
<tr><td>Chronic renal disease; primary aldosteronism; alcohol or substance use; medications</td><td>5% each</td></tr>
<tr><td>Renovascular disease</td><td>2%</td></tr>
<tr><td>Cushing syndrome; pheochromocytoma; coarctation of the aorta</td><td>0.1% each</td></tr></table>
<p class="small">Older published series put essential hypertension at about 90-94%; the slide's 70% is the lecturer's own clinic recollection. The full list of rare identifiable causes is marked on the slide as not on the exam.</p>
<table class="tbl"><tr><th>Self-inflicted</th><th>Doctor-inflicted</th><th>Fate</th></tr>
<tr><td>Salt, NSAIDs, stimulants (street or OTC), alcohol, withdrawal reactions, pain</td><td>White coat; not measuring BP correctly; drugs: glucocorticoids, stimulants, NSAIDs, estrogens/androgens, cyclosporine/EPO, nasal decongestants</td><td><span class="k">OSA</span> (mimics pheo or primary aldo biochemically); hyperaldosteronism (with or without low K+); intrinsic kidney disease (urinalysis for blood and protein); renal artery stenosis in atherosclerosis; thyroid/parathyroid (TSH, Ca); pheo, Cushing, acromegaly</td></tr></table>
<p><b>Modifiable factors that induce or aggravate hypertension:</b> alcohol, excess salt, recreational drugs (cocaine), NSAIDs, oral contraceptive pill, corticosteroids, anabolic steroids, erythropoietin, calcineurin inhibitors (cyclosporin, tacrolimus), ephedrine/pseudoephedrine, <b>licorice</b>, sleep apnea.</p>
<div class="box"><b>Endocrine causes:</b> pheochromocytoma, Cushing syndrome, primary aldosteronism, acromegaly, hypothyroidism, hyperthyroidism, hypercalcemia (hyperparathyroidism).</div>
`},
{t:"Workup, risk and the plan",lo:[1,4],y:"H",h:`
<p class="why">This four-step process frames both lectures and is how a hypertension visit is structured.</p>
<ol class="steps"><li>Determine that the patient with high BP <b>has hypertension</b>.</li><li>Determine the <b>cause</b> (history, exam, blood and urine, special tests if needed).</li><li>Determine the <b>risk</b> of adverse CV outcomes.</li><li>Make a <b>plan</b> with lifestyle and drugs.</li></ol>
<div class="box"><b>Every hypertensive patient deserves tests</b> (preliminary investigations):<ol><li><span class="k">Urinalysis</span> (both cause and consequence)</li><li>Blood chemistry (K+, Na+, creatinine)</li><li>Serum calcium and albumin</li><li>TSH</li><li>A1c</li><li>Lipid profile</li><li><span class="k">Standard 12-lead ECG</span></li></ol></div>
<p>Echocardiography is not on the routine list. <b>Risk assessment:</b> clinical impression, risk factor counting, or calculators (Framingham hard CHD, Cardiovascular Age).</p>
<p><b>The plan:</b> <span class="k">lifestyle management for all</span>; more aggressive management for higher-risk patients (earlier drugs, lower targets, for example in diabetes); choose drugs by patient factors (drug plan, adverse events), disease factors (ACEi for CHF) and drug factors (long-acting once daily, low-dose fixed-dose combinations).</p>
`}],
rr:["High BP is the leading global risk factor for DALYs and the leading reason for physician office visits in Canada.","Stroke: hypertension is the most prevalent risk factor (35%, RR ~4); AF has the highest RR (~10) but 2% prevalence.","BP = CO × peripheral resistance; CO = HR × SV; preload is set by volume status (Frank-Starling).","Fast response: carotid baroreceptors → ↓parasympathetic, ↑sympathetic. Slow response: renin → Ang II (AT1) → aldosterone → Na+ retained, K+ excreted.","Elevated BP = level linked to higher long-term risk; hypertension = level at which treatment lowers that risk.","Manual office BP is inaccurate; routine clinic BP runs 9/6 mmHg high; never measure on an exam table or hospital bed.","HBPM and ABPM predict risk better than office BP; night-time ABPM best.","≥180/110 at visit 1 = hypertension; AOBP ≥135/85 or OBPM ≥140/90 → out-of-office test (ABPM preferred).","Out of office: daytime ABPM/HBPM ≥135/85 or 24-h ABPM ≥130/80 = hypertension; otherwise white coat hypertension.","Causes: essential 70%, OSA 10%; CKD, primary aldo, alcohol/substances, medications 5% each; work up with urinalysis, lytes, creatinine, Ca/albumin, TSH, A1c, lipids, ECG."],
cards:[
["Which risk factor causes the most global DALYs?","High blood pressure."],
["What is the leading diagnosis for physician office visits in Canada?","Hypertension."],
["Most prevalent risk factor for stroke, and the one with the highest relative risk?","Hypertension is most prevalent (35%, RR about 4); atrial fibrillation has the highest RR (about 10) but 2% prevalence."],
["BP equals what product?","Cardiac output × peripheral resistance (CO = HR × SV)."],
["Main determinant of preload?","The patient's volume status."],
["Fast response to a fall in BP?","Carotid baroreceptors → less parasympathetic, more sympathetic → ↑ cardiac output and vasoconstriction."],
["Through which receptor does angiotensin II cause vasoconstriction and aldosterone release?","The AT1 receptor."],
["Two kidney effects of aldosterone on the slide?","Na+ retention and K+ excretion (raising preload)."],
["Define elevated blood pressure.","A level of BP associated with an increase in long-term risk."],
["Define hypertension.","A level of BP at which treatment is associated with a decrease in long-term risk."],
["Name four sources of error in manual office BP.","Any four: talking during readings, a single reading, no rest beforehand, rapid cuff deflation, digit preference, patient anxiety."],
["How much higher is routine clinical BP than standardized research BP?","About 9/6 mmHg."],
["Where should you never take a BP to judge future CV risk?","On an exam table or supine in a hospital bed."],
["Which out-of-office method is preferred, and which reading predicts risk best?","ABPM; night-time BP."],
["Which office BP at the first hypertension visit makes the diagnosis straight away?","≥180/110."],
["Office thresholds that trigger out-of-office assessment?","AOBP ≥135/85 or manual OBPM ≥140/90."],
["Out-of-office thresholds for hypertension?","Daytime ABPM or HBPM ≥135/85, or 24-hour ABPM ≥130/80."],
["High office BP but out-of-office average below threshold?","White coat hypertension (confirm with ABPM or repeat HBPM)."],
["A pharmacy reading of 176/105: does he have hypertension?","Not yet: he has a high BP; one reading is not hypertension. Re-evaluate with out-of-office measurements."],
["What happens to systolic and diastolic BP with age?","SBP keeps rising; DBP levels off and falls from mid-life, widening the pulse pressure."],
["Share of essential hypertension in Dresser's clinic, and the next most common cause?","About 70%; obstructive sleep apnea about 10%."],
["Name five modifiable factors that aggravate hypertension.","Any five: alcohol, salt, cocaine, NSAIDs, oral contraceptive, corticosteroids, anabolic steroids, EPO, cyclosporin/tacrolimus, pseudoephedrine, licorice, sleep apnea."],
["Name four endocrine causes of hypertension.","Any four: pheochromocytoma, Cushing, primary aldosteronism, acromegaly, hypo- or hyperthyroidism, hyperparathyroidism (hypercalcemia)."],
["Which secondary cause can mimic pheochromocytoma or primary aldosteronism biochemically?","Obstructive sleep apnea."],
["List the seven preliminary investigations in hypertension.","Urinalysis; K+, Na+, creatinine; calcium and albumin; TSH; A1c; lipids; 12-lead ECG."],
["Is an echocardiogram a routine initial hypertension test?","No."],
["The four steps of the hypertension process?","Confirm hypertension; find the cause; determine CV risk; plan lifestyle and drugs."]]},
{id:"c3-htntx",title:"Management of Hypertension",who:"Dr. Dresser",y:3,mins:30,
big:"Treat everyone with lifestyle, start drugs at a threshold set by risk, and reach target by combining low doses of drugs that work on different levers (a RAS blocker, a long-acting diuretic and a dihydropyridine CCB) rather than pushing one drug to its maximum.",
los:["Benefits of hypertension treatment","Indications for pharmacotherapy","Options for initial antihypertensive therapy","Concept of how initial antihypertensive drug therapy is tailored to patients based on their individual risk profile","Components of a hypertension treatment plan beyond drug choice"],
secs:[
{t:"Benefits of lowering BP",lo:[1],y:"M",h:`
<p class="why">These numbers are the reason to treat a disease that has no symptoms.</p>
<ul><li>Across trials, the <b>larger the SBP reduction, the larger the fall in stroke</b>.</li>
<li>Small population shifts matter: lowering SBP by 2, 3 and 5 mmHg cuts stroke mortality by 6%, 8% and 14% (CHD 4, 5, 9%; total 3, 4, 7%).</li></ul>
<table class="tbl"><tr><th>Lowering BP in a patient with hypertension reduces</th><th>by</th></tr>
<tr><td>Congestive heart failure</td><td><span class="k">60%</span></td></tr>
<tr><td>Stroke</td><td><span class="k">40%</span></td></tr>
<tr><td>Coronary disease</td><td><span class="k">15%</span></td></tr></table>
`},
{t:"When to start drugs and the targets",lo:[2,4],y:"H",h:`
<p class="why">Threshold and target both depend on risk, so the same reading can mean "start a drug" in one patient and "lifestyle only" in another.</p>
<table class="tbl"><tr><th>Population</th><th>Start drugs at (office)</th><th>Target</th></tr>
<tr><td>High risk (SPRINT population, AOBP)</td><td>SBP ≥130</td><td><span class="k">SBP &lt;120</span></td></tr>
<tr><td>Diabetes</td><td><span class="k">≥130/80</span></td><td><span class="k">&lt;130/80</span></td></tr>
<tr><td>Moderate risk</td><td>≥140/90 (AOBP ≥135/85)</td><td>&lt;140/90</td></tr>
<tr><td>Low risk (no target organ damage or CV risk factors)</td><td><span class="k">≥160/100</span></td><td>&lt;140/90</td></tr></table>
<p>Treatment is health behaviour management with or without drugs. The first-line slide gives the target for the average patient as <b>&lt;135/85 by automated measurement</b>.</p>
`},
{t:"Drug classes and their levers",lo:[3],y:"H",h:`
<p class="why">Knowing which lever each class pulls explains why combinations work and which side effects to expect.</p>
<table class="tbl"><tr><th>Class</th><th>Heart rate</th><th>Volume/preload</th><th>Afterload</th><th>Contractility</th></tr>
<tr><td>Diuretics</td><td>↔</td><td>↓</td><td>↓</td><td>↔</td></tr>
<tr><td>ACE inhibitors</td><td>↔</td><td>↓</td><td>↓</td><td>↔</td></tr>
<tr><td>Ang II AT1 blockers (ARBs)</td><td>↔</td><td>↓</td><td>↓</td><td>↔</td></tr>
<tr><td>Calcium channel blockers</td><td>↓ or ↔</td><td>↓ or ↔</td><td>↓</td><td>↓</td></tr>
<tr><td>Beta blockers</td><td><span class="k">↓</span></td><td>↔ or ↓</td><td><span class="k">↑</span></td><td>↓</td></tr>
<tr><td>Alpha blockers</td><td>↔</td><td>↔</td><td>↓</td><td>↓</td></tr></table>
<p>Every class except beta blockers lowers afterload; beta blockers act mainly through heart rate and contractility.</p>
`},
{t:"First-line choices",lo:[3,4],y:"H",h:`
<p class="why">This slide is the Canadian first-line algorithm for uncomplicated hypertension and its footnotes are the classic exam traps.</p>
<p>After health behaviour management, any of: <b>thiazide/thiazide-like diuretic, ACEI, ARB, long-acting CCB, beta blocker, or a single-pill combination (SPC)</b>.</p>
<ul><li><span class="k">Longer-acting thiazide-like diuretics are preferred</span> over shorter-acting thiazides.</li>
<li><span class="k">Beta blockers are not first line at age 60 and over</span> unless there is another compelling indication (angina, CHF).</li>
<li><span class="k">ACEI, ARBs and renin inhibitors are contraindicated in pregnancy</span>; take care in women of child-bearing potential.</li>
<li>ACE inhibitors are not recommended as monotherapy for black patients without another compelling indication.</li>
<li>Avoid diuretic-induced hypokalemia by using potassium-sparing agents when possible.</li>
<li>If BP is <span class="k">more than 10 mmHg above target, start two drugs</span> as a low-dose SPC. Recommended SPCs: <b>ACEI + CCB, ARB + CCB, or ACEI/ARB + diuretic</b>.</li>
<li>Plan for most patients to end up on a <span class="k">three-drug cocktail: a RAAS inhibitor, a (long-acting) diuretic and a dihydropyridine CCB</span>.</li></ul>
<table class="tbl"><tr><th>Long-acting examples on the slides</th><th></th></tr>
<tr><td>ACE inhibitor</td><td>perindopril, trandolapril</td></tr><tr><td>ARB</td><td>telmisartan, candesartan, irbesartan</td></tr>
<tr><td>Diuretic</td><td>indapamide, chlorthalidone</td></tr><tr><td>DHP CCB</td><td>amlodipine, nifedipine</td></tr><tr><td>Beta blocker</td><td>bisoprolol</td></tr></table>
`},
{t:"Combine, don't double",lo:[3,4],y:"H",h:`
<p class="why">Dose-response curves explain the single most practical rule in this lecture: add a second drug rather than doubling the first.</p>
<ul><li>Antihypertensive dose-response is flat at the top: <span class="k">half the maximum dose gives about 80% of the effect</span> (about 6 of 8 mmHg).</li>
<li>So doubling a standard dose adds only about <b>20% of the expected extra lowering</b> (ratio about 0.2), while <span class="k">combining a second class adds the full expected effect</span> (ratio about 1.0), for every class tested (thiazide, BB, ACEi, CCB).</li>
<li>Example: ramipril 5 mg + HCTZ 12.5 mg lowers SBP far more than ramipril 10 mg.</li>
<li>In ALLHAT, the share of patients controlled (&lt;140/90) rose as more patients went on <b>2 and then 3 or more drugs</b>.</li></ul>
<div class="cmp"><div><h5>RAS stimulation</h5><ul><li>Diuretic</li><li>Long-acting CCB</li></ul></div><div><h5>RAS inhibition</h5><ul><li>Beta blocker</li><li>Direct renin inhibitor</li><li>ACE inhibitor, ARB</li><li>Aldosterone antagonist</li><li>ENaC inhibitor (amiloride)</li></ul></div></div>
<p><span class="k">Effective combinations pair one drug from each column</span>: the RAS-stimulating drug provokes renin, which the RAS-inhibiting drug then blocks.</p>
`},
{t:"Tailoring treatment to the patient",lo:[4],y:"M",h:`
<p class="why">Comorbidities change the first drug; the case shows how the threshold, target and SPC rules combine.</p>
<ul><li><b>Compelling indications</b> that individualize treatment: ischemic heart disease; recent STEMI or NSTEMI; LV systolic dysfunction; cerebrovascular disease; LVH; non-diabetic CKD; renovascular disease; smoking; diabetes with or without nephropathy.</li>
<li><b>Global vascular protection:</b> <span class="k">statin if 3 or more additional CV risk factors; aspirin once BP is controlled</span>.</li></ul>
<p class="small">The slide lists these indications without the preferred drug for each; only "ACEi for CHF" is named elsewhere in the lectures.</p>
<div class="case"><b>Case:</b> 60-year-old man, 165/95 by AOBP and home readings, family history, no secondary cause, normal tests. <b>Lifestyle first</b> (sodium under 2000 mg, exercise 30 min 5/7 days, weight loss, vegetables and high K+ foods). Still 165/90 → <b>start drugs</b> (≥160 meets even the low-risk threshold). Target office &lt;140/90: he is more than 10 mmHg above, so a <span class="k">low-dose single-pill combination</span> is reasonable; the second drug should come from the other column (for example ACEi + diuretic or ACEi + CCB). Half dose already gives about 80% of the effect.</div>
`},
{t:"Beyond the prescription: adherence",lo:[5],y:"M",h:`
<p class="why">A perfect regimen fails if the patient stops taking it, and most patients do.</p>
<table class="tbl"><tr><th>Still on initial drug at 12 months</th><th>Continued</th><th>Discontinued</th></tr>
<tr><td>ARB</td><td><span class="k">64%</span></td><td>29%</td></tr><tr><td>ACEi</td><td>58%</td><td>33%</td></tr>
<tr><td>CCB</td><td>50%</td><td>41%</td></tr><tr><td>Beta blocker</td><td>43%</td><td>50%</td></tr><tr><td>Diuretic</td><td><span class="k">38%</span></td><td>56%</td></tr></table>
<p><b>Adherence strategies:</b> quality information on consequences and benefits; ask about and record side effects; tie pills to a daily routine; simplify the regimen; make it affordable; involve family and friends; regular BP follow-up; blister packs or other aids; self-measured BP; record refill dates and pill counts.</p>
<p class="small">With 5 classes and 2 doses per drug there are already thousands of possible three-drug regimens, which is why a simple standard algorithm helps.</p>
`}],
rr:["Lowering BP in hypertension: CHF ↓60%, stroke ↓40%, coronary disease ↓15%.","Drug thresholds: high risk SBP ≥130 (target <120); diabetes ≥130/80 (target <130/80); moderate ≥140/90; low risk ≥160/100; others target <140/90.","All classes lower afterload except beta blockers (↑ afterload, ↓ HR and contractility).","First line: thiazide-like diuretic (preferred over thiazide), ACEI, ARB, long-acting CCB, BB, or SPC.","BB not first line ≥60 years without angina or CHF; RAS inhibitors contraindicated in pregnancy; ACEi not monotherapy in black patients.",">10 mmHg above target → start a low-dose SPC: ACEI + CCB, ARB + CCB, or ACEI/ARB + diuretic.","Most patients end on RAAS inhibitor + long-acting diuretic + DHP CCB.","Half max dose = ~80% of effect; add a second drug rather than double (combine ratio ~1.0 vs double ~0.2).","Combine one RAS stimulator (diuretic, CCB) with one RAS inhibitor (BB, renin inhibitor, ACEi, ARB, aldosterone antagonist, amiloride).","Statin if ≥3 extra CV risk factors; aspirin once BP controlled; diuretics have the worst 12-month persistence (38%), ARBs the best (64%)."],
cards:[
["By how much does treating hypertension reduce CHF, stroke and coronary disease?","CHF 60%, stroke 40%, coronary disease 15%."],
["Office SBP threshold to start drugs in a high-risk (SPRINT) patient, and the target?","SBP ≥130 to start; target SBP <120 (AOBP)."],
["Threshold and target in diabetes?","Start at ≥130/80; target <130/80."],
["Threshold to start drugs in a low-risk patient?","≥160/100."],
["Target for most other patients (office)?","<140/90 (first-line slide: <135/85 by automated measurement)."],
["Which antihypertensive class raises afterload on the slide's table?","Beta blockers."],
["What do ACEi, ARBs and diuretics do to heart rate and contractility?","No change (they lower volume/preload and afterload)."],
["Name the six first-line options for uncomplicated hypertension.","Thiazide/thiazide-like diuretic, ACEI, ARB, long-acting CCB, beta blocker, single-pill combination."],
["Thiazide or thiazide-like diuretic: which is preferred?","Longer-acting thiazide-like diuretics (indapamide, chlorthalidone)."],
["Who should not get a beta blocker as first line?","Patients aged 60 and over without another compelling indication such as angina or CHF."],
["Which drugs are contraindicated in pregnancy?","RAS inhibitors: ACE inhibitors, ARBs and renin inhibitors."],
["ACE inhibitor monotherapy is not recommended in which group?","Black patients without another compelling indication."],
["When should you start with two drugs?","When BP is more than 10 mmHg above target (as a low-dose single-pill combination)."],
["Which single-pill combinations are recommended?","ACEI + CCB, ARB + CCB, or ACEI/ARB + diuretic."],
["The three-drug cocktail most patients end up on?","A RAAS inhibitor, a long-acting diuretic and a dihydropyridine CCB."],
["What fraction of the maximum effect does half the maximum dose give?","About 80%."],
["BP not at target on one drug: double the dose or add a drug?","Add a second drug from another class: it gives the full expected extra lowering; doubling gives only about 20% of it."],
["Which antihypertensives stimulate the RAS?","Diuretics and long-acting calcium channel blockers."],
["Which antihypertensives inhibit the RAS?","Beta blockers, direct renin inhibitors, ACEi, ARBs, aldosterone antagonists, ENaC inhibitors (amiloride)."],
["What makes an effective combination?","One drug that stimulates the RAS plus one that inhibits it."],
["How do you avoid diuretic-induced hypokalemia?","Use potassium-sparing agents when possible."],
["Global vascular protection in hypertension?","Statin if 3 or more additional CV risk factors; aspirin once BP is controlled."],
["Name a long-acting ACEi, ARB, DHP CCB and beta blocker from the slides.","Perindopril or trandolapril; telmisartan, candesartan or irbesartan; amlodipine or nifedipine; bisoprolol."],
["Which initial drug class has the best and worst 12-month persistence?","ARBs best (64% continued); diuretics worst (38%)."],
["Name four adherence strategies.","Any four: education, ask about side effects, tie to routine, simplify, affordability, involve family, regular follow-up, blister packs, home BP, refill and pill-count tracking."]]}
]},
{name:"4 · Imaging, infection and the pericardium",lectures:[
{id:"c3-imaging",title:"Imaging in Cardiovascular Disease",who:"Dr. Thain",y:2,mins:50,
big:"Pick the least invasive, lowest-risk test that answers the question: echo for structure and function, CT to rule out coronary disease, MRI for detailed function and tissue, stress echo or nuclear for ischemia, and TEE or catheterization only when the non-invasive answer is not enough.",
los:["List and describe the commonly used imaging modalities to image the heart","Describe the relative advantages and disadvantages of each modality","Determine which imaging test will be most helpful to answer a specific clinical question","Describe the options for non-invasive assessment of coronary disease","Identify the key advantages and disadvantages of transesophageal echocardiography and of cardiac catheterization"],
secs:[
{t:"Choosing a test",lo:[1,3],y:"H",h:`
<p class="why">Questions in this topic are almost always "which test?", and the answer comes from matching the clinical question to what each modality shows and costs.</p>
<p><b>Modalities:</b> radiography, echocardiography, nuclear scintigraphy, CT, MRI, and fluoroscopy (invasive coronary angiography).</p>
<ol class="steps"><li>Decide what you need: <b>anatomy, function, or the presence or significance of coronary disease</b>.</li><li>Work out which tests could give it.</li><li>Consider the patient: is a test unsuitable or impractical for them?</li><li>Consider local availability and cost.</li><li>Choose the <span class="k">least invasive, lowest-risk test that gives the required information</span>.</li></ol>
<table class="tbl"><tr><th>Test</th><th>Ionizing radiation</th><th>Invasive</th><th>Best for</th></tr>
<tr><td>Chest X-ray</td><td>Yes (small)</td><td>No</td><td>Quick first look: size, lungs, lines</td></tr>
<tr><td>Echo (TTE)</td><td><span class="k">No</span></td><td>No</td><td>Structure and function, valves</td></tr>
<tr><td>CT</td><td>Yes</td><td>No (contrast)</td><td>Coronaries (rule out), pericardium, aorta</td></tr>
<tr><td>MRI</td><td><span class="k">No</span></td><td>No</td><td>Volumes, function, tissue characterisation</td></tr>
<tr><td>Nuclear</td><td>Yes</td><td>No (injection)</td><td>Ischemia, viability</td></tr>
<tr><td>TEE</td><td>No</td><td>Yes (sedation)</td><td>Detailed valves, pre-op planning</td></tr>
<tr><td>Catheterization</td><td>Yes</td><td><span class="k">Yes</span></td><td>Coronary angiography, pressures, treatment at the same time</td></tr></table>
`},
{t:"Chest radiography",lo:[2],y:"M",h:`
<p class="why">The CXR usually comes first in cardiac algorithms, so know exactly what it can and cannot tell you.</p>
<div class="cmp"><div><h5>Advantages</h5><ul><li>Widely available, inexpensive, quick</li><li>Some anatomical information; can guide emergent decisions</li><li>Shows <b>cardiac size, relative chamber enlargement, pulmonary vascular changes, catheters and pacing leads</b></li></ul></div><div><h5>Disadvantages</h5><ul><li>Small dose of ionizing radiation</li><li><span class="k">No detailed myocardial function or valve assessment</span></li></ul></div></div>
<p>The slide examples show a normal heart, an enlarged cardiac silhouette, and sternotomy wires, a clue to previous cardiac surgery.</p>
`},
{t:"Echocardiography",lo:[2,3],y:"H",h:`
<p class="why">Echo is the workhorse: the preferred first test for heart structure, function and valves.</p>
<div class="cmp"><div><h5>Advantages</h5><ul><li><span class="k">Excellent information on cardiac structure and function</span></li><li>Portable, widely available, relatively inexpensive</li><li>Real time; not invasive; <b>no radiation</b></li></ul></div><div><h5>Disadvantages</h5><ul><li><span class="k">No direct information about coronary adequacy</span></li><li>Technical factors can limit images (<b>body habitus</b>)</li></ul></div></div>
<table class="tbl"><tr><th>Technique</th><th>What it adds</th></tr>
<tr><td>2D echo</td><td>Moving images of chambers, walls and valves</td></tr>
<tr><td>Colour Doppler</td><td>Intuitive display of blood flow and tissue motion; shows abnormal flow (valve lesions, congenital defects)</td></tr>
<tr><td>Spectral Doppler (pulsed and continuous wave)</td><td><span class="k">Quantifies valve lesions</span> (for example the gradient in aortic stenosis) and guides medical or surgical therapy</td></tr>
<tr><td>Contrast echo</td><td>Better images when quality is poor or during stress; <b>LV opacification</b> for function and wall motion, and <b>exclusion of LV thrombus</b></td></tr></table>
`},
{t:"Cardiac CT and MRI",lo:[2,3,4],y:"H",h:`
<p class="why">CT and MRI answer different questions: CT is the non-invasive way to look at the coronary arteries, MRI the most detailed look at the muscle.</p>
<p><b>CT indications:</b> coronary artery and graft angiography with or without calcium scoring; pericardial assessment; structures poorly seen by other tests (pulmonary veins, congenital heart disease); the aorta.</p>
<div class="cmp"><div><h5>CT advantages</h5><ul><li>Non-invasive, high resolution</li><li>Whole vessel seen: lumen, wall and plaque</li></ul></div><div><h5>CT disadvantages</h5><ul><li>Ionizing radiation applied widely</li><li>Contrast</li></ul></div></div>
<ul><li><b>Calcium score</b> is done without contrast; <b>coronary angiogram</b> with contrast. CT correlates well with invasive catheterization, and can show bypass grafts (for example a LIMA graft to the LAD).</li>
<li><span class="k">CTCA is a rule-out test: sensitivity 99%, specificity 64%, negative predictive value 99%</span>. A normal CTCA makes significant coronary disease very unlikely; a positive one may overcall.</li></ul>
<div class="cmp"><div><h5>MRI advantages</h5><ul><li>Non-invasive, <b>no radiation</b></li><li>Excellent, high-resolution images</li><li><span class="k">Volume and function; tissue characterisation</span></li></ul></div><div><h5>MRI disadvantages</h5><ul><li>Specialised equipment and experienced staff; protocols tailored to the question</li><li>Contrast for some applications</li><li>MRI safety issues; contraindicated in some patients; discomfort</li></ul></div></div>
`},
{t:"Ischemia testing: stress echo and nuclear",lo:[4],y:"H",h:`
<p class="why">The ischemic cascade explains why perfusion tests pick up ischemia earliest and why chest pain is a late, unreliable marker.</p>
<div class="box"><b>Ischemic cascade</b> (as oxygen demand rises with exercise): normal LV function → <span class="k">perfusion abnormality</span> → regional diastolic dysfunction → regional systolic dysfunction → global LV dysfunction → ischemic ST depression → <span class="k">angina (last)</span>.</div>
<p><b>Stress echocardiography:</b> compares <span class="k">wall motion at rest with images during exercise or pharmacological stress</span> to detect ischemia.</p>
<p><b>Nuclear scintigraphy (perfusion imaging, MIBI):</b> radioisotopes (<b>technetium-99m, thallium-201</b>) are taken up by myocardium; a rotating gamma camera builds 3D images. Stress (exercise or pharmacological) and rest images are compared.</p>
<table class="tbl"><tr><th>Defect</th><th>Rest</th><th>Stress</th><th>Meaning</th></tr>
<tr><td><span class="k">Reversible (inducible)</span></td><td>Normal</td><td>Reduced</td><td><b>Ischemia</b>: tissue viable</td></tr>
<tr><td><span class="k">Fixed (matched)</span></td><td>Reduced</td><td>Reduced</td><td><b>Infarction</b>: tissue unlikely to be viable</td></tr></table>
<div class="cmp"><div><h5>Nuclear advantages</h5><ul><li>LV size and function</li><li>Sensitive for significant coronary disease</li><li>Diagnostic and prognostic information</li><li>Myocardial viability (thallium)</li></ul></div><div><h5>Nuclear disadvantages</h5><ul><li>Ionizing radiation</li><li>Duration</li><li>Patient discomfort</li></ul></div></div>
`},
{t:"Invasive tests: TEE and catheterization",lo:[5,3],y:"H",h:`
<p class="why">These tests carry real risk, so each needs a question the non-invasive tests could not answer.</p>
<p><b>Transesophageal echo (TEE)</b>, indications: diagnosis when TTE is not sufficient; pre-operative assessment for valve surgery; intraoperative monitoring or procedural guidance.</p>
<div class="cmp"><div><h5>TEE advantages</h5><ul><li><span class="k">Better image quality than TTE</span></li><li>More sensitive for diagnosis or exclusion of specific pathologies</li><li>Anatomy plus function; excellent for pre-op planning</li></ul></div><div><h5>TEE disadvantages</h5><ul><li>Invasive; needs sedation</li><li>Risk of injury to mouth, teeth and esophagus</li><li>Risk of aspiration</li></ul></div></div>
<p><b>3D echo</b> (on TTE or TEE): some extra, reproducible information on LV function and valve disease.</p>
<p><b>Cardiac catheterization:</b> structure and function, <b>intracardiac pressures</b>, coronary angiography; guides <b>PCI</b> (angioplasty, stenting) and other percutaneous procedures. It has both diagnostic and therapeutic roles.</p>
<div class="cmp"><div><h5>Cath advantages</h5><ul><li>High temporal and spatial resolution, real time</li><li>Combine with hemodynamics, coronary pressure or flow</li><li><span class="k">Conventional gold standard</span></li><li><span class="k">Can treat at the time of the test</span></li></ul></div><div><h5>Cath disadvantages</h5><ul><li>Invasive: complications are <b>MI, stroke, death, vascular complications, renal injury (contrast)</b></li><li>Contrast load; ionizing radiation</li><li>Only at centres with catheterization labs</li></ul></div></div>
`}],
rr:["Pick the least invasive, lowest-risk test that answers the question (anatomy, function, or coronary disease).","Radiation: CXR (small), CT, nuclear, catheterization. No radiation: echo, MRI, TEE.","CXR: size, chamber enlargement, pulmonary vessels, lines and leads; no function or valve assessment.","Echo: excellent structure and function, portable, no radiation; no direct coronary information; limited by body habitus.","Colour Doppler shows abnormal flow; spectral Doppler quantifies valve lesions; contrast echo opacifies the LV and excludes thrombus.","CTCA: rule-out test, sensitivity 99%, specificity 64%, NPV 99%; calcium score without contrast.","MRI: no radiation, volumes, function, tissue characterisation; safety and access limits.","Ischemic cascade: perfusion defect first, then diastolic, systolic and global dysfunction, ST depression, angina last.","Nuclear: reversible defect = ischemia (viable); fixed defect = infarct; thallium shows viability.","TEE: better images than TTE but invasive (sedation, esophageal injury, aspiration). Cath: gold standard, treats at the same time; risks MI, stroke, death, vascular and renal injury."],
cards:[
["First principle in choosing a cardiac imaging test?","The least invasive, lowest-risk test that gives the information needed."],
["Which cardiac imaging tests use ionizing radiation?","Chest X-ray, CT, nuclear scintigraphy and cardiac catheterization."],
["Which cardiac imaging tests use no radiation?","Echocardiography (TTE and TEE) and MRI."],
["What can a chest X-ray assess?","Cardiac size, relative chamber enlargement, pulmonary vascular changes, catheters and pacing leads."],
["What can a chest X-ray not assess?","Detailed myocardial function or valves."],
["Main disadvantages of transthoracic echo?","No direct information on the coronary arteries; image quality limited by technical factors such as body habitus."],
["What does colour Doppler show?","Blood flow and tissue motion, revealing abnormal flow from valve lesions or congenital defects."],
["Which echo technique quantifies valve lesions?","Spectral Doppler (pulsed wave and continuous wave)."],
["Two uses of contrast echocardiography?","LV opacification for function and wall motion; exclusion of LV thrombus."],
["Main indications for cardiac CT?","Coronary and graft angiography (± calcium score), pericardium, pulmonary veins and congenital disease, the aorta."],
["Calcium score vs CT coronary angiogram: which needs contrast?","The angiogram; the calcium score is non-contrast."],
["CTCA sensitivity, specificity and NPV?","99%, 64%, 99%: a rule-out test."],
["Non-invasive test best suited to exclude coronary artery disease?","CT coronary angiography."],
["Two things cardiac MRI does especially well?","Volume/function assessment and tissue characterisation (with no radiation)."],
["Name three disadvantages of cardiac MRI.","Any three: specialised equipment and staff, tailored protocols, contrast, safety issues, contraindicated in some, discomfort."],
["What is the first detectable step of the ischemic cascade, and the last?","Perfusion abnormality first; angina last."],
["Does a stress test without chest pain exclude ischemia?","No: angina is the last step of the ischemic cascade."],
["What does stress echo compare?","Wall motion at rest and during exercise or pharmacological stress."],
["Name the two nuclear isotopes on the slides.","Technetium-99m and thallium-201."],
["Normal at rest, reduced at stress on perfusion imaging?","Reversible defect: ischemia, viable tissue."],
["Reduced at rest and stress?","Fixed (matched) defect: infarction, tissue unlikely to be viable."],
["Which nuclear agent assesses viability?","Thallium."],
["Three indications for TEE?","TTE not sufficient; pre-op assessment for valve surgery; intraoperative or procedural guidance."],
["Risks of TEE?","Sedation, injury to mouth, teeth and esophagus, aspiration."],
["Which imaging test lets you treat during the test?","Cardiac catheterization (PCI)."],
["Name the complications of cardiac catheterization.","MI, stroke, death, vascular complications, renal injury from contrast."],
["Is cardiac catheterization only for the coronary arteries?","No: also intracardiac pressures, structure and function."]]},
{id:"c3-ie",title:"Infective Endocarditis",who:"Dr. Chandy",y:3,mins:25,
big:"Endocarditis is an infected vegetation on a valve or device; suspect it when infection, risk factors and cardiac or embolic findings meet, prove it with blood cultures plus echo (Duke criteria), and escalate to surgery for heart failure, uncontrolled infection or high embolic risk.",
los:["Recognize the presentation, major risk factors, and common organisms","Explain valve damage, embolization, and periannular complications","Apply the initial diagnostic approach and distinguish important alternatives","Explain treatment principles, surgical indications, and prevention"],
secs:[
{t:"Vegetations, risk factors and organisms",lo:[1],y:"H",h:`
<p class="why">Risk factor plus organism is how most stems point you to endocarditis.</p>
<ul><li><b>Infective endocarditis (IE):</b> microbial infection of an endocardial surface. A <span class="k">vegetation = platelets, fibrin, microorganisms and inflammatory material</span>, on valves or intracardiac devices.</li>
<li><b>Sterile vegetations</b> can occur without infection, so a valve mass always needs clinical and microbiological context.</li></ul>
<div class="box"><b>Who is at risk:</b> <span class="k">previous endocarditis, prosthetic valves or valve repair material</span>; structural valve disease and selected congenital lesions; cardiac devices, vascular access and healthcare exposure; <span class="k">injection drug use</span>. Risk factors raise suspicion, but their absence does not exclude IE.</div>
<table class="tbl"><tr><th>Organism</th><th>Context</th></tr>
<tr><td><span class="k">Staphylococcus aureus</span></td><td>Often aggressive; healthcare and injection drug exposure</td></tr>
<tr><td><span class="k">Viridans group streptococci</span></td><td>Oral flora; may present subacutely</td></tr>
<tr><td>Enterococcus species</td><td>Gastrointestinal or genitourinary source</td></tr>
<tr><td>Streptococcus gallolyticus</td><td>Associated with <b>colorectal neoplasia</b></td></tr></table>
`},
{t:"How infection becomes established",lo:[2],y:"M",h:`
<p class="why">This sequence explains why damaged valves and devices are the targets and why IE is hard to clear.</p>
<ol class="steps"><li><b>Endothelial injury</b> creates a platelet-fibrin surface.</li><li><b>Bacteremia</b> brings organisms to the valve.</li><li><b>Adherence and proliferation</b> produce an infected vegetation.</li><li><b>Persistence and biofilm</b> sustain the infection.</li></ol>
<p>So <span class="k">bacteremia plus a susceptible surface</span> can establish persistent infection.</p>
`},
{t:"How endocarditis causes harm",lo:[2],y:"H",h:`
<p class="why">Each clinical finding traces back to one of four mechanisms; linking finding to mechanism is the lecture's main skill.</p>
<table class="tbl"><tr><th>Mechanism</th><th>Result</th></tr>
<tr><td>Valve destruction</td><td><span class="k">Regurgitation and heart failure</span> (new regurgitant murmur, congestion)</td></tr>
<tr><td>Embolization of vegetation fragments</td><td><span class="k">Left-sided IE → systemic emboli</span> (brain, spleen, kidneys, limbs); <span class="k">right-sided IE → lungs</span> (pleuritic pain, respiratory symptoms)</td></tr>
<tr><td>Periannular extension</td><td><span class="k">Abscess and conduction disease</span> (new conduction abnormality on ECG)</td></tr>
<tr><td>Immune phenomena</td><td>Renal and peripheral findings</td></tr></table>
<p><b>Focused exam:</b> cardiac (regurgitant murmur, congestion); neurological (new focal deficit, altered consciousness); peripheral embolic, vascular or immune signs (Roth spots, peripheral infarcts). <b>Urgent concerns:</b> pulmonary edema, shock, new conduction abnormality.</p>
<p><b>Neurological terms:</b> septic embolus (infected material blocks a cerebral vessel); ischemic stroke (injury from lost supply); hemorrhagic transformation (bleeding into an ischemic area); <b>infective aneurysm</b> (infection weakens an artery wall).</p>
<p>Heart failure from valve damage can occur with a <b>preserved ejection fraction</b>: the regurgitation raises filling pressures and causes pulmonary congestion.</p>
`},
{t:"When to suspect it and the initial workup",lo:[1,3],y:"H",h:`
<p class="why">IE is not usually straightforward to diagnose; recognising the pattern early and ordering cultures plus echo is what is expected of you.</p>
<p><b>Suspect IE with:</b> fever or unexplained systemic illness plus a risk factor; persistent or characteristic bacteremia; new regurgitation, heart failure or an embolic event; acute sepsis, or a slower illness with fatigue and weight loss. A missing murmur does not exclude it.</p>
<ol class="steps"><li><span class="k">Blood cultures before antibiotics</span> when feasible.</li><li><span class="k">Echocardiography promptly</span>.</li><li>Organ function, ECG and suspected complications.</li><li>Never delay resuscitation in an unstable patient.</li></ol>
<div class="cmp"><div><h5>TTE</h5><ul><li>Usually the initial echo</li></ul></div><div><h5>TEE</h5><ul><li>Closer look at valves and surrounding structures</li><li>When suspicion persists despite a negative or limited TTE</li><li>Often needed for <b>prosthetic material, devices or suspected complications</b></li></ul></div></div>
<p><span class="k">A negative TTE does not exclude IE when suspicion remains high.</span></p>
<div class="case"><b>Case:</b> 55-year-old man with fatigue, weight loss and back pain; viridans streptococci in blood; L2-L3 osteomyelitis; then left and right heart failure. Echo: mitral vegetation with moderate-severe MR and aortic vegetation with cusp destruction and severe AR. One diagnosis links bloodstream, spine and heart.</div>
`},
{t:"Duke criteria and alternatives",lo:[3],y:"H",h:`
<p class="why">The modified Duke criteria organise the evidence, and the major criteria are the commonest exam item.</p>
<div class="cmp"><div><h5>Major criteria</h5><ul><li><span class="k">Typical organism in 2 separate blood cultures</span></li><li>Persistently positive cultures for any organism (≥2 drawn &gt;12 h apart)</li><li>Single positive culture for <i>Coxiella burnetii</i> or anti-phase I IgG &gt;1:800</li><li><span class="k">Echo positive</span>: vegetation, abscess, new partial dehiscence of a prosthetic valve, or new valve regurgitation</li></ul></div><div><h5>Minor criteria</h5><ul><li>Predisposition: predisposing heart condition or IVDU</li><li>Fever ≥38.0°C</li><li>Vascular: arterial emboli, septic pulmonary infarcts, mycotic aneurysm, intracranial hemorrhage, conjunctival hemorrhages, <b>Janeway lesions</b></li><li>Immunological: <b>Osler nodes, Roth spots</b>, rheumatoid factor, glomerulonephritis</li><li>Positive culture or microbiology not meeting major criteria</li></ul></div></div>
<p><span class="k">Two major criteria can establish definite clinical IE</span> (for example two culture sets with viridans streptococci plus a mitral vegetation on TEE). The 2023 Duke-ISCVID update adds molecular, advanced imaging and surgical evidence. Use the criteria alongside clinical judgment.</p>
<p class="small">This year's slides give only the two-major rule; they do not list the other combinations of major and minor criteria.</p>
<p><b>Alternatives to consider:</b> another bloodstream source; <b>sterile vegetations</b> in malignancy or autoimmune disease; degenerative strands, thrombus or other masses mimicking vegetation; and <b>culture-negative</b> genuine IE. Neither a positive culture nor an echo mass should be read alone.</p>
`},
{t:"Treatment, surgery and prevention",lo:[4],y:"H",h:`
<p class="why">Antibiotics treat infection but cannot rebuild a valve, which is why surgical referral is part of the core management.</p>
<ul><li>Start empirical antibiotics <b>after cultures</b> when feasible; tailor to organism, susceptibility, valve and complications.</li>
<li>Treatment is <span class="k">prolonged and usually begins intravenously</span>; selected stable patients may step down under specialist direction.</li></ul>
<table class="tbl"><tr><th>Surgical indication</th><th>Description</th></tr>
<tr><td><span class="k">Heart failure</span></td><td>Valve dysfunction or intracardiac fistula causing pulmonary edema or cardiogenic shock</td></tr>
<tr><td><span class="k">Persistent infection</span></td><td>Enlarging vegetation or persistent bacteremia despite appropriate antibiotics</td></tr>
<tr><td>Complication of infection</td><td>Local uncontrolled infection: abscess, heart block, penetrating lesion</td></tr>
<tr><td><span class="k">Prevention of embolism</span></td><td>Mobile vegetation &gt;10 mm, especially on the anterior mitral leaflet and after a previous embolic episode</td></tr></table>
<p>Timing is decided by an <b>Endocarditis Team</b>. New pulmonary edema from leaflet destruction means urgent stabilisation and surgical assessment, not finishing antibiotics first.</p>
<div class="box"><b>Prevention:</b> good oral health and regular dental care. <span class="k">Prophylaxis only for selected high-risk cardiac conditions</span>, for dental procedures that manipulate gingiva, tooth roots or oral mucosa. A cardiac risk factor does not automatically mean prophylaxis.</div>
<p class="small">The case went on to neurological complications and aortic and mitral valve replacement, with a mitral leaflet abscess.</p>
`}],
rr:["Vegetation = platelets, fibrin, microbes, inflammatory material; sterile vegetations exist.","Risk: previous IE, prosthetic valve or repair material, structural or congenital valve disease, devices and vascular access, injection drug use.","S. aureus aggressive (healthcare, injection); viridans strep oral, subacute; enterococcus GI/GU; S. gallolyticus colorectal neoplasia.","Mechanisms: valve destruction (regurgitation, HF), emboli (left → systemic, right → lungs), periannular extension (abscess, heart block), immune phenomena.","Blood cultures before antibiotics, then prompt echo; TTE first, TEE for prosthetics, devices, complications or high suspicion with negative TTE.","Duke major: typical organism in 2 cultures, persistent bacteremia, Coxiella, positive echo (vegetation, abscess, dehiscence, new regurgitation).","Duke minor: predisposition, fever ≥38, vascular (emboli, Janeway), immunological (Osler, Roth, GN, RF), lesser microbiology.","Two major criteria = definite clinical IE.","Treatment: prolonged, usually IV, tailored; surgery for HF, persistent or uncontrolled infection (abscess, heart block), or mobile vegetation >10 mm.","Dental prophylaxis only for selected high-risk patients and procedures that manipulate gingiva, roots or mucosa."],
cards:[
["What does a vegetation contain?","Platelets, fibrin, microorganisms and inflammatory material."],
["Can vegetations be sterile?","Yes, for example in malignancy or autoimmune disease."],
["Name four risk factors for IE.","Previous IE; prosthetic valve or repair material; structural/congenital valve disease; devices, vascular access, healthcare exposure; injection drug use."],
["Does coronary artery disease raise the risk of IE?","Not as a listed risk factor; IE risk comes from valve, device, procedure and bloodstream factors."],
["Which organism is typically aggressive and linked to healthcare and injection drug use?","Staphylococcus aureus."],
["Which organisms are oral flora and may present subacutely?","Viridans group streptococci."],
["Streptococcus gallolyticus IE should prompt a search for what?","Colorectal neoplasia."],
["Enterococcal IE suggests which source?","Gastrointestinal or genitourinary."],
["Four steps from bacteremia to established IE?","Endothelial injury (platelet-fibrin surface), bacteremia, adherence and proliferation, persistence with biofilm."],
["Where do emboli go in left- vs right-sided IE?","Left: systemic (brain, spleen, kidneys, limbs). Right: lungs."],
["What does periannular extension cause?","Abscess and conduction disease (heart block)."],
["Why can IE cause heart failure with a normal ejection fraction?","Valve destruction causes regurgitation that raises filling pressures and congests the lungs."],
["First two steps of the workup?","Blood cultures before antibiotics, then prompt echocardiography."],
["When is TEE needed in suspected IE?","Prosthetic material or devices, suspected complications, or persisting suspicion after a negative or limited TTE."],
["Does a negative TTE exclude IE?","No, not when suspicion remains high."],
["List the Duke major criteria.","Typical organism in 2 separate cultures; persistent bacteremia (≥2 cultures >12 h apart); single Coxiella culture or IgG >1:800; positive echo (vegetation, abscess, new prosthetic dehiscence, new regurgitation)."],
["Is fever a major or minor Duke criterion?","Minor (≥38.0°C)."],
["Are Osler nodes and Roth spots vascular or immunological criteria?","Immunological (minor)."],
["Are Janeway lesions vascular or immunological?","Vascular (minor)."],
["How many major criteria make definite clinical IE?","Two."],
["Two cultures with viridans strep plus a mitral vegetation on TEE?","Two major criteria: definite clinical IE."],
["Name three things that can mimic a vegetation or explain bacteremia.","Another bloodstream source; sterile vegetations (malignancy, autoimmune); strands, thrombus or other masses."],
["General shape of antibiotic treatment?","Prolonged, usually starting IV, tailored to organism, susceptibility, valve and complications."],
["Four surgical indications in IE?","Heart failure; persistent infection; complications such as abscess or heart block; prevention of embolism (mobile vegetation >10 mm)."],
["Confirmed IE with new pulmonary edema from leaflet destruction: next step?","Urgent stabilisation and Endocarditis Team or surgical assessment."],
["Who gets dental prophylaxis?","Only selected high-risk cardiac patients having procedures that manipulate gingiva, tooth roots or oral mucosa."],
["Infective aneurysm vs hemorrhagic transformation?","Infective aneurysm: infection weakens an artery wall. Hemorrhagic transformation: bleeding into an ischemic area."]]},
{id:"c3-pericard",title:"Pericardial Disease",who:"Dr. Blissett",y:3,mins:55,
big:"The pericardium causes three syndromes: inflammation (pericarditis: pleuritic pain, rub, diffuse ST elevation), fluid (effusion, which becomes tamponade when it stops the heart filling), and a stiff shell (constriction, which equalises filling pressures and mimics heart failure).",
los:["Describe the typical presentation of acute pericarditis","List the common causes of acute pericarditis","Summarise the diagnostic criteria for acute pericarditis","Describe the common causes of pericardial effusion","Describe the common presentations of patients with pericardial effusion","Describe the management of patients with pericardial effusion","Describe the common causes of pericardial constriction","Describe the investigations in patients with pericardial constriction"],
secs:[
{t:"The pericardium and causes of disease",lo:[2,4],y:"M",h:`
<p class="why">One list of causes serves both pericarditis and effusion, so learn it once.</p>
<p><b>Layers</b> (outside in): fibrous pericardium, parietal serous layer, <b>pericardial fluid</b> (normally about <span class="k">50 mL</span>), visceral serous layer, myocardium. <b>Functions:</b> stop infection spreading between lungs and heart, hold the heart in position, lubricate its movement.</p>
<div class="cmp"><div><h5>Infectious</h5><ul><li><span class="k">Viral most common</span>: enteroviruses, herpesviruses, adenovirus, parvovirus B19, HIV, COVID-19</li><li>Bacterial: <i>M. tuberculosis</i>, <i>Borrelia burgdorferi</i>, pneumococcus, staphylococcus</li><li>Fungal, parasitic: very rare</li></ul></div><div><h5>Non-infectious</h5><ul><li>Autoimmune: lupus, RA</li><li>Malignant: <b>metastatic common</b> (lung, breast, lymphoma); primary rare</li><li>Metabolic: <b>uremia</b>, myxedema</li><li>Traumatic/iatrogenic: penetrating or blunt injury, <b>post-pericardiotomy syndrome</b>, radiation</li><li>Drugs: lupus-like (methyldopa, INH, phenytoin), chemotherapy</li><li>Other: post-MI (acute vs Dressler's), amyloidosis, aortic dissection</li></ul></div></div>
`},
{t:"Acute pericarditis: presentation and ECG",lo:[1],y:"H",h:`
<p class="why">Pleuritic, positional pain with a rub and diffuse ST elevation is the classic stem, and it must be told apart from MI.</p>
<div class="cmp"><div><h5>Symptoms</h5><ul><li><span class="k">Sharp, pleuritic chest pain</span> (worse on inspiration)</li><li><span class="k">Worse supine, better sitting up and leaning forward</span></li><li>± fever; ± signs of systemic disease (malignancy, autoimmune, hypothyroidism)</li></ul></div><div><h5>Signs</h5><ul><li><span class="k">Pericardial friction rub</span></li><li>↑ WBC; ↑ ESR and CRP</li><li>± ↑ markers of myocardial injury (CK, troponin)</li></ul></div></div>
<p><b>Friction rub:</b> scratchy, can be transient, and <span class="k">triphasic</span>: atrial contraction (diastole), ventricular expansion (diastole), ventricular contraction (systole).</p>
<div class="box"><b>ECG:</b> <span class="k">widespread, concave-up ST elevation</span>, <span class="k">PR depression</span>, and <b>PR elevation in aVR</b> (the reciprocal lead).</div>
<table class="tbl"><tr><th>Stage</th><th>Timing</th><th>ECG</th></tr>
<tr><td>1</td><td>First 2 weeks</td><td>Widespread STE and PR depression, reciprocal changes in aVR</td></tr>
<tr><td>2</td><td>1-3 weeks</td><td>ST normalises; generalised T-wave flattening</td></tr>
<tr><td>3</td><td>3 to several weeks</td><td>Flattened T waves invert</td></tr>
<tr><td>4</td><td>Several weeks on</td><td>ECG returns to normal</td></tr></table>
`},
{t:"Acute pericarditis: diagnosis and treatment",lo:[3],y:"H",h:`
<p class="why">The ESC criteria are short and directly testable; so is the order of treatment lines.</p>
<div class="box"><b>Diagnosis (ESC 2015): <span class="k">2 of</span></b><ol><li>Pleuritic chest pain</li><li>Pericardial rub</li><li>New <span class="k">widespread ST elevation or PR depression</span></li><li>Pericardial effusion</li></ol><b>Supportive:</b> raised inflammatory markers (ESR, CRP, WBC); pericardial inflammation on CT or MRI.</div>
<div class="case"><b>Case:</b> 32-year-old man after 2 days of gastroenteritis; pleuritic pain, better leaning forward, scratchy sound in systole and diastole, normal JVP. WBC 17, ESR 65, CRP 15, troponin normal; diffuse STE, PR depression, PR elevation in aVR; normal CXR; trace effusion → <b>acute pericarditis after a viral illness</b>.</div>
<table class="tbl"><tr><th>Line</th><th>Treatment</th></tr>
<tr><td>First</td><td><span class="k">High-dose NSAIDs (1-2 weeks) + colchicine (3 months)</span>; steroids in some (autoimmune)</td></tr>
<tr><td>Second</td><td>Steroids</td></tr><tr><td>Third</td><td>Immune modulators (anakinra, IVIG, azathioprine)</td></tr><tr><td>Fourth</td><td>Pericardiectomy</td></tr></table>
<ul><li><span class="k">Colchicine reduces recurrences</span>; steroids can increase recurrence risk in some patients.</li><li><b>Exercise restriction for 3 months.</b></li><li>Complications: recurrent, chronic or constrictive pericarditis; associated myocarditis.</li></ul>
`},
{t:"Pericardial effusion and tamponade",lo:[5],y:"H",h:`
<p class="why">Speed of accumulation, not just volume, decides whether an effusion is harmless or life-threatening.</p>
<ul><li><b>Effusion</b> = more pericardial fluid than the normal ~50 mL; causes are those of pericarditis.</li>
<li><span class="k">Slow accumulation is tolerated</span>: up to 2 L before symptoms. <span class="k">Fast accumulation</span> can cause symptoms with only 200-300 mL.</li>
<li><b>Tamponade physiology</b> = pericardial fluid impairing cardiac filling; occurs in about 30% of large effusions.</li></ul>
<p><b>Symptoms</b> (often only with tamponade): pre-syncope, syncope, dyspnea, ankle edema, hiccups (phrenic irritation), dysphagia, symptoms of the cause.</p>
<table class="tbl"><tr><th>Situation</th><th>Exam</th></tr>
<tr><td>Small or moderate effusion</td><td>No signs</td></tr>
<tr><td>Large effusion</td><td><b>Ewart's sign</b>: dullness and reduced breath sounds below the left scapula</td></tr>
<tr><td>Tamponade</td><td><span class="k">Beck's triad: low BP, high JVP, muffled heart sounds</span>; <span class="k">pulsus paradoxus &gt;10-12 mmHg</span></td></tr></table>
<div class="box"><b>JVP:</b> a wave = atrial contraction; x descent = atrial emptying; v wave = ventricular contraction; y descent = ventricular filling. In <b>tamponade</b>: <span class="k">prominent x descent, blunted y descent</span> (the ventricles cannot fill).</div>
`},
{t:"Effusion: investigations and drainage",lo:[5,6],y:"H",h:`
<p class="why">Each test has one signature finding, and the drainage decision is a common question.</p>
<table class="tbl"><tr><th>Test</th><th>Finding</th></tr>
<tr><td>ECG</td><td><span class="k">Low voltage</span> in a large effusion (QRS &lt;5 mm limb leads, &lt;10 mm precordial); <span class="k">electrical alternans</span> in tamponade (QRS size alternates as the heart swings)</td></tr>
<tr><td>CXR</td><td>↑ cardiac silhouette if <b>&gt;250 mL</b>; "<b>water bottle heart</b>" if very large</td></tr>
<tr><td>Echo</td><td>Presence and size of effusion; signs of compression and tamponade</td></tr>
<tr><td>Others</td><td>Labs and CT for the underlying cause</td></tr></table>
<ul><li><b>Treat the underlying cause in all; drain some.</b> In tamponade, <span class="k">IV fluids or pressors</span> support BP while drainage is arranged.</li>
<li><b>Drain</b> therapeutically for <span class="k">tamponade</span> or suspected <span class="k">purulent</span> effusion; diagnostically for large effusions when malignancy or infection is suspected.</li>
<li>How: <b>pericardiocentesis</b> (needle) or a <b>pericardial window</b> (subxiphoid incision or VATS).</li></ul>
<p><b>Fluid analysis:</b> colour (hemorrhagic, chylous, purulent); CBC (↑ red cells in trauma, malignancy); protein (very high in TB, malignancy); culture and AFB (TB); cytology (malignancy, low yield); glucose (↓ in infection, RA, TB, malignancy); <span class="k">LDH high in fluid but normal in serum suggests malignancy</span>.</p>
<table class="tbl"><tr><th></th><th>Exudate</th><th>Transudate</th></tr>
<tr><td>Causes</td><td>Malignancy, infection, post-pericardiotomy, collagen vascular</td><td>Radiation, uremia, hypothyroidism, trauma</td></tr>
<tr><td>Specific gravity</td><td>&gt;1.015</td><td>&lt;1.015</td></tr><tr><td>Total protein (g/dL)</td><td>&gt;3.0</td><td>&lt;3.0</td></tr>
<tr><td>Fluid:serum protein</td><td>&gt;0.5</td><td>&lt;0.5</td></tr><tr><td>Fluid:serum LDH</td><td>&gt;0.6</td><td>&lt;0.6</td></tr><tr><td>Fluid:serum glucose</td><td>&lt;1.0</td><td>&gt;1.0</td></tr></table>
<div class="case"><b>Case:</b> 55-year-old smoker, 6 months of cough with hemoptysis, 15 lb weight loss, progressive dyspnea; BP 85/73, HR 120, high JVP, muffled sounds (Beck's triad). ECG sinus tachycardia with electrical alternans; big silhouette; echo large effusion with a swinging heart → urgent pericardiocentesis: bloody, low glucose, LDH ratio 0.8, cytology lung adenocarcinoma.</div>
`},
{t:"Constrictive pericarditis: mechanism and signs",lo:[7],y:"H",h:`
<p class="why">Constriction looks like heart failure with a normal ejection fraction; the JVP and the history of pericardial injury give it away.</p>
<ol class="steps"><li>The pericardium becomes <b>thickened, stiff or calcified</b> and loses compliance.</li><li>It cannot expand as the heart fills in diastole → impaired filling.</li><li>High intracardiac pressures with <span class="k">equalisation of pressures in all four chambers</span>.</li></ol>
<p><b>Causes:</b> <span class="k">idiopathic or after pericarditis (45%)</span>, <span class="k">post-surgical / post-cardiotomy (25%)</span>, <span class="k">chest irradiation (20%)</span>, e.g. mantle radiation for lymphoma; rheumatologic (RA, lupus); end-stage renal disease; malignancy; <b>tuberculosis (most common in developing countries)</b>.</p>
<p><b>Presentation</b> (from high filling pressures): fatigue, weakness, ↓ exercise tolerance; right heart failure (ascites, pedal edema); left heart failure (exertional dyspnea, orthopnea, PND, cough). Symptoms mimic other heart disease, so keep a high index of suspicion.</p>
<div class="box"><b>Exam:</b><ul><li>Elevated JVP with a <span class="k">prominent y descent</span></li><li><span class="k">Kussmaul's sign</span>: JVP fails to fall, or rises, on inspiration</li><li><span class="k">Pericardial knock</span>: early diastolic, loud, high-pitched (rapid equalisation of filling pressures)</li><li>Hepatomegaly or features of cirrhosis, ascites, peripheral edema</li></ul></div>
`},
{t:"Constrictive pericarditis: investigations and treatment",lo:[8],y:"H",h:`
<p class="why">No single test is diagnostic, so each modality contributes one clue; the catheter signs are the classic ones.</p>
<table class="tbl"><tr><th>Test</th><th>Findings</th></tr>
<tr><td>ECG</td><td>No specific findings: LA enlargement, AF, non-specific T changes, low voltage</td></tr>
<tr><td>Echo</td><td>Pericardial thickness hard to see on TTE; <b>normal systolic function</b>, diastolic dysfunction, <b>plethoric IVC</b>, <span class="k">septal bounce</span>, respirophasic septal motion</td></tr>
<tr><td>CXR and CT</td><td><span class="k">Pericardial calcification</span></td></tr>
<tr><td>Cardiac MRI</td><td>Pericardial thickness, enhancement after gadolinium, respirophasic septal motion</td></tr>
<tr><td>Hemodynamic catheterization</td><td><span class="k">Elevated, equalised pressures in all four chambers</span>; <span class="k">"square root sign"</span> (dip then plateau of early diastolic filling); <b>ventricular interdependence</b></td></tr></table>
<p><b>Ventricular interdependence:</b> the fixed shell means one ventricle can only fill at the other's expense. On inspiration more blood enters the RV, the <b>septum bows into the LV</b>, and RV systolic pressure rises as LV pressure falls; expiration reverses it.</p>
<p><b>Treatment:</b> treat the heart failure (<b>diuretics, low-salt diet</b>); treat inflammation, especially with late gadolinium enhancement on MRI (NSAIDs, colchicine, steroids, anakinra, azathioprine); <span class="k">surgical pericardiectomy, earlier is better</span>.</p>
`}],
rr:["Normal pericardial fluid ~50 mL; viral causes most common; metastatic tumour (lung, breast, lymphoma), uremia, post-pericardiotomy, drugs, post-MI also cause disease.","Pericarditis: sharp pleuritic pain, worse supine, better leaning forward; triphasic scratchy rub; ↑ WBC, ESR, CRP; ± troponin.","ECG: widespread concave-up STE, PR depression, PR elevation in aVR; 4 stages over weeks.","ESC 2015: 2 of pleuritic pain, rub, widespread STE or PR depression, effusion; supportive: inflammatory markers, CT/MRI inflammation.","Treatment: NSAIDs 1-2 weeks + colchicine 3 months (fewer recurrences), then steroids, immune modulators, pericardiectomy; exercise restriction 3 months.","Effusion: slow up to 2 L tolerated; fast 200-300 mL can be symptomatic; tamponade in ~30% of large effusions.","Tamponade: Beck's triad (low BP, high JVP, muffled sounds), pulsus paradoxus >10-12 mmHg, prominent x and blunted y descent, electrical alternans.","Large effusion: low voltage (<5 mm limb, <10 mm precordial), Ewart's sign, CXR silhouette ↑ if >250 mL (water bottle).","Drain for tamponade or purulent effusion (therapeutic) or suspected malignancy/infection (diagnostic); pericardiocentesis or window.","Constriction: idiopathic/post-pericarditis 45%, post-cardiotomy 25%, radiation 20%, TB in developing countries; prominent y, Kussmaul, knock; septal bounce, calcification, equalised pressures, square root sign; pericardiectomy early."],
cards:[
["Normal volume of pericardial fluid?","About 50 mL."],
["Three functions of the pericardium?","Prevent spread of infection between lungs and heart, keep the heart in position, lubricate its movement."],
["Where does pericardial fluid lie?","Between the parietal and visceral layers of the serous pericardium."],
["Most common cause of acute pericarditis?","Viral infection."],
["Name four non-infectious causes of pericarditis or effusion.","Any four: lupus/RA, metastatic cancer (lung, breast, lymphoma), uremia, myxedema, trauma, post-pericardiotomy, radiation, drugs (methyldopa, INH, phenytoin, chemotherapy), post-MI/Dressler's, amyloidosis, aortic dissection."],
["Typical pain of acute pericarditis?","Sharp, pleuritic, worse lying flat, better sitting up and leaning forward."],
["Describe the pericardial friction rub.","Scratchy, can be transient, triphasic: atrial contraction, ventricular expansion (both diastole) and ventricular contraction (systole)."],
["Three ECG features of acute pericarditis?","Widespread concave-up ST elevation, PR depression, PR elevation in aVR."],
["ECG stage 3 of pericarditis?","Flattened T waves become inverted (3 to several weeks)."],
["ESC 2015 diagnostic criteria for acute pericarditis?","2 of: pleuritic chest pain, pericardial rub, new widespread STE or PR depression, pericardial effusion."],
["Is elevated troponin a diagnostic criterion for pericarditis?","No; inflammatory markers and CT/MRI inflammation are supportive criteria only."],
["First-line treatment of acute pericarditis?","High-dose NSAIDs for 1-2 weeks plus colchicine for 3 months, with exercise restriction for 3 months."],
["What does colchicine add, and what can steroids do?","Colchicine reduces recurrences; steroids can increase recurrence risk in some patients."],
["Complications of acute pericarditis?","Recurrent, chronic or constrictive pericarditis; associated myocarditis."],
["How much fluid causes symptoms if it accumulates fast vs slowly?","Fast: 200-300 mL. Slow: up to 2 L may be tolerated."],
["Define tamponade physiology.","Pericardial fluid that impairs cardiac filling (about 30% of large effusions)."],
["Beck's triad?","Low blood pressure, high JVP, muffled heart sounds."],
["Pulsus paradoxus threshold in tamponade?","More than 10-12 mmHg."],
["JVP waveform in tamponade?","Prominent x descent, blunted y descent."],
["What is Ewart's sign?","Dullness and reduced breath sounds below the left scapula in a large effusion."],
["ECG of a large effusion vs tamponade?","Large effusion: low voltage (<5 mm limb, <10 mm precordial). Tamponade: electrical alternans."],
["Cause of electrical alternans?","The heart swinging within a large effusion."],
["At what volume does the cardiac silhouette enlarge on CXR?","More than 250 mL (\"water bottle heart\" if very large)."],
["How do you stabilise BP in tamponade while preparing to drain?","IV fluids or pressors."],
["Indications to drain an effusion?","Therapeutic: tamponade, suspected purulent effusion. Diagnostic: large effusion with suspected malignancy or infection."],
["Fluid LDH high but serum LDH normal suggests?","Malignancy."],
["Exudate cut-offs for fluid:serum protein and LDH?","Protein >0.5; LDH >0.6."],
["Three commonest causes of constrictive pericarditis with percentages?","Idiopathic/post-pericarditis 45%, post-cardiotomy 25%, chest irradiation 20%."],
["Most common cause of constriction in developing countries?","Tuberculosis."],
["JVP in constriction?","Elevated with a prominent y descent, and Kussmaul's sign."],
["Define Kussmaul's sign.","Lack of the expected fall, or a rise, in JVP on inspiration."],
["What is the pericardial knock?","A loud, high-pitched early diastolic sound from rapid equalisation of filling pressures in constriction."],
["Echo features of constriction?","Normal systolic function, diastolic dysfunction, plethoric IVC, septal bounce, respirophasic septal motion."],
["Catheter findings in constriction?","Elevated, equalised pressures in all four chambers; square root sign; ventricular interdependence."],
["In constriction on inspiration, which way does the septum move?","Toward the LV (RV fills at the LV's expense), with a rise in JVP."],
["Definitive treatment of constrictive pericarditis?","Surgical pericardiectomy, earlier is better (plus diuretics and low salt; anti-inflammatories if MRI shows enhancement)."]]}
]}
);
