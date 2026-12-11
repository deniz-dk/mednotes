// Week 9 · Red Cells & Anemia (Oct 26–29, 2026)
BK.weeks.push({n:9, title:"Red Cells & Anemia", blurb:"How the marrow makes blood, how to read a CBC and film, and how to sort anemia by red cell size into iron, globin, marrow, vitamin and destruction problems, then treat it.", groups:[
{name:"1 · Making blood and reading the CBC", lectures:[
{id:"w9-hemato", title:"Introduction to Hematopoiesis", who:"Dr. Nikhil Sangle", y:3, mins:6,
big:"One rare, self-renewing stem cell in the marrow makes every blood cell through stepwise maturation, so the marrow holds every stage while normal blood shows only the finished products.",
los:["Describe the steps of normal hematopoiesis in the fetus, newborn and adult","List factors affecting differentiation, maturation and proliferation of all hematopoietic cell lines","Under normal conditions, compare and contrast hematopoietic cells in the peripheral blood and bone marrow","Explain why bone marrow samples are taken at specific sites"],
secs:[
{t:"Where blood is made: embryo to adult", lo:[1], y:"H", h:`
<p class="why">Explains why a sick marrow can push blood-making back into the liver and spleen (extramedullary hematopoiesis), which shows up as hepatosplenomegaly.</p>
<p><b>Hematopoiesis</b> is the making of all blood components. The job moves from organ to organ before birth:</p>
<table class="tbl"><tr><th>Site</th><th>When</th><th>What it makes</th></tr>
<tr><td>Yolk sac</td><td>From <span class="k">day 18 (2–3 weeks)</span></td><td>Islands of red cells; also macrophages and megakaryocytes</td></tr>
<tr><td>AGM region (aorta, gonad, mesonephros)</td><td>Early</td><td>Lymphoid and non-lymphoid stem cells</td></tr>
<tr><td>Liver</td><td>Red cell progenitors by <span class="k">5–6 weeks</span></td><td>Red, myeloid and lymphoid lines (CFU-G, CFU-GEMM by 7 weeks)</td></tr>
<tr><td>Lymph plexuses, thymus</td><td>From 9 weeks</td><td>Mainly lymphocytes</td></tr>
<tr><td>Spleen</td><td>About the 4th fetal month</td><td>Progenitors settle there</td></tr>
<tr><td>Bone marrow</td><td><span class="k">Main site after week 24</span> (6th–7th month) and for life</td><td>Everything</td></tr></table>
<p>After birth, the marrow is normally the <span class="k">only</span> site. Liver and spleen stop making blood, but in severe stress or some blood disorders they can restart: <b>extramedullary hematopoiesis</b>.</p>
<p class="small">CFU = colony-forming unit; G = granulocyte, E = erythroid, MM = monocyte and megakaryocyte.</p>
`},
{t:"The stem cell and its two lineages", lo:[1,2], y:"H", h:`
<p class="why">Every later lecture on leukemia, MDS and aplastic anemia is a story about this stem cell or one of its branches going wrong.</p>
<ul><li>One <b>pluripotent hematopoietic stem cell (HSC)</b> is the origin of every cell in marrow and blood.</li>
<li>It is <span class="k">&lt;1% of marrow cells</span>, can <b>self-renew</b> (most sit resting), is very resilient, and can make <b>10 lineages</b>.</li>
<li>It has no distinctive look under the microscope (you can't tell it from a committed blast), so it's identified by surface markers: <span class="k">CD34 and CD117</span>.</li></ul>
<p>The HSC gives rise to committed (unipotent) progenitors, each able to form a colony (CFU). There are two big branches:</p>
<div class="cmp"><div><h5>Myeloid lineage</h5><ul><li>Red cells (erythroid)</li><li>Granulocytes (neutrophils, eosinophils, basophils/mast cells)</li><li>Monocytes</li><li>Megakaryocytes → platelets</li><li>Dendritic cells</li></ul></div><div><h5>Lymphoid lineage</h5><ul><li>B lymphocytes</li><li>T lymphocytes</li><li>NK cells</li></ul></div></div>
`},
{t:"What the marrow supplies: growth factors and stroma", lo:[2], y:"H", h:`
<p class="why">Several of these factors are drugs you'll prescribe (EPO, G-CSF), and knowing where they're made explains anemia in kidney disease.</p>
<p>To keep hematopoiesis going, the marrow must provide two things: <b>soluble growth factors</b> and a supportive <b>cellular scaffold (stroma)</b>.</p>
<table class="tbl"><tr><th>Growth factor</th><th>Main job</th></tr>
<tr><td>Stem cell factor (SCF, c-kit ligand)</td><td>Acts on early stem cells</td></tr>
<tr><td>GM-CSF</td><td>Granulocytes and macrophages</td></tr>
<tr><td>G-CSF (filgrastim, Neupogen)</td><td>Neutrophils; given to raise neutrophil counts</td></tr>
<tr><td>M-CSF</td><td>Monocytes and macrophages</td></tr>
<tr><td>Interleukins IL-3, IL-5, IL-6</td><td>Several lines (IL-5: eosinophils)</td></tr>
<tr><td><span class="k">Erythropoietin (EPO)</span></td><td>Red cells; <span class="k">made in the kidney</span></td></tr>
<tr><td><span class="k">Thrombopoietin (TPO)</span></td><td>Platelets; <span class="k">made in the liver</span></td></tr></table>
<p><b>Stroma</b>: vascular sinuses (endothelium with a thin basement membrane; they control release of mature cells into blood), reticular/adventitial cells, fat (also promotes hematopoiesis), bone cells (osteoblasts make growth factors) and extracellular matrix (fibronectin, collagens, proteoglycans) that anchors developing cells.</p>
`},
{t:"Maturation sequences", lo:[1,3], y:"H", h:`
<p class="why">You need the order of stages to read a smear: a stage that belongs in the marrow showing up in blood is abnormal.</p>
<table class="tbl"><tr><th>Line</th><th>Stages (youngest → oldest)</th></tr>
<tr><td>Granulocytes</td><td>Myeloblast → promyelocyte → myelocyte → metamyelocyte → band → segmented neutrophil</td></tr>
<tr><td>Red cells</td><td>Proerythroblast → basophilic → polychromatic → orthochromatic erythroblast (nucleated RBC) → <span class="k">reticulocyte</span> → mature RBC</td></tr>
<tr><td>Platelets</td><td>Megakaryoblast → promegakaryocyte → megakaryocyte sheds platelets</td></tr>
<tr><td>Monocytes</td><td>Monoblast → promonocyte → monocyte</td></tr></table>
<p>As red cells mature they fill with hemoglobin and then push out the nucleus. The reticulocyte has lost its nucleus but still holds some RNA.</p>
<p><b>Leukemia as a stuck assembly line:</b></p>
<ul><li>Arrest at the <span class="k">myeloblast</span> → acute myeloid leukemia (AML)</li>
<li>Arrest at the <span class="k">promyelocyte</span> → acute promyelocytic leukemia (APL)</li>
<li><span class="k">No arrest</span>, just far too many mature myeloid cells → chronic myeloid leukemia (CML)</li></ul>
`},
{t:"Marrow vs blood: what's normal where", lo:[3], y:"H", h:`
<p class="why">If a "marrow-only" cell turns up on a blood film, something is pushing immature cells out (marrow infiltration, severe stress, leukemia).</p>
<table class="tbl"><tr><th>Cell</th><th>Bone marrow</th><th>Peripheral blood</th></tr>
<tr><td>Megakaryocytes</td><td>Present</td><td>Absent</td></tr>
<tr><td>Blasts and promyelocytes</td><td>Present</td><td><span class="k">Absent</span></td></tr>
<tr><td>Myelocytes and metamyelocytes</td><td>Present</td><td>Absent</td></tr>
<tr><td>Bands and segmented granulocytes</td><td>Present</td><td><span class="k">Present</span></td></tr>
<tr><td>Erythroblasts / nucleated RBCs</td><td>Present</td><td><span class="k">Absent</span></td></tr></table>
<p class="small">Reticulocytes are normally present in blood in small numbers (about 1% of red cells, since about 1% of red cells are replaced each day); see Approach to Normocytic Anemia.</p>
`},
{t:"Getting a marrow sample", lo:[4], y:"M", h:`
<p class="why">Many anemias and all leukemias are diagnosed from the marrow, so know where and how it's sampled.</p>
<ul><li><b>Core (trephine) biopsy</b> with a Jamshidi needle from the <span class="k">posterior superior iliac spine</span>: the best site in adults and children. The <span class="k">anterior tibial shaft</span> can be used in infants. Aim for a 1–2 cm core; touch imprints are made before fixation.</li>
<li><b>Aspirate</b>: before or after the core, a separate puncture through the same incision, about 1.0 mL. Send for <b>cytogenetics</b> and <b>flow cytometry</b>.</li></ul>
<p>Why these sites: in adults, active (red) marrow has retreated to the central skeleton (pelvis, sternum, vertebrae), and the posterior iliac crest is large, superficial and away from vital organs. In infants, red marrow still fills the long bones, so the tibia works.</p>
<p class="small">The core shows architecture and cellularity (e.g. a fatty, empty marrow in aplastic anemia); the aspirate shows individual cell morphology.</p>
`}
],
rr:["Hematopoiesis: yolk sac (day 18) → liver (5–6 wk) → spleen (4th month) → bone marrow (main site after week 24, sole site after birth).","Extramedullary hematopoiesis = liver/spleen restart blood-making in severe stress or marrow disease.","HSC: <1% of marrow, self-renewing, 10 lineages, no distinctive morphology, CD34+ CD117+.","Myeloid lineage: RBC, granulocytes, monocytes, megakaryocytes. Lymphoid: B, T, NK.","EPO is made in the kidney; TPO in the liver; G-CSF (Neupogen) drives neutrophils.","Granulocytes: myeloblast → promyelocyte → myelocyte → metamyelocyte → band → seg.","Normal blood: no blasts, promyelocytes, myelocytes, nucleated RBCs or megakaryocytes; bands and segs are present.","AML = myeloblast arrest; APL = promyelocyte arrest; CML = no arrest, too many mature cells.","Marrow biopsy: posterior superior iliac spine (anterior tibia in infants); aspirate 1 mL for cytogenetics and flow."],
cards:[["First site of blood formation in the embryo, and when?","Yolk sac, from about day 18 (2–3 weeks)."],["When does the bone marrow become the main site of hematopoiesis?","After the 24th week of gestation (6th–7th month)."],["What is extramedullary hematopoiesis?","Blood-making outside the marrow (liver, spleen) in severe stress or some blood disorders."],["Surface markers of the hematopoietic stem cell?","CD34 and CD117."],["What fraction of marrow cells are stem cells?","Less than 1%."],["Name the myeloid lineage cells.","Red cells, granulocytes, monocytes, megakaryocytes/platelets (also eosinophils, basophils/mast cells, dendritic cells)."],["Name the lymphoid lineage cells.","B cells, T cells, NK cells."],["Where is EPO made? TPO?","EPO: kidney. TPO: liver."],["Brand name of G-CSF on the slide?","Neupogen (filgrastim)."],["Order of granulocyte maturation?","Myeloblast, promyelocyte, myelocyte, metamyelocyte, band, segmented neutrophil."],["Last red cell stage before the mature RBC?","Reticulocyte."],["Maturation arrest at the myeloblast stage causes?","Acute myeloid leukemia (AML)."],["Maturation arrest at the promyelocyte stage causes?","Acute promyelocytic leukemia (APL)."],["Which granulocyte stages are normally seen in blood?","Bands and segmented neutrophils only."],["Are nucleated RBCs normal in adult blood?","No: present in marrow, absent from normal blood."],["Preferred marrow biopsy site in adults? In infants?","Posterior superior iliac spine; anterior tibial shaft in infants."],["What is the marrow aspirate sent for?","Cytogenetics and flow cytometry (and morphology)."]]}
,
{id:"w9-fatigue", title:"Approach to Fatigue: Bloody Online Lab", who:"Drs. Cyrus Hsia, Nikhil Sangle, Ian H. Chin-Yee & Ziad Solh", y:3, mins:10,
big:"The CBC gives the numbers (Hb, MCV, RDW, platelets, white cells) and the blood film gives the shapes; anemia is a low Hb, the MCV sorts its causes into three bins, and each odd red cell shape points to a short list of diseases.",
los:["Describe an approach to anemia","List the indices of the complete blood count (CBC)","Describe the Coulter counter","Interpret common blood films in patients with anemia","Compare and contrast different red cell morphology on blood films","List disorders based on red cell morphology on blood films"],
secs:[
{t:"Reading a CBC report", lo:[1], y:"H", h:`
<p class="why">Every anemia question starts with a CBC printout: know which line is which and what "out of range" really means.</p>
<p>The <b>CBC</b> is a venous blood sample run through an analyser. It counts and sizes the cells; the <b>peripheral blood film</b> is the same blood smeared on a slide and looked at under the microscope. A <b>"CBC + diff"</b> (CBC/D) adds the <span class="k">white cell differential</span>: neutrophils, lymphocytes, monocytes, eosinophils, basophils.</p>
<table class="tbl"><tr><th>Line on the report</th><th>Means</th><th>Example reference range</th></tr>
<tr><td>LKC</td><td>Leukocytes (white cells)</td><td>4.0–10.0 ×10⁹/L</td></tr>
<tr><td>ERC</td><td>Erythrocyte (red cell) count</td><td>4.50–6.50 ×10¹²/L</td></tr>
<tr><td>Hemoglobin</td><td>Oxygen-carrying protein</td><td>135–170 g/L</td></tr>
<tr><td>HCT</td><td>Hematocrit: fraction of blood volume that is red cells</td><td>0.40–0.51</td></tr>
<tr><td>MCV</td><td>Mean cell volume: average red cell size</td><td>79.0–97.0 fL</td></tr>
<tr><td>RDW</td><td>Red cell distribution width: spread of sizes</td><td>12.0–15.0</td></tr>
<tr><td>MPV / Thrombocytes</td><td>Mean platelet volume / platelet count</td><td>7.1–11.1 fL / 150–400 ×10⁹/L</td></tr></table>
<p><b>Reference ranges</b> are set by each lab from its own reagents and healthy people, as the <span class="k">mean ± 2 standard deviations</span> (covers 95% of the "normal" population). So <span class="k">5% of healthy people fall outside</span>, and ranges differ between labs and between men and women.</p>
<p>The CBC does <b>not</b> include kidney, liver or thyroid function, glucose, cholesterol, calcium or electrolytes.</p>
<div class="case">The lab's example: WBC 0.9, Hb 83, MCV 86.2, platelets &lt;10, neutrophils 0.3. All three lines are low (<b>pancytopenia</b>) with a normal MCV.</div>
`},
{t:"The Coulter counter", lo:[2], y:"M", h:`
<p class="why">Explains where the MCV and RDW come from: the machine measures each cell's volume one at a time.</p>
<ol class="steps"><li><b>Setup</b>: a tube with a tiny aperture in its wall sits in a beaker of cells suspended in a weak electrolyte.</li>
<li><b>Electrodes</b>: one inside the tube, one outside; a current flows through the electrolyte across the aperture.</li>
<li><b>Aperture</b>: as each cell passes through, it displaces its own volume of electrolyte, so <span class="k">resistance rises in a pulse</span>.</li>
<li>Each pulse = one cell counted; the <b>pulse height is proportional to the cell's volume</b> (large cell, tall pulse).</li></ol>
<p>Averaging the volumes gives the MCV; the spread of volumes gives the RDW.</p>
`},
{t:"The cells and the red cell indices", lo:[1,2], y:"H", h:`
<p class="why">Each index answers a different question about the red cells; RDW is the one students forget.</p>
<div class="cmp"><div><h5>White cells (LKC)</h5><p>Five types on the differential. Neutrophils fight bacteria and fungi; lymphocytes fight viruses. 10–15 µm.</p></div>
<div><h5>Red cells (erythrocytes)</h5><p>Biconcave discs with no nucleus, organelles or granules, full of hemoglobin. 7–9 µm.</p></div>
<div><h5>Platelets (thrombocytes)</h5><p>Smallest cells, 1–3 µm. No nucleus but alpha granules, dense granules and lysosomes. Form a clot with clotting factors; low counts cause easy bruising and bleeding.</p></div></div>
<ul><li><b>Hemoglobin</b>: the main protein in red cells; each molecule binds up to 4 O₂.</li>
<li><b>Hematocrit</b>: volume of blood occupied by red cells, as 40–51% or 0.40–0.51.</li>
<li><b>MCV</b>: the <span class="k">average red cell size</span>, in femtolitres (fL).</li>
<li><b>RDW</b>: <span class="k">how variable</span> the sizes are. Two samples can share an MCV yet differ in spread; a mix of small and large cells gives a normal MCV but a high RDW.</li></ul>
`},
{t:"Anemia and the MCV differential", lo:[1], y:"H", h:`
<p class="why">This three-column table is the frame for the rest of the week.</p>
<p><b>Anemia</b> = hemoglobin below the reference range for age and sex. At LHSC: <span class="k">Hb &lt;135 g/L in adult males, &lt;115 g/L in females</span>. Anemia is a description, not a diagnosis: the cause (etiology) must be found, starting with a differential diagnosis sorted by MCV.</p>
<table class="tbl"><tr><th>Low MCV (&lt;79 fL): microcytic</th><th>Normal MCV (79–97 fL): normocytic</th><th>High MCV (&gt;97 fL): macrocytic</th></tr>
<tr><td>Iron deficiency<br>Thalassemia<br>Sideroblastic anemia<br>Lead poisoning<br>(Anemia of chronic disease)</td><td>Hemolytic anemias<br>Blood loss<br>Bone marrow / production disorders<br>(Anemia of chronic disease, MDS)</td><td>Megaloblastic (B12, folate deficiency)<br>Liver disease or alcohol<br>Hypothyroidism<br>Reticulocytosis<br>MDS</td></tr></table>
<p><b>Symptoms of anemia</b>: fatigue, dizziness, fainting; pallor, cold skin; shortness of breath; weakness; palpitations, fast heart rate; in severe anemia chest pain, angina or even heart attack, and low blood pressure. Yellowing (jaundice) and an enlarged spleen hint at hemolysis.</p>
<p class="small">This lab uses the LHSC MCV range of 79–97 fL, so "macrocytic" here is &gt;97 fL; many references use &gt;100 fL.</p>
`},
{t:"Red cell shapes from membrane and hemoglobin changes", lo:[3,4,5], y:"H", h:`
<p class="why">Film questions give a picture and ask for the cell name and its causes. Learn the shape, the cause and the reason together.</p>
<p>A normal red cell is a biconcave disc with a <b>central pallor about one third</b> of its diameter. <b>Anisocytosis</b> = varied sizes; <b>poikilocytosis</b> = varied shapes.</p>
<table class="tbl"><tr><th>Cell</th><th>Looks like</th><th>Causes</th><th>Why</th></tr>
<tr><td><b>Elliptocyte</b></td><td>Elongated oval</td><td>Hereditary elliptocytosis, <span class="k">severe iron deficiency</span></td><td>In iron deficiency, cells made with variable iron vary in size and shape, so RDW is high</td></tr>
<tr><td><b>Acanthocyte</b></td><td>No central pallor, irregular spiky projections</td><td>Liver disease, hyposplenism</td><td>Extra lipid in the membrane; excess membrane sticks out</td></tr>
<tr><td><b>Target cell</b></td><td>Dense spot in the pallor, like a bullseye</td><td>Liver disease/alcohol, <span class="k">thalassemia</span> (rarely severe iron deficiency), hyposplenism</td><td>Too much membrane for the cell volume; excess bulges in the centre</td></tr>
<tr><td><b>Spherocyte</b></td><td>Small, dense, no central pallor</td><td><span class="k">Hereditary spherocytosis, warm autoimmune hemolytic anemia</span></td><td>Membrane is taken off and the cell remodels into a sphere</td></tr>
<tr><td><b>Sickle cell</b></td><td>Elongated, pointed ends, no pallor</td><td>Sickle cell syndromes</td><td>Glutamate to valine at position 6 of β-globin; deoxy-HbS polymerises and stretches the cell</td></tr>
<tr><td><b>Bite cell</b></td><td>"Bite" taken out of the edge</td><td><span class="k">G6PD deficiency</span>, oxidant drugs (e.g. dapsone)</td><td>Denatured hemoglobin sticks to the membrane; the spleen rips that part away</td></tr></table>
`},
{t:"Fragments, teardrops, stacks and clumps", lo:[3,4,5], y:"H", h:`
<p class="why">These four point straight to a disease group: vessel damage, marrow infiltration, high plasma protein or cold antibodies.</p>
<table class="tbl"><tr><th>Finding</th><th>Looks like</th><th>Causes</th><th>Why</th></tr>
<tr><td><b>Schistocytes</b> (fragmented cells)</td><td>Fragments of varied shape: helmets, small spheres, bite-like pieces</td><td><span class="k">Microangiopathic hemolytic anemia</span>: DIC, TTP, HUS</td><td>Microthrombi in small vessels slice red cells as they pass</td></tr>
<tr><td><b>Teardrop cells</b></td><td>Cell drawn out to a tail</td><td><span class="k">Myelofibrosis, marrow infiltration</span></td><td>Cells are squeezed out of a scarred or crowded marrow</td></tr>
<tr><td><b>Rouleaux</b></td><td>Cells stacked in chains, "stack of coins"</td><td>Severe inflammation or infection; <span class="k">paraproteins (myeloma)</span></td><td>Extra plasma protein neutralises the negative charges that normally keep red cells apart</td></tr>
<tr><td><b>Agglutination</b></td><td>Irregular clumps from all directions</td><td><span class="k">Cold agglutinin disease</span> (cold autoimmune hemolytic anemia)</td><td>IgM is a large multimer that bridges many red cells at once</td></tr></table>
<p class="mn">Rouleaux line up in a row; agglutination clumps in all directions.</p>
<p class="small">The notes describe IgM as forming "tetramers"; IgM in blood is usually a pentamer. Either way it can bind several cells at once.</p>
`}
],
rr:["CBC = counts and sizes; film = shapes; CBC + diff adds the five white cell types.","Reference range = lab mean ± 2 SD (95% of healthy people); varies by lab and sex.","Coulter counter: each cell crossing the aperture makes a resistance pulse; pulse height ∝ volume.","MCV = average red cell size (fL); RDW = spread of sizes; high RDW in iron deficiency.","Anemia (LHSC): Hb <135 g/L men, <115 g/L women.","MCV bins: <79 microcytic (iron, thal, sideroblastic, lead), 79–97 normocytic (hemolysis, bleeding, marrow), >97 macrocytic (B12/folate, liver/alcohol, hypothyroid, retics, MDS).","Spherocytes: HS, warm AIHA; bite cells: G6PD; schistocytes: DIC/TTP/HUS; sickle cells: HbS.","Target cells: liver disease, thalassemia, hyposplenism; acanthocytes: liver disease, hyposplenism.","Teardrops: myelofibrosis/infiltration; rouleaux: myeloma/inflammation; agglutination: cold agglutinin (IgM)."],
cards:[["What does RDW measure?","The variability (spread) of red cell size."],["How are lab reference ranges usually defined?","Mean ± 2 standard deviations of a healthy population (about 95%)."],["How does the Coulter counter size cells?","Each cell displaces electrolyte at the aperture, causing a resistance pulse whose height is proportional to its volume."],["LHSC Hb cut-offs for anemia?","Below 135 g/L in men and 115 g/L in women."],["MCV cut-offs used in this lab?","Microcytic <79 fL, normocytic 79–97 fL, macrocytic >97 fL."],["Four microcytic causes on the lab table?","Iron deficiency, thalassemia, sideroblastic anemia, lead poisoning (plus anemia of chronic disease)."],["Five macrocytic causes on the lab table?","B12/folate deficiency, liver disease/alcohol, hypothyroidism, reticulocytosis, MDS."],["Normal size of red cells, white cells, platelets?","Red cells 7–9 µm, white cells 10–15 µm, platelets 1–3 µm."],["Causes of spherocytes?","Hereditary spherocytosis and warm autoimmune hemolytic anemia."],["Why do bite cells form?","Oxidised, denatured hemoglobin binds the membrane and the spleen removes that piece (G6PD deficiency, dapsone)."],["Causes of schistocytes?","Microangiopathic hemolytic anemia: DIC, TTP, HUS."],["Causes of target cells?","Liver disease/alcohol, thalassemia, hyposplenism (rarely severe iron deficiency)."],["Causes of acanthocytes?","Liver disease and hyposplenism."],["Causes of teardrop cells?","Myelofibrosis and marrow infiltration."],["Why do rouleaux form?","Excess plasma proteins (inflammation, myeloma paraprotein) neutralise the red cells' negative surface charge."],["Rouleaux vs agglutination?","Rouleaux stack in rows; agglutination clumps in all directions (cold agglutinin, IgM)."],["Molecular basis of sickle cells?","Glutamate to valine at position 6 of β-globin; deoxy-HbS polymerises."],["Elliptocytes are seen in?","Hereditary elliptocytosis and severe iron deficiency."]]}
]},
{name:"2 · Anemia sorted by cell size", lectures:[
{id:"w9-micro", title:"Approach to Microcytic Anemia", who:"Dr. Selay Lam", y:3, mins:12,
big:"Small red cells mean the cell couldn't make enough hemoglobin, either because heme is short (iron deficiency, inflammation, sideroblastic/lead) or globin is short (thalassemia); ferritin, RDW and the RBC count sort them.",
los:["Define anemia and microcytosis, and explain why reduced heme or globin synthesis makes small red cells","Describe the causes, presentation, diagnosis and management of iron deficiency anemia","Explain the mechanism of anemia of chronic inflammation and distinguish it from iron deficiency","Describe sideroblastic anemia and lead poisoning","Describe the thalassemias and distinguish them from iron deficiency"],
secs:[
{t:"Defining anemia and microcytosis", lo:[1], y:"H", h:`
<p class="why">Every anemia question starts here: is it anemia, and what is the MCV? The MCV picks which of the three lectures applies.</p>
<p><b>Anemia</b> = hemoglobin below the lab reference range: <span class="k">&lt;135 g/L in men, &lt;115 g/L in women</span>. The most used way to sort anemias is by red cell size, the <b>mean corpuscular volume (MCV)</b>: microcytic, normocytic or macrocytic.</p>
<p><b>Microcytic</b> = <span class="k">MCV &lt;80 fL</span> in someone who hasn't been transfused.</p>
<p><b>Why the cells are small:</b> red cell precursors keep dividing on schedule, but hemoglobin synthesis can't keep up. Each division happens before the cell is "full", so the extra divisions leave smaller, paler cells. Hemoglobin = heme (iron + porphyrin ring) + globin (4 chains), so the problem is one of two:</p>
<div class="cmp"><div><h5>Too little heme</h5><ul><li>Iron deficiency anemia</li><li>Anemia of chronic inflammation</li><li>Sideroblastic anemia / lead poisoning</li></ul></div><div><h5>Too little globin</h5><ul><li>Thalassemias (and some other hemoglobinopathies)</li></ul></div></div>
<div class="mn"><b>Mnemonic:</b> <b>TAILS</b> = <b>T</b>halassemia, <b>A</b>nemia of chronic inflammation, <b>I</b>ron deficiency, <b>L</b>ead, <b>S</b>ideroblastic.</div>
<p class="small">Each hemoglobin has 4 globin chains, each holding one heme with one ferrous (Fe²⁺) iron that carries one O₂. About 98% of oxygen in blood is carried by hemoglobin.</p>
`},
{t:"Iron deficiency: why it happens", lo:[2], y:"H", h:`
<p class="why">The most common anemia. Finding it is only half the job: you must always find out why the patient is iron deficient.</p>
<ul><li>About <b>2/3 of body iron is in hemoglobin</b>; the rest is stored as ferritin and hemosiderin (liver, macrophages).</li>
<li>Iron stores empty <i>before</i> anemia appears: <b>iron depletion</b> = iron deficiency without anemia. In reverse, during treatment the <span class="k">anemia corrects before the stores refill</span>.</li>
<li>We lose a fixed amount every day and can only control balance through <b>absorption</b>. Absorption needs <b>gastric acid</b> and an intact <b>duodenum and jejunum</b>. Heme iron (meat) is absorbed best, then organic iron, then iron salts.</li></ul>
<table class="tbl"><tr><th>Mechanism</th><th>Examples</th></tr>
<tr><td>Low intake</td><td>Diet (e.g. strict vegans)</td></tr>
<tr><td>Poor absorption</td><td><span class="k">Celiac disease</span>, atrophic gastritis, <i>H. pylori</i> gastritis, gastric bypass, medications</td></tr>
<tr><td>Higher demand</td><td>Pregnancy, growth, response to EPO therapy</td></tr>
<tr><td>Blood loss (most important)</td><td><span class="k">GI bleeding</span>; menstruation, fibroids; urinary loss; chronic intravascular hemolysis with hemoglobinuria (PNH, heart valve); pulmonary hemosiderosis; bleeding disorders (von Willebrand disease, HHT); marathon running; blood donation</td></tr></table>
<p class="small">In men and post-menopausal women, iron deficiency is GI blood loss until proven otherwise (standard teaching; the slide lists GI loss first).</p>
`},
{t:"Iron deficiency: diagnosis and management", lo:[2], y:"H", h:`
<p class="why">The classic exam case: a microcytic anemia with a reason to bleed. The first test is a serum ferritin.</p>
<p><b>History:</b> effects of low iron itself (<b>pica</b>, brittle nails, difficulty swallowing), effects of low O₂ delivery (fatigue, cardiorespiratory symptoms), and a cause (diet, malabsorption, bleeding). <b>Exam:</b> pallor, tachycardia, murmurs, heart failure; hair, nail (spoon nails) and tongue changes.</p>
<table class="tbl"><tr><th>Test</th><th>In iron deficiency</th></tr>
<tr><td>CBC</td><td>RBC count <b>low</b>, <span class="k">RDW high</span> (cells vary in size), <span class="k">platelets often high</span></td></tr>
<tr><td>Film</td><td>Hypochromic microcytes, anisocytosis (size variation), poikilocytosis (shape variation: target cells, elliptocytes/"pencil" cells)</td></tr>
<tr><td><span class="k">Ferritin</span> (best single test)</td><td><b>Low</b>. Cut-offs: &lt;15 is specific but misses many; <span class="k">&lt;30 µg/L: sensitivity 92%, specificity 98%</span>; &lt;41: sensitivity 98%, specificity 98%</td></tr>
<tr><td>Serum iron</td><td>Low</td></tr>
<tr><td>Transferrin / TIBC</td><td><span class="k"><b>High</b></span> (the body makes more carrier to grab scarce iron)</td></tr>
<tr><td>Transferrin saturation (iron ÷ TIBC × 100)</td><td>Low</td></tr>
<tr><td>Soluble transferrin receptor</td><td>High (rises with more red cell production and with less tissue iron)</td></tr>
<tr><td>Zinc protoporphyrin</td><td>High (zinc goes into the porphyrin ring when iron isn't there)</td></tr></table>
<p>The gold standard for iron stores is a <b>marrow aspirate</b> stained for iron, but it's invasive, so ferritin is used instead.</p>
<p><b>Management:</b> <span class="k">replace iron</span> (oral, IV, or transfusion if severe) <b>and search for the cause</b>. Drug details are in Pharmacological Treatment of Anemias.</p>
<div class="case">37-year-old professional tennis player, tired for a year, heavy postpartum bleeding, normal CBC 2 years ago. Hb 93, MCV 73, RDW 19.2 (high), platelets 413 (high), RBC 3.51 (low). Microcytic with high RDW, high platelets and a bleeding history → iron deficiency. First test: <b>serum ferritin</b> (not marrow, serum iron or electrophoresis).</div>
`},
{t:"Anemia of chronic inflammation", lo:[3], y:"H", h:`
<p class="why">The second most common anemia. Its iron studies look half like iron deficiency, so exams ask you to tell the two apart.</p>
<p><b>Mechanism:</b> inflammation (infection, cancer, autoimmune disease, metabolic syndrome) raises <b>IL-6</b>, which makes the liver overproduce <span class="k">hepcidin</span>. Hepcidin blocks <span class="k">ferroportin</span>, the channel iron uses to leave gut cells and macrophages. Iron gets locked in storage: plenty in the body, none available to the marrow = <b>functional iron deficiency</b>. Inflammation also blunts the marrow's response to EPO (relative EPO deficiency) and shortens red cell survival.</p>
<p class="flow">Inflammation → IL-6 → ↑ hepcidin → ferroportin blocked → iron trapped in macrophages and gut → marrow starved</p>
<p><b>Causes:</b> chronic infection (TB, lung abscess, endocarditis, osteomyelitis, HIV), inflammatory disease (RA, SLE, IBD), cancer (lymphoma, carcinoma, myeloma), alcoholic liver disease, heart disease, or no cause found.</p>
<p><b>Findings:</b> mild anemia, normocytic or mildly microcytic (<span class="k">MCV rarely &lt;75 fL</span>), <span class="k">ferritin normal-high or high</span>, marrow iron increased but stuck in macrophages. Usually little sign of end-organ effects from the anemia.</p>
<p><b>Management:</b> treat the underlying disease; transfusion seldom needed; EPO in severe cases.</p>
<table class="tbl"><tr><th></th><th>Iron deficiency</th><th>Chronic inflammation</th><th>Both</th></tr>
<tr><td>Serum iron</td><td>↓</td><td>↓</td><td>↓</td></tr>
<tr><td>Transferrin (TIBC)</td><td>↑</td><td>↓ to normal</td><td>↓</td></tr>
<tr><td>Transferrin saturation</td><td>↓</td><td>↓</td><td>↓</td></tr>
<tr><td>Ferritin</td><td><span class="k">↓</span></td><td><span class="k">Normal to ↑</span></td><td>↓ to normal</td></tr>
<tr><td>Soluble transferrin receptor</td><td>↑</td><td>Normal</td><td>Normal to ↑</td></tr>
<tr><td>sTfR / log ferritin</td><td>High (&gt;2)</td><td>Low (&lt;1)</td><td>High (&gt;2)</td></tr></table>
<p>The slide's algorithm (anemia + inflammation + transferrin saturation &lt;16%): ferritin <b>&lt;30</b> → iron deficiency; <b>&gt;100</b> → anemia of chronic disease; <b>30–100</b> → check soluble transferrin receptor (ratio &gt;2 = chronic disease with true iron deficiency, &lt;1 = chronic disease alone).</p>
<p class="small">Ferritin rises with inflammation (it's an acute phase reactant), so a "normal" ferritin in an inflamed patient doesn't exclude iron deficiency. The algorithm uses ng/mL, which equals µg/L.</p>
`},
{t:"Sideroblastic anemia and lead poisoning", lo:[4], y:"H", h:`
<p class="why">Rare, but the film and marrow findings are classic recognition items.</p>
<p>Heme synthesis happens partly in mitochondria. When it fails, iron that has been brought in can't be used and piles up in the mitochondria, which sit around the nucleus. On an iron stain this forms a ring: the <span class="k">ring sideroblast</span> (pathognomonic, seen in the marrow).</p>
<table class="tbl"><tr><th>Type</th><th>Causes</th></tr>
<tr><td>Congenital</td><td><span class="k">X-linked (most common)</span>, autosomal recessive</td></tr>
<tr><td>Acquired</td><td>Myelodysplastic syndrome; toxins (<span class="k">alcohol, lead</span>); drugs (anti-TB drugs, prior alkylator chemotherapy); <span class="k">vitamin B6 (pyridoxine) deficiency</span></td></tr></table>
<p><b>History:</b> family history (rare), alcohol, drugs, lead exposure (old house or paint, industrial work, ingestion, non-prescribed remedies). <b>Exam:</b> no severe effects of anemia; splenomegaly uncommon; signs of the cause.</p>
<p><b>Labs:</b> mild to moderate microcytic, hypochromic anemia; <b>basophilic stippling</b> (blue dots of RNA precipitate in the red cell, classic in lead); <span class="k"><b>Pappenheimer bodies</b></span> (iron granules); ring sideroblasts in the marrow; iron stores normal (slide).</p>
<p><b>Management:</b> remove the toxin (<b>chelation for lead</b>, avoid the chemical); pyridoxine helps only occasionally; transfusion sometimes; marrow transplant rarely.</p>
`},
{t:"Thalassemias: too little globin", lo:[5], y:"H", h:`
<p class="why">The mimic of iron deficiency. Giving iron to a thalassemia carrier does nothing, so you must tell them apart (more in Hemoglobinopathy).</p>
<p>Inherited globin gene mutations make <b>too few globin chains</b> (a quantitative defect), so less normal adult hemoglobin (<b>HbA = α₂β₂</b>) is made. Whichever chain is missing, the other is left in excess.</p>
<table class="tbl"><tr><th></th><th>α-thalassemia</th><th>β-thalassemia</th></tr>
<tr><td>Genes</td><td><span class="k">4 α genes, 2 on each chromosome 16</span></td><td><span class="k">2 β genes, 1 on each chromosome 11</span></td></tr>
<tr><td>Where common</td><td>Southeast Asia, Africa</td><td>Mediterranean</td></tr>
<tr><td>Excess chain forms</td><td><b>HbH (β₄)</b>: inclusions seen with brilliant cresyl blue stain</td><td>More <b>HbA₂ (α₂δ₂)</b> and <b>HbF (α₂γ₂)</b></td></tr>
<tr><td>Severity</td><td>1 gene lost = silent carrier · 2 = α-thal trait · 3 = HbH disease · <span class="k">4 = hydrops fetalis (stillbirth)</span></td><td>Thal minor (trait) / intermedia / major</td></tr>
<tr><td>HPLC (electrophoresis)</td><td><span class="k">Normal; can't rule it out</span> → α-globin gene studies or HbH inclusion test</td><td><span class="k">HbA₂ high</span></td></tr></table>
<p>Severity depends on how many genes are affected and whether it's a deletion or point mutation. Mild forms are found by chance; severe forms appear in early childhood with anemia from hemolysis and ineffective erythropoiesis, <b>short stature, jaundice and splenomegaly</b>. Ask about family history, ethnicity and prior CBCs.</p>
<p><b>Thalassemia vs iron deficiency:</b> both are microcytic and hypochromic with target cells, but in thalassemia the <span class="k">RBC count is higher (often normal or high)</span>, the <span class="k">RDW is normal</span> (cells are uniformly small) and platelets are normal. Basophilic stippling can be seen.</p>
<p><b>Management:</b> transfusions depending on severity; genetic counselling and family planning.</p>
<p class="small">The slide lists Hb Barts (γ₄) under β-thalassemia; standard teaching places Hb Barts in α-thalassemia, where excess fetal γ chains form tetramers (the hemoglobin of hydrops fetalis).</p>
`}
],
rr:["Anemia: Hb <135 g/L (men), <115 g/L (women). Microcytic: MCV <80 fL.","Microcytic = too little heme (iron deficiency, chronic inflammation, sideroblastic/lead) or too little globin (thalassemia): TAILS.","Iron deficiency: low RBC, high RDW, high platelets; hypochromic microcytes, pencil/target cells. Ferritin <30 = sens 92%, spec 98%.","Iron deficiency iron studies: ferritin ↓, iron ↓, TIBC ↑, saturation ↓, sTfR ↑, zinc protoporphyrin ↑. Treat iron AND find the cause (GI loss, menses, celiac).","Chronic inflammation: IL-6 → hepcidin → blocks ferroportin → functional iron deficiency. Ferritin normal/high, TIBC low-normal, MCV rarely <75.","Ferritin <30 → IDA; >100 → ACI; 30–100 → soluble transferrin receptor/log ferritin.","Sideroblastic: ring sideroblasts in marrow; X-linked congenital; acquired from MDS, alcohol, lead, drugs, B6 deficiency. Film: basophilic stippling (classic in lead) and Pappenheimer bodies; chelate lead.","α-thal: 4 genes (chr 16), HbH = β4, 4 deleted = hydrops; HPLC normal. β-thal: 2 genes (chr 11), HbA2 high on HPLC.","Thal vs IDA: thal has higher RBC count, normal RDW, normal platelets."],
cards:[["Hb cut-offs for anemia (men, women)?","<135 g/L in men, <115 g/L in women."],["MCV cut-off for microcytosis?","<80 fL (in a non-transfused person)."],["Why are red cells small when hemoglobin synthesis fails?","Precursors keep dividing on schedule while Hb lags, so extra divisions make smaller cells."],["TAILS?","Thalassemia, Anemia of chronic inflammation, Iron deficiency, Lead, Sideroblastic."],["Iron depletion vs iron deficiency anemia?","Depletion = low stores without anemia; stores empty before the Hb falls."],["During iron treatment, what normalises first: Hb or stores?","Hb; stores refill later."],["Where is iron absorbed, and what does absorption need?","Duodenum and jejunum; needs gastric acid."],["CBC pattern of iron deficiency?","Low RBC count, high RDW, high platelets, low MCV."],["Best first test to confirm iron deficiency?","Serum ferritin."],["Ferritin <30: sensitivity and specificity for iron deficiency?","92% sensitive, 98% specific."],["TIBC in iron deficiency vs chronic inflammation?","High in iron deficiency; low to normal in chronic inflammation."],["Key mediator of anemia of chronic inflammation?","Hepcidin (induced by IL-6), which blocks ferroportin."],["Ferritin in anemia of chronic inflammation?","Normal to high (iron trapped in macrophages)."],["How low does the MCV go in anemia of chronic inflammation?","Rarely below 75 fL."],["Pathognomonic marrow finding of sideroblastic anemia?","Ring sideroblasts (iron-laden mitochondria around the nucleus)."],["Most common congenital sideroblastic anemia inheritance?","X-linked."],["Vitamin deficiency causing sideroblastic anemia?","B6 (pyridoxine)."],["Blood film clue to lead poisoning?","Basophilic stippling."],["Number and location of α-globin genes?","4 genes, 2 on each chromosome 16."],["What is HbH?","A tetramer of β chains (β4), formed in α-thalassemia."],["Result of deleting all 4 α genes?","Hydrops fetalis (stillbirth)."],["HPLC finding in β-thalassemia trait?","Raised HbA2."],["Can a normal HPLC rule out α-thalassemia?","No; order α-globin gene studies or an HbH inclusion test."],["RBC count and RDW: thalassemia vs iron deficiency?","Thal: higher RBC count, normal RDW. IDA: low RBC count, high RDW."]]}
,
{id:"w9-normo", title:"Approach to Normocytic Anemia", who:"Dr. Selay Lam", y:3, mins:8,
big:"With normal-sized cells, the reticulocyte count asks one question: is the marrow trying? High retics mean cells are being lost or destroyed; low retics mean the marrow can't make them.",
los:["Explain the pathophysiology of the major causes of normocytic anemia","Explain the significance of the reticulocyte count as it relates to anemia","Compare and contrast the symptoms and signs of diseases associated with normocytic anemia","Using laboratory investigations, differentiate diseases associated with normocytic anemia","Explain the rationale for the management options of the most common types of normocytic anemia"],
secs:[
{t:"The reticulocyte count: is the marrow responding?", lo:[2], y:"H", h:`
<p class="why">In a normocytic anemia the <span class="k">next best test is the reticulocyte count</span>. It splits the whole differential in two.</p>
<ul><li>Red cell precursors mature in the marrow (the erythroblast stage takes about 6 days), then leave as <b>reticulocytes</b>.</li>
<li>A red cell lives about <span class="k">120 days</span>, then the spleen and the rest of the reticuloendothelial system (liver, marrow) remove it. So about <b>1% of red cells are replaced each day</b>.</li>
<li>Reticulocytes are young red cells that still hold RNA and ribosomes, seen only with a <b>supravital stain</b>.</li>
<li>A healthy marrow facing blood loss or hemolysis can raise reticulocyte output <span class="k">up to 6 times normal</span>.</li></ul>
<p>The logic: when you're anemic, the normal response is to make more red cells. <span class="k">If the reticulocyte count isn't raised in an anemic patient, production must be abnormal.</span></p>
<p class="flow">Normocytic anemia → reticulocyte count → high = increased turnover (loss or destruction) · normal/low = decreased production</p>
`},
{t:"The normocytic differential", lo:[1,4], y:"H", h:`
<p class="why">Learn the tree; the vignette will hand you the retic count and one more clue.</p>
<table class="tbl"><tr><th>Branch</th><th>Sub-type</th><th>Causes</th></tr>
<tr><td rowspan="1"><b>Decreased production</b> (low/normal retics)</td><td>Marrow pathology</td><td><b>Empty</b>: pure red cell aplasia, aplastic anemia · <b>Abnormal</b>: myelodysplastic syndrome · <b>Replaced</b>: myelophthisis</td></tr>
<tr><td></td><td>No marrow pathology</td><td>Anemia of chronic inflammation; anemia of renal disease</td></tr>
<tr><td><b>Increased turnover</b> (high retics)</td><td>Loss</td><td>Acute blood loss</td></tr>
<tr><td></td><td>Destruction</td><td>Hemolysis</td></tr></table>
<p>For marrow disease, history and exam are often non-specific (splenomegaly can occur in myelofibrosis and dyserythropoiesis). The diagnosis is usually made by <span class="k">marrow aspirate and core biopsy</span>, and treatment is aimed at the primary disease.</p>
`},
{t:"Empty marrow: red cell aplasia and aplastic anemia", lo:[1,3,5], y:"H", h:`
<p class="why">Two "empty marrow" diagnoses that differ in how many lines are lost: only red cells, or everything.</p>
<table class="tbl"><tr><th></th><th>Pure red cell aplasia (PRCA)</th><th>Aplastic anemia</th></tr>
<tr><td>What fails</td><td><span class="k">Red cells only</span>: normocytic anemia with severe reticulocytopenia and few or no erythroid precursors in the marrow</td><td><span class="k">All lines</span>: red cells, white cells and platelets (pancytopenia)</td></tr>
<tr><td>Causes</td><td>Congenital (<b>Diamond-Blackfan anemia</b>); acquired primary (autoimmune, incl. transient erythroblastopenia of childhood; myelodysplastic); secondary (chemicals, radiation, pregnancy, infection, drugs, autoimmune, blood or solid tumours)</td><td>Primary (hereditary, idiopathic); secondary (chemicals, radiation, infection, drugs, immune)</td></tr>
<tr><td>Symptoms</td><td>Anemia only: pallor, weakness, dyspnea. <b>No splenomegaly</b> expected</td><td>Anemia + <b>bleeding/bruising</b> (low platelets) + <b>recurrent infections</b> (low white cells)</td></tr>
<tr><td>Marrow</td><td>Missing erythroid precursors</td><td>Biopsy: <span class="k">cells replaced by fat</span></td></tr>
<tr><td>Treatment</td><td>Treat the cause</td><td>Blood products, antibiotics for neutropenic fever; <span class="k">immunosuppression (ATG, cyclosporine, steroids)</span>; <span class="k">marrow transplant</span> if eligible</td></tr></table>
<p class="small">Why immunosuppression works in aplastic anemia: most acquired cases are thought to be T cells attacking the stem cells (standard context, not on the slide).</p>
`},
{t:"Abnormal or replaced marrow: MDS and myelophthisis", lo:[1,3,4], y:"H", h:`
<p class="why">A blood film with immature cells points to a marrow being crowded out.</p>
<p><b>Myelodysplastic syndrome (MDS)</b>: an abnormal clone makes too few, ineffective cells. Common in older people, often a slight <b>macrocytic</b> anemia early, later any cytopenia or pancytopenia. Ask about past radiation, toxins and chemotherapy. Details in Myelodysplastic Syndrome.</p>
<p><b>Myelophthisis</b> = the marrow is <b>replaced</b> by something else:</p>
<ul><li>Myelofibrosis (scarring): splenomegaly, night sweats</li>
<li>Blood cancers: lymphoma, leukemia</li>
<li>Metastatic solid cancer, usually advanced (family history and screening history matter)</li></ul>
<p>Classic film: a <span class="k">leucoerythroblastic picture</span> (immature white cells and nucleated red cells in the blood, pushed out early) and often <span class="k">teardrop cells</span>.</p>
`},
{t:"No marrow disease: inflammation and kidney", lo:[1,5], y:"M", h:`
<p class="why">The common, unglamorous causes in hospital patients.</p>
<ul><li><b>Anemia of chronic inflammation</b>: mild to moderate anemia, often normocytic (variable or no microcytosis), normal iron stores, with a chronic inflammatory disease or cancer. Hepcidin traps iron and the marrow responds poorly to EPO (full mechanism in Approach to Microcytic Anemia). Treat the cause of the inflammation.</li>
<li><b>Anemia of renal disease</b>: the failing kidney makes too little <b>EPO</b>, so the marrow isn't told to make red cells. Treated with EPO (see Pharmacological Treatment of Anemias).</li></ul>
`},
{t:"High retics: bleeding or hemolysis", lo:[1,3,4], y:"H", h:`
<p class="why">A high reticulocyte count says the marrow is fine; now find where the cells are going.</p>
<p><b>Acute blood loss:</b> look for GI and non-GI sources (menstruation, fibroids, urinary loss, bleeding disorders such as von Willebrand disease or HHT).</p>
<p><b>Hemolysis</b> (destruction): red cells release heme, globin and iron. Heme becomes bilirubin; iron is recycled into ferritin/hemosiderin; cell enzymes such as LDH leak into plasma. That gives the hemolysis panel:</p>
<table class="tbl"><tr><th>Marker</th><th>In hemolysis</th></tr>
<tr><td>LDH</td><td><span class="k">↑</span></td></tr>
<tr><td>Indirect (unconjugated) bilirubin</td><td><span class="k">↑</span></td></tr>
<tr><td>Haptoglobin</td><td><span class="k">↓</span> (used up binding free hemoglobin)</td></tr>
<tr><td>Reticulocytes</td><td><span class="k">↑</span></td></tr></table>
<p>The causes and work-up are in Approach to Hemolytic Anemia.</p>
`}
],
rr:["Normocytic anemia: next test = reticulocyte count.","RBC lifespan ≈120 days, turnover ≈1%/day; retics hold RNA (supravital stain) and can rise up to 6× normal.","Anemia without a retic rise = production problem.","Low retics: marrow empty (PRCA, aplastic), abnormal (MDS), replaced (myelophthisis), or no marrow disease (chronic inflammation, renal/EPO).","High retics: acute blood loss or hemolysis (↑LDH, ↑indirect bili, ↓haptoglobin, ↑retics).","PRCA = red cells only (Diamond-Blackfan congenital); aplastic anemia = pancytopenia, fatty marrow.","Aplastic anemia Rx: blood products, treat neutropenic fever, ATG + cyclosporine + steroids, marrow transplant.","Myelophthisis: leucoerythroblastic film + teardrop cells (myelofibrosis, cancer infiltration).","Marrow disease is diagnosed by aspirate and core biopsy."],
cards:[["Next best test in a normocytic anemia?","Reticulocyte count."],["Normal red cell lifespan and daily turnover?","About 120 days; about 1% per day."],["How are reticulocytes seen?","Supravital stain (they still contain RNA and ribosomes)."],["How high can the reticulocyte count rise with bleeding or hemolysis?","Up to 6 times normal."],["Anemia with a low or normal reticulocyte count means?","Decreased production (marrow can't respond)."],["Three types of marrow pathology causing low production?","Empty (PRCA, aplastic anemia), abnormal (MDS), replaced (myelophthisis)."],["Which line is affected in pure red cell aplasia?","Red cells only."],["Congenital form of pure red cell aplasia?","Diamond-Blackfan anemia."],["How does aplastic anemia differ from PRCA?","Aplastic anemia affects all lines (pancytopenia): anemia, bleeding, infections."],["Marrow biopsy in aplastic anemia?","Hypocellular: hematopoietic cells replaced by fat."],["Immunosuppressive treatment of aplastic anemia?","Anti-thymocyte globulin (ATG), cyclosporine, corticosteroids; marrow transplant if eligible."],["Film findings in myelophthisis?","Leucoerythroblastic picture (immature WBCs and nucleated RBCs) and teardrop cells."],["Hemolysis lab panel?","↑ LDH, ↑ indirect bilirubin, ↓ haptoglobin, ↑ reticulocytes."],["Why are retics high in acute blood loss?","The healthy marrow responds to anemia by increasing output."],["Two normocytic anemias with no marrow pathology?","Anemia of chronic inflammation; anemia of renal disease (EPO deficiency)."]]}
,
{id:"w9-macro", title:"Approach to Macrocytic Anemia", who:"Dr. Selay Lam", y:3, mins:10,
big:"Big red cells come either from slowed DNA synthesis (megaloblastic: B12, folate, drugs, MDS), where the nucleus lags behind the cytoplasm, or from extra membrane or young cells (non-megaloblastic: alcohol, liver, retics, thyroid).",
los:["Explain the pathophysiology of the major causes of macrocytic anemia","Differentiate between megaloblastic and non-megaloblastic anemias","Compare and contrast the symptoms and signs of diseases associated with macrocytic anemia","Using laboratory investigations, differentiate diseases associated with macrocytic anemia","Explain the rationale for the management options of the most common types of macrocytic anemia"],
secs:[
{t:"Two families of big red cells", lo:[2], y:"H", h:`
<p class="why">The first sort in any macrocytic anemia: megaloblastic or not. It decides what you test next.</p>
<p><b>Macrocytic anemia</b> = anemia with <span class="k">MCV &gt;97 fL</span> (slide). The two main groups are <b>megaloblastic</b> and <b>non-megaloblastic</b>. Marrow morphology is the main way to separate them, but it's often not needed: the history, blood film and vitamin levels usually do the job.</p>
<div class="cmp"><div><h5>Megaloblastic</h5><ul><li><span class="k">Vitamin B12 deficiency</span></li><li><span class="k">Folate deficiency</span></li><li>Inherited defects of B12/folate metabolism</li><li>Drugs: nitrous oxide, antifolates, purine/pyrimidine synthesis inhibitors</li><li>Myelodysplastic syndrome</li></ul></div><div><h5>Non-megaloblastic</h5><ul><li>Extra membrane: <span class="k">liver disease, alcohol</span></li><li>Increased turnover: <span class="k">reticulocytosis</span></li><li>Lab artifact (clumping): multiple myeloma, autoimmune/cold agglutinin hemolysis</li><li>Myelodysplastic syndrome</li><li>Hypothyroidism</li><li>Cytotoxic drugs</li></ul></div></div>
<p class="small">The slide defines macrocytosis as MCV &gt;97 fL; many labs and textbooks use &gt;100 fL. Use the slide's number for this course.</p>
`},
{t:"What a megaloblast is", lo:[1,2], y:"H", h:`
<p class="why">"Know what megaloblasts are" is on the summary slide.</p>
<p>B12 and folate are needed to make DNA building blocks (purines and thymidine). Without them, <span class="k">DNA synthesis slows selectively</span> while RNA and protein synthesis carry on. The cytoplasm matures on time but the nucleus lags behind: <span class="k">nuclear-cytoplasmic dyssynchrony</span>.</p>
<p class="flow">↓ DNA synthesis → cell can't move from G2 into mitosis → keeps growing without dividing → large cell with immature, open nucleus = megaloblast</p>
<ul><li>Many affected cells die in the marrow or skip the last stages, so red cell life span is short (<b>ineffective erythropoiesis</b>, which also releases LDH and bilirubin).</li>
<li>All rapidly dividing cells are hit, so white cells, platelets and gut epithelium are affected too.</li></ul>
`},
{t:"Causes of B12 and folate deficiency", lo:[1,3], y:"H", h:`
<p class="why">The history usually gives the cause: diet, gut surgery, autoimmunity, alcohol or a drug.</p>
<table class="tbl"><tr><th></th><th>Vitamin B12</th><th>Folate</th></tr>
<tr><td>Diet</td><td><b>Vegans</b> (B12 comes only from animal foods)</td><td>Old age, poverty, goat's milk anemia (now rare thanks to mandatory folic acid fortification)</td></tr>
<tr><td>Stomach</td><td><span class="k">Pernicious anemia</span> (antibody to intrinsic factor); congenital lack of intrinsic factor; gastrectomy</td><td>-</td></tr>
<tr><td>Intestine</td><td><span class="k">Terminal ileum</span>: ileal resection, Crohn's disease; fish tapeworm</td><td>Extensive <b>jejunal</b> resection</td></tr>
<tr><td>Increased use</td><td>-</td><td><span class="k">Pregnancy</span>, lactation, prematurity, <span class="k">hemolytic anemia</span></td></tr>
<tr><td>Drugs</td><td>Nitrous oxide</td><td>Anticonvulsants, sulfasalazine; folate antagonists (<span class="k">methotrexate</span>, trimethoprim)</td></tr>
<tr><td>Mixed</td><td colspan="2">Liver disease, alcoholism</td></tr></table>
<p>Other megaloblastic drugs: antimetabolite chemotherapy that disturbs DNA synthesis (<b>hydroxyurea, azathioprine</b>), and inborn errors of metabolism.</p>
`},
{t:"Working up megaloblastic anemia", lo:[3,4,5], y:"H", h:`
<p class="why">The test that separates B12 from folate deficiency matters, because only B12 deficiency damages nerves.</p>
<p><b>History:</b> diet, GI surgery or malabsorption, autoimmune disease, alcohol, medications. <b>Exam:</b> anemia (pallor, edema, flow murmur, heart failure), malabsorption (weight loss, scars), epithelial atrophy (smooth tongue), and <span class="k">neurological signs in B12 deficiency only</span> (thought to be from methylmalonyl-CoA build-up).</p>
<table class="tbl"><tr><th>Test</th><th>Finding</th></tr>
<tr><td>CBC</td><td>Anemia &gt; low white cells and platelets</td></tr>
<tr><td>Film</td><td><span class="k">Oval macrocytes, hypersegmented neutrophils</span></td></tr>
<tr><td>Chemistry</td><td>Hemolysis markers (↑ bilirubin, ↑ LDH) from ineffective erythropoiesis</td></tr>
<tr><td>Marrow (if done)</td><td>Megaloblastic maturation, erythroid hyperplasia</td></tr>
<tr><td>Vitamins</td><td>Serum B12, RBC folate</td></tr>
<tr><td>Methylmalonic acid (MMA) and homocysteine</td><td><span class="k">Both high in B12 deficiency; only homocysteine high in folate deficiency</span></td></tr>
<tr><td>Autoantibodies</td><td>For pernicious anemia (anti-intrinsic factor)</td></tr></table>
<p><b>Management:</b> replace the vitamin (doses in Pharmacological Treatment of Anemias). <b>Prevention:</b> anyone with gastric or ileal resection should get <span class="k">B12 supplements after surgery automatically</span>; folate in pregnancy (neural tube defects) and in active hemolysis.</p>
<p class="small">The Schilling test is no longer available.</p>
`},
{t:"Non-megaloblastic causes", lo:[1,3,4,5], y:"H", h:`
<p class="why">If the vitamins are normal, think alcohol, liver, retics, thyroid, MDS, or a lab artifact.</p>
<table class="tbl"><tr><th>Cause</th><th>Why the cells are big</th><th>Clues and management</th></tr>
<tr><td><b>Liver disease</b></td><td>Extra cholesterol and phospholipid move from plasma lipoproteins into the membrane</td><td><span class="k">Target cells</span> (the cell's most efficient shape); short survival from hypersplenism. Treat the liver disease.</td></tr>
<tr><td><b>Alcohol</b></td><td>Direct toxicity to the marrow</td><td><span class="k">MCV usually 100–110 fL</span>; may have low platelets. Often mixed with liver disease, nutritional deficiency, iron deficiency from GI bleeding, sideroblastic changes. Stop alcohol, replace nutrients.</td></tr>
<tr><td><b>Reticulocytosis</b></td><td>Reticulocytes are larger than mature cells</td><td>Find the loss: bleeding vs hemolysis (↑ bilirubin, ↑ LDH, hemosiderinuria, ↓ haptoglobin)</td></tr>
<tr><td><b>Pseudomacrocytosis</b></td><td>Clumped red cells counted as one big cell</td><td><span class="k">Multiple myeloma, cold agglutinin disease</span></td></tr>
<tr><td><b>MDS</b></td><td>Abnormal DNA synthesis</td><td>Older patient, slight macrocytic anemia, later any cytopenia; <b>pseudo-Pelger-Huët</b> (bilobed) neutrophils. Needs marrow morphology and cytogenetics. Transfusion, EPO, chemotherapy, transplant.</td></tr>
<tr><td><b>Hypothyroidism</b></td><td>Not always macrocytic</td><td>Cold intolerance, depression, weight gain, hair loss, constipation, low BP and heart rate. Can coexist with <b>pernicious anemia</b> (both autoimmune). Treat with thyroid replacement.</td></tr></table>
<p class="small">MDS appears in both columns: it is megaloblastic-looking in the marrow but isn't a vitamin problem. More in Myelodysplastic Syndrome.</p>
`}
],
rr:["Macrocytic: MCV >97 fL (slide). Megaloblastic (B12, folate, drugs, MDS) vs non-megaloblastic (liver, alcohol, retics, artifact, MDS, hypothyroid, cytotoxics).","Megaloblast = slowed DNA synthesis → nucleus lags cytoplasm (nuclear-cytoplasmic dyssynchrony); ineffective erythropoiesis raises LDH and bilirubin.","B12: vegans, pernicious anemia (anti-IF), gastrectomy, terminal ileum (resection, Crohn's), fish tapeworm, nitrous oxide.","Folate: poor diet, alcohol, pregnancy, hemolysis, jejunal resection, methotrexate, trimethoprim, anticonvulsants.","Film: oval macrocytes + hypersegmented neutrophils. MMA + homocysteine both high = B12; homocysteine alone = folate.","Neuro signs = B12 only. Give B12 automatically after gastric or ileal resection; folate in pregnancy and hemolysis.","Liver disease: target cells. Alcohol: MCV 100–110, low platelets. Pseudomacrocytosis: clumping (myeloma, cold agglutinins).","MDS: older, pseudo-Pelger-Huët cells, needs marrow + cytogenetics. Hypothyroidism may coexist with pernicious anemia."],
cards:[["MCV cut-off for macrocytosis on the slide?",">97 fL."],["Two main groups of macrocytic anemia?","Megaloblastic and non-megaloblastic."],["Gold-standard way to separate them (though often unnecessary)?","Bone marrow morphology."],["What is the basic defect in megaloblastic anemia?","Selective reduction in DNA synthesis; cytoplasm matures faster than the nucleus."],["What is nuclear-cytoplasmic dyssynchrony?","Mature cytoplasm with an immature, open-chromatin nucleus: the megaloblast."],["Why are LDH and bilirubin high in B12 deficiency?","Ineffective erythropoiesis: megaloblasts die in the marrow."],["Antibody in pernicious anemia?","Antibody to intrinsic factor."],["Where is B12 absorbed? Folate?","B12: terminal ileum. Folate: jejunum."],["Two antifolate drugs causing megaloblastic anemia?","Methotrexate and trimethoprim."],["Two antimetabolites causing macrocytosis?","Hydroxyurea and azathioprine."],["Anesthetic gas that inactivates B12?","Nitrous oxide."],["Blood film in megaloblastic anemia?","Oval macrocytes and hypersegmented neutrophils."],["MMA and homocysteine in B12 vs folate deficiency?","B12: both high. Folate: only homocysteine high."],["Which deficiency causes neurological damage?","B12 only (methylmalonyl-CoA accumulation)."],["Who should automatically get B12 after surgery?","Patients with gastric or ileal resection."],["Typical MCV in alcohol-related macrocytosis?","100–110 fL."],["Why are red cells macrocytic in liver disease, and what shape appears?","Extra cholesterol/phospholipid in the membrane; target cells."],["Two causes of pseudomacrocytosis?","Multiple myeloma and cold agglutinin disease (red cell clumping)."],["Dysplastic neutrophil seen in MDS?","Pseudo-Pelger-Huët cell (bilobed nucleus)."],["Which autoimmune anemia can accompany hypothyroidism?","Pernicious anemia."]]}
]},
{name:"3 · Destruction and marrow failure", lectures:[
{id:"w9-hemolytic", title:"Approach to Hemolytic Anemia", who:"Dr. Selay Lam", y:3, mins:13,
big:"Prove hemolysis with the breakdown labs, then sort it with two tests: the DAT (is it antibody-mediated?) and the blood film (what shape are the damaged cells?).",
los:["Explain the pathophysiology of the major causes of hemolytic anemia","List laboratory tests used to evaluate RBC breakdown/destruction","Summarize the clinical steps used to evaluate a case with hemolytic anemia","Compare and contrast peripheral blood smear findings in different subtypes of hemolytic anemias"],
secs:[
{t:"Recognising hemolysis: clinic and labs", lo:[1,2,3], y:"H", h:`
<p class="why">Before you hunt for a cause, prove the red cells are being destroyed. These labs are the hemolysis "signature".</p>
<p><b>Hemolysis</b> = red cells broken down early, so they survive less than 120 days. It can be micro-, normo- or macrocytic depending on the cause, and is usually partly <b>compensated</b> by the marrow (reticulocytosis).</p>
<div class="cmp"><div><h5>Intravascular (inside vessels)</h5><ul><li>Cells burst in the circulation</li><li>Free Hb binds haptoglobin; the excess spills as <b>hemoglobinemia</b> (pink plasma) and <b>hemoglobinuria</b> (brown urine)</li><li>e.g. mechanical valves, MAHA, ABO transfusion reaction</li></ul></div><div><h5>Extravascular (in spleen and RES)</h5><ul><li>Spleen, liver, marrow remove damaged cells: an exaggeration of normal filtering</li><li>Spherocytes, splenomegaly, jaundice</li><li>e.g. warm AIHA, hereditary spherocytosis</li></ul></div></div>
<table class="tbl"><tr><th>Test</th><th>Hemolysis shows</th><th>Why</th></tr>
<tr><td>Reticulocytes</td><td><span class="k">↑</span></td><td>Marrow compensating</td></tr>
<tr><td>Unconjugated bilirubin</td><td><span class="k">↑</span></td><td>Heme → bilirubin in the RES</td></tr>
<tr><td>LDH</td><td><span class="k">↑</span></td><td>Enzyme leaks from red cells</td></tr>
<tr><td>Haptoglobin</td><td><span class="k">↓</span></td><td>Used up binding free Hb. Caveats: rises in inflammation (acute phase reactant), falls in liver failure (made in liver)</td></tr>
<tr><td>Blood film ("part of the physical exam")</td><td>Spherocytes, schistocytes, polychromasia (= reticulocytes), nucleated RBCs</td><td>Shape points to the cause. White cells and platelets usually normal or reactive</td></tr></table>
<p><b>History:</b> drugs, transfusions, heart valves, family history. <b>Symptoms:</b> fatigue, fevers and chills (acute episodes), jaundice, dark urine. <b>Exam:</b> splenomegaly (variable), hepatomegaly (less common: chronic hemolysis, extramedullary hematopoiesis), lymphadenopathy only if there's an underlying lymphoma or collagen vascular disease (SLE, RA).</p>
`},
{t:"Classifying hemolysis: inside out", lo:[1], y:"M", h:`
<p class="why">A framework for the differential: is the fault inside the cell or outside it?</p>
<table class="tbl"><tr><th></th><th>Hereditary (mostly intrinsic)</th><th>Acquired (mostly extrinsic)</th></tr>
<tr><td>Hemoglobin</td><td>Thalassemias (quantitative); HbS, HbC, HbE (qualitative)</td><td>-</td></tr>
<tr><td>Enzymes</td><td><span class="k">G6PD deficiency</span>, pyruvate kinase deficiency, glutathione pathway defects</td><td>-</td></tr>
<tr><td>Membrane</td><td><span class="k">Hereditary spherocytosis</span>, hereditary elliptocytosis</td><td><span class="k">PNH</span> (acquired membrane defect)</td></tr>
<tr><td>Immune</td><td>-</td><td>Autoantibodies (collagen vascular disease, lymphoma, drugs, idiopathic); alloantibodies (transfusion, mother-fetus); infection (<i>Mycoplasma</i>)</td></tr>
<tr><td>Non-immune</td><td>-</td><td>Mechanical (valves, DIC, TTP, HUS); physicochemical (burns, oxidants); infection (malaria, <i>Clostridium perfringens</i>)</td></tr></table>
`},
{t:"The two-step approach: DAT, then film", lo:[3,4], y:"H", h:`
<p class="why">The lecture's central algorithm. Expect a vignette with a film description and a DAT result.</p>
<p><b>Step 1: Direct antiglobulin test (DAT, direct Coombs).</b> The patient's red cells are mixed with antibodies against human IgG and C3. If the cells are coated, the reagent bridges them and they clump (positive).</p>
<p class="flow">DAT positive → IgG = <span class="k">warm AIHA</span> · C3 only = <span class="k">cold agglutinin disease</span> → look for the underlying cause</p>
<p><b>Step 2: if DAT negative, read the blood film.</b></p>
<table class="tbl"><tr><th>Film shows</th><th>Think</th><th>Next test</th></tr>
<tr><td><b>Spherocytes</b></td><td>AIHA, <span class="k">hereditary spherocytosis</span>, burns, PNH, liver disease</td><td>DAT, HS/PNH screen, liver tests</td></tr>
<tr><td><b>Elliptocytes</b></td><td>Hereditary elliptocytosis</td><td>-</td></tr>
<tr><td><b>Sickle cells</b></td><td>Sickle cell disease (not trait)</td><td>Sickledex, Hb electrophoresis</td></tr>
<tr><td><b>Schistocytes</b> (fragments)</td><td><span class="k">DIC, TTP, HUS</span>, mechanical valve, drugs</td><td>INR/PTT/fibrinogen, renal function, echo</td></tr>
<tr><td><b>Bite cells</b> (Heinz bodies)</td><td><span class="k">G6PD deficiency</span>, PK deficiency, drugs</td><td>G6PD level</td></tr>
<tr><td>Other: microcytes, targets, basophilic stippling</td><td>Thalassemia</td><td>Hb electrophoresis, gene sequencing, metals</td></tr></table>
<p><b>Target cells</b> also point to liver disease, post-splenectomy and hemoglobinopathies. <b>Microspherocytes</b> point to burns and clostridial sepsis.</p>
`},
{t:"G6PD deficiency", lo:[1,4], y:"H", h:`
<p class="why">The classic "hemolysis after a drug or infection" vignette, with bite cells on the film.</p>
<p>Red cells have no nucleus and can't replace damaged proteins, so they rely on <b>glutathione (GSH)</b> to neutralise oxidants. G6PD makes the NADPH (via the hexose monophosphate shunt) that keeps glutathione working. Without it, oxidants damage hemoglobin.</p>
<p class="flow">Oxidant stress → Hb sulfhydryl groups oxidised → Hb precipitates as <span class="k"><b>Heinz bodies</b></span> → spleen bites them out → <b>bite and blister cells</b></p>
<ul><li>The <span class="k">most common red cell enzyme defect</span>. <span class="k">X-linked recessive</span>, so mostly males; &gt;400 variants, most don't cause hemolysis. Common in Mediterranean, Asian and African ancestry.</li>
<li><b>Triggers:</b> <span class="k">infections</span> (phagocytes release H₂O₂), <span class="k">drugs</span> (antimalarials such as primaquine, sulfonamides, high-dose ASA).</li>
<li>Older red cells have less enzyme, so they lyse first. Hemolysis is both intra- and extravascular.</li>
<li>Variants: <b>G6PD A−</b> (about 10% of Black males in the USA) has normal activity but a short enzyme half-life, so milder. <b>Mediterranean</b> variants are more severe.</li></ul>
<p><b>Diagnosis:</b> DAT negative, bite/blister cells, Heinz bodies on supravital (methylene blue) stain, G6PD assay. <b>Treatment:</b> avoid triggers; folate; splenectomy in severe cases.</p>
<p class="small">G6PD levels can look falsely normal during an acute episode, because the oldest, most deficient cells have already lysed and young cells have more enzyme (standard teaching; the slide notes older cells are more susceptible).</p>
`},
{t:"Hereditary spherocytosis", lo:[1,4], y:"H", h:`
<p class="why">The classic cause of DAT-negative spherocytes, jaundice, splenomegaly and gallstones in a family.</p>
<ul><li><span class="k">Common (1 in 500), usually autosomal dominant</span>.</li>
<li>Defect in proteins that tie the membrane to its skeleton: <span class="k">spectrin, ankyrin, band 3</span>, protein 4.2. The lipid bilayer comes loose and sheds tiny vesicles: the cell loses surface but keeps its volume, so it rounds up into a sphere.</li>
<li>Spheres are rigid and can't squeeze through the spleen, so they're trapped and removed (extravascular).</li></ul>
<p><b>Clinical:</b> anemia of variable severity; <span class="k">aplastic crisis with parvovirus B19</span> (the virus briefly stops red cell production, and these patients can't tolerate even a short pause); splenomegaly; jaundice; <b>pigment gallstones</b> (40–50% need cholecystectomy).</p>
<p><b>Diagnosis:</b> <span class="k">DAT negative</span> + spherocytes; <b>flow cytometry for band 3</b> (EMA binding, also picks up ankyrin and spectrin defects); molecular/protein analysis. Osmotic fragility is neither sensitive nor specific.</p>
<p><b>Treatment:</b> folate 1 mg PO daily; <b>splenectomy</b> in severe cases, with vaccination against encapsulated bacteria beforehand and oral penicillin prophylaxis.</p>
`},
{t:"Immune hemolysis: autoimmune and alloimmune", lo:[1,3,4], y:"H", h:`
<p class="why">A positive DAT means antibody or complement is on the red cell. Warm vs cold changes the cause and the treatment.</p>
<table class="tbl"><tr><th></th><th>Warm AIHA (70%)</th><th>Cold agglutinin disease (30%)</th></tr>
<tr><td>Antibody</td><td><span class="k">IgG</span> (rarely IgA), binds at 37 °C, usually doesn't fix complement</td><td><span class="k">IgM</span>, binds at 4–30 °C, fixes complement</td></tr>
<tr><td>DAT</td><td>IgG ± C3</td><td><span class="k">C3 only</span> (the IgM falls off when warmed)</td></tr>
<tr><td>Hemolysis</td><td>Mostly extravascular: spleen eats antibody-coated cells</td><td>Usually extravascular (C3-coated cells cleared by the liver)</td></tr>
<tr><td>Film</td><td><span class="k">Spherocytes</span> (phagocytes nibble off membrane)</td><td>Red cell agglutination (clumps; can cause pseudomacrocytosis)</td></tr>
<tr><td>Causes</td><td>Idiopathic (60%); <b>CLL/lymphoma</b>; <b>SLE</b>; drugs (penicillin, quinidine, α-methyldopa)</td><td>Acute: <span class="k"><i>Mycoplasma</i>, infectious mononucleosis</span>. Chronic: lymphoproliferative disease, hepatitis</td></tr>
<tr><td>Treatment</td><td>1st: <span class="k">prednisone 1 mg/kg/day</span>; 2nd: splenectomy; 3rd: other immunosuppressants</td><td>Treat the cause. <span class="k">Steroids, splenectomy and immunosuppression don't work</span></td></tr></table>
<p class="small">A positive DAT doesn't always mean significant hemolysis. For cold antibodies, binding below 30 °C isn't clinically significant; titres and thermal amplitude are measured.</p>
<p><b>Alloimmune hemolysis</b> (antibodies against someone else's red cells):</p>
<ul><li><b>Hemolytic disease of the newborn</b>: an Rh− mother sensitised to Rh makes anti-Rh IgG, which crosses the placenta and lyses the Rh+ fetus's red cells.</li>
<li><b>Immediate hemolytic transfusion reaction</b>: mismatch (ABO, Kell, Duffy) → pre-existing IgM fixes complement → intravascular hemolysis.</li>
<li><b>Delayed hemolytic transfusion reaction</b>: hemolysis 5–10 days after transfusion, from a memory (anamnestic) response in someone sensitised before; the antibody screen was negative because titres were low.</li></ul>
`},
{t:"Infection, mechanical, thermal and PNH", lo:[1,4], y:"M", h:`
<p class="why">The non-immune acquired causes, each with a tell-tale film or test.</p>
<table class="tbl"><tr><th>Cause</th><th>Mechanism</th><th>Clue</th></tr>
<tr><td><b>Malaria</b></td><td>Merozoites burst out of red cells</td><td>Hemolysis with <b>fevers, chills, shakes</b>; massive splenomegaly; parasites on film</td></tr>
<tr><td><b>Clostridial sepsis</b></td><td>Bacterial enzymes digest membrane phospholipids</td><td><b>Microspherocytes</b></td></tr>
<tr><td><b>Mechanical</b></td><td>Shear stress: <span class="k">mechanical or damaged valves</span>, paravalvular leak; repetitive trauma (marathon running, bongo drumming)</td><td><span class="k">Schistocytes</span>, intravascular hemolysis</td></tr>
<tr><td><b>MAHA</b> (microangiopathic)</td><td>Fibrin strands in small vessels slice cells: DIC (check INR/PTT/fibrinogen), TTP, HUS, vasculitis, pre-eclampsia, malignancy, malignant hypertension</td><td>Schistocytes ± low platelets</td></tr>
<tr><td><b>Burns</b></td><td>Direct heat damage</td><td>Microspherocytes</td></tr>
<tr><td><b>PNH</b></td><td>Acquired clonal <span class="k"><i>PIGA</i></span> mutation → no <b>GPI anchor</b> → missing <span class="k">CD55 and CD59</span>, which normally protect cells from complement</td><td>Complement lyses red cells. DAT negative, spherocytes; diagnose by <span class="k">flow cytometry (PNH screen)</span></td></tr></table>
<p class="small">PNH and valve hemolysis lose iron in the urine (hemoglobinuria), so they can also cause iron deficiency (see Approach to Microcytic Anemia).</p>
`}
],
rr:["Hemolysis labs: ↑ retics, ↑ unconjugated bilirubin, ↑ LDH, ↓ haptoglobin (haptoglobin ↑ in inflammation, ↓ in liver failure).","Intravascular: hemoglobinemia, hemoglobinuria, schistocytes (valves, MAHA, ABO reaction). Extravascular: spleen/RES, spherocytes.","Algorithm: DAT + → IgG = warm AIHA, C3 = cold agglutinin. DAT − → film: spherocytes, elliptocytes, sickle, schistocytes, bite cells, targets.","Schistocytes: DIC, TTP, HUS, mechanical valve. Bite cells/Heinz bodies: G6PD.","G6PD: X-linked, most common enzymopathy; triggers infection, primaquine, sulfonamides, high-dose ASA. Avoid triggers.","HS: AD, 1:500, spectrin/ankyrin/band 3; DAT −, spherocytes, flow for band 3; parvovirus aplastic crisis, gallstones; folate, splenectomy (vaccinate + penicillin).","Warm AIHA (70%): IgG, 37 °C, spherocytes, CLL/SLE/drugs; prednisone 1 mg/kg → splenectomy → immunosuppressants.","Cold (30%): IgM, C3 on DAT, Mycoplasma/EBV/LPD; steroids and splenectomy don't work.","PNH: PIGA → no GPI anchor → no CD55/CD59 → complement lysis; flow cytometry."],
cards:[["Four lab markers of hemolysis?","↑ Reticulocytes, ↑ unconjugated bilirubin, ↑ LDH, ↓ haptoglobin."],["Two situations where haptoglobin is misleading?","Inflammation (raised, acute phase reactant) and liver failure (low, made in liver)."],["Signs of intravascular hemolysis?","Hemoglobinemia (pink plasma) and hemoglobinuria (brown urine)."],["Where does extravascular hemolysis occur?","Spleen and reticuloendothelial system (liver, marrow)."],["What does the DAT detect?","IgG and/or C3 bound to the patient's own red cells."],["DAT positive for IgG suggests? For C3 only?","IgG: warm AIHA. C3 only: cold agglutinin disease."],["Film finding with DIC, TTP, HUS or mechanical valves?","Schistocytes (red cell fragments)."],["Film finding in G6PD deficiency?","Bite and blister cells; Heinz bodies on supravital stain."],["Inheritance of G6PD deficiency?","X-linked recessive."],["Drugs that trigger G6PD hemolysis?","Antimalarials (primaquine), sulfonamides, high-dose ASA."],["Proteins defective in hereditary spherocytosis?","Spectrin, ankyrin, band 3, protein 4.2."],["Inheritance and frequency of hereditary spherocytosis?","Usually autosomal dominant; about 1 in 500."],["Test of choice for hereditary spherocytosis?","Flow cytometry for band 3 (osmotic fragility is not sensitive or specific)."],["Virus causing aplastic crisis in HS?","Parvovirus B19."],["Before splenectomy, what must patients get?","Vaccines against encapsulated bacteria; then oral penicillin prophylaxis."],["Warm AIHA: antibody class and temperature?","IgG, active at 37 °C."],["First-line treatment of severe warm AIHA?","Prednisone 1 mg/kg/day."],["Infections causing acute cold agglutinin disease?","Mycoplasma and infectious mononucleosis."],["Do steroids help cold agglutinin disease?","No; treat the underlying cause (steroids, splenectomy, immunosuppression ineffective)."],["Timing of a delayed hemolytic transfusion reaction?","5–10 days after transfusion (anamnestic response)."],["Mechanism of hemolytic disease of the newborn?","Rh− mother's anti-Rh IgG crosses the placenta and lyses Rh+ fetal red cells."],["Gene mutated in PNH?","PIGA (somatic, acquired)."],["Which proteins are missing from cells in PNH?","GPI-anchored CD55 and CD59 (complement regulators)."],["How is PNH diagnosed?","Flow cytometry (PNH screen)."],["Film finding in burns and clostridial sepsis?","Microspherocytes."]]}
,
{id:"w9-hgbopathy", title:"Hemoglobinopathy", who:"Drs. Indryas Woldie & Ziad Solh", y:3, mins:12,
big:"Hemoglobinopathies are either the wrong globin (sickle cell disease: HbS polymerises when deoxygenated and blocks vessels) or too little globin (thalassemia: the unpaired chains damage red cells); the number of genes hit sets the severity.",
los:["Discuss a general overview of hemoglobinopathies","Discuss the pathophysiology, clinical features and management of sickle cell disease","Discuss the pathophysiology, clinical features and management of thalassemias"],
secs:[
{t:"Hemoglobin genes and the fetal-to-adult switch", lo:[1], y:"H", h:`
<p class="why">Explains why β-chain diseases (sickle cell, β-thalassemia) only show up a few months after birth, and what an electrophoresis report is measuring.</p>
<ul><li>Hemoglobin is a tetramer of two α-like and two β-like chains ("a dimer of dimers").</li>
<li><b>α genes</b>: on <span class="k">chromosome 16</span>, two per chromosome, so <b>4 in total</b>. <b>β-like genes</b> (ε, γ, δ, β): on <span class="k">chromosome 11</span>, so 2 β genes in total.</li></ul>
<table class="tbl"><tr><th>Stage</th><th>Main hemoglobin</th></tr>
<tr><td>Embryo</td><td>ζ₂ε₂</td></tr>
<tr><td>Fetus</td><td><b>HbF</b> = α₂γ₂</td></tr>
<tr><td>Adult</td><td><span class="k">95% HbA (α₂β₂), 3% HbA₂ (α₂δ₂), &lt;2% HbF (α₂γ₂)</span></td></tr></table>
<p>α chains are made from early fetal life onward. β chains only take over from γ chains in the first months after birth, so a β-chain disease is hidden by HbF until then.</p>
<div class="cmp"><div><h5>Qualitative (abnormal Hb)</h5><ul><li>β-globin point mutations → sickle cell disease and its variants (HbS, HbC)</li></ul></div><div><h5>Quantitative (too little Hb)</h5><ul><li>Reduced α or β chains → thalassemia</li></ul></div></div>
`},
{t:"Sickle cell disease: genetics and mechanism", lo:[2], y:"H", h:`
<p class="why">The most common serious hemoglobinopathy in Canada. Everything that goes wrong flows from one event: HbS polymerising.</p>
<ul><li>Autosomal recessive disorder of the β-globin gene. <span class="k">HbS: glutamate replaced by valine</span> (a single nucleotide substitution). <b>HbC</b>: <span class="k">glutamate replaced by lysine</span>. Over 475 Hb variants exist.</li>
<li><span class="k">Deoxygenated HbS polymerises</span> into long fibres that bend the cell into a sickle. That is the primary event; it drives inflammation and cells sticking to vessel walls, which blocks small vessels.</li></ul>
<table class="tbl"><tr><th>Genotype</th><th>What it means</th></tr>
<tr><td><b>SS</b> (homozygous)</td><td>Two HbS genes: sickle cell disease</td></tr>
<tr><td><b>SC, Sβ-thal</b> (double / compound heterozygotes)</td><td>One HbS + another abnormal β gene, no normal β gene: also sickle cell disease</td></tr>
<tr><td><b>AS</b> (sickle trait)</td><td>One HbS + one normal gene: <span class="k">a normal life</span>. Counsel about passing it on. Rare problems: hematuria, glaucoma, extreme dehydration (can be fatal), medullary renal carcinoma</td></tr></table>
<p><b>Burden:</b> carrying HbS protects against malaria, which explains why it's common in people of African ancestry (and parts of India and the Middle East). About 5,000 people in Canada have SCD, 3,500 of them in Ontario. In the US, 1 in 12 African Americans carries the gene and 1 in 500 has the disease. A 2007 US study found a mean age at death of 38 years.</p>
`},
{t:"Complications of sickle cell disease", lo:[2], y:"H", h:`
<p class="why"><span class="k">Vaso-occlusion is the root cause of the complications</span>: any organ with small vessels can be infarcted.</p>
<table class="tbl"><tr><th>Complication</th><th>What to know</th></tr>
<tr><td><b>Vaso-occlusive (pain) crisis</b></td><td>Sickled cells block vessels → ischemic pain; the commonest reason for admission</td></tr>
<tr><td><b>Dactylitis</b> (hand-foot syndrome)</td><td>Painful swollen hands and feet; a common early sign, <span class="k">from about 6 months of age</span></td></tr>
<tr><td><span class="k">Acute chest syndrome</span></td><td>Life-threatening: <b>fever, hypoxia and a new chest infiltrate</b> (looks like pneumonia). Oxygen, empiric antibiotics, simple or exchange transfusion, ICU by severity</td></tr>
<tr><td><b>Stroke</b></td><td>Overt or "silent"; neurologic, cognitive and behavioural deficits</td></tr>
<tr><td><b>Kidney</b></td><td>Microvascular occlusion → hematuria, proteinuria, eventual renal failure</td></tr>
<tr><td><b>Spleen</b></td><td>Repeated infarcts → splenic atrophy ("<span class="k">autosplenectomy</span>") → risk of encapsulated bacteria (<i>S. pneumoniae</i>)</td></tr>
<tr><td>Others</td><td>Retinopathy, pulmonary hypertension, heart failure, gallstones, priapism, avascular necrosis, leg ulcers</td></tr></table>
`},
{t:"Diagnosing hemoglobinopathies", lo:[1,2,3], y:"H", h:`
<p class="why">You'll read screening and electrophoresis results. The pattern of percentages names the condition.</p>
<ul><li><b>Newborns:</b> screening is <span class="k">mandatory and standard of care in Canada</span>. It reports which hemoglobins are present, listed in order of amount, with F first (fetal Hb is expected at birth). <b>FA</b> = normal. <b>FS</b> = only F and S, no adult HbA (e.g. SS).</li>
<li><b>Adults:</b> <span class="k">Hb electrophoresis and/or HPLC</span>.</li></ul>
<table class="tbl"><tr><th></th><th>HbA</th><th>HbS</th><th>HbC</th><th>HbF</th><th>HbA₂</th></tr>
<tr><td>Normal</td><td>95–98%</td><td>0</td><td>0</td><td>&lt;1%</td><td>&lt;3.5%</td></tr>
<tr><td>β-thal minor</td><td>90–95%</td><td>0</td><td>0</td><td>1–3%</td><td><span class="k">&gt;3.5%</span></td></tr>
<tr><td>Sickle trait (AS)</td><td><span class="k">50–60%</span></td><td>35–45%</td><td>0</td><td>&lt;2%</td><td>&lt;3.5%</td></tr>
<tr><td>Sickle-β⁺ thal</td><td>5–30%</td><td>65–90%</td><td>0</td><td>2–10%</td><td>&gt;3.5%</td></tr>
<tr><td>Sickle-β⁰ thal</td><td>0</td><td>80–92%</td><td>0</td><td>2–15%</td><td>&gt;3.5%</td></tr>
<tr><td>HbSC disease</td><td>0</td><td>45–50%</td><td>45–50%</td><td>1–8%</td><td>&lt;3.5%</td></tr>
<tr><td>Homozygous SS</td><td><span class="k">0</span></td><td>85–95%</td><td>0</td><td>2–15%</td><td>&lt;3.5%</td></tr></table>
<p>Reading it: <b>no HbA</b> means no normal β gene (SS, Sβ⁰, SC). <b>HbA &gt; HbS</b> = trait. <b>HbA₂ &gt;3.5%</b> means a β-thalassemia gene is present.</p>
<p class="small">Ranges vary by lab. The neonatal screening table in the notes lists SC as "FS"; standard reporting is FSC for HbSC (FSA for Sβ⁺, FS for Sβ⁰). HPFH (hereditary persistence of fetal hemoglobin) = HbF production continues after birth.</p>
`},
{t:"Managing sickle cell disease", lo:[2], y:"H", h:`
<p class="why">Know the pain-crisis plan, the transfusion trap, and the three proven preventive measures: hydroxyurea, penicillin and stroke screening.</p>
<p><b>Vaso-occlusive crisis:</b></p>
<ol class="steps"><li>Supportive care: <span class="k">IV fluids, oxygen, pain control</span></li>
<li>Transfuse <span class="k">only</span> if supportive care fails, the patient is unstable, or <span class="k">Hb &lt;50 g/L</span>. Baseline Hb is about 70 g/L: transfusing because the CBC "looks anemic" is a common mistake</li>
<li>Treat the trigger if known</li></ol>
<p><b>Hydroxyurea</b> (disease-modifying, under-used): <span class="k">raises fetal hemoglobin</span> (which doesn't sickle), cuts pain crises and hospitalisations by about <b>50%</b>; needs close CBC monitoring.</p>
<p><b>Penicillin prophylaxis</b>: cut pneumococcal infection in children aged 3 months to 3 years by 84% (1986 study). Standard of care <span class="k">from birth until age 5</span>.</p>
<p><b>Health maintenance:</b> multidisciplinary clinic, growth and development, <b>immunisations</b> (influenza, pneumococcal, meningococcal, <i>H. influenzae</i>), <b>yearly retinal exam</b>, <span class="k">transcranial Doppler stroke screening</span> (high risk → exchange transfusion as primary prevention), iron overload screening. Lifestyle: no cold compresses, no swimming in cold water (cold triggers sickling). Never dismiss the patient's pain, and don't call patients "sicklers".</p>
<p><b>Cure:</b> stem cell transplant (in one series of 59 children, 93% survival, 84% event-free), limited by transplant mortality, graft-versus-host disease, no way to predict who will have severe disease, and few HLA-matched sibling donors. Gene therapy is experimental.</p>
<p class="small">Newer agents: L-glutamine (FDA approved 2017; not approved by Health Canada at the time of the notes), voxelotor and crizanlizumab (in trials when written).</p>
`},
{t:"β-thalassemia", lo:[3], y:"H", h:`
<p class="why">Severity runs from a harmless lab finding (minor) to lifelong transfusion (major). Know each level and what kills patients with major: iron.</p>
<p>Autosomal recessive; many kinds of mutation (deletions, transcription or translation defects), and the type sets severity. Too few β chains leave <b>excess α chains</b>, which precipitate and cause <span class="k">ineffective erythropoiesis, hemolysis and iron overload</span>.</p>
<table class="tbl"><tr><th>Type</th><th>Genetics</th><th>Features</th></tr>
<tr><td><b>Minor (trait)</b></td><td>Heterozygous</td><td>Microcytosis ± mild anemia, <span class="k">HbA₂ &gt;3.5%</span>. <b>No treatment</b></td></tr>
<tr><td><b>Intermedia</b></td><td>In between</td><td>Microcytic anemia, bone disease, splenomegaly. May need treatment</td></tr>
<tr><td><b>Major</b></td><td>Homozygous β⁰ or compound β⁰β⁺</td><td>Marked microcytosis, <span class="k">transfusion-dependent anemia</span>, very high HbF</td></tr></table>
<p class="small">Newer terms: transfusion-dependent (TDT) and non-transfusion-dependent thalassemia (NTDT).</p>
<p><b>Thal major</b> appears several months after birth as γ chains fade. Film: target cells, nucleated red cells, microcytosis, hypochromia. The marrow expands to compensate (<b>extramedullary hematopoiesis</b>): "hair-on-end" skull X-ray, facial bone deformity, hepatosplenomegaly.</p>
<div class="cmp"><div><h5>Non-iron complications</h5><ul><li>Bone expansion, osteoporosis</li><li>Extramedullary hematopoiesis, splenomegaly</li><li>Pulmonary hypertension, venous thrombosis</li></ul></div><div><h5>Iron-overload complications</h5><ul><li>Cardiomyopathy, cirrhosis</li><li>Diabetes, hypothyroidism, hypoparathyroidism, hypopituitarism</li><li>Delayed puberty, gonadal failure, short stature, bronzed skin</li></ul></div></div>
<p><b>Treatment of thal major:</b> without treatment, fatal by age 5; with transfusions alone, death in the twenties from iron overload. So:</p>
<ul><li>Multidisciplinary team; <span class="k">transfusions from an early age, target Hb 90–105 g/L</span></li>
<li><span class="k">Iron chelation</span>: <b>deferoxamine</b> (IM or SC), <b>deferasirox</b> (Exjade) and <b>deferiprone</b> (oral)</li>
<li>Splenectomy can reduce transfusion needs, but the spleen is a safe place for iron, so discuss with a hemoglobinopathy expert</li>
<li>Stem cell transplant: in 73 children, 87% survival and 82% thalassemia-free survival</li></ul>
`},
{t:"α-thalassemia: counting genes", lo:[3], y:"H", h:`
<p class="why">With four α genes, severity is simply how many are lost. Learn the five rows.</p>
<table class="tbl"><tr><th>Genes lost</th><th>Genotype</th><th>Name</th><th>Hb Barts (γ₄) at birth</th><th>Key points</th></tr>
<tr><td>1</td><td>−α/αα</td><td><b>Silent carrier</b></td><td>None</td><td>Microcytosis ± anemia; no treatment</td></tr>
<tr><td>2</td><td>−−/αα or −α/−α</td><td><b>α-thal trait</b></td><td>2–10%</td><td>Microcytosis, mild anemia; usually no treatment. <span class="k">A diagnosis of exclusion: rule out iron deficiency and avoid needless iron</span>; genetic test available</td></tr>
<tr><td>3</td><td>−−/−α</td><td><b>HbH disease</b></td><td>20–40%</td><td>HbH (β₄) 5–40% in adults; microcytosis, <span class="k">hemolytic anemia, splenomegaly</span>; needs transfusion and chelation. Found by HPLC/electrophoresis; HbH inclusions ("golf balls") on brilliant cresyl blue stain</td></tr>
<tr><td>4</td><td>−−/−−</td><td><b>Hydrops fetalis</b> (Barts disease)</td><td><span class="k">100%</span></td><td>No α chains at all → stillbirth, erythroblastosis</td></tr></table>
<p>The two-gene trait can be "cis" (both lost on one chromosome, −−/αα, common in Southeast Asia) or "trans" (one on each, −α/−α). Only cis carriers can pass on a −− chromosome, so two cis carriers can have a child with hydrops fetalis (standard genetics context).</p>
<p class="small">Hb Barts = tetramers of excess γ chains (fetal life, high O₂ affinity, can't deliver O₂). HbH = tetramers of excess β chains (after birth). Both form because α chains are missing.</p>
`}
],
rr:["Normal adult Hb: 95% HbA (α2β2), 3% HbA2 (α2δ2), <2% HbF (α2γ2). α genes ×4 on chr 16; β genes ×2 on chr 11.","SCD: AR; HbS = Glu→Val; deoxy-HbS polymerises → sickling, inflammation, adhesion → vaso-occlusion (root of all complications).","SCD includes SS, SC, Sβ-thal. Sickle trait (AS): normal life; rare hematuria, glaucoma, medullary renal carcinoma.","Complications: pain crisis, dactylitis (~6 months), acute chest syndrome (fever + hypoxia + infiltrate), stroke, nephropathy, autosplenectomy.","Diagnosis: mandatory newborn screening (FA normal, FS = no HbA); adults Hb electrophoresis/HPLC. No HbA = SS/Sβ0/SC; HbA2 >3.5% = β-thal gene.","Pain crisis: fluids, O2, analgesia; transfuse only if failing, unstable or Hb <50 (baseline ~70).","Hydroxyurea ↑HbF, halves crises; penicillin prophylaxis to age 5; vaccines; yearly retina; transcranial Doppler → exchange transfusion if high stroke risk.","β-thal: excess α chains → ineffective erythropoiesis, hemolysis, iron overload. Minor: HbA2 >3.5%, no Rx. Major: transfusions (target Hb 90–105) + chelation (deferoxamine, deferasirox, deferiprone); SCT curative.","α-thal: 1 gene silent, 2 trait (exclude iron deficiency), 3 HbH disease (hemolysis, splenomegaly), 4 hydrops fetalis (100% Hb Barts)."],
cards:[["Chromosome of the α-globin genes, and how many?","Chromosome 16; 4 genes (2 per chromosome)."],["Chromosome of the β-globin gene, and how many?","Chromosome 11; 2 genes."],["Composition of HbF? HbA2?","HbF α2γ2; HbA2 α2δ2."],["Why do β-chain disorders appear months after birth?","HbF (γ chains) dominates until β chains take over in the first months."],["Amino acid change in HbS? HbC?","HbS: glutamate → valine. HbC: glutamate → lysine."],["Primary molecular event in sickle cell disease?","Polymerisation of deoxygenated HbS."],["Inheritance of sickle cell disease?","Autosomal recessive."],["Triad of acute chest syndrome?","Fever, hypoxia, new chest infiltrate."],["Earliest common sign of SCD in infants?","Dactylitis (hand-foot syndrome), from about 6 months."],["Why are SCD patients at risk from pneumococcus?","Splenic infarction (autosplenectomy)."],["How is SCD diagnosed in adults?","Hb electrophoresis and/or HPLC."],["Electrophoresis: HbA 55%, HbS 40%. Diagnosis?","Sickle cell trait."],["Electrophoresis: no HbA, HbS 90%, HbA2 <3.5%. Diagnosis?","Homozygous SS disease."],["When to transfuse in a vaso-occlusive crisis?","Only if supportive care fails, the patient is unstable, or Hb <50 g/L."],["How does hydroxyurea help in SCD?","Raises fetal hemoglobin; cuts crises and hospitalisations by ~50%."],["Penicillin prophylaxis in SCD: until what age?","Age 5."],["Stroke screening test in children with SCD?","Transcranial Doppler; high risk → exchange transfusion."],["Three consequences of excess α chains in β-thalassemia?","Ineffective erythropoiesis, hemolysis, iron overload."],["Lab hallmark of β-thalassemia minor?","HbA2 >3.5% with microcytosis."],["Transfusion target in β-thal major?","Hb 90–105 g/L."],["Three iron chelators?","Deferoxamine (IM/SC), deferasirox (Exjade, oral), deferiprone (oral)."],["What kills transfused β-thal major patients without chelation?","Iron overload (cardiomyopathy, liver, endocrine failure)."],["α-thal: 3 genes lost = ?","HbH disease (hemolytic anemia, splenomegaly)."],["α-thal trait management?","Usually none; exclude iron deficiency to avoid unnecessary iron."],["Hb in hydrops fetalis?","100% Hb Barts (γ4); no α chains."]]}
,
{id:"w9-mds", title:"Myelodysplastic Syndrome", who:"Dr. Uday Deotare", y:2, mins:8,
big:"MDS is a clonal stem cell cancer whose marrow is full but makes broken cells that die before release, so an older patient has cytopenias (often macrocytic anemia) and a risk of AML; treatment is matched to risk.",
los:["Define myelodysplastic syndromes (MDS)","List the signs and symptoms associated with MDS","List the other diseases that may mimic MDS clinically (differential diagnosis)","List laboratory investigations used to diagnose MDS","List possible treatment options for MDS"],
secs:[
{t:"What MDS is", lo:[1], y:"H", h:`
<p class="why">The unexplained cytopenia (often macrocytic) in a patient over 60: think MDS once vitamins, drugs and infection are excluded.</p>
<p><b>MDS</b> = a group of <span class="k">clonal hematopoietic stem cell malignancies</span> defined by three features:</p>
<ol class="steps"><li><span class="k">Ineffective hematopoiesis</span> in one or more lines: cells can't mature properly and die in the marrow</li>
<li>So fewer cells reach the blood: <b>peripheral cytopenias</b> (anemia, thrombocytopenia, neutropenia)</li>
<li><span class="k">Risk of transformation to acute myeloid leukemia (AML)</span></li></ol>
<p>Analogy from the notes: the marrow is a car factory turning out faulty cars. They break down early, so there are fewer cars on the highway. The marrow is usually busy (hypercellular), yet the blood counts are low.</p>
<table class="tbl"><tr><th>Epidemiology</th><th>Causes</th></tr>
<tr><td>Incidence about 3–4 per 100,000, far higher in the elderly (perhaps 1 in 1,000). <span class="k">Median age at diagnosis 65–70</span>, so suspect it over age 60</td><td>Mostly idiopathic; years after <span class="k">chemotherapy, radiation</span> or environmental toxins; some hereditary; acquired mutations</td></tr></table>
`},
{t:"Clinical picture", lo:[2], y:"H", h:`
<p class="why">Symptoms come from whichever cell line is low, plus the effects of treatment (transfusions, iron overload).</p>
<table class="tbl"><tr><th>Cytopenia</th><th>How often at diagnosis</th><th>Symptoms</th></tr>
<tr><td><b>Anemia</b></td><td><span class="k">80%</span> (most frequent); usually <span class="k">macrocytic</span></td><td>Fatigue, shortness of breath, chest tightness</td></tr>
<tr><td><b>Neutropenia</b></td><td>40%</td><td>Infections, fevers</td></tr>
<tr><td><b>Thrombocytopenia</b></td><td>30%</td><td>Bruising, bleeding</td></tr>
<tr><td>Progression to AML</td><td>-</td><td>Constitutional symptoms, worsening cytopenias</td></tr></table>
<p><b>Impact:</b> poor quality of life from time spent getting transfusions, iron overload from repeated transfusions, hospital stays for infection and bleeding, leukemia risk and shorter survival. For society: transfusion costs, staff and hospital load.</p>
`},
{t:"Diagnosis and the differential", lo:[3,4], y:"H", h:`
<p class="why">MDS is a diagnosis of marrow morphology made after ruling out the mimics.</p>
<p><b>Mimics of pancytopenia ± macrocytosis:</b> severe infection (e.g. HIV, sepsis), drug toxicity (excluded by a careful history), other marrow production problems, liver disease (unlikely if counts are very low and liver enzymes only slightly up), <span class="k">B12/folate deficiency</span> (would need to be severe), and other malignancy (acute leukemia, lymphoma, other marrow cancers). "If all cells are affected, it is likely to be a bone marrow abnormality."</p>
<ol class="steps"><li>History again to rule out drug causes</li>
<li>B12 and folate levels</li>
<li>Infection work-up: blood cultures, HIV</li>
<li>CBC (anemia, often macrocytic; thrombocytopenia; neutropenia), ferritin (iron overload), peripheral blood film</li>
<li><span class="k">Bone marrow aspirate</span>: morphology (dysplasia), <b>flow cytometry</b> (counts immature cells/blasts), <b>cytogenetics</b> (confirms the clone, gives prognosis)</li>
<li>Bone marrow core biopsy</li></ol>
<table class="tbl"><tr><th>Line</th><th>Dysplasia you might see</th></tr>
<tr><td>Granulocytes</td><td><span class="k">Pseudo-Pelger-Huët</span> (bilobed) and hyposegmented, <b>hypogranular</b> neutrophils</td></tr>
<tr><td>Red cells</td><td>Nuclear budding/bridging, multiple nuclei, megaloblastic change, <b>ring sideroblasts</b> on iron stain</td></tr>
<tr><td>Megakaryocytes</td><td><b>Micromegakaryocytes</b>, separated or non-lobulated nuclei</td></tr></table>
<div class="case">53-year-old man: 6 months of fatigue, now 3 days of fever and productive cough. WBC 2.3 (neutrophils 1.2), Hb 95, MCV 105, platelets 97: <b>macrocytic pancytopenia</b>, bilateral pneumonia from neutropenia. B12/folate normal, HIV negative, cultures negative. Film: hypogranular, hyposegmented neutrophils. Marrow: hypercellular with dysplasia in all 3 lines → <b>MDS</b>.</div>
<p class="small">The notes say the dysplasia images, the FAB and WHO classification tables will not be specifically examined.</p>
`},
{t:"Classification and prognosis", lo:[4,5], y:"M", h:`
<p class="why">Risk decides treatment, so know what the prognostic score is built from, not the tables.</p>
<ul><li><b>FAB</b> (1976, revised 1982) was the first classification; median survival ranged from 0.6 to 6.9 years by subtype. Replaced by the <b>WHO</b> classification (2001, revised 2008 and 2016). You don't need to memorise either.</li>
<li><b>IPSS</b> (International Prognostic Scoring System, 1997) estimates survival from <span class="k">marrow blast %, chromosome (cytogenetic) abnormalities and number of cell lines with cytopenia</span>.</li>
<li>Also prognostic: <b>age</b> (&lt;60 does better than &gt;60), serum ferritin and transfusion need.</li></ul>
`},
{t:"Treatment by risk", lo:[5], y:"H", h:`
<p class="why">Lower-risk MDS is treated to feel better; higher-risk MDS is treated to change the disease.</p>
<table class="tbl"><tr><th></th><th>Lower risk (lower IPSS)</th><th>Higher risk (higher IPSS)</th></tr>
<tr><td>Goal</td><td>Quality of life, improve anemia and reduce transfusions, manage iron overload</td><td>Alter the course of disease, slow progression, improve survival or cure</td></tr>
<tr><td>Options</td><td>Supportive transfusions and antibiotics; <span class="k">growth factors: EPO ± G-CSF</span>; iron chelation; <b>lenalidomide</b> for del(5q)</td><td>Supportive care; <span class="k">hypomethylating agents (azacitidine, decitabine)</span>; high-dose (AML-type) chemotherapy; <span class="k">stem cell transplant</span></td></tr></table>
<p><b>Transfusion</b> is the backbone: anemia is the most frequent cytopenia, 60% develop severe anemia, and for 40% of patients transfusion is the only treatment. There is no single threshold; it depends on the patient and symptoms (most recently about <span class="k">Hb &lt;70 g/L</span>). It relieves fatigue and improves quality of life.</p>
<p><b>Iron overload</b>: suspect after &gt;20 units of red cells. Iron damages liver, heart, pancreas, brain, joints and endocrine glands and raises mortality. Monitor <b>ferritin</b> (and liver MRI). Start chelation in transfusion-dependent patients with iron-related organ damage or <span class="k">ferritin &gt;1000 µg/L</span>: <b>deferoxamine</b> (Desferal, injection) or <b>deferasirox</b> (Exjade, oral).</p>
<p><b>MDS with isolated del(5q)</b>: &lt;10% of MDS, more often women, median age about 65, macrocytic anemia with <b>normal or high platelets</b>. Good survival (about 12 years) and responds to oral <span class="k">lenalidomide</span> (Revlimid).</p>
<p><b>Azacitidine</b> improves survival and quality of life, reduces transfusions and delays transformation to AML. <b>Stem cell transplant</b> in selected younger, fit patients (generally up to 70) is the only potential cure. Despite these, most patients need ongoing supportive care and die of their disease.</p>
<p class="small">The notes describe del(5q) as "loss of the short arm of chromosome 5"; 5q is the long arm (p = short, q = long). The azacitidine benefit list is marked "not specifically examined".</p>
`}
],
rr:["MDS = clonal stem cell malignancy: ineffective hematopoiesis (cells die in marrow) → cytopenias + risk of AML.","Median age 65–70 (suspect >60); causes: idiopathic, prior chemo/radiation/toxins, hereditary.","At diagnosis: anemia 80% (usually macrocytic), neutropenia 40%, thrombocytopenia 30%.","Rule out mimics: B12/folate, drugs, infection (HIV, sepsis), liver disease, leukemia/lymphoma.","Diagnosis by marrow aspirate (morphology, flow for blasts, cytogenetics) + core biopsy; marrow usually hypercellular.","Dysplasia: pseudo-Pelger-Huët/hypogranular neutrophils, ring sideroblasts, micromegakaryocytes.","IPSS: marrow blasts, cytogenetics, number of cytopenias.","Lower risk: transfusion (sole therapy in 40%), EPO ± G-CSF, chelation (>20 units; ferritin >1000), lenalidomide for del(5q).","Higher risk: azacitidine/decitabine, AML-type chemo, stem cell transplant (fit, ≤70) = only cure."],
cards:[["Define MDS.","Clonal hematopoietic stem cell malignancies with ineffective hematopoiesis, peripheral cytopenias and risk of AML."],["Why are blood counts low when the MDS marrow is full?","Ineffective hematopoiesis: cells fail to mature and die in the marrow."],["Median age at MDS diagnosis?","65–70 years."],["Known causes of secondary MDS?","Prior chemotherapy, radiation, environmental toxins."],["Most common cytopenia in MDS and its usual MCV?","Anemia (80%), usually macrocytic."],["Percent with neutropenia and thrombocytopenia at diagnosis?","About 40% and 30%."],["Name four MDS mimics.","B12/folate deficiency, drug toxicity, severe infection (HIV), liver disease, other marrow malignancy."],["What do flow cytometry and cytogenetics add in MDS?","Flow counts blasts; cytogenetics confirms the clone and gives prognosis."],["Classic dysplastic neutrophil in MDS?","Pseudo-Pelger-Huët cell (bilobed, hypogranular)."],["Three IPSS components?","Marrow blast %, cytogenetic abnormalities, number of cytopenias."],["Proportion of MDS patients for whom transfusion is the only therapy?","About 40%."],["When to suspect transfusional iron overload?","After more than 20 units of red cells."],["When to start iron chelation in MDS?","Transfusion-dependent with iron-related organ damage or ferritin >1000 µg/L."],["Two chelators named in the MDS notes?","Deferoxamine (Desferal, injection) and deferasirox (Exjade, oral)."],["Growth factors used in lower-risk MDS?","EPO ± G-CSF."],["Drug for MDS with isolated del(5q)?","Lenalidomide (Revlimid), oral."],["Typical patient with del(5q) MDS?","Woman ~65 with macrocytic anemia and normal/high platelets; ~12-year survival."],["Hypomethylating agents for higher-risk MDS?","Azacitidine and decitabine."],["Only potentially curative treatment for MDS?","Hematopoietic stem cell transplant (fit patients, generally up to 70)."]]}
]},
{name:"4 · Treating anemia", lectures:[
{id:"w9-pharm", title:"Pharmacological Treatment of Anemias", who:"Dr. Cyrus C. Hsia", y:3, mins:9,
big:"Replace what the marrow is missing (iron, B12, folate or the EPO signal), always find and fix the cause, and transfuse only for brisk bleeding, symptoms or very low hemoglobin.",
los:["List treatment options for iron deficiency anemia","List changes seen in peripheral blood and bone marrow after receiving iron treatment","List side effects of various iron supplements","List indications for erythropoietin (EPO) therapy and the side effects related to treatment","Describe laboratory changes related to vitamin B12 and folate deficiencies","Describe the management of vitamin B12 and folate deficiencies"],
secs:[
{t:"Options, and when to transfuse", lo:[1], y:"H", h:`
<p class="why">Every anemia plan has two parts: fix the cause and replace what's missing. Transfusion is a bridge, not a cure.</p>
<p>Anemia means less oxygen delivery (98% of O₂ travels on hemoglobin): <b>dyspnea on exertion, fatigue, dizziness, palpitations</b>; signs are <b>pallor and tachycardia</b> (the heart raises output to compensate).</p>
<div class="cmp"><div><h5>Non-pharmacologic</h5><ul><li><span class="k">Identify and manage the underlying cause</span> (e.g. stop the bleeding)</li><li>Transfusion support</li></ul></div><div><h5>Pharmacologic</h5><ul><li>Iron (oral or IV)</li><li>Vitamin B12 (oral or IM)</li><li>Folate (oral)</li><li>Erythropoietin (SC or IV)</li></ul></div></div>
<p><b>Transfuse red cells when:</b> blood loss is brisk or expected to be significant; anemia is <span class="k">symptomatic</span> (hemodynamic instability, cardiorespiratory symptoms); or anemia is <span class="k">profound but asymptomatic (usually Hb &lt;70 g/L)</span>.</p>
<p><b>Draw diagnostic bloodwork before transfusing</b>: donor cells change results such as RBC folate and the hemoglobinopathy work-up.</p>
`},
{t:"Iron physiology that guides treatment", lo:[1], y:"M", h:`
<p class="why">Explains why oral iron takes months, and why some patients need IV iron.</p>
<ul><li><b>Total body iron</b> 2–5 g (about 40 mg/kg in women, 50 mg/kg in men): <b>2/3 in hemoglobin</b>, 1/3 in storage.</li>
<li>The body regulates iron only by <b>absorption</b>. Normal loss is small: <span class="k">about 1 mg/day in men, 2 mg/day in menstruating women</span>.</li>
<li>Diet gives 10–15 mg/day, about <b>10% absorbed</b> (≈1 mg/day, matching losses), mainly in the <span class="k">duodenum and proximal jejunum</span>.</li>
<li>Needs rise with menstruation (1–2 mg/day), <b>pregnancy (3–4 mg/day)</b>, rapid growth and blood loss.</li></ul>
<table class="tbl"><tr><th>Helps absorption</th><th>Hurts absorption</th></tr>
<tr><td>Heme iron from meat (absorbed intact; best bioavailability), then organic iron, then inorganic salts. Stomach acid and <b>vitamin C</b> (iron must be ferrous, Fe²⁺)</td><td>Phytates bind non-heme iron; chelators</td></tr></table>
`},
{t:"Oral and IV iron", lo:[1,2,3], y:"H", h:`
<p class="why">You will prescribe oral iron often. Know the preparations, what to expect and when, and the side effects.</p>
<table class="tbl"><tr><th>Oral preparation</th><th>Tablet (mg)</th><th>Elemental iron (mg)</th></tr>
<tr><td>Ferrous gluconate</td><td>300–325</td><td>30–36</td></tr>
<tr><td>Ferrous sulfate</td><td>300–325</td><td>60–66</td></tr>
<tr><td>Ferrous fumarate</td><td>300</td><td>90–100</td></tr>
<tr><td>Iron polysaccharide (Niferex, Feramax)</td><td>150</td><td>150</td></tr>
<tr><td>Heme iron polypeptide (Proferrin)</td><td>11</td><td>11 (heme iron)</td></tr></table>
<p>About 50–100 mg of iron is incorporated into hemoglobin per day. <span class="k">Avoid sustained-release or enteric-coated iron</span> (it passes the duodenum before dissolving).</p>
<p><b>Side effects:</b> <span class="k">common and dose-related, mostly GI</span>: nausea, epigastric pain, constipation or diarrhea. <span class="k">Overdose is acutely toxic and can be lethal</span>, especially in children: keep it in childproof containers.</p>
<p><b>IV iron</b> when the patient can't tolerate oral iron, can't absorb it, or is losing more than oral iron can replace.</p>
<p><b>What happens after iron starts (PB and marrow changes):</b></p>
<ol class="steps"><li>Marrow red cell precursors take up the iron for erythropoiesis</li>
<li><span class="k">Reticulocytosis in 5–7 days</span> (about 1 week)</li>
<li>Hb rises over <b>2–4 weeks</b>; MCV improves and the film returns toward normal</li>
<li>Anemia corrected by up to <b>3 months</b></li>
<li>Stores (ferritin) refill last: keep treating <span class="k">3–6 months after Hb normalises</span></li></ol>
<p><span class="k">Always look for the underlying cause and correct it.</span></p>
`},
{t:"B12 and folate: absorption and the key distinction", lo:[5], y:"H", h:`
<p class="why">Folate can fix the anemia of B12 deficiency while the nerve damage keeps progressing. That is why you must know which one is missing.</p>
<p>Both are needed for DNA synthesis, so rapidly dividing cells suffer: marrow makes <b>megaloblasts</b> (big precursors with open-chromatin nuclei and mature cytoplasm) and the GI epithelium thins. Film: <span class="k">hypersegmented neutrophils and oval macrocytes</span>.</p>
<table class="tbl"><tr><th></th><th>Vitamin B12 (cobalamin)</th><th>Folate</th></tr>
<tr><td>Source</td><td>Made only by bacteria; eaten in meat, fish, eggs, dairy</td><td>Green leafy vegetables, yeast, animal tissue</td></tr>
<tr><td>Daily need</td><td>About 2–5 µg</td><td>At least 50 µg</td></tr>
<tr><td>Liver stores</td><td>2–5 mg: lasts <span class="k">3–5 years</span></td><td>10–12 mg: lasts only <span class="k">3–4 months</span></td></tr>
<tr><td>Absorption</td><td>Acid frees B12 from food → binds R protein → pancreatic enzymes free it in the duodenum → binds <b>intrinsic factor</b> (from parietal cells) → absorbed in the <span class="k">terminal ileum</span>. 1–5% also crosses the whole gut by passive diffusion (why high-dose oral B12 can work)</td><td>Polyglutamates converted to monoglutamates at the <b>jejunal</b> brush border, then carried as methyl-THF</td></tr>
<tr><td>Deficiency effects</td><td>Megaloblastic anemia <b>+ neurologic damage</b>: peripheral neuropathy, posterior column demyelination (glove-stocking numbness, ↓ vibration and position sense), memory loss. <span class="k">Can be irreversible</span>, and can occur without anemia</td><td>Megaloblastic anemia only; <b>neural tube defects</b> in the fetus</td></tr></table>
<p><span class="k">Folic acid corrects the megaloblastic anemia of B12 deficiency but not the neurologic damage</span>, so separate B12 from folate deficiency before treating.</p>
<p class="small">The slides give B12 and folate daily requirements in mg (and folate diet as 200–250 mg); these are microgram (µg) amounts, as slide 29 shows for B12 (requirement 2–5 µg/day, intake 3–30 µg/day). The macrocytic lecture says megaloblasts stall at G2→M; this lecture says S phase. Either way, DNA synthesis is the bottleneck.</p>
`},
{t:"Replacing B12 and folate", lo:[6], y:"H", h:`
<p class="why">Doses and routes, and what response to expect.</p>
<table class="tbl"><tr><th></th><th>Vitamin B12</th><th>Folic acid</th></tr>
<tr><td>Route</td><td><span class="k">Parenteral (IM) needed for malabsorption</span> (e.g. pernicious anemia); high-dose oral may also work</td><td>Oral</td></tr>
<tr><td>Dose</td><td><span class="k">Cobalamin 100 mcg (up to 1000 mcg) IM daily for 1–2 weeks, then monthly for life</span>; or oral 1000–1200 mcg daily</td><td>Deficiency: <span class="k">1–5 mg/day</span>. Neural tube defect prevention: <span class="k">0.4 mg/day</span></td></tr>
<tr><td>Response</td><td>Blood response fast (<span class="k">within 48 h</span>); neurologic recovery slower</td><td>-</td></tr>
<tr><td>Also give when</td><td>-</td><td>Rapid red cell turnover, e.g. autoimmune hemolytic anemia</td></tr></table>
<p><span class="k">Always look for the underlying cause and correct it.</span></p>
`},
{t:"Erythropoietin", lo:[4], y:"H", h:`
<p class="why">The anemia of kidney disease is an EPO-deficiency state, and EPO is the treatment.</p>
<ul><li>The main regulator of red cell production. Made in the <span class="k">kidney (90%)</span>, a little in the liver, in response to <b>tissue hypoxia</b>. It acts specifically on erythroid progenitors to make them multiply and mature.</li>
<li>Normally EPO and Hb move in opposite directions: anemia → more EPO. Injected EPO raises Hb.</li></ul>
<table class="tbl"><tr><th>Indications</th><th>Toxicity</th></tr>
<tr><td><span class="k">Chronic renal failure</span> (EPO deficient)<br>Anemia in AIDS patients on antivirals<br>Chemotherapy-associated anemia<br>Before surgery, to avoid transfusion<br>MDS, to reduce transfusion needs</td><td>Few side effects, unlikely if <span class="k">Hb kept &lt;120 g/L</span><br><span class="k">Hypertension and thrombosis</span>, from a rapid rise in Hb</td></tr></table>
<p>Given subcutaneously or IV.</p>
`}
],
rr:["Treat anemia = fix the cause + replace iron/B12/folate/EPO; transfuse for brisk bleeding, symptoms, or asymptomatic Hb <70 g/L. Draw labs before transfusing.","Iron loss ~1 mg/day (men), 2 mg/day (menstruating); 10% of dietary iron absorbed in duodenum/proximal jejunum; pregnancy needs 3–4 mg/day.","Oral iron: ferrous gluconate 30–36, sulfate 60–66, fumarate 90–100 mg elemental. Avoid enteric-coated/sustained-release.","Iron SE: dose-related GI upset; overdose can kill children. IV iron if intolerant, malabsorbing, or losses exceed oral.","After iron: retics 5–7 days → Hb up 2–4 weeks → corrected by 3 months → continue 3–6 months to refill stores.","B12 stores last 3–5 y, folate 3–4 months. B12 needs intrinsic factor, absorbed in terminal ileum.","B12 deficiency = anemia + neuro (can be irreversible, can occur without anemia). Folate corrects the anemia but not the neuro damage.","B12: 100–1000 mcg IM daily 1–2 wk then monthly for life (or 1000–1200 mcg PO daily); blood response <48 h. Folate 1–5 mg/day; 0.4 mg/day for NTD prevention.","EPO (90% kidney): renal failure, chemo, AIDS, pre-op, MDS. Side effects HTN, thrombosis; keep Hb <120 g/L."],
cards:[["Transfusion threshold for asymptomatic profound anemia on the slide?","Usually Hb <70 g/L."],["Why draw blood before transfusing?","Donor cells alter tests such as RBC folate and the hemoglobinopathy work-up."],["Daily iron loss in men vs menstruating women?","About 1 mg/day vs 2 mg/day."],["Where is dietary iron absorbed, and what fraction?","Duodenum and proximal jejunum; about 10%."],["Iron need in pregnancy?","3–4 mg/day."],["Which oral iron salt has the most elemental iron per tablet?","Ferrous fumarate (90–100 mg)."],["Elemental iron in ferrous sulfate 300 mg?","About 60–66 mg."],["Why avoid enteric-coated iron?","It dissolves past the duodenum, where iron is absorbed."],["Main side effects of oral iron?","Dose-related GI upset: nausea, epigastric pain, constipation or diarrhea."],["Danger of iron in the home?","Overdose is acutely toxic and can be lethal (childproof containers)."],["Indications for IV iron?","Can't tolerate oral iron, can't absorb it, or losses exceed what oral iron can replace."],["First sign of response to iron, and when?","Reticulocytosis in 5–7 days."],["How long to continue iron after Hb normalises?","3–6 months, to replenish stores."],["How long do B12 stores last? Folate?","B12: 3–5 years. Folate: 3–4 months."],["Where is B12 absorbed and what does it need?","Terminal ileum; needs intrinsic factor from parietal cells."],["Which deficiency causes neurologic damage?","B12 (peripheral neuropathy, posterior column demyelination, memory loss)."],["Danger of giving folate alone in B12 deficiency?","Anemia corrects but neurologic damage continues."],["B12 replacement for pernicious anemia?","Cobalamin 100–1000 mcg IM daily for 1–2 weeks, then monthly for life."],["Can oral B12 work in malabsorption?","Yes, in large doses (1000–1200 mcg daily) via passive diffusion."],["How quickly does the blood respond to B12?","Within 48 hours (neurologic recovery is slower)."],["Folic acid dose for deficiency? For neural tube defect prevention?","1–5 mg/day; 0.4 mg/day."],["Where is EPO made?","Kidney (90%), small amount in the liver."],["Five indications for EPO?","Chronic renal failure, AIDS on antivirals, chemotherapy anemia, pre-op to avoid transfusion, MDS."],["Side effects of EPO and how to limit them?","Hypertension and thrombosis; keep Hb under 120 g/L."]]}
]}
]});
