// Week 9 · study sheet (organised by idea, not by lecture)
BK.sheets[9]={center:"Red cells & anemia",sub:"Where do red cells come from, how big are they, is the marrow trying, are they being destroyed, and what do we replace?",
branches:[
{t:"Making and measuring blood",q:"Where are blood cells made, and what does the CBC tell you about them?",img:"img/w9-hemato-01-14.jpg",cap:"One stem cell, two lineages",n:[
["Sites","Yolk sac → liver and spleen → <span class='k'>bone marrow</span>. Adults: pelvis, sternum, vertebrae, proximal long bones. Sample at the posterior iliac crest: aspirate (morphology, flow, cytogenetics) + core biopsy (cellularity)."],
["Lineages","HSC (CD34+) → <span class='k'>myeloid</span> (red cells, platelets, granulocytes, monocytes) or <span class='k'>lymphoid</span> (B, T, NK). Growth factors: EPO (kidney), TPO (liver), G-CSF."],
["Red cell path","Pronormoblast → normoblasts → nucleus expelled → <span class='k'>reticulocyte</span> → mature red cell. Blasts and nucleated red cells belong in the marrow, not the blood."],
["CBC","Hb, Hct, <span class='k'>MCV</span> (average size), <span class='k'>RDW</span> (spread of sizes), platelets, WBC + diff. Reference range = mean ± 2 SD. Coulter counter: pulse height ∝ cell volume."],
["Anemia","Hb below range for age and sex (LHSC: <span class='k'>&lt;135 g/L men, &lt;115 g/L women</span>). A finding, not a diagnosis: sort by MCV, then by reticulocyte count."]],
x:"Film shapes are listed under each cause below."},
{t:"Small cells: iron or globin?",q:"Microcytic anemia: is it iron deficiency, inflammation, thalassemia or a heme synthesis problem?",img:"img/w9-micro-03-31.jpg",cap:"Iron deficiency vs anemia of chronic inflammation",n:[
["Iron deficiency","Commonest anemia. Usually <span class='k'>blood loss</span> (menses; in men and postmenopausal women, GI loss until proven otherwise). High RDW, pencil cells, often high platelets. <span class='k'>Ferritin &lt;30 µg/L</span> = iron deficient."],
["Chronic inflammation","IL-6 → <span class='k'>hepcidin</span> → blocks ferroportin → iron trapped. Ferritin normal/high, TIBC low. Ferritin 30–100: need further tests; &gt;100 rules out iron deficiency."],
["Thalassemia trait","Microcytosis out of proportion to anemia, high RBC count, normal iron. Normal RDW. β-trait: <span class='k'>HbA2 &gt;3.5%</span>. α-trait: normal HPLC, needs gene studies. Don't give iron."],
["Sideroblastic / lead","Heme synthesis defects. <span class='k'>Ring sideroblasts</span> in marrow; lead: <span class='k'>basophilic stippling</span> and Pappenheimer bodies."]],
x:"Treatment: oral vs IV iron, see 'Treating anemia'."},
{t:"Normal-sized cells: is the marrow trying?",q:"With a normal MCV, does the reticulocyte count point to loss or to a failing factory?",img:"img/w9-normo-04-17.jpg",cap:"Normocytic anemia by reticulocyte response",n:[
["High retics","Marrow is fine: <span class='k'>bleeding or hemolysis</span> (high LDH, unconjugated bilirubin, low haptoglobin)."],
["Low retics: empty marrow","<span class='k'>Aplastic anemia</span>: pancytopenia, fatty marrow; ATG + cyclosporine or transplant. <span class='k'>PRCA</span>: red cells only, no erythroid precursors (Diamond-Blackfan if congenital)."],
["Low retics: abnormal or replaced","<span class='k'>MDS</span>: clonal, dysplastic, ineffective hematopoiesis, older patients, risk of AML. <span class='k'>Myelophthisis</span>: teardrops + leucoerythroblastic film."],
["Low retics: no marrow disease","Anemia of inflammation; <span class='k'>kidney disease (low EPO)</span>."],
["MDS management","Lower risk: transfusion, EPO ± G-CSF, chelation (&gt;20 units, ferritin &gt;1000 µg/L), <span class='k'>lenalidomide for del(5q)</span>. Higher risk: <span class='k'>azacitidine/decitabine</span>, transplant (only cure)."]],
x:"MDS often has big cells too: see 'Big cells'."},
{t:"Big cells: DNA can't keep up",q:"Macrocytic anemia: megaloblastic (B12, folate, drugs) or not?",img:"img/w9-macro-05-8.jpg",cap:"Normoblastic vs megaloblastic maturation",n:[
["Megaloblastic","Nucleus lags behind cytoplasm. <span class='k'>Oval macrocytes + hypersegmented neutrophils</span>; LDH and bilirubin up from ineffective erythropoiesis."],
["B12 causes","<span class='k'>Pernicious anemia</span> (anti-intrinsic factor), gastrectomy, terminal ileum disease or resection, vegan diet. Neurological damage."],
["Folate causes","Poor diet, alcohol, small bowel disease, increased use (pregnancy, hemolysis), folate antagonists (methotrexate, trimethoprim)."],
["Telling them apart","<span class='k'>MMA + homocysteine high = B12</span>; homocysteine alone high = folate."],
["Non-megaloblastic","Alcohol, liver disease, hypothyroidism, <span class='k'>reticulocytosis</span>, MDS (pseudo-Pelger-Huët), drugs (hydroxyurea)."]],
x:"Slide cut-off for macrocytosis is MCV &gt;97 fL (many references use &gt;100)."},
{t:"Cells destroyed early",q:"Hemolysis and hemoglobinopathies: who is destroying the red cells, and why?",img:"img/w9-hemolytic-06-19.jpg",cap:"DAT negative: let the film guide you",n:[
["Confirm hemolysis","High retics, LDH, unconjugated bilirubin; <span class='k'>low haptoglobin</span>; jaundice, splenomegaly, gallstones."],
["Step 1: DAT","Positive = immune: <span class='k'>warm (IgG, spherocytes)</span> or <span class='k'>cold (IgM, agglutination)</span> AIHA, or alloimmune (transfusion, newborn)."],
["Step 2: film","<span class='k'>Spherocytes</span> = HS (spectrin/ankyrin) · <span class='k'>bite cells/Heinz bodies</span> = G6PD (X-linked, oxidants) · <span class='k'>schistocytes</span> = DIC, TTP, HUS, valves · PNH: CD55/CD59 loss, thrombosis."],
["Sickle cell","Glu6Val in β-globin; deoxy-HbS polymerises. Pain crises, <span class='k'>acute chest syndrome</span>, stroke, splenic loss → infection. Prevent: penicillin, vaccines, <span class='k'>TCD screening, hydroxyurea</span>."],
["Thalassemia major","β-thal major: transfusion-dependent, iron overload → chelation. α-thal: 1 gene silent, 2 trait, <span class='k'>3 = HbH</span>, 4 = hydrops (Hb Barts)."]],
x:"Electrophoresis: sickle trait A &gt; S; sickle disease S with no A; β-thal minor HbA2 &gt;3.5%."},
{t:"Treating anemia",q:"Fix the cause, replace what is missing, and transfuse only when needed",img:"img/w9-pharm-09-29.jpg",cap:"B12 absorption: stomach to terminal ileum",n:[
["Transfusion","Brisk bleeding, symptomatic anemia, or profound anemia (usually <span class='k'>Hb &lt;70 g/L</span>). Draw diagnostic bloods first."],
["Iron","Oral salts differ in elemental iron; GI side effects; avoid enteric-coated. IV iron if intolerant, malabsorbing or losses too fast. <span class='k'>Retics 5–7 days, Hb up over 2–4 weeks, continue 3–6 months after Hb normal</span>."],
["B12 and folate","B12 by injection or high-dose oral. <span class='k'>Never folate alone in B12 deficiency</span>: blood improves, nerves keep failing."],
["EPO","For anemia of kidney disease (and some chemo/MDS). <span class='k'>Keep Hb &lt;120 g/L</span>: hypertension and thrombosis."],
["Iron overload","After many transfusions (thal major, MDS): chelate with deferoxamine (injection) or deferasirox (oral)."]],
x:"Always look for and correct the underlying cause."}
]};
