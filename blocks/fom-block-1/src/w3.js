// Week 3 · Genes, Growth & Nutrition (Sep 14–18, 2026)
BK.weeks.push({n:3, title:"Genes, Growth & Nutrition", blurb:"How to tell whether a child is developing and growing normally, how genetic disease is inherited, screened for and tested, and how infants should be fed and what happens when nutrients run short.", groups:[
{name:"1 · Is this child developing normally?", lectures:[
{id:"w3-nurture", title:"Nurturing Futures: A Physician's Guide to Childhood Development", who:"Dr. Farah Abdulsatar", y:2, mins:8,
big:"Development comes from nature and nurture together; the physician watches it over time (surveillance), checks higher-risk children with parent-completed tools (screening), corrects for prematurity, and refers to early intervention as soon as a delay is suspected, without waiting for a diagnosis.",
los:["Assess growth and development for age from the history and physical exam: current milestones, biopsychosocial risk factors for delay, family and medical history, and plotting growth parameters","Identify the components of the Rourke Baby Record","Demonstrate use of standardized tools for developmental assessment","List the different attachment styles between an infant and their primary caregiver","Describe the role of attachment on the infant's social development","Describe key stages in language development","Identify abnormal findings, create a problem list and choose preliminary investigations (hearing, vision, medical, genetic, social, allied health)","Analyze the history and physical findings to propose a management plan","Determine whether early intervention services are needed: anticipatory guidance, therapeutic referrals, social support, follow-up","Explain the rationale for early intervention in developmental disorders"],
secs:[
{t:"Arun: the case that ties it together", lo:[1,7], y:"M", h:`
<p class="why">The module is built around one child. Pulling the risk factors out of his story is exactly the problem-list skill the objectives ask for.</p>
<div class="case"><b>Arun, 4 years old.</b> Mother 18 years old, overwhelmed, started prenatal care only in the second trimester. Fetus measured small; ultrasounds otherwise fine; maternal serology negative. Cannabis use in pregnancy. Spontaneous preterm labour at <b>32 weeks</b>, breech vaginal delivery, APGAR 8 and 9. Birth weight <b>1.4 kg</b>, small for gestational age; 3 weeks in NICU for growth and feeding problems. Followed in Growth and Neurodevelopmental clinics and by the family doctor. Now mother is worried he is <b>behind with his speech</b>.</div>
<table class="tbl"><tr><th>Domain</th><th>Risk factors in Arun's story</th></tr>
<tr><td>Biological</td><td>Prematurity (32 weeks), small for gestational age, NICU stay, prenatal cannabis exposure</td></tr>
<tr><td>Psychological / family</td><td>Young, overwhelmed mother; possible stress affecting bonding and stimulation</td></tr>
<tr><td>Social</td><td>Late prenatal care (access, support); needs ongoing follow-up</td></tr></table>
<p><b>APGAR</b> (at 1 and 5 minutes): <b>A</b>ppearance (colour), <b>P</b>ulse, <b>G</b>rimace (reflex irritability), <b>A</b>ctivity (tone), <b>R</b>espiration. Each 0–2, total out of 10. <span class="k">7–10 normal, 4–6 may need intervention, 0–3 needs immediate resuscitation</span>. It guides initial care but does <b>not</b> predict long-term outcome.</p>
`},
{t:"Delay, global delay and the biopsychosocial model", lo:[1], y:"H", h:`
<p class="why">These definitions recur in every development question: one domain behind is a specific delay, two or more is global developmental delay.</p>
<ul><li>Development is an interplay of <b>nature</b> (genetics, inherited traits) and <b>nurture</b> (environment, upbringing, experiences).</li>
<li><b>Developmental delay</b> = failure to reach age-appropriate milestones within the expected time. It is not always permanent (some children catch up) and has many causes (genetic, medical, environmental).</li>
<li><b>Global developmental delay (GDD)</b> = <span class="k">significant delay in two or more domains</span>: gross motor, fine motor, speech/language, cognition, social/personal (and activities of daily living). Delay in one domain is a <b>specific</b> developmental delay; delay in height only is growth delay.</li></ul>
<p><b>Biopsychosocial model:</b> biological (genetics, brain development, overall health), psychological (thoughts, emotions, behaviour, temperament) and social (environment, family, culture, relationships) factors are interconnected; no single factor acts alone.</p>
<ul><li>About <span class="k">a quarter of brain development happens before birth</span>.</li>
<li><span class="k">Sensitive periods</span>: "use it or lose it". Stimulation strengthens neural circuits; without it they are eliminated.</li>
<li>The <span class="k">first three years</span> are the foundational period for brain development.</li></ul>
<p class="small">The study notes list five GDD domains; the knowledge-check feedback and the Developmental Milestones module add activities of daily living as a sixth.</p>
`},
{t:"Bonding and attachment", lo:[4,5], y:"M", h:`
<p class="why">Attachment in the first year is a strong predictor of later social-emotional development, and stranger and separation anxiety are milestones in their own right.</p>
<div class="cmp"><div><h5>Bonding</h5><p>The <b>parent's</b> intense love and emotional connection to the infant and child.</p></div><div><h5>Attachment</h5><p>A <b>lasting relationship and psychological connection</b> between parent and child, most strongly shaped in the <span class="k">first year of life</span>.</p></div></div>
<table class="tbl"><tr><th>Stage</th><th>Age</th><th>What the baby does</th></tr>
<tr><td>Asocial</td><td>Birth–6 weeks</td><td>Does not discriminate between people, but prefers humans to objects</td></tr>
<tr><td>Indiscriminate</td><td>6 weeks–6 months</td><td>More sociable, tells people apart, stronger attachment to familiar adults; <b>no fear of strangers yet</b></td></tr>
<tr><td>Specific attachment</td><td>About <span class="k">7 months</span></td><td><span class="k">Separation anxiety</span> when the primary caregiver leaves, and <span class="k">fear of strangers</span></td></tr>
<tr><td>Multiple attachment</td><td>About <span class="k">10–11 months</span></td><td>Forms extra attachments to other familiar adults (family, close friends)</td></tr></table>
<p class="small">The objective asks for attachment "styles", but the notes teach these four developmental <b>stages</b>; no attachment styles are described in the module materials.</p>
`},
{t:"Surveillance vs screening: Rourke, NDDS and ASQ-3", lo:[2,3], y:"H", h:`
<p class="why">Know which tool is which, who fills it in, the age range, and the rule for a positive result. None of them diagnoses anything.</p>
<div class="cmp"><div><h5>Developmental surveillance</h5><p>Ongoing, flexible process of observing the child and eliciting parental concerns at every visit.</p><p>Tool: <span class="k">Rourke Baby Record (RBR)</span>, the Canadian guide for routine well-child visits.</p></div><div><h5>Developmental screening</h5><p>Formal, structured assessment with a standardized tool to find children <b>at risk</b> of delay.</p><p>Tools: <span class="k">NDDS (Looksee) and ASQ-3</span>, both parent-completed.</p></div></div>
<table class="tbl"><tr><th>Tool</th><th>Ages</th><th>How it reads</th></tr>
<tr><td>Nipissing District Developmental Screen (NDDS, Looksee Checklist)</td><td>1 month–6 years</td><td>Criterion-based yes/no checklist; referral if <span class="k">two or more "No"</span> answers (these notes)</td></tr>
<tr><td>Ages & Stages Questionnaires, 3rd ed. (ASQ-3)</td><td>1 month–5.5 years</td><td>Scored; places each area in one of <span class="k">three zones</span>: on schedule, monitoring zone, or further assessment</td></tr></table>
<p>Both are for <b>screening only</b>: they allow early identification and referral, but clinical judgment is always used alongside the result. They are not just for children under 2.</p>
<p class="small">Conflict between modules: these notes say NDDS referral is recommended with two or more "No" answers; the Developmental Milestones slides say a single "no" is a positive screen.</p>
`},
{t:"Growth charts and corrected age", lo:[1], y:"H", h:`
<p class="why">Prematurity questions are easy marks if you remember two rules: correct the age for growth (and development) until 2 years, but never for vaccines.</p>
<ul><li>Canada uses the <span class="k">WHO Growth Charts</span>: based on healthy, breastfed infants from diverse ethnic backgrounds.</li>
<li>For an infant born before 37 weeks, plot growth at the <b>corrected age</b>, because standard charts are built on term infants.</li></ul>
<p class="flow"><b>Corrected age</b> = chronological age − weeks premature (40 − gestational age at birth), used <span class="k">until 24 months</span> chronological age</p>
<div class="case"><b>Arun at his 6-month visit:</b> born at 32 weeks, so 40 − 32 = 8 weeks premature. 6 months ≈ 24 weeks; 24 − 8 = 16 weeks ≈ <b>4 months corrected</b>. Plot him at 4 months.</div>
<p class="warn"><b>Immunizations follow chronological age</b> (the routine term schedule), as long as the infant is clinically stable. Do not delay vaccines for prematurity.</p>
<p class="small">After 2 years most preterm infants have caught up, so chronological age is used.</p>
`},
{t:"Work-up and early intervention", lo:[6,7,8,9,10], y:"H", h:`
<p class="why">The management plan for a suspected delay has two parallel tracks: find the cause, and start intervention now.</p>
<ul><li>Developmental disorders are among the <b>most common chronic conditions</b> of childhood, and early recognition can change a child's whole trajectory.</li>
<li>A comprehensive <span class="k">history and physical examination</span> remains the best tool; it finds the cause in about <span class="k">one third</span> of cases.</li>
<li>First-tier investigation: <span class="k">chromosomal microarray</span> for every child with GDD, intellectual disability or autism spectrum disorder.</li>
<li><b>Hearing and vision</b> are checked in any child with developmental (especially speech) concerns, since a sensory deficit can look like a delay.</li>
<li>Full diagnostic evaluation by a <b>developmental paediatrician</b> or <b>paediatric neurologist</b>, often with an interdisciplinary early-childhood team.</li></ul>
<p class="box"><b>Early intervention</b> (therapies, social work, family training) can start <span class="k">before a formal diagnosis</span>. If you suspect a delay, refer to early intervention services <b>STAT</b>.</p>
<p>The plan covers anticipatory guidance, therapeutic referrals (e.g. speech-language for Arun), social supports and follow-up.</p>
<p class="small">The objective on stages of language development is not covered in these notes; the language column of the milestone table in Developmental Milestones gives the stages.</p>
`}
],
rr:["Developmental delay = milestones not reached in the expected time; GDD = significant delay in ≥2 domains.","Domains: gross motor, fine motor, speech/language, cognition, social/personal (± activities of daily living).","About a quarter of brain development is before birth; first 3 years are foundational; sensitive periods = use it or lose it.","Bonding = parent's love for the infant; attachment = lasting two-way connection, shaped most in year 1.","Attachment stages: asocial (0–6 wk), indiscriminate (6 wk–6 mo), specific with stranger/separation anxiety (~7 mo), multiple (~10–11 mo).","Surveillance = Rourke Baby Record at every visit; screening = NDDS (1 mo–6 y) or ASQ-3 (1 mo–5.5 y), parent-completed, never diagnostic.","WHO growth charts; corrected age = chronological age − weeks premature, until 24 months; vaccines by chronological age.","APGAR at 1 and 5 min, 0–2 each: 7–10 normal, 4–6 some help, 0–3 resuscitate; doesn't predict long-term outcome.","H&P finds the cause in ~1/3; microarray is first-tier for GDD, ID or ASD; always check hearing and vision.","Refer to early intervention as soon as delay is suspected, before any diagnosis."],
cards:[["Define developmental delay.","Failure to reach age-appropriate milestones within the expected timeframe."],["Define global developmental delay.","Significant delay in two or more developmental domains."],["What is a delay in only one domain called?","A specific developmental delay."],["What does nature vs nurture mean in development?","Nature = inherited genetic traits; nurture = environment, upbringing and experiences."],["The three parts of the biopsychosocial model?","Biological (genes, brain, health), psychological (thoughts, emotions, behaviour, temperament), social (family, culture, environment, relationships)."],["How much brain development happens before birth?","About a quarter."],["What is the 'use it or lose it' principle?","In sensitive periods, stimulation strengthens neural circuits and lack of it leads to their elimination."],["Bonding vs attachment?","Bonding = parent's intense love for the infant; attachment = lasting psychological connection between parent and child, shaped mostly in year 1."],["At what age do separation anxiety and fear of strangers appear?","About 7 months (specific attachment stage)."],["At what age does the baby form multiple attachments?","About 10–11 months."],["Surveillance vs screening?","Surveillance: ongoing observation and eliciting parental concerns (Rourke Baby Record). Screening: formal standardized tool to find children at risk (NDDS, ASQ-3)."],["What is the Rourke Baby Record?","The Canadian surveillance guide used at routine well-child visits."],["NDDS age range and referral rule in the Nurturing Futures notes?","1 month to 6 years; referral if two or more 'No' answers."],["ASQ-3 age range and result zones?","1 month to 5.5 years; on schedule, monitoring zone, or further assessment."],["Why does Canada use the WHO growth charts?","They are based on healthy, breastfed infants from diverse ethnic backgrounds."],["How do you calculate corrected age, and until when?","Chronological age minus weeks premature; used until 24 months."],["Arun, born at 32 weeks, is 6 months old. Corrected age?","About 4 months (24 − 8 weeks = 16 weeks)."],["Do you correct for prematurity when giving vaccines?","No: immunizations follow chronological age if the infant is stable."],["Five components of the APGAR score?","Appearance, pulse, grimace, activity (tone), respiration."],["What APGAR total needs immediate resuscitation?","0–3."],["What fraction of developmental delays get a cause from clinical evaluation?","About one third."],["First-tier genetic test for GDD, ID or autism?","Chromosomal microarray."],["Which specialists do the full diagnostic evaluation?","Developmental paediatrician or paediatric neurologist, often with an interdisciplinary team."],["When should early intervention start?","As soon as a delay is suspected, even before a formal diagnosis."]]}
,
{id:"w3-milestones", title:"Developmental Milestones", who:"Dr. Michelle Danby", y:3, mins:12,
big:"Learn the big milestones and the age by which they must appear (red flags), watch the trajectory rather than single points, and turn observations into a developmental age and a DQ (DA ÷ CA, or ÷ corrected age if preterm), where below 0.7 is worrying.",
los:["Assess growth and development for age by eliciting and interpreting clinical findings related to the developmental trajectory, including current milestones","Learn the difference between developmental surveillance, developmental screening, and developmental disorders","Learn how to use standardized tools for developmental surveillance and developmental screening","Identify developmental age and calculate the developmental quotient","Identify abnormal findings, create a problem list, list and interpret investigations, and propose interventions and follow-up"],
secs:[
{t:"Milestones, trajectory and quality", lo:[1], y:"M", h:`
<p class="why">Sources disagree on exact ages, so the lecture tells you what actually matters: the big milestones, their upper limits, and the red flags.</p>
<ul><li>Milestones measure the progression of development and the underlying <b>brain maturity</b>; they are easily observed and compared with age norms.</li>
<li>The <span class="k">developmental trajectory</span> (sequence of milestones over time) matters more than any single milestone.</li>
<li><b>Quality</b> matters too: changes in <span class="k">tone or asymmetry</span> need careful assessment and follow-up.</li>
<li>Focus on the key milestones and the <b>upper limit of normal</b>; in practice you will have standardized tools to check details.</li></ul>
`},
{t:"Surveillance, screening, disorder", lo:[2,3], y:"H", h:`
<p class="why">Three different steps with three different tools: who gets which, and what a positive result does and doesn't mean.</p>
<table class="tbl"><tr><th>Step</th><th>For whom</th><th>Tool and how it works</th></tr>
<tr><td><b>Surveillance</b></td><td>Healthy, low-risk infants</td><td>Flexible, continuous skilled observation during routine care: elicit parental concerns, take a developmental history, observe, share concerns with other professionals. <span class="k">Rourke Baby Record</span>, 1 week–5 years.</td></tr>
<tr><td><b>Screening</b></td><td>Children at <b>higher risk</b></td><td>Specific assessments to detect problems while intervention can still change the trajectory. <span class="k">Nipissing (LookSee)</span>: parent yes/no list, 1 month–6 years, <span class="k">a single "no" = positive screen</span>. <span class="k">ASQ-3</span>: 1 month–5½ years, five areas (communication, gross motor, fine motor, problem solving, personal-social).</td></tr>
<tr><td><b>Disorder</b></td><td>Children with a positive screen</td><td>Further assessment may lead to a diagnosis. <b>Not every positive screen is a disorder.</b></td></tr></table>
<p><b>ASQ-3 scoring:</b> <span class="k">Yes = 10, Sometimes = 5, Not yet = 0</span>; six items per area, so each area totals 0–60. Plotted against cut-offs: white (above cut-off, on schedule), grey (close to cut-off: give learning activities and monitor), black (below cut-off: further professional assessment may be needed).</p>
<p>There is a wide range of typical development. <b>Longitudinal assessment</b> decides whether a delay is significant: children who are often unwell or in hospital may have <b>transient delays</b> until they recover. Children with genetic conditions often have both complex medical needs and developmental impairment.</p>
<p class="small">The Nurturing Futures notes give the NDDS referral rule as two or more "No" answers; this lecture says a single "no" is a positive screen.</p>
`},
{t:"Key milestones by age", lo:[1], y:"H", h:`
<p class="why">These are the milestones the lecturer underlined as the ones to remember; most exam questions are built from this table.</p>
<table class="tbl"><tr><th>Age</th><th>Gross motor</th><th>Fine motor</th><th>Language</th><th>Social / adaptive</th></tr>
<tr><td>Birth–1 mo</td><td>Primitive reflexes (step, Moro, Babinski)</td><td>Grasp reflex, hands fisted</td><td>Cries for needs, alert to sound</td><td>Focuses on faces</td></tr>
<tr><td>2 mo</td><td><span class="k">Lifts head</span> on tummy</td><td>Hands open half the time</td><td><span class="k">Cooing</span></td><td><span class="k">Social smile</span>, <span class="k">tracks a toy</span></td></tr>
<tr><td>4 mo</td><td>Head control sitting, rolls front to back</td><td>Hands mostly open, grasps</td><td>Vocalizes reciprocally</td><td>Turn-taking "conversations"</td></tr>
<tr><td>6 mo</td><td>Sits with support, rolls both ways</td><td><span class="k">Transfers objects</span></td><td>Tuneful vowels, turns to voice</td><td>Laughs, mouths everything, early stranger anxiety</td></tr>
<tr><td>9 mo</td><td><span class="k">Sits independently</span>, crawls</td><td><span class="k">Pincer grasp</span></td><td><span class="k">Consonant babble</span> (bababa), gestures, responds to "no"</td><td><span class="k">Object permanence</span> (peek-a-boo), separation anxiety, finger foods</td></tr>
<tr><td>12 mo</td><td><span class="k">Walks a few steps</span></td><td>Releases on request</td><td><span class="k">1 word with meaning</span>, <span class="k">responds to name</span>, 1-step command</td><td><span class="k">Follows a point</span>, cause and effect</td></tr>
<tr><td>15 mo</td><td>Walks well, <span class="k">squats</span></td><td>Tower of 2, blocks in and out of bucket</td><td><span class="k">3–5 words</span></td><td>Points at objects</td></tr>
<tr><td>18 mo</td><td>Bends to pick up without falling</td><td>Tower of 4, scribbles</td><td><span class="k">15–20 words</span>, points to body parts</td><td><span class="k">Points just to show interest</span>, brings toys to share, parallel play</td></tr>
<tr><td>2 y</td><td>Runs, climbs stairs, jumps</td><td><span class="k">Handedness established</span>, tower of 6, vertical line</td><td>50+ words, <span class="k">2-word phrases</span>, <span class="k">50% intelligible</span>, <span class="k">2-step command</span></td><td><span class="k">Simple pretend play</span>, spoon feeds, tantrums</td></tr>
<tr><td>3 y</td><td>One foot, stairs alternating up, tricycle</td><td>Circle and cross</td><td><span class="k">3–4 word phrases</span>, <span class="k">75% intelligible</span>, <span class="k">3-step commands</span>, stutter common</td><td>Cooperative and role play, counts to 3</td></tr>
<tr><td>4 y</td><td>Hops, stairs alternating down</td><td>Square, scissors</td><td><span class="k">100% intelligible</span>, tells a story</td><td>Preferred friends, elaborate fantasy</td></tr>
<tr><td>5 y</td><td>Skips, may ride a bike</td><td>Draws a person, prints name</td><td>5000 words, jokes and puns</td><td>Group of friends, follows rules</td></tr></table>
<div class="mn"><b>Intelligibility to strangers:</b> 2 years = 2/4 (50%), 3 years = 3/4 (75%), 4 years = 4/4 (100%).</div>
`},
{t:"Red flags", lo:[1,5], y:"H", h:`
<p class="why">Red flags are the upper limits: missing one is a reason to screen or refer, not to wait.</p>
<table class="tbl"><tr><th>Age</th><th>Red flag</th></tr>
<tr><td>Any age</td><td>Persistent primitive reflexes; no response to sound; <span class="k">loss of previously acquired skills</span></td></tr>
<tr><td>2 mo</td><td>No social smile or responsive vocalization</td></tr>
<tr><td>4 mo</td><td>Hands still fisted</td></tr>
<tr><td>9 mo</td><td><span class="k">Not sitting</span></td></tr>
<tr><td>15 mo</td><td><span class="k">Not pointing</span> to objects of interest or desire; <span class="k">not standing</span></td></tr>
<tr><td>18 mo</td><td><span class="k">Not walking</span>; <span class="k">no single words</span>; excessive drooling and still mouthing</td></tr>
<tr><td>&lt;2 y</td><td><span class="k">Hand preference</span> (handedness should not appear before 2)</td></tr>
<tr><td>2 y</td><td>Not putting <span class="k">2 words together</span>; lack of eye contact and engagement with other children</td></tr>
<tr><td>3 y</td><td>Not standing briefly on one foot; speech not intelligible to familiar adults</td></tr>
<tr><td>4 y</td><td>Can't hop; can't stack 10 blocks and draw a circle; can't pick the shorter or longer of two lines</td></tr></table>
<p class="small">Early hand preference suggests weakness of the other side (e.g. hemiplegia); loss of skills at any age warrants evaluation and may signal autism.</p>
`},
{t:"Developmental age, corrected age and DQ", lo:[4], y:"H", h:`
<p class="why">The DQ turns a set of observations into one number you can compare with a threshold, and the calculation (with prematurity correction) is a favourite question.</p>
<ul><li><b>Developmental age (DA)</b>: the age at which the observed milestones are typically seen.</li>
<li><b>Chronological age (CA)</b>: time since birth.</li>
<li><b>Corrected gestational age (CGA)</b> for premature infants until 2 years: <span class="k">CGA = CA − weeks or months preterm</span>.</li></ul>
<p class="flow"><b>DQ = DA ÷ CA</b> (or DA ÷ CGA if preterm) · typically developing child: <span class="k">DQ &gt; 0.7</span></p>
<p>The DQ is only an estimate; confirm with a valid screening tool.</p>
<table class="tbl"><tr><th>Case</th><th>Working</th><th>Conclusion</th></tr>
<tr><td>6-month-old born at 32 weeks</td><td>8 weeks (2 months) early, so CGA = 6 − 2 = <b>4 months</b></td><td>Meets 4-month milestones and some 6-month ones: on track for CGA, starting to catch up. Not worrying.</td></tr>
<tr><td>George, 16 months, term</td><td>DA about 9 months (8–10 acceptable): pulls to stand, cruises, sits, pincer grasp, object permanence, consonant babble. DQ = 9 ÷ 16 = <b>0.56</b></td><td><span class="k">DQ &lt; 0.7</span>: significant delay</td></tr></table>
<p class="small">Practice videos: a 3-month-old with head control, tracking, cooing and hands mostly open has a DA of 2–3 months; a 1-month-old who is fisted, not yet lifting the head, with a grasp reflex and an emerging social smile (usually closer to 6 weeks) has a DA of about 1 month.</p>
`},
{t:"Reading the cases: Rourke, Nipissing and ASQ-3", lo:[3,5], y:"H", h:`
<p class="why">The three cases show the decision you'll make in clinic: routine surveillance, reassurance after correcting for prematurity, or referral for global delay.</p>
<div class="case"><b>Case 1, 9 months.</b> Rourke and Nipissing: not seen to respond differently to people, play social games, understand short instructions, pass objects hand to hand, bang two objects or reach to be picked up. <b>Plan:</b> ask the parent about items not observed; he meets his milestones, so <b>ongoing routine surveillance</b>, no extra screening.</div>
<div class="case"><b>Case 2, 6 months, born at 32 weeks.</b> Meets most 4-month Nipissing items, only some 6-month items (struggles to push up on hands, not sitting with support). CGA = 4 months, so he is <b>on track</b> and starting to catch up.</div>
<div class="case"><b>Case 3, George, 16 months, term</b> (mild neonatal hypoglycemia, RSV admission at 3 months). Bear-walks instead of crawling, pulls to stand and cruises but doesn't stand alone.</div>
<table class="tbl"><tr><th>ASQ-3 area</th><th>Cut-off</th><th>George</th><th>Zone</th></tr>
<tr><td>Communication</td><td>16.81</td><td>15</td><td>Black</td></tr>
<tr><td>Gross motor</td><td>37.91</td><td>15</td><td>Black</td></tr>
<tr><td>Fine motor</td><td>31.98</td><td>30</td><td>Black</td></tr>
<tr><td>Problem solving</td><td>30.51</td><td>25</td><td>Black</td></tr>
<tr><td>Personal-social</td><td>26.43</td><td>35</td><td>Grey (close)</td></tr></table>
<p><b>Conclusion:</b> <span class="k">global developmental delay</span> (four areas below cut-off, one borderline), DQ 0.56, atypical bear-walk. <b>Red flags:</b> not pointing reliably at 15 months ("sometimes") and not standing independently by 15 months. Needs referral and work-up.</p>
`},
{t:"Common developmental disorders", lo:[5], y:"M", h:`
<p class="why">A positive screen leads to one of these diagnoses; each has a defining feature worth knowing.</p>
<table class="tbl"><tr><th>Disorder</th><th>Key points</th></tr>
<tr><td>Intellectual disability</td><td>Cognitive performance <span class="k">2 SD below the mean (&lt;3rd percentile)</span> plus deficits in adaptive behaviour. Mild to profound. Causes: genetic, teratogens, perinatal, acquired, social; <b>unknown in 1/3</b>. Usually evident in preschool years.</td></tr>
<tr><td>Global developmental delay</td><td>Significant delay in ≥2 domains; used for <span class="k">younger children (&lt;5 years)</span>; ID is used for older children when IQ testing is valid. Causes include Down, fragile X, Rett syndromes.</td></tr>
<tr><td>Speech and language disorders</td><td>Persistent receptive and/or expressive deficits, preschool onset, later reading and writing problems. Language <i>delay</i> is common and non-specific (normal variation, hearing loss, ID, autism, neglect).</td></tr>
<tr><td>Hearing impairment</td><td>Threshold <span class="k">&gt;20 dB</span>. Conductive is the commonest in children, usually transient. Bilateral permanent loss ≥45 dB affects language. <span class="k">Identified before 6 months do best</span>. Causes: middle-ear disease, congenital rubella or CMV, meningitis, asphyxia, kernicterus, aminoglycosides. <b>Test hearing in any child with speech, language or behaviour concerns.</b></td></tr>
<tr><td>Cerebral palsy</td><td>Motor syndromes from a <b>non-progressive</b> CNS lesion; deficits of movement and posture; presents with delayed motor milestones.</td></tr>
<tr><td>Autism spectrum disorder</td><td>Impaired verbal and non-verbal communication and social interaction, restricted repetitive behaviour. Early signs: poor eye contact, rituals, little symbolic play; echolalia can make language seem better than it is. <span class="k">Loss of language or social skills</span> needs evaluation.</td></tr>
<tr><td>Neglect</td><td>Failure to meet basic needs; delayed milestones and behaviour problems; long-term deficits without intervention.</td></tr>
<tr><td>Fetal alcohol spectrum disorder</td><td>Confirmed prenatal alcohol exposure (history or characteristic face) plus deficits in <span class="k">three or more</span> neurodevelopmental domains.</td></tr></table>
`}
],
rr:["Focus on key milestones, their upper limits and red flags; trajectory and quality (tone, asymmetry) matter most.","Surveillance (Rourke, 1 wk–5 y) for low-risk; screening (Nipissing 1 mo–6 y, ASQ-3 1 mo–5½ y) for higher-risk; screen ≠ diagnosis.","This lecture: one 'no' on the Nipissing is a positive screen. ASQ-3: Yes 10, Sometimes 5, Not yet 0; black = refer, grey = monitor.","2 mo smile and coo; 6 mo transfers; 9 mo sits, pincer, babble, object permanence; 12 mo walks, 1 word; 18 mo 15–20 words; 2 y 2-word phrases.","Intelligibility: 50% at 2, 75% at 3, 100% at 4 years.","Red flags: not sitting 9 mo; not pointing or standing 15 mo; not walking or no words 18 mo; handedness <2 y; no 2-word phrases at 2; any regression.","DQ = DA ÷ CA (÷ CGA if preterm, until 2 y); normal >0.7.","George: DA ~9 mo at 16 mo, DQ 0.56, four ASQ areas black = global developmental delay.","ID = 2 SD below mean + adaptive deficits; GDD term under 5 years; hearing loss >20 dB, test hearing in every speech delay."],
cards:[["Which matters more: individual milestones or the trajectory?","The trajectory (sequence of milestones over time)."],["Two qualitative findings that need follow-up even if milestones are met?","Changes in tone and asymmetry."],["Who gets surveillance and who gets screening?","Low-risk infants: surveillance. Higher-risk children: screening."],["Age range of the Rourke Baby Record?","1 week to 5 years."],["What counts as a positive Nipissing screen in this lecture?","A single 'no'."],["ASQ-3 scoring?","Yes 10, Sometimes 5, Not yet 0 per item; six items per area."],["ASQ-3 grey zone means? Black zone?","Grey: close to cut-off, give activities and monitor. Black: below cut-off, further professional assessment may be needed."],["Five ASQ-3 areas?","Communication, gross motor, fine motor, problem solving, personal-social."],["Why might a frequently hospitalized child seem delayed?","Transient delay from illness and a non-stimulating environment; follow longitudinally."],["Key 2-month milestones?","Lifts head on tummy, cooing, social smile, tracks a toy."],["Key 9-month milestones?","Sits independently, pincer grasp, consonant babble, object permanence."],["Key 12-month milestones?","Walks a few steps, one word with meaning, responds to name, follows a point."],["How many words at 18 months?","15–20 words with meaning."],["Speech intelligibility at 2, 3 and 4 years?","50%, 75%, 100%."],["When is handedness established, and when is it a red flag?","At 2 years; hand preference before 2 is a red flag."],["Red flag for sitting?","Not sitting by 9 months."],["Red flags at 18 months?","Not walking, no single words, excessive drooling and mouthing."],["Red flag at any age?","Loss of previously acquired skills."],["Formula for DQ?","DQ = developmental age ÷ chronological age (or corrected age if preterm)."],["DQ threshold for typical development?","Greater than 0.7."],["A 6-month-old born at 32 weeks: corrected age?","4 months (8 weeks early)."],["George is 16 months with a DA of 9 months. DQ?","0.56 (below 0.7)."],["George's ASQ-3: what do you conclude?","Global developmental delay: four areas below cut-off, personal-social borderline."],["Definition of intellectual disability?","Cognitive performance 2 SD below the mean (<3rd percentile) plus deficits in adaptive functioning."],["GDD vs intellectual disability: when is each term used?","GDD for younger children (usually <5 years); ID for older children when IQ testing is reliable."],["Hearing impairment threshold, and when do children do best?","Above 20 dB; those identified before 6 months do best."],["Most common type of hearing loss in children?","Conductive, usually transient."],["Defining feature of cerebral palsy?","Motor deficits from a non-progressive CNS lesion."],["FASD diagnosis requires?","Confirmed prenatal alcohol exposure plus deficits in three or more neurodevelopmental domains."]]}
]},
{name:"2 · Genes and inheritance", lectures:[
{id:"w3-genetics", title:"Introduction to Medical Genetics", who:"Dr. Maha Saleh", y:2, mins:7,
big:"Genetic disease can be chromosomal, single-gene, multifactorial or non-mendelian; suspect it from delay, dysmorphism, malformations, family history, recurrent losses or consanguinity, and expect the same gene to give different pictures (allelic heterogeneity, expressivity, penetrance) and different genes to give the same picture (locus heterogeneity).",
los:["Explain the basic principles of medical genetics, use appropriate terminology and apply them to patient care","Differentiate between chromosomal and single gene disorders and allelic vs locus heterogeneity","Define basic genetic principles such as penetrance, imprinting, anticipation and expressivity"],
secs:[
{t:"What medical genetics covers", lo:[1], y:"L", h:`
<p class="why">Sets the scale: genetic disease is behind a large share of pregnancy loss and paediatric admissions.</p>
<ul><li>Laboratory fields: <b>cytogenetics</b> (chromosomes), <b>molecular genetics</b> (DNA), <b>metabolic genetics</b> (inborn errors, diet-based treatment).</li>
<li>Clinical genetics (FCCMG or FRCPC) covers diagnosis, genetic counselling and care, prenatal diagnosis, cancer genetics, newborn screening, metabolic genetics, and population screening. Geneticists work with <b>MSc-trained genetic counsellors</b>.</li></ul>
<table class="tbl"><tr><th>Where genetic disease shows up</th><th>Frequency</th></tr>
<tr><td>Miscarriages (half of these have a chromosome abnormality)</td><td>15%</td></tr>
<tr><td>Congenital anomaly at birth</td><td><span class="k">3%</span></td></tr>
<tr><td>Chromosome anomaly at birth</td><td>0.6%</td></tr>
<tr><td>Paediatric admissions</td><td>10%</td></tr></table>
`},
{t:"Inheritance patterns, genotype and phenotype", lo:[1,2], y:"H", h:`
<p class="why">Every later lecture this week sorts disease into these bins, so the vocabulary has to be automatic.</p>
<table class="tbl"><tr><th>Category</th><th>Includes</th></tr>
<tr><td><b>Single gene (mendelian)</b></td><td>Autosomal dominant, autosomal recessive, X-linked</td></tr>
<tr><td><b>Chromosomal</b></td><td>Whole or part chromosomes gained, lost or rearranged (e.g. trisomy 21)</td></tr>
<tr><td><b>Multifactorial</b></td><td>Several genes plus environment</td></tr>
<tr><td><b>Non-mendelian</b></td><td>Mitochondrial, triplet repeat disorders, digenic, uniparental disomy, epigenetic (e.g. imprinting)</td></tr></table>
<ul><li><b>Genotype</b> = a person's genetic makeup. <b>Phenotype</b> = the physical manifestation of a trait or disease.</li>
<li>Scale: <span class="k">46 chromosomes → ~20,000 genes → unlimited proteins</span>. A chromosome is one long continuous DNA molecule; a gene is a segment of DNA encoding a protein.</li>
<li>Patient analogy: the genome is a <b>library of cookbooks</b>; each chromosome is a book, each gene a recipe, each protein the finished dish.</li>
<li><b>Nature vs nurture</b>: anyone who smokes can get emphysema, but smokers with <span class="k">alpha-1 antitrypsin deficiency</span> get it much more often and younger. Genes and environment act together.</li></ul>
<p class="small">Chromosomal disorders change the dose of many genes at once (often multiple anomalies and delay); single-gene disorders come from a variant in one gene and follow mendelian patterns in pedigrees.</p>
`},
{t:"When to suspect a genetic disorder", lo:[1], y:"H", h:`
<p class="why">These clues are the trigger for a family history, a referral or a genetic test.</p>
<table class="tbl"><tr><th>Clue</th><th>What it suggests</th></tr>
<tr><td>Developmental delay, <b>dysmorphic features</b>, congenital malformations</td><td>Chromosomal or syndromic cause</td></tr>
<tr><td>Positive family history (e.g. Marfan syndrome in three generations)</td><td>Pattern points to the mode of inheritance (here autosomal dominant)</td></tr>
<tr><td><span class="k">Recurrent miscarriages or stillbirths</span></td><td>A parental <span class="k">chromosomal translocation</span></td></tr>
<tr><td><span class="k">Consanguinity</span></td><td>An <span class="k">autosomal recessive</span> condition</td></tr>
<tr><td>Ancestry with founder effect</td><td>See table below</td></tr></table>
<table class="tbl"><tr><th>Population</th><th>More common disorders</th></tr>
<tr><td>Ashkenazi Jewish</td><td>Tay-Sachs, BRCA1</td></tr>
<tr><td>Mediterranean</td><td>β-thalassemia</td></tr>
<tr><td>Southeast Asian</td><td>α-thalassemia</td></tr>
<tr><td>African</td><td>Sickle cell anemia</td></tr>
<tr><td>Caucasian</td><td>Cystic fibrosis</td></tr>
<tr><td>Amish/Mennonite, Arab</td><td>Various rare disorders</td></tr></table>
<p>The X-linked pedigree on the slides (affected grandfather, unaffected daughters, affected grandson) asks the two counselling questions: <b>what are the chances it will happen again, and who is at risk?</b> Every daughter of an affected man is a carrier.</p>
`},
{t:"Allelic vs locus heterogeneity", lo:[2], y:"H", h:`
<p class="why">A classic pair of definitions that are easy to swap: allelic = same gene, locus = different genes.</p>
<div class="cmp"><div><h5>Allelic heterogeneity</h5><p>Different variants in the <b>same gene</b> → can give <b>different phenotypes</b>.</p><p><b>FGFR3</b>: G380R → <span class="k">achondroplasia</span>; K650E → <span class="k">thanatophoric dysplasia</span> (lethal).</p></div>
<div><h5>Locus heterogeneity</h5><p>Variants in <b>different genes</b> at different loci → the <b>same phenotype</b>.</p><p><span class="k">Retinitis pigmentosa</span>: over 70 genes (AD, AR and X-linked). <span class="k">Osteogenesis imperfecta</span>: COL1A1 (chromosome 17, α1 chains) or COL1A2 (chromosome 7, α2 chains), both building type I procollagen.</p></div></div>
<p>Differences in presentation between patients can come from allelic or locus heterogeneity. <b>Within one family</b> (everyone has the same variant), differences come from <b>modifying genes or the environment</b>.</p>
`},
{t:"Penetrance, expressivity, anticipation and imprinting", lo:[3], y:"H", h:`
<p class="why">These explain why a dominant condition can skip a generation, look different in relatives, or get worse down the family.</p>
<table class="tbl"><tr><th>Term</th><th>Meaning</th><th>Slide example</th></tr>
<tr><td><b>Penetrance</b></td><td><span class="k">Fraction of people carrying a variant who show the phenotype</span>. Complete or incomplete (some carriers are unaffected, so it can seem to skip a generation)</td><td>Retinoblastoma</td></tr>
<tr><td><b>Expressivity</b></td><td>Variable expressivity: people with the same variant are affected to <b>different degrees</b></td><td>Neurofibromatosis type 1: a few café-au-lait macules in one person, many neurofibromas in another</td></tr>
<tr><td><b>Anticipation</b></td><td>Symptoms appear at an <span class="k">earlier age with each generation</span></td><td><span class="k">Triplet repeat disorders</span>: fragile X syndrome, Huntington disease</td></tr>
<tr><td><b>Imprinting</b></td><td>An epigenetic effect: a gene's expression depends on <span class="k">which parent</span> it came from</td><td>Listed under non-mendelian inheritance</td></tr></table>
<div class="mn">Penetrance is yes/no (affected at all?); expressivity is how much (how severe?).</div>
<p class="small">The slides list imprinting but do not define it or give an example; the definition above is a one-line clarification.</p>
`}
],
rr:["Inheritance: single gene (AD, AR, X-linked), chromosomal, multifactorial, non-mendelian (mitochondrial, triplet repeat, digenic, UPD, imprinting).","Chromosome abnormality in half of miscarriages; congenital anomaly in 3% of births; genetic cause in 10% of paediatric admissions.","46 chromosomes, ~20,000 genes, unlimited proteins.","Suspect genetic disease: delay + dysmorphism + malformations, family history, recurrent miscarriage (translocation), consanguinity (AR).","Founder effects: AJ Tay-Sachs/BRCA1; Mediterranean β-thal; SE Asian α-thal; African sickle cell; Caucasian CF.","Allelic heterogeneity: same gene, different phenotypes (FGFR3: achondroplasia vs thanatophoric dysplasia).","Locus heterogeneity: different genes, same phenotype (RP >70 genes; OI from COL1A1 or COL1A2).","Penetrance = fraction of carriers affected (retinoblastoma); expressivity = degree (NF1).","Anticipation = earlier onset each generation, triplet repeats (fragile X, Huntington)."],
cards:[["Three laboratory fields of medical genetics?","Cytogenetics, molecular genetics, metabolic genetics."],["What fraction of miscarriages have a chromosome abnormality?","About half."],["How common is a congenital anomaly at birth?","About 3%."],["Four broad categories of inheritance?","Single gene (mendelian), chromosomal, multifactorial, non-mendelian."],["Examples of non-mendelian inheritance?","Mitochondrial, triplet repeat, digenic, uniparental disomy, epigenetic (imprinting)."],["Genotype vs phenotype?","Genotype = genetic makeup; phenotype = physical manifestation of a trait or disease."],["How many chromosomes and genes?","46 chromosomes, about 20,000 genes."],["Gene-environment example on the slides?","Smokers with alpha-1 antitrypsin deficiency get emphysema more often and younger."],["Recurrent miscarriages suggest?","A parental chromosomal translocation."],["Consanguinity suggests?","An autosomal recessive condition."],["Founder disorders in Ashkenazi Jews?","Tay-Sachs disease and BRCA1."],["Thalassemia type by ancestry?","Mediterranean: β-thalassemia; Southeast Asian: α-thalassemia."],["Define allelic heterogeneity.","Different variants in the same gene, which can cause different phenotypes."],["FGFR3 example of allelic heterogeneity?","G380R causes achondroplasia; K650E causes lethal thanatophoric dysplasia."],["Define locus heterogeneity.","Variants in different genes causing the same phenotype."],["Two examples of locus heterogeneity?","Retinitis pigmentosa (over 70 genes); osteogenesis imperfecta (COL1A1 on 17 or COL1A2 on 7)."],["Why do affected members of one family differ when they share a variant?","Modifying genes or environment."],["Define penetrance.","The fraction of people carrying a variant who show the phenotype."],["Slide example of incomplete penetrance?","Retinoblastoma."],["Define variable expressivity, with the slide example.","Same variant, different severity between people; NF1."],["Define anticipation.","Onset at an earlier age (often more severe) with each generation."],["Which disorders show anticipation?","Triplet repeat disorders: fragile X syndrome, Huntington disease."],["What is imprinting?","Epigenetic effect where gene expression depends on the parent of origin."]]}
,
{id:"w3-pedigree", title:"Family History and Drawing a Pedigree", who:"", y:3, mins:7,
big:"A three-generation pedigree drawn with standard symbols turns a family history into a picture of inheritance: affected people in every generation with male-to-male transmission means autosomal dominant, one affected sibship (often with consanguinity) means autosomal recessive, and affected males linked through unaffected females means X-linked.",
los:["Outline the components of a medical pedigree and recognize patterns of inheritance associated with genetic disease","Define standard pedigree symbols","Apply standard symbols to draw a 3-generation pedigree","Interpret the possible mode(s) of inheritance of a given trait in the family"],
secs:[
{t:"What to ask: the family history", lo:[1], y:"H", h:`
<p class="why">The checklist is short and every item is a red flag for a genetic cause; the cancer criteria come up again in cancer genetics.</p>
<table class="tbl"><tr><th>Include</th><th>Red flag version</th></tr>
<tr><td><span class="k">3 generations</span>, ethnic background on both sides</td><td>Ancestry with known founder disorders</td></tr>
<tr><td>Consanguinity, neonatal deaths</td><td>Consanguinity and neonatal deaths</td></tr>
<tr><td>Presenting illness, developmental delay, autism</td><td>Developmental delay, autism</td></tr>
<tr><td>Birth defects, congenital anomalies</td><td>Same</td></tr>
<tr><td>Miscarriages, infertility</td><td><span class="k">3 or more miscarriages</span> / recurrent pregnancy loss, infertility</td></tr>
<tr><td>Cancer type and age of onset</td><td>Several relatives, <span class="k">early onset (&lt;50 years)</span>, multiple primaries in one person, cancer in the less commonly affected sex (e.g. <span class="k">male breast cancer</span>)</td></tr>
<tr><td>Early heart disease</td><td>Early heart disease, <span class="k">sudden deaths</span></td></tr></table>
`},
{t:"Pedigree symbols", lo:[2], y:"H", h:`
<p class="why">You must be able to read and draw these without a key; consultand vs proband is the classic trap.</p>
<table class="tbl"><tr><th>Symbol</th><th>Meaning and rules</th></tr>
<tr><td>Square / circle / diamond</td><td>Male / female / gender not specified. Age goes <b>below</b> the symbol, never inside.</td></tr>
<tr><td>Filled symbol</td><td>Affected (define the fill in a key). Partition the symbol if ≥2 conditions.</td></tr>
<tr><td>Number inside (e.g. 5) or "n"</td><td>Several siblings, number known or unknown. <b>Affected individuals are not grouped.</b></td></tr>
<tr><td>Diagonal slash</td><td>Deceased (note cause and age, e.g. d. 35). <b>Do not use a cross (†)</b>, which can be confused with a positive test.</td></tr>
<tr><td>Arrow</td><td><span class="k">Consultand</span>: the person seeking counselling or testing (may be unaffected).</td></tr>
<tr><td>Arrow + "P" on a filled symbol</td><td><span class="k">Proband</span>: the <b>affected</b> family member who first came to medical attention.</td></tr>
<tr><td>Symbol with slash + "SB"</td><td>Stillbirth (with gestational age and karyotype if known)</td></tr>
<tr><td>"P" inside a symbol</td><td>Current pregnancy (gestational age, karyotype below)</td></tr>
<tr><td>Small triangle</td><td>Spontaneous abortion (filled if affected); triangle with a slash = termination; "ECT" = ectopic</td></tr></table>
`},
{t:"Lines, relationships and twins", lo:[2,3], y:"M", h:`
<p class="why">The lines carry as much information as the symbols: a double line or a broken line changes the genetic story.</p>
<ul><li><b>Relationship line</b> (horizontal) joins partners; male partner on the <b>left</b> if possible. A <b>break (//)</b> means the relationship has ended.</li>
<li><span class="k">Double relationship line = consanguinity</span>; if the degree isn't obvious, write it above the line (e.g. third cousins).</li>
<li><b>Line of descent</b> drops to the <b>sibship line</b>, from which each <b>individual's line</b> hangs. Siblings go left to right in <b>birth order</b> (oldest first).</li>
<li><b>Twins</b> branch from one point: a horizontal bar between their lines = <b>monozygotic</b>; no bar = dizygotic; "?" = unknown.</li></ul>
`},
{t:"Drawing a 3-generation pedigree", lo:[3], y:"M", h:`
<p class="why">You will be asked to draw one from a history; the order of steps keeps it tidy and complete.</p>
<ol class="steps"><li>Start with the <b>proband or consultand</b> in the middle of the page; mark with an arrow.</li>
<li>Add siblings in birth order, then parents with the relationship line.</li>
<li>Add each parent's siblings and parents (grandparents) to reach <b>three generations</b>; number generations with Roman numerals.</li>
<li>Record pregnancy losses, deaths (with age and cause), consanguinity and ethnic background on each side.</li>
<li>Shade affected people and add a <b>key</b>; title it with the family name, who drew it and the date.</li></ol>
<div class="case"><b>Kruger family example:</b> Dutch on both sides. The proband (diamond, sex unspecified) has Hurler syndrome; the parents are consanguineous (double line). The father has a 4-year-old son from an earlier, ended relationship (broken line); his sister has had three miscarriages and a son. A recessive condition plus consanguinity fits.</div>
`},
{t:"Recognizing patterns of inheritance", lo:[1,4], y:"H", h:`
<p class="why">Pedigree interpretation is the testable skill of this module: three patterns, a few rules each.</p>
<table class="tbl"><tr><th>Pattern</th><th>Clues in the pedigree</th></tr>
<tr><td><b>Autosomal dominant</b></td><td>Affected people in <span class="k">every generation</span> (vertical); males and females about equal; <span class="k">all forms of transmission, including male to male</span>. A single affected person with unaffected parents can be a new dominant variant.</td></tr>
<tr><td><b>Autosomal recessive</b></td><td>Males and females about equal; affected people usually in <span class="k">one sibship in one generation</span> (horizontal); <span class="k">consanguinity</span> increases the number affected. Parents are unaffected carriers.</td></tr>
<tr><td><b>X-linked</b></td><td><span class="k">Males almost exclusively</span>; passed from carrier females to sons; <span class="k">no male-to-male transmission</span>; carrier females may be mildly or fully affected because of <b>skewed X-inactivation</b>.</td></tr></table>
<div class="mn">Male-to-male transmission rules out X-linked inheritance.</div>
`}
],
rr:["Take 3 generations: consanguinity, delays/autism, birth defects, ≥3 miscarriages, infertility, cancers and ages, early heart disease, neonatal and sudden deaths, ancestry.","Cancer red flags: several relatives, onset <50, multiple primaries, unusual sex (male breast cancer).","Square male, circle female, diamond unspecified; filled = affected; slash = deceased (never a cross).","Consultand = person seeking counselling (arrow); proband = affected person who came to attention (arrow + P).","Triangle = spontaneous abortion; slashed triangle = termination; SB = stillbirth; P = pregnancy.","Double line = consanguinity; broken line = relationship ended; siblings oldest to youngest left to right; bar = monozygotic twins.","AD: every generation, both sexes, male-to-male transmission.","AR: one sibship, both sexes, consanguinity.","X-linked: males, through carrier females, never male to male; skewed X-inactivation affects some females."],
cards:[["How many generations should a family history cover?","Three."],["Pregnancy-loss red flag?","Three or more miscarriages (recurrent pregnancy loss)."],["Four cancer red flags in a family history?","Several affected members, early onset (<50), multiple primaries in one person, cancer in the less commonly affected sex (male breast cancer)."],["Symbol for gender not specified?","Diamond."],["How is death shown, and what must you avoid?","A diagonal slash through the symbol; avoid a cross (†), which can be confused with a positive test."],["Consultand vs proband?","Consultand: person seeking counselling or testing (arrow). Proband: affected person who first came to medical attention (arrow with P)."],["How is a spontaneous abortion drawn? A termination?","Small triangle; triangle with a slash."],["What does a double relationship line mean?","Consanguinity."],["What does a break in the relationship line mean?","The relationship no longer exists."],["Order of siblings in a pedigree?","Birth order, oldest on the left."],["How are monozygotic twins shown?","Two lines from one point joined by a horizontal bar."],["Can affected siblings be grouped in one numbered symbol?","No; only unaffected individuals are grouped."],["Where does age go?","Below the symbol, not inside it."],["Three features of autosomal dominant inheritance?","Every generation affected, males and females equally, all forms of transmission including male to male."],["Three features of autosomal recessive inheritance?","Both sexes equally, affected in one sibship in one generation, more affected with consanguinity."],["Features of X-linked inheritance?","Almost only males, passed from carrier females to sons, no male-to-male transmission."],["Why can a female carrier of an X-linked condition be affected?","Skewed X-inactivation."],["Which single pedigree finding rules out X-linked inheritance?","Male-to-male transmission."],["The Kruger proband has Hurler syndrome and consanguineous parents. Likely mode?","Autosomal recessive."]]}
]},
{name:"3 · Screening and testing", lectures:[
{id:"w3-screening", title:"Genetic Screening (Newborn, Carrier and Prenatal)", who:"Dr. Maha Saleh", y:3, mins:14,
big:"Screening finds people at risk, not people with disease: Ontario screens every newborn for treatable conditions, offers carrier screening by ancestry, and offers every pregnancy non-invasive screening (eFTS, anatomy scan, NIPT for higher risk), with CVS or amniocentesis giving the definitive diagnosis.",
los:["Describe the components of the Ontario Newborn Screening Program","State the principles of population-based screening programs","Cite the components of a comprehensive family history that are relevant in the context of prenatal care","Identify risk factors present in a pregnancy that could impact on mother or child health and well-being","State the routine prenatal screening options for a low risk pregnancy"],
secs:[
{t:"Clinical diagnosis: history, exam and biochemistry", lo:[1], y:"H", h:`
<p class="why">Screening and testing come after the bedside: a good history alone can make a metabolic diagnosis, and some conditions are diagnosed by criteria with no DNA test.</p>
<p>Three ways to diagnose genetic disease: <b>clinical diagnosis</b>, <b>screening tests</b>, <b>diagnostic testing</b>.</p>
<div class="case"><b>Take a good history.</b> A young hockey player had headaches for weeks, then confusion, nausea and vomiting, and died during training season. Ammonia was markedly high: a <span class="k">urea cycle disorder</span>, unmasked by the <b>protein supplements</b> he was taking.</div>
<table class="tbl"><tr><th>Clue to a metabolic disorder</th><th>Think of</th></tr>
<tr><td>Unusual odour of breath, urine or body</td><td>PKU, maple syrup urine disease</td></tr>
<tr><td>Nausea and vomiting; avoids meat and dairy</td><td>Urea cycle defects</td></tr>
<tr><td>Hypotonia, weakness, lethargy</td><td>Mitochondrial disorder</td></tr>
<tr><td>Severe response to illness or fasting</td><td>Fatty acid oxidation disorders</td></tr></table>
<p><b>Diagnostic criteria:</b> <span class="k">NF1 is diagnosed when 2 or more criteria are met</span>: ≥6 café-au-lait macules, ≥2 neurofibromas, axillary freckling, ≥2 Lisch nodules, optic glioma, pseudoarthrosis (bony lesion), first-degree relative with NF1. No DNA test is needed, and the diagnosis guides management.</p>
<p><b>Biochemical testing</b> measures the pathway: in PKU, substrate (phenylalanine) rises, product (tyrosine) falls, and alternative products appear.</p>
`},
{t:"Screening principles: Wilson and Jungner", lo:[2], y:"H", h:`
<p class="why">The criteria explain why a condition is or isn't on a screening panel; the limitations explain why every positive screen needs a diagnostic test.</p>
<table class="tbl"><tr><th>Wilson–Jungner</th><th>Requirement</th></tr>
<tr><td>The disease</td><td><span class="k">Serious</span>, natural history understood, has an <span class="k">asymptomatic stage</span></td></tr>
<tr><td>The test</td><td>Acceptable, economical, reliable</td></tr>
<tr><td>The management</td><td><span class="k">Treatable</span>, and treatment available</td></tr></table>
<p><b>Limitations of screening tests:</b></p>
<ul><li>Generally <span class="k">not diagnostic</span>.</li>
<li><b>False positives</b>: anxiety and unnecessary investigations. <b>False negatives</b>: loss of trust in the medical system, blame.</li>
<li>Availability differs across the country; people need education about why they're screened and what results mean.</li></ul>
<p>Genetic screening comes in three forms: <b>newborn</b>, <b>specific population (carrier)</b> and <b>prenatal</b>.</p>
`},
{t:"PKU and Ontario Newborn Screening", lo:[1], y:"H", h:`
<p class="why">PKU is the model disease for newborn screening and the classic blocked-pathway question.</p>
<p><b>Phenylketonuria (PKU):</b> <span class="k">phenylalanine hydroxylase (PAH)</span> is blocked, so <span class="k">phenylalanine builds up</span> and <b>tyrosine</b> (precursor of melanin and dopa) falls. PAH needs the cofactor <b>BH4</b>, which is made from GTP and recycled by DHPR. Untreated: intellectual disability; treated early (diet): normal development. <span class="k">PKU started newborn screening</span> (Guthrie's bacterial test, 1965).</p>
<table class="tbl"><tr><th>Year</th><th>Ontario newborn screening added</th></tr>
<tr><td>1965</td><td>Guthrie test for PKU</td></tr><tr><td>1978</td><td>Congenital hypothyroidism</td></tr><tr><td>2002</td><td>Hearing screen</td></tr><tr><td>2006</td><td>18 metabolic conditions (fatty acid oxidation, amino acid, organic acid disorders) and hemoglobinopathies</td></tr></table>
<p><b>Newborn Screening Ontario</b> tests babies shortly after birth (heel-prick blood spot) for <b>treatable</b> diseases that usually show <b>no symptoms in the newborn period</b>. It identifies babies <span class="k">at risk; it is not diagnostic</span>. Screens for <span class="k">28+ metabolic disorders, mostly autosomal recessive</span>.</p>
<table class="tbl"><tr><th>Seven groups screened</th></tr>
<tr><td>1. Metabolic diseases · 2. Endocrine diseases · 3. Sickle cell disease · 4. Cystic fibrosis · 5. Severe combined immune deficiency (SCID) · 6. <span class="k">Critical congenital heart disease</span> · 7. <span class="k">Congenital hearing loss</span></td></tr></table>
<p>Panels vary by province and country and change over time.</p>
`},
{t:"Carrier screening by ancestry", lo:[2,3], y:"H", h:`
<p class="why">Ancestry decides which carrier tests to offer a couple; the pairings below are the testable ones.</p>
<table class="tbl"><tr><th>Who</th><th>Offer carrier screening for</th><th>How</th></tr>
<tr><td>European couples; personal or family history or features of CF</td><td><span class="k">Cystic fibrosis</span></td><td>Recurrent mutation analysis</td></tr>
<tr><td>Ancestry with high carrier rates; <span class="k">MCV &lt;80 fL</span>; abnormal hemoglobin on electrophoresis</td><td><span class="k">Thalassemia and hemoglobinopathies</span></td><td><b>CBC and hemoglobin electrophoresis</b></td></tr>
<tr><td>Ashkenazi Jewish couples</td><td><span class="k">Tay-Sachs</span> (1/30), <span class="k">Canavan</span> (1/37), <span class="k">familial dysautonomia</span> (1/32); SickKids panel adds Bloom, Fanconi C, mucolipidosis IV, Niemann-Pick A/B</td><td>Targeted variant panel (~95–99% detection)</td></tr>
<tr><td><span class="k">French-Canadian</span> families from Bas-St-Laurent, Gaspésie, New Brunswick</td><td><span class="k">Tay-Sachs</span> (carrier rate 1/14)</td><td></td></tr>
<tr><td>Anabaptist (Amish, Old Order Mennonite) couples</td><td>Community-specific panels at LHSC (e.g. CF, galactosemia, MSUD, MCAD deficiency)</td><td>Targeted DNA variants</td></tr></table>
<p class="small">Carrier frequencies differ between slides: the AJ slide gives Canavan 1/37 and familial dysautonomia 1/32, while the SickKids table on the next slide gives about 1/57 and 1/30 (Tay-Sachs 1/30 vs 1/29).</p>
`},
{t:"Preconception care and pregnancy risk factors", lo:[3,4], y:"H", h:`
<p class="why">Prenatal genetics starts before conception; the family history and risk factors decide who needs referral for genetic counselling.</p>
<div class="cmp"><div><h5>Primary prevention</h5><ul><li>Review personal and family history; refer early if a genetic condition is present (time to complete testing)</li><li><span class="k">Folic acid 0.8–1 mg/day</span>, from <b>3 months before</b> pregnancy through the first trimester, to reduce neural tube defects</li><li>Avoid smoking (low birth weight), alcohol (FAS), teratogenic drugs, saunas and heat</li></ul></div><div><h5>Secondary prevention</h5><ul><li>Discuss prenatal screening and diagnosis options</li></ul></div></div>
<table class="tbl"><tr><th>Risk factors to ask about</th></tr>
<tr><td>Maternal age; teratogens: alcohol, medications, <span class="k">diabetes</span>; cardiac disease, epilepsy</td></tr>
<tr><td>Reproductive history: <span class="k">recurrent miscarriages (balanced translocation carrier)</span>, stillbirth</td></tr>
<tr><td>Ethnic background: Ashkenazi (Tay-Sachs), Mediterranean/Asian (thalassemia), African (sickle cell)</td></tr>
<tr><td>Parental <span class="k">consanguinity</span> (autosomal recessive risk)</td></tr>
<tr><td>Family history of chromosomal or single-gene disorders, developmental delay, congenital anomalies</td></tr></table>
<table class="tbl"><tr><th>Maternal age</th><th>Trisomy 21 risk</th><th>Any chromosome abnormality</th></tr>
<tr><td>20</td><td>1:1650</td><td>1:525</td></tr><tr><td>30</td><td>1:900</td><td>1:385</td></tr><tr><td><b>35</b></td><td><span class="k">1:350</span></td><td>1:210</td></tr><tr><td>38</td><td>1:175</td><td>1:100</td></tr><tr><td><b>40</b></td><td><span class="k">1:100</span></td><td>1:65</td></tr></table>
`},
{t:"Prenatal screening options", lo:[5], y:"H", h:`
<p class="why">Know the order of tests, the gestational window of each, and what a positive result leads to.</p>
<p><b>Why offer it:</b> reassurance (<span class="k">&gt;97% of pregnancies have a normal outcome</span>) and options if there's a problem (anticipatory guidance, delivery planning, further diagnosis, fetal surgery, termination before 24 weeks). <b>Downsides:</b> anxiety, uncertain results, limits of screening, less enjoyment of pregnancy.</p>
<table class="tbl"><tr><th>Test</th><th>When</th><th>T21 detection</th><th>False positive</th><th>Also screens for</th></tr>
<tr><td>Nuchal translucency (NT) ultrasound alone</td><td>11–13+6 wk</td><td>69–75%</td><td>5–8.1%</td><td>T13, T18, Turner</td></tr>
<tr><td><span class="k">Enhanced first trimester screen (eFTS)</span>: NT + PAPP-A, hCG, PlGF, AFP</td><td>11–13+6 wk</td><td><span class="k">85–90%</span></td><td>3–6%</td><td>T18 (<b>not T13</b>)</td></tr>
<tr><td>Fetal anatomy scan</td><td>18–20 wk</td><td></td><td></td><td>Neural tube, abdominal wall, major heart defects, skeletal dysplasia</td></tr>
<tr><td><span class="k">NIPT</span> (cell-free fetal DNA)</td><td><span class="k">&gt;9 wk</span></td><td><span class="k">&gt;99%</span></td><td>1%</td><td>T13, T18, X, Y</td></tr></table>
<ul><li><b>NT &gt;3.5 mm</b>: higher risk of aneuploidy (T21, T13, T18, 45,X), congenital heart defect, skeletal dysplasia, <b>Noonan syndrome</b>.</li>
<li>eFTS cut-off: <span class="k">risk greater than 1 in 350 = screen positive</span>; then NIPT or invasive testing depending on gestation and wishes.</li>
<li>NIPT measures cell-free DNA in maternal blood, <b>mostly from the placenta</b>; no miscarriage risk. <b>Publicly funded</b> for: previous trisomy, maternal age ≥40, NT &gt;3.5 mm, positive eFTS, twin pregnancy. Low-risk women can pay privately.</li></ul>
<p class="flow"><b>Ontario:</b> offer every woman prenatal screening → if high risk, offer NIPT → if positive, offer diagnostic testing. NIPT is <b>not</b> a first-line screen for low-risk women (much more expensive).</p>
<p><b>Turner syndrome</b> (45,X or mosaics, isochromosome Xq) may show up as a raised NT: short stature, webbed neck, streak ovaries, infertility, visual-perceptual difficulties.</p>
`},
{t:"Invasive diagnosis: CVS and amniocentesis", lo:[5], y:"H", h:`
<p class="why">Screening gives a risk; only fetal tissue gives a diagnosis. The two procedures differ in timing, loss risk and mosaicism.</p>
<p>Invasive testing is for <b>definitive diagnosis</b>: aneuploidy and other imbalances (karyotype or microarray) or DNA for single-gene testing.</p>
<table class="tbl"><tr><th></th><th>Chorionic villus sampling</th><th>Amniocentesis</th></tr>
<tr><td>Gestation</td><td><span class="k">11–13 weeks</span></td><td><span class="k">15–20 weeks</span> or later</td></tr>
<tr><td>Sample</td><td>Chorionic villi (placenta), usually through the cervix under ultrasound</td><td>Amniotic fluid by needle through the abdomen</td></tr>
<tr><td>Miscarriage risk</td><td><span class="k">1/400 (0.25%)</span></td><td><span class="k">1/800 (0.125%)</span></td></tr>
<tr><td>Confined placental mosaicism</td><td><b>Yes</b> (placenta may differ from fetus)</td><td>No</td></tr>
<tr><td>Results</td><td>QF-PCR 2 days; final 2–3 weeks</td><td>QF-PCR 2 days; final 3–4 weeks</td></tr></table>
<p class="box">Every pregnancy should be offered screening with a full discussion of risks and benefits. Every couple has a <span class="k">2–3% chance of a baby with a congenital anomaly</span>, whatever the screening shows.</p>
`}
],
rr:["Wilson–Jungner: serious disease with known natural history and asymptomatic stage; acceptable, cheap, reliable test; available treatment.","Screening finds people at risk; it is not diagnostic (false positives cause anxiety, false negatives erode trust).","PKU: PAH blocked (cofactor BH4), phenylalanine up, tyrosine down; started newborn screening (Guthrie 1965).","Ontario NBS: 28+ metabolic (mostly AR), endocrine, sickle cell, CF, SCID, critical congenital heart disease, hearing loss.","Carrier screening: European → CF; MCV <80 or high-risk ancestry → CBC + Hb electrophoresis; AJ → Tay-Sachs, Canavan, FD; French-Canadian → Tay-Sachs (1/14).","Folic acid 0.8–1 mg/day from 3 months before conception through the first trimester.","Maternal age 35: T21 1:350; 40: 1:100.","eFTS (11–13+6 wk): NT + PAPP-A, hCG, PlGF, AFP; 85–90% T21 detection; positive if risk >1:350; screens T18, not T13.","NIPT >9 wk: >99% detection, 1% false positive; funded for high risk (prior trisomy, age ≥40, NT >3.5, positive eFTS, twins); not first line in Ontario.","CVS 11–13 wk, loss 1/400, placental mosaicism; amnio 15–20 wk, loss 1/800; baseline anomaly risk 2–3%."],
cards:[["Three ways to diagnose a genetic disease?","Clinical diagnosis, screening tests, diagnostic testing."],["A teenager on protein supplements develops vomiting, confusion and high ammonia. Diagnosis?","Urea cycle disorder."],["Unusual body or urine odour suggests?","PKU or maple syrup urine disease."],["Severe decompensation with fasting or illness suggests?","A fatty acid oxidation disorder."],["How is NF1 diagnosed?","Clinically, with 2 or more diagnostic criteria; no DNA test needed."],["Wilson–Jungner criteria for the disease?","Serious, natural history understood, has an asymptomatic stage."],["Wilson–Jungner criteria for the test and treatment?","Test acceptable, economical, reliable; disease treatable with treatment available."],["Harms of false-positive and false-negative screens?","False positive: anxiety, unnecessary tests. False negative: lost trust, blame."],["Which enzyme is blocked in PKU and what accumulates?","Phenylalanine hydroxylase; phenylalanine accumulates and tyrosine falls."],["Cofactor for phenylalanine hydroxylase?","BH4 (tetrahydrobiopterin)."],["Which disease started newborn screening?","PKU (Guthrie test, 1965)."],["Seven groups on Ontario newborn screening?","Metabolic, endocrine, sickle cell disease, CF, SCID, critical congenital heart disease, congenital hearing loss."],["Most newborn-screened metabolic disorders are inherited how?","Autosomal recessive."],["Is a positive newborn screen a diagnosis?","No: it means the baby is at risk and needs diagnostic testing."],["Who should be offered CF carrier screening?","European couples, and anyone with a personal or family history or features of CF."],["Indications and tests for hemoglobinopathy carrier screening?","High-risk ancestry, MCV <80 fL or abnormal Hb type; CBC and hemoglobin electrophoresis."],["Three diseases screened in Ashkenazi Jewish couples?","Tay-Sachs, Canavan disease, familial dysautonomia."],["Which disease is screened in French-Canadians from eastern Quebec and New Brunswick?","Tay-Sachs (carrier rate 1/14)."],["Folic acid dose and timing before pregnancy?","0.8–1 mg/day from 3 months before conception through the first trimester."],["What does recurrent miscarriage suggest in a couple?","A balanced translocation carrier."],["T21 risk at maternal age 35 and 40?","1:350 at 35; 1:100 at 40."],["What fraction of pregnancies have a normal outcome?","More than 97%."],["Components of eFTS and its timing?","NT ultrasound plus PAPP-A, hCG, PlGF, AFP; 11 to 13+6 weeks."],["eFTS detection rate for T21 and what it misses?","85–90%; screens T18 but not T13."],["What eFTS result is screen positive?","Risk greater than 1 in 350."],["NT above what value is abnormal, and what does it suggest?","NT >3.5 mm: aneuploidy, heart defect, skeletal dysplasia, Noonan syndrome."],["What does NIPT measure, and from when?","Cell-free fetal DNA (mostly placental) in maternal blood, after 9 weeks."],["NIPT detection and false-positive rate for T21?","Over 99%; about 1% false positive."],["Five indications for funded NIPT in Ontario?","Previous trisomy, maternal age ≥40, NT >3.5 mm, positive eFTS, twin pregnancy."],["Is NIPT first-line screening for low-risk women in Ontario?","No; eFTS is offered first, NIPT if high risk."],["What does the fetal anatomy scan detect, and when?","Neural tube, abdominal wall, major heart defects, skeletal dysplasia; 18–20 weeks."],["CVS: timing and miscarriage risk?","11–13 weeks; 1/400 (0.25%)."],["Amniocentesis: timing and miscarriage risk?","15–20 weeks or later; 1/800 (0.125%)."],["Which invasive test can show confined placental mosaicism?","CVS."],["Baseline risk of a congenital anomaly in any pregnancy?","2–3%."]]}
,
{id:"w3-testing", title:"Approach to Genetic Testing", who:"Dr. Maha Saleh", y:3, mins:16,
big:"Pick the test by the size of change you're looking for: karyotype sees whole chromosomes and big rearrangements (>5 Mb), FISH checks one region you already suspect, microarray finds hidden deletions and duplications (first test in developmental delay), QF-PCR gives a fast aneuploidy answer, and sequencing finds single-base changes in one gene, a panel or the exome.",
los:["Compare and contrast numerical and structural chromosomal anomalies","Understand the difference between Robertsonian and reciprocal translocation","Describe common cytogenetic diagnostic studies and how they are applied and interpreted; distinguish between karyotype, FISH and chromosomal microarray and the uses of each","Describe common molecular studies and discuss how they are applied to genetic disorders and how to interpret the results"],
secs:[
{t:"Chromosomes and how anomalies arise", lo:[1], y:"H", h:`
<p class="why">Whether an error is numerical or structural, and in meiosis or mitosis, decides both the karyotype and the recurrence risk.</p>
<ul><li>Library analogy: nucleus (library) → chromosome (bookshelf/book) = <b>cytogenetic</b> tests; DNA and gene (page and letters) = <b>molecular</b> tests.</li>
<li>Each chromosome has a short <b>p arm</b>, a <b>centromere</b>, a long <b>q arm</b> and telomeres at the ends. A normal set (46) is <b>euploid</b>.</li>
<li><span class="k">Acrocentric chromosomes: 13, 14, 15, 21, 22</span>. Their p arms hold only repetitive ribosomal DNA, with no unique genes, so <b>losing a p arm has no clinical effect</b>.</li></ul>
<table class="tbl"><tr><th>Type</th><th>Mechanism</th><th>Result</th></tr>
<tr><td><b>Numerical</b></td><td>Error of <b>meiosis</b> (I or II): nondisjunction</td><td><span class="k">Aneuploidy</span> (trisomy or monosomy) or triploidy</td></tr>
<tr><td></td><td>Error of <b>mitosis</b> after fertilization</td><td><span class="k">Somatic mosaicism</span></td></tr>
<tr><td><b>Structural</b></td><td>Error of <b>recombination</b></td><td>Deletions, duplications, translocations</td></tr></table>
<p><b>Nondisjunction:</b> homologous chromosomes (meiosis I) or sister chromatids (meiosis II) fail to separate, so a gamete carries two copies; fertilized by a normal gamete it gives a trisomy. <span class="k">Meiosis I nondisjunction is the most common cause of trisomy 21</span>.</p>
`},
{t:"Three causes of trisomy 21", lo:[1,2], y:"H", h:`
<p class="why">The three types look the same clinically, but the recurrence risk is completely different, which is why a karyotype always follows a rapid test.</p>
<table class="tbl"><tr><th>Type</th><th>%</th><th>Karyotype</th><th>Recurrence and notes</th></tr>
<tr><td><b>Nondisjunction</b></td><td><span class="k">93%</span></td><td>47,XY,+21 (three free 21s)</td><td>No need to test parents. Recurrence <span class="k">at least 1% for any aneuploidy</span>, higher after maternal age 40</td></tr>
<tr><td><b>Robertsonian translocation</b></td><td><span class="k">5%</span></td><td>46,XY,der(14;21)(q10;q10),+21: extra 21 attached to a 14</td><td>Same features. <span class="k">Check parents</span>: if one is a carrier, recurrence is <span class="k">high</span></td></tr>
<tr><td><b>Mosaic</b></td><td><span class="k">2%</span></td><td>46,XY[20]/47,XY,+21[10]: 20 normal cells, 10 trisomic</td><td>Mitotic error after conception; <b>may be milder</b> and diagnosed later</td></tr></table>
<p>A <span class="k">Robertsonian translocation</span> joins two <b>acrocentric</b> chromosomes (13, 14, 15, 21, 22) at their centromeres; the p arms are lost harmlessly, so a carrier with 45 chromosomes is <b>balanced</b> and healthy. At meiosis a carrier can make six kinds of gamete: normal, balanced carrier, or unbalanced (trisomy or monosomy 14 or 21). Only the normal, balanced carrier and trisomy 21 outcomes are usually seen in live births.</p>
<p class="small">The objective asks you to contrast Robertsonian with <b>reciprocal</b> translocations, but the slides don't cover reciprocal ones. In brief: a reciprocal translocation swaps segments between any two chromosomes (not just acrocentrics), with no loss of material in the balanced carrier.</p>
`},
{t:"Chromosome disorders you should know", lo:[1], y:"H", h:`
<p class="why">Each has a short signature list; match the photo or vignette to the karyotype.</p>
<table class="tbl"><tr><th>Disorder</th><th>Karyotype</th><th>Key features</th></tr>
<tr><td><b>Trisomy 13 (Patau)</b></td><td>47,+13</td><td><span class="k">Midline defects</span> (holoprosencephaly, omphalocele, heart), cleft lip/palate, <b>polydactyly</b>, <b>cutis aplasia</b> (scalp defect), severe delay; 80–90% die in year 1</td></tr>
<tr><td><b>Trisomy 18 (Edwards)</b></td><td>47,+18</td><td>Frequent <b>cardiac defects</b>, <span class="k">overlapping (clenched) fingers</span>, <span class="k">rocker-bottom feet</span>, small jaw and mouth, low-set ears, small (&lt;5 lb), marked delay; 80–90% die in year 1</td></tr>
<tr><td><b>Turner</b></td><td><span class="k">45,X</span> (commonest); 45,X/46,XX; 46,X,i(Xq); 45,X/46,XY (watch for <b>gonadoblastoma</b>)</td><td>Puffy hands and feet at birth, <b>webbed neck</b>, <span class="k">coarctation of the aorta</span>, short stature, primary amenorrhea and infertility (<b>streak ovaries</b>), <b>normal intelligence</b></td></tr>
<tr><td><b>Klinefelter</b></td><td><span class="k">47,XXY</span></td><td>Tall, gynecomastia, <b>small testes</b>, infertility, may have learning disability, often normal appearance</td></tr>
<tr><td><b>22q11.2 deletion (DiGeorge)</b></td><td>Microdeletion (normal karyotype)</td><td><span class="k">Cleft palate, congenital heart defect, hypocalcemia, immunodeficiency</span></td></tr></table>
<p><b>How microdeletions and duplications arise:</b> unequal crossing over between <b>two</b> misaligned homologous chromosomes (at repeated sequences) gives one chromosome an <b>interstitial duplication</b> and the other a matching <b>interstitial deletion</b>.</p>
`},
{t:"Karyotype (G-banding)", lo:[3], y:"H", h:`
<p class="why">The oldest test and still the one that shows chromosome structure, which is why it confirms a rapid aneuploidy result.</p>
<p><b>Karyotype</b> = an image of a person's chromosomes arranged in pairs by standard classification. <b>G-banding</b> stains condensed chromosomes (trypsin + Giemsa) to give each a band pattern.</p>
<ol class="steps"><li>Blood in <b>sodium heparin</b>; culture with <b>PHA</b> to stimulate T lymphocytes (usually 72 h).</li>
<li><b>Colchicine</b> arrests cells in metaphase.</li>
<li>Hypotonic solution and fixative; drop on slides; stain with trypsin and Giemsa.</li>
<li>Microscope analysis; digital capture and karyotyping.</li></ol>
<p>Nomenclature: <span class="k">46,XY</span> = total number, comma, sex chromosomes. Groups by size: A (1–3), B (4–5), C (6–12, X), D (13–15), E (16–18), F (19–20), G (21–22, Y).</p>
<p><b>When to order chromosome studies:</b> congenital anomalies; stillbirth or neonatal death of unknown cause; disorders of sex development (e.g. 46,XY baby girl with testes); infertility or amenorrhea (Klinefelter, Turner). Resolution: only large changes (about <span class="k">&gt;5 Mb</span>).</p>
<p class="small">The ISCN group slide lists group D as 13–15, 21–22; standard grouping puts 21–22 (and Y) in group G.</p>
`},
{t:"FISH", lo:[3], y:"H", h:`
<p class="why">FISH is precise but blind: it answers only the question you ask it.</p>
<p><b>Fluorescence in situ hybridization</b>: DNA is heated to separate the strands, then a fluorescent <b>probe</b> binds (hybridizes) only where the sequence is complementary.</p>
<table class="tbl"><tr><th>Probe type</th><th>Shows</th></tr>
<tr><td>Locus-specific</td><td>A single region (two dots in a normal cell)</td></tr>
<tr><td>Centromeric (alphoid repeat)</td><td>Copy number of a whole chromosome; works in non-dividing (interphase) cells</td></tr>
<tr><td>Whole-chromosome paint</td><td>The whole chromosome lit up (rearrangements)</td></tr></table>
<div class="case"><b>22q11.2 example:</b> normal G-banded karyotype. FISH with a green control probe and a red probe for the HIRA gene region: one chromosome 22 shows both signals, the other <b>only green</b> = deletion. Written <b>46,XY.ish del(22)(q11.2q11.2)(HIRA-)</b>: DiGeorge syndrome.</div>
<p class="warn"><b>"You have to know what you are FISHing for":</b> FISH detects deletions or duplications <span class="k">only in the region probed</span>.</p>
`},
{t:"Chromosomal microarray", lo:[3], y:"H", h:`
<p class="why">Microarray is the first genetic test for a child with developmental delay, and reading its result line is a likely exam task.</p>
<ul><li>Patient DNA is amplified, labelled and hybridized to an array of probes (e.g. a <b>SNP array</b>); the signal at each probe shows normal copy number, a <b>deletion</b> or a <b>duplication</b> genome-wide.</li>
<li>Results are interpreted against databases (DGV, DECIPHER, OMIM, PubMed and others).</li>
<li><span class="k">Order for moderate to severe developmental delay and multiple congenital anomalies</span>. For a child with developmental delay the best test is <span class="k">microarray</span> (not MRI, a gene panel or a karyotype).</li></ul>
<p><b>Normal result:</b> <span class="k">arr(1-22)x2,(XY)x1</span> = two copies of chromosomes 1–22, one X and one Y.</p>
<div class="case"><b>Noah, 4 years:</b> GDD (functioning at 2 years), dysmorphic features, congenital heart defect, unremarkable family history. Result <b>17p11.2(16,590,716–20,441,358)x3</b>: band 17p11.2, bases 16.6 to 20.4 million, <b>three copies</b> = a <span class="k">3.8 Mb duplication</span>: <b>Potocki-Lupski syndrome</b>.</div>
<p><b>Reporting (ACMG, 5 classes):</b> pathogenic, likely pathogenic, <span class="k">variant of uncertain significance (VUS)</span>, likely benign, benign.</p>
<p><b>A VUS</b> (e.g. a 305 kb deletion at 6q22.1 containing one brain-expressed gene not yet linked to disease, in an adult with autism): ask (1) are there OMIM disease genes in the region? (2) deletion or duplication (duplications less likely significant unless large)? (3) <b>was it inherited</b>? (4) how distinctive is the phenotype (delay is not specific)? <span class="k">Parental samples</span> are needed.</p>
<p class="small">The slide defines a DNA microarray as measuring "expression levels of large numbers of genes"; that describes an expression array. The clinical chromosomal microarray (the SNP array in the slide's figure) measures DNA copy number.</p>
`},
{t:"QF-PCR for rapid aneuploidy", lo:[4], y:"H", h:`
<p class="why">When a quick answer matters (a prenatal sample, a sick newborn, ambiguous genitalia), QF-PCR answers in about 2 days, but it can't replace the karyotype.</p>
<ul><li><b>Quantitative fluorescence PCR</b> amplifies polymorphic markers on <span class="k">chromosomes 13, 18, 21 and the sex chromosomes</span> and compares peak sizes.</li>
<li>Normal (disomic): two peaks 1:1. Trisomic: <b>three peaks 1:1:1</b> or <b>two peaks 2:1</b>. One peak = uninformative.</li>
<li>Results in <span class="k">48 hours</span> (amniotic fluid to diagnosis within a working day).</li>
<li>Uses: amniotic fluid samples, suspected trisomy 13, 18 or 21, ambiguous genitalia (XX or XY?).</li></ul>
<p><b>Limitations:</b> no information on structure, so a follow-up <b>karyotype</b> is needed to confirm nondisjunction and rule out a <b>translocation</b> (for recurrence risk); <b>tissue culture</b> is needed to rule out mosaicism.</p>
<p class="flow"><b>Case:</b> suspected trisomy 21 → <b>QF-PCR</b> for a rapid answer → confirmed → <b>G-band karyotype</b> to find the type</p>
`},
{t:"Molecular tests: sequencing, panels and exome", lo:[4], y:"H", h:`
<p class="why">Single-gene disorders are invisible to chromosome tests; the resolution scale tells you which test can see which size of change.</p>
<table class="tbl"><tr><th>Test</th><th>Smallest change it sees</th></tr>
<tr><td>Karyotype</td><td>&gt;5 Mb</td></tr><tr><td>Microarray</td><td>Down to about 10 kb</td></tr><tr><td>Single-gene tests: PCR, Southern blot, MLPA, sequencing</td><td><span class="k">Down to 1 base pair</span></td></tr></table>
<table class="tbl"><tr><th>Variant type</th><th>Effect (example from AUG GCC TGC...)</th></tr>
<tr><td>Silent</td><td>Codon changes, same amino acid</td></tr>
<tr><td>Missense</td><td>One amino acid changed</td></tr>
<tr><td>Nonsense</td><td>Codon becomes a <b>stop</b>: protein truncated</td></tr>
<tr><td>Frameshift</td><td>Insertion or deletion of a base shifts the reading frame; every amino acid after it changes</td></tr></table>
<ul><li><b>DNA (Sanger) sequencing</b> reads one gene base by base. Variants are classified with the <b>ACMG five-tier</b> system (pathogenic to benign).</li>
<li><b>Gene panels</b>: many genes for one phenotype at once (labs include LHSC, SickKids, GeneDx).</li>
<li><b>Exome sequencing</b>: all exons (the protein-coding <span class="k">~1% of the genome</span>; whole genome sequencing covers the rest). "Where's Waldo": single gene easy to search, panel harder, exome a huge crowded picture.</li></ul>
<p><b>Limitations:</b> cost and turnaround time; a <span class="k">negative result doesn't rule out the condition</span> (tests are &lt;100% sensitive, another undiscovered gene may cause it, or the variant may lie in an untested part of the gene).</p>
`}
],
rr:["Acrocentric chromosomes: 13, 14, 15, 21, 22 (p arms only rDNA; losing them is harmless).","Numerical = meiotic nondisjunction (aneuploidy) or mitotic error (mosaicism); structural = recombination errors.","T21: nondisjunction 93% (meiosis I most common; recurrence ≥1%), Robertsonian 5% (test parents; high recurrence if carrier), mosaic 2% (milder).","Robertsonian = fusion of two acrocentrics, e.g. 46,XY,der(14;21)(q10;q10),+21.","T13: midline defects, cleft, polydactyly, cutis aplasia. T18: heart defects, overlapping fingers, rocker-bottom feet. Both 80–90% die in year 1.","Turner 45,X: webbed neck, coarctation, short, streak ovaries, normal IQ. Klinefelter 47,XXY: tall, gynecomastia, small testes.","22q11.2 deletion: cleft palate, heart defect, hypocalcemia, immunodeficiency; found by FISH or microarray, not karyotype.","Karyotype >5 Mb; FISH only the probed region; microarray first test for DD/MCA; sequencing down to 1 bp.","Microarray: arr(1-22)x2,(XY)x1 normal; x3 = duplication, x1 = deletion; VUS needs parental samples.","QF-PCR: 13, 18, 21, X, Y in 48 h; follow with karyotype (translocation) and culture (mosaicism).","ACMG: pathogenic, likely pathogenic, VUS, likely benign, benign; a negative gene test doesn't exclude disease."],
cards:[["Which chromosomes are acrocentric?","13, 14, 15, 21 and 22."],["Why does losing the p arm of an acrocentric chromosome cause no disease?","It holds only repetitive ribosomal DNA, no unique genes."],["Numerical vs structural chromosome anomalies: mechanism?","Numerical: nondisjunction in meiosis (aneuploidy) or mitosis (mosaicism). Structural: recombination errors."],["Most common cause of trisomy 21?","Meiosis I nondisjunction."],["Three causes of trisomy 21 and their frequencies?","Nondisjunction 93%, Robertsonian translocation 5%, mosaicism 2%."],["Recurrence risk after nondisjunction trisomy 21?","At least 1% for any aneuploidy (higher after maternal age 40); parents need not be tested."],["What is a Robertsonian translocation?","Fusion of two acrocentric chromosomes (13, 14, 15, 21, 22) at the centromere."],["Karyotype of translocation trisomy 21 on the slide?","46,XY,der(14;21)(q10;q10),+21."],["Why karyotype the parents in translocation Down syndrome?","If one is a balanced carrier, recurrence risk is high."],["Read 46,XY[20]/47,XY,+21[10].","Mosaic trisomy 21: 20 normal cells and 10 trisomic cells."],["Hallmark of trisomy 13?","Midline defects (holoprosencephaly, omphalocele, heart), plus cleft lip/palate, polydactyly, cutis aplasia."],["Hand and foot signs of trisomy 18?","Overlapping (clenched) fingers and rocker-bottom feet."],["Turner syndrome: commonest karyotype and four features?","45,X; webbed neck, coarctation of the aorta, short stature, streak ovaries with infertility (normal intelligence)."],["Which Turner karyotype needs monitoring for gonadoblastoma?","45,X/46,XY mosaicism."],["Klinefelter karyotype and features?","47,XXY; tall, gynecomastia, small testes, infertility, possible learning disability."],["Four features of 22q11.2 deletion?","Cleft palate, congenital heart defect, hypocalcemia, immunodeficiency."],["How do interstitial deletions and duplications arise?","Unequal crossing over between two misaligned homologous chromosomes."],["Steps of a karyotype?","Heparin blood, PHA culture ~72 h, colchicine (metaphase), hypotonic and fixative, trypsin-Giemsa stain, microscopy."],["Four indications for chromosome studies?","Congenital anomalies, unexplained stillbirth or neonatal death, disorders of sex development, infertility or amenorrhea."],["Resolution of a karyotype?","About >5 Mb."],["Main limitation of FISH?","It detects changes only in the region the probe targets."],["Read 46,XY.ish del(22)(q11.2q11.2)(HIRA-).","Normal karyotype, but FISH shows a 22q11.2 deletion (DiGeorge)."],["Best genetic test for a child with developmental delay?","Chromosomal microarray."],["Read arr(1-22)x2,(XY)x1.","Normal male microarray: two copies of 1–22, one X, one Y."],["Read 17p11.2(16,590,716–20,441,358)x3.","3.8 Mb duplication of 17p11.2 (Potocki-Lupski syndrome)."],["Five ACMG classes?","Pathogenic, likely pathogenic, variant of uncertain significance, likely benign, benign."],["Four questions for a microarray VUS?","OMIM disease genes in the region? Deletion or duplication? Inherited? How distinctive is the phenotype?"],["What does QF-PCR test, and how fast?","Copy number of chromosomes 13, 18, 21, X and Y; about 48 hours."],["Next step after QF-PCR confirms trisomy 21?","G-band karyotype (to rule out a translocation and give recurrence risk)."],["What is a nonsense variant?","A codon changes to a stop codon, truncating the protein."],["What is a frameshift?","An insertion or deletion not in multiples of three that changes every amino acid downstream."],["What is the exome?","All exons, the protein-coding ~1% of the genome."],["Why doesn't a negative gene test rule out a disease?","Imperfect detection, another undiscovered gene, or a variant in an untested part of the gene."]]}
]},
{name:"4 · Feeding and nutrition", lectures:[
{id:"w3-nutrition", title:"Introduction to Nutrition", who:"", y:2, mins:6,
big:"Macronutrients (carbohydrate, protein, fat) give energy at 4, 4 and 9 kcal/g; micronutrients (16 minerals, 13 vitamins) give none but run the chemistry; population needs are set as DRIs (EAR for half the population, RDA = EAR + 2 SD for 97.5%), and Canada's 2019 Food Guide gives principles rather than servings.",
los:["Understand general concepts in nutrition, including macronutrients and micronutrients","Know the basic metabolism and functions of macronutrients and micronutrients","Understand key nutrition recommendations in Canada's Food Guide","Consider the complexities of healthy food choices and current dietary trends"],
secs:[
{t:"Macronutrients and micronutrients", lo:[1,2], y:"H", h:`
<p class="why">Dietary risks are among the top three risk factors for death and disability in Canada; the energy values and vitamin classes are the testable core.</p>
<p><b>Nutrients</b> are substances the body needs for its basic functions, mostly obtained from the diet. Each has one or more of three functions: <b>provide energy</b>, <b>build body structure</b>, <b>regulate chemical processes</b>.</p>
<div class="cmp"><div><h5>Macronutrients (large amounts)</h5><ul><li>Carbon-based; broken down to make ATP. Energy measured in kilocalories (food-label "calories")</li><li><span class="k">Carbohydrate 4 kcal/g · protein 4 kcal/g · fat (lipid) 9 kcal/g</span></li><li><b>Alcohol 7 kcal/g</b>, but not a nutrient (no essential function; must be detoxified)</li><li>Water is sometimes counted as a macronutrient but has no carbon and no energy</li></ul></div>
<div><h5>Micronutrients (small amounts)</h5><ul><li><span class="k">No energy</span>; act as cofactors or parts of enzymes (coenzymes)</li><li><span class="k">16 essential minerals, 13 essential vitamins</span></li><li><b>Trace minerals</b> (mg or less): molybdenum, selenium, zinc, iron, iodine</li><li><b>Macrominerals</b> (hundreds of mg): calcium, magnesium, potassium, sodium, phosphorus</li></ul></div></div>
<table class="tbl"><tr><th>Vitamins</th><th>Members</th></tr>
<tr><td><b>Water-soluble</b> (9)</td><td><span class="k">Vitamin C and the B vitamins</span>: thiamine, riboflavin, niacin, pantothenic acid, pyridoxine, biotin, folate, cobalamin</td></tr>
<tr><td><b>Fat-soluble</b> (4)</td><td><span class="k">A, D, E, K</span></td></tr></table>
<table class="tbl"><tr><th>Deficiency</th><th>Disease</th></tr>
<tr><td>Niacin</td><td><span class="k">Pellagra</span></td></tr><tr><td>Vitamin C</td><td><span class="k">Scurvy</span></td></tr><tr><td>Vitamin A</td><td><span class="k">Night blindness</span></td></tr><tr><td>Vitamin D</td><td><span class="k">Rickets</span></td></tr></table>
<p class="small">The module says the body "does not synthesize or produce nutrients"; some are made in the body, e.g. vitamin D3 in sunlit skin (Common Nutritional Deficiencies).</p>
`},
{t:"Dietary Reference Intakes", lo:[1,3], y:"H", h:`
<p class="why">The difference between EAR, RDA, AI and UL, and the formula linking EAR to RDA, is a straightforward exam item.</p>
<p>Health Canada and the US set <b>Dietary Reference Intakes (DRIs)</b> together since 1995: <b>quantitative</b> advice for professionals (Dietary Guidelines give <b>qualitative</b> advice to the public).</p>
<table class="tbl"><tr><th>DRI</th><th>Definition</th></tr>
<tr><td><b>EAR</b> (Estimated Average Requirement)</td><td>Meets the needs of <span class="k">50%</span> of the population; needs research evidence; must be set <b>first</b></td></tr>
<tr><td><b>RDA</b> (Recommended Dietary Allowance)</td><td><span class="k">EAR + 2 SD</span>: meets the needs of <span class="k">97.5%</span>; used to assess diet quality. Only 2.5% need more</td></tr>
<tr><td><b>AI</b> (Adequate Intake)</td><td>Used when there isn't enough evidence for an EAR: a level that appears adequate in a defined group</td></tr>
<tr><td><b>UL</b> (Tolerable Upper Intake Level)</td><td>Highest daily intake unlikely to harm almost anyone</td></tr></table>
`},
{t:"Canada's Food Guide and Dietary Guidelines", lo:[3], y:"M", h:`
<p class="why">The 2019 guide changed the advice you give patients: no food groups or serving counts, just principles.</p>
<p>The <b>2019 Food Guide</b> removed the <b>four food groups</b> and the <b>number of daily servings</b>.</p>
<ul><li>Eat plenty of <b>vegetables and fruits, whole grains and protein foods</b>; choose <span class="k">plant-based protein more often</span>.</li>
<li>Choose foods with healthy (unsaturated) fats instead of saturated fat.</li>
<li><b>Limit highly processed foods</b> (excess sodium, free sugars, saturated fat).</li>
<li><span class="k">Make water your drink of choice</span>; replace sugary drinks.</li>
<li>Use food labels; be aware that marketing influences choices.</li></ul>
<table class="tbl"><tr><th>Canada's Dietary Guidelines (for ages 2 and up; for professionals and policy makers)</th></tr>
<tr><td><b>1.</b> Nutritious foods (fresh, frozen, canned or dried) are the foundation of healthy eating; plant protein more often; unsaturated over saturated fat; water to drink</td></tr>
<tr><td><b>2.</b> Processed or prepared foods and drinks high in sodium, free sugars or saturated fat undermine healthy eating and shouldn't be consumed regularly</td></tr>
<tr><td><b>3.</b> Food skills (cooking, reading labels) are needed to navigate the food environment</td></tr></table>
<p>Considerations: cultural food traditions, individual energy needs (activity), environmental impact. People with specific needs may need a dietitian.</p>
`},
{t:"Barriers and dietary trends", lo:[4], y:"L", h:`
<p class="why">Advice only works if the patient can follow it; ask about these barriers before prescribing a diet.</p>
<p><b>Barriers to healthy food choices:</b> cost and financial uncertainty, lack of time, rationing food within the family, distance to healthy food and lack of transport, lack of nutrition knowledge and skills.</p>
<p>Healthy eating depends on social and physical environments (income, food skills, government policy); every sector (agriculture, education, housing, transport, food industry, social services) has a role.</p>
<p><b>Trends:</b> food abundance brought obesity and diabetes, and with them fad diets. Evidence-based approaches favour whole foods and activity. Trends to review: intermittent fasting, gluten-free, DASH, ketogenic, Mediterranean and paleo diets.</p>
`}
],
rr:["Nutrients provide energy, structure or regulation.","Carbohydrate 4, protein 4, fat 9, alcohol 7 kcal/g; alcohol isn't a nutrient; water has no energy.","Micronutrients: no energy, act as cofactors; 16 minerals, 13 vitamins.","Trace minerals: Mo, Se, Zn, Fe, I. Macrominerals: Ca, Mg, K, Na, P.","Water-soluble: C + B vitamins; fat-soluble: A, D, E, K.","Niacin → pellagra; C → scurvy; A → night blindness; D → rickets.","EAR = 50% of people; RDA = EAR + 2 SD = 97.5%; AI if no EAR; UL = safe upper limit.","2019 Food Guide: no food groups or servings; plants, whole grains, plant protein, water, limit processed food, read labels.","Barriers: cost, time, rationing, access/transport, knowledge."],
cards:[["Three functions of nutrients?","Provide energy, contribute to body structure, regulate chemical processes."],["Energy per gram: carbohydrate, protein, fat, alcohol?","4, 4, 9 and 7 kcal/g."],["Why isn't alcohol a nutrient?","It serves no essential function and must be broken down and excreted to avoid toxicity."],["Do micronutrients provide energy?","No; they act as cofactors or coenzymes."],["How many essential minerals and vitamins?","16 minerals and 13 vitamins."],["Name three trace minerals.","Any of molybdenum, selenium, zinc, iron, iodine."],["Name three macrominerals.","Any of calcium, magnesium, potassium, sodium, phosphorus."],["Fat-soluble vitamins?","A, D, E, K."],["Water-soluble vitamins?","Vitamin C and the B vitamins (thiamine, riboflavin, niacin, pantothenic acid, pyridoxine, biotin, folate, cobalamin)."],["Niacin deficiency causes?","Pellagra."],["Define EAR.","Intake meeting the needs of 50% of the population."],["How is the RDA calculated, and what share does it cover?","EAR + 2 SD; covers 97.5% of the population."],["Which must be set first, EAR or RDA?","The EAR."],["When is an AI used?","When evidence is insufficient to set an EAR."],["Define UL.","Highest daily intake unlikely to cause adverse effects in almost everyone."],["Two things the 2019 Food Guide removed?","The four food groups and the number of daily servings."],["Drink of choice in Canada's Food Guide?","Water."],["Three Canadian Dietary Guidelines?","Nutritious foods as the foundation; limit foods high in sodium, free sugars, saturated fat; food skills."],["Five barriers to healthy food choices?","Cost, time, rationing within the family, access/transport, knowledge and skills."]]}
,
{id:"w3-feeding", title:"Fundamentals of Infant Feeding", who:"", y:3, mins:12,
big:"Breastfeed exclusively to 6 months and continue to 2 years (but fed is best), give every breastfed baby vitamin D and add iron-rich foods at 6 months, mix formula exactly, plot growth on WHO charts (corrected age if preterm) and judge the trend, and start solids when the baby shows readiness at about 6 months.",
los:["Describe infant feeding recommendations for term and preterm infants for both energy and micronutrients","Explore different feeding practices and their appropriateness","Assess dietary intake for an infant of a given age and size and determine whether it is adequate for normal growth","Explain and assess growth parameters and goals for infants","Recognize infants and practices at nutritional risk"],
secs:[
{t:"Breastfeeding: recommendations and support", lo:[1,2], y:"H", h:`
<p class="why">The core recommendation and the five things a physician can do to support it come up in every infant-feeding question.</p>
<ul><li>Newborns can be breastfed (at the breast or expressed breast milk, EBM, in a bottle), formula fed, or both.</li>
<li><span class="k">CPS and WHO: exclusive breastfeeding to 6 months, and breastfeeding for up to 2 years</span>.</li>
<li><span class="k">Fed is best</span>: not every caregiver can breastfeed; formula can replace or top up breastfeeding if growth isn't supported.</li>
<li>Breast milk adds <b>microbiota and antibodies</b> to its macronutrients.</li></ul>
<p><b>How physicians raise breastfeeding rates and duration:</b></p>
<ol class="steps"><li><span class="k">Skin-to-skin contact</span> at birth.</li>
<li><span class="k">Early initiation</span> within a couple of hours of birth.</li>
<li>Lactation support: educate, <b>observe a feed</b> and give feedback.</li>
<li>Hospital policies promoting the above (WHO <b>Ten Steps to Successful Breastfeeding</b>).</li>
<li>Routine <b>follow-up after discharge</b>.</li></ol>
<p>Physicians, nurses and lactation consultants all share this role. <b>Is breastfeeding going well?</b> Plot weight on a growth chart (trajectory), and check the baby is active when awake and voiding and stooling regularly.</p>
`},
{t:"What breast milk lacks: vitamin D and iron", lo:[1,5], y:"H", h:`
<p class="why">Two supplements, two different rules; both deficiencies return in the next module's case.</p>
<table class="tbl"><tr><th>Nutrient</th><th>Rule</th><th>Why</th></tr>
<tr><td><span class="k">Vitamin D</span></td><td><span class="k">All breastfed infants</span> need a vitamin D supplement</td><td>Prevents vitamin D deficiency and <b>rickets</b></td></tr>
<tr><td><span class="k">Iron</span> (term)</td><td>From <span class="k">6 months</span>, iron-rich solid foods</td><td>Iron stores from the mother last about 6 months</td></tr>
<tr><td><span class="k">Iron</span> (preterm)</td><td>Iron <b>supplement</b> once on full feeds</td><td>Lower stores at birth, faster growth</td></tr></table>
<p class="warn"><b>No honey before 12 months</b>: risk of <span class="k">infant botulism</span>.</p>
`},
{t:"Infant formula: types and mixing", lo:[2,5], y:"H", h:`
<p class="why">Wrong mixing is a common, fixable cause of poor growth, and the first thing to check in a formula-fed baby who isn't gaining.</p>
<table class="tbl"><tr><th>Form</th><th>Preparation</th><th>Notes</th></tr>
<tr><td>Ready to feed</td><td>None</td><td>Most expensive</td></tr>
<tr><td>Concentrate</td><td>Mix with <b>equal parts</b> sterile water</td><td>Water: rolling boil 2 minutes, cool to room temperature</td></tr>
<tr><td>Powder</td><td>Mix with sterile water, measured carefully</td><td><b>Powder is not sterile</b></td></tr></table>
<p class="box">Incorrect mixing → <span class="k">growth faltering, electrolyte imbalance or dehydration</span>. The <span class="k">first step</span> for a formula-fed infant with poor weight gain is <b>reviewing how the formula is prepared</b>. Formula-dispensing machines are never recommended (over- or under-concentration).</p>
<p>Standard formulas in Canada: Similac Advance, Enfamil A+, store brands. <b>Most infants don't need special formulas</b>, and switching formula hasn't been shown to help colic.</p>
<table class="tbl"><tr><th>Special formula</th><th>Used for</th></tr>
<tr><td>Hydrolyzed whey (100% whey)</td><td>Lower osmolality, may improve gastric emptying</td></tr>
<tr><td>Soy</td><td>Vegetarian families, lactase deficiency, <span class="k">galactosemia</span></td></tr>
<tr><td>Lactose-free / lower lactose</td><td>Cow's milk-based, lactose removed</td></tr>
<tr><td>Protein hydrolysate (Nutramigen, Alimentum, Pregestimil)</td><td><span class="k">Cow's milk protein allergy</span>, intact-protein sensitivity, fat malabsorption</td></tr>
<tr><td>Free amino acid (Puramino, Neocate)</td><td>Severe allergy, FPIES, malabsorption, bowel resection, intestinal failure</td></tr></table>
<p class="small">Hydrolysate and amino acid formulas cost more; some are covered by the Ontario Drug Benefit.</p>
`},
{t:"Growth charts and normal growth", lo:[3,4], y:"H", h:`
<p class="why">Judging growth means plotting correctly and knowing the normal rates; one point means little, the trend means a lot.</p>
<ul><li><span class="k">WHO Growth Charts for Canada</span>: a standard of <b>optimal</b> growth from children in Brazil, Ghana, India, Norway, Oman and the USA, with the <span class="k">breastfed child as the norm</span> (0–24 months data: exclusively/predominantly breastfed ≥4 months, breastfed ≥12 months, solids started at 4–6 months).</li>
<li>Preterm infants: plot at <span class="k">corrected gestational age until 2 years</span> (born at 36 weeks, now 2 months old → plot at 1 month).</li>
<li>Under 2: <b>supine length</b> on an infant stadiometer; over 2: standing height.</li>
<li>Look at the <span class="k">trend, not one data point</span>.</li>
<li>Specialized charts: <b>Fenton</b> (preterm, to 50 weeks), Turner, Prader-Willi, cerebral palsy. Children with <b>trisomy 21 are plotted on the WHO chart</b>.</li></ul>
<table class="tbl"><tr><th>Parameter</th><th>Normal</th></tr>
<tr><td>Newborn weight</td><td>Loses <span class="k">5–10%</span> on days 1–3; back to birth weight by <span class="k">10–14 days</span></td></tr>
<tr><td>Infant weight</td><td>Track velocity (g/day); <span class="k">doubles birth weight by 4–5 months, triples by 1 year</span></td></tr>
<tr><td>Child weight</td><td>2–3 kg/year from age 2 to puberty</td></tr>
<tr><td>Length/height</td><td>Birth <b>50 cm</b>; 4 years <b>100 cm</b>; then 5–8 cm/year to puberty</td></tr>
<tr><td>Head circumference</td><td>Birth <b>35 cm</b>; grows <span class="k">2 cm/month for the first 3 months</span></td></tr></table>
<div class="case"><b>Lexie</b>, born at 32 weeks, now 15 months: weight 9.2 kg, length 75 cm, HC 43.8 cm. Corrected age = 15 − 2 = <b>13 months</b>. Plotted at 13 months: length 50th, weight 50th, HC 10th percentile.</div>
`},
{t:"Diet history and readiness for solids", lo:[3,5], y:"H", h:`
<p class="why">The diet history finds most feeding problems; the readiness signs tell parents when to start solids.</p>
<table class="tbl"><tr><th>Infant diet history</th></tr>
<tr><td>1. Food record or 24-hour recall of feeds</td></tr><tr><td>2. Breast or formula: which brand and <b>how it's prepared</b></td></tr><tr><td>3. When solids started and what has been introduced</td></tr><tr><td>4. <b>Iron and vitamin D supplements</b></td></tr><tr><td>5. Other fluids</td></tr><tr><td>6. Feeding milestones</td></tr></table>
<div class="cmp"><div><h5>Family factors</h5><ul><li>Access to food (money, transport)</li><li>Caregivers involved, role of meals, family stressors</li><li>Food knowledge, culture, food safety</li></ul></div><div><h5>Child factors</h5><ul><li>Temperament, picky eating, appetite</li><li>Chewing/swallowing, texture progression, developmental level</li><li>Allergies, GI symptoms, reflux</li></ul></div></div>
<p><b>Readiness for solids</b> (usually by <span class="k">about 6 months</span>): sits with little support, <b>good head control</b>, opens mouth, leans forward for food, brings toys to mouth, interested in family eating.</p>
<p>Eating is a social opportunity: feeding should be <b>pleasurable and never forced</b>.</p>
`},
{t:"The picky eater", lo:[2,5], y:"M", h:`
<p class="why">A very common parental worry; the answer is usually reassurance plus a clear division of responsibility.</p>
<ul><li><span class="k">25–35%</span> of toddlers and preschoolers are called picky; most have an appetite appropriate for their growth.</li>
<li>Growth slows after year 1 (year 1: about 7 kg and 21 cm; year 2: 2.3 kg and 12 cm; ages 2–5: 1–2 kg and 6–8 cm a year), so <b>appetite falls normally</b>. Parents may mistake the 50th percentile for "normal".</li>
<li>Toddlers are <b>neophobic</b> but accept new foods with repeated neutral exposure. Excess milk or juice, sweets and grazing kill appetite; pressure, bribes and punishment backfire.</li>
<li>Evaluate: detailed history, 3–7 day dietary record, full exam with weight, height and BMI against earlier values. <b>If the child looks well and grows normally, it's physiological.</b> Organic causes start abruptly and affect all foods.</li></ul>
<p class="box"><b>Division of responsibility:</b> <span class="k">parents decide what food is offered; the child decides how much</span>. Small portions (about 1 tablespoon per food per year of age), snacks midway between meals with no juice, no grazing, about 20 minutes at the table, no distractions, family meals, no coercion. Appetite stimulants are not indicated; toddler formulas are no substitute for food.</p>
`}
],
rr:["Exclusive breastfeeding to 6 months, continue up to 2 years (CPS, WHO); fed is best.","Promote breastfeeding: skin-to-skin, early initiation, lactation support (observe a feed), supportive hospital policy, follow-up after discharge.","All breastfed infants get vitamin D; term infants need iron-rich foods from 6 months; preterm infants get iron once on full feeds.","No honey before 12 months (botulism).","Formula: ready-to-feed, concentrate 1:1 with sterile water, powder (not sterile); poor gain → first check preparation.","Soy for galactosemia; hydrolysate for cow's milk protein allergy; amino acid for severe allergy or intestinal failure.","WHO charts, breastfed child as the norm; correct for prematurity until 2; trend over single points.","Lose 5–10% by day 3, regain by 10–14 days; double by 4–5 mo, triple by 1 y; HC 35 cm at birth, +2 cm/month for 3 months.","Solids at ~6 months when sitting with support, head control, leans forward, interested.","Picky eater: parents decide what, child decides how much; reassure if growing well."],
cards:[["CPS/WHO breastfeeding recommendation?","Exclusive breastfeeding to 6 months, continuing up to 2 years."],["What does 'fed is best' mean?","If breastfeeding doesn't support growth, formula is appropriate; feeding the baby matters most."],["Five ways physicians can increase breastfeeding?","Skin-to-skin at birth, early initiation, lactation support with observed feeds, supportive hospital policies, follow-up after discharge."],["Two signs breastfeeding is going well?","Good weight trajectory on the growth chart; active when awake, voiding and stooling regularly."],["Which supplement does every breastfed infant need?","Vitamin D."],["When does a term infant need an iron source, and why?","From 6 months, when maternal iron stores run out; give iron-rich solids."],["Iron for preterm infants?","Iron supplement once on full feeds."],["Why no honey before 12 months?","Risk of infant botulism."],["How is concentrated formula mixed?","With equal parts sterile water."],["Is powdered formula sterile?","No."],["Three consequences of incorrectly mixed formula?","Growth faltering, electrolyte imbalance, dehydration."],["First step for a formula-fed infant with poor weight gain?","Review how the formula is prepared."],["Does switching formula help colic?","No."],["Which formula is used in galactosemia?","Soy formula."],["Formula for cow's milk protein allergy?","Protein hydrolysate (e.g. Nutramigen, Alimentum)."],["What is the normative model in the WHO Growth Charts for Canada?","The breastfed child."],["Until what age is corrected age used for plotting?","2 years."],["How is length measured under 2 years?","Supine on an infant stadiometer."],["Normal newborn weight loss and recovery?","5–10% in days 1–3; back to birth weight by 10–14 days."],["When does an infant double and triple birth weight?","Double by 4–5 months, triple by 1 year."],["Average length at birth and at 4 years?","50 cm and 100 cm."],["Head circumference at birth and early growth?","35 cm; grows about 2 cm/month for the first 3 months."],["Which chart do children with trisomy 21 use?","The WHO growth chart."],["Lexie, born at 32 weeks, is 15 months. Plotting age?","13 months corrected."],["Six signs of readiness for solids?","Sits with little support, good head control, opens mouth, leans forward for food, brings objects to mouth, interested in family eating."],["What share of toddlers are called picky eaters?","25–35%."],["Division of responsibility in feeding?","Parents decide what food is offered; the child decides how much to eat."],["Picky eater who looks well and grows normally: management?","Reassure (physiological fall in appetite) and counsel on meal structure."]]}
,
{id:"w3-deficiency", title:"Common Nutritional Deficiencies", who:"Dr. Melanie Schmidt", y:3, mins:14,
big:"Most infants who don't grow aren't getting enough in, but the history sorts the rest into higher needs, losses or malabsorption, and altered growth potential; measure properly, read weight-for-length and velocity, remember wasting is reversible and stunting isn't, and look for the usual hidden culprits: iron and vitamin D.",
los:["Assess growth using a standardized tool and propose appropriate anticipatory guidance","Identify abnormal findings, create a problem list, propose and interpret investigations, interventions and follow-up","Identify the most common nutritional deficiencies associated with undernutrition in an infant with growth failure, and develop a diagnostic pathway for evaluating them","Describe the symptoms of common nutritional deficiencies and when and in whom they are likely to occur"],
secs:[
{t:"Defining undernutrition", lo:[3], y:"H", h:`
<p class="why">Wasting, stunting and underweight are different measurements with different meanings; mixing them up is a classic error.</p>
<table class="tbl"><tr><th>Term</th><th>Meaning</th></tr>
<tr><td>Malnutrition</td><td>Deficiency, excess or imbalance of energy or nutrients: includes undernutrition, micronutrient lack, overweight and obesity</td></tr>
<tr><td>Undernutrition</td><td>Imbalanced nutrition or abnormal use of nutrients causing harm to tissue function or body size/composition (from low intake, inflammation, malabsorption, losses, altered metabolism)</td></tr>
<tr><td><span class="k">Wasting</span></td><td><b>Low weight-for-height</b>: usually recent, severe weight loss (acute starvation or disease)</td></tr>
<tr><td><span class="k">Stunting</span></td><td><b>Low height-for-age</b>: failure to reach linear growth potential (chronic)</td></tr>
<tr><td>Underweight</td><td>Low weight-for-age: a composite of stunting and/or wasting, hard to interpret alone</td></tr>
<tr><td>Failure to thrive</td><td><span class="k">Children not growing as expected</span></td></tr>
<tr><td>Faltering growth</td><td>Fall in z-score (e.g. <span class="k">&gt;1 SD</span>) of a measurement</td></tr>
<tr><td>Cachexia</td><td>Ongoing loss of muscle mass, only partly reversible with nutrition</td></tr></table>
`},
{t:"Why infants fail to grow: four causes", lo:[2,3], y:"H", h:`
<p class="why">Most causes of infant growth failure come out of the history if you walk through these four groups.</p>
<table class="tbl"><tr><th>Group</th><th>Examples and clues</th></tr>
<tr><td><b>Inadequate intake</b> (<span class="k">most common</span>)</td><td>Psychosocial (maternal depression, food insecurity, literacy, unusual beliefs); <b>incorrect formula preparation</b>; poor suck/chew/swallow (latch, milk supply, choking, uncoordinated suck-swallow); reflux</td></tr>
<tr><td><b>Increased needs</b></td><td>Heart or lung disease (tires with feeds, breaks off to breathe); kidney disease; hyperthyroidism (maternal Graves, irritability, tachycardia, sweating); immunodeficiency; IBD</td></tr>
<tr><td><b>Losses / malabsorption</b></td><td>Pancreatic insufficiency, e.g. <b>cystic fibrosis</b> (oily, foul stools); <b>cow's milk protein enteropathy</b> (diarrhea or constipation, blood, perianal fissures, eczema; can present as poor growth alone); celiac disease (only after gluten exposure); inborn errors of metabolism</td></tr>
<tr><td><b>Altered growth potential</b></td><td>Genetic syndromes (trisomy 21, Turner, Noonan); ex-preterm, IUGR</td></tr></table>
<p class="small">The slides write "Tanner Sd" in this list and "Tanner" among the specialty growth charts; Turner syndrome is meant (it has its own growth chart, as in Infant Feeding).</p>
`},
{t:"Measuring and interpreting growth", lo:[1], y:"H", h:`
<p class="why">Bad measurements create false alarms; the right chart and the right ratio prevent unnecessary work-ups.</p>
<p><b>Parameters:</b> weight, length/height, head circumference (to 3 years), weight-for-length (WFL) or BMI, and <span class="k">growth velocity (the most important)</span>. Extras: mid-upper arm circumference, segmental lengths (knee-heel, tibia) when length can't be measured, skinfolds.</p>
<ul><li>Weigh <b>naked</b> on the <b>same calibrated scale</b> (clothes or a wet diaper falsely improve growth).</li>
<li>Under 2: <b>supine length</b> on a firm surface with an infantometer, one person holding the head and one stretching the legs. Over 2: standing height against a wall.</li>
<li>Head circumference: non-stretch tape at the widest part (forehead above the brows, just above the ears); repeat.</li></ul>
<table class="tbl"><tr><th>Age</th><th>Chart</th></tr>
<tr><td>Preterm</td><td><b>Fenton</b>; corrected age until 2 years</td></tr>
<tr><td>0–2 years</td><td>WHO length, weight, HC and WFL</td></tr>
<tr><td>&gt;2–3 years</td><td>WHO or CDC height, weight, BMI</td></tr>
<tr><td>Conditions</td><td>Specific charts (e.g. achondroplasia, Turner); arm circumference charts and z-score tapes</td></tr></table>
<p><b>Reading WFL/BMI:</b> a <b>proportionately small</b> child (BMI near 50th) growing at normal velocity is probably just genetically small; a child <span class="k">underweight for height (WFL or BMI &lt;3rd centile)</span> is more likely truly malnourished. In chronic malnutrition length falls too, so BMI can look deceptively proportionate.</p>
<p><b>Labs:</b> low protein makes plasma micronutrient levels falsely low; RBC levels reflect chronic intake, plasma levels acute intake; paediatric ranges are often extrapolated from adults. Symptoms appear only after stores are depleted; iron and zinc intakes reach only 70–80% of the DRI at the population level.</p>
`},
{t:"Protein-energy malnutrition", lo:[3,4], y:"H", h:`
<p class="why">The wasting-before-stunting sequence tells you how long a child has been undernourished, and whether the damage can be undone.</p>
<p class="flow">Mild protein-calorie malnutrition → <b>low weight first (wasting)</b> → if chronic, <b>length falls too (stunting)</b> · with treatment <span class="k">wasting is reversible, stunting is not</span></p>
<p>Undernutrition affects muscle and organs, with physical, metabolic and neurodevelopmental effects. Severe protein-energy malnutrition is rare in Canada (highest in sub-Saharan Africa).</p>
<div class="cmp"><div><h5>Marasmus</h5><p>Inadequate <b>calories of all kinds</b>, including protein. Muscle is broken down for energy; viscera spared. <span class="k">"Skin and bones"</span>.</p></div><div><h5>Kwashiorkor</h5><p>Mainly inadequate <b>protein</b> with adequate energy (e.g. after weaning). Visceral protein lost; <span class="k">diffuse edema</span> from low plasma protein.</p></div></div>
`},
{t:"Samuel: from enteropathy to iron and vitamin D deficiency", lo:[1,2,3], y:"H", h:`
<p class="why">The case walks through the whole objective list: assess growth, build a differential, investigate, treat and follow up.</p>
<div class="case"><b>Samuel, 3 months.</b> Term, birth weight 3.4 kg, exclusively breastfed 7–8 times a day, yellow seedy stools, mild eczema from 2 months; well-off, experienced parents; mother has peanut allergy, father had childhood asthma. Weight 4.85 kg (<span class="k">&lt;3rd centile</span>), WFL &lt;3rd, length 60 cm and HC 40 cm preserved → <b>mild or acute malnutrition</b>.</div>
<p>He feeds well, can suck and swallow, diet is right for age, but has <b>loose mucousy stools and perianal fissures</b>: likely <b>malabsorption</b>. Differential: cow's milk protein enteropathy, early Crohn disease, pancreatic insufficiency (CF, usually found on newborn screen). Most likely: <span class="k">milk protein-induced enteropathy</span> (mucus, fissures, adequate intake, atopy).</p>
<ul><li>Immune reaction to cow's milk protein → gut inflammation → malabsorption. The proteins pass into <b>breast milk</b>.</li>
<li><b>Not lactose intolerance</b> (carbohydrate malabsorption, no immune mechanism).</li>
<li><span class="k">Not a reason to stop breastfeeding</span>: mother removes all dairy protein and takes a <b>calcium supplement</b>.</li></ul>
<p>At 4 and 6 months: catch-up growth. At <b>9 months</b> (still breastfed, mother dairy-free, a few vegetables, "natural" unprocessed diet): weight back to the 3rd centile, velocity low, length and HC preserved, <b>soft chipped nails</b>.</p>
<table class="tbl"><tr><th>First bloodwork for growth concern</th></tr>
<tr><td>CBC, <b>ferritin</b>, albumin, pre-albumin, zinc, <b>25-OH vitamin D</b> (best initial screen), TSH, bilirubin, ALT</td></tr></table>
<p>Result: <span class="k">iron deficiency anemia and vitamin D deficiency</span>. Anemia raises heart rate and burns calories; low vitamin D impairs calcium absorption, causing bone resorption, poor growth and bone problems.</p>
<p><b>Why:</b> fetal iron stores used up (term stores last 4–6 months; preterm and low birth weight run out sooner), low iron in breast milk, rapid growth, mostly non-heme iron; breastfed in Canada with little sun.</p>
<p><b>Treatment:</b> <span class="k">vitamin D 400–5000 IU/day</span> (higher in malabsorption) and <span class="k">elemental iron 3–6 mg/kg/day</span>. Doses are in elemental iron: ferrous sulfate is ~20% elemental iron, dried (exsiccated) ferrous sulfate ~30%.</p>
<p class="small">The case says Samuel is exclusively breastfed yet mentions spit-ups "after larger bottles of formula"; treat this as an inconsistency in the case text.</p>
`},
{t:"Minerals: iron, calcium and zinc", lo:[4], y:"H", h:`
<p class="why">For each nutrient know who is at risk, what deficiency looks like, and the treatment dose.</p>
<table class="tbl"><tr><th></th><th>Iron</th><th>Calcium</th><th>Zinc</th></tr>
<tr><td>Role</td><td>Hemoglobin, myoglobin, enzymes</td><td>Bone health</td><td>Protein and nucleic acid metabolism, membranes, enzyme cofactor; vital in rapid growth and wound healing</td></tr>
<tr><td>Sources</td><td>Heme (meat, well absorbed); non-heme (salts, poorly absorbed; infants eat mostly non-heme). <b>Calcium binds iron</b> and lowers absorption</td><td>Dairy; leafy greens (less bioavailable)</td><td>Animal products, milk, whole grains, legumes; <b>phytic acid</b> (seeds, nuts) lowers absorption</td></tr>
<tr><td>At risk</td><td>Preterm/low birth weight, iron-deficient mother, malabsorption, blood loss, adolescent girls</td><td><span class="k">Older children and adolescents</span></td><td>Preterm/LBW, chronic infection, malabsorption, rapid growth, diarrhea, eczema</td></tr>
<tr><td>Deficiency</td><td><span class="k">Microcytic anemia</span>, poor growth, cognitive impairment, low energy</td><td>Poor bone health</td><td>Poor growth, low appetite, weak immunity; severe: <span class="k">rash, diarrhea, hair loss</span>, vision loss</td></tr>
<tr><td>Assess / treat</td><td>Oral iron <span class="k">3–6 mg/kg/day</span> in three doses for <b>at least 3 months</b></td><td>By <b>dietary intake</b>: blood calcium is tightly regulated and doesn't reflect stores</td><td>Oral zinc <span class="k">1 mg/kg/day</span>; also shortens acute diarrhea; cuts pneumonia and diarrhea deaths in developing countries</td></tr></table>
`},
{t:"Vitamins: D, A, C, folate and B12", lo:[4], y:"H", h:`
<p class="why">Each vitamin has a signature deficiency picture; these are the matches examiners use.</p>
<table class="tbl"><tr><th>Vitamin</th><th>Key facts</th><th>Deficiency</th><th>Treatment</th></tr>
<tr><td><b>D</b> (fat-soluble)</td><td>D3 made in skin by UV; D2 from plants. Liver → 25-OH D; kidney → 1,25-(OH)₂ D. Raises gut calcium absorption; works with PTH. At risk: <span class="k">breastfed infants and adolescents in northern climates</span>, dark skin, malnutrition, malabsorption</td><td><span class="k">Rickets</span>: craniotabes (thin skull), <b>rachitic rosary</b>, delayed fontanelle closure, bowed legs; poor growth, osteopenia, fractures</td><td>400–5000 IU/day</td></tr>
<tr><td><b>A</b> (fat-soluble)</td><td>Retinol forms <b>rhodopsin</b>; epithelial growth, immunity. Leading cause of blindness worldwide</td><td><span class="k">Night blindness</span>, xerophthalmia, keratomalacia, more infections</td><td>5000–10,000 IU/day; overdose possible</td></tr>
<tr><td><b>C</b></td><td>Hydroxylation, e.g. <b>collagen</b>. Fruits and vegetables</td><td><span class="k">Scurvy</span>: irritability, bone tenderness, bleeding, hyperkeratotic rash, poor wound healing</td><td>250–500 mg/day (deficiency very rare)</td></tr>
<tr><td><b>Folate</b></td><td>Nucleic acid and amino acid metabolism; high needs in pregnancy and infancy. Leafy greens, oranges, fortified grains</td><td><span class="k">Macrocytic anemia</span>, glossitis; spina bifida risk in pregnancy</td><td>Folic acid 1 mg/day</td></tr>
<tr><td><b>B12</b></td><td>Folate and homocysteine metabolism, succinyl-CoA, <b>myelin</b>, neurotransmitters. Animal foods only. At risk: pernicious anemia, &gt;60 years, <span class="k">vegans</span>, PPI or metformin, ileal resection, alcohol</td><td><span class="k">Megaloblastic anemia and neurological disorders</span></td><td>Oral (1% absorbed) or IM (10% absorbed)</td></tr></table>
`},
{t:"Which deficiency fits the scenario", lo:[4], y:"M", h:`
<p class="why">Questions often give the clinical setting rather than the nutrient; this table is the lookup (brackets = less consistent).</p>
<table class="tbl"><tr><th>Scenario</th><th>Deficiency</th></tr>
<tr><td>Vegetarian/vegan diet</td><td>B12</td></tr>
<tr><td>Obesity</td><td>Vitamin D (iron)</td></tr>
<tr><td><span class="k">Cystic fibrosis</span></td><td>Vitamins <span class="k">A, D, E, K</span>, B12</td></tr>
<tr><td>IBD, short gut; celiac disease</td><td>Folate, B12, fat-soluble vitamins (iron; zinc in celiac)</td></tr>
<tr><td>Prolonged diarrhea</td><td>(Zinc)</td></tr>
<tr><td>Antacids; seizure medications; corticosteroids</td><td>Vitamin D (iron with antacids)</td></tr>
<tr><td>Methotrexate, sulfasalazine, trimethoprim</td><td>Folate</td></tr>
<tr><td>Breastfed toddler with little complementary food</td><td>(Iron, zinc)</td></tr>
<tr><td>Breastfed toddler <span class="k">refusing to walk, growth plateau</span></td><td>Vitamin D</td></tr>
<tr><td><span class="k">Exclusively breastfed newborn, bleeding or altered mental status</span></td><td>Vitamin K</td></tr>
<tr><td>Unfortified <span class="k">goat milk</span></td><td>Folate</td></tr>
<tr><td>Highly restrictive diet (autism, delay, allergies)</td><td>Depends on diet: vitamin A, vitamin C</td></tr>
<tr><td>Restrictive diet <span class="k">and refusal to walk</span></td><td>Vitamin C</td></tr>
<tr><td>Measles</td><td>Vitamin A</td></tr>
<tr><td>Severe protein-energy malnutrition</td><td>A, D (zinc, iron)</td></tr></table>
`}
],
rr:["Wasting = low weight-for-height (acute); stunting = low height-for-age (chronic); underweight = low weight-for-age (composite).","Faltering growth = z-score drop >1 SD; growth velocity is the most important parameter.","Causes: inadequate intake (most common), increased needs, losses/malabsorption, altered growth potential.","Weigh naked on the same scale; supine length under 2; HC to 3 years; Fenton for preterm, WHO 0–2.","WFL or BMI <3rd centile = likely truly malnourished; small but proportionate with normal velocity = likely genetic.","Wasting is reversible, stunting is not. Marasmus = all calories, skin and bones; kwashiorkor = protein, edema.","Cow's milk protein enteropathy: mucus, fissures, eczema; mother goes dairy-free + calcium and keeps breastfeeding.","Growth screen: CBC, ferritin, albumin, pre-albumin, zinc, 25-OH vit D, TSH, bilirubin, ALT.","Iron 3–6 mg/kg/day elemental (≥3 months); vitamin D 400–5000 IU/day; zinc 1 mg/kg/day; folic acid 1 mg/day.","Rickets: craniotabes, rosary, late fontanelle, bowed legs. Vit A: night blindness. Vit C: scurvy, refusal to walk. Vit K: bleeding in breastfed newborn. Goat milk: folate. CF: A, D, E, K."],
cards:[["Wasting vs stunting?","Wasting = low weight-for-height (recent, acute); stunting = low height-for-age (chronic)."],["What is underweight?","Low weight-for-age; a composite that can reflect stunting, wasting or both."],["Definition of faltering growth on the slide?","A fall in z-score of more than 1 SD."],["Most important growth parameter?","Growth velocity."],["Most common cause of growth failure in infants?","Inadequate nutritional intake."],["Four groups of causes of infant growth failure?","Inadequate intake, increased needs, increased losses/malabsorption, altered growth potential."],["Clue suggesting increased needs from heart or lung disease?","Tiring with feeds, breaking off the bottle to catch their breath."],["Can cow's milk protein allergy present as poor growth alone?","Yes."],["Why weigh infants naked on the same scale?","Clothes or a wet diaper falsely improve growth; scale differences add error."],["How is length measured under 2?","Supine on a firm surface with an infantometer, two people."],["Until what age is head circumference measured?","3 years."],["Growth chart for preterm infants?","Fenton (corrected age until 2 years)."],["Which WFL/BMI result suggests true malnutrition?","Below the 3rd centile (underweight for height)."],["Which is reversible, wasting or stunting?","Wasting; stunting is not."],["Marasmus vs kwashiorkor?","Marasmus: all calories lacking, skin and bones. Kwashiorkor: mainly protein lacking, diffuse edema."],["Samuel's most likely diagnosis at 3 months?","Cow's milk protein-induced enteropathy."],["Milk protein enteropathy vs lactose intolerance?","Enteropathy is an immune reaction to milk protein; lactose intolerance is carbohydrate malabsorption with no immune mechanism."],["Must a mother stop breastfeeding for milk protein enteropathy?","No: she removes dairy from her diet and takes calcium."],["Minimum first bloodwork for growth concerns?","CBC, ferritin, albumin, pre-albumin, zinc, 25-OH vitamin D, TSH, bilirubin, ALT."],["Two deficiencies Samuel had at 9 months?","Iron deficiency anemia and vitamin D deficiency."],["How does anemia impair growth?","Higher heart rate to deliver oxygen burns more calories."],["Iron treatment dose and duration?","3–6 mg/kg/day elemental iron in three doses for at least 3 months."],["Elemental iron in ferrous sulfate vs dried ferrous sulfate?","About 20% vs about 30%."],["Why is calcium status assessed by diet rather than blood level?","Blood calcium is tightly regulated and doesn't reflect bone stores."],["Signs of severe zinc deficiency?","Skin rash, diarrhea, hair loss, vision loss."],["Zinc treatment dose?","1 mg/kg/day orally."],["Four signs of rickets?","Craniotabes, rachitic rosary, delayed fontanelle closure, bowed legs."],["Vitamin D treatment dose?","400–5000 IU/day (higher in malabsorption)."],["Vitamin A deficiency signs?","Night blindness, xerophthalmia, keratomalacia, more infections."],["Vitamin C deficiency signs?","Scurvy: irritability, bone tenderness, bleeding, hyperkeratotic rash, poor wound healing."],["Folate deficiency causes?","Macrocytic anemia and glossitis (spina bifida risk in pregnancy)."],["Who is at risk of B12 deficiency?","Pernicious anemia, over 60, vegans, PPI or metformin, ileal resection, alcohol misuse."],["Exclusively breastfed newborn with bleeding: which vitamin?","Vitamin K."],["Infant fed unfortified goat milk: which deficiency?","Folate."],["Deficiencies in cystic fibrosis?","Vitamins A, D, E, K and B12."]]}
]}
]});
