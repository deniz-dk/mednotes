// Week 5 · The well adult: physiology, screening and tests (Sep 28 to Oct 2, 2026)
BK.weeks.push({n:5, title:"The well adult: physiology, screening and tests", blurb:"How the body holds blood pressure and volume steady, how cells cope with injury, and how to screen a healthy adult: whom to test, how to read and explain the result, and why more testing is not always better.", groups:[
{name:"1 · Physiology and body systems", lectures:[
{id:"w5-fluids", title:"Body Fluids Regulation", who:"Christine Bell", y:2, mins:8,
big:"Two sensors guard body water: brain osmoreceptors watch concentration (and call on ADH and thirst), while stretch receptors and the kidney watch volume (and call on sodium handling through RAAS and natriuretic peptides).",
los:["Describe how the cardiovascular system and renal system work to maintain homeostasis","Explain the basic mechanisms of neuronal and endocrine regulation of cardiovascular and renal systems","Explain the basic mechanisms of body fluid & blood pressure regulation"],
secs:[
{t:"Osmolality, ADH and thirst", lo:[1,2,3], y:"H", h:`
<p class="why">Dehydration is the lecture's running example; every later fluid or BP question starts with "is the problem concentration, volume, or both?"</p>
<p>Sweat and breath lose water with relatively little salt (they are <b>hypo-osmotic</b>), so the fluid left behind becomes <b>hyperosmotic</b>. Osmolality is measured in mOsmol/kg.</p>
<ol class="steps"><li><b>Sense:</b> osmoreceptors in the brain shrink as osmolality rises; stretch receptors in the heart and vessels feel less stretch as volume falls.</li>
<li><b>Signal:</b> the pituitary releases <span class="k">ADH (antidiuretic hormone, also called vasopressin, AVP)</span>.</li>
<li><b>Respond:</b> the kidney reabsorbs more water, urine output falls, and <span class="k">osmolality comes back down</span>.</li></ol>
<ul><li>ADH is released for <span class="k">high osmolality and for low volume or low BP</span>. It is also a strong vasoconstrictor.</li>
<li><b>Thirst</b> is the behavioural response: drinking is the only way to replace water the kidney cannot make.</li>
<li>Coffee and alcohol interrupt the kidney's water reabsorption, so they worsen dehydration.</li></ul>
`},
{t:"Volume loss, sodium and the kidney", lo:[1,3], y:"M", h:`
<p class="why">Volume and sodium go together: the body controls water volume by controlling sodium, and that is how the kidney ties into blood pressure.</p>
<ul><li>Losing volume (<b>volume contraction</b>) lowers BP. Two responses kick in: <span class="k">sodium balance</span> (kidney and hormones) and <span class="k">cardiovascular reflexes</span>.</li>
<li><b>Na+</b> sets the osmotic forces of the extracellular fluid (ECF), so <span class="k">where sodium goes, water follows</span>.</li>
<li>Sodium is handled by the kidney under three hormones: <b>angiotensin II, aldosterone</b> (keep Na+) and <b>natriuretic peptides</b> (dump Na+).</li>
<li>The kidney <span class="k">cannot replace lost volume; it can only prevent further loss</span>. Replacement needs drinking or IV fluid.</li></ul>
<div class="box"><b>Volume contraction chain:</b> less volume → lower BP → lower GFR → <b>RAAS switched on</b>. The nephron detects low BP (and high extracellular K+), the two stimuli for the system.</div>
`},
{t:"The RAAS pathway", lo:[2,3], y:"H", h:`
<p class="why">RAAS is the hormone system most drugs for blood pressure and heart failure target, and it shows how liver, kidney, lungs, adrenal and vessels work as one system.</p>
<ol class="steps"><li><b>Liver</b> makes <b>angiotensinogen</b> (always circulating).</li>
<li><b>Kidney juxtaglomerular (JG) cells</b> release <span class="k">renin</span> when they sense low renal perfusion, low BP or ECF, low serum Na+ or high urine Na+. Renin turns angiotensinogen into <b>angiotensin I</b>.</li>
<li><b>ACE (angiotensin-converting enzyme)</b>, mainly in the <b>lungs</b>, turns angiotensin I into <span class="k">angiotensin II</span>.</li>
<li>Angiotensin II makes the <b>adrenal cortex</b> release <span class="k">aldosterone</span>, and directly constricts arterioles.</li>
<li>Aldosterone makes the kidney keep sodium and water → more ECF → <b>higher BP</b>.</li></ol>
<p>RAAS has two main triggers, both sensed at the nephron: <span class="k">decreased BP and increased extracellular K+</span>.</p>
<p>Angiotensin II acts on four targets:</p>
<table class="tbl"><tr><th>Target</th><th>Effect</th></tr>
<tr><td>Adrenal cortex</td><td>More aldosterone → more Na+ reabsorption</td></tr>
<tr><td>Kidney</td><td>Keeps Na+ and water</td></tr>
<tr><td>Arterioles</td><td>Vasoconstriction</td></tr>
<tr><td>Brain</td><td>More vasopressin (ADH) and thirst</td></tr></table>
<p>Net result: <span class="k">more volume, higher BP, osmolality restored</span>. The slide's summary: aldosterone is the final product, but <b>angiotensin II is also very important</b>.</p>
`},
{t:"Natriuretic peptides and the full picture", lo:[2,3], y:"M", h:`
<p class="why">Natriuretic peptides are the brake on RAAS; you need both sides to explain why volume settles rather than overshoots.</p>
<p><b>ANP and BNP</b> (atrial and brain/B-type natriuretic peptides) are released when the heart's atria and ventricles are <span class="k">stretched by high volume</span>. They push the other way from RAAS:</p>
<div class="cmp"><div><h5>Natriuretic peptides do</h5><ul><li>↑ natriuresis (Na+ loss) and diuresis</li><li>↑ vasodilation</li><li>↑ lusitropy (heart relaxation)</li><li>↑ lipolysis and insulin secretion</li></ul></div><div><h5>and reduce</h5><ul><li>Sympathetic tone</li><li>Filling pressure</li></ul></div></div>
<table class="tbl"><tr><th>Severe dehydration causes</th><th>Body's answer</th></tr>
<tr><td>↑ Osmolality</td><td>ADH; behavioural change (thirst)</td></tr>
<tr><td>Volume contraction, ↓ BP</td><td>ADH; thirst; Na+ balance by the kidney (angiotensin II, aldosterone, natriuretic peptides); cardiovascular reflexes</td></tr></table>
`}],
rr:["Sweat and breath are hypo-osmotic, so dehydration leaves body fluid hyperosmotic.","Osmoreceptors (brain) sense concentration; stretch receptors (heart, vessels) sense volume.","ADH (vasopressin, AVP) from the pituitary: kidney keeps water, urine falls; stimulated by high osmolality and by low volume or BP; also a vasoconstrictor.","Thirst is the behavioural response; coffee and alcohol block water reabsorption.","Where Na+ goes, water follows: volume is controlled through sodium.","The kidney cannot restore lost volume, only prevent further loss.","RAAS: angiotensinogen (liver) → renin (JG cells) → angiotensin I → ACE (lungs) → angiotensin II → aldosterone (adrenal cortex).","RAAS main triggers: decreased BP and increased extracellular K+; renin also rises with low renal perfusion, low serum Na+ or high urine Na+.","Angiotensin II: aldosterone, vasoconstriction, Na+ retention, ADH and thirst.","ANP/BNP: released by cardiac stretch; cause natriuresis, diuresis, vasodilation; lower sympathetic tone."],
cards:[["What makes body fluid hyperosmotic in dehydration from sweating?","Sweat and respiratory losses are hypo-osmotic (water lost with little salt), so the remaining fluid is concentrated."],["Which receptors detect a rise in osmolality?","Osmoreceptors in the brain (they shrink)."],["Which receptors detect a fall in volume?","Stretch receptors in the heart and blood vessels (less stretch)."],["Where is ADH released from?","The pituitary gland."],["What does ADH do at the kidney?","Increases water reabsorption, so urine output falls and osmolality drops."],["Two stimuli for ADH release?","High osmolality and low volume or low blood pressure."],["Besides water retention, what vascular effect does ADH have?","It is a vasoconstrictor (strong at high concentrations)."],["What is the behavioural response to dehydration?","Thirst (drinking)."],["Why do coffee and alcohol worsen dehydration?","They interrupt the kidney's water reabsorption."],["Which ion controls ECF volume?","Sodium (Na+): water follows sodium."],["Can the kidney replace lost volume?","No. It can only prevent further loss; replacement needs intake."],["Two stimuli that switch on RAAS at the nephron?","Low blood pressure and high extracellular K+."],["Which cells release renin?","Juxtaglomerular (JG) cells of the kidney."],["What does renin do?","Converts angiotensinogen (from the liver) to angiotensin I."],["Where does ACE mainly act?","In the lungs: angiotensin I → angiotensin II."],["What is the final product of RAAS?","Aldosterone, from the adrenal cortex."],["Four targets of angiotensin II?","Adrenal (aldosterone), kidney (Na+ retention), vessels (vasoconstriction), brain (ADH and thirst)."],["What triggers ANP and BNP release?","Stretch of the atria and ventricles from high volume."],["Main kidney effects of natriuretic peptides?","Natriuresis and diuresis (more Na+ and water out)."],["Name two cardiovascular effects of natriuretic peptides.","Vasodilation and reduced sympathetic tone (also lower filling pressure, more lusitropy)."],["How does volume contraction lead to RAAS activation?","Less volume → lower BP → lower GFR → renin release."]]},

{id:"w5-bp", title:"Blood Pressure Regulation", who:"Christine Bell", y:3, mins:10,
big:"Mean arterial pressure is cardiac output times total peripheral resistance, and the body tunes both within seconds through the baroreflex and sympathetic tone, and over longer periods through hormones.",
los:["Explain the basic mechanisms of neuronal and endocrine regulation of cardiovascular and renal systems","Explain the basic mechanisms of body fluid & blood pressure regulation","What blood pressure (BP) is and what affects it","How BP varies throughout the system circulation","How to calculate mean arterial pressure (MAP)","How MAP is affected by heart rate, stroke volume, cardiac output and total peripheral resistance","The regulatory mechanisms that control heart rate, stroke volume, cardiac output and total peripheral resistance","How the sympathetic nervous system causes vasoconstriction and vasodilation and the resulting effects to MAP"],
secs:[
{t:"What blood pressure is and why it matters", lo:[3], y:"M", h:`
<p class="why">BP is one of the four vital signs and the number you will take at every periodic health visit this block.</p>
<ul><li><b>Blood pressure</b> is the pressure of blood on the vessel walls. In practice it means <span class="k">systemic arterial pressure</span>, measured in the large arteries of the left arm.</li>
<li>It is the <b>driving force for flow</b>: blood moves from high to low pressure.</li>
<li>As vessels get smaller, <span class="k">resistance rises and pressure falls</span>.</li></ul>
<div class="cmp"><div><h5>Low BP</h5><ul><li>Dizziness, blurred vision, weakness</li><li>Fainting</li></ul></div><div><h5>High BP</h5><ul><li>Headaches, dizziness, blurred vision</li><li>Difficulty breathing, chest pain, nosebleeds</li></ul></div></div>
<p><b>What affects BP:</b> physiological factors (diet, age, biological sex, stress, genetics, sleep, hydration) and circulatory factors (<b>cardiac output</b> and <b>peripheral resistance</b>).</p>
`},
{t:"Pressure along the circulation", lo:[4], y:"H", h:`
<p class="why">Knowing where pressure drops tells you where BP is controlled: the arterioles.</p>
<table class="tbl"><tr><th>Vessel group</th><th>Job</th><th>Share of ~5 L blood</th></tr>
<tr><td>Systemic veins</td><td>Capacitance (store blood)</td><td><span class="k">70%</span></td></tr>
<tr><td>Heart and pulmonary circulation</td><td>Pump and gas exchange</td><td>15%</td></tr>
<tr><td>Systemic arteries</td><td>Distribution</td><td>10%</td></tr>
<tr><td>Capillaries</td><td>Exchange</td><td>5%</td></tr></table>
<ul><li>In the aorta and large arteries pressure swings about <b>120/80</b> with each beat.</li>
<li>The <span class="k">biggest drop is across the arterioles</span>, the resistance vessels; by the capillaries the swing is gone.</li>
<li>Pressure is near <b>0 mmHg at the vena cava</b>.</li></ul>
<table class="tbl"><tr><th>Category (Heart and Stroke, 2022)</th><th>Systolic/diastolic</th></tr>
<tr><td>Low risk</td><td>120/80</td></tr><tr><td>Medium risk</td><td>121-134 / 80-84</td></tr><tr><td>High risk</td><td><span class="k">135+ / 85+</span></td></tr></table>
`},
{t:"Mean arterial pressure: the equations", lo:[5,6], y:"H", h:`
<p class="why">The objectives ask you to calculate MAP and predict how it changes; these three equations are the whole toolkit.</p>
<div class="box"><b>MAP = DP + 1/3 (SP − DP)</b><br>For 120/80: 80 + 1/3 (40) = <span class="k">93 mmHg</span>.</div>
<p>Diastole lasts longer than systole, so MAP sits closer to the diastolic value.</p>
<div class="box"><span class="k">MAP = CO × TPR</span> and <span class="k">CO = HR × SV</span></div>
<ul><li>CO = cardiac output; HR = heart rate; SV = stroke volume; TPR = total peripheral resistance.</li>
<li>TPR depends on vessel diameter: <span class="k">larger diameter, lower resistance</span>; vasoconstriction raises TPR.</li>
<li>So MAP rises if HR, SV or TPR rises, and falls if any of them falls (with the others unchanged).</li></ul>
<p class="small">The slide heading says "Mean Arteriole Pressure"; the term is mean arterial pressure.</p>
`},
{t:"Fast control: baroreflex and sympathetic tone", lo:[1,7,8], y:"H", h:`
<p class="why">This is how BP is held steady from second to second, for example when you stand up.</p>
<ol class="steps"><li><b>Baroreceptors</b> (stretch sensors) in the <span class="k">aortic arch and carotid sinus</span> sense pressure.</li>
<li>They signal the brain (cardiovascular centres).</li>
<li>The brain changes <b>HR</b> (and contractility) and <b>TPR</b> through the autonomic nervous system to bring MAP back.</li></ol>
<table class="tbl"><tr><th>Sympathetic firing to arterioles</th><th>Vessel</th><th>Effect</th></tr>
<tr><td>About 1 action potential/s (normal tone)</td><td>Partly constricted</td><td>Normal TPR and MAP</td></tr>
<tr><td>About 10 AP/s</td><td>Constricted</td><td><span class="k">↑ TPR, ↑ MAP</span></td></tr>
<tr><td>0 AP/s</td><td>Dilated</td><td><span class="k">↓ TPR, ↓ MAP</span></td></tr></table>
<p>Because arterioles carry a resting <b>sympathetic tone</b>, the same nerve can both <span class="k">constrict (more firing) and dilate (less firing)</span> them.</p>
`},
{t:"Hormones that squeeze and relax vessels", lo:[1,2,8], y:"H", h:`
<p class="why">Fight or flight shows why epinephrine can raise BP overall while increasing flow to muscle.</p>
<div class="cmp"><div><h5>Vasoconstrictors</h5><ul><li><span class="k">Epinephrine on α receptors</span></li><li><b>Angiotensin II</b>: the slide's "most potent vasoconstrictor"; stimulated by low BP and low Na+; also triggers thirst</li><li><b>Vasopressin (ADH)</b>: made in the hypothalamus; constricts at high concentrations</li></ul></div><div><h5>Vasodilators</h5><ul><li><span class="k">Epinephrine on β2 receptors</span> in skeletal muscle, heart and liver</li><li><b>ANF (atrial natriuretic factor)</b>: released by atrial stretch</li></ul></div></div>
<div class="case"><b>Fight or flight:</b> sympathetic activation → adrenal medulla releases epinephrine → α constriction in most beds, β2 dilation in muscle, heart and liver; plus ↑ HR and ↑ SV → <span class="k">↑ CO → ↑ MAP</span>.</div>
<p>Summary slide: normal resting BP 120/80; vasoconstriction raises TPR and MAP; BP is set by the <span class="k">autonomic nervous system and hormones</span>.</p>
`}],
rr:["BP = pressure on vessel walls; usually systemic arterial pressure in the left arm; the driving force for flow.","Smaller vessels: more resistance, less pressure; biggest drop is across the arterioles (resistance vessels).","Blood volume: veins 70% (capacitance), heart and lungs 15%, arteries 10% (distribution), capillaries 5% (exchange).","Heart and Stroke 2022: low risk 120/80; medium 121-134/80-84; high 135+/85+.","MAP = DP + 1/3(SP − DP); 120/80 gives 93 mmHg.","MAP = CO × TPR; CO = HR × SV; larger vessel diameter means lower TPR.","Baroreceptors in the aortic arch and carotid sinus → brain → change HR and TPR.","Sympathetic tone ~1 AP/s; 10 AP/s constricts (↑TPR, ↑MAP); 0 AP/s dilates (↓TPR, ↓MAP).","Constrictors: epinephrine (α), angiotensin II, vasopressin. Dilators: epinephrine (β2: muscle, heart, liver), ANF.","Fight or flight: epinephrine plus ↑HR and ↑SV → ↑CO → ↑MAP."],
cards:[["Define blood pressure.","The pressure of blood on the vessel walls; usually systemic arterial pressure measured in the large arteries of the left arm."],["What two circulatory factors determine BP?","Cardiac output and peripheral resistance."],["Name four physiological factors that affect BP.","Any four of: diet, age, biological sex, stress, genetics, sleep, hydration."],["Where in the circulation is the largest pressure drop?","Across the arterioles (resistance vessels)."],["Which vessels hold most of the blood volume?","Systemic veins, about 70% (capacitance vessels)."],["What share of blood is in the capillaries?","About 5%."],["Approximate pressure at the vena cava?","Near 0 mmHg."],["Formula for MAP from SP and DP?","MAP = DP + 1/3 (SP − DP)."],["Calculate MAP for 120/80.","80 + 1/3 × 40 = 93 mmHg."],["MAP in terms of flow and resistance?","MAP = CO × TPR."],["Cardiac output formula?","CO = HR × SV."],["How does vessel diameter affect TPR?","Larger diameter, lower resistance."],["Where are the baroreceptors?","Aortic arch and carotid sinus."],["What does the brain adjust in the baroreflex?","Heart rate (and contractility) and total peripheral resistance."],["What is normal sympathetic tone to arterioles?","About 1 action potential per second."],["Effect of 10 AP/s sympathetic firing on MAP?","Vasoconstriction, ↑TPR, ↑MAP."],["How can sympathetic nerves dilate arterioles?","By firing less than the resting tone (down to 0 AP/s), letting the vessel relax."],["Epinephrine on α vs β2 receptors?","α: vasoconstriction in most beds. β2: vasodilation in skeletal muscle, heart and liver."],["Which hormone does the slide call the most potent vasoconstrictor?","Angiotensin II."],["Where is vasopressin made?","In the hypothalamus (released from the posterior pituitary)."],["What releases ANF and what does it do to vessels?","Atrial stretch; it dilates vessels."],["Home BP of 138/88: which Heart and Stroke category?","High risk (135+/85+)."]]},

{id:"w5-systems", title:"Body Systems Integration", who:"Charys Martin", y:2, mins:11,
big:"The cardiovascular system is the delivery service for every other system: it brings oxygen and nutrients, takes away waste, carries hormones, and relies on the lymphatics, liver, kidney and spleen to return fluid, process blood and recycle old red cells.",
los:["Relate clinical findings with risk factors and their complications in preparation for an adult periodic health encounter","Describe the integration between the cardiovascular system and all other body systems"],
secs:[
{t:"Vessel walls and capillaries", lo:[2], y:"H", h:`
<p class="why">The layers explain how vessels constrict, why arteries are thicker, and where atherosclerosis (lecture 5) starts: the intima.</p>
<table class="tbl"><tr><th>Layer</th><th>Made of</th><th>Job</th></tr>
<tr><td><b>Tunica intima</b></td><td>Endothelium (simple squamous)</td><td>Smooth, low-friction lining</td></tr>
<tr><td><b>Tunica media</b></td><td><span class="k">Circular smooth muscle</span> plus elastin and collagen</td><td>Contraction = vasoconstriction; <span class="k">thicker in arteries</span> (higher pressure)</td></tr>
<tr><td><b>Tunica externa</b></td><td>Connective tissue, longitudinal collagen and elastin</td><td>Protects and anchors</td></tr></table>
<p><b>Capillaries</b> are so narrow that red cells pass in single file; here O2 and nutrients leave the blood and CO2 and waste enter it.</p>
<p class="small">The vessel diagram (slide 4) labels the tunica externa "Smooth Muscle"; the lecture notes describe it as connective tissue, which is correct.</p>
`},
{t:"Pulmonary and coronary circuits", lo:[2], y:"M", h:`
<p class="why">Coronary blockage is the MI you will screen risk factors for at every periodic health encounter.</p>
<p><b>Pulmonary circuit:</b> venae cavae → right atrium → right ventricle → pulmonary trunk and arteries → alveolar capillaries (gas exchange) → pulmonary veins → left atrium.</p>
<p><b>Coronary circuit:</b> about <span class="k">5% of cardiac output</span> leaves the aorta through the coronary arteries, feeds the heart muscle, then drains through coronary veins into the <b>coronary sinus → right atrium</b>.</p>
<div class="warn">Clinical link: <span class="k">atherosclerotic occlusion of a coronary artery causes myocardial infarction (MI)</span>.</div>
`},
{t:"Muscle, lymph and edema", lo:[1,2], y:"H", h:`
<p class="why">Lymph return is what keeps plasma proteins (and so blood volume) in the vessels; when it fails you see edema.</p>
<p><b>Muscle:</b> capillaries deliver O2 and nutrients and pick up CO2 and wastes; the liver processes the wastes of muscle metabolism.</p>
<p><b>Lymphatics:</b></p>
<ul><li>Fluid filters out of capillaries into the tissues; the excess is collected as <b>lymph</b>.</li>
<li>Lymph returns <span class="k">leaked proteins</span>, which keep up oncotic pressure. Without this return the cardiovascular system would collapse.</li>
<li>Path: afferent vessels → lymph node sinuses (macrophages filter) → efferent vessels → trunks → <b>cisterna chyli</b> → <b>thoracic duct</b>.</li>
<li>The <span class="k">thoracic duct drains about 3/4 of the body</span> (left head, neck and thorax, left arm, everything below the diaphragm) into the junction of the left subclavian and internal jugular veins.</li>
<li>The <b>right lymphatic duct</b> drains the right head, neck, thorax and right arm.</li>
<li><span class="k">Blocked lymph causes edema</span>.</li></ul>
`},
{t:"Gut, liver and the portal system", lo:[2], y:"M", h:`
<p class="why">Everything absorbed from the gut passes the liver first, which is why the liver detoxifies drugs before they reach the rest of the body.</p>
<ol class="steps"><li>The abdominal aorta supplies the gut; mucosal capillaries absorb nutrients.</li>
<li><span class="k">All venous drainage of the gut goes to the hepatic portal system</span> and into the liver.</li>
<li>The liver processes the blood, then it leaves by the IVC.</li></ol>
<p><b>Liver jobs:</b> glucose to glycogen; processing fats and amino acids; storing vitamins; <b>detoxifying poisons and drugs</b>; making blood proteins; processing byproducts of muscle metabolism; making bile to emulsify fats.</p>
<p class="small">Unlike most organs, the gut's arterial supply and venous drainage are not paired: arteries come from the aorta but veins go to the liver.</p>
`},
{t:"Kidney, endocrine glands and spleen", lo:[2], y:"M", h:`
<p class="why">Filtration pressure in the nephron is why high BP damages the kidney, a key end organ you check with creatinine.</p>
<ul><li><b>Nephron:</b> renal corpuscle (porous <b>glomerulus</b> in the glomerular capsule) + tubule (PCT → loop of Henle → DCT → collecting duct).</li>
<li>The <span class="k">afferent arteriole is wider than the efferent</span>, so pressure builds in the glomerulus and pushes out filtrate.</li>
<li>About <b>1 L of filtrate every 8 minutes</b>; <span class="k">only 1% becomes urine</span>. The other 99% is reabsorbed into low-pressure, porous <b>peritubular capillaries</b> that arise from the efferent arteriole. Secretion adds wastes.</li>
<li>Urine: collecting ducts → ureter → bladder.</li></ul>
<p><b>Endocrine:</b> glands are richly vascular (cells in clusters or cords); hormones enter capillaries and travel everywhere. Slower than nerves.</p>
<p><b>Spleen:</b> red cells live <span class="k">100-120 days</span>. In the <b>red pulp</b> (venous sinuses) macrophages eat aged or defective red cells; the <b>white pulp</b> mounts immune responses to bloodborne antigens.</p>
`}],
rr:["Intima = endothelium; media = circular smooth muscle (thicker in arteries); externa = connective tissue.","Capillaries pass red cells single file; O2 and nutrients out, CO2 and waste in.","Coronary flow ≈ 5% of CO; coronary sinus drains to the right atrium; occlusion causes MI.","Lymph returns leaked proteins to keep oncotic pressure; blocked lymph causes edema.","Thoracic duct drains 3/4 of the body into the left subclavian/internal jugular junction; right lymphatic duct drains right upper quadrant.","All gut venous blood goes through the portal system to the liver before the IVC.","Liver: glycogen, fat and amino acid processing, vitamin storage, detox, blood proteins, bile.","Afferent arteriole wider than efferent builds glomerular pressure; 1 L filtrate per 8 min, 1% becomes urine.","Peritubular capillaries arise from the efferent arteriole and take back 99% of filtrate.","Red cells live 100-120 days; red pulp macrophages remove old cells; white pulp is immune."],
cards:[["Three layers of a vessel wall?","Tunica intima, tunica media, tunica externa."],["What lines the tunica intima?","Endothelium (simple squamous epithelium)."],["Which layer constricts a vessel?","Tunica media (circular smooth muscle)."],["Why is the media thicker in arteries?","They carry blood at higher pressure."],["What is the tunica externa made of?","Connective tissue with longitudinal collagen and elastin."],["What error is on the vessel diagram slide?","It labels the tunica externa as smooth muscle; it is connective tissue."],["What fraction of cardiac output feeds the heart muscle?","About 5%."],["Where does coronary venous blood drain?","Coronary sinus → right atrium."],["Clinical result of coronary artery occlusion?","Myocardial infarction."],["Why must lymph return leaked proteins?","To keep plasma oncotic pressure; without it the cardiovascular system would collapse."],["Path of lymph from tissue to blood?","Afferent vessels → node sinuses → efferent vessels → trunks → cisterna chyli → thoracic duct → veins."],["How much of the body does the thoracic duct drain?","About three quarters: left head, neck and thorax, left arm, and everything below the diaphragm."],["What does the right lymphatic duct drain?","Right head, neck, thorax and right upper limb."],["Where does the thoracic duct empty?","At the junction of the left subclavian and left internal jugular veins."],["What happens if lymph flow is blocked?","Edema."],["Where does all gut venous blood go first?","Hepatic portal system → liver."],["Name four liver functions.","Any four: glucose to glycogen, fat and amino acid processing, vitamin storage, detox of drugs and poisons, blood proteins, bile production."],["Why does filtrate form in the glomerulus?","The afferent arteriole is wider than the efferent, so pressure builds."],["How much filtrate becomes urine?","About 1%; 99% is reabsorbed."],["Where do peritubular capillaries come from?","The efferent arteriole."],["Order of the renal tubule?","PCT → loop of Henle → DCT → collecting duct."],["Red cell lifespan?","100-120 days."],["What happens in the spleen's red pulp?","Macrophages remove aged or defective red cells."],["What does the white pulp do?","Immune removal of bloodborne antigens."]]},

{id:"w5-nervous", title:"Introduction to the Nervous System", who:"Charys Martin", y:3, mins:14,
big:"Spinal nerves carry somatic and autonomic fibres; the sympathetic system leaves the cord only at T1-L2 and reaches every target by four pathways, the parasympathetic leaves only from the brainstem and S2-S4, and visceral pain rides back along these paths, which is why it is felt as referred pain on the body wall.",
los:["Relate clinical findings with risk factors and their complications in preparation for an adult periodic health encounter","Compare the structure and function of the central and peripheral nervous systems","Describe the general organization and pathways of the somatic and autonomic nervous system","Describe the importance of understanding referred pain and outline the general pathway of visceral afferents"],
secs:[
{t:"CNS, PNS and the spinal nerve", lo:[2], y:"H", h:`
<p class="why">Every pathway in this lecture runs through the same spinal nerve anatomy, so get this picture first.</p>
<ul><li><b>CNS</b> = brain and spinal cord. <b>PNS</b> = <span class="k">12 pairs of cranial nerves and 31 pairs of spinal nerves</span>.</li>
<li><b>Ventral root:</b> motor fibres from cell bodies in the ventral horn.</li>
<li><b>Dorsal root:</b> sensory fibres with cell bodies in the <b>dorsal root ganglion (DRG)</b>, entering the dorsal horn.</li>
<li>The roots join into a <span class="k">mixed spinal nerve</span> (motor + sensory).</li>
<li>It splits into a smaller <b>dorsal ramus</b> (skin of the back and deep back muscles, in a dermatomal pattern) and a larger <b>ventral ramus</b> (limbs and the rest of the trunk; forms the plexuses).</li>
<li>The <b>intermediolateral (lateral) horn</b> holds the cell bodies of pre-synaptic sympathetic neurons.</li></ul>
`},
{t:"The somatic division and reflexes", lo:[2,3], y:"M", h:`
<p class="why">Dermatomes and myotomes are how you localise a nerve problem on exam, and the reflex arc explains why reflexes work without the brain.</p>
<ul><li>Somatic fibres run in <b>all spinal nerves and some cranial nerves</b>; mostly <b>voluntary</b>.</li>
<li><b>General sensory:</b> pain, temperature, touch, pressure and proprioception from the body wall and limbs.</li>
<li><b>General motor:</b> to skeletal muscle.</li>
<li><b>Dermatome</b> = skin area supplied by one spinal nerve; <b>myotome</b> = muscles supplied by one spinal nerve.</li></ul>
<div class="box"><b>Reflex arc:</b> sensory neuron → (directly, or through an interneuron) → ventral horn motor neuron → muscle. It <span class="k">bypasses the brain</span>.</div>
`},
{t:"Sympathetic division: four pathways", lo:[3], y:"H", h:`
<p class="why">The four pathways explain how fibres that leave only T1-L2 still reach the head, limbs and gut.</p>
<p><b>Sympathetic = thoracolumbar (T1-L2/L3), fight or flight:</b> dilates pupils, ↑ heart rate and force, dilates bronchioles, dilates vessels to skeletal muscle, constricts vessels to the gut, ↓ peristalsis, sweating.</p>
<ul><li>Two neurons: <span class="k">short pre-synaptic</span> (cell body in the lateral horn) and <span class="k">long post-synaptic</span>.</li>
<li>Pre-synaptic fibres enter the chain by <b>white rami communicantes</b> (only at <span class="k">T1-L2/3</span>); post-synaptic fibres rejoin spinal nerves by <b>grey rami</b> (at every level).</li>
<li>Cervical chain: superior, middle and inferior cervical ganglia; inferior cervical + T1 = <span class="k">stellate ganglion</span>.</li></ul>
<table class="tbl"><tr><th>Pathway</th><th>Target</th><th>Where it synapses</th></tr>
<tr><td>1</td><td>Body wall (T1-L2/3): vasomotion, sweating, goosebumps</td><td>Chain, same level</td></tr>
<tr><td>2</td><td>Head and limbs</td><td>Chain, after travelling up or down (head: superior cervical ganglion)</td></tr>
<tr><td>3</td><td>Thoracic viscera</td><td>Chain; post-synaptic <b>cardiopulmonary splanchnics</b> (T1-4) to plexuses</td></tr>
<tr><td>4</td><td>Abdominopelvic viscera</td><td><span class="k">Passes through the chain without synapsing</span>; pre-synaptic splanchnics (T5-L2/3) synapse in ganglia near the target</td></tr></table>
`},
{t:"Parasympathetic division", lo:[3], y:"M", h:`
<p class="why">The parasympathetic system has no fibres in spinal nerves, which is why skin and limbs get only sympathetic supply.</p>
<p><b>Craniosacral, rest and digest:</b> lacrimation, salivation, urination, digestion, defecation, sexual arousal.</p>
<ul><li><span class="k">Long pre-synaptic, short post-synaptic</span> fibres (ganglia near or in the target).</li>
<li><b>Cranial:</b> CN III, VII and IX → four head ganglia (ciliary, pterygopalatine, otic, submandibular); post-synaptic fibres hitch a ride on branches of CN V.</li>
<li><b>Vagus (CN X):</b> from the medulla to ganglia in plexuses next to thoracic and abdominal viscera.</li>
<li><b>Pelvic splanchnics (S2-S4):</b> to the distal abdominal and pelvic viscera.</li>
<li><span class="k">No parasympathetic fibres in spinal nerves</span>, so none to skin or limbs.</li></ul>
<div class="cmp"><div><h5>Sympathetic</h5><ul><li>T1-L2/3</li><li>Short pre, long post</li><li>Fight or flight</li></ul></div><div><h5>Parasympathetic</h5><ul><li>CN III, VII, IX, X and S2-S4</li><li>Long pre, short post</li><li>Rest and digest</li></ul></div></div>
`},
{t:"Visceral afferents and referred pain", lo:[1,4], y:"H", h:`
<p class="why">Referred pain is how a kidney stone presents as flank-to-groin pain or uterine pain as low back pain; the objectives name it directly.</p>
<ol class="steps"><li>Visceral pain fibres travel <span class="k">backwards along the sympathetic route</span>: organ → splanchnic nerve → through the chain (no synapse) → white ramus → spinal nerve.</li>
<li>Cell body in the <b>DRG</b>; the fibre synapses on a second-order neuron in the dorsal horn, which goes to the brain.</li>
<li>The brain <span class="k">misreads the signal as body wall pain</span> from the dermatomes of the same spinal levels. Example: kidney (T10-L1) pain is felt over the T10-L1 skin.</li></ol>
<div class="box"><b>Pelvic pain line</b> = lower limit of the peritoneum.<br>Above it: pain follows <b>sympathetics</b> to T11/12-L2 (uterus: T11-12).<br>Below it: pain follows <b>parasympathetics</b> to <span class="k">S2-S4</span> (cervix, upper vagina).</div>
<p>Summary: visceral afferents mostly follow the sympathetic path, except below the pelvic pain line.</p>
<p class="small">The pelvic pain line slide gives T11/12-L2 for the sympathetic levels; the next slide gives T11-12 for the uterus.</p>
`}],
rr:["CNS = brain + cord; PNS = 12 cranial + 31 spinal nerve pairs.","Ventral root = motor (ventral horn); dorsal root = sensory (cell body in DRG); together = mixed spinal nerve.","Dorsal ramus: back skin and deep back muscles; ventral ramus: limbs and rest of trunk, forms plexuses.","Reflex arc: sensory → (interneuron) → ventral horn motor neuron; bypasses the brain.","Sympathetic: T1-L2/3, short pre / long post; white rami only T1-L2/3, grey rami at all levels.","Sympathetic pathways: 1 body wall, 2 head and limbs (up or down the chain), 3 thorax (cardiopulmonary splanchnics), 4 abdomen and pelvis (pre-synaptic splanchnics, no chain synapse).","Stellate ganglion = inferior cervical + T1 ganglion.","Parasympathetic: CN III, VII, IX, X + S2-S4; long pre / short post; none in spinal nerves, so none to skin or limbs.","Visceral pain runs back along the sympathetic path to the DRG; felt in the matching dermatomes (kidney T10-L1).","Pelvic pain line (lower edge of peritoneum): above → sympathetic T11/12-L2; below → parasympathetic S2-S4."],
cards:[["What makes up the PNS?","12 pairs of cranial nerves and 31 pairs of spinal nerves."],["Where are the cell bodies of sensory fibres in a spinal nerve?","In the dorsal root ganglion (DRG)."],["What does the ventral root carry?","Motor fibres from the ventral horn."],["What is a mixed spinal nerve?","The joined dorsal and ventral roots, carrying both sensory and motor fibres."],["What does a dorsal ramus supply?","Skin of the back and deep back muscles."],["What does a ventral ramus supply?","The limbs and the rest of the trunk; ventral rami form plexuses."],["Where are pre-synaptic sympathetic cell bodies?","In the intermediolateral (lateral) horn of T1-L2/3."],["Define dermatome.","The area of skin supplied by one spinal nerve."],["Why does a reflex not need the brain?","The sensory neuron synapses (directly or via an interneuron) on the ventral horn motor neuron in the cord."],["Sympathetic fibre lengths?","Short pre-synaptic, long post-synaptic."],["At which levels are white rami found?","Only T1-L2/3."],["At which levels are grey rami found?","At every spinal level."],["What is the stellate ganglion?","The fused inferior cervical ganglion and first thoracic ganglion."],["Sympathetic pathway to the head: where is the synapse?","Superior cervical ganglion, after ascending the chain."],["Which sympathetic pathway does not synapse in the chain?","Pathway 4 (abdominopelvic viscera): pre-synaptic splanchnics synapse in ganglia near the target."],["What carries sympathetic fibres to the heart and lungs?","Post-synaptic cardiopulmonary splanchnic nerves (T1-4)."],["Parasympathetic outflow levels?","Cranial nerves III, VII, IX, X and sacral S2-S4."],["Parasympathetic fibre lengths?","Long pre-synaptic, short post-synaptic."],["Name the four parasympathetic ganglia of the head.","Ciliary, pterygopalatine, otic, submandibular."],["Why do skin and limbs get no parasympathetic supply?","There are no parasympathetic fibres in spinal nerves."],["Which nerves supply parasympathetics to the pelvic viscera?","Pelvic splanchnic nerves (S2-S4)."],["Path of visceral pain fibres?","Retrograde along the sympathetic route: splanchnic → chain (no synapse) → white ramus → DRG → dorsal horn."],["Why is visceral pain referred?","The brain misinterprets it as body wall pain from the dermatomes of the same spinal levels."],["Kidney pain is referred to which levels?","T10-L1."],["What is the pelvic pain line?","The lower limit of the peritoneum; above it pain follows sympathetics, below it parasympathetics."],["Pain from the cervix travels to which levels?","S2-S4 (parasympathetic path)."]]}
]},
{name:"2 · Cell injury, inflammation and repair", lectures:[
{id:"w5-injury", title:"Cellular Stress, Inflammation and Repair", who:"Joanna Walsh", y:3, mins:15,
big:"Cells first adapt to stress; if they cannot, they are injured, reversibly or to the point of necrosis or apoptosis, and the body answers with inflammation, then heals by regeneration if the tissue can divide and the scaffold survives, or by scar if not; the same response to injury in the vessel wall builds atherosclerosis.",
los:["Describe the different mechanisms of cellular responses to injury and potential end-organ effects","Outline the basic components of the inflammatory response and explain clinical manifestations of localized inflammation","Contrast regeneration and repair"],
secs:[
{t:"Adaptation, injury and death: the big map", lo:[1], y:"H", h:`
<p class="why">This one flowchart organises the whole lecture: every later term fits into one of its boxes.</p>
<ul><li>A <b>normal cell</b> keeps homeostasis.</li>
<li>Under <b>stress</b> it <span class="k">adapts</span> (reversible change in size, number, phenotype, metabolism or function).</li>
<li>An <b>injurious stimulus</b>, or failure to adapt, causes <b>cell injury</b>.</li>
<li>Mild, transient injury is <span class="k">reversible</span>: the cell returns to normal.</li>
<li>Severe, progressive injury is <span class="k">irreversible</span> and ends in <b>cell death</b>: <b>necrosis</b> or <b>apoptosis</b>.</li></ul>
`},
{t:"Cell cycle, stem cells and adaptations", lo:[1], y:"H", h:`
<p class="why">Whether a cell can divide decides both how it adapts (hypertrophy vs hyperplasia) and whether the tissue can regenerate later.</p>
<ul><li><b>Cyclins and CDKs</b> drive the cell cycle; <b>CDK inhibitors</b> brake it at the G1/S and G2/M checkpoints.</li>
<li><b>Continuously dividing:</b> epidermis, GI lining. <b>Resting in G0 but able to divide:</b> hepatocytes. <b>Non-dividing:</b> <span class="k">neurons and cardiac myocytes</span>.</li>
<li><b>Warburg effect:</b> proliferating cells boost glucose and glutamine uptake and glycolysis; in cancer it is fixed. <span class="k">PET with 18F-FDG</span> exploits it.</li>
<li><b>Stem cells</b> self-renew and divide asymmetrically. Embryonic stem cells (inner cell mass) are totipotent and nearly limitless; tissue stem cells make only their own tissue.</li></ul>
<table class="tbl"><tr><th>Adaptation</th><th>Slide example</th></tr>
<tr><td><b>Hypertrophy</b> (bigger cells)</td><td>Left ventricle thickens with hypertension</td></tr>
<tr><td><b>Hyperplasia</b> (more cells)</td><td>Liver regrows after donation; endometrium thickens with high estrogen at BMI 40</td></tr>
<tr><td><b>Atrophy</b> (smaller cells)</td><td>Leg thinner after a cast</td></tr>
<tr><td><b>Metaplasia</b> (<span class="k">one cell type replaced by another</span>)</td><td>Smoker's bronchus: columnar → squamous</td></tr></table>
`},
{t:"Causes and mechanisms of injury", lo:[1], y:"M", h:`
<p class="why">The causes list is your differential for "why did these cells die?"; the mechanisms explain what is happening inside.</p>
<div class="cmp"><div><h5>Causes</h5><ul><li><b>Hypoxia</b></li><li>Physical agents: trauma, temperature, radiation</li><li>Chemicals and drugs</li><li>Infectious agents</li><li>Immunologic reactions</li><li>Genetic derangements</li><li>Nutritional imbalance: protein-calorie deficiency (famine, anorexia) or excess (cholesterol)</li></ul></div><div><h5>Mechanisms</h5><ul><li>Mitochondrial damage</li><li>Ca2+ entry into the cell</li><li>Membrane damage (plasma and lysosomal)</li><li>Protein misfolding and DNA damage → pro-apoptotic proteins switch on</li></ul></div></div>
<p>If a cell with damaged DNA does not die by apoptosis, <span class="k">cancer may follow</span>.</p>
`},
{t:"Necrosis vs apoptosis", lo:[1], y:"H", h:`
<p class="why">The two kinds of death look and behave differently: one causes inflammation and leaks enzymes you can measure, the other is quiet.</p>
<div class="cmp"><div><h5>Necrosis</h5><ul><li>Always pathologic</li><li><span class="k">Membrane integrity lost</span>; contents leak</li><li>Enzymatic digestion of the cell</li><li><span class="k">Inflammation</span> in the surrounding tissue</li></ul></div><div><h5>Apoptosis</h5><ul><li>Programmed, regulated "cell suicide"</li><li>Own enzymes break down DNA and proteins</li><li>Fragments eaten before they leak</li><li><span class="k">No inflammation</span>; often physiologic, sometimes pathologic (DNA damage)</li></ul></div></div>
<div class="case"><b>MI case:</b> cardiac enzymes leak into the blood quickly, but digestion and the host response take hours. A patient who dies soon after an MI has abnormal labs but little to see at autopsy.</div>
`},
{t:"Acute inflammation: the 5 Rs and cardinal signs", lo:[2], y:"H", h:`
<p class="why">The objectives ask for the components and the clinical signs; the 5 Rs and the Latin signs are the expected answer.</p>
<p><b>Inflammation</b> is a protective host response to infection and tissue damage. Main players: <b>blood vessels and leukocytes</b>, coordinated by cells, cytokines and other mediators.</p>
<ol class="steps"><li><b>Recognition</b> of the offending agent</li><li><b>Recruitment</b> of leukocytes and plasma proteins</li><li><b>Removal</b> of the agent</li><li><b>Regulation</b> (control) of the response</li><li><b>Resolution</b> (repair)</li></ol>
<p><b>Vessel changes:</b> dilation (flow slows), <span class="k">increased permeability</span>, adhesion molecules on endothelium. Histamine makes endothelial cells retract (fast, minutes); burns and toxins injure them directly (lasts hours to days). Leukocytes then leave the vessel and ingest microbes and debris.</p>
<table class="tbl"><tr><th>Sign</th><th>Meaning</th></tr>
<tr><td>Rubor</td><td>Redness (may not show on darker skin: look for a congested look or other discolouration)</td></tr>
<tr><td>Calor</td><td>Heat</td></tr><tr><td>Dolor</td><td>Pain</td></tr>
<tr><td>Tumor</td><td>Swelling: protein-rich fluid, or an abscess (neutrophils, liquefied debris, edema fluid)</td></tr>
<tr><td><span class="k">Functio laesa</span></td><td>Loss of function (added by Virchow to Celsus's four)</td></tr></table>
<ul><li>Harm comes when inflammation is <b>misdirected</b> (autoimmunity), <b>exaggerated</b> (allergy) or <b>uncontrolled</b> (anaphylaxis).</li>
<li>It switches off because mediators are made only while the stimulus lasts and are short-lived, neutrophils die by apoptosis within hours, and anti-inflammatory mediators are released.</li></ul>
`},
{t:"Regeneration vs scar", lo:[3], y:"H", h:`
<p class="why">"Contrast regeneration and repair" is an objective; the deciding questions are whether the cells can divide and whether the scaffold survived.</p>
<div class="cmp"><div><h5>Regeneration</h5><ul><li>Tissue with <b>labile or stable</b> cells, injury not too severe</li><li>Constant in skin and gut; G0 cells (liver) re-enter the cycle</li><li>Growth factors from macrophages, epithelial and stromal cells; quiescent stem cells divide</li><li><span class="k">Normal structure and function restored</span></li></ul></div><div><h5>Repair (scar)</h5><ul><li>Non-dividing (permanent) cells, e.g. <b>cardiac myocytes</b>, always scar</li><li>Or severe damage to the supporting structure</li><li>Gives stability but <span class="k">never normal function</span></li></ul></div></div>
<p>Slide quiz: can it regenerate? Endometrium yes; liver yes; brain no.</p>
<p><b>Scar in 3 steps:</b> (1) <span class="k">angiogenesis</span>; (2) <span class="k">granulation tissue</span> (new leaky capillaries, leukocytes, loose matrix, proliferating fibroblasts); (3) remodelling of connective tissue into a stable fibrous scar.</p>
<p><b>Things that impair repair:</b> infection, diabetes, poor nutrition (vitamin C deficiency), glucocorticoids (less inflammation and fibrosis), poor blood supply, mechanical stress (pressure, torsion), foreign bodies, and the type, extent and location of the injury. The tissue must be viable.</p>
`},
{t:"Endothelium, hypertension and atherosclerosis", lo:[1,2,3], y:"H", h:`
<p class="why">Atherosclerosis is injury, inflammation and repair happening in the artery wall; it is why you screen BP and lipids in every well adult.</p>
<ul><li>Normal endothelium is <b>non-thrombogenic</b> and controls vessel tone (NO relaxes, endothelin contracts) and smooth muscle growth.</li>
<li><b>Activated or dysfunctional</b> endothelium is pro-inflammatory and prothrombotic: adhesion molecules, cytokines, growth factors, pro- and anticoagulants.</li>
<li>Activators: cytokines, bacterial products, <span class="k">hemodynamic stress and lipids</span>, AGEs (diabetes), viruses, complement, hypoxia.</li>
<li>Vessel injury → smooth muscle cells migrate into the intima, divide and lay down matrix → <b>intimal thickening (neointima)</b> → stenosis and less flow.</li></ul>
<p><b>Hypertension</b> is mostly essential (idiopathic, multifactorial); its stress on the endothelium speeds plaque (MI), weakens large artery walls (aortic dissection, cerebral hemorrhage) and thickens small vessels (kidney scarring). Complications: atherosclerosis, cardiac hypertrophy and heart failure, multi-infarct dementia, aortic dissection, renal failure.</p>
<p><b>Atherosclerosis</b> is a response to endothelial dysfunction; the <span class="k">two most important causes are hemodynamic disturbance and hypercholesterolemia</span>.</p>
<ol class="steps"><li>Chronic endothelial injury (hyperlipidemia, hypertension, smoking, homocysteine, toxins, viruses, immune reactions)</li><li>Dysfunction: permeability ↑, monocytes and platelets adhere</li><li>Monocytes become macrophages and <b>foam cells</b>; smooth muscle cells recruited</li><li><b>Fatty streak</b></li><li><b>Fibrofatty atheroma</b>: smooth muscle, collagen, lipid, T cells</li></ol>
<p><b>Plaque complications:</b> rupture or erosion → thrombosis and occlusion; hemorrhage into the plaque; atheroembolism; aneurysm. <b>Clinical results:</b> <span class="k">MI, stroke, aortic aneurysm, peripheral vascular disease</span>.</p>
`}],
rr:["Stress → adaptation; injury → reversible (mild) or irreversible (severe) → necrosis or apoptosis.","Adaptations: hypertrophy (LVH), hyperplasia (liver regrowth, estrogen endometrium), atrophy (cast), metaplasia (smoker's bronchus).","Neurons and cardiac myocytes do not divide; hepatocytes sit in G0; skin and gut divide constantly.","Warburg effect (more glycolysis) is fixed in cancer and seen on FDG-PET.","Necrosis: membrane lost, leakage, inflammation. Apoptosis: programmed, no leakage, no inflammation.","Inflammation 5 Rs: recognition, recruitment, removal, regulation, resolution.","Cardinal signs: rubor, calor, dolor, tumor, functio laesa; redness may not show on darker skin.","Regeneration needs dividing cells and an intact scaffold; permanent cells always scar.","Scar: angiogenesis → granulation tissue → remodelling to fibrous scar.","Atherosclerosis: endothelial dysfunction (hemodynamics, cholesterol) → foam cells → fatty streak → fibrofatty atheroma → MI, stroke, aneurysm, PVD."],
cards:[["What happens when a cell cannot adapt to stress?","It is injured (reversibly if mild, irreversibly if severe)."],["Two outcomes of irreversible injury?","Necrosis or apoptosis."],["Which cells cannot divide?","Neurons and cardiac myocytes."],["Where do hepatocytes sit in the cell cycle?","In G0 (resting, but can re-enter)."],["What drives and what brakes the cell cycle?","Cyclins and CDKs drive it; CDK inhibitors brake it at G1/S and G2/M."],["Which imaging uses the Warburg effect?","PET with 18F-FDG."],["Liver regrowing after living donation is what adaptation?","Hyperplasia."],["Leg muscle shrinking in a cast?","Atrophy."],["LV thickening with hypertension?","Hypertrophy."],["Squamous cells in a smoker's bronchus?","Metaplasia."],["Endometrial thickening with high estrogen at BMI 40?","Hyperplasia."],["Name four mechanisms of cell injury.","Mitochondrial damage, Ca2+ entry, membrane damage, protein misfolding or DNA damage."],["Necrosis vs apoptosis: which causes inflammation?","Necrosis (contents leak). Apoptosis does not."],["Why can someone who dies soon after an MI have abnormal labs but a normal-looking heart at autopsy?","Enzymes leak quickly, but digestion and the host response take hours to become visible."],["List the 5 Rs of inflammation.","Recognition, recruitment, removal, regulation, resolution."],["Main players in acute inflammation?","Blood vessels and leukocytes."],["What do vessels do in acute inflammation?","Dilate, become more permeable, express adhesion molecules."],["Histamine-induced leak vs endothelial injury: time course?","Histamine retraction: fast, minutes. Direct injury (burns, toxins): hours to days."],["The five cardinal signs?","Rubor, calor, dolor, tumor, functio laesa."],["Why can rubor be missed?","It may not be visible on darker skin."],["Three ways inflammation causes harm?","Misdirected (autoimmune), exaggerated (allergy), uncontrolled (anaphylaxis)."],["Why does acute inflammation stop?","Mediators are short-lived and made only while the stimulus lasts; neutrophils die by apoptosis; anti-inflammatory mediators are released."],["Regeneration vs repair: key difference?","Regeneration restores normal tissue; repair lays down a scar that never functions normally."],["Can the brain regenerate after injury?","No (slide quiz); damage heals by scar."],["Three steps of scar formation?","Angiogenesis, granulation tissue, connective tissue remodelling."],["What is granulation tissue?","New thin capillaries, leukocytes, loose matrix and proliferating fibroblasts."],["Name four factors that impair repair.","Any four: infection, diabetes, poor nutrition (vitamin C), glucocorticoids, poor blood supply, mechanical stress, foreign bodies."],["Two most important causes of atherosclerosis?","Hemodynamic disturbance and hypercholesterolemia."],["Sequence from injury to atheroma?","Endothelial dysfunction → monocyte adhesion → macrophages and foam cells → smooth muscle recruitment → fatty streak → fibrofatty atheroma."],["Four clinical consequences of atherosclerosis?","MI, stroke, aortic aneurysm, peripheral vascular disease."]]}
]},
{name:"3 · Screening the well adult, mental health and equity", lectures:[
{id:"w5-phe", title:"Adult Screening: Diagnostic Pathway", who:"Jessica Howard", y:3, mins:11,
big:"There is no one-size-fits-all physical: a periodic health encounter targets screening to the patient's risk factors, using history, a few vital signs and guideline-based tests that would actually change management.",
los:["Apply a history and physical examination framework to prepare for performing a screening well adult examination","Build an approach and diagnostic pathway for a screening well adult periodic health encounter including a mental health screen","Describe the key components of a comprehensive well adult screening history, including a mental health screen, and physical examination","Modify the approach based on age groups (20-55 years), symptoms, past & family history, prior risk factors and common risk factors"],
secs:[
{t:"From annual physical to periodic health encounter", lo:[1,2], y:"M", h:`
<p class="why">This shift is the reason the rest of the block teaches targeted screening instead of a full head-to-toe check.</p>
<ul><li>Annual physicals <span class="k">do not improve outcomes</span>, so care has moved to the <b>periodic health encounter (PHE)</b>.</li>
<li>The PHE is <span class="k">targeted screening based on risk factors</span>.</li></ul>
<div class="case"><b>Lincoln</b> comes in for a general check-up because a friend has colon cancer. His concern: his general health. The doctor's concerns: chronic stress, cardiac risk (BP, lipids), diabetes risk, smoking, being sedentary, and diet.</div>
`},
{t:"The diagnostic pathway and risk factors", lo:[2,3,4], y:"H", h:`
<p class="why">This is the framework the objectives ask you to build; it reuses the usual history and physical steps but aims them at risk.</p>
<ol class="steps"><li><b>ABCs and stability</b></li>
<li><b>History:</b> risk factors (age, family history, mood and stressors, smoking, financial health, substance use, exercise, other conditions) plus a review of systems</li>
<li><b>Physical:</b> BMI and vital signs, especially <span class="k">BP and heart rate</span>; there is little evidence for other screening manoeuvres</li>
<li><b>Differential:</b> based on risk factors, symptoms and guidelines</li>
<li><b>Investigations:</b> no one-size panel; limit them by what the history and physical found</li></ol>
<div class="cmp"><div><h5>Modifiable risk factors</h5><ul><li>Elevated BP, lipids, BMI, blood sugar</li><li>Sedentary lifestyle, poor diet</li><li>Smoking</li><li>Chronic stressors</li></ul></div><div><h5>Non-modifiable</h5><ul><li>Age</li><li>Family history</li></ul></div></div>
<p><b>Questions to use:</b></p>
<ul><li>Poverty (20% of Ontario families): <i>"Do you ever have trouble making ends meet at the end of the month?"</i></li>
<li>Substances, asked without judgement: <i>"How much alcohol do you drink in a week?" "Do you use any other drugs?"</i></li>
<li>Exercise: <i>"Do you exercise regularly? What kind of exercise do you enjoy?"</i> Diet: <i>"Describe your meals over a typical day."</i></li>
<li>Mood in the review of systems: <i>"Do you have any concerns about the way you feel emotionally?"</i></li></ul>
`},
{t:"Lipids and cardiovascular risk", lo:[2,4], y:"H", h:`
<p class="why">Lipid screening is the most algorithm-driven part of the PHE and an easy exam question.</p>
<ul><li>High cholesterol causes <b>macrovascular</b> (heart disease, stroke) and <b>microvascular</b> (retinopathy, nephropathy, neuropathy) complications.</li>
<li>Screen <span class="k">men ≥40, women ≥50 or postmenopausal</span>; earlier in higher-risk ethnic groups or with other risk factors.</li>
<li><span class="k">Non-fasting lipid panel</span> (total cholesterol, LDL-C, HDL-C, triglycerides, non-HDL-C), <b>every 5 years</b>, then estimate 10-year risk with a calculator (<span class="k">Framingham</span>).</li></ul>
<table class="tbl"><tr><th>10-year CVD risk</th><th>Action</th></tr>
<tr><td>&lt;10%</td><td>Lifestyle; retest in 5 years</td></tr>
<tr><td>10-19%</td><td>Lifestyle; suggest discussing a moderate-potency statin</td></tr>
<tr><td>≥20% (or previous CVD)</td><td>Lifestyle; strongly encourage a high-potency statin; consider ASA</td></tr></table>
<p>Once on a statin: <span class="k">no baseline or routine CK/ALT, no routine lipid monitoring</span>; encourage adherence.</p>
`},
{t:"Diabetes, weight, diet and smoking", lo:[3,4], y:"H", h:`
<p class="why">Diabetes cut-offs reappear in lab medicine and abnormal-results lectures; know them once here.</p>
<p><b>Screen</b> every <span class="k">3 years from age 40</span> (or if high risk on a calculator); every 6-12 months with extra risk factors or very high risk.</p>
<table class="tbl"><tr><th>Fasting glucose (mmol/L)</th><th>A1C</th><th>Category</th></tr>
<tr><td>&lt;5.6</td><td>&lt;5.5%</td><td>Normal</td></tr>
<tr><td>5.6-6.0</td><td>5.5-5.9%</td><td>At risk</td></tr>
<tr><td>6.1-6.9</td><td>6.0-6.4%</td><td>Prediabetes</td></tr>
<tr><td><span class="k">≥7.0</span></td><td><span class="k">≥6.5%</span></td><td>Diabetes</td></tr></table>
<ul><li><b>BMI</b> (kg/m²) is rough. A high BMI is not necessarily a risk factor, but <span class="k">being sedentary always is</span>: use a weight-inclusive, exercise-focused approach.</li>
<li><b>Smoking, the 5 As:</b> Ask about use; Advise to quit; Assess readiness; Assist the attempt; Arrange follow-up.</li></ul>
`},
{t:"Choosing investigations for Lincoln", lo:[2,4], y:"M", h:`
<p class="why">Ordering only what changes management is the theme that links this lecture to Choosing Wisely.</p>
<p>Before each test ask: <b>Does it apply? Why am I ordering it? Will it change management? What happens if I do, or don't?</b></p>
<table class="tbl"><tr><th>Test</th><th>Why for Lincoln</th></tr>
<tr><td>CBC</td><td>Anemia; effects of alcohol</td></tr>
<tr><td>Creatinine</td><td>End-organ (kidney) damage from BP and sugar</td></tr>
<tr><td>Lipid panel</td><td>Cardiovascular risk</td></tr>
<tr><td>HbA1c</td><td>Diabetes screen</td></tr></table>
<ul><li><span class="k">No routine TSH</span> without symptoms. <b>No routine imaging</b>: bone density only with osteoporosis risk factors, aortic ultrasound only with AAA risk factors.</li>
<li>Cancer screening comes in week 6.</li></ul>
<p>Take home: <span class="k">there is no one-size-fits-all</span>; decide case by case using risk factors and guidelines.</p>
`}],
rr:["Annual physicals don't improve outcomes; the PHE targets screening to risk factors.","Pathway: ABCs → history (risk factors + ROS) → physical (BMI, BP, HR) → differential → limited investigations.","Modifiable RFs: BP, lipids, BMI, sugar, inactivity, diet, smoking, chronic stress. Non-modifiable: age, family history.","Poverty screen: 'Do you ever have trouble making ends meet at the end of the month?'","Lipids: men ≥40, women ≥50 or postmenopausal; non-fasting panel every 5 years; Framingham 10-year risk.","Risk <10% lifestyle and retest in 5 y; 10-19% discuss moderate statin; ≥20% high-potency statin ± ASA.","On a statin: no routine CK, ALT or lipid monitoring.","Diabetes screen every 3 y from 40; diabetes = FPG ≥7.0 or A1C ≥6.5%; prediabetes = 6.1-6.9 or 6.0-6.4%.","Sedentary lifestyle is always a risk factor; high BMI not necessarily.","Smoking 5 As: Ask, Advise, Assess, Assist, Arrange. Lincoln: CBC, creatinine, lipids, HbA1c; no routine TSH or imaging."],
cards:[["Why has the annual physical been replaced?","It does not improve outcomes; the periodic health encounter targets screening to risk factors."],["What brings Lincoln in, and what worries the doctor?","His friend's colon cancer (general health); the doctor worries about stress, BP, lipids, diabetes risk, smoking, inactivity and diet."],["Steps of the well-adult diagnostic pathway?","ABCs/stability → history (RFs, ROS) → physical (BMI, vitals) → differential → targeted investigations."],["Which physical findings matter most at a PHE?","BMI and vital signs, especially BP and heart rate."],["Name the two non-modifiable risk factors on the slides.","Age and family history."],["How to screen for poverty in one question?","'Do you ever have trouble making ends meet at the end of the month?'"],["What share of Ontario families live in poverty?","About 20%."],["Microvascular complications of high cholesterol (per the slide)?","Retinopathy, nephropathy, neuropathy."],["When to start lipid screening?","Men ≥40; women ≥50 or postmenopausal; earlier with extra risk factors or higher-risk ethnic groups."],["Fasting or non-fasting lipids?","Non-fasting."],["How often to repeat lipid screening at low risk?","Every 5 years."],["Which calculator estimates 10-year CV risk?","Framingham (or similar)."],["10-year risk 15%: action?","Encourage lifestyle; suggest discussing a moderate-potency statin."],["10-year risk ≥20%: action?","Lifestyle; strongly encourage a high-potency statin; consider ASA."],["Is baseline CK/ALT needed before a statin?","No; test only if clinically indicated."],["When to start diabetes screening and how often?","From age 40, every 3 years (more often if high risk)."],["FPG and A1C cut-offs for diabetes?","FPG ≥7.0 mmol/L or A1C ≥6.5%."],["A1C range for prediabetes?","6.0-6.4%."],["FPG 5.8 mmol/L means?","At risk (5.6-6.0); rescreen more often."],["Is a high BMI always a risk factor?","Not necessarily; a sedentary lifestyle always is."],["What are the 5 As of smoking?","Ask, Advise, Assess readiness, Assist, Arrange follow-up."],["Four questions before ordering a test?","Does it apply? Why? Will it change management? What if I do or don't?"],["Why order a creatinine for Lincoln?","To look for end-organ damage from BP and blood sugar."],["Should Lincoln get a TSH?","Not routinely; only with symptoms."],["When is an aortic ultrasound indicated?","Only with AAA risk factors."]]},

{id:"w5-anxiety", title:"Approach to Anxiety and Stress", who:"Mark Watling", y:3, mins:13,
big:"Stress makes us ill when it overwhelms our supports; every doctor should screen for mood, anxiety, substances and safety with a few open questions and validated tools, and judge disorder from normal stress by duration, distress and interference.",
los:["Describe the key components of a comprehensive well adult screening history, including a mental health screen, and physical examination","Identify clues and findings in a screening well adult history (including mental health), and physical examination to identify risk factors for age and gender-specific conditions","Build an approach to evaluating patients with depression, anxiety, and substance/alcohol use using published mental health screening tools","Identify stressors and differentiate situational stress (normal) from a true psychiatric condition (e.g. anxiety/mood disorder)"],
secs:[
{t:"Stressors and the biopsychosocial formulation", lo:[2,4], y:"H", h:`
<p class="why">The 4 Ps grid is how you organise any patient's story, and the quiz questions on the slides test it directly.</p>
<ul><li>We get ill because we are <b>vulnerable to stressors</b>. In the <b>hammock hypothesis</b>, health hangs between supports; enough stressors and it sags into symptoms.</li>
<li>Stressors are <b>biological, social or psychological</b>.</li></ul>
<table class="tbl"><tr><th>Lincoln</th><th>Biological</th><th>Social</th><th>Psychological</th></tr>
<tr><td><b>Predisposing</b></td><td>Father's alcoholism; mother's depression</td><td>Grew up lower-middle-class</td><td>Belief that wealth matters most; attachment issues</td></tr>
<tr><td><b>Precipitating</b></td><td>Recent MI</td><td>More isolated from family</td><td>Fear about the future; worry about a friend's illness</td></tr>
<tr><td><b>Perpetuating</b></td><td>Sedentary; alcohol</td><td>Few supports outside work</td><td>Limited healthy coping</td></tr>
<tr><td><b>Protective</b></td><td>Quit smoking</td><td>Financial stability</td><td>Engaged in treatment</td></tr></table>
<p>Key points: stressors <span class="k">predispose, precipitate and perpetuate</span>; <span class="k">protective factors can be harnessed</span>; the biopsychosocial model fits any illness.</p>
<p class="small">Slide quiz answers (worked out from the lecture): a lifelong belief that the world is dangerous is a psychological predisposing factor; a family history of depression is a biological predisposing factor.</p>
`},
{t:"Four spheres of symptoms", lo:[2,4], y:"M", h:`
<p class="why">Depression and anxiety share many symptoms; sorting them by sphere shows which cluster you are looking at.</p>
<table class="tbl"><tr><th>Sphere</th><th>Depression cluster</th><th>Anxiety cluster</th></tr>
<tr><td>Emotional</td><td>Sadness, hopeless, worthless</td><td>Worried, anxious</td></tr>
<tr><td>Behavioural</td><td>Isolating, overeating, self-harm, loss of interest or enjoyment</td><td>Avoidance, reassurance seeking</td></tr>
<tr><td>Cognitive</td><td>Poor concentration, overwhelmed by decisions, feeling worthless or guilty, <span class="k">suicidal ideation</span></td><td>Worrying, analysing, catastrophising, poor concentration</td></tr>
<tr><td>Physical</td><td>Insomnia, fatigue, agitation</td><td><span class="k">All ten</span>: headaches, insomnia, muscle tension, palpitations, dizziness, chest pain, nausea, dyspnea, fatigue, agitation</td></tr></table>
<p>There are <b>7 named anxiety disorders</b>, defined by the thought behind the anxiety: worry about being judged = <b>social anxiety disorder</b>; worry about many topics = <b>generalised anxiety disorder (GAD)</b>.</p>
`},
{t:"The mental health screen", lo:[1,3], y:"H", h:`
<p class="why">A full psychiatric assessment is for psychiatrists; this short screen is what every doctor does, ideally at every visit.</p>
<div class="box"><b>Screen for:</b> current mood and interest; anxiety (worry, fear, panic, shyness, avoidance); physical symptoms; <span class="k">risk to self or others</span>; alcohol, drugs, tobacco, caffeine; neurovegetative symptoms (sleep, eating, concentration); relationship difficulties; stressors (bio, social, psych).</div>
<ul><li>Open questions: <i>"You seem worried. Can you tell me more about that?" "How are you sleeping these days?"</i></li>
<li>Always make safety a priority: <i>"Sometimes when people are really stressed like you are, they can start to feel hopeless. Have you had thoughts about not wanting to carry on?"</i></li>
<li>Ask some mental health questions <span class="k">at every visit as part of the review of systems</span>. Be curious, kind, empathic and non-judgemental.</li>
<li>"We have no tests, scans or bloodwork": <span class="k">the questions are the test</span>.</li></ul>
<p class="small">The full assessment (identifying data, HPI, past psychiatric history, mental status exam, formulation and so on) belongs to psychiatry; know that it exists.</p>
`},
{t:"Screening tools and scores", lo:[3], y:"H", h:`
<p class="why">Tool names, what they screen and their cut-offs are classic short-answer questions.</p>
<table class="tbl"><tr><th>Tool</th><th>Screens for</th><th>Format</th></tr>
<tr><td><span class="k">PHQ-9</span></td><td>Depression</td><td>9 items, past 2 weeks, 0-3 each, total 0-27; item 9 asks about self-harm</td></tr>
<tr><td><span class="k">GAD-7</span></td><td>Anxiety</td><td>7 items, past 2 weeks, 0-3 each, total 0-21</td></tr>
<tr><td><span class="k">CAGE</span></td><td>Alcohol</td><td>Cut down, Annoyed, Guilty, Eye-opener; 0-1 low risk, 2-3 high suspicion, 4 virtually diagnostic</td></tr>
<tr><td><b>AUDIT</b></td><td>Alcohol</td><td>0-7 low, 8-15 medium, 16-19 high, 20+ addiction likely</td></tr>
<tr><td><b>DAST-10</b></td><td>Drugs (past 12 months)</td><td>0 none; 1-2 low; 3-5 moderate; 6-8 substantial (intensive assessment)</td></tr></table>
<table class="tbl"><tr><th>PHQ-9</th><th>GAD-7</th><th>Severity</th><th>Action</th></tr>
<tr><td>0-4</td><td>0-5</td><td>None</td><td>None</td></tr>
<tr><td>5-9</td><td>6-10</td><td>Mild</td><td>Watchful waiting; repeat at follow-up</td></tr>
<tr><td>10-14</td><td>11-15</td><td>Moderate</td><td>Consider CBT and medication</td></tr>
<tr><td>15-19</td><td>(none)</td><td>Moderately severe</td><td>Start medication and CBT now</td></tr>
<tr><td>20-27</td><td>16-21</td><td>Severe</td><td>Medication and CBT; consider psychiatry referral</td></tr></table>
<p>Tools <b>start a conversation</b>, measure distress, monitor progress and guide the level of treatment. Slide quiz: GAD-7 screens anxiety over 2 weeks; a PHQ-9 of 3 needs no treatment.</p>
<p class="small">A second slide gives GAD-7 cut-offs of 5, 10 and 15 for mild, moderate and severe, with ≥10 prompting further evaluation (GAD sensitivity 89%, specificity 82%). That disagrees with the table's 6-10 / 11-15 / 16-21 bands; expect either, and ≥10 as the usual "look further" line.</p>
`},
{t:"Normal stress or a disorder?", lo:[4], y:"H", h:`
<p class="why">This is the last objective: deciding when a reaction becomes a diagnosis.</p>
<ul><li><b>DSM-5 mental disorder:</b> a clinically significant disturbance in thinking, emotion regulation or behaviour from an underlying dysfunction, usually with <b>distress or disability</b>.</li>
<li>An <b>expectable or culturally approved response</b> (for example grief after a death) is not a disorder; nor is socially deviant behaviour on its own.</li>
<li>Normal vs pathological depends on <span class="k">duration</span> and <span class="k">distress or interference</span> with work, self-care, relationships or school. There is some subjectivity; many problems sit on a continuum.</li></ul>
<div class="cmp"><div><h5>Major depressive disorder</h5><p>Symptoms sustained <span class="k">2 weeks</span>, excessive, and interfering.</p></div><div><h5>Anxiety disorder</h5><p>Usually <span class="k">6 months</span> of symptoms that are excessive and interfering.</p></div></div>
`}],
rr:["Hammock hypothesis: stressors (bio, social, psych) overwhelm supports and cause symptoms.","4 Ps grid: predisposing, precipitating, perpetuating, protective × bio, social, psych.","Depression cluster: sadness, hopelessness, loss of interest, poor concentration, guilt, suicidal ideation, insomnia, fatigue.","Anxiety cluster: worry, avoidance, reassurance seeking, catastrophising, plus all ten physical symptoms.","7 named anxiety disorders, defined by the underlying thought (social anxiety = fear of evaluation; GAD = many topics).","MH screen: mood, anxiety, physical symptoms, risk to self/others, substances, sleep/appetite/concentration, relationships, stressors.","Always ask about safety; ask MH questions at every visit in the ROS; the questions are the test.","PHQ-9 depression (0-27); GAD-7 anxiety (0-21); both cover the past 2 weeks.","CAGE ≥2 high suspicion; AUDIT 20+ addiction likely; DAST-10 for drugs.","MDD: 2 weeks; anxiety disorder: usually 6 months; judge by duration and interference."],
cards:[["What is the hammock hypothesis?","Health is held up between supports; when stressors overwhelm them, symptoms appear."],["Three types of stressors?","Biological, social, psychological."],["The 4 Ps of a formulation?","Predisposing, precipitating, perpetuating, protective."],["Lincoln's recent MI is which kind of factor?","Biological precipitating."],["A lifelong belief that the world is dangerous is which factor?","Psychological predisposing."],["Family history of depression is which factor?","Biological predisposing."],["Four spheres of symptoms?","Emotional, behavioural, cognitive, physical."],["Two behavioural signs of anxiety?","Avoidance and reassurance seeking."],["Which physical symptoms belong to the anxiety cluster?","All ten: headaches, insomnia, muscle tension, palpitations, dizziness, chest pain, nausea, dyspnea, fatigue, agitation."],["How many named anxiety disorders are there?","Seven, defined by their underlying cognitions."],["Excessive worry about negative evaluation defines?","Social anxiety disorder."],["Excessive worry about many topics defines?","Generalised anxiety disorder."],["List the parts of the mental health screen.","Mood/interest, anxiety, physical symptoms, risk to self/others, substances, neurovegetative symptoms, relationships, stressors."],["How should you ask about suicide risk?","Directly and gently, e.g. 'Have you had thoughts about not wanting to carry on?'"],["How often should you ask mental health questions?","Some at every visit, as part of the review of systems."],["What does PHQ-9 screen for and over what period?","Depression; past 2 weeks."],["GAD-7 range and period?","0-21; past 2 weeks."],["PHQ-9 of 12: severity and action?","Moderate; consider CBT and pharmacotherapy."],["PHQ-9 of 17?","Moderately severe; start pharmacotherapy and CBT immediately."],["PHQ-9 of 3?","No depression; no treatment."],["GAD-7 of 8 by the table?","Mild; watchful waiting, repeat at follow-up."],["What does CAGE stand for?","Cut down, Annoyed, Guilty, Eye-opener."],["CAGE score that raises high suspicion?","2-3 (4 is virtually diagnostic)."],["AUDIT score suggesting addiction?","20 or more."],["Which tool screens for drug use?","DAST-10."],["How do you tell normal stress from a disorder?","Duration, plus distress or interference with work, self-care, relationships or school."],["Duration for major depressive disorder?","2 weeks of sustained symptoms."],["Usual duration for an anxiety disorder?","6 months."],["Is grief after a death a mental disorder?","No; an expectable, culturally approved response is not a disorder."]]},

{id:"w5-sdoh", title:"Social Determinants of Health and Health Equity", who:"Shehzad Ali", y:2, mins:9,
big:"Most of what makes people healthy or sick happens outside the clinic, in income, education, work and housing; these conditions are unfairly distributed, and the health system can either narrow or widen the resulting gaps.",
los:["Understand the relationship between social determinants and health experiences and inequities, and the role of health system","Understand the concepts of inequality and inequity, and the relationship between social determinants and lifetime health experiences","Recognize barriers to healthy behaviours","Recognize the role of health system in exacerbating or mitigating health inequities, and the role of health care policy to address these barriers"],
secs:[
{t:"What social determinants are", lo:[1,3], y:"H", h:`
<p class="why">You need the definition and the rough share health care plays to argue why a doctor screens for poverty.</p>
<p><b>Social determinants of health (SDH)</b> are <span class="k">the conditions in which people are born, grow, work, live and age</span>, and the wider forces that shape them: economic and social policies, social norms and political systems.</p>
<table class="tbl"><tr><th>Contribution to health (slide 2)</th><th>Share</th></tr>
<tr><td>Socioeconomic factors (education, work, family, income, community)</td><td><span class="k">40%</span></td></tr>
<tr><td>Health behaviours (tobacco, diet, exercise, alcohol, sexual activity)</td><td>30%</td></tr>
<tr><td>Health care</td><td><span class="k">20%</span></td></tr>
<tr><td>Physical environment</td><td>10%</td></tr></table>
<p>Health behaviours are themselves shaped by social conditions, which is why they are <b>barriers</b> as much as choices.</p>
<p>The unequal spread of health is "a toxic combination of poor social policies and programs, unfair economic arrangements, and bad politics."</p>
<p class="small">Module 13 shows a different split (your life 50%, health care 25%, biology 15%, environment 10%). Both make the same point: health care is the minority share.</p>
`},
{t:"Inequality in Canadian health", lo:[1,2], y:"M", h:`
<p class="why">The numbers make the gradient concrete; expect "which group" or "how big" recall.</p>
<ul><li><b>Health-adjusted life expectancy at birth</b> (Canada, 2000-2011): poorest fifth <b>50.2</b> years vs richest fifth <b>61.4</b> years, a gap of about <span class="k">11 healthy years</span>.</li>
<li>Areas with many vs few Indigenous residents differ by up to <b>12 healthy years</b>.</li>
<li>The income gap in fair or poor self-rated mental health grew from 4× (2003) to 5× (2013); equal rates would mean about 1 million fewer Canadians with fair or poor mental health.</li>
<li>Health disparities cost Canada about <b>$6.2 billion</b>.</li>
<li><b>COVID-19</b> was an "inequality virus", not a great leveller: mostly Black US counties had about 6 times the death risk. Drivers: more chronic disease, crowded multigenerational homes, only the better-off could work from home, insecure jobs (e.g. meat plants), unequal testing.</li></ul>
<p class="small">The life expectancy slide credits "CIHR"; the data source is most likely CIHI (Canadian Institute for Health Information).</p>
`},
{t:"Equality, equity and the two kinds of equity", lo:[2], y:"H", h:`
<p class="why">The difference between inequality and inequity is an objective and a likely definition question.</p>
<ul><li><b>Inequality</b> = a difference in health. <b>Inequity</b> = a difference that is <span class="k">unfair and avoidable</span>, rooted in social conditions.</li>
<li><b>Equality</b> gives everyone the same box; <b>equity</b> gives each person what they need to see over the fence; reality often gives most to those who need least.</li></ul>
<div class="cmp"><div><h5>Horizontal equity</h5><p><span class="k">Equal treatment of equals</span>: two people with the same need get the same care.</p></div><div><h5>Vertical equity</h5><p><span class="k">Unequal treatment of unequals</span>: people with greater need get more.</p></div></div>
`},
{t:"Where the health system widens the gap", lo:[1,4], y:"H", h:`
<p class="why">The health system is not neutral: at each step of the patient pathway it can add to inequity or reduce it.</p>
<table class="tbl"><tr><th>Stage</th><th>Inequality to look for</th></tr>
<tr><td>Home → primary care</td><td>1. Primary care supply; 2. primary care quality</td></tr>
<tr><td>Primary care → hospital</td><td>3. Hospital waiting time</td></tr>
<tr><td>Hospital ↔ home</td><td>4. Preventable hospitalisation; 5. repeat hospitalisation</td></tr>
<tr><td>Hospital → death</td><td>6. Dying in hospital</td></tr>
<tr><td>Home → death</td><td>7. <span class="k">Amenable mortality</span> (deaths that timely care should prevent)</td></tr></table>
<ul><li>In Canada, the poorest fifth compared with the richest get <b>less cancer screening, fewer specialist visits, longer waits, more emergency admissions and more avoidable deaths</b>.</li>
<li>Canada ranked third from the bottom of 12 countries on equity in a Commonwealth comparison.</li>
<li>Ontario amenable mortality by deprivation (Cookson 2017): the most deprived tenth fell from about 170 to 142 per 100,000, the least deprived from about 82 to 61. <span class="k">Both improved, but the gap persisted.</span></li></ul>
<p>"Of all the forms of inequality, injustice in health care is the most shocking and inhumane." (Martin Luther King Jr.)</p>
<p class="small">Slide 17's sentence about Canada's ranking is garbled in the original; the gist is that Canada does poorly on equity of care by income.</p>
`}],
rr:["SDH: conditions in which people are born, grow, work, live and age, plus the policies and systems shaping them.","Slide 2 split: socioeconomic 40%, behaviours 30%, health care 20%, environment 10%.","Healthy life expectancy: poorest fifth 50.2 vs richest 61.4 years (≈11-year gap); up to 12 years by Indigenous population share.","Income gap in poor mental health grew 4× to 5× (2003-2013); disparities cost Canada $6.2 billion.","COVID-19 was an 'inequality virus' (6× mortality in Black US counties).","Inequality = difference; inequity = unfair, avoidable difference.","Horizontal equity: equal treatment of equals. Vertical equity: unequal treatment of unequals.","Patient pathway: 7 points of inequality from primary care supply to amenable mortality.","Poorest Canadians: less screening, fewer specialists, longer waits, more emergency admissions, more avoidable deaths.","Ontario amenable mortality fell in all groups but the deprivation gap persisted."],
cards:[["Define social determinants of health.","The conditions in which people are born, grow, work, live and age, and the wider forces (policies, norms, political systems) that shape them."],["Share of health from socioeconomic factors (slide 2)?","About 40%."],["Share of health from health care (slide 2)?","About 20%."],["Healthy life expectancy gap between poorest and richest fifths in Canada?","About 11 years (50.2 vs 61.4)."],["Gap linked to Indigenous population share of an area?","Up to 12 healthy years."],["How did the income gap in poor mental health change from 2003 to 2013?","Widened from 4-fold to 5-fold."],["Estimated cost of health disparities in Canada?","$6.2 billion."],["Why was COVID-19 called an 'inequality virus'?","It hit poorer and racialised groups harder (e.g. 6× mortality in Black US counties)."],["Inequality vs inequity?","Inequality is any difference; inequity is a difference that is unfair and avoidable."],["Define horizontal equity.","Equal treatment of equals (same need, same care)."],["Define vertical equity.","Unequal treatment of unequals (greater need, more care)."],["Name four points on the patient pathway where inequality appears.","Any four: primary care supply, primary care quality, hospital waits, preventable hospitalisation, repeat hospitalisation, dying in hospital, amenable mortality."],["What is amenable mortality?","Deaths that timely, effective health care should have prevented."],["How do the poorest Canadians fare in health care use?","Less screening, fewer specialist visits, longer waits, more emergency admissions, more avoidable deaths."],["What did Ontario amenable mortality data show over time?","All groups improved, but the gap between most and least deprived persisted."],["Why are health behaviours not purely personal choices?","They are shaped by social conditions, which act as barriers to healthy behaviour."]]},

{id:"w5-prevention", title:"Adult Screening and Preventative Care Principles", who:"Shehzad Ali, Jessica Howard", y:2, mins:11,
big:"Screening finds risk or early disease in people who feel well, but it only helps if it changes management at a cost worth paying; and because poverty is itself a risk factor, screen everyone for it and help them claim the income supports they are owed.",
los:["Understand the relationship between social determinants and health experiences and inequities, and the role of the health system","Understand the concepts of inequality and inequity, and the relationship between social determinants and lifetime health experiences","Recognize barriers to health behaviours","Recognize the role of the health system in exacerbating or mitigating health inequities, and the role of health care policy to address these barriers","Demonstrate awareness, understanding and respect for different cultures; and how peoples of these diverse cultures and belief systems perceive health promotion, disease prevention and health surveillance","Outline different perspectives of patients regarding health promotion, disease prevention and health surveillance"],
secs:[
{t:"Screening: definition and barriers", lo:[3,5,6], y:"H", h:`
<p class="why">The definition is examinable, and the barriers explain why the people who most need screening get it least.</p>
<p><b>Screening</b> = using <span class="k">simple tests across an apparently healthy population to find risk factors or early disease before symptoms</span>.</p>
<ul><li>Campaigns help: Hypertension Canada's "What's your number?" urged people to know their BP.</li>
<li>Barriers sit in the social determinants (module 13's split: your life 50%, health care 25%, biology 15%, environment 10%): income, education, employment, housing, food security, social exclusion, race, Indigenous status, gender, disability.</li>
<li>Patients see prevention differently depending on culture, beliefs and circumstances; ask, don't assume.</li></ul>
<div class="box"><b>To overcome barriers:</b> <span class="k">discuss screening at every encounter</span>, and <span class="k">bring screening to the people</span> (community settings) rather than waiting for them to come.</div>
`},
{t:"Why, who, how and when to screen", lo:[4,6], y:"M", h:`
<p class="why">These four questions are the economist's checklist for any screening programme, and the post-natal depression tree shows the logic.</p>
<ul><li><b>Why:</b> does screening <span class="k">change management</span>, or only give information? Is the extra benefit worth the cost?</li>
<li><b>Who:</b> the general population, higher-risk subgroups, or subgroups that gain most clinically.</li>
<li><b>How:</b> <b>sequential screening</b>: a cheap simple test first, then more expensive, accurate or invasive tests for fewer people.</li>
<li><b>When:</b> at what age and interval.</li></ul>
<div class="case"><b>Post-natal depression</b> (Littlewood, Ali 2018): two Whooley questions first, then the EPDS or PHQ-9 for those who screen positive. A depressed woman is a true positive only if both are positive; missing either step makes a false negative. A well woman positive on both is a false positive.</div>
<p>False negatives may recover by themselves, or stay depressed until the GP picks it up later.</p>
`},
{t:"Value for money and the cost-effectiveness plane", lo:[4], y:"M", h:`
<p class="why">Whether to screen everyone or target groups is a value-for-money question; the plane is how decisions are framed.</p>
<p><b>Consequences of screening:</b> false positives (unneeded treatment), false negatives (missed, may need heavier treatment later), side effects of treatment, and <b>future events prevented</b> (e.g. diabetes screening reduces later MI). Cost = screening plus the care that follows. Models combine test accuracy, uptake, costs and consequences.</p>
<table class="tbl"><tr><th>Quadrant (vs current care)</th><th>Verdict</th></tr>
<tr><td>I. More costly, more effective</td><td>Need a decision rule (is the gain worth the price?)</td></tr>
<tr><td>II. Less costly, more effective</td><td><span class="k">Clear winner</span></td></tr>
<tr><td>III. Less costly, less effective</td><td>Need a decision rule</td></tr>
<tr><td>IV. More costly, less effective</td><td><span class="k">Reject</span></td></tr></table>
`},
{t:"Poverty: screen, treat as a risk factor, intervene", lo:[1,3,4], y:"H", h:`
<p class="why">The Ontario poverty tool turns social determinants into three things you can do in clinic.</p>
<ol class="steps"><li><b>Screen everyone:</b> <i>"Do you ever have difficulty making ends meet at the end of the month?"</i> (<span class="k">sensitivity 98%, specificity 40%</span>). About 20% of Ontario families live in poverty.</li>
<li><b>Treat poverty as a risk factor.</b> Highest-risk groups: new immigrants, women, Indigenous peoples, LGBTQ+. Poverty raises diabetes (10% vs 5% in men; 8% vs 3% in women), lung, oral and cervical cancer, chronic disease (hypertension, arthritis, COPD, asthma, multimorbidity), circulatory disease (17% higher) and depression (58% higher); toxic stress in children carries into adult life. <span class="k">It raises pretest probability</span>: consider diabetes screening in a healthy 35-year-old living in poverty, and weigh chest pain more heavily.</li>
<li><b>Intervene:</b> <i>"Have you filled out and sent in your tax forms?"</i> Filing taxes unlocks benefits (GST/HST credit, child benefits, working income benefit, property tax credits, Trillium drug coverage). Free community tax clinics exist, and people without official residency can still file. Ask, educate, then intervene and connect (Canada Benefits, 2-1-1).</li></ol>
<table class="tbl"><tr><th>Group</th><th>Benefits to ask about</th></tr>
<tr><td>Seniors</td><td>OAS and GIS (at least $1,200 a month)</td></tr>
<tr><td>Families</td><td>Canada Child Benefit (up to $6,400/yr per child under 6; $5,400 ages 6-17)</td></tr>
<tr><td>Indigenous peoples</td><td>Non-Insured Health Benefits (NIHB)</td></tr>
<tr><td>Social assistance</td><td>Special Necessities and Special Diet allowances</td></tr>
<tr><td>Disability</td><td>ODSP, CPP-Disability, EI Sickness, Disability Tax Credit (form T2201; also unlocks RDSP grants), WSIB</td></tr></table>
<p>If benefits are denied, refer to a legal clinic. "It is <b>not</b> our role to serve as the gatekeepers for income security."</p>
`}],
rr:["Screening: simple tests across an apparently healthy population to find risk or early disease before symptoms.","Overcome barriers: discuss screening at every encounter and bring it to the people.","Why/who/how/when: does it change management, which group, sequential testing, what interval.","Sequential screening: cheap simple test first, costlier accurate test for fewer people (Whooley then EPDS/PHQ-9).","Consequences: false positives, false negatives, treatment side effects, future events prevented.","Cost-effectiveness plane: II (cheaper, better) = clear winner; IV (dearer, worse) = reject; I and III need a decision rule.","Poverty screen: 'difficulty making ends meet at the end of the month?' sensitivity 98%, specificity 40%.","Poverty is a risk factor: more diabetes, cancers, chronic and circulatory disease, depression; raises pretest probability.","Intervene: ask about tax filing; filing unlocks benefits; free tax clinics; 2-1-1.","Benefits: OAS/GIS, Canada Child Benefit, NIHB, ODSP, CPP-D, Disability Tax Credit; doctors are not gatekeepers of income support."],
cards:[["Define screening.","Use of simple tests across an apparently healthy population to identify risk factors or early disease before symptoms."],["Name the Hypertension Canada screening campaign.","'What's your number?'"],["Two ways to overcome barriers to screening?","Discuss screening at every encounter; bring screening to the people."],["Module 13 split of what makes Canadians sick?","Your life (social factors) 50%, health care 25%, biology 15%, environment 10%."],["Key 'why' question before screening?","Will it change management, or only give information, and is the benefit worth the cost?"],["What is sequential screening?","A cheap simple test for everyone, then more expensive, accurate or invasive tests for the fewer who screen positive."],["In post-natal depression screening, what is the first step?","The two Whooley questions, followed by EPDS or PHQ-9 if positive."],["A depressed woman negative on the Whooley questions counts as?","A false negative."],["Four consequences to count in a screening evaluation?","False positives, false negatives, adverse effects of treatment, future events prevented."],["Cost-effectiveness quadrant: less costly, more effective?","II: clear winner."],["Quadrant: more costly, less effective?","IV: reject."],["Quadrant: more costly, more effective?","I: need a decision rule."],["Poverty screening question and its accuracy?","'Do you ever have difficulty making ends meet at the end of the month?' Sensitivity 98%, specificity 40%."],["Highest-risk groups for poverty in Ontario?","New immigrants, women, Indigenous peoples, LGBTQ+."],["How much higher is depression with poverty?","58% higher."],["Why consider diabetes screening in a healthy 35-year-old in poverty?","Poverty is a risk factor that raises pretest probability."],["Step 3 intervention question?","'Have you filled out and sent in your tax forms?'"],["Why does tax filing matter?","It unlocks income benefits (GST/HST credit, child benefits, working income benefit, property tax credits, Trillium)."],["Can people without official residency file taxes?","Yes."],["Benefits for low-income seniors?","OAS and GIS."],["Which form applies for the Disability Tax Credit?","T2201 (it also unlocks RDSP grants)."],["What if a patient's benefit application is denied?","Refer to a legal clinic."],["What is the doctor's role in income security per the tool?","Help patients access it; not to act as gatekeepers."]]}
]},
{name:"4 · Lab tests: performance, stewardship and results", lectures:[
{id:"w5-labmed", title:"Introduction to Laboratory Medicine", who:"Michael Knauer", y:3, mins:14,
big:"A lab result is only as good as the sample, the test's accuracy and the population it is applied to: most errors happen before the analyser, the same test's predictive value swings with prevalence, and a 'normal' range is just the middle 95% of healthy people.",
los:["Explain the proper pre-analytical process to reduce errors","Define lab test performance issues (e.g. accuracy, precision, predictive value, sensitivity, specificity)","Discuss what are reference intervals","Review how reference intervals are generated","Discuss limitations of reference intervals","Discuss why reference intervals might be different","Determine if reference intervals are appropriate","Describe the utility of lab tests","Define a Screening test","Outline the principles of a Screening Test"],
secs:[
{t:"Specimens, tubes and pre-analytical error", lo:[1], y:"H", h:`
<p class="why">Over two thirds of lab errors happen before the sample reaches the analyser, so the person drawing the blood matters as much as the machine.</p>
<p><b>Laboratory medicine</b> uses tests on body samples to diagnose, screen and monitor; <b>clinical biochemistry</b> is the chemistry part of it. Common specimens are blood and urine; others include CSF, joint fluid, sweat, saliva, hair, feces, marrow and tissue.</p>
<table class="tbl"><tr><th>Tube</th><th>Gives</th><th>Notes</th></tr>
<tr><td>Red (plain) / gold (SST, gel)</td><td>Serum</td><td>No anticoagulant; clot about 30 min, then spin</td></tr>
<tr><td>Green (lithium heparin)</td><td>Plasma</td><td>No clotting wait: faster, smaller volume</td></tr>
<tr><td>Lavender (EDTA)</td><td>Whole blood</td><td>Preserves cells: <span class="k">CBC</span>, HbA1c. <span class="k">Not for Ca, Mg</span> or enzymes needing metal cofactors (EDTA binds them)</td></tr>
<tr><td>Light blue (citrate)</td><td>Plasma</td><td>Coagulation: PT, APTT, D-dimer; <span class="k">drawn first</span></td></tr>
<tr><td>Grey (fluoride)</td><td>Plasma</td><td>Glucose, lactate; drawn last</td></tr></table>
<p><b>Order of draw:</b> light blue → red → gold → royal blue → green → light green → royal blue EDTA → lavender → grey. Wrong order carries additive from one tube into the next.</p>
<div class="warn"><b>Pre-analytical errors (<span class="k">&gt;66% of all lab errors</span>):</b> wrong sample type, wrong order of draw, under-filled tubes, poor mixing, hemolysis, wrong temperature or storage, delayed transport, delayed processing.</div>
<p>Urine can be random or timed (24 h). CSF, chest fluid and biopsies are collected by a physician.</p>
`},
{t:"Accuracy, precision, sensitivity and specificity", lo:[2], y:"H", h:`
<p class="why">These definitions and the 2×2 table are the most testable content in the lecture.</p>
<div class="cmp"><div><h5>Accuracy</h5><p>How close a result is to the <span class="k">true value</span>.</p></div><div><h5>Precision</h5><p>How close repeated results are <span class="k">to each other</span> (spread).</p></div></div>
<table class="tbl"><tr><th></th><th>Disease present</th><th>Disease absent</th></tr>
<tr><td><b>Test positive</b></td><td>TP</td><td>FP</td></tr>
<tr><td><b>Test negative</b></td><td>FN</td><td>TN</td></tr></table>
<ul><li><span class="k">Sensitivity = TP/(TP+FN)</span>: of people with the disease, the share who test positive.</li>
<li><span class="k">Specificity = TN/(TN+FP)</span>: of people without it, the share who test negative.</li>
<li><span class="k">PPV = TP/(TP+FP)</span>; <span class="k">NPV = TN/(TN+FN)</span>.</li></ul>
<p>Sick and healthy results overlap, so both depend on the <b>decision threshold</b>. Moving the cut-off lower catches more disease (sensitivity ↑) but flags more healthy people (specificity ↓). A low <b>exclusion limit</b> rules disease out; a high <b>confirmation limit</b> rules it in.</p>
`},
{t:"Prevalence and predictive value", lo:[2,10], y:"H", h:`
<p class="why">The same test can be excellent in a clinic and nearly useless in mass screening, purely because of prevalence.</p>
<p>Sensitivity and specificity belong to the test; <b>predictive values depend on prevalence</b>.</p>
<table class="tbl"><tr><th>Test 95% sens, 95% spec</th><th>TP</th><th>FN</th><th>FP</th><th>TN</th><th>PPV</th></tr>
<tr><td>Prevalence 1% (n=10,000)</td><td>95</td><td>5</td><td>495</td><td>9,405</td><td><span class="k">16%</span></td></tr>
<tr><td>Prevalence 30% (n=1,000)</td><td>285</td><td>15</td><td>35</td><td>665</td><td><span class="k">89%</span></td></tr></table>
<p>CK-MB example (90% sensitive and specific): PPV 32% at 5% prevalence, 90% at 50%.</p>
<div class="box"><span class="k">Low prevalence → low PPV</span>: most positives are false. That is why screening tests need confirming.</div>
`},
{t:"ROC curves", lo:[2], y:"H", h:`
<p class="why">ROC curves let you compare tests across every possible cut-off at once.</p>
<ul><li>The <b>receiver operating characteristic (ROC) curve</b> (from WWII radar) plots <span class="k">sensitivity against 1 − specificity</span> for every threshold.</li>
<li>The diagonal line is a useless test; a curve hugging the top-left corner is a near-perfect one.</li>
<li><span class="k">Area under the curve (AUC)</span> summarises it: 0.5 useless, 1.0 perfect.</li></ul>
<p>Slide example for MI: <b>cTnI 0.94</b> &gt; CK-MB 0.86 &gt; myoglobin 0.77 &gt; CK 0.75. Troponin I was the best test.</p>
`},
{t:"Reference intervals", lo:[3,4,5,6,7], y:"H", h:`
<p class="why">Five objectives cover reference intervals; the key insight is that "abnormal" partly means "unusual for this population".</p>
<ul><li>A <b>reference interval (RI)</b> is the <span class="k">central 95% of results from a healthy reference population</span>. "Reference range" is the older term.</li>
<li>So <span class="k">5% of healthy people fall outside it</span> (2.5% at each end).</li>
<li><b>Establishing</b> an RI needs <span class="k">at least 120 people per group</span> (partition by sex, age), checking the shape of the distribution and outliers. <b>Verifying</b> an existing RI needs about 20 per group.</li>
<li>Labs must report RIs that fit their population and review them when methods change.</li></ul>
<p><b>Limitations and why RIs differ:</b> age, sex or gender identity, ethnicity; time of sampling; sample type; different methods between labs; the 5% excluded; errors. Most RIs come from adults aged 18-65, so <span class="k">children, older adults, pregnant and transgender people</span> are hard to fit. Creatinine, for example, rises through childhood and then splits by sex.</p>
<div class="case">A sample chemistry panel: creatinine 120 (RI 62-120) sits at the top edge; bilirubin 64 (RI 3.4-17.1) and ALT 50 (RI &lt;41) are flagged high; glucose 5.6 needs to be read against random (3.4-11) or fasting (3.9-6.1) limits.</div>
`},
{t:"Uses of lab tests and screening tests", lo:[8,9,10], y:"H", h:`
<p class="why">Screening has different rules from diagnosis: you want to miss nothing first, then confirm.</p>
<ul><li>Lab tests are used for <b>screening</b> (lipids and diabetes for CV risk; newborn screening), <b>diagnosis</b> (HbA1c, glucose) and <b>monitoring</b>.</li>
<li>A <b>screening test</b> is done in an <span class="k">asymptomatic population</span>, at routine intervals set by risk and age, sometimes population-wide, for <b>early detection</b>.</li>
<li><span class="k">Screen with a very sensitive test; diagnose with a very specific one.</span> Lowering the cut-off raises sensitivity and lowers specificity.</li></ul>
<p>HbA1c 6.0-6.4% = prediabetes; ≥6.5% = diabetes.</p>
<p>For a well adult: metabolic panel (electrolytes, glucose, HbA1c, lipids), organ function (liver, kidney), maybe endocrine, and CBC. Coagulation tests are unlikely; microbiology and pathology are not part of screening.</p>
<p class="small">The slide writes "&gt;6.5%" for diabetes; the Diabetes Canada cut-off (modules 6 and 11) is ≥6.5%.</p>
`}],
rr:["Pre-analytical errors are >66% of lab errors: wrong tube, order of draw, under-filling, mixing, hemolysis, storage, transport delay.","Serum = clotted (red, gold); plasma = anticoagulated (green heparin, blue citrate); lavender EDTA for CBC, not Ca or Mg.","Order of draw starts light blue (citrate) and ends grey (fluoride: glucose, lactate).","Accuracy = closeness to truth; precision = closeness of repeats.","Sensitivity TP/(TP+FN); specificity TN/(TN+FP); PPV TP/(TP+FP); NPV TN/(TN+FN).","Lower cut-off: sensitivity up, specificity down.","At 95/95, PPV is 16% at 1% prevalence but 89% at 30%.","ROC: sensitivity vs 1 − specificity; AUC 0.5 useless, 1 perfect; troponin I best for MI.","Reference interval = central 95% of healthy people; 5% of the healthy fall outside; ≥120 per partition to establish, ~20 to verify.","Screen with a sensitive test, diagnose with a specific one; screening is for asymptomatic people at routine intervals."],
cards:[["What proportion of lab errors are pre-analytical?","More than two thirds (>66%)."],["Name five pre-analytical errors.","Any five: wrong sample type, wrong order of draw, under-filled tube, poor mixing, hemolysis, wrong storage temperature, delayed transport, delayed processing."],["Serum vs plasma?","Serum is the fluid after clotting (no anticoagulant); plasma is from anticoagulated blood."],["Which tube for a CBC?","Lavender (EDTA)."],["Why not measure calcium from an EDTA tube?","EDTA binds divalent cations like Ca and Mg."],["Advantage of a heparin (green) tube?","No clotting wait: faster, needs less volume."],["Which tube is drawn first and what is it for?","Light blue (citrate) for coagulation tests (PT, APTT, D-dimer)."],["Which tube for glucose and lactate?","Grey (sodium fluoride)."],["Define accuracy.","How closely a result matches the true value."],["Define precision.","How closely repeated results agree with each other."],["Formula for sensitivity?","TP/(TP+FN)."],["Formula for specificity?","TN/(TN+FP)."],["Formula for PPV?","TP/(TP+FP)."],["Formula for NPV?","TN/(TN+FN)."],["Effect of lowering the decision threshold?","Sensitivity rises, specificity falls."],["What does an exclusion limit do?","A low cut-off with high sensitivity, used to rule disease out."],["Test 95% sensitive and specific at 1% prevalence: PPV?","About 16% (95 TP vs 495 FP)."],["Same test at 30% prevalence: PPV?","About 89%."],["Do sensitivity and specificity change with prevalence?","No; predictive values do."],["What does a ROC curve plot?","Sensitivity against 1 − specificity across all thresholds."],["Which marker had the highest AUC for MI on the slide?","Cardiac troponin I (0.94)."],["Define reference interval.","The central 95% of results from a healthy reference population."],["What share of healthy people fall outside a reference interval?","5% (2.5% each side)."],["How many people per partition to establish an RI?","At least 120 (about 20 to verify one)."],["Which populations are hard to cover with standard RIs?","Children, older adults, pregnant and transgender people (most RIs come from adults 18-65)."],["Give four reasons reference intervals differ between labs or people.","Any four: age, sex or gender identity, ethnicity, sampling time, sample type, different methods."],["Define a screening test.","A test in an asymptomatic population, at routine intervals by risk and age, for early detection."],["Sensitive or specific test for screening?","Very sensitive to screen; very specific to diagnose."],["Three uses of lab tests?","Screening, diagnosis, monitoring."]]},

{id:"w5-wisely", title:"Diagnostics and Choosing Wisely", who:"Ivan Stevic", y:2, mins:10,
big:"Unnecessary tests and treatments harm patients and waste resources; Choosing Wisely is a clinician-led, evidence-based campaign to do less of what doesn't help, not a way of rationing care.",
los:["Explain the background of Choosing Wisely","Review what effects unnecessary testing and treatment may have on patients and health care","Discuss how one could approach Choosing Wisely in their institution"],
secs:[
{t:"What Choosing Wisely is and why", lo:[1], y:"H", h:`
<p class="why">You will meet Choosing Wisely recommendations throughout training; know what it is and what it isn't.</p>
<ul><li><b>What:</b> a national, patient-centred, multidisciplinary voice for reducing unnecessary tests and treatments.</li>
<li><b>Why:</b> to prevent <span class="k">patient harm</span> and to <span class="k">steward resources</span>.</li>
<li>Choosing Wisely <span class="k">is not rationing</span>: it removes care that does not help.</li></ul>
<p>Context (CIHI 2017): Canada spent $264.4 billion on health, $7,068 per person, 11.6% of GDP.</p>
`},
{t:"Overuse, underuse and the cost of testing", lo:[2], y:"H", h:`
<p class="why">These examples are the "effects of unnecessary testing" the objectives ask about.</p>
<p><b>CIHI on unnecessary care:</b> over 1 million potentially unnecessary tests and treatments a year, for example:</p>
<ul><li>30% of low-back-pain imaging (Alberta)</li><li>1 in 10 seniors regularly on a benzodiazepine</li><li>18-35% of pre-op tests for low-risk procedures</li><li>30% of head CTs for minor head trauma</li><li>22% of average-risk women aged 40-49 had a screening mammogram</li><li>23% of Ontario inpatients with delirium had a head CT</li></ul>
<div class="cmp"><div><h5>Overuse</h5><ul><li>Tests not indicated at all: RBC folate, vitamin D, D-dimer, FOBT, routine pre-op bloodwork</li><li>Repeating too often: HbA1c, lipids, daily bloodwork in stable patients</li></ul></div><div><h5>Underuse</h5><ul><li>D-dimer not used when it could replace imaging for suspected VTE</li></ul></div></div>
<ul><li>Primary care has by far the largest lab spending. The more tests on a requisition, the lower the yield: about 25% abnormal with 1 test vs about 7% with 9 or more.</li>
<li><span class="k">PPV falls as pretest probability falls</span>: about 6% at 1% pretest probability vs 41% at 10%.</li></ul>
`},
{t:"Cascades and blood loss in hospital", lo:[2], y:"M", h:`
<p class="why">One unnecessary test can trigger a chain of others; daily bloodwork can literally make inpatients anemic.</p>
<p><b>Cascades</b> after incidental findings (survey of 371 physicians): the first test was appropriate only about 66% of the time, and most physicians had seen cascades cause <span class="k">harm to patients</span> (physical, emotional, financial) or to themselves (time, frustration).</p>
<p><b>"Pause the Draw" and LHSC numbers:</b></p>
<ul><li>An average general medicine patient gives about <b>7 mL a day</b> (toolkit) to 15 mL a day (LHSC) for routine bloodwork.</li>
<li>In one year, 530 L of blood was taken from general medicine patients for routine daily labs: the total blood volume of about 100 people.</li>
<li>Drawing a total of <span class="k">50 mL raises the risk of moderate to severe hospital-acquired anemia by 20%</span>; that is less than 4 days of routine testing.</li>
<li>Routine daily labs on LHSC general medicine cost about <b>$700,000 a year</b>; the top five are CBC, electrolytes, urea, creatinine and INR/PTT.</li>
<li>Studies cutting blood tests by over 40% found <span class="k">no harm</span> to mortality, length of stay or readmission.</li>
<li>Halving routine orders after day 4 means less anemia, fewer wrong-blood-in-tube errors, redraws and needle-stick infections, a better patient experience, and 120,000 mL less blood drawn a year.</li></ul>
<p class="small">The toolkit infographic also says the service collects 36 blood volumes a year, which does not match its own 530 L (about 100 people) figure.</p>
<p>One person can make a difference.</p>
`},
{t:"Why overuse happens and how to change it", lo:[3], y:"H", h:`
<p class="why">The last objective asks how you would bring Choosing Wisely into your own institution.</p>
<table class="tbl"><tr><th>Source</th><th>Drivers of overuse</th></tr>
<tr><td>Health systems</td><td>Revenue, fee for service, incentives</td></tr>
<tr><td>Labs</td><td>Weak quality management, limited resources or expertise</td></tr>
<tr><td>Physicians</td><td>Habit and culture, fear of malpractice, limited knowledge of tests</td></tr>
<tr><td>Patients</td><td>"More is better", wellness trends, Dr. Google, pressure on doctors</td></tr></table>
<p>Also resource availability and working in silos.</p>
<p><b>How:</b> 348 Canadian recommendations and toolkits, e.g. <i>Less Sedatives for Your Older Relatives</i> (44% fewer benzodiazepines), <i>Lose the Tube</i> (50% fewer urinary catheters), <i>Why Give Two When One Will Do</i> (31% fewer transfusions), <i>Drop the Pre-op</i> (30-40% fewer pre-op tests).</p>
<div class="box"><b>Six principles:</b> <span class="k">clinician-led, patient-focused, multi-professional, evidence-based, openness, executive-supported</span>. Slogan: "More is not always better."</div>
`}],
rr:["Choosing Wisely: national, patient-centred, multidisciplinary; aims to prevent harm and steward resources; it is not rationing.","Canada 2017: $264.4 billion, $7,068 per person, 11.6% of GDP.","CIHI: >1 million unnecessary tests/treatments yearly (back imaging, benzodiazepines in seniors, pre-op tests, head CTs).","Overuse: tests not indicated (vitamin D, RBC folate, pre-op bloodwork) or repeated too often (HbA1c, lipids, daily labs).","Underuse: D-dimer instead of imaging for VTE.","More tests per requisition = lower abnormal yield (25% for 1 test vs 7% for 9+).","PPV falls with pretest probability (6% at 1%; 41% at 10%).","Cascades from incidental findings often harm patients and physicians.","50 mL drawn (under 4 days of routine labs) raises hospital-acquired anemia risk 20%; >40% cuts in routine labs caused no harm.","Six principles: clinician-led, patient-focused, multi-professional, evidence-based, openness, executive-supported."],
cards:[["Two reasons for Choosing Wisely?","Preventing patient harm and stewarding resources."],["Is Choosing Wisely rationing?","No; it removes care that does not help patients."],["Canada's health spending per person in 2017?","$7,068 (11.6% of GDP)."],["Give three CIHI examples of unnecessary care.","Any three: low-back-pain imaging, benzodiazepines in seniors, pre-op tests for low-risk surgery, head CT for minor trauma, mammograms in average-risk women 40-49, head CT in delirium."],["Two kinds of overuse?","Testing when not indicated, and repeating tests too often."],["Example of underuse in the lecture?","Not using D-dimer (instead of imaging) for suspected VTE."],["How does the number of tests per requisition affect yield?","More tests, lower abnormal rate (about 25% with 1 test vs 7% with 9 or more)."],["PPV at 1% vs 10% pretest probability?","About 6% vs 41%."],["What is a testing cascade?","A chain of further tests and treatments triggered by an initial (often incidental) finding."],["Who can be harmed by cascades?","Patients (physical, emotional, financial) and physicians (time, frustration)."],["Daily blood loss to routine tests for a general medicine inpatient?","About 7 mL (toolkit) to 15 mL (LHSC) a day."],["Effect of drawing 50 mL of blood over an admission?","Raises the risk of moderate to severe hospital-acquired anemia by 20% (under 4 days of routine testing)."],["Five most common routine inpatient labs?","CBC, electrolytes, urea, creatinine, INR/PTT."],["Did reducing routine labs by >40% cause harm?","No change in mortality, length of stay or readmission."],["Name four drivers of overuse.","Any four: fee for service, incentives, habit, malpractice fear, lack of test knowledge, patient demand, Dr. Google, silos."],["Name two Choosing Wisely toolkits.","Any two: Less Sedatives for Your Older Relatives, Lose the Tube, Why Give Two When One Will Do, Drop the Pre-op."],["Six principles for Choosing Wisely in an institution?","Clinician-led, patient-focused, multi-professional, evidence-based, openness, executive-supported."],["Choosing Wisely slogan?","More is not always better."]]},

{id:"w5-results", title:"Approach to Abnormal Tests: Clinical", who:"Jessica Howard", y:2, mins:6,
big:"Before a test the patient must give informed consent; afterwards the result belongs to the patient and stays confidential; and abnormal results are shared with preparation, clear words and room for emotion.",
los:["Utilize an approach for informed consent, confidentiality and patients' understanding of investigation results","Explain the concepts of informed consent for an investigation using a template","Outline the principles of confidentiality including with whom investigation results may be shared","Facilitate your patient's understanding of investigation results"],
secs:[
{t:"Informed consent for an investigation", lo:[1,2], y:"H", h:`
<p class="why">Every test you order needs consent; the knowledge check asks what is essential.</p>
<p>Before more tests for Lincoln, he needs to understand <b>the good and the bad</b>: why the test, what it involves, the risks and benefits, and the alternatives (including not testing).</p>
<div class="box"><b>Essentials of valid consent:</b><ul><li>The patient has <span class="k">capacity</span> (assess it)</li><li>They are <span class="k">informed</span>, including material and special risks</li><li>Consent is <span class="k">voluntary</span></li></ul>A signed form is <b>not</b> essential; it only records the conversation.</div>
<p class="small">Much of this module is taught by video. The knowledge-check answers are not on the slides; the answers here follow standard Canadian teaching (consent in Ontario is based on capacity, with no fixed age).</p>
`},
{t:"Confidentiality: who can hear results", lo:[1,3], y:"H", h:`
<p class="why">Family members often ask for results; you need a clear default answer.</p>
<ul><li>Results belong to the patient. Share them <span class="k">only with the patient's consent</span> (or as the law requires), not with a spouse, ex-spouse or relative who asks.</li>
<li><b>Case:</b> Lincoln's ex-wife calls for his results. Answer: you cannot share them without his consent.</li>
<li><b>What if the patient is a minor?</b> In Ontario there is <span class="k">no set age of consent for health care</span>; it depends on <b>capacity</b>. A capable 15-year-old asking for oral contraception is entitled to confidentiality, so you cannot tell the parent without the teen's permission.</li></ul>
`},
{t:"Explaining results: ABCDE", lo:[1,4], y:"M", h:`
<p class="why">Breaking abnormal news well is a skill you will be assessed on in clinical skills.</p>
<table class="tbl"><tr><th>Letter</th><th>Step</th></tr>
<tr><td><b>A</b></td><td>Advance preparation: know the result and the plan</td></tr>
<tr><td><b>B</b></td><td>Build a therapeutic environment: privacy, time, support</td></tr>
<tr><td><b>C</b></td><td>Communicate well: plain words, check understanding</td></tr>
<tr><td><b>D</b></td><td>Deal with patient and family reactions</td></tr>
<tr><td><b>E</b></td><td>Encourage and validate emotions</td></tr></table>
<div class="case"><b>Home BP diary:</b> two months of readings around 150-160 / 90-93, above the 135/85 high-risk line. Explain what the numbers mean, what the risk is, and what happens next. A Framingham score can help show the patient his overall risk.</div>
<p>Summary: make sure the patient understands the test's risks and benefits, <span class="k">keep results confidential</span>, and discuss abnormal results <span class="k">clearly and considerately</span>.</p>
<p class="small">The BP diary slide names the patient "Peter", although the running case is Lincoln.</p>
`}],
rr:["Consent before any investigation: explain the good and the bad, risks, benefits, alternatives.","Valid consent needs capacity, information (including special risks) and voluntariness; a signed form is not essential.","Ontario has no fixed age of consent for treatment; it depends on capacity.","Results are confidential: share only with the patient's consent (not with an ex-spouse who asks).","A capable teen's request (e.g. contraception) stays confidential from parents.","ABCDE: Advance preparation, Build environment, Communicate well, Deal with reactions, Encourage and validate emotions.","Home BP 150-160/90-93 is above the 135/85 high-risk threshold.","Use a risk score (Framingham) to help the patient see overall risk."],
cards:[["What must a patient understand before a test?","Why it is done, what it involves, its risks and benefits ('the good and the bad'), and alternatives."],["Three essentials of valid consent?","Capacity, being informed (including special risks), voluntariness."],["Is a signed consent form essential?","No; it only documents the consent discussion."],["Is the legal age of consent 12 in Ontario?","False; there is no fixed age, it depends on capacity."],["Lincoln's ex-wife asks for his results. Can you tell her?","No, not without Lincoln's consent."],["A capable 15-year-old asks for the pill; her mother asks why she came. Can you say?","No; a capable minor's information is confidential."],["What does ABCDE stand for in sharing results?","Advance preparation, Build a therapeutic environment, Communicate well, Deal with reactions, Encourage and validate emotions."],["Home BP diary averages 155/92: how do you classify it?","Above the 135/85 high-risk threshold: elevated, needs discussion and follow-up."],["What tool can help show a patient overall CV risk?","A risk calculator such as the Framingham score."],["Three take-home points of the module?","Ensure the patient understands risks and benefits, maintain confidentiality, discuss abnormal results clearly and considerately."],["What decides whether a minor can consent in Ontario?","Their capacity to understand the decision, not their age."],["Who may you share a patient's results with?","The patient, and others only with the patient's consent or where the law requires."],["What does A in ABCDE involve?","Advance preparation: know the result, the plan and the setting before you meet the patient."],["What does E in ABCDE ask you to do?","Encourage and validate the patient's emotions."],["Why ask the patient to explain the result back?","To check understanding (part of communicating well)."]]},

{id:"w5-labresults", title:"Approach to Abnormal Tests: Lab", who:"Ola Ismail", y:2, mins:9,
big:"When a result doesn't fit, suspect the testing cycle before the patient: most errors are pre-analytical, so work through seven steps from confirming the discrepancy to calling the lab, and never diagnose from a single test.",
los:["Develop an approach to investigate discrepant laboratory results","Understand the impact of pre-analytical, analytical and post-analytical factors affecting test results","Understand the role of the laboratory in helping you understand results that don't fit with the clinical picture","Utilize the principles of laboratory stewardship to prepare for working in the health care system"],
secs:[
{t:"The brain-to-brain loop and where errors happen", lo:[2], y:"H", h:`
<p class="why">You can only hunt an error if you know every step where one can enter.</p>
<p>Labs are accredited (in Ontario by Accreditation Canada Diagnostics; elsewhere CAP or CLIA). About <span class="k">70% of medical decisions involve the lab</span>, and the WHO estimates 1 in 10 patients is harmed by unsafe care, over half preventably.</p>
<table class="tbl"><tr><th>Phase</th><th>Steps</th><th>Share of errors</th></tr>
<tr><td><b>Pre-analytical</b></td><td>Ordering, collection, identification, transport, preparation</td><td><span class="k">60-70%</span></td></tr>
<tr><td><b>Analytical</b></td><td>Analysis</td><td>5-15%</td></tr>
<tr><td><b>Post-analytical</b></td><td>Reporting, laboratorian's and physician's interpretation, action</td><td>15-25%</td></tr></table>
<p>A <b>lab error</b> is a defect anywhere in the cycle, from ordering the test to interpreting and acting on the result.</p>
`},
{t:"Step 1: is the result really discordant?", lo:[1], y:"M", h:`
<p class="why">Defining the problem tells you which phase to suspect.</p>
<p>A result can disagree with the <b>presentation</b>, with <b>previous results</b>, or with <b>other tests</b>. Ask: is it one result or several? Is it even the test that was ordered?</p>
<div class="case">A walk-in patient has HbA1c 6.7% but random glucose 3.3 mmol/L. Repeat: HbA1c 6.8%, random glucose 10.5. This turned out to be real (metabolic syndrome).</div>
<p><b>Diabetes Canada diagnosis:</b> <span class="k">FPG ≥7.0 mmol/L, 2-hour 75 g OGTT ≥11.1, or A1C ≥6.5%</span>.</p>
`},
{t:"Steps 2-4: hunt the error by phase", lo:[1,2], y:"H", h:`
<p class="why">These lists are your checklist when a result makes no sense.</p>
<table class="tbl"><tr><th>Step</th><th>Look for</th></tr>
<tr><td><b>2. Pre-analytical</b></td><td>Patient preparation; order entry error; <span class="k">misidentification</span> (at draw, labelling or aliquoting); collection problems (drawn from the infusion arm, too little volume, <span class="k">hemolyzed</span>, clotted); storage; delayed transport or centrifugation</td></tr>
<tr><td><b>3. Analytical</b></td><td>Instrument fault; undetected QC failure; mix-up or contamination; <span class="k">interference</span> (hemolysis, lipemia, icterus, high protein, antibody cross-reactivity, heterophilic antibodies); different methods between labs</td></tr>
<tr><td><b>4. Post-analytical</b></td><td>Transcription error; report not transmitted; wrong reference interval; failure or delay in reporting a <span class="k">critical value</span></td></tr></table>
`},
{t:"Steps 5-7: call the lab, retest, or accept it", lo:[1,3,4], y:"H", h:`
<p class="why">The lab is a consultant, and retesting must follow stewardship rules, not reflex.</p>
<ol class="steps"><li><b>Consult the lab (step 5):</b> they can explain why a result may be unreliable, suggest tests for interference, or run an alternative method.</li>
<li><b>Additional testing (step 6):</b> repeat, investigate interference, or use a different method, following <span class="k">Choosing Wisely and minimum retesting intervals</span>.</li>
<li><b>The result may be correct (step 7):</b> non-adherence or a real change in the patient's condition. Stay cautious.</li></ol>
<div class="box"><b>Take home:</b> <span class="k">never diagnose from a single test</span>; interpret results in the clinical context; lab professionals are there to help.</div>
`}],
rr:["Brain-to-brain loop: ordering → collection → identification → transport → preparation → analysis → reporting → interpretation → action.","Error share: pre-analytical 60-70%, analytical 5-15%, post-analytical 15-25%.","About 70% of medical decisions involve the lab; WHO: 1 in 10 patients harmed by unsafe care.","Step 1: is it discordant with presentation, prior results or other tests? One result or many?","Diabetes Canada: FPG ≥7.0, 2-h OGTT ≥11.1, A1C ≥6.5%.","Pre-analytical: misidentification, infusion-arm draw, hemolysis, clotting, under-filling, delays.","Analytical: QC failure, interference (hemolysis, lipemia, icterus, heterophilic antibodies), method differences.","Post-analytical: transcription error, wrong reference interval, delayed critical value.","Call the lab; retest within Choosing Wisely and minimum retesting intervals.","The result may be right (non-adherence, real change); never diagnose from a single test."],
cards:[["Three phases of the testing cycle?","Pre-analytical, analytical, post-analytical."],["Which phase causes most lab errors and how many?","Pre-analytical, 60-70%."],["Share of errors in the analytical phase?","5-15%."],["Share of errors in the post-analytical phase?","15-25%."],["What proportion of medical decisions involve the lab?","About 70%."],["Define a lab error.","A defect anywhere in the cycle, from ordering to interpreting and acting on the result."],["Three things a result can be discordant with?","The clinical presentation, previous results, other test results."],["Diabetes Canada diagnostic thresholds?","FPG ≥7.0 mmol/L, 2-h 75 g OGTT ≥11.1 mmol/L, or A1C ≥6.5%."],["Name three pre-analytical errors.","Any three: misidentification, wrong patient prep, drawing from the infusion arm, insufficient volume, hemolysis, clotting, storage, delayed transport or centrifugation."],["Name four sources of analytical interference.","Hemolysis, lipemia, icterus, high protein (also heterophilic or cross-reacting antibodies)."],["Name two post-analytical errors.","Any two: transcription error, failed transmission, inappropriate reference interval, delayed critical value."],["What can the lab do for a discordant result?","Explain unreliability, suggest interference tests, offer an alternate method."],["What rules govern repeat testing?","Choosing Wisely and minimum retesting intervals."],["If no error is found, why might the result be correct?","Non-adherence or a real change in the patient's condition."],["Key take-home of the module?","Never diagnose from a single test; interpret in clinical context."]]}
]}
]});
