// Week 7 · The Older Adult (Oct 13–15, 2026)
// Module 23 (Periodic Health Encounter for Older Adults) has not arrived; it belongs in group 1 as id "w7-phe".
BK.weeks.push({n:7, title:"The Older Adult: Aging, Mind and Function", blurb:"How to tell normal aging from disease, how to take a geriatric history, how to screen mood and cognition and sort normal aging from MCI, dementia, delirium and depression, why frailty and falls matter, who on the team helps, and a first approach to localizing a lesion in the nervous system.", groups:[
{name:"1 · Aging and the geriatric assessment", lectures:[
{id:"w7-aging", title:"Growing Older: Normal Aging to Disease", who:"Dr. Alishya Burrell", y:3, mins:9,
big:"Normal aging shrinks every system's reserve (homeostenosis) but does not by itself cause disease; a change only counts as aging if it is cumulative, progressive, universal, intrinsic and deleterious, so incontinence, hypertension or memory loss must never be written off as 'just getting old'.",
los:["Explain the impact of ageism on the care older adults receive","Define healthy aging and the factors and behaviors associated with healthy aging and longevity","Define life-span and life-expectancy and describe these within the Canadian context","Apply the 5 criteria required to attribute a biologic impairment to aging in order to discriminate between aging and disease","Define the terms age related changes, disease related changes and usual aging","Summarize the physiological and anatomical changes that occur in humans due to aging","Explain how age related changes increase an older adult's risk of falls"],
secs:[
{t:"Ageism and what it does to care", lo:[1], y:"M", h:`
<p class="why">Ageism is the reason treatable disease gets missed in older adults: both the patient and the doctor can blame the symptom on age.</p>
<p><b>Ageism</b> = negative <i>or positive</i> stereotypes, prejudice or discrimination against (or to the advantage of) older people because of their chronological age or because they are seen as "old" (Larsen and Solem, 2009). It is common and shaped by the media.</p>
<div class="cmp"><div><h5>Patients may</h5><ul><li>Under-report symptoms</li><li>Put <span class="k">incontinence, cognitive decline and hypertension</span> down to normal aging and not seek treatment</li></ul></div><div><h5>Physicians may</h5><ul><li><span class="k">Fail to separate age changes from treatable disease</span> and under-treat</li><li>Ration resources</li><li>Avoid older adults</li></ul></div></div>
<p class="mn">Alex Comfort: "Old people are people who have lived a certain number of years and that is all."</p>
`},
{t:"Healthy aging and living to 100", lo:[2], y:"M", h:`
<p class="why">These are the lifestyle targets you'll counsel on, and the BMI point is a classic trap: in later life, thin is not protective.</p>
<p><b>Health</b> (WHO): complete physical, mental and social wellbeing, not merely the absence of disease. <b>Healthy aging</b> (Health Canada): a <span class="k">life-long process</span> of optimizing opportunities to improve and preserve health, wellness, independence and quality of life, and of managing life transitions well.</p>
<table class="tbl"><tr><th>Behaviour linked to healthy aging</th><th>Detail on the slide</th></tr>
<tr><td>No smoking</td><td>A substantial smoking history is rare in centenarians</td></tr>
<tr><td>Diet</td><td>High in plants, nuts and legumes; Mediterranean; no snacking between meals</td></tr>
<tr><td>Weight</td><td><span class="k">BMI 24–30 in later life</span> (not the 18.5–24.9 target for younger adults)</td></tr>
<tr><td>Sleep</td><td>7–8 hours a night</td></tr>
<tr><td>Alcohol</td><td>Limited</td></tr>
<tr><td>Exercise</td><td><span class="k">150 min/week aerobic</span>, resistance training 2×/week, balance training if mobility problems</td></tr>
<tr><td>Social</td><td>Stay socially engaged</td></tr></table>
<p class="small">Why a higher BMI: in an older adult a low BMI can reflect chronic disease and frailty, while a BMI of 24–30 is linked with living longer.</p>
<p><b>Things that don't work in humans:</b> recombinant <b>growth hormone</b> (GH and IGF-1 fall with age) raised lean mass and cut fat but did <span class="k">not improve strength or function</span>. <b>Caloric restriction</b> lowers oxidative damage and lengthens life in animals, but there is <b>no evidence</b> it does in people.</p>
<p><b>Centenarians</b> (age 100+): about 1 in 10,000 in Western society; women outnumber men <b>5:1</b>. The New England Centenarian Study found most centenarians did <i>not</i> have Alzheimer disease, rarely got common late-life diseases and bounced back better. Linked factors: lean, rarely heavy smokers, women who naturally had a child after 40 (4× as likely), a first-degree relative who lived very long (50%), low neuroticism and high extraversion, longevity genes.</p>
<ul><li>Their offspring have 62% lower all-cause mortality and 85% lower heart disease mortality than controls.</li>
<li>Lifestyle and environment matter most for reaching the <b>mid-80s</b>; beyond that <span class="k">genetics matters more</span> ("pick your parents well").</li>
<li>281 genetic markers (pointing to at least 130 genes) predict reaching 105+ with 85% accuracy. Centenarians carry as many disease-risk variants as anyone; their edge seems to come from longevity-associated variants.</li></ul>
`},
{t:"Life span, life expectancy and Canada's aging population", lo:[3], y:"H", h:`
<p class="why">Two terms people mix up, and the demographic shift that means most of your career will be spent caring for older adults.</p>
<div class="cmp"><div><h5>Life span</h5><p>The <span class="k">maximum</span> age a species can reach, set by its oldest documented individual. Human life span = <span class="k">122 years</span> (Jeanne Calment, 1875–1997).</p></div><div><h5>Life expectancy</h5><p>The <span class="k">average</span> number of years a person can expect to live, based on year of birth and current age.</p></div></div>
<p><b>Canada's pyramid is becoming a rectangle.</b> Immigration, the post-war baby boom, falling infant mortality, then a falling birth rate and rising life expectancy have reshaped the population:</p>
<table class="tbl"><tr><th>When</th><th>Children : older adults</th></tr>
<tr><td>Mid-1950s</td><td>4 : 1</td></tr>
<tr><td>Now</td><td>1 : 1</td></tr>
<tr><td>2050 (projected)</td><td><span class="k">1 : 2</span></td></tr></table>
<p>Because older adults also use the health system more, <span class="k">most physicians will spend more than 50% of their time</span> caring for older adults.</p>
<div class="case">George, 85, the youngest of 13, has 5 children and 8 grandchildren: fewer children per family, lower infant mortality and longer life expectancy in one family tree.</div>
`},
{t:"Aging or disease? Strehler's five criteria", lo:[4,5], y:"H", h:`
<p class="why">The core skill of the lecture: before you call a change "normal aging", check it against all five criteria. If it fails any, look for disease.</p>
<p><b>Normal aging (Strehler, 1962)</b> is gradual biological impairment that meets <span class="k">all 5 criteria</span>:</p>
<table class="tbl"><tr><th>Criterion</th><th>Meaning</th></tr>
<tr><td><b>C</b>umulative</td><td>Builds up over time</td></tr>
<tr><td><b>P</b>rogressive</td><td>Gets steadily worse</td></tr>
<tr><td><b>U</b>niversal</td><td>Happens to <span class="k">everyone</span> in the species</td></tr>
<tr><td><b>I</b>ntrinsic</td><td>Would happen even in a perfect environment</td></tr>
<tr><td><b>D</b>eleterious</td><td>Compromises normal biological function</td></tr></table>
<table class="tbl"><tr><th>Term</th><th>Definition</th><th>Example from the notes</th></tr>
<tr><td><b>Age related change</b></td><td>Occurs universally in a species as the individual ages</td><td>Presbycusis, osteopenia, diastolic dysfunction</td></tr>
<tr><td><b>Usual aging</b></td><td>Advanced age brings <span class="k">higher susceptibility to and prevalence of</span> certain diseases</td><td>Hypertension and osteoporosis are common in old age, but not universal</td></tr>
<tr><td><b>Disease related change</b></td><td>Caused by disease, not by growing older; <span class="k">not universal</span></td><td>Macular degeneration, COPD, peripheral neuropathy</td></tr></table>
<div class="case">Reno (81: heart disease, diabetes, strokes, osteoarthritis, 3 evening falls) and Antoinette (79: multiple cancers, osteopenia, glaucoma) ask "Is this just normal aging?" Only Antoinette's osteopenia is an age related change. Everything else is disease, and Reno's falls need a work-up.</div>
`},
{t:"What aging does to each system", lo:[5,6], y:"H", h:`
<p class="why">Exam questions give a finding and ask: normal aging or disease? This table is the answer key.</p>
<table class="tbl"><tr><th>System</th><th>Normal age changes</th><th>Bottom line</th><th>Not normal aging</th></tr>
<tr><td>Vital signs</td><td>Baroreceptors less responsive; poorer thermoregulation</td><td>More <span class="k">orthostatic hypotension</span>; over- or under-heating</td><td>Fever: always take it seriously</td></tr>
<tr><td>Volume</td><td>Less thirst; less ADH sensitivity and night-time ADH; more fat, less water; can't concentrate urine as well</td><td>Dehydration, orthostatic hypotension, nocturia</td><td></td></tr>
<tr><td>Musculoskeletal</td><td>Less muscle bulk and strength; bone loss; cartilage less watery</td><td>Mobile, but a smaller insult can take mobility away</td><td><span class="k">Osteoporosis</span> (osteopenia is normal)</td></tr>
<tr><td>Vision</td><td>Smaller pupils; thicker, stiffer lens; lower acuity and night vision; cataracts</td><td>Harder to see, especially at night</td><td>Macular degeneration</td></tr>
<tr><td>Hearing</td><td>Thicker tympanic membrane; presbycusis; poorer pitch and speech discrimination</td><td><span class="k">High-frequency loss is normal</span></td><td>Other patterns of hearing loss</td></tr>
<tr><td>Nervous system</td><td>Variable cortical neuron loss; fewer spinal cord neurons; lower brain weight</td><td>Less functional reserve</td><td>Peripheral neuropathy</td></tr>
<tr><td>Cardiovascular</td><td>Lower maximal heart rate; stiffer, slower-relaxing ventricles; blunted response to sympathetic drive</td><td><span class="k">Diastolic dysfunction is normal</span></td><td><span class="k">Hypertension</span></td></tr>
<tr><td>Respiratory</td><td>Less gas-exchange surface (loss of elastic tissue); FEV falls</td><td>Breathing should not be a problem</td><td>COPD</td></tr>
<tr><td>Immune</td><td>Weaker antibody response to vaccines; less skin allergic response</td><td>Infection can occur <span class="k">without fever or pus</span>; vaccines still matter (including for contacts)</td><td>Autoimmune disease</td></tr>
<tr><td>Genitourinary</td><td>Men: bigger prostate, less penile sensitivity. Women: less estrogen and progesterone, shorter urethra, thinner endometrium. Both: more involuntary bladder contractions, higher residual volume, smaller capacity</td><td>Older adults still want to be sexually active; bladders empty less completely</td><td><span class="k">Incontinence</span></td></tr></table>
`},
{t:"Homeostenosis: why aging raises the risk of falls", lo:[6,7], y:"H", h:`
<p class="why">This ties the system changes to the week's commonest presentation, the fall.</p>
<p><b>Homeostasis</b> = keeping the internal environment steady despite outside changes. <b>Homeostenosis</b> = the <span class="k">age-related narrowing of that ability because functional reserve shrinks</span>. The older adult copes fine at rest but has less room to absorb a stressor.</p>
<p>Age changes that push toward a fall:</p>
<ul><li><b>Vital signs and volume</b>: orthostatic hypotension, dehydration, nocturia (getting up at night)</li>
<li><b>Musculoskeletal</b>: less strength; a smaller insult costs mobility</li>
<li><b>Vision</b>: poor night vision</li></ul>
<div class="case">Back to Reno: aging alone narrowed his reserve, but it is his heart disease, diabetes, strokes and osteoarthritis that use up what is left. <span class="k">Normal aging raises fall risk somewhat; disease on top raises it exponentially.</span> Without those diseases he should have stayed independent.</div>
<p class="small">The full approach to a fall is in Frailty and Falls.</p>
`}
],
rr:["Ageism: patients blame incontinence, memory loss and hypertension on age; doctors under-treat, ration and avoid.","Healthy aging: no smoking, Mediterranean diet, BMI 24–30 in later life, 7–8 h sleep, little alcohol, 150 min/week aerobic + resistance 2×/week, social engagement.","Growth hormone and caloric restriction: no proven benefit to function or longevity in humans.","Life span = maximum age for the species (122, Calment); life expectancy = average expected years.","Children : older adults went 4:1 (1950s) → 1:1 now → 1:2 by 2050; >50% of physician time will be older adults.","Strehler's normal aging: cumulative, progressive, universal, intrinsic, deleterious (all five).","Age related = universal; usual aging = more disease with age; disease related = not universal.","Normal: presbycusis, osteopenia, diastolic dysfunction, cataracts, nocturia. Not normal: hypertension, osteoporosis, incontinence, macular degeneration, neuropathy, COPD.","Homeostenosis = shrinking reserve; aging raises fall risk a little, disease on top raises it exponentially."],
cards:[["Define ageism.","Negative or positive stereotypes, prejudice or discrimination against (or in favour of) older people based on age or on being seen as old."],["Three symptoms patients often wrongly blame on aging?","Incontinence, cognitive decline and hypertension."],["How does ageism change physician behaviour?","Failing to separate aging from treatable disease, under-treating, rationing resources and avoiding older adults."],["Health Canada's definition of healthy aging in a phrase?","A life-long process of optimizing opportunities to preserve health, wellness, independence and quality of life."],["Target BMI linked with longer life in older adults?","24–30 (a low BMI may signal chronic disease and frailty)."],["Exercise recommendation on the slide?","150 min/week aerobic activity, resistance training twice a week, balance training if mobility problems."],["Does growth hormone help older adults?","It raises lean mass and lowers fat but does not improve strength or function."],["Does caloric restriction extend human life?","No evidence in humans (only in some animals)."],["Female to male ratio of centenarians?","5:1."],["When does genetics take over from lifestyle in longevity?","After about the mid-80s."],["Life span vs life expectancy?","Life span = maximum age reached by the species (122 years in humans); life expectancy = average years expected from birth year and age."],["Children to older adults ratio projected for 2050 in Canada?","1 child : 2 older adults."],["Strehler's 5 criteria for normal aging?","Cumulative, progressive, universal, intrinsic, deleterious."],["Define usual aging.","Advanced age is often associated with increased susceptibility to and prevalence of certain diseases."],["Define disease related change.","A change due to disease, not merely growing older, and not universal."],["Osteopenia or osteoporosis: which is normal aging?","Osteopenia. Osteoporosis is disease."],["Diastolic dysfunction or hypertension: which is normal aging?","Diastolic dysfunction. Hypertension is not."],["Which type of hearing loss is normal with age?","High-frequency loss (presbycusis)."],["Why can infection be missed in older adults?","Afebrile infection is common; infection may occur without fever or pus."],["Why do older adults get nocturia and dehydration?","Less thirst, less ADH sensitivity and night ADH, poorer urine concentration, more fat relative to water."],["Define homeostenosis.","Age-related decline in homeostasis due to diminished functional reserve."],["Which normal age changes raise fall risk?","Orthostatic hypotension, volume changes/nocturia, loss of muscle strength, poorer (night) vision."]]}
,
{id:"w7-cga", title:"Comprehensive Geriatric History Explained", who:"Dr. Alishya Burrell", y:3, mins:11,
big:"A geriatric history adds what the usual history misses, organized by the 5Ms (Mind, Mobility, Medications, Multicomplexity, Matters most): who supports the patient, what they can still do (BADLs and IADLs), whether they actually take their pills, and the symptoms older adults don't volunteer.",
los:["Use the Geriatric 5Ms to frame the assessment of an older adult","Adapt the interview for hearing and visual impairment and know when a collateral history is needed","Take a geriatric social and functional history (BADLs and IADLs)","Take a comprehensive medication history: adherence, prescription and non-prescription drugs, immunizations, allergies and intolerances, and drug coverage","Complete a geriatric review of systems and know the parts of a Comprehensive Geriatric Assessment"],
secs:[
{t:"The Geriatric 5Ms and the CGA", lo:[1], y:"H", h:`
<p class="why">"Unsure where to start with an older adult? Fall back on the 5Ms." This is the frame for the whole week.</p>
<div class="case"><b>The "typical" history:</b> Doris, 79. PMH hypertension, asthma, osteoporosis. Meds ramipril 5 mg daily, alendronate 70 mg weekly. Widowed, non-smoker, rare alcohol. Complete, yet it misses almost everything that will decide her care.</div>
<table class="tbl"><tr><th>M</th><th>What the typical history missed about Doris</th></tr>
<tr><td><b>Multicomplexity</b></td><td>How well are her conditions controlled, and what impact do they have?</td></tr>
<tr><td><b>Medications</b></td><td>Has a comprehensive medication history been done?</td></tr>
<tr><td><b>Mobility</b></td><td>How does she function and get around at home?</td></tr>
<tr><td><b>Mind</b></td><td>Any concerns about her memory (and mood)?</td></tr>
<tr><td><b>Matters most</b></td><td>What does she value and prioritize?</td></tr></table>
<p>The <b>Comprehensive Geriatric Assessment (CGA)</b> takes longer than a usual assessment but is an <span class="k">evidence-based way to prevent deaths and nursing home admissions</span>.</p>
<p><b>Outline of the geriatric history:</b></p>
<ol class="steps"><li>Past medical history (<span class="k">including mental health</span>)</li><li>Medication history</li><li>Social history</li><li>Functional history</li><li>Geriatric review of systems</li></ol>
<p class="small">No objectives were listed for this module; the ones above are built from its take-home points.</p>
`},
{t:"Communicating: hearing, vision and the collateral history", lo:[2], y:"M", h:`
<p class="why">You can't assess memory in someone who can't hear or see the test, and some patients can't give an accurate history at all.</p>
<div class="cmp"><div><h5>Hearing impairment</h5><p>Over age 75: <span class="k">48% of men, 37% of women</span>.</p><ul><li>Lower your pitch</li><li>Articulate clearly</li><li>Face the patient</li><li>Ask for feedback</li><li>Check the hearing aid</li></ul></div><div><h5>Visual impairment</h5><ul><li>Find and clean the glasses</li><li>Don't sit in front of a light source</li><li>Use cognitive tests' versions for visual impairment</li></ul><p class="small">Many clinics keep kits with reading glasses and other aids at the front desk.</p></div></div>
<p><b>Collateral history</b> = speaking with someone who knows the patient well (spouse, family, friend, caregiver). <span class="k">Essential when assessing cognition</span>, and in anyone with communication problems, cognitive problems, unintentional minimization or poor insight.</p>
<p class="mn">Pro tip: write the plan down for the patient. It reminds them and helps a caregiver who wasn't at the visit.</p>
`},
{t:"Social history: who is around to help", lo:[3], y:"H", h:`
<p class="why">The social history predicts where the patient ends up after a hospital stay, and it changes how you read every test.</p>
<p>The <b>social history is WHO</b> is around to help; the <b>functional history is WHAT</b> they need help with.</p>
<table class="tbl"><tr><th>Area</th><th>Ask about</th></tr>
<tr><td>Personal</td><td>First language, <span class="k">education level</span>, work, hobbies, clubs, income</td></tr>
<tr><td>Environment</td><td>Living setting, <span class="k">stairs</span></td></tr>
<tr><td>Substances</td><td>Alcohol, smoking, cannabis</td></tr>
<tr><td>Supports</td><td>Family, friends, neighbours, home care</td></tr>
<tr><td>Future planning</td><td><span class="k">Power of attorney, advance care plans</span></td></tr></table>
<ul><li>People who <span class="k">live alone</span> are more likely to be discharged to a nursing home.</li>
<li>Patients with <span class="k">stairs at home</span> have longer hospital stays.</li></ul>
<div class="case">Doris has a low level of education and English is her second language. That affects the whole assessment, including communication and how you read her memory testing.</div>
`},
{t:"Functional history: BADLs and IADLs", lo:[3], y:"H", h:`
<p class="why">Function is what separates MCI from dementia and decides how much help someone needs; you'll use DEATH and SHAFT all week.</p>
<div class="cmp"><div><h5>Basic ADLs: <span class="k">DEATH</span></h5><ul><li><b>D</b>ressing</li><li><b>E</b>ating</li><li><b>A</b>mbulating (transferring, walking)</li><li><b>T</b>oileting (and continence)</li><li><b>H</b>ygiene (grooming, bathing)</li></ul></div><div><h5>Instrumental ADLs: <span class="k">SHAFT</span></h5><ul><li><b>S</b>hopping</li><li><b>H</b>ousekeeping</li><li><b>A</b>ccounting (finances)</li><li><b>F</b>ood preparation</li><li><b>T</b>elephone</li></ul><p class="small">The full list also includes driving and medication management.</p></div></div>
<p>BADLs are simple self-care; <b>IADLs are complex tasks needing higher cognition</b>, so they tend to be lost first. The CGA template rates each as <b>independent, assisted or dependent</b>, and notes assistive devices and mobility aids.</p>
<p class="k">Always ask whether it is a change from baseline, and why.</p>
<p>Function can be lost to cognition, but also to pain, poor mobility or poor hearing or vision.</p>
`},
{t:"The comprehensive medication history", lo:[4], y:"H", h:`
<p class="why">A medication list is not a medication history; older adults on several drugs often don't take them as prescribed, and you only find out by asking and counting.</p>
<p>Beyond name and dose, a complete history covers five things:</p>
<ol class="steps"><li><b>Adherence</b>: do they take it, do they understand it, do they use aids?</li><li><b>Prescription and non-prescription</b> drugs: name, dose, frequency, special instructions, over-the-counter use</li><li><b>Immunizations</b>: annual influenza, shingles, pneumonia, COVID-19</li><li><b>Allergies and intolerances</b></li><li><b>Coverage</b>: Ontario Drug Benefit (ODB) and private insurance</li></ol>
<p class="k">Ask patients to bring ALL their medications (prescription and non-prescription) to the visit. Lists are notoriously inaccurate and can't show adherence.</p>
<div class="case"><b>Doris's pill bottles:</b> ramipril 5 mg daily, 90 dispensed 2 months ago, 60 left, so about 30 doses taken in about 60 days (roughly half). Alendronate 70 mg weekly, 13 dispensed 2 months ago, 10 left, so 3 doses in about 8–9 weeks (about a third).</div>
<div class="cmp"><div><h5>Why people don't take meds as prescribed</h5><ul><li>Complicated regimen</li><li>Cost</li><li>Don't understand benefit or risk</li><li>Side effects</li><li>Cognitive impairment</li><li>Disinterest</li><li>Physical limitations</li><li>Polypharmacy</li></ul></div><div><h5>What you can do</h5><ul><li>Explore the reasons</li><li>Simplify (once daily if possible)</li><li>One drug for two problems</li><li>Cheaper drug or fewer side effects</li><li>Educate</li><li>Medication aids: dosette, blister pack, timer with audio reminder (need some dexterity)</li><li>Assess cognition</li><li>Pharmacist one-on-one review</li></ul></div></div>
<table class="tbl"><tr><th></th><th>Drug allergy</th><th>Drug intolerance</th></tr>
<tr><td>Mechanism</td><td>Usually <span class="k">type 1 hypersensitivity</span>: an abnormal immune response</td><td>Gut microbiome changes or cross-reactivity with organs (often neurological)</td></tr>
<tr><td>Looks like</td><td>Mild rash to <b>anaphylaxis</b>, usually after the first few doses</td><td>Nausea, diarrhea; neurological effects such as <b>delirium</b></td></tr></table>
<p><b>ODB</b> = Ontario's public drug plan for people <span class="k">&lt;25 or &gt;65</span>, in long-term care or on home care. It covers many but not all drugs; private insurance covers the rest.</p>
`},
{t:"Geriatric review of systems and the CGA template", lo:[5], y:"H", h:`
<p class="why">Older adults often won't mention these symptoms out of embarrassment or fear of needing more help or a care home, so you have to ask.</p>
<table class="tbl"><tr><th>Area</th><th>Ask about</th></tr>
<tr><td>CNS</td><td>Mood, memory</td></tr>
<tr><td>Sensory</td><td>Vision, hearing</td></tr>
<tr><td>Falls</td><td>Frequency, setting, precipitants</td></tr>
<tr><td>GI and diet</td><td>Dentition and oral care, appetite, weight loss, bowel habits</td></tr>
<tr><td>What they may not tell you</td><td><span class="k">Urinary incontinence, nocturia, sexual dysfunction</span></td></tr></table>
<p>The <b>CGA template</b> adds items you won't see in a standard history:</p>
<ul><li>Vitals: <span class="k">orthostatic pulse and BP lying, then standing at 0, 1 and 3 minutes</span>; pain score; <b>Clinical Frailty Scale (1–9)</b></li>
<li>Exam: hearing and teeth, bladder, legs and feet, skin; balance and gait including the <b>Timed Up and Go (TUG)</b></li>
<li>Cognition: <span class="k">Months of the Year Backwards (MOTYB)</span>: back to January with ≤1 error? If not, do the <b>CAM</b> for delirium. MoCA or MMSE are not helpful during delirium unless repeated near the end of the admission; diagnosing delirium needs a collateral history.</li>
<li>Mood: GDS or Cornell</li>
<li>Number of hospital admissions in the last 12 months; problem list with code status, rehab goals, nutrition and disposition</li></ul>
<p><b>Collateral questions on falls:</b> how many in 12 months; circumstances before, during and after; where; injuries and fractures; syncope; recent new medications.</p>
`}
],
rr:["5Ms: Mind, Mobility, Medications, Multicomplexity, Matters most.","CGA: longer, but evidence-based for preventing deaths and nursing home admission.","Geriatric history: PMH (with mental health), meds, social, functional, geriatric ROS.","Hearing loss over 75: 48% of men, 37% of women; lower pitch, face the patient, check the aid.","Collateral history is essential for cognition, communication problems, minimization or poor insight.","Social = WHO helps (living alone → nursing home; stairs → longer stay); functional = WHAT they need help with.","BADLs = DEATH; IADLs = SHAFT; always ask if it changed and why.","Med history: adherence, Rx and OTC, immunizations, allergies vs intolerances, ODB (under 25, over 65, LTC, home care). Bring all bottles.","Geriatric ROS: mood, memory, vision, hearing, falls, teeth, weight, bowels, incontinence, sexual function.","CGA template: orthostatics at 0/1/3 min, CFS 1–9, TUG, MOTYB (≤1 error) or CAM, GDS/Cornell."],
cards:[["Name the Geriatric 5Ms.","Mind, Mobility, Medications, Multicomplexity, Matters most."],["What does a CGA achieve according to the module?","It is an evidence-based way to prevent deaths and nursing home admissions."],["Five parts of the geriatric history?","PMH (including mental health), medication history, social history, functional history, geriatric review of systems."],["Prevalence of hearing impairment over 75?","48% of men and 37% of women."],["Ways to communicate with a hard-of-hearing patient?","Lower your pitch, articulate clearly, face the patient, ask for feedback, check the hearing aid."],["When is a collateral history especially important?","Cognitive concerns, communication problems, unintentional minimization, poor insight."],["Social history vs functional history?","Social = who is around to help; functional = what the patient needs help with."],["Two social-history facts that predict worse outcomes?","Living alone (more nursing home discharge) and stairs at home (longer hospital stay)."],["Mnemonic for BADLs?","DEATH: dressing, eating, ambulating, toileting, hygiene."],["Mnemonic for IADLs?","SHAFT: shopping, housekeeping, accounting, food preparation, telephone."],["What question must follow any functional deficit?","Is it a change from baseline, and why?"],["Five parts of a comprehensive medication history?","Adherence, prescription and non-prescription drugs, immunizations, allergies/intolerances, drug coverage (ODB/private)."],["Why ask patients to bring all their pill bottles?","Lists are inaccurate and don't show adherence; bottles allow a pill count."],["Doris has 60 of 90 daily ramipril left after 2 months. Adherence?","About 30 doses in about 60 days: roughly 50%."],["Three medication aids shown?","Dosette box, blister pack, timer with audio reminders."],["Drug allergy vs intolerance?","Allergy: immune (usually type 1) reaction, rash to anaphylaxis, after first doses. Intolerance: GI or neurological effects (e.g. nausea, diarrhea, delirium), not immune."],["Who does the Ontario Drug Benefit cover?","People under 25 or over 65, LTC residents and home care recipients."],["Symptoms older adults may not volunteer?","Urinary incontinence, nocturia, sexual dysfunction."],["How are orthostatic vitals done on the CGA template?","Pulse and BP lying, then standing at 0, 1 and 3 minutes."],["What delirium screen is on the CGA template?","Months of the Year Backwards: ≤1 error to January passes; otherwise do the CAM."],["Why not use the MoCA during delirium?","Results aren't meaningful during delirium unless repeated near the end of the admission."]]}
]},
{name:"2 · Mood, cognition and delirium", lectures:[
{id:"w7-mood", title:"Mental Health Through Aging", who:"Dr. Israel Spivak", y:3, mins:13,
big:"Mental illness is not more common with age (except dementia and delirium), but late-life depression hides: it shows up as cognitive, somatic or functional complaints without sadness, so you need high suspicion, knowledge of the risk factors and the right screen (PHQ-9 or GDS, or Cornell if the patient has dementia).",
los:["Identify features of life long optimal aging within the context of life span","Discuss strategies for the maintenance and improvement of mental wellbeing of older adults","Become familiar with the major risk factors for late-life depression","Learn two standardized tools to screen for late-life depression","Identify the unique features of how late life depression presents compared to younger populations"],
secs:[
{t:"Mental health across the life span", lo:[1], y:"M", h:`
<p class="why">Sets the baseline: older age on its own does not bring more mental illness or distress, so new symptoms need explaining.</p>
<ul><li>Mental disorders are <span class="k">no more common in older adults except dementia and delirium</span>. Major depression, anxiety, substance use and psychotic disorders are generally <i>less</i> common after 65.</li>
<li>No evidence that emotional distress rises with age. The <span class="k">emotional control model</span>: older adults are better at damping negative emotions and holding positive ones (less sadness, anger and fear).</li>
<li><b>Personality</b> stays stable; <span class="k">high extraversion and low neuroticism</span> predict lower mortality.</li>
<li><b>Coping</b>: more passive, aimed at reducing distress rather than fixing the problem; goals are adjusted to losses. <span class="k">Coping effectiveness is no different</span>.</li>
<li><b>Social functioning</b>: strong ties mean better outcomes. Less contact is often not chosen but due to disability and poor mobility; multiple losses bring isolation; for the oldest old, adult children are the key support.</li></ul>
<p><b>Erikson's psychosocial stages</b>: personality keeps developing through life. The late-adulthood crisis is <span class="k">integrity vs despair</span>; the positive resolution is a sense of satisfaction with a life well lived. (Middle adulthood: generativity vs stagnation; young adulthood: intimacy vs isolation.)</p>
`},
{t:"Resilience, relationships and staying well", lo:[1,2], y:"M", h:`
<p class="why">These are the levers for keeping an older patient mentally well, and the protective factors on the life-span diagram.</p>
<p><b>Resilience</b> = maintaining adaptive behaviour and positive emotion under stress, and recovering from adversity.</p>
<ul><li><span class="k">Selective optimization</span>: rescaling goals to match limits and the environment; physical disability hurt people over 80 less psychologically.</li>
<li>Self-esteem declines very little; <span class="k">optimism and self-efficacy predict happiness better than objective resources</span>.</li>
<li><b>Relationships protect against depression</b>; married adults have lower risk. Networks narrow to family and very close friends. Roles change (caregiver, adult children), and people need ways to self-soothe and to mourn lost relationships.</li></ul>
<table class="tbl"><tr><th>Bio</th><th>Psycho</th><th>Social</th></tr>
<tr><td>Physical health; disability, pain, comorbidity; cognition; no alcohol misuse or smoking; <span class="k">regular exercise</span></td><td>Self-esteem and identity; life satisfaction; meaning and purpose; resilience; coping; absence of depression</td><td>Relationships and support; role changes; losses and grief; retirement; socioeconomic issues; living arrangement; spirituality; culture</td></tr></table>
`},
{t:"Risk factors for late-life depression", lo:[3], y:"H", h:`
<p class="why">Older patients deny or minimize low mood, so knowing who is at risk is how you find it. The slides say learn the themes, not every item.</p>
<p>Risk factors can be biological, psychological or socioeconomic, and <b>predisposing, precipitating or propagating</b>.</p>
<div class="cmp"><div><h5>Predisposing (broad list)</h5><ul><li>Female</li><li>Widowed or divorced</li><li>Past depression</li><li>Vascular brain changes</li><li>Avoidant or dependent personality</li><li>Major or chronic disabling illness</li><li>Medications</li><li>Social disadvantage, low support</li><li>Caregiver burnout</li></ul></div><div><h5>Precipitating</h5><ul><li><span class="k">Recent bereavement</span></li><li><span class="k">Moving to a nursing home</span>, especially in the first year</li><li>Adverse events (separation, loss, financial crisis)</li><li>Declining health</li><li>Family or marital problems, isolation</li><li>Persistent sleep problems</li></ul></div></div>
<ul><li><b>Bereavement</b> more than <span class="k">triples the risk</span>, the largest effect of any factor. Widowed men are more likely to become depressed and stay depressed; for widows the main strain is financial, for widowers household management.</li>
<li><b>Socioeconomic</b>: financial decline is one of the most common stressors; early-life disadvantage (nutrition, education, access to care) adds up with age.</li>
<li><b>Psychological</b>: high <b>neuroticism</b> (tendency to anger, anxiety, irritability, low mood); <b>rumination</b> and avoidance.</li>
<li><b>Genetic</b> risk matters more for earlier-onset depression; some late-life genes affect serotonin transport or vascular risk (e.g. 5-HTTLPR, linked to platelet activation).</li>
<li>Psychiatric comorbidity is common: substance use, persistent depressive disorder, anxiety, personality disorders.</li></ul>
<p><b>Drugs that can cause depressive symptoms:</b> <span class="k">beta blockers</span>, calcium channel blockers, digitalis, <span class="k">corticosteroids</span>, hormones, anti-Parkinson agents, CNS drugs, <span class="k">benzodiazepines</span>, interferon, cancer drugs, respiratory and GI drugs.</p>
<p>The life-span model: long-standing vulnerabilities, stressful events and loss of roles, and changes in health or cognition all lead to <b>limited activities</b> → fewer positive experiences → depression, with self-critical thinking feeding back into more limitation.</p>
`},
{t:"Depression and medical illness", lo:[3], y:"M", h:`
<p class="why">Depression often travels with the chronic diseases of late life and makes them worse, in both directions.</p>
<table class="tbl"><tr><th>Condition</th><th>Link with depression</th></tr>
<tr><td>Heart disease</td><td><span class="k">20–25%</span> have major depression and another 20–25% have depressive symptoms; depression brings readmission, slower recovery, disability and death</td></tr>
<tr><td>Type 2 diabetes</td><td>Up to 15% major depression, ~20% symptoms; <span class="k">depression raises diabetes risk</span> more strongly than the reverse</td></tr>
<tr><td>Dementia</td><td>Late-onset depression with cognitive impairment: up to <span class="k">40% develop dementia within 3–5 years</span>. Depression can be a risk factor, a prodrome (same neuropathology) or a reaction to dementia</td></tr>
<tr><td>Stroke / Parkinson / Alzheimer</td><td>Major depression in 20–25% / 15–20% / 10–15%. Depression predicts stroke and PD; worsens PD motor symptoms</td></tr>
<tr><td>Anxiety</td><td>Makes depression more severe, persistent and harder to treat; more somatic symptoms, disability and suicide</td></tr>
<tr><td>Insomnia</td><td>A quarter of older men, up to 40% of women in their 80s. <span class="k">Often precedes depression</span>; risk factor for onset and persistence; residual insomnia predicts relapse</td></tr></table>
<p><b>Depression-executive dysfunction syndrome</b>: frontal, basal ganglia and subcortical white matter lesions linking late-life depression with poor executive function. Other comorbidities that raise risk: thyroid (hyper and hypo), inflammatory/immune, cardiovascular, neuroanatomical.</p>
`},
{t:"Suicide in older adults", lo:[3], y:"H", h:`
<p class="why">Older men have high suicide rates, attempts are more lethal, and most saw a doctor shortly before. You may be the last chance to ask.</p>
<ul><li>Suicide attempts in older adults are <span class="k">more lethal</span> than in the general population.</li>
<li>The highest suicide death rate is in <b>men aged 55–59</b>, with a slight fall into older age; rates are high in older white men.</li>
<li>It can follow a <i>first</i> episode of major depression.</li>
<li><span class="k">Most had seen their physician within a few months</span>; 40% within one week.</li></ul>
<table class="tbl"><tr><th colspan="2">Suicide risk factors (can differ from depression risk factors)</th></tr>
<tr><td>White male; age &gt;65 (or 55)<br>Living alone, poor supports<br><span class="k">Prior attempts</span><br>History of depression<br>Psychotic features</td><td>Alcohol use<br>Physical illness, disability<br>Chronic pain<br>Recent loss or bereavement</td></tr></table>
<p class="small">The slide says attempts are "2× as frequent" in older adults. Most sources describe the opposite pattern: fewer attempts per suicide death in older adults because attempts are far more lethal. Keep "more lethal" as the take-away. The slides also note psychiatric statistics are confusing (ideation vs attempt vs death, lifetime vs yearly, symptoms vs disorder).</p>
`},
{t:"Screening: PHQ-9, GDS and Cornell", lo:[4], y:"H", h:`
<p class="why">You must know the GDS and the Cornell scale and when to use each: the key is whether the patient has dementia.</p>
<p><b>Why screen:</b> depressive symptoms in older adults bring suffering, poor quality of life, worse medical outcomes, disability, more medical burden and higher mortality. <b>Who:</b></p>
<ul><li>Everyone <span class="k">recently admitted to long-term care</span> (a very strong risk factor)</li>
<li>USPSTF: periodically screen <span class="k">all adults over 60</span>; no tool is clearly best, so pick what fits your setting</li>
<li>In hospital, <b>stabilize the acute illness first</b>, then screen</li></ul>
<table class="tbl"><tr><th>Tool</th><th>Format</th><th>Cut-off and accuracy</th><th>Best for</th></tr>
<tr><td><b>PHQ-2 / PHQ-9</b></td><td>Self-report; PHQ-9 = 9 symptoms over 2 weeks, each 0–3</td><td>PHQ-2 &gt;2 or 3 needs more evaluation (cut-off 3: sens 87%, spec 78%). <span class="k">PHQ-9 cut-off 10: sens 88%, spec 88%</span></td><td>General practice</td></tr>
<tr><td><b>Geriatric Depression Scale</b> (GDS-30, GDS-15)</td><td><span class="k">Self-rating, yes/no</span>, quick; few somatic items</td><td>GDS-30: 0–9 normal, 10–19 mild, 20–30 severe; sens 84%, spec 91% (MMSE ≥15). <span class="k">GDS-15 cut-off 6: sens 94%, spec 85%</span> (community)</td><td>Older adults <b>without significant dementia</b></td></tr>
<tr><td><b>Cornell Scale for Depression in Dementia</b></td><td><span class="k">19 items</span>; interview with a caregiver (~20 min) and the patient (~10 min); each item a/0/1/2</td><td>Domains: mood signs, behaviour, physical signs, cyclic functions, ideation</td><td><span class="k">Patients with dementia</span>; part of Canadian geriatric team protocols</td></tr></table>
<p class="small">BASDEC, CES-D, GMSS, DMAS and CIE are listed "for reference" only; you don't need them. Limits of all screens: possible language and cultural bias, unclear for diagnosis or for monitoring treatment.</p>
`},
{t:"How late-life depression looks different", lo:[5], y:"H", h:`
<p class="why">The classic exam point: an older adult with depression may never say "sad".</p>
<p><b>Barriers:</b> sadness seen as a "realistic" response to aging; stigma and stoicism; coexisting illness, pain, cognitive impairment, anxiety and disability; it may be an early sign of dementia; cultural factors; symptoms reported indirectly by caregivers.</p>
<ul><li>Major depression is <i>less</i> common than in younger adults, but <span class="k">depressive symptoms are more common (~50%)</span>.</li>
<li>Less likely to report <b>affective</b> symptoms; more likely to report <span class="k">cognitive changes</span>. "Depression without sadness"; lack of feeling. Prominent cognitive complaints should prompt assessment of both cognition and mood.</li>
<li><span class="k">SIGECAPS, no M</span> (mood may be absent): sleep, interest, guilt, energy, concentration, appetite, psychomotor, suicidality.</li>
<li><span class="k">Somatization</span>: bowel preoccupation, unexplained health worries, more pain, many visits without resolution.</li>
<li>Also: irritability, social withdrawal, loss of interest, <b>unexplained functional decline</b>.</li>
<li>Often a single episode, later onset, no personal or family mood history.</li></ul>
<div class="cmp"><div><h5>Compared with younger patients</h5><ul><li>Worse prognosis, more chronic, more relapse</li><li>More comorbidity, cognitive impairment, mortality</li><li>Dementia risk HR 1.46</li><li>After MI: <b>17% 6-month mortality vs 3%</b></li><li><span class="k">50% of "pseudodementia" progresses to dementia within 5 years</span></li><li>More hearing loss, larger ventricles, more white matter hyperintensities</li></ul></div><div><h5>Depression in someone with dementia</h5><ul><li>Facial expression, sobbing</li><li>Irritability, fear</li><li>Self-deprecating comments</li><li>Loss of interest, poorer ADLs</li><li>Fragmented sleep</li><li>Diurnal variation: <b>morning often worse</b></li><li>Use the Cornell scale</li></ul></div></div>
<p><b>Keep a broad differential:</b> MDD, persistent depressive disorder, substance/medication-induced, due to another medical condition, adjustment disorder, bereavement, apathy, mania/hypomania, neurocognitive disorder with depressive symptoms.</p>
`}
],
rr:["Mental disorders aren't more common with age, except dementia and delirium.","Erikson late adulthood: integrity vs despair.","Extraversion high + neuroticism low = lower mortality; coping more passive but equally effective.","Relationships and marriage protect; optimism and self-efficacy predict happiness better than resources.","Biggest precipitant: bereavement (more than triples risk); also nursing home move (first year).","Depressogenic drugs: beta blockers, CCBs, digitalis, steroids, benzodiazepines, interferon, anti-Parkinson drugs.","Heart disease 20–25% MDD; depression with cognitive impairment: 40% dementia in 3–5 years; insomnia often precedes depression.","Suicide: older white men, prior attempt, alone, alcohol, pain, illness; attempts more lethal; most saw a doctor recently.","Screens: PHQ-9 ≥10 (88/88); GDS-15 cut-off 6 (94/85), self-rated yes/no; Cornell (19 items, caregiver + patient) if dementia.","Presentation: cognitive and somatic complaints, no sadness (SIGECAPS, no M), functional decline; 50% pseudodementia → dementia in 5 years."],
cards:[["Which mental disorders are more common in older than younger adults?","Only dementing disorders and delirium."],["Erikson's crisis of late adulthood and its positive resolution?","Integrity vs despair; a sense of satisfaction with a life well lived."],["Which personality traits predict lower mortality in old age?","High extraversion and low neuroticism."],["How does coping change with age?","More passive and emotion-focused, adjusting goals to losses; effectiveness is no different."],["What is selective optimization?","Rescaling goals to match one's limitations and the demands of the environment."],["Best predictors of happiness in older adults?","Optimism and self-efficacy, more than objective resources."],["Risk factor with the largest effect on late-life depression?","Bereavement (more than triples the risk)."],["Which sex is more likely to become and stay depressed after losing a spouse?","Men."],["Which setting change should trigger depression screening?","Admission to long-term care (especially the first year)."],["Name four drug classes that can cause depressive symptoms.","Beta blockers, calcium channel blockers, corticosteroids, benzodiazepines (also digitalis, hormones, anti-Parkinson drugs, interferon)."],["Rate of major depression in heart disease patients?","20–25% (plus another 20–25% with symptoms)."],["Which direction is the depression-diabetes link stronger?","Depression as a risk factor for diabetes."],["Late-onset depression with cognitive impairment: dementia risk?","Up to 40% develop dementia within 3–5 years."],["How does insomnia relate to late-life depression?","It often precedes depression, is a risk factor for onset and persistence, and residual insomnia predicts relapse."],["Key suicide risk factors in older adults?","White male, age over 65, living alone, prior attempts, depression, psychotic features, alcohol, illness, disability, chronic pain, recent loss."],["What proportion of older adults who die by suicide saw a physician within a week?","About 40% (most within a few months)."],["PHQ-9 cut-off and accuracy?","10; sensitivity 88%, specificity 88%."],["GDS-15 cut-off and accuracy?","6; sensitivity 94%, specificity 85% in community-dwelling adults."],["GDS-30 score bands?","0–9 normal, 10–19 mild, 20–30 severe depression."],["When should you use the Cornell scale instead of the GDS?","When the patient has dementia (it uses caregiver and patient interviews)."],["How many items in the Cornell scale, and who is interviewed?","19 items; a caregiver (~20 min) and the patient (~10 min)."],["What does 'SIGECAPS, no M' mean?","Older adults may have the neurovegetative symptoms of depression without reporting depressed mood."],["Six-month mortality after MI with vs without depression?","17% vs 3%."],["What fraction of 'pseudodementia' progresses to dementia within 5 years?","About 50%."],["Signs of depression in a patient with dementia?","Sad face or sobbing, irritability, fear, self-deprecating comments, loss of interest, poorer ADLs, fragmented sleep, worse in the morning."]]}
,
{id:"w7-cogtest", title:"Approach to Cognitive Testing", who:"Dr. Alishya Burrell", y:3, mins:10,
big:"Cognitive tests are screens for an objective change, not diagnoses: pick the test that fits the patient (MoCA for mild impairment, MMSE quick, Mini-Cog quickest, RUDAS across cultures and languages), then score the MoCA exactly by its rules, out of 30, with a point added for ≤12 years of education and 26 or more as normal.",
los:["Identify which cognitive screening test to apply in the investigation of subjective cognitive changes","Score a patient's performance on a MoCA test with reliability and accuracy applying the standardized approach"],
secs:[
{t:"Choosing a cognitive screening test", lo:[1], y:"H", h:`
<p class="why">Each test has a different strength; questions ask which one suits a given patient.</p>
<p>Cognitive tests <span class="k">screen for cognitive change; they are not diagnostic tools</span>. Choose according to the patient and the setting.</p>
<table class="tbl"><tr><th>Test</th><th>Details</th><th>Strengths</th><th>Weaknesses</th></tr>
<tr><td><b>MMSE</b></td><td>~7 min; max 30; <span class="k">&lt;24 suggests impairment</span></td><td>Quick, easy</td><td>Copyrighted; <span class="k">not sensitive for MCI or mild dementia</span>; influenced by age and education</td></tr>
<tr><td><b>MoCA</b></td><td>~10 min; max 30; <span class="k">&lt;26 suggests impairment</span></td><td>Tests <span class="k">executive function and language</span>; better for MCI and mild dementia; many languages and versions</td><td>Longer; recently copyrighted; influenced by age and education (adjust cut-offs)</td></tr>
<tr><td><b>Mini-Cog</b></td><td>Uncued recall of 3 words + clock draw</td><td>Very quick screen</td><td>Less detail</td></tr>
<tr><td><b>RUDAS</b></td><td>Max 30; based on life skills</td><td><span class="k">Less affected by culture and language</span></td><td></td></tr></table>
<p><b>Mini-Cog scoring:</b> recalls <b>all 3</b> words = normal; recalls <b>none</b> = abnormal; recalls <b>1 or 2</b> = go to the clock draw to decide.</p>
<div class="case">Doris (low education, English as a second language) is the kind of patient for whom the RUDAS is less biased than the MMSE or MoCA.</div>
<p class="small">If delirium is possible, these tests aren't meaningful; screen for delirium first (see Introduction to Delirium).</p>
`},
{t:"What the MMSE covers", lo:[1], y:"M", h:`
<p class="why">You'll meet the MMSE on wards and in old charts; knowing its parts shows why it misses executive problems.</p>
<table class="tbl"><tr><th>Section</th><th>Points</th><th>Task</th></tr>
<tr><td>Orientation</td><td>10</td><td>Year, season, date, day, month; state/province, country, town, hospital, floor</td></tr>
<tr><td>Registration</td><td>3</td><td>Repeat 3 objects</td></tr>
<tr><td>Attention and calculation</td><td>5</td><td>Serial 7s (or spell WORLD backward)</td></tr>
<tr><td>Recall</td><td>3</td><td>The 3 objects</td></tr>
<tr><td>Language and praxis</td><td>9</td><td>Name pencil and watch, repeat "no ifs, ands or buts", 3-stage command, read and obey, write a sentence, copy intersecting pentagons</td></tr></table>
<p>Half the points are orientation, registration and recall, with little on executive function, which is why it is <span class="k">insensitive to mild impairment</span>. Cut-off: <span class="k">&lt;24</span>.</p>
`},
{t:"MoCA: the domains and points", lo:[2], y:"H", h:`
<p class="why">Know the layout so you can score and read a MoCA quickly, and see which domain is weak.</p>
<p>The MoCA was designed as a <b>rapid screen for mild cognitive dysfunction</b>. It covers attention and concentration, executive function, memory, language, visuoconstruction, conceptual thinking, calculation and orientation.</p>
<table class="tbl"><tr><th>Section</th><th>Items</th><th>Points</th></tr>
<tr><td>Visuospatial / executive</td><td>Alternating trail (1), cube copy (1), clock: contour, numbers, hands (3)</td><td>5</td></tr>
<tr><td>Naming</td><td>Lion, rhinoceros, camel</td><td>3</td></tr>
<tr><td>Memory</td><td>5 words, 2 trials (FACE, VELVET, CHURCH, DAISY, RED)</td><td><span class="k">0</span></td></tr>
<tr><td>Attention</td><td>Digits forward 2-1-8-5-4 and backward 7-4-2 (2); tap for A (1); serial 7s (3)</td><td>6</td></tr>
<tr><td>Language</td><td>Two sentences (2); F-word fluency (1)</td><td>3</td></tr>
<tr><td>Abstraction</td><td>Train–bicycle, watch–ruler</td><td>2</td></tr>
<tr><td>Delayed recall</td><td>The 5 words, uncued</td><td>5</td></tr>
<tr><td>Orientation</td><td>Date, month, year, day, place, city</td><td>6</td></tr>
<tr><td colspan="2"><b>Total</b> (+1 if ≤12 years of formal education, maximum 30)</td><td><span class="k">30; ≥26 normal</span></td></tr></table>
`},
{t:"Scoring the MoCA: the rules that matter", lo:[2], y:"H", h:`
<p class="why">Scoring "with reliability and accuracy" means applying each item's exact rule; these are the ones students get wrong.</p>
<table class="tbl"><tr><th>Item</th><th>Rule</th></tr>
<tr><td>Trail making</td><td>1-A-2-B-3-C-4-D-5-E with <b>no crossing lines</b>; any error not immediately self-corrected = 0</td></tr>
<tr><td>Cube</td><td>Three-dimensional, all lines drawn, none added, lines roughly parallel and similar length (rectangular prism OK)</td></tr>
<tr><td>Clock ("ten past eleven")</td><td>1 point each: <b>contour</b> (a circle, minor distortion OK); <b>numbers</b> (all, none extra, right order and quadrants; Roman numerals or outside the circle OK); <b>hands</b> (two hands showing the right time, <span class="k">hour hand clearly shorter</span>, joined near the centre)</td></tr>
<tr><td>Naming</td><td>Camel or dromedary; lion; rhinoceros or rhino</td></tr>
<tr><td>Memory trials</td><td><span class="k">No points</span>; read twice even if the first trial is perfect; warn that recall comes later</td></tr>
<tr><td>Letter tapping</td><td>1 point if <span class="k">0–1 errors</span> (tap on a wrong letter or missed A)</td></tr>
<tr><td>Serial 7s</td><td>4–5 correct = 3, 2–3 = 2, 1 = 1, 0 = 0. <span class="k">Each subtraction is judged on its own</span>: "92, 85, 78, 71, 64" is one error = 3 points</td></tr>
<tr><td>Sentence repetition</td><td>Must be <b>exact</b>: omitting "only" or "always", or "hides" for "hid", loses the point</td></tr>
<tr><td>Fluency</td><td>F words in 60 s, no proper nouns, numbers or same-stem variants; <span class="k">≥11 words</span> = 1</td></tr>
<tr><td>Abstraction</td><td>Train–bicycle = transport/travel; ruler–watch = measuring instruments. "Both have wheels" or "both have numbers" = 0</td></tr>
<tr><td>Delayed recall</td><td>1 per word recalled <span class="k">without a cue</span>. Category and multiple-choice cues earn no points</td></tr>
<tr><td>Orientation</td><td>Exact date and place (name of the clinic or hospital); off by one day = 0</td></tr></table>
<p><b>Cues tell you the type of memory problem:</b> <span class="k">retrieval failure improves with a cue; encoding failure does not</span>.</p>
<p class="small">The MoCA form on the slides is version 7.1; the instruction sheet is dated 2004 but describes the same items.</p>
`}
],
rr:["Cognitive tests screen for objective change; they don't diagnose.","MMSE: ~7 min, /30, <24 abnormal, misses MCI and mild dementia, education-biased.","MoCA: ~10 min, /30, <26 abnormal, tests executive and language, better for MCI.","Mini-Cog: 3 words + clock; all 3 recalled = normal, none = abnormal, 1–2 → clock decides.","RUDAS: /30, life skills, least affected by culture and language.","MoCA points: visuospatial/executive 5, naming 3, attention 6, language 3, abstraction 2, recall 5, orientation 6; memory trials 0.","+1 point if ≤12 years of education; ≥26 normal.","Serial 7s: each subtraction judged separately; 4–5 correct = 3. Letter tap: ≤1 error. Fluency: ≥11 F words.","Recall points only without cues; a cue that helps = retrieval problem, no help = encoding problem."],
cards:[["Are cognitive tests diagnostic?","No: they screen for an objective change in cognition."],["MMSE time, maximum and abnormal cut-off?","About 7 minutes; 30; below 24."],["Main weakness of the MMSE?","Not sensitive for MCI or mild dementia (and affected by age and education)."],["MoCA time, maximum and normal score?","About 10 minutes; 30; 26 or more is normal."],["Why is the MoCA better for MCI?","It tests executive function and language and is more sensitive to mild impairment."],["What are the two parts of the Mini-Cog?","Uncued recall of three unrelated words and a clock draw."],["Mini-Cog: patient recalls 2 of 3 words. Next step?","Proceed to the clock draw to classify."],["Which screen is least affected by culture and language?","RUDAS (based on life skills)."],["MoCA education adjustment?","Add 1 point for 12 or fewer years of formal education."],["How many points for the MoCA memory (learning) trials?","None; points come only from delayed recall."],["MoCA clock: three scoring criteria?","Contour, numbers, hands (hour hand shorter, correct time, centred)."],["Correct answer for the MoCA backward digit span?","2-4-7."],["Letter tapping: how many errors are allowed for the point?","0 or 1 error."],["Serial 7s answer '92, 85, 78, 71, 64': score?","3 points (only the first subtraction is wrong)."],["How many F words earn the fluency point?","11 or more in 60 seconds."],["Acceptable similarity for watch and ruler?","Measuring instruments (not 'they have numbers')."],["Do cued words count in MoCA delayed recall?","No; only uncued recall scores."],["What does improvement with a cue suggest?","A retrieval problem; no improvement suggests an encoding problem."],["Orientation: patient is one day off on the date. Score for that item?","0."],["Point totals for the MoCA visuospatial/executive section?","5 (trail 1, cube 1, clock 3)."]]}
,
{id:"w7-cogdecline", title:"Approach to Cognitive Decline", who:"Dr. Alishya Burrell", y:3, mins:14,
big:"A 'memory' concern is first a 3 Ds question (delirium, depression, dementia); then three questions (subjective change? objective change? change in function?) place the patient as normal aging, MCI or dementia, after labs and, when BRAIN says so, imaging rule out mimics.",
los:["Differentiate normal changes in memory due to aging from those due to disease","Evaluate risk factors for cognitive impairment","Differentiate the diagnosis of mild cognitive impairment (minor neurocognitive disorder) from dementia (major neurocognitive disorder) using the DSM-5 criteria","List lab investigations suggested by Canadian Consensus Conference on Dementia guidelines for the workup of dementia","Identify indications for neuroimaging in the workup of dementia","Describe basic approaches for the management of mild cognitive impairment and dementia"],
secs:[
{t:"A memory concern: think of the 3 Ds", lo:[1], y:"H", h:`
<p class="why">"Memory problems" do not equal dementia. The first move is always to consider all three Ds, which look alike in older adults.</p>
<div class="case">Doris, 83, widowed, lives alone. Her daughter Maria brings her in with "memory" changes; her older brother had Alzheimer dementia. They ask: "Is this dementia?"</div>
<table class="tbl"><tr><th></th><th>What it is</th><th>Covered in</th></tr>
<tr><td><b>Delirium</b></td><td><span class="k">Acute, fluctuating</span> change in cognition and <b>attention</b>, with triggers; may be reversible</td><td>Introduction to Delirium</td></tr>
<tr><td><b>Depression</b></td><td>Cognitive changes (especially <b>attention</b>) plus other SIGECAPS symptoms</td><td>Mental Health Through Aging</td></tr>
<tr><td><b>Dementia</b></td><td>Umbrella term for diseases causing <span class="k">progressive</span> worsening of cognition</td><td>This module</td></tr></table>
<p class="mn">Pro tip: avoid the words "memory" and "confusion". Cognition has many domains: attention, executive function, language, visuospatial ability and recall.</p>
`},
{t:"The spectrum: normal aging, MCI and dementia", lo:[1,3], y:"H", h:`
<p class="why">Three questions sort every patient, and the last one (function) is what separates MCI from dementia.</p>
<table class="tbl"><tr><th></th><th>Subjective change?</th><th>Objective change (on testing)?</th><th>Daily function affected?</th></tr>
<tr><td><b>Normal aging</b></td><td>Maybe</td><td><span class="k">No</span></td><td>No</td></tr>
<tr><td><b>MCI</b> (minor NCD)</td><td>Yes</td><td>Yes</td><td><span class="k">No</span></td></tr>
<tr><td><b>Dementia</b> (major NCD)</td><td>Yes</td><td>Yes</td><td><span class="k">Yes</span></td></tr></table>
<p><b>Normal aging:</b> slight slowing of <span class="k">processing speed, attention and learning new information</span>.</p>
<div class="cmp"><div><h5>MCI: diagnosis</h5><ol><li>Concern about a change in cognition</li><li>Impairment in ≥1 cognitive domain</li><li><b>Independence in function preserved</b></li><li>Not demented</li></ol><p><b>Prognosis:</b> <span class="k">10% per year</span> progress to dementia (vs 1–3% in the general population); <span class="k">&gt;50% stay stable or return to normal</span>.</p></div><div><h5>Dementia: DSM-5 criteria</h5><ul><li>Significant decline from previous level in ≥1 domain</li><li>Deficits <span class="k">interfere with independence</span> in everyday activities (ADLs or IADLs)</li><li><span class="k">Not only during delirium</span></li><li>Not better explained by another mental disorder (e.g. MDD)</li></ul></div></div>
<p>"Daily functioning" = BADLs (DEATH) and IADLs (SHAFT). Always ask <b>why</b> a task is lost: pain, mobility and poor hearing or vision can also take it away.</p>
`},
{t:"Risk factors for dementia", lo:[2], y:"H", h:`
<p class="why">Nearly half of dementia could be prevented; these risk factors are the basis of prevention advice and of exam lists.</p>
<p><b>Non-modifiable:</b> <span class="k">age</span> and <span class="k">family history (genes)</span>.</p>
<p><b>Modifiable</b> (Lancet Commission 2024): 14 factors across the life course; removing them all could prevent or delay up to <span class="k">45%</span> of dementia.</p>
<table class="tbl"><tr><th>Early life</th><th>Midlife</th><th>Late life</th></tr>
<tr><td>Less education (5%)</td><td><span class="k">Hearing loss (7%)</span>, <span class="k">high LDL (7%)</span>, depression (3%), traumatic brain injury (3%), physical inactivity (2%), diabetes (2%), smoking (2%), hypertension (2%), obesity (1%), excess alcohol (1%)</td><td><span class="k">Social isolation (5%)</span>, air pollution (3%), vision loss (2%)</td></tr></table>
<p class="small">Percentages = share of dementia cases removed if that factor were eliminated. High LDL and vision loss were added in 2024. The notes' reference list cites the 2017 Commission; the figure is the 2024 update.</p>
`},
{t:"History, screening and the great mimickers", lo:[1,4], y:"H", h:`
<p class="why">Before calling it dementia, you must rule out the reversible look-alikes; the Canadian lab panel is a classic list question.</p>
<p><b>The great mimickers</b> (the differential other than dementia):</p>
<ul><li><b>Delirium</b></li><li><b>Depression</b></li><li><b>Drugs</b>: <span class="k">anticholinergics</span>, sedatives (opioids, benzodiazepines), alcohol</li><li><b>Metabolic</b>: vitamin B12 deficiency, liver or thyroid dysfunction</li></ul>
<p><b>History:</b> when was memory last normal? What came first? Is it worsening? Functional history (BADLs, IADLs). Rule out the other two Ds. Medications that cause confusion. Other risk factors (family history, brain injury, toxins). <span class="k">Always get a collateral history.</span></p>
<table class="tbl"><tr><th>Question</th><th>Screening tool</th></tr>
<tr><td>Objective cognitive change?</td><td>MoCA, MMSE</td></tr>
<tr><td>Delirium?</td><td>4-AT</td></tr>
<tr><td>Depression?</td><td>PHQ-9, GDS, Cornell (if dementia)</td></tr></table>
<p>No single tool diagnoses dementia; MoCA and MMSE only show whether there is an objective change.</p>
<p><b>Labs (Canadian Consensus Conference on Dementia):</b></p>
<div class="mn"><span class="k">CBC, TSH, electrolytes, calcium, glucose, vitamin B12</span>. If any is abnormal, investigate that first before diagnosing dementia.</div>
`},
{t:"Who needs neuroimaging: BRAIN", lo:[5], y:"H", h:`
<p class="why">Not every patient with dementia needs a scan; BRAIN lists the ones who do.</p>
<table class="tbl"><tr><th>Letter</th><th>Indications</th></tr>
<tr><td><b>B</b>leeding risk</td><td>Head trauma; anticoagulation or bleeding disorder</td></tr>
<tr><td><b>R</b>apid / unusual (abnormal presentation)</td><td><span class="k">Age &lt;60</span>; rapid unexplained decline (over 1–2 months); short duration (&lt;2 years)</td></tr>
<tr><td><b>A</b>typical</td><td>Unusual or atypical cognitive presentation</td></tr>
<tr><td><b>I</b>ntracranial lesion</td><td>History of cancer; unexplained focal neurological sign or symptom; significant stroke risk factors</td></tr>
<tr><td><b>N</b>ormal pressure hydrocephalus</td><td><span class="k">Gait disturbance, urinary incontinence</span></td></tr></table>
<p><b>MRI</b> is the "best" test (shows more vascular change) but <b>CT</b> is more available, so it is often done first.</p>
<p class="small">The notes group the indications under B (bleeding), A (abnormal presentation: young, rapid, short), I (intracranial lesion, including atypical presentation) and N (NPH); the table splits them to fit the five letters.</p>
<div class="case">Doris: 4 years of decline: misplaced keys, then forgot her grandchildren's names, now repeats conversations, struggles to cook traditional Ukrainian dishes, scraped her car bumper and paid the hydro bill twice. MoCA abnormal. <b>Subjective + objective + functional (IADL) change = dementia.</b> With her age and family history, Alzheimer dementia (the commonest type) is likely; subtypes come in Principles of Medicine II.</div>
`},
{t:"Managing MCI, dementia and BPSD", lo:[6], y:"H", h:`
<p class="why">Management is mostly safety, support and planning; drugs have a small role, and antipsychotics are a last resort.</p>
<p><b>MCI:</b> <span class="k">no evidence for medications</span> (cholinesterase inhibitors) or supplements (ginkgo). Do <b>vascular risk factor control</b> (blood pressure) and lifestyle change (aerobic exercise, Mediterranean diet).</p>
<p><b>Dementia safety issues</b> (all types carry high risk):</p>
<ul><li><b>Driving</b>: moderate to severe dementia raises crash risk</li>
<li><b>Wandering</b>: door alarms, GPS in shoes, ID bracelets</li>
<li><b>Home safety</b> (fires, falls) and managing meals, medications, finances, self-care; may need retirement home or LTC</li>
<li>Vulnerability to crime, fraud and <b>elder abuse</b></li></ul>
<div class="cmp"><div><h5>Non-drug management</h5><ul><li>Exercise, Mediterranean diet, mental stimulation</li><li>Treat hypertension and diabetes</li><li>Caregiver education (Alzheimer Society)</li><li>Home supports, adult day programs, respite</li><li><b>Plan ahead</b>: advance directives, power of attorney, apply for LTC early (lists 2–3 years)</li></ul></div><div><h5>Drugs</h5><ul><li>No disease-modifying agent approved in Canada (evolving)</li><li>Two classes may slow progression and keep people home longer: <span class="k">cholinesterase inhibitors</span> and <span class="k">NMDA receptor antagonists</span> (details in Principles II)</li></ul></div></div>
<p><b>BPSD</b> (behavioural and psychological symptoms of dementia): agitation, aggression, hallucinations, delusions. They increase as dementia advances and may be a reaction to a stimulus or discomfort.</p>
<ul><li><b>Non-drug first</b>: distraction (music, activities); look for triggers (<span class="k">pain, medications, constipation, urinary retention</span>). <span class="k">DICE</span>: Describe, Investigate, Create a plan, Evaluate.</li>
<li><b>Drugs</b>: SSRIs (citalopram, escitalopram). <span class="k">Antipsychotics only as a last resort</span>: risk of confusion, agitation, falls, stroke and death; only moderate benefit, not for all symptoms (they won't stop wandering).</li></ul>
`},
{t:"Choosing Wisely: five things in geriatrics", lo:[6], y:"M", h:`
<p class="why">Canadian Geriatrics Society's top 5 (2017): each is a common harmful habit and a favourite exam item.</p>
<table class="tbl"><tr><th>#</th><th>Don't</th><th>Why</th></tr>
<tr><td>1</td><td>Treat <span class="k">asymptomatic bacteriuria</span> with antimicrobials</td><td>No benefit, more adverse effects. Exception: before urologic procedures with expected mucosal bleeding</td></tr>
<tr><td>2</td><td>Use <span class="k">benzodiazepines or sedative-hypnotics first</span> for insomnia, agitation or delirium</td><td>Crashes, falls, hip fractures can more than double. <span class="k">NNT for sleep 13, NNH 6</span>. Reserve for alcohol withdrawal or severe refractory GAD; CBT and tapering work</td></tr>
<tr><td>3</td><td>Recommend <span class="k">feeding tubes in advanced dementia</span></td><td>Careful hand-feeding is at least as good for death, aspiration, function and comfort; tubes bring agitation, restraints and pressure ulcers</td></tr>
<tr><td>4</td><td>Use <span class="k">antipsychotics first</span> for BPSD</td><td>Limited benefit, serious harm including death; only if non-drug measures fail and there is imminent risk</td></tr>
<tr><td>5</td><td>Use hypoglycemia-causing drugs to get <span class="k">A1c &lt;7.5%</span> in most adults 65+</td><td>Intense control causes hypoglycemia; benefit takes ~8 years. Targets: 7.0–7.5% healthy; 7.5–8.0% moderate comorbidity; 8.0–8.5% multimorbid, short life expectancy</td></tr></table>
`}
],
rr:["Memory concern → 3 Ds: delirium (acute, fluctuating, attention), depression (attention + SIGECAPS), dementia (progressive).","Normal aging: subjective only. MCI: subjective + objective, function intact. Dementia: subjective + objective + function lost.","MCI: 10%/year to dementia (vs 1–3%); >50% stable or back to normal; no drugs, treat vascular risk, exercise, diet.","DSM-5 dementia: decline in ≥1 domain, loss of independence, not only in delirium, not another mental disorder.","Lancet 2024: 14 modifiable factors, up to 45% preventable; biggest: hearing loss and high LDL (7% each), less education and social isolation (5%).","Mimickers: delirium, depression, drugs (anticholinergics, sedatives, alcohol), metabolic (B12, liver, thyroid).","CCCD labs: CBC, TSH, electrolytes, calcium, glucose, B12.","Imaging (BRAIN): bleeding risk, age <60, rapid decline, <2 years, cancer, focal signs, atypical, stroke risk, NPH (gait + incontinence). MRI best, CT first.","BPSD: triggers first (pain, drugs, constipation, retention), DICE; SSRIs; antipsychotics last.","Choosing Wisely: no treating asymptomatic bacteriuria, no benzos first, no feeding tubes in advanced dementia, no antipsychotics first, no A1c <7.5% with hypoglycemic drugs."],
cards:[["What are the 3 Ds of cognitive change?","Delirium, depression, dementia."],["Three questions to place someone on the cognitive spectrum?","Subjective change? Objective change on testing? Change in daily function?"],["Normal cognitive changes of aging?","Slight decreases in processing speed, attention and ability to learn new information; no objective impairment."],["What separates MCI from dementia?","Whether daily functioning (ADLs/IADLs) is affected."],["Annual progression rate of MCI to dementia?","About 10% per year (vs 1–3% in the general population)."],["What fraction of MCI stays stable or returns to normal?","More than 50%."],["Medications for MCI?","No evidence for cholinesterase inhibitors or supplements such as ginkgo."],["DSM-5 criteria for major neurocognitive disorder?","Significant decline in ≥1 domain, interfering with independence, not only during delirium, not better explained by another mental disorder."],["Non-modifiable dementia risk factors?","Age and family history (genes)."],["Two biggest modifiable midlife risk factors (Lancet 2024)?","Hearing loss and high LDL cholesterol (7% each)."],["Late-life modifiable dementia risk factors?","Social isolation, air pollution, vision loss."],["Share of dementia potentially preventable by the 14 factors?","Up to 45%."],["Drug classes that mimic dementia?","Anticholinergics, sedatives (opioids, benzodiazepines), alcohol."],["Canadian Consensus lab panel for dementia?","CBC, TSH, electrolytes, calcium, glucose, vitamin B12."],["Screen for delirium named in this module?","4-AT."],["Mnemonic for neuroimaging indications?","BRAIN: bleeding risk, abnormal/rapid presentation, atypical/intracranial lesion, normal pressure hydrocephalus."],["Age cut-off that triggers imaging?","Onset under 60."],["NPH features that trigger imaging?","Gait disturbance and urinary incontinence."],["MRI or CT for dementia?","MRI is best (more vascular change); CT is more accessible so often done first."],["Three wandering safety measures?","Door alarms, GPS devices in shoes, ID bracelets."],["Two drug classes that may slow dementia progression?","Cholinesterase inhibitors and NMDA receptor antagonists."],["What does DICE stand for?","Describe, Investigate, Create a plan, Evaluate."],["Common triggers of BPSD to check first?","Pain, medications, constipation, urinary retention."],["Risks of antipsychotics in dementia?","Confusion, agitation, falls, stroke and death; only moderate benefit."],["NNT vs NNH for sedative-hypnotics in older adults?","NNT 13 for better sleep; NNH 6."],["Reasonable A1c target in a healthy older adult with long life expectancy?","7.0–7.5%."],["Alternative to feeding tubes in advanced dementia?","Careful hand-feeding (oral feeding)."]]}
,
{id:"w7-delirium", title:"Introduction to Delirium", who:"Drs. Alishya Burrell & Laura Diachun", y:3, mins:8,
big:"Delirium is an acute, fluctuating disturbance of attention and awareness caused by a medical trigger; it is common, often quiet (hypoactive), easily missed without a screen like the 4-AT, and dangerous, so find and treat every trigger and lean on non-drug care.",
los:["Define delirium","Identify an appropriate screening tool for delirium","Identify risk factors and precipitants of delirium","Identify adverse outcomes associated with delirium"],
secs:[
{t:"Defining delirium (DSM-5)", lo:[1], y:"H", h:`
<p class="why">Attention plus acute onset plus fluctuation is the triad that separates delirium from dementia and depression.</p>
<table class="tbl"><tr><th></th><th>DSM-5 criterion</th></tr>
<tr><td>A</td><td>Disturbance in <span class="k">attention</span> (direct, focus, sustain, shift) and <b>awareness</b> (orientation to the environment)</td></tr>
<tr><td>B</td><td>Develops over a <span class="k">short period (hours to days)</span>, is a change from baseline, and <span class="k">fluctuates</span> during the day</td></tr>
<tr><td>C</td><td>An additional cognitive disturbance (memory, disorientation, language, visuospatial, perception)</td></tr>
<tr><td>D</td><td>Not better explained by an existing neurocognitive disorder, and not in a severely reduced level of arousal such as coma</td></tr>
<tr><td>E</td><td>Evidence it is a direct consequence of a <span class="k">medical condition, substance intoxication or withdrawal, toxin, or several causes</span></td></tr></table>
<p><b>Types:</b></p>
<ul><li><b>Hyperactive</b>: agitation, restlessness. Only <span class="k">about 25% of cases</span>, but the ones you get paged about.</li>
<li><b>Hypoactive</b>: drowsiness; <span class="k">under-recognized</span>.</li>
<li><b>Mixed</b>: fluctuates between the two.</li></ul>
<div class="case">Doris (Case of the Week) calls her daughter at night saying there are animals and people in her house. She is very upset, her speech is rambling and she can't focus on a conversation; she slept through the day and is agitated overnight. Acute, fluctuating, inattentive, perceptual disturbance: delirium.</div>
`},
{t:"How common it is and why it matters", lo:[4], y:"H", h:`
<p class="why">Delirium is common, frightening and linked to death and loss of independence, which is why prevention and recognition matter.</p>
<table class="tbl"><tr><th>Setting (older patients)</th><th>Delirium when screened</th></tr>
<tr><td>Medical wards</td><td><span class="k">30%</span></td></tr>
<tr><td>Surgical wards</td><td>10–50%</td></tr>
<tr><td>ICU</td><td><span class="k">70%</span></td></tr></table>
<p><b>Adverse outcomes:</b> higher risk of <span class="k">death, institutionalization and dementia</span>. Many improve quickly once triggers are treated, but some have signs for <b>up to 12 months</b> and some never return to baseline. Patients can be left with horrible memories and post-traumatic stress symptoms.</p>
<p>Families wonder whether this is dementia and the new baseline, especially if no one names it "delirium" and explains it.</p>
`},
{t:"Risk factors vs triggers", lo:[3], y:"H", h:`
<p class="why">Risk factors make the brain vulnerable; triggers tip it over. Questions ask you to sort a list into the two.</p>
<div class="cmp"><div><h5>Risk factors (predisposing)</h5><ul><li><span class="k">Cognitive impairment</span></li><li>Comorbidity burden</li><li>Age &gt;75</li><li>Male</li><li>Living in an institution (LTC)</li><li>Functional impairment</li><li>History of delirium</li><li>History of depression</li><li>Hearing and visual impairment</li><li>Alcohol misuse</li></ul></div><div><h5>Triggers (precipitants): <span class="k">DIMES and 3Ps</span></h5><ul><li><b>D</b>rugs</li><li><b>I</b>nfection</li><li><b>M</b>etabolic</li><li><b>E</b>nvironment</li><li><b>S</b>tructural (e.g. stroke, MI)</li><li><b>P</b>ain</li><li><b>P</b>ee (urinary retention)</li><li><b>P</b>oop (constipation)</li></ul></div></div>
<p class="small">The source names the mnemonic but the meaning of each letter sat in an interactive panel that wasn't captured. The expansion shown is the usual one and fits the notes' own examples (skin wounds, last bowel movement, pain, an MI presenting as delirium).</p>
<p><b>Pro tip:</b> a delirious patient's answers about pain, wounds or bowels are unreliable. <span class="k">Get collateral (caregiver, PSW, nursing) and examine thoroughly</span> even if they deny symptoms. Older adults present atypically: an MI may show up as delirium with no chest pain. <span class="k">Delirium is a sign that something is going on.</span></p>
`},
{t:"Screening: the 4-AT", lo:[2], y:"H", h:`
<p class="why">Without a screen, delirium (especially hypoactive) is under-diagnosed; know which tool and why.</p>
<ul><li>The <span class="k">4-AT</span> is the lecturers' favourite: <span class="k">quick (&lt;2 minutes) and needs no special training</span>. You'll practise it in the DSSG.</li>
<li>On the CGA template: <b>Months of the Year Backwards</b>; if the patient can't get back to January with ≤1 error, do the <b>CAM</b>.</li>
<li>MoCA or MMSE are <span class="k">not helpful during delirium</span> (repeat near discharge if needed).</li>
<li>Diagnosing delirium needs a <b>collateral history</b> to establish the change from baseline.</li></ul>
`},
{t:"Management: treat triggers, care without drugs", lo:[3,4], y:"M", h:`
<p class="why">Most of delirium care is things a medical student can "prescribe".</p>
<p><b>Treat the trigger(s):</b> investigate thoroughly and treat each one; keep looking if it is slow to resolve, because <span class="k">new triggers can appear in hospital</span>.</p>
<p><b>Non-pharmacologic prevention and treatment</b> (the mainstay):</p>
<ul><li>Reorientation; therapeutic activities</li><li><span class="k">Fewer and lower-dose psychoactive drugs</span>; stop offending drugs</li><li>Minimize restraints</li><li>Early mobilization</li><li>Sleep: less noise, light and interruption; ear plugs</li><li>Hydration and nutrition</li><li><span class="k">Glasses and hearing aids</span></li><li>Involve family: a phone call or, better, a visit</li></ul>
<p><b>Drugs</b> for delirium are <span class="k">not evidence based</span> (later in Principles II and Transition to Clerkship). Choosing Wisely: don't use benzodiazepines or sedative-hypnotics as first choice for delirium.</p>
`}
],
rr:["Delirium: acute (hours–days), fluctuating disturbance of attention and awareness + another cognitive change, caused by a medical condition, drug or toxin.","Hyperactive only ~25%; hypoactive (drowsy) is under-recognized; mixed fluctuates.","Prevalence when screened: 30% medical, 10–50% surgical, 70% ICU.","Outcomes: death, institutionalization, dementia; may last up to 12 months or never fully resolve; PTSD symptoms.","Risk factors: cognitive impairment, comorbidity, age >75, male, LTC, functional impairment, past delirium or depression, sensory loss, alcohol.","Triggers: DIMES + 3Ps (pain, pee, poop); get collateral and examine fully.","Screen with the 4-AT (<2 min, no training); MOTYB then CAM on the CGA; no MoCA during delirium.","Treat every trigger; non-drug care (reorient, mobilize, sleep, hydration, glasses and hearing aids, family); drugs not evidence based."],
cards:[["Core feature of delirium (DSM-5 criterion A)?","Disturbance in attention and awareness."],["Time course of delirium?","Develops over hours to a few days and fluctuates during the day."],["Can delirium be diagnosed in coma?","No: criterion D excludes a severely reduced level of arousal."],["What percentage of delirium is hyperactive?","About 25%."],["Which delirium type is most often missed?","Hypoactive (drowsy) delirium."],["Delirium prevalence in older medical, surgical and ICU patients?","30%; 10–50%; 70%."],["Adverse outcomes of delirium?","Death, institutionalization, dementia; prolonged symptoms (up to 12 months); PTSD-like memories."],["Risk factor vs trigger?","Risk factors make a patient vulnerable; triggers (precipitants) set off the delirium."],["Name six risk factors for delirium.","Cognitive impairment, comorbidity, age over 75, male, LTC residence, sensory impairment (also functional impairment, past delirium/depression, alcohol)."],["Mnemonic for delirium triggers in the module?","DIMES and 3Ps."],["Why get a collateral history in delirium?","The patient's own report of symptoms (pain, bowels, wounds) is unreliable, and diagnosis needs the change from baseline."],["How can an MI present in an older adult?","With delirium alone, without chest pain."],["Preferred delirium screening tool and why?","4-AT: under 2 minutes, no special training."],["CGA bedside delirium check?","Months of the Year Backwards; if ≥2 errors, do the CAM."],["Six non-drug measures for delirium.","Reorientation, early mobilization, sleep promotion, hydration and nutrition, glasses and hearing aids, minimize restraints (and stop offending drugs, involve family)."],["Is drug treatment of delirium evidence based?","No."]]}
]},
{name:"3 · Frailty, falls and the care team", lectures:[
{id:"w7-frailty", title:"Frailty and Falls", who:"Dr. Alishya Burrell", y:3, mins:11,
big:"Frailty is a syndrome of low reserve and poor resistance to stressors (not the same as age, comorbidity or disability); frail older adults present atypically, often as a 'geriatric syndrome' like a fall, and a fall is almost always multifactorial, so search for intrinsic and extrinsic causes.",
los:["Describe how frailty differs from comorbidity and disability","Identify frailty using a frailty screening tool","Determine the severity of frailty and conduct an assessment of function","Describe the common outcomes associated with frailty","Discuss ways to prevent frailty in an older adult","Discuss how diseases can present in an atypical way in frail older adults","Identify the morbidity and mortality associated with falls and that they are often multifactorial in etiology","Describe an approach to the assessment of falls"],
secs:[
{t:"Frailty is a syndrome, not an age", lo:[1], y:"H", h:`
<p class="why">Frailty predicts who will do badly with any stressor, and the exam wants the definition and how it differs from comorbidity.</p>
<div class="cmp"><div><h5>Frailty</h5><ul><li>Complex biological syndrome of <span class="k">decreased reserve and resistance to stressors</span></li><li>Increased vulnerability to adverse outcomes</li><li><span class="k">Not synonymous with comorbidity, disability or aging</span></li></ul></div><div><h5>Comorbidity</h5><ul><li>Co-occurrence of <span class="k">two or more</span> conditions or diseases</li></ul></div></div>
<p>Some people never become frail as they age, and a younger adult with many conditions can be frail. Treat frailty as a <b>medical syndrome, not an inevitability</b>.</p>
<div class="case">Mrs. Chan, 79, lives alone with moderate dementia and <b>no other conditions</b> (no comorbidity). She uses a wheelchair more because she tires easily, has 2 months of unintentional weight loss and growing weakness, needs home care for bathing and dressing, and her daughter does all her IADLs. One disease, yet clearly frail.</div>
`},
{t:"Spotting frailty and grading it", lo:[2,3], y:"H", h:`
<p class="why">You need to recognize the frail phenotype, screen with the Canadian tool and back it up with a functional assessment.</p>
<div class="cmp"><div><h5>Symptoms</h5><ul><li>Weakness</li><li>Weight loss</li><li>Fatigue</li><li>Inactivity</li><li>Less food intake, anorexia</li></ul></div><div><h5>Signs</h5><ul><li><b>Sarcopenia</b>: loss of muscle tissue</li><li><b>Osteopenia</b>: loss of bone mass</li><li>Balance and gait problems</li><li><b>Deconditioning</b>: less muscle mass and strength, common after hospitalization</li><li>Malnutrition</li><li><span class="k">Slow gait speed: &lt;1 m/s</span></li></ul></div></div>
<p class="mn">"-penia" = deficiency.</p>
<p><b>Screening and severity:</b> the <span class="k">Clinical Frailty Scale (CFS)</span>, a practical Canadian-made tool that both screens for frailty and grades its severity. On the CGA template it is scored <b>1–9</b> (higher = frailer).</p>
<p><b>Assess function</b> with BADLs (DEATH) and IADLs (SHAFT), rating each as independent, assisted or dependent. Mrs. Chan needs help with two BADLs (bathing, dressing) and all IADLs.</p>
<p class="small">The CFS itself was introduced by audio clip and its level descriptions are not in the notes; the 1–9 range comes from the CGA template.</p>
`},
{t:"Causes, risk factors and outcomes", lo:[4], y:"H", h:`
<p class="why">Frailty is why two 80-year-olds with the same illness have very different outcomes.</p>
<p><b>Causes:</b> debated. Likely contributors are sarcopenia, chronic inflammation, malnutrition and endocrine dysfunction. You don't need to memorize mechanisms; know it is complex and multi-causal.</p>
<div class="cmp"><div><h5>Risk factors</h5><ul><li>Medical illness: stroke, diabetes, arthritis, COPD, cognitive impairment</li><li>Female sex</li><li>Low socioeconomic status</li><li>Depression</li><li>Disability needing ADL help</li></ul></div><div><h5>Consequences</h5><ul><li><span class="k">Falls</span></li><li>Hospitalization, longer stays, worse in-hospital outcomes</li><li>Dependency</li><li><span class="k">Death</span></li><li>Poor outcomes after <span class="k">surgery</span></li></ul></div></div>
`},
{t:"Preventing frailty", lo:[5], y:"M", h:`
<p class="why">Frailty can be prevented and softened, mostly without drugs and through a team.</p>
<ul><li><span class="k">Exercise</span> and preventing immobility</li><li>Mediterranean diet</li><li><span class="k">Protein supplementation</span></li><li>Medical assessment through a <b>Comprehensive Geriatric Assessment</b></li></ul>
<p>Non-drug management usually needs the interdisciplinary team (PT, OT, dietitian and others; see Interdisciplinary Teams and Community Resources).</p>
`},
{t:"Atypical presentation of disease", lo:[6], y:"H", h:`
<p class="why">Frail older adults often don't read the textbook; missing an MI or sepsis because the only sign was a fall or confusion is the classic error.</p>
<p>When sick, frail older adults often present with a <b>geriatric syndrome</b>: <span class="k">weakness or fatigue, falls, delirium, incontinence, functional decline, weight loss</span>.</p>
<table class="tbl"><tr><th>Disease</th><th>Classic</th><th>Atypical in older adults</th></tr>
<tr><td>Rapid atrial fibrillation</td><td>Palpitations, chest pain</td><td>Anorexia, fatigue, falls</td></tr>
<tr><td>Acute MI</td><td>Chest pain, diaphoresis</td><td>Abdominal pain, nausea, acute functional decline, <span class="k">delirium</span></td></tr>
<tr><td>Hyperthyroidism</td><td>Heat intolerance, weight loss with big appetite, palpitations, irritability</td><td>New AF, weakness, <span class="k">apathy</span>, fatigue, delirium</td></tr>
<tr><td>Appendicitis</td><td>RLQ pain, acute abdomen, fever</td><td>Diffuse abdominal pain, dysuria, tachypnea, delirium</td></tr>
<tr><td>Depression</td><td>Sadness, anhedonia, guilt</td><td><span class="k">Lack of sadness</span>, appetite change, sleep disturbance</td></tr></table>
<p class="k">With a geriatric syndrome or vague symptoms, keep an open mind for sepsis, stroke and MI.</p>
<p class="small">The table is for illustration; the notes say it need not be memorized.</p>
`},
{t:"Falls: common and costly", lo:[7], y:"H", h:`
<p class="why">The numbers make the point: falls are frequent, deadly and expensive.</p>
<p><b>Fall</b> (WHO 2021): an event that results in a person <span class="k">coming to rest inadvertently on the ground or floor</span>.</p>
<table class="tbl"><tr><th>Group</th><th>Fall in a year</th></tr>
<tr><td>Community-dwelling, &gt;65</td><td><span class="k">30–40%</span></td></tr>
<tr><td>Community-dwelling, &gt;80</td><td><span class="k">50%</span></td></tr>
<tr><td>Long-term care</td><td>50%</td></tr></table>
<ul><li><span class="k">Leading cause of injury</span> in older adults; <span class="k">5th leading cause of death</span> over 65</li>
<li>Linked to injuries (fractures, brain injury, bruises), disability (<b>fear of falling</b>, loss of mobility), LTC admission, longer hospital stays, death</li>
<li>Cost to Canada: <span class="k">$2 billion a year</span></li></ul>
`},
{t:"Approach to a fall: intrinsic and extrinsic", lo:[7,8], y:"H", h:`
<p class="why">Falls are almost never one thing, which is why "mechanical fall" should never be written. Sort causes into intrinsic and extrinsic.</p>
<div class="cmp"><div><h5>Intrinsic (the person)</h5><ul><li>Poor balance</li><li>Weakness</li><li>Chronic illness</li><li>Visual impairment</li><li>Cognitive impairment</li></ul></div><div><h5>Extrinsic (outside the person)</h5><ul><li><span class="k">Medications</span></li><li>Alcohol</li><li>Poor lighting, loose carpets</li><li>Uneven ground, stairs</li><li>Pets, weather</li></ul></div></div>
<div class="case"><b>Mr. Fall</b>, 83, found at the curb beside his garbage cans. What to ask:<br><b>Intrinsic:</b> PMH (vision, cognition, past falls); preceding symptoms (collateral matters); functional history.<br><b>Extrinsic:</b> medications; alcohol; gait aid use; the environment.</div>
<p>From the CGA template, also ask: number of falls in 12 months; circumstances before, during and after; location; injuries and fractures; <b>syncope</b>; recent new medications. Examine <span class="k">orthostatic vitals</span> and gait (TUG).</p>
<p class="small">Normal aging adds to intrinsic risk (orthostatic hypotension, nocturia, weaker muscles, poor night vision; see Growing Older).</p>
`}
],
rr:["Frailty = complex syndrome of low reserve and resistance to stressors; not the same as comorbidity (≥2 diseases), disability or aging.","Frail phenotype: weakness, weight loss, fatigue, inactivity, anorexia; sarcopenia, osteopenia, deconditioning, gait speed <1 m/s.","Clinical Frailty Scale: Canadian, screens and grades severity (1–9); pair with BADL/IADL assessment.","Risk: stroke, diabetes, arthritis, COPD, cognitive impairment, female, low SES, depression, ADL disability.","Outcomes: falls, hospitalization, longer stays, dependency, death, poor surgical outcomes.","Prevent: exercise, avoid immobility, Mediterranean diet, protein, CGA.","Atypical presentation: geriatric syndromes (falls, delirium, weakness, incontinence, decline, weight loss); MI as delirium; think sepsis, stroke, MI.","Falls: 30–40% over 65, 50% over 80 and in LTC; leading cause of injury, 5th cause of death; $2 billion/yr.","Never 'mechanical fall': intrinsic (balance, weakness, illness, vision, cognition) + extrinsic (meds, alcohol, lighting, carpets, stairs, pets, weather)."],
cards:[["Define frailty.","A complex biological syndrome of decreased reserve and resistance to stressors, increasing vulnerability to adverse outcomes."],["Define comorbidity.","Co-occurrence of two or more conditions or diseases."],["Is frailty the same as aging?","No: some people never become frail, and younger adults with many comorbidities can be frail."],["Five symptoms of frailty.","Weakness, weight loss, fatigue, inactivity, decreased food intake/anorexia."],["Define sarcopenia.","Loss of muscle tissue."],["Gait speed that defines slow gait?","Less than 1 metre per second."],["Canadian tool to screen and grade frailty?","The Clinical Frailty Scale (CFS), scored 1–9."],["Proposed contributors to frailty?","Sarcopenia, chronic inflammation, malnutrition, endocrine dysfunction."],["Risk factors for frailty?","Stroke, diabetes, arthritis, COPD, cognitive impairment, female sex, low SES, depression, ADL disability."],["Consequences of frailty?","Falls, hospitalization, longer stays, worse in-hospital outcomes, dependency, death; poor surgical outcomes."],["Ways to prevent frailty?","Exercise, preventing immobility, Mediterranean diet, protein supplementation, CGA."],["Name the geriatric syndromes listed as atypical presentations.","Weakness/fatigue, falls, delirium, incontinence, functional decline, weight loss."],["Atypical presentations of acute MI in older adults?","Abdominal pain, nausea, acute functional decline, delirium."],["Atypical presentation of hyperthyroidism in older adults?","New AF, generalized weakness, apathy, fatigue, delirium."],["WHO definition of a fall?","An event that results in a person coming to rest inadvertently on the ground or floor."],["Annual fall rate in community-dwelling adults over 65 and over 80?","30–40% and 50%."],["Falls' rank among causes of death over 65?","5th leading cause."],["Annual cost of falls in Canada?","$2 billion."],["Why never write 'mechanical fall'?","Falls are almost always multifactorial (intrinsic and extrinsic causes)."],["Intrinsic fall risk factors?","Poor balance, weakness, chronic illness, visual impairment, cognitive impairment."],["Extrinsic fall risk factors?","Medications, alcohol, poor lighting, loose carpets, uneven ground, stairs, pets, weather."],["Fall history questions from the CGA?","Number in 12 months, circumstances before/during/after, location, injuries/fractures, syncope, recent new medications."]]}
,
{id:"w7-teams", title:"Interdisciplinary Teams and Community Resources for Older Adults", who:"Dr. Alishya Burrell", y:1, mins:9,
big:"Keeping an older adult safely at home takes a team: OT (function, safety, driving), PT (falls, gait aids), pharmacist (medication review, aids), dietitian (nutrition), social worker (caregiver burden, planning, levels of care) and SLP (communication, swallowing), plus community services such as Home Care, the Alzheimer Society, day programs and driving assessment.",
los:["Describe the roles of interdisciplinary team members in caring for an older adult","Create a plan for collaborating with other health professions in order to provide comprehensive and inclusive care to older adults","Recommend appropriate community resources to older adults taking into account the unique needs of the older individual and the mandate, cost and entry criteria of the agency"],
secs:[
{t:"What an interdisciplinary team is", lo:[1], y:"M", h:`
<p class="why">You can't care for older adults alone; the lesson's goal is role clarification: who to call for what.</p>
<p><b>Interdisciplinary teamwork</b>: different types of staff work together, sharing expertise, knowledge and skills to affect patient care (Nancarrow).</p>
<p class="small">"Interprofessional", "interdisciplinary" and "multidisciplinary" are used interchangeably in the curriculum. Here they mean a physician working with other professions (OT, social work and so on), not two physicians from different specialties.</p>
<div class="case">Doris, 83, mildly frail, newly diagnosed with Alzheimer dementia, recently in hospital with delirium, lives at home supported by her daughter Maria. Issues for the team: <b>swallowing, word-finding, falls, frailty, weight loss, driving safety, home safety, caregiver burden</b>.</div>
`},
{t:"Who does what on the team", lo:[1,2], y:"H", h:`
<p class="why">Matching a problem to the right professional is the skill tested here.</p>
<table class="tbl"><tr><th>Team member</th><th>Role</th><th>Doris's issues</th></tr>
<tr><td><b>Occupational therapist</b></td><td>Assesses and manages <span class="k">function, mobility, cognition and safety</span> to keep people living independently at home; knows community resources</td><td>Home safety, driving safety</td></tr>
<tr><td><b>Physiotherapist</b></td><td>Full assessment of <span class="k">fall risk, need for a gait aid and fear of falling</span>; education and tools for mobility in hospital and at home</td><td>Falls, frailty</td></tr>
<tr><td><b>Pharmacist</b></td><td>Reviews medications for <span class="k">indication, renal dosing and drug interactions</span>; sets up aids (dosette, blister packs) for adherence</td><td>Medication safety</td></tr>
<tr><td><b>Registered dietitian</b></td><td>Uses diet history, exam and labs to assess nutrition and risk; calculates <b>protein needs</b> and recommends supplements</td><td>Weight loss, frailty, swallowing (with SLP)</td></tr>
<tr><td><b>Social worker</b></td><td>Optimizes safety, <span class="k">relieves caregiver burden</span>, helps with <b>future planning</b>; explains levels of care</td><td>Caregiver burden</td></tr>
<tr><td><b>Speech-language pathologist</b></td><td><b>Word-finding</b> difficulty (a symptom of dementia): hearing and communication techniques. <span class="k">Swallowing</span> worsens with dementia: aspiration plan with the dietitian</td><td>Word-finding, swallowing</td></tr></table>
<p class="small">The module's matching exercise has no answer key; the right-hand column follows each role's key points.</p>
<p><b>Levels of care</b> (social work clears up common misconceptions; always respect the patient's wishes):</p>
<table class="tbl"><tr><th>Option</th><th>What you get</th><th>Cost</th></tr>
<tr><td>Seniors' apartment</td><td>Independent unit; own meals, laundry, cleaning; activities and someone to call</td><td>Private pay</td></tr>
<tr><td>Retirement home</td><td>Own unit; meals, laundry and cleaning may be provided; paid add-ons (medications, dressing, escort to meals)</td><td>Private pay, expensive</td></tr>
<tr><td>Long-term care (nursing home)</td><td>Shared or private room; <b>full care</b>: transfers, mobility, feeding, toileting, bathing</td><td>Depends on finances; can be subsidized by Ontario</td></tr></table>
`},
{t:"Community resources", lo:[3], y:"H", h:`
<p class="why">Recommending a resource means knowing its mandate, cost and how to get in; these are the London and region examples.</p>
<table class="tbl"><tr><th>Resource</th><th>What it does</th><th>Access and cost</th></tr>
<tr><td><b>Parkwood Institute Driving Program</b> (London; serves Windsor to Guelph and north to Owen Sound)</td><td>OT skilled in driver assessment + certified driving instructor. <b>DriveAble</b>: older adults with <span class="k">cognitive change</span>. <b>Driving Rehabilitation</b>: any age with physical, medical or vision changes</td><td>Barriers: <span class="k">cost and geography</span></td></tr>
<tr><td><b>Alzheimer Society First Link</b></td><td>Education series, memory strategies, support groups and recreation for people with any dementia and their caregivers</td><td><span class="k">Almost all free</span>; any physician can fax a referral or call the local society</td></tr>
<tr><td><b>Home Care</b> (also called CCAC, LHIN, now <b>Ontario Health atHome</b>)</td><td><span class="k">OHIP-funded</span> nursing, OT, PT, social work and personal support at home; coordinates pay-per-service help (homemaking, day programs, meals, transport) and <span class="k">long-term care admission</span></td><td>Referral by <span class="k">physician, patient or caregiver</span>; PSW shortage and long waits</td></tr>
<tr><td><b>Adult day programs</b></td><td>Windsor: Alzheimer Society of Windsor Essex program. London: McCormick Dementia Services, with caregiver support groups</td><td>Windsor: via the Alzheimer Society, formal dementia diagnosis, <b>$10–20/day</b>. London: <span class="k">via Home Care</span>, minimal cost; waits of many months</td></tr></table>
`},
{t:"Putting it together: Mr. K", lo:[2,3], y:"H", h:`
<p class="why">A typical case question: name the team members and the resources, with a reason for each.</p>
<div class="case">Mr. K, 92, moderate dementia, MMSE 11/30 (down from before). His wife is overwhelmed and can't leave him alone. He has twice wandered and been walked home by a neighbour at night without a coat, needs help dressing and reminders for medications, and has fallen twice outside using his cane. No children; his wife has never driven.</div>
<div class="cmp"><div><h5>Team members</h5><ul><li><b>Social worker</b>: caregiver stress, future planning, respite</li><li><b>Physiotherapist</b>: fall risk</li><li><b>Occupational therapist</b>: kitchen safety, gait aid</li></ul></div><div><h5>Community resources</h5><ul><li><b>Home and community care</b>: help with ADLs (dressing, bathing), day program application, respite</li><li><b>Alzheimer Society</b>: education, recreation therapy at home</li></ul></div></div>
`}
],
rr:["Interdisciplinary = physician + other professions (not two physicians); goal is role clarification.","OT: function, mobility, cognition, home and driving safety; knows community resources.","PT: fall risk, gait aid, fear of falling.","Pharmacist: indications, renal dosing, interactions; dosette or blister packs.","Dietitian: nutrition risk, protein needs, supplements. SLP: word-finding and swallowing (aspiration plan with dietitian).","Social worker: caregiver burden, future planning, levels of care.","Seniors' apartment and retirement home are private pay; LTC gives full care and can be subsidized.","Home Care (CCAC/LHIN/Ontario Health atHome): referral by anyone; OHIP-funded nursing, OT, PT, SW, PSW; LTC applications.","Alzheimer Society First Link: mostly free; Parkwood DriveAble: cognitive driving assessment (cost, geography); day programs: Windsor $10–20/day, London via Home Care."],
cards:[["What does 'interdisciplinary' mean in this curriculum?","A physician working with other health professions, not two physicians of different specialties."],["Which team member assesses home safety and driving?","Occupational therapist."],["Which team member assesses fall risk and gait aids?","Physiotherapist."],["Three things a pharmacist reviews?","Appropriate indications, renal dosing, drug-drug interactions."],["Who calculates protein requirements?","Registered dietitian."],["Who addresses caregiver burden and future planning?","Social worker."],["Who manages word-finding difficulty and swallowing in dementia?","Speech-language pathologist (swallowing plan with the dietitian)."],["Retirement home vs long-term care?","Retirement home: own unit, optional paid services, private pay. LTC: full care (transfers, feeding, toileting, bathing), cost can be subsidized by Ontario."],["Who can refer to Home Care?","The physician, the patient or the caregiver."],["Current name for Ontario's home care (formerly CCAC/LHIN)?","Ontario Health atHome."],["What does Home Care provide?","OHIP-funded nursing, OT, PT, social work and personal support at home, and coordination of community services and LTC admission."],["What does the Alzheimer Society First Link offer, and at what cost?","Education, memory strategies, support groups and recreation; almost all free."],["What is DriveAble?","Parkwood's driving assessment for older adults with cognitive change."],["Barriers to the Parkwood driving program?","Cost and geography."],["How do you refer to a London adult day program?","Through Home Care."],["Mr. K: which team members?","Social worker (caregiver stress, planning, respite), physiotherapist (falls), occupational therapist (kitchen safety, gait aid)."],["Mr. K: which community resources?","Home and community care (ADL help, day program, respite) and the Alzheimer Society (education, recreation therapy)."]]}
]},
{name:"4 · Localizing in the nervous system", lectures:[
{id:"w7-neuro", title:"Introduction to Neurofunction", who:"Dr. Christen Shoesmith", y:3, mins:14,
big:"Neurology runs in four steps: describe, localize, build a differential, then investigate; UMN signs mean the brain or cord, LMN signs mean the anterior horn cell outward, the pattern of weakness narrows the level, and the speed of onset points to the cause.",
los:["Discuss organization of the nervous system","Describe the basic motor, sensory and visual pathways within the nervous system","Distinguish between upper motor neuron vs lower motor neuron signs","Develop an approach to localization of lesions in the nervous system","Apply an approach to differential diagnosis of lesions within the nervous system in case scenarios"],
secs:[
{t:"Building blocks: neurons, CNS and PNS", lo:[1], y:"M", h:`
<p class="why">Localization is just asking which of these parts is broken, so you need the parts list first.</p>
<ul><li><b>Neuron</b>: cell body (nucleus), dendrites (projections), and a long <b>axon</b> that carries action potentials to other neurons or muscle via the terminal and synapse. <b>Myelin</b> insulates the axon.</li></ul>
<div class="cmp"><div><h5>Central nervous system</h5><p><span class="k">Brain and spinal cord</span></p></div><div><h5>Peripheral nervous system</h5><p><span class="k">Cranial nerves, nerve roots, plexus, nerves, neuromuscular junction, muscle</span>, sensory receptors</p></div></div>
<table class="tbl"><tr><th>CNS tissue</th><th>Made of</th><th>Examples</th></tr>
<tr><td><b>Grey matter</b></td><td>Neuron cell bodies</td><td>Cortex (folded outer layer); basal ganglia and thalamus (deep); nuclei such as cranial nerve nuclei</td></tr>
<tr><td><b>White matter</b></td><td>Axon tracts; myelin makes it white</td><td>Tracts linking one CNS area to another</td></tr></table>
`},
{t:"What each part of the brain and cord does", lo:[1], y:"H", h:`
<p class="why">Matching a deficit to a lobe or structure is the first layer of localization.</p>
<table class="tbl"><tr><th>Region</th><th>Functions</th></tr>
<tr><td><b>Frontal lobe</b></td><td><span class="k">Motor</span>, <span class="k">speech production</span>, executive function (planning, problem solving)</td></tr>
<tr><td><b>Parietal lobe</b></td><td><span class="k">Sensation</span>, orienting attention in time and space</td></tr>
<tr><td><b>Temporal lobe</b></td><td>Auditory processing, <span class="k">language understanding</span>, memory</td></tr>
<tr><td><b>Occipital lobe</b></td><td><span class="k">Vision</span></td></tr>
<tr><td>Basal ganglia</td><td>Deep nuclei that integrate cortical activity into one movement; <b>speed of movement</b></td></tr>
<tr><td>Thalamus</td><td>Relay centre; most sensory input relays here</td></tr>
<tr><td>Limbic system</td><td>Emotion and memory (hippocampus, amygdala, cingulate)</td></tr>
<tr><td>Cerebellum</td><td><span class="k">Coordination</span>: fine-tunes limb, gait, speech and swallowing</td></tr>
<tr><td>Brainstem (midbrain, pons, medulla)</td><td>Cranial nerve nuclei; sensory tracts in and motor tracts out</td></tr></table>
<p><b>Language</b> lives in the <b>dominant hemisphere</b>: almost always the <span class="k">left in right-handers</span>; in left-handers still mostly left, but <b>27% right</b>.</p>
<p><b>Spinal cord:</b> cervical (C1–C8), thoracic (T1–T12), lumbar and sacral segments. The cord <span class="k">ends at about the L1 vertebral body</span>; below it lies the <b>cauda equina</b> (lumbar roots). Sensory tracts ascend, motor tracts descend.</p>
<p class="small">One slide groups the lower cord as "lumbosacral (L1–S1)", another lists lumbar L1–L5 and sacral S1–S4. Standard anatomy counts five sacral segments (S1–S5).</p>
`},
{t:"The motor pathway and where weakness can arise", lo:[2], y:"H", h:`
<p class="why">Weakness can come from any of eight levels along one chain; walking the chain is how you localize.</p>
<ol class="steps"><li><b>Motor cortex</b> plans movement for the <span class="k">opposite</span> side of the body</li><li>Axons descend in <b>white matter</b> to the brainstem, where they <span class="k">cross</span> (now on the same side as the movement) and continue down the cord</li><li><b>Anterior horn cell</b> (motor neuron in the cord)</li><li>Its axon leaves via the <b>nerve root</b> → <b>peripheral nerve</b> → <b>neuromuscular junction</b> → <b>muscle</b></li></ol>
<p><b>Possible localizations of weakness:</b> brain, brainstem, spinal cord, anterior horn cells, roots, peripheral nerves, neuromuscular junction, muscle.</p>
<p><b>Refining loops</b> feed back to the motor cortex:</p>
<div class="cmp"><div><h5>Cerebellum</h5><p>Improves <b>accuracy</b>. Lesions cause <span class="k">incoordination, not weakness</span>.</p></div><div><h5>Basal ganglia</h5><p>Control, integration and <b>timing</b>. Lesions cause <span class="k">no weakness</span> but either difficulty starting, slow movement and rigidity (<b>parkinsonism</b>) or excess movement (chorea, dystonia, athetosis, hemiballismus).</p></div></div>
`},
{t:"Upper vs lower motor neuron signs", lo:[3], y:"H", h:`
<p class="why">This one table decides CNS vs PNS, the first fork of every localization.</p>
<table class="tbl"><tr><th></th><th>Upper motor neuron (UMN)</th><th>Lower motor neuron (LMN)</th></tr>
<tr><td>Where</td><td><span class="k">CNS</span>: brain or spinal cord</td><td><span class="k">PNS</span>: anterior horn cell, root, plexus, nerve, NMJ, muscle</td></tr>
<tr><td>Tone</td><td><span class="k">Spasticity</span></td><td>Normal</td></tr>
<tr><td>Tendon reflexes</td><td><span class="k">Hyperactive</span></td><td>Reduced or absent</td></tr>
<tr><td>Plantar response</td><td><span class="k">Extensor (Babinski)</span></td><td>Flexor or absent</td></tr>
<tr><td>Atrophy</td><td>No significant atrophy</td><td><span class="k">Muscle atrophy</span></td></tr>
<tr><td>Fasciculations</td><td>None</td><td>May be present</td></tr></table>
<p class="mn">UMN = "up": tone up, reflexes up, toes up. LMN = "less": less muscle (atrophy), fewer reflexes, plus twitching (fasciculations).</p>
`},
{t:"Sensory and visual pathways", lo:[2], y:"H", h:`
<p class="why">Sensory and visual findings help pin the level; the crossing points explain which side is affected.</p>
<p><b>Sensory chain:</b> peripheral nerve → root → spinal cord → brainstem → <span class="k">thalamus</span> → subcortical white matter → primary sensory cortex.</p>
<table class="tbl"><tr><th></th><th>Dorsal columns</th><th>Spinothalamic tract</th></tr>
<tr><td>Carries</td><td><span class="k">Vibration and proprioception</span></td><td><span class="k">Pain and temperature</span></td></tr>
<tr><td>Position in cord</td><td>Dorsal (back) of the cord</td><td>Lateral cord</td></tr>
<tr><td>Crosses</td><td>In the <span class="k">medulla</span> (ipsilateral in the cord)</td><td><span class="k">On entering the cord</span> (contralateral in the cord)</td></tr></table>
<p class="small">The slides mark the two sensory tracts "nice to know only".</p>
<p><b>Visual pathway:</b> the image lands inverted and flipped on the retina → optic nerves → <b>optic chiasm</b>, where the information about the <span class="k">left half of the visual field from each eye travels to the right optic tract</span> (and vice versa) → eventually the <b>occipital pole</b>. So a lesion behind the chiasm on one side affects the opposite half of the visual field in both eyes.</p>
`},
{t:"Localizing a lesion", lo:[4], y:"H", h:`
<p class="why">This is the method you'll apply in every neuro case for the rest of medical school.</p>
<ol class="steps"><li><b>Describe</b> the problem: summarize symptoms and signs</li><li><b>Localize</b> the lesion using logic</li><li><b>Differential</b>: from tempo, demographics and associated symptoms</li><li><b>Plan</b> investigations and management</li></ol>
<p><b>How to localize:</b> first, <span class="k">CNS or PNS?</span> (UMN features → CNS; LMN features → PNS). Then refine: cortical features (<b>language or neglect</b>)? Is sensation affected or spared? Distribution of symptoms? <b>Bladder</b> symptoms?</p>
<table class="tbl"><tr><th>Pattern of weakness</th><th>Likely site</th></tr>
<tr><td>Hemibody <span class="k">with face or cranial nerves</span></td><td>Brain</td></tr>
<tr><td>Hemibody, <span class="k">no face or cranial nerves</span></td><td>Spinal cord</td></tr>
<tr><td>Quadriparesis (all 4 limbs)</td><td><span class="k">Cervical cord</span></td></tr>
<tr><td>Paraparesis (both legs)</td><td>Thoracic cord or lumbar roots</td></tr>
<tr><td>Single myotome</td><td>One root</td></tr>
<tr><td>Single nerve / several nerves</td><td>Peripheral nerve(s)</td></tr>
<tr><td><span class="k">Eyes and swallowing</span></td><td>Neuromuscular junction</td></tr>
<tr><td><span class="k">Generalized proximal</span></td><td>Muscle</td></tr></table>
<p>Because the cord ends at L1: lesions at <span class="k">L1 and above give a UMN pattern; below L1, an LMN pattern</span> (roots).</p>
<p><b>Why localize?</b> To know what to image, or whether it can be imaged. <span class="k">Don't order a CT head for a spinal cord problem.</span></p>
`},
{t:"Time course and the differential", lo:[5], y:"H", h:`
<p class="why">Once you know where, how fast it came on tells you what.</p>
<table class="tbl"><tr><th>Onset</th><th>Think of</th></tr>
<tr><td><b>Hyperacute</b> (seconds to minutes)</td><td><span class="k">Stroke</span> (ischemic or hemorrhagic), migraine aura (resolves over minutes), trauma</td></tr>
<tr><td><b>Acute</b> (hours to a couple of days)</td><td>Inflammation, infection</td></tr>
<tr><td><b>Subacute</b> (days to weeks)</td><td>Inflammation, infection, <span class="k">tumour</span>, toxic</td></tr>
<tr><td><b>Chronic</b> (months to years)</td><td><span class="k">Degenerative</span>, hereditary</td></tr></table>
<p><b>Lesion differential (VITAMINS + C, D):</b></p>
<table class="tbl"><tr><td><b>V</b>ascular</td><td><b>I</b>nfectious</td><td><b>T</b>rauma</td><td><b>A</b>utoimmune</td><td><b>M</b>etabolic / medication</td></tr>
<tr><td><b>I</b>nflammation / iatrogenic</td><td><b>N</b>eoplastic</td><td><b>S</b>eizure / psychogenic</td><td><b>C</b>ongenital</td><td><b>D</b>egenerative</td></tr></table>
`},
{t:"Practice cases", lo:[4,5], y:"M", h:`
<p class="why">The four slide cases; try each before opening the reasoning.</p>
<p class="small">The slides pose these without answers; the reasoning below applies the lecture's own localization and tempo rules.</p>
<details><summary><b>Case 1</b>: 44-year-old physician, sudden flashes of light on the right while studying; distorted vision in the right side of each eye when either eye is closed; otherwise well.</summary>
<p><b>Localize:</b> the same (right) half of the field in <i>both</i> eyes = behind the chiasm on the <b>left</b>, most likely the left occipital lobe. <b>Tempo:</b> hyperacute. <b>DDx:</b> migraine aura (positive phenomena such as flashes, resolves over minutes) vs stroke.</p></details>
<details><summary><b>Case 2</b>: 75-year-old man; over 2 months trouble naming objects, then wrong words, now sentences make no sense. Slight right facial droop, poor naming and repetition, follows commands, reflexes normal.</summary>
<p><b>Localize:</b> language = <b>dominant (left) hemisphere cortex</b>; right face involved fits the left brain. <b>Tempo:</b> progressive over weeks to months (subacute). <b>DDx:</b> tumour, inflammation, infection; a degenerative process if it keeps creeping on.</p></details>
<details><summary><b>Case 3</b>: 68-year-old woman; 3 weeks of worsening gait, falls, clumsy hands, urinary frequency and urgency. Mild bilateral hip flexor weakness, very brisk reflexes in arms and legs, both toes up, poor vibration at both great toes, wide unsteady gait.</summary>
<p><b>Localize:</b> UMN signs in all four limbs + dorsal column loss + bladder symptoms, no face involved = <b>cervical spinal cord</b>. <b>Tempo:</b> subacute. <b>DDx:</b> tumour or other compression, inflammation, infection, toxic/metabolic. Image the cervical spine, not the head.</p></details>
<details><summary><b>Case 4</b>: 59-year-old woman; 6 months of low energy, stiffness, slowing. No sensory, bladder or weight change. Reduced blinking, soft speech, normal power and reflexes, slow finger taps on both sides, reduced arm swing.</summary>
<p><b>Localize:</b> slow movement and rigidity with normal strength and reflexes = <b>basal ganglia</b> (parkinsonism). <b>Tempo:</b> chronic. <b>DDx:</b> degenerative (e.g. Parkinson disease).</p></details>
`}
],
rr:["CNS = brain + cord; PNS = cranial nerves, roots, plexus, nerves, NMJ, muscle.","Frontal: motor, speech production, executive. Parietal: sensation, spatial attention. Temporal: hearing, language comprehension, memory. Occipital: vision.","Language is in the dominant hemisphere: left in almost all right-handers; 27% of left-handers are right-dominant.","Cord ends at L1; below is the cauda equina. L1 and above → UMN pattern; below L1 → LMN.","Motor chain: cortex → white matter → cross in brainstem → cord → AHC → root → nerve → NMJ → muscle.","UMN: spasticity, hyperreflexia, Babinski, no atrophy or fasciculations. LMN: atrophy, normal tone, low/absent reflexes, fasciculations.","Cerebellum and basal ganglia cause no weakness: incoordination; parkinsonism or chorea.","Dorsal columns (vibration, proprioception) cross in the medulla; spinothalamic (pain, temperature) cross on entry.","Weakness patterns: hemi + face = brain; hemi no face = cord; 4 limbs = cervical cord; legs = thoracic cord/lumbar roots; eyes + swallowing = NMJ; proximal = muscle.","Approach: describe → localize → DDx by tempo (hyperacute stroke; acute/subacute inflammation, infection, tumour; chronic degenerative) → investigate."],
cards:[["What makes up the CNS? The PNS?","CNS: brain and spinal cord. PNS: cranial nerves, roots, plexus, nerves, NMJ, muscle, sensory receptors."],["Grey vs white matter?","Grey: neuron cell bodies (cortex, deep nuclei). White: myelinated axon tracts."],["Functions of the frontal lobe?","Motor function, speech production, executive function."],["Functions of the temporal lobe?","Auditory processing, language understanding, memory."],["Function of the parietal lobe?","Sensation and orienting attention in time and space."],["Dominant hemisphere in right-handers? In left-handers?","Almost always left; left-handers mostly left, 27% right."],["Main role of the basal ganglia?","Integrate cortical activity into a single movement; speed of movement."],["Role of the thalamus?","Relay centre for most sensory input."],["Where does the spinal cord end?","At about the L1 vertebral body; below is the cauda equina."],["Where do the motor tracts cross?","In the brainstem."],["Eight possible localizations of weakness?","Brain, brainstem, spinal cord, anterior horn cells, roots, peripheral nerves, NMJ, muscle."],["UMN signs?","Spasticity, hyperactive reflexes, extensor plantars (Babinski), no significant atrophy, no fasciculations."],["LMN signs?","Atrophy, normal tone, reduced or absent reflexes, flexor or absent plantars, possible fasciculations."],["Do cerebellar lesions cause weakness?","No: they cause incoordination."],["Basal ganglia dysfunction causes?","No weakness; parkinsonism (slow, rigid, hard to start) or excess movements (chorea, dystonia, athetosis, hemiballismus)."],["What does the dorsal column carry, and where does it cross?","Vibration and proprioception; crosses in the medulla."],["What does the spinothalamic tract carry, and where does it cross?","Pain and temperature; crosses on entering the spinal cord."],["What happens at the optic chiasm?","Left visual hemifield information from each eye goes to the right optic tract, and vice versa."],["Four steps of the neurological approach?","Describe, localize, differential diagnosis, plan investigations and management."],["Hemiparesis with facial weakness localizes to?","The brain."],["Weakness of eyes and swallowing localizes to?","The neuromuscular junction."],["Generalized proximal weakness localizes to?","Muscle."],["Quadriparesis localizes to?","The cervical spinal cord."],["Lesion above vs below L1?","L1 and above: UMN pattern. Below L1: LMN pattern (roots)."],["Hyperacute onset suggests?","Stroke, migraine aura, trauma."],["Chronic onset over months to years suggests?","Degenerative or hereditary disease."],["Why localize before imaging?","To image the right place (e.g. don't CT the head for a cord problem)."]]}
]}
]});
