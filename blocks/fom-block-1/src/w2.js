// Week 2 · Building Blocks: Molecules, Cells, Tissues and the Body (Sep 8 – Sep 11, 2026)
BK.weeks.push({n:2, title:"Building Blocks: Molecules to Body Systems", blurb:"The molecules a cell is built from, how the membrane keeps the inside steady, the four basic tissues under the microscope, how a nerve signal makes muscle contract, the language and landmarks of anatomy, how imaging shows the body, and how to find and judge the evidence behind care.", groups:[
{name:"1 · Molecules, membranes and homeostasis", lectures:[
{id:"w2-biochem", title:"Biochemistry: Introduction to Micro and Macromolecules", who:"Dr. Ilka Heinemann", y:2, mins:9,
big:"Small molecules (micromolecules) link up into four classes of macromolecules (carbohydrates, lipids, proteins, nucleic acids); a single DNA change can wreck one protein, and knowing which enzyme or transporter failed can point straight to a treatment.",
los:["Compare and contrast the structure of DNA and RNA, explaining the difference between the constituent bases, sugars, nucleosides and nucleotides","Describe what micromolecules are and how they combine to form macromolecules","Classify macromolecules (carbohydrates, lipids, proteins, and nucleic acids) and explain their roles with respect to cell structure and function","Explain the mechanism of enzyme action, enzyme kinetics and enzyme inhibition"],
secs:[
{t:"The case: an infant with encephalopathy", lo:[2,3], y:"M", h:`
<p class="why">The whole lecture hangs on this case: it shows how DNA, a protein and a vitamin connect, and why basic biochemistry changes what you do at the bedside.</p>
<div class="case">A previously healthy <b>5-week-old boy</b> arrives with 2 hours of inconsolable, atypical crying and irritability. His eyes deviate downward when he cries. Head CT shows multiple large, bilateral hypodensities. Preliminary diagnosis: <b>infantile encephalopathy</b>. EEG the next morning shows frequent seizures.</div>
<p><b>Infantile encephalopathy</b> is a neurological disorder with seizures, linked to about <span class="k">1500 genetic diseases</span> that are often <b>clinically indistinguishable but have unique, effective treatments</b>. You need the cause to treat it.</p>
<table class="tbl"><tr><th>Step</th><th>Timing (from the NEJM timeline)</th></tr>
<tr><td>Blood drawn → sample prep (DNA isolated)</td><td>Day of life 42, 3:52 p.m. → 5:50 p.m.</td></tr>
<tr><td>Rapid genome sequencing</td><td>Started 7:23 p.m.; complete 6:30 a.m.</td></tr>
<tr><td>Bioinformatics + AI analysis</td><td>Variants uploaded 7:24 a.m.; provisional diagnosis 7:34 a.m.</td></tr>
<tr><td>Treatment</td><td>Biotin and thiamine given 12:13 p.m.; irritability and seizures resolved by 6:00 p.m.</td></tr>
<tr><td>Home</td><td>Discharged day of life 46</td></tr></table>
<p><b>Diagnosis:</b> autosomal recessive <span class="k">thiamine metabolism dysfunction syndrome 2 (THMD2)</span>; gene <b>SLC19A3</b> (thiamine transporter 2); homozygous pathogenic variant c.597dup. The parents were first cousins; ten years earlier a sibling with a similar picture died at 11 months without a diagnosis.</p>
<p>Diagnosis came <b>16.5 hours after the blood draw</b> (genome sequenced in just over 11 hours). The first human genome (2001) took years. The lesson: sequencing plus decades of enzyme and mutation research gives precision medicine, "less Dr. House, more precision medicine".</p>
<p class="small">DNA was isolated from <b>white cells</b> because red cells have no nucleus. The lab separates nucleic acids from proteins, lipids and carbohydrates by their chemical differences, and removes RNA with an enzyme.</p>
`},
{t:"Micromolecules build macromolecules", lo:[2,3], y:"H", h:`
<p class="why">The four "organic compound classes of a cell" and the small units each is built from are the first comprehension questions on the slides.</p>
<p><b>Micromolecules</b> are relatively small molecules that combine to form a <b>macromolecule</b>. The most essential ones are <span class="k">nucleotides, amino acids, monosaccharides, fatty acids and glycerol</span>. Minerals, water, cofactors, vitamins and metabolites can also be counted as micromolecules.</p>
<table class="tbl"><tr><th>Micromolecule (unit)</th><th>Macromolecule</th><th>Main roles</th></tr>
<tr><td>Amino acids (20 or 21)</td><td><b>Proteins</b></td><td>Structure, enzymes, hormones, transport, signalling, antibodies</td></tr>
<tr><td>Fatty acids + glycerol</td><td><b>Lipids</b></td><td>Energy storage, membranes, signalling</td></tr>
<tr><td>Monosaccharides (simple sugars)</td><td><b>Carbohydrates</b></td><td>Energy; storage and structure as polysaccharides</td></tr>
<tr><td>Nucleotides (base + sugar + phosphate)</td><td><b>Nucleic acids</b> (DNA, RNA)</td><td>Store and carry genetic information</td></tr></table>
<p>In the case: thiamine transporter 2 is a <b>macromolecule</b> (a protein of about 500 amino acids) that carries a <b>micromolecule</b> (thiamine, vitamin B1) across membranes into central nervous system cells.</p>
`},
{t:"Carbohydrates and lipids", lo:[3], y:"H", h:`
<p class="why">"What is the function of carbohydrates?" and "Name the three general functions of lipids" are both on the comprehension slide.</p>
<div class="cmp"><div><h5>Carbohydrates</h5><ul><li><b>Simple sugars</b>: 3, 5 or 6 carbons, linear or cyclic. Trioses (glyceraldehyde), pentoses (ribose), hexoses (glucose, C6H12O6).</li>
<li>Simple sugars are <span class="k">nutrients that give energy</span> when metabolized.</li>
<li><b>Polysaccharides</b> (100s to 1000s of sugars) <span class="k">store sugar and give structure</span>: glycogen and starch (α1→4 chains with α1→6 branches), cellulose (unbranched β1→4).</li></ul></div>
<div><h5>Lipids</h5><ul><li><b>Hydrophobic</b>, often linked to other molecules. Simplest form: fatty acids, saturated (straight chain, e.g. palmitate C16, stearate C18) or unsaturated (kinked, e.g. oleate C18).</li>
<li>Three roles: <span class="k">1. energy storage</span> as triacylglycerols (glycerol + 3 fatty acids, i.e. fat); <span class="k">2. membranes</span>: phospholipids, glycolipids, cholesterol; <span class="k">3. signalling</span>: cholesterol and steroid hormones (cholesterol is the precursor of testosterone and estradiol).</li></ul></div></div>
`},
{t:"Nucleic acids and the genetic code", lo:[1,3], y:"H", h:`
<p class="why">The case turns on one extra DNA base; to follow it you need the parts of a nucleotide and how codons spell a protein.</p>
<p>Nucleic acids are made of <b>4 bases</b> on a <b>sugar-phosphate backbone</b>.</p>
<table class="tbl"><tr><th></th><th>DNA</th><th>RNA</th></tr>
<tr><td>Strands</td><td>Double helix (base pairs)</td><td>Usually single-stranded</td></tr>
<tr><td>Bases</td><td>A, G, C, <span class="k">T (thymine)</span></td><td>A, G, C, <span class="k">U (uracil)</span></td></tr>
<tr><td>Sugar</td><td>Deoxyribose</td><td>Ribose</td></tr></table>
<p><b>Nucleoside</b> = base + sugar. <b>Nucleotide</b> = nucleoside + phosphate; nucleotides are the units of DNA and RNA.</p>
<p>The <b>genetic code</b> reads mRNA in 3-letter words (<b>codons</b>), each coding one amino acid, ending at a stop codon. So a change in DNA can change the protein.</p>
<div class="case"><b>Reading the variant.</b> c.597dup = base 597 of the coding DNA is duplicated. One extra base shifts every downstream codon: a <span class="k">frameshift</span>. p.His200SerfsTer25 = histidine 200 becomes serine, the frame shifts, and a stop codon (Ter) appears 25 amino acids later. The ~500-amino-acid transporter is cut short and fails.</div>
<p class="small">The slides defer DNA and RNA detail to next week and don't draw the sugars or the nucleoside vs nucleotide difference; the definitions above are the standard ones the objective asks for.</p>
`},
{t:"Proteins: structure and many jobs", lo:[3], y:"H", h:`
<p class="why">"Name three functions of proteins" is a slide question, and the protein levels explain why one wrong amino acid can wreck a whole protein.</p>
<p>Proteins are chains of <b>20 or 21 amino acids</b>, folded at four levels:</p>
<ol class="steps"><li><b>Primary</b>: the amino acid sequence.</li><li><b>Secondary</b>: regular local shapes (α helix, β sheet).</li><li><b>Tertiary</b>: the whole 3-D fold.</li><li><b>Quaternary</b>: several protein chains in one complex.</li></ol>
<table class="tbl"><tr><th>Function</th><th>Examples on the slide</th></tr>
<tr><td>Structure and mechanics</td><td>Actin, myosin, troponin</td></tr>
<tr><td>Enzymes</td><td>Trypsin, pepsin, DNA polymerase</td></tr>
<tr><td>Hormones</td><td>Insulin, glucagon, gastrin</td></tr>
<tr><td>Signalling</td><td>Adenylate cyclase</td></tr>
<tr><td>Antibodies</td><td>Immunoglobulins</td></tr>
<tr><td>Fluid and acid-base balance</td><td>Albumin, vasopressin; plasma proteins</td></tr>
<tr><td>Channels, pumps, transport</td><td>Band 3, Na⁺/K⁺ ATPase, GLUT, albumin</td></tr></table>
`},
{t:"Enzymes: catalysis and kinetics", lo:[4], y:"H", h:`
<p class="why">Enzyme kinetics explains the treatment: flood the patient with thiamine so the remaining transporters work faster.</p>
<p>An <b>enzyme</b> speeds a reaction by <span class="k">lowering the activation energy</span>. The start and end energies (ΔG) are the same; only the hill between them is lower.</p>
<ol class="steps"><li>Substrate enters the <b>active site</b>.</li><li>The enzyme changes shape slightly as it binds (<b>induced fit</b>): enzyme–substrate complex.</li><li>Enzyme–product complex.</li><li>Products leave; the enzyme is unchanged and reused.</li></ol>
<p><b>Membrane transporters</b> behave like enzymes for moving things: e.g. the Na⁺/K⁺ pump uses ATP to push Na⁺ out and K⁺ in against their gradients.</p>
<p><b>Kinetics (Michaelis–Menten curve):</b> at low substrate concentration few enzymes are busy and product forms slowly; as [S] rises, the rate rises, then <span class="k">plateaus at Vmax when all enzymes are saturated</span>.</p>
<div class="case"><b>Treatment logic:</b> high-dose thiamine raises transport through other thiamine transporters (more substrate = faster transport). Biotin (vitamin B7) was given too; how it helps is not clear. Both were based on earlier reports of dramatic improvement.</div>
<p class="small">The slide says "make the reaction more efficient by adding more substrate": true only below saturation; once enzymes are saturated (Vmax), more substrate adds nothing. <b>Enzyme inhibition</b> is in the objectives but is not covered on the slides.</p>
`}
],
rr:["Micromolecules (nucleotides, amino acids, monosaccharides, fatty acids, glycerol; also vitamins, cofactors, minerals, water) combine into macromolecules.","4 macromolecule classes: carbohydrates, lipids, proteins, nucleic acids.","Carbohydrates: simple sugars = energy; polysaccharides (glycogen, starch, cellulose) = storage and structure.","Lipids: energy storage (triacylglycerol), membranes (phospholipids, glycolipids, cholesterol), signalling (steroid hormones from cholesterol).","DNA: double helix, deoxyribose, A G C T. RNA: single strand, ribose, A G C U. Nucleoside = base + sugar; nucleotide = + phosphate.","Codons = 3-base words; a 1-base duplication causes a frameshift and an early stop.","Proteins: 20–21 amino acids, 4 levels of structure; structural, enzymes, hormones, antibodies, transport, channels.","Enzymes lower activation energy (induced fit); rate rises with [S] until saturation at Vmax.","Case: THMD2, SLC19A3 (thiamine transporter 2) c.597dup frameshift; rapid genome sequencing → biotin + thiamine → seizures resolved."],
cards:[["What are the 4 organic compound classes (macromolecules) of a cell?","Carbohydrates, lipids, proteins, nucleic acids."],["What is a micromolecule?","A relatively small molecule that combines with others to form a macromolecule."],["Five most essential micromolecules?","Nucleotides, amino acids, monosaccharides, fatty acids, glycerol."],["Function of carbohydrates?","Simple sugars give energy; polysaccharides store sugar and provide structure."],["Three examples of polysaccharides?","Glycogen, starch, cellulose."],["Three general functions of lipids?","Energy storage, membrane components, cell signalling."],["How are fatty acids stored?","As triacylglycerols (fats): glycerol plus three fatty acids."],["What does cholesterol give rise to?","Steroid hormones such as testosterone and estradiol."],["Saturated vs unsaturated fatty acid shape?","Saturated: straight chain. Unsaturated: kinked chain."],["Base found in DNA but not RNA, and vice versa?","Thymine in DNA; uracil in RNA."],["Sugar in DNA vs RNA?","Deoxyribose in DNA; ribose in RNA."],["Nucleoside vs nucleotide?","Nucleoside = base + sugar; nucleotide = base + sugar + phosphate."],["What is a codon?","A 3-letter word of mRNA that codes one amino acid (or stop)."],["What does c.597dup cause?","A duplication of base 597 that shifts the reading frame (frameshift)."],["What does p.His200SerfsTer25 mean?","Histidine 200 becomes serine, the frame shifts, and a stop codon appears 25 amino acids downstream."],["Four levels of protein structure?","Primary (sequence), secondary (helix/sheet), tertiary (3-D fold), quaternary (several chains)."],["Three protein functions with examples?","Enzymes (trypsin), hormones (insulin), structure (actin/myosin); also antibodies, transport (albumin), pumps (Na⁺/K⁺ ATPase)."],["How does an enzyme speed a reaction?","It lowers the activation energy; ΔG is unchanged."],["What is induced fit?","The enzyme changes shape slightly as the substrate binds."],["What happens to reaction rate as substrate rises?","It rises, then plateaus at Vmax when enzymes are saturated."],["Why was DNA isolated from white cells?","Red blood cells have no nucleus (no DNA)."],["Gene and protein defective in THMD2?","SLC19A3, thiamine transporter 2 (carries vitamin B1 into CNS cells)."],["Why does high-dose thiamine help THMD2?","More substrate increases transport through other thiamine transporters."],["How long from blood draw to diagnosis in the case?","About 16.5 hours (genome sequenced in just over 11 hours)."]]}
,
{id:"w2-homeo", title:"Homeostasis", who:"", y:3, mins:10,
big:"Homeostasis keeps the internal environment (blood, interstitial fluid, cells) steady whatever happens outside, and it depends on a lipid membrane that lets some things through freely, makes others use channels and carriers, and spends ATP to push the rest uphill.",
los:["Define and describe basic concepts of human physiology and how the body is organized","Describe homeostatic regulation and the difference between the internal and external environment","Describe body fluid composition and how substances and water cross the cell membrane","Explain the consequences of perturbation in homeostasis and factors leading to disease"],
secs:[
{t:"Physiology, organization and the internal environment", lo:[1,2], y:"H", h:`
<p class="why">"Internal vs external" is a favourite trick: the gut lumen, airways and urinary tract are technically outside the body.</p>
<p><b>Physiology</b> = the study of body systems and their normal function in maintaining life. The body is organized from small to large: <b>atom → molecule → organelle → cell → tissue → organ → organ system → organism</b>.</p>
<p><b>Homeostasis</b> = a <span class="k">dynamic process that keeps the internal environment steady regardless of changes in the external environment</span>. Think of a thermostat holding a room at 22.5° whatever the weather.</p>
<div class="cmp"><div><h5>Internal environment</h5><p><span class="k">Interstitial fluid, cells and blood</span> (plasma, interstitial fluid, intracellular fluid).</p></div>
<div><h5>External environment</h5><p>Any part of the body <span class="k">contiguous with the outside</span>: the lumen of the digestive tract, the airways of the respiratory system, the urinary tract.</p></div></div>
<p><b>Perturbation</b>: when a change outpaces the body's ability to correct it, the internal environment drifts and disease follows. The rest of this lecture is the machinery (membranes and transport) that homeostasis relies on.</p>
`},
{t:"The plasma membrane: a selective barrier", lo:[3], y:"H", h:`
<p class="why">What can cross the lipid bilayer by itself and what needs a protein decides how every drug, gas and ion moves.</p>
<p>The membrane is a <b>phospholipid bilayer</b>: hydrophilic heads (phosphate, glycerol; "love of water") face the watery fluid on each side; hydrophobic fatty acid tails ("fear of water") form a fatty core.</p>
<div class="cmp"><div><h5>Pass the fatty core</h5><p>Lipid-like and <span class="k">non-polar</span> (uncharged) molecules: <b>O₂, CO₂, steroid hormones</b>.</p></div>
<div><h5>Blocked by the core</h5><p><span class="k">Polar</span>/charged, water-loving molecules: <b>Na⁺, Cl⁻, K⁺, glucose, urea</b>. These need channels or carriers.</p></div></div>
<p><b>Membrane proteins and lipids (fluid mosaic):</b></p>
<ul><li><b>Cell-identity markers</b> (glycoproteins): self vs foreign, and tissue type.</li>
<li><b>Receptors</b> for chemical messengers (neurotransmitters, hormones).</li>
<li><b>Enzymes</b>: e.g. maltase breaks maltose to glucose.</li>
<li><b>Channels</b>: action potentials, muscle contraction, cell-to-cell signalling. <b>Gated channels</b> open to a chemical, a voltage or a mechanical stimulus.</li>
<li><b>Structural</b> proteins hold cell shape (linked to the cytoskeleton).</li>
<li><b>Cholesterol</b> keeps the membrane flexible as temperature changes.</li></ul>
`},
{t:"Passive transport: diffusion and what sets its rate", lo:[3,4], y:"H", h:`
<p class="why">The rate factors explain real disease: emphysema destroys alveolar surface area, so less O₂ diffuses into the blood.</p>
<p><b>Diffusion</b> = net movement down a concentration gradient until evenly spread; no ATP.</p>
<ul><li><b>Simple diffusion</b>: small non-polar molecules straight through the bilayer; small ions through <b>channel proteins</b>.</li>
<li><b>Facilitated diffusion</b>: polar molecules (sugars, amino acids) bind a <b>carrier protein</b> that changes shape to release them on the other side.</li></ul>
<table class="tbl"><tr><th>Factor</th><th>Effect on net flux</th></tr>
<tr><td>Concentration gradient</td><td>Bigger difference → more flux</td></tr>
<tr><td>Electrical gradient</td><td>Charge difference across the membrane pushes or pulls ions</td></tr>
<tr><td>Lipid solubility</td><td>Higher → more flux</td></tr>
<tr><td>Molecular size</td><td>Smaller → faster</td></tr>
<tr><td>Membrane surface area</td><td>Greater → more flux</td></tr>
<tr><td>Composition of the lipid layer</td><td>Matches the cell's function</td></tr></table>
<p><b>Channels</b>: pore diameter and charge set <b>which</b> ions pass (selectivity); the <b>electrochemical gradient</b> sets <b>how fast</b>.</p>
<p><b>Carrier-mediated transport</b> is <span class="k">slower, prone to competition, and limited by saturation</span>.</p>
<div class="case"><b>Clinical application:</b> in <b>emphysema</b> the alveolar walls are destroyed into fewer, larger air spaces. Less membrane surface area means less O₂ (and CO₂) diffusion between alveolus and capillary.</div>
`},
{t:"Active transport and the carriers", lo:[3], y:"H", h:`
<p class="why">The Na⁺/K⁺ pump builds the gradient that drives secondary transport in the kidney and gut, so pump failure ripples through many systems.</p>
<p><b>Active transport</b> uses energy (<span class="k">ATP</span>) to move a substance <span class="k">against its concentration gradient</span>, like bailing water out of a boat.</p>
<table class="tbl"><tr><th>Carrier type</th><th>Moves</th><th>Slide example</th></tr>
<tr><td><b>Uniport</b></td><td>One kind of substrate</td><td>Glucose (GLUT)</td></tr>
<tr><td><b>Symport</b> (cotransporter)</td><td>Two or more substrates, same direction</td><td>Na⁺ with glucose (SGLT)</td></tr>
<tr><td><b>Antiport</b> (cotransporter)</td><td>Substrates in opposite directions</td><td>Na⁺/K⁺-ATPase</td></tr></table>
<p><b>Na⁺/K⁺ pump cycle:</b> 3 Na⁺ bind from inside → ATP phosphorylates the pump → shape change releases Na⁺ outside → K⁺ binds from outside → phosphate released → pump returns to its shape and releases K⁺ inside.</p>
<p><b>Secondary active transport</b> uses the Na⁺ gradient made by the Na⁺/K⁺-ATPase instead of ATP directly:</p>
<ul><li><b>Proximal tubule</b>: apical <b>SGLT</b> carries Na⁺ and glucose into the cell (symport); basolateral Na⁺/K⁺-ATPase pumps Na⁺ out; glucose leaves to the blood by <b>GLUT</b> (facilitated).</li>
<li><b>Distal convoluted tubule</b>: apical <b>NCC</b> (Na⁺-Cl⁻ symport); basolateral <b>Ca²⁺/Na⁺ exchanger</b> (antiport); Ca²⁺ entry is boosted by PTH.</li></ul>
<p class="small">The pump moves 3 Na⁺ out and 2 K⁺ in per ATP (standard numbers; the slide shows the cycle without counts).</p>
`},
{t:"Osmosis and body fluid composition", lo:[3,4], y:"H", h:`
<p class="why">Water follows solute: this one idea explains cell swelling and shrinking and why ECF osmolarity is tightly guarded.</p>
<p><b>Osmosis</b> = net movement of <b>water</b> across a selectively permeable membrane, driven by a difference in solute concentration. <span class="k">High solute = low water concentration</span>, so water moves toward the side with more solute.</p>
<p>The body is in <b>osmotic equilibrium</b>: <span class="k">ECF osmolarity ≈ 290 mOsM</span>, matched inside cells.</p>
<table class="tbl"><tr><th>Ion</th><th>Mostly</th></tr>
<tr><td>Na⁺, Cl⁻, Ca²⁺</td><td><span class="k">Outside</span> the cell (ECF)</td></tr>
<tr><td>K⁺</td><td><span class="k">Inside</span> the cell (leaks outward)</td></tr></table>
<p>The inside face of the membrane is <b>negative</b> relative to the outside, the electrical gradient that drives ions along with their concentration gradients.</p>
<p class="small">The slide labels calcium "Ca⁺"; it is Ca²⁺.</p>
`}
],
rr:["Physiology = normal function of body systems. Organization: atom → molecule → organelle → cell → tissue → organ → system → organism.","Homeostasis = dynamic maintenance of the internal environment despite external change (thermostat).","Internal environment = blood, interstitial fluid, cells. External = anything contiguous with the outside (gut lumen, airways, urinary tract).","Bilayer passes non-polar molecules (O₂, CO₂, steroids); blocks polar/charged (Na⁺, K⁺, Cl⁻, glucose, urea).","Membrane proteins: identity markers, receptors, enzymes, channels (chemical, voltage, mechanical gates), structure; cholesterol keeps flexibility.","Diffusion rate rises with gradient, lipid solubility, surface area; falls with size. Emphysema = less surface area.","Carrier transport: slower, competition, saturation.","Uniport (GLUT), symport (SGLT: Na⁺ + glucose), antiport (Na⁺/K⁺-ATPase). Secondary active uses the Na⁺ gradient.","Osmosis: water moves toward higher solute. ECF ≈ 290 mOsM. Na⁺/Cl⁻/Ca²⁺ outside, K⁺ inside; inside negative."],
cards:[["Define physiology.","The study of body systems and their normal function in maintaining life."],["Define homeostasis.","A dynamic process that maintains the internal environment regardless of changes in the external environment."],["What makes up the internal environment?","Blood (plasma), interstitial fluid and cells (intracellular fluid)."],["Is the lumen of the gut internal or external environment?","External: it is contiguous with the outside."],["Order of organization from small to large?","Atom, molecule, organelle, cell, tissue, organ, organ system, organism."],["Which molecules pass the lipid bilayer directly?","Non-polar, lipid-soluble ones: O₂, CO₂, steroid hormones."],["Which molecules are blocked by the hydrophobic core?","Polar/charged ones: Na⁺, Cl⁻, K⁺, glucose, urea."],["Three ways a channel can be gated?","Chemically (ligand), voltage, mechanically."],["Role of cholesterol in the membrane?","Keeps the membrane flexible as temperature varies."],["Simple vs facilitated diffusion?","Simple: through the bilayer or a channel. Facilitated: via a carrier protein that changes shape. Both down the gradient, no ATP."],["Factors that increase diffusion rate?","Larger concentration gradient, higher lipid solubility, smaller molecule, greater surface area (plus electrical gradient)."],["Why does emphysema impair gas exchange?","Destroyed alveolar walls reduce membrane surface area for diffusion."],["Three characteristics of carrier-mediated transport?","Slower, prone to competition, limited by saturation."],["What determines a channel's selectivity vs its rate?","Selectivity: pore diameter and charge. Rate: electrochemical gradient."],["Define active transport.","Moving a substance against its gradient using energy (ATP)."],["Uniport, symport, antiport: one example each.","Uniport: GLUT (glucose). Symport: SGLT (Na⁺ + glucose). Antiport: Na⁺/K⁺-ATPase."],["What is secondary active transport?","Transport powered by the Na⁺ gradient that the Na⁺/K⁺-ATPase creates (e.g. SGLT, NCC, Na⁺/Ca²⁺ exchanger)."],["How does glucose leave a proximal tubule cell into blood?","Through basolateral GLUT (facilitated diffusion)."],["Define osmosis.","Net movement of water across a selectively permeable membrane driven by a solute concentration difference."],["Normal ECF osmolarity?","About 290 mOsM."],["Which ions are high outside vs inside the cell?","Outside: Na⁺, Cl⁻, Ca²⁺. Inside: K⁺."],["Which side of the membrane is negative at rest?","The inside."]]}
]},
{name:"2 · The four basic tissues", lectures:[
{id:"w2-epith", title:"Histology of Cells and Epithelia", who:"Dr. Dale W. Laird", y:3, mins:10,
big:"A cell's shape, organelles and surface are built for its job, and epithelial cells are tied together by four junctions (tight, adherens, desmosome, gap) into sheets that are named by layers and top-cell shape.",
los:["Describe the general organization of a cell and how its compartmentalization is related to function","Using examples, explain how cell structure is customized for specific functions in tissues","Describe the four basic types of junctional complexes found between epithelial cells","Explain how epithelia are characterized and named","List at least four types of epithelia, and name their main functions"],
secs:[
{t:"Seeing tissue: H&E and microscopy", lo:[1], y:"M", h:`
<p class="why">Every histology image this week is H&E; knowing what is blue and what is pink lets you read any slide.</p>
<ol class="steps"><li>Embed tissue in <b>paraffin</b> (or quick-freeze) and cut thin sections.</li>
<li><b>Hematoxylin</b> = a <span class="k">basic</span> stain that colours <span class="k">acids blue</span> (DNA, so nuclei).</li>
<li><b>Eosin</b> = an <span class="k">acidic</span> stain that colours <span class="k">bases pink</span> (cytoplasmic proteins).</li>
<li>View by light microscopy.</li></ol>
<div class="cmp"><div><h5>Light microscopy</h5><p>Quick, routine, enough for most diagnosis. Resolution about 0.2 µm.</p></div>
<div><h5>Electron microscopy</h5><p>Slow, specialized, mainly research. Much finer resolution. Used clinically to diagnose <span class="k">kidney pathologies</span>.</p></div></div>
<p class="small">The slide gives resolutions as "0.2 mm" (light) and "0.001 mm" (EM). Light microscopy actually resolves about 0.2 µm, and EM about 1 nm (0.001 µm); the units on the slide are off by a factor of 1000.</p>
`},
{t:"Organelles and compartments", lo:[1], y:"H", h:`
<p class="why">Compartments let a cell run incompatible jobs side by side; how much of each organelle a cell has tells you what it does.</p>
<table class="tbl"><tr><th>Compartment</th><th>Job</th></tr>
<tr><td>Nucleus, nucleolus</td><td>DNA; the nucleolus makes ribosomes</td></tr>
<tr><td>Rough ER (with ribosomes)</td><td>Makes proteins for secretion and membranes</td></tr>
<tr><td>Smooth ER</td><td>Lipid synthesis, detoxification, Ca²⁺ storage</td></tr>
<tr><td>Golgi apparatus</td><td>Modifies, sorts and packages proteins into vesicles</td></tr>
<tr><td>Mitochondria</td><td>ATP production</td></tr>
<tr><td>Lysosomes</td><td>Digestion of material</td></tr>
<tr><td>Cytoskeleton</td><td>Microfilaments (actin), intermediate filaments, microtubules (centrioles)</td></tr></table>
<p>The <b>plasma membrane</b> is a lipid bilayer with cholesterol, integral proteins (spanning it) and peripheral proteins, coated outside by a carbohydrate <b>glycocalyx</b>.</p>
<div class="case"><b>Liver cell (EM):</b> cytoplasm packed with stacked <b>rough ER</b> and many mitochondria, a sign of a cell that makes and secretes large amounts of protein.</div>
<p class="small">The slides label the organelles; the jobs in the table are the standard ones, added for clarity.</p>
`},
{t:"Structure fits function: specialized cells", lo:[2], y:"H", h:`
<p class="why">The examples show the three things a cell can customize: its overall shape, its organelles and its membrane surface.</p>
<table class="tbl"><tr><th>Cell</th><th>Specialization</th><th>Why</th></tr>
<tr><td><b>Rod photoreceptor</b></td><td>Outer segment of stacked membrane discs joined by a connecting cilium to the inner segment</td><td>Huge membrane area to hold light-sensing protein</td></tr>
<tr><td><b>Intestinal absorptive cell</b></td><td><span class="k">Microvilli</span> forming a brush border. Each has a core of <b>F-actin</b> cross-linked by <b>villin and fimbrin</b>, tied to the membrane by myosin-I and calmodulin, rooted in the terminal web</td><td>Multiplies surface area for absorption</td></tr>
<tr><td><b>Ciliated cell</b></td><td><span class="k">Cilia</span>: axoneme of microtubules in a <b>9+2</b> pattern with <b>dynein arms</b>, anchored in a <b>basal body</b> (9 triplets)</td><td>Motility (move fluid/mucus) or sensing</td></tr></table>
<p class="mn">Microvilli = actin, for absorption. Cilia = microtubules, for movement.</p>
`},
{t:"The four junctions (plus the hemidesmosome)", lo:[3], y:"H", h:`
<p class="why">Junction questions are matching questions: know each junction's protein, the filament it links to, and its job.</p>
<p>From apical to basal along the lateral membrane: <b>tight junction → adherens junction → desmosome → gap junction</b>. <span class="k">3 structural, 1 communication</span>. Adherens junctions and desmosomes are together called <b>anchoring junctions</b>.</p>
<table class="tbl"><tr><th>Junction</th><th>Proteins / filament</th><th>Job</th></tr>
<tr><td><b>Tight junction</b></td><td>Claudins, occludin, JAMs, linked via ZO-1/2/3 to actin</td><td><span class="k">Barrier</span> (seals the gap between cells); <span class="k">fence</span> that keeps apical and basolateral domains separate (polarity); signalling</td></tr>
<tr><td><b>Adherens junction</b></td><td><span class="k">Cadherins</span>; a belt of <b>actin</b> bundles</td><td>Cell–cell adhesion</td></tr>
<tr><td><b>Desmosome</b></td><td>Cadherins + dense cytoplasmic plaque; <span class="k">intermediate filaments</span></td><td>Strong "snap-like" spot adhesion; plentiful where tissue is stretched (e.g. skin)</td></tr>
<tr><td><b>Gap junction</b></td><td><span class="k">Connexins</span> form channels between cells</td><td>Direct communication: ions, amino acids, glucose, microRNAs, second messengers (ATP, IP3, cAMP)</td></tr>
<tr><td><b>Hemidesmosome</b></td><td>Intermediate filaments to the basement membrane</td><td><span class="k">Cell–matrix</span> adhesion</td></tr></table>
<p><b>Connexins:</b> a family of about 21 (named by mass: Cx26, Cx32, Cx43...). Most cells make at least 2. Connexins assemble into a <b>connexon</b> (hemichannel), which can open to the outside; two connexons from neighbouring cells dock to form an intercellular channel. Mixing connexins (homomeric/heteromeric, homotypic/heterotypic) increases channel diversity.</p>
`},
{t:"What makes an epithelium, and how it's named", lo:[4], y:"H", h:`
<p class="why">Naming an epithelium on a micrograph takes two looks: count the layers, then look at the shape of the top cells.</p>
<p><b>Four basic tissues:</b> epithelial (lines surfaces, ducts, glands), muscle (contractile), connective (underlies and supports), nervous (transmits signals).</p>
<p>Epithelia and their cells: <span class="k">avascular</span>, <span class="k">polarized</span> (apical vs basolateral surfaces), and form a <span class="k">selective barrier</span>. They sit on a <b>basal lamina</b>, below which the <b>lamina propria</b> (connective tissue) carries the capillaries that feed them.</p>
<table class="tbl"><tr><th>Look at</th><th>Term</th></tr>
<tr><td>Layers</td><td>One layer = <b>simple</b>; more than one = <b>stratified</b></td></tr>
<tr><td>Shape of surface cells (judge by nucleus)</td><td>Flat nucleus = <b>squamous</b>; round = <b>cuboidal</b>; tall = <b>columnar</b></td></tr>
<tr><td>Surface specializations</td><td>Cilia, microvilli, goblet (mucus) cells, keratin</td></tr></table>
<p class="small">A stratified epithelium is named by its <b>top</b> layer: skin's basal cells are cuboidal, but it is stratified squamous.</p>
`},
{t:"Types of epithelia and their jobs", lo:[5], y:"H", h:`
<p class="why">The objective asks you to list at least four types and their main functions; tie each to where it lives.</p>
<table class="tbl"><tr><th>Type</th><th>Main function</th><th>Typical example</th></tr>
<tr><td>Simple squamous</td><td>Fast diffusion and filtration</td><td>Alveoli, vessel lining (endothelium)</td></tr>
<tr><td>Simple cuboidal</td><td>Secretion and absorption</td><td>Kidney tubules, gland ducts</td></tr>
<tr><td>Simple columnar</td><td>Absorption and secretion (microvilli, goblet cells)</td><td>Intestine</td></tr>
<tr><td>Stratified squamous</td><td>Protection from abrasion; <b>keratinized</b> also resists drying</td><td>Skin (keratinized); mouth, esophagus (non-keratinized)</td></tr>
<tr><td>Pseudostratified (ciliated)</td><td>Moves mucus; all cells touch the basal lamina but nuclei sit at different heights</td><td>Airways</td></tr>
<tr><td>Transitional</td><td>Stretches</td><td>Bladder, ureters</td></tr></table>
<div class="case"><b>Thin skin (H&E):</b> keratinized stratified squamous epithelium. From the surface down: stratum corneum, stratum granulosum, stratum spinosum, stratum basale, then the dermis.</div>
<p class="small">The slides list the six types and send you to videos for their functions; the functions and examples here are the standard ones.</p>
`}
],
rr:["Hematoxylin (basic) stains acids blue (nuclei); eosin (acidic) stains bases pink (cytoplasm).","Light microscopy: routine diagnosis. EM: research and kidney biopsies. (Slide resolution units are off: 0.2 µm, not mm.)","Liver EM: packed rough ER and mitochondria = protein factory.","Microvilli (actin core, villin, fimbrin) = brush border for absorption; cilia (9+2 microtubules, dynein, basal body) = motility or sensing.","Apical to basal: tight → adherens → desmosome → gap. 3 structural, 1 communication.","Tight: claudins/occludin, barrier + fence (polarity). Adherens: cadherins + actin. Desmosome: cadherins + intermediate filaments. Gap: connexins. Hemidesmosome: cell to basement membrane.","Epithelia: avascular, polarized, selective barrier, on a basal lamina.","Name = layers (simple/stratified) + top-cell shape (squamous/cuboidal/columnar).","Six types: simple squamous, simple cuboidal, simple columnar, stratified squamous (keratinized or not), pseudostratified, transitional."],
cards:[["What does hematoxylin stain, and what colour?","Acidic structures (DNA, nuclei) blue; it is a basic stain."],["What does eosin stain, and what colour?","Basic structures (cytoplasmic proteins) pink; it is an acidic stain."],["Clinical use of electron microscopy mentioned on the slides?","Diagnosing kidney pathologies."],["What dominates the cytoplasm of a liver cell on EM?","Stacked rough ER and mitochondria."],["What is the glycocalyx?","The carbohydrate coat on the outer surface of the plasma membrane."],["Core of a microvillus?","A bundle of F-actin cross-linked by villin and fimbrin, linked to the membrane by myosin-I/calmodulin, rooted in the terminal web."],["Microtubule pattern of a cilium's axoneme vs basal body?","Axoneme 9+2 doublets with dynein arms; basal body 9 triplets."],["How is a rod photoreceptor specialized?","Outer segment of stacked membrane discs connected by a cilium to the inner segment."],["Order of junctions from apical to basal?","Tight junction, adherens junction, desmosome, gap junction."],["Which junctions are 'anchoring junctions'?","Adherens junctions and desmosomes."],["Which junction establishes apical/basolateral polarity?","Tight junction (fence function)."],["Proteins of the tight junction?","Claudins, occludin, JAMs, linked to ZO-1/2/3 and actin."],["Which junction links to intermediate filaments with snap-like plaques between cells?","Desmosome."],["Which junction uses cadherins and an actin belt?","Adherens junction."],["What attaches intermediate filaments to the basement membrane?","Hemidesmosome."],["Which junction is built from connexins and what passes through?","Gap junction: ions, amino acids, glucose, microRNAs, second messengers (ATP, IP3, cAMP)."],["What is a connexon?","A hemichannel made of connexins; two docked connexons form a gap junction channel."],["How many connexins do most cells make?","At least 2."],["Three features of all epithelia?","Avascular, polarized (apical/basolateral), selective barrier."],["How are epithelia named?","By number of layers (simple vs stratified) and shape of the surface cells (squamous, cuboidal, columnar)."],["Six types of epithelia on the slides?","Simple squamous, simple cuboidal, simple columnar, stratified squamous, pseudostratified, transitional."],["Epithelium of skin?","Keratinized stratified squamous."],["Layers of thin skin from surface down?","Stratum corneum, granulosum, spinosum, basale, then dermis."],["Four basic tissues?","Epithelial, muscle, connective, nervous."]]}
,
{id:"w2-ct", title:"Histology of Connective Tissue", who:"Dr. Dale W. Laird", y:3, mins:10,
big:"Connective tissue is cells (mostly fibroblasts) sitting in matrix they make (collagen and elastic fibres plus a gel of ground substance); the fibres' type and arrangement decide its strength, and faults in making them cause scurvy-like weakness, Ehlers-Danlos and Marfan syndrome.",
los:["Describe the general classification of connective tissue (CT)","Name the components and functions of CT in terms of cells and extracellular matrix","Recognize different types of CT in histological slides and give examples of common locations","Distinguish the properties/characteristics of white and brown adipose tissue","Explain two pathological conditions caused by CT abnormalities"],
secs:[
{t:"What connective tissue does and how it's classified", lo:[1], y:"H", h:`
<p class="why">The classification tree is the map for this lecture and the next (cartilage and bone are specialized CT).</p>
<div class="case">A teenage hockey player is hit into the boards, hears a "pop", and has knee pain and no strength. No fracture: he has torn his <b>anterior cruciate ligament (ACL)</b>.</div>
<p>Connective tissue is a <b>glue</b> (joins and supports tissues and organs), a <b>sponge</b> (absorbs fluid, mediates exchange of nutrients and wastes between tissues and blood) and a <b>storehouse</b> (fat for energy and insulation).</p>
<ul class="tree"><li><b>Embryonic CT</b>: mesenchyme</li>
<li><b>CT proper</b>: loose; dense (irregular, regular); reticular</li>
<li><b>Specialized CT</b>: adipose tissue; cartilage and bone (next module); hematopoietic tissue (later)</li></ul>
`},
{t:"Cells, fibres and ground substance", lo:[2], y:"H", h:`
<p class="why">Every CT type is just a different mix of the same three ingredients; know them and you can describe any CT.</p>
<p>CT = <b>cells</b> + <b>extracellular matrix</b> (fibres + non-fibre component, called ground substance).</p>
<p><b>Cells:</b> a pluripotent <b>mesenchymal cell</b> gives rise to fibroblasts (CT), chondroblasts (cartilage), osteoblasts (bone), adipocytes (fat) and muscle cells. Fibroblasts make both collagen and elastin.</p>
<table class="tbl"><tr><th>Fibre</th><th>Key facts</th></tr>
<tr><td><b>Collagen</b></td><td><span class="k">28 types</span>; <span class="k">25–30% of all human protein</span>. Builds up from microfibrils (1–20 nm) → fibrils (20–90 nm) → fibres → bundles. Strength along the fibre direction.</td></tr>
<tr><td><b>Elastic fibres</b></td><td>An elastin core wrapped in <b>fibrillin</b> microfibrils; stretch <span class="k">up to 150%</span> and recoil. Loose CT, blood vessel walls (aorta), vocal cords.</td></tr>
<tr><td><b>Reticular fibres</b></td><td>Type III collagen, a fine mesh (stains black with silver).</td></tr></table>
<p><b>Ground substance:</b> a semifluid gel of <b>glycoproteins</b> (fibronectin, laminin) and <b>proteoglycans</b> (a core protein bristling with glycosaminoglycans, attached to <b>hyaluronan</b> by link proteins). It lets water, nutrients, wastes and gases diffuse.</p>
`},
{t:"Making collagen and elastin", lo:[2,5], y:"H", h:`
<p class="why">Each synthesis step is a place a disease can strike: vitamin C at hydroxylation, enzyme defects in Ehlers-Danlos.</p>
<ol class="steps"><li>RER makes <b>pre-procollagen</b>; <span class="k">hydroxylation of proline and lysine needs vitamin C</span> to activate the hydroxylases.</li>
<li>Procollagen (a triple helix) is packed into secretory vesicles.</li>
<li>Procollagen is secreted.</li>
<li><b>Procollagen peptidase</b> cuts off the non-helical ends, giving <b>tropocollagen</b> ("collagen").</li>
<li>Molecules self-assemble in a staggered array into a <b>fibril</b>; <b>lysyl oxidase</b> cross-links lysines for strength.</li></ol>
<p><b>Elastin</b>: RER makes <b>proelastin</b>, <b>fibrillin</b> and <b>MAGP</b> (microfibril-associated glycoprotein) → all three are secreted → co-assemble into immature elastic fibres → bundle and cross-link into mature fibres.</p>
<p class="small">Without vitamin C, collagen can't be properly hydroxylated and cross-linked, so it is weak (scurvy). The slide's "Pepidase" means procollagen peptidase.</p>
`},
{t:"When connective tissue goes wrong", lo:[5], y:"H", h:`
<p class="why">The objective asks you to explain two CT diseases; link each to the fibre and the step that fails.</p>
<table class="tbl"><tr><th>Condition</th><th>What's wrong</th><th>What you see</th></tr>
<tr><td><b>Scleroderma</b></td><td>Autoimmune; <span class="k">excess collagen</span></td><td>Tight, shiny, thickened skin; dermis packed with dense collagen</td></tr>
<tr><td><b>Ehlers-Danlos syndrome</b></td><td>Mis- and poorly aligned collagen fibrils, e.g. a defect in <span class="k">lysyl hydroxylase</span> or <span class="k">procollagen peptidase</span> (collagen genes can also be involved)</td><td>Hypermobile joints, hyperelastic skin</td></tr>
<tr><td><b>Marfan syndrome</b></td><td>Mutation in <span class="k">fibrillin-1 (FBN1)</span>: loss of elastic fibre organization; secondary effects through TGF-β binding</td><td>Cardiovascular (aorta with fragmented, disorganized elastic laminae) and skeletal problems</td></tr></table>
<p class="mn">Marfan = fibrillin (elastic). EDS = collagen processing. Scleroderma = too much collagen.</p>
`},
{t:"Types of CT proper under the microscope", lo:[3], y:"H", h:`
<p class="why">On a slide, ask: how many cells, how much fibre, and are the fibres parallel? That separates every type below.</p>
<table class="tbl"><tr><th>Type</th><th>Cells</th><th>Fibres</th><th>Ground substance</th><th>Where</th></tr>
<tr><td><b>Embryonic (mesenchyme)</b></td><td>Many undifferentiated stellate stem cells</td><td>Few</td><td>Abundant gel (spreads morphogens)</td><td>Throughout the embryo</td></tr>
<tr><td><b>Loose</b></td><td>Fibroblasts, macrophages, leukocytes, mast cells, plasma cells</td><td>Type I collagen, elastic, reticular (type III), loosely arranged</td><td>Abundant (GAGs, hyaluronan, proteoglycans, glycoproteins)</td><td><span class="k">Under epithelia</span>; carries vessels and nerves</td></tr>
<tr><td><b>Dense irregular</b></td><td>Fibroblasts</td><td>Type I and III collagen woven into a mat</td><td>Less</td><td><span class="k">Reticular dermis, organ capsules</span>; resilient, protective</td></tr>
<tr><td><b>Dense regular</b></td><td>Few fibroblasts <span class="k">in rows</span></td><td>Mostly type I collagen, <span class="k">parallel</span></td><td>Low</td><td><span class="k">Tendons, ligaments</span>, joint capsules; high stress resistance</td></tr>
<tr><td><b>Reticular</b></td><td>Reticular cells wrap type III bundles</td><td>Type III collagen mesh</td><td>Low</td><td>Hematopoietic tissue: <span class="k">marrow, lymph nodes, spleen</span></td></tr></table>
<div class="case"><b>Back to the ACL:</b> a ligament is dense regular CT, collagen-rich with <b>few cells</b> and no stem cells to lay down new collagen, so it can't repair itself unless the tear is mild. Treatment is surgery with a tendon graft, then physiotherapy; he'll likely miss the season.</div>
<p class="small">Dense CT is enriched in collagen, not elastic fibres; elastic-rich tissue is specialized (aorta, skin).</p>
`},
{t:"White vs brown fat", lo:[4], y:"H", h:`
<p class="why">A direct objective: the two fats look and behave differently, and brown fat is the newborn's heater.</p>
<div class="cmp"><div><h5>White adipose tissue</h5><ul><li><span class="k">Unilocular</span>: one big lipid droplet, nucleus squashed to the edge (looks empty on H&E)</li><li>20–25% of body weight</li><li><span class="k">Energy storage</span>, insulation</li></ul></div>
<div><h5>Brown adipose tissue</h5><ul><li><span class="k">Multilocular</span>: many small droplets, central round nucleus</li><li><span class="k">Abundant mitochondria</span></li><li>Newborns: <span class="k">2–5% of body weight</span></li><li><span class="k">Thermoregulation</span> (makes heat)</li></ul></div></div>
`}
],
rr:["CT = glue, sponge, storehouse. Embryonic (mesenchyme), CT proper (loose, dense irregular/regular, reticular), specialized (fat, cartilage, bone, blood-forming).","CT = cells + extracellular matrix (fibres + ground substance).","Collagen: 28 types, 25–30% of body protein; vitamin C needed to hydroxylate proline/lysine; lysyl oxidase cross-links.","Elastic fibres: elastin core + fibrillin microfibrils; stretch to 150%; aorta, vocal cords.","Ground substance: glycoproteins (fibronectin, laminin) + proteoglycans on hyaluronan.","Scleroderma = excess collagen; EDS = faulty collagen processing (lysyl hydroxylase, procollagen peptidase); Marfan = FBN1 fibrillin.","Loose: under epithelia. Dense irregular: dermis, capsules. Dense regular: tendons, ligaments. Reticular: marrow, nodes, spleen.","Ligaments are hypocellular dense regular CT, so tears don't heal well (ACL graft).","White fat: unilocular, storage, 20–25% of weight. Brown fat: multilocular, mitochondria-rich, heat, 2–5% in newborns."],
cards:[["Three general roles of connective tissue?","Glue (support), sponge (exchange of nutrients/wastes), storehouse (fat, insulation)."],["Three categories of CT?","Embryonic (mesenchyme), CT proper, specialized CT."],["Subtypes of CT proper?","Loose, dense irregular, dense regular, reticular."],["Two parts of the extracellular matrix?","Fibres and non-fibre ground substance."],["What does a mesenchymal cell give rise to?","Fibroblasts, chondroblasts, osteoblasts, adipocytes, muscle cells."],["How many collagen types, and what share of body protein?","28 types; 25–30% of all protein."],["Which vitamin is needed for collagen synthesis and why?","Vitamin C, to activate the hydroxylases for proline and lysine."],["Which enzyme removes procollagen's non-helical ends?","Procollagen peptidase."],["Which enzyme cross-links collagen?","Lysyl oxidase."],["Three components secreted to build elastic fibres?","Proelastin, fibrillin, MAGP."],["How far can elastic fibres stretch?","Up to 150%."],["Components of ground substance?","Glycoproteins (fibronectin, laminin) and proteoglycans (core protein + GAGs on hyaluronan)."],["Defect in Marfan syndrome?","Fibrillin-1 (FBN1) mutation: disorganized elastic fibres (aorta, skeleton), TGF-β effects."],["Two enzyme defects in Ehlers-Danlos on the slides?","Lysyl hydroxylase and procollagen peptidase."],["Signs of Ehlers-Danlos?","Joint hypermobility and skin hyperelasticity."],["What is scleroderma?","An autoimmune disease with excess collagen (thick, tight skin)."],["Where is loose CT found?","Under epithelia, carrying vessels and nerves."],["Where is dense irregular CT found?","Reticular dermis and most organ capsules."],["Where is dense regular CT found?","Tendons, ligaments, joint capsules."],["What collagen forms reticular fibres, and where are they?","Type III; marrow, lymph nodes, spleen."],["Why does a torn ACL not heal on its own?","Dense regular CT has few cells and no stem cells to lay down new collagen."],["Which CT type is rich in undifferentiated cells?","Embryonic CT (mesenchyme)."],["White vs brown adipocyte appearance?","White: unilocular (one droplet). Brown: multilocular, many mitochondria."],["Main function of brown fat, and how much in newborns?","Thermoregulation; 2–5% of body weight."],["Main function of white fat, and how much of body weight?","Energy storage and insulation; 20–25%."]]}
,
{id:"w2-bone", title:"Histology of Cartilage and Bone", who:"Dr. Dale W. Laird", y:3, mins:10,
big:"Cartilage is avascular, water-rich matrix with chondrocytes in lacunae (hyaline, elastic, fibrocartilage); bone is mineralized matrix built in osteons, laid down by osteoblasts, sensed by osteocytes and eaten by osteoclasts in a constant remodeling balance.",
los:["List the 3 types of cartilage and describe the distinguishing features","Describe the structure and functions of osteoblasts, osteocytes and osteoclasts","Describe the organization of compact and spongy bone","Explain bone remodeling"],
secs:[
{t:"Cartilage: what it is and how it grows", lo:[1], y:"H", h:`
<p class="why">Cartilage has no blood supply, which explains why joint cartilage heals poorly and why osteoarthritis is so common.</p>
<p>Cartilage is an <span class="k">avascular, hydrated shock absorber</span> that also shapes and supports long-bone development.</p>
<table class="tbl"><tr><th>Hyaline cartilage (wet weight)</th><th>%</th></tr>
<tr><td>Water</td><td><span class="k">60–80%</span></td></tr><tr><td>Collagens (80% type II)</td><td>15%</td></tr><tr><td>Proteoglycans</td><td>9%</td></tr><tr><td>Glycoproteins</td><td>5%</td></tr><tr><td>Cells</td><td>3–5%</td></tr></table>
<ul><li><b>Perichondrium</b>: an outer fibrous layer (fibroblasts) and an inner <b>chondrogenic</b> layer whose chondroblasts secrete cartilage matrix.</li>
<li><b>Appositional growth</b>: new cartilage added at the surface from the perichondrium.</li>
<li><b>Interstitial growth</b>: chondrocytes divide <i>within</i> the cartilage, leaving <span class="k">isogenous groups (cell nests)</span> in a shared lacuna. The darker matrix right around a group is <b>territorial</b>; the paler matrix between groups is <b>interterritorial</b>.</li>
<li><b>Articular cartilage</b> (hyaline) <span class="k">lacks a perichondrium</span>, turns over slowly, is commonly injured, and wears in <b>osteoarthritis</b>.</li></ul>
<p class="small">The slide says the fibrous perichondrium's fibroblasts secrete "type II collagen"; the fibrous layer is usually described as making type I, with type II made by chondroblasts/chondrocytes. It also words appositional growth as "chondrocytes divide and add matrix"; appositional growth comes from perichondrial chondroblasts adding to the surface.</p>
`},
{t:"Three types of cartilage", lo:[1], y:"H", h:`
<p class="why">A classic table question: matrix, cell arrangement, location and function for each type.</p>
<table class="tbl"><tr><th></th><th>Matrix</th><th>Chondrocytes</th><th>Main locations</th><th>Function</th></tr>
<tr><td><b>Hyaline</b></td><td>Type II collagen</td><td>Isogenous groups</td><td>Trachea, bronchi, nose, ventral ends of ribs, articular ends, <span class="k">epiphyseal (growth) plates</span></td><td>Shape and flexibility; fetal model for bone; smooth joint surface</td></tr>
<tr><td><b>Elastic</b></td><td>Type II + <span class="k">elastin</span></td><td>Isogenous groups</td><td><span class="k">Epiglottis, larynx, pinna of the ear</span>, auditory canal and tube</td><td>Shape and elasticity</td></tr>
<tr><td><b>Fibrocartilage</b></td><td>Type <span class="k">I and II</span></td><td><span class="k">Parallel rows</span></td><td><span class="k">Intervertebral discs</span>, articular discs (knee, jaw), tendon insertions</td><td>Resists compression, cushions, tensile strength</td></tr></table>
<div class="case">In elderly people, parts of the hyaline tracheal rings can turn into bone.</div>
`},
{t:"Bone organization: compact and spongy", lo:[3], y:"H", h:`
<p class="why">The osteon is the unit you must draw and label; spongy bone is where the marrow lives.</p>
<p><b>Long bone:</b> epiphysis (with articular cartilage cap and epiphyseal line), metaphysis, diaphysis. Covered outside by <b>periosteum</b>, lined inside by <b>endosteum</b>; marrow fills the cavity.</p>
<div class="cmp"><div><h5>Compact (lamellar) bone</h5><ul><li>Built of <span class="k">osteons (Haversian systems)</span>: concentric lamellae around a <b>Haversian canal</b> carrying blood vessels</li><li>Collagen fibres alternate direction in successive lamellae (strength)</li><li>Osteocytes sit in lacunae between lamellae</li><li><span class="k">Volkmann's canals</span> connect osteons (and the periosteum) to each other</li><li>Also: outer and inner circumferential lamellae, interstitial lamellae (old osteon pieces), cement lines</li></ul></div>
<div><h5>Spongy (cancellous, trabecular) bone</h5><ul><li>A lattice of <b>trabeculae (spicules)</b></li><li>Lamellar but usually <span class="k">not Haversian</span></li><li>Spaces are continuous with the marrow cavity</li></ul></div></div>
<p><b>Periosteum</b>: an outer layer of collagen fibres and vessels (which enter Volkmann's canals) and an inner layer of osteoprogenitor cells. <b>Sharpey's fibres</b> anchor it into the bone. <b>Endosteum</b>: osteoprogenitor cells and reticular fibres; in adults these become osteoblasts when bone must be repaired, e.g. after a fracture.</p>
<div class="case">The hockey player in this module has a <b>broken femur</b>; repair depends on osteoprogenitor cells in the periosteum and endosteum turning into osteoblasts.</div>
`},
{t:"The bone cells", lo:[2], y:"H", h:`
<p class="why">"Which cell..." questions: origin, location and job for each of the four bone cells.</p>
<table class="tbl"><tr><th>Cell</th><th>Origin</th><th>Where</th><th>Job</th></tr>
<tr><td><b>Osteoprogenitor</b></td><td>Marrow-derived <span class="k">mesenchymal stem cell</span></td><td>Periosteum, endosteum</td><td>Becomes osteoblasts</td></tr>
<tr><td><b>Osteoblast</b></td><td>Osteoprogenitor</td><td>Lines bone (osteogenic layer)</td><td>Secretes matrix (<span class="k">osteoid</span>, "prebone") on demand; starts mineralization by secreting <span class="k">alkaline phosphatase</span> in matrix vesicles</td></tr>
<tr><td><b>Osteocyte</b></td><td>An <span class="k">osteoblast</span> walled in by its own matrix</td><td>Lacunae, linked by <b>canaliculi</b> (gap junctions between processes)</td><td>Maintains the mineralized matrix, nutrient transport; <span class="k">mechanosensor</span> that regulates osteoblasts and osteoclasts</td></tr>
<tr><td><b>Osteoclast</b></td><td>Fusion of <span class="k">monocytes/macrophages</span></td><td><span class="k">Howship's lacunae</span> (resorption bays) on the bone surface</td><td>Large, <b>multinucleated</b> (~30 nuclei), migratory; secretes acid and metalloproteinases to resorb bone (and cartilage); remodeling and Ca²⁺/phosphate balance</td></tr></table>
<p class="mn">Osteo<b>b</b>last <b>b</b>uilds; osteo<b>c</b>last <b>c</b>uts (and comes from blood monocytes, not from bone stem cells).</p>
`},
{t:"Bone remodeling", lo:[4], y:"H", h:`
<p class="why">Remodeling is a balance; tipping it either way is the basis of many bone diseases you'll meet later.</p>
<ol class="steps"><li><b>Resting</b>: bone surface covered by lining cells.</li>
<li><b>Osteoclast recruitment and activation.</b></li>
<li><b>Resorption</b>: osteoclasts dig a pit (Howship's lacuna).</li>
<li><b>Transition</b>: osteoclasts leave; osteoblasts are recruited and line the pit.</li>
<li><b>Matrix synthesis and formation</b>: osteoblasts fill the pit with new bone, then the surface rests again.</li></ol>
<p>Remodeling is <span class="k">a balance between osteoclast and osteoblast activity</span>; on a micrograph you can see osteoblasts on one trabecular surface and an osteoclast in its resorption bay on another.</p>
`},
{t:"How bone forms: two routes", lo:[1,4], y:"M", h:`
<p class="why">Achondroplasia shows the difference: only bones built on a cartilage template are short.</p>
<div class="cmp"><div><h5>Intramembranous ossification</h5><p><span class="k">Without</span> a cartilage template. Skull, maxilla, mandible, pelvis, clavicle, subperiosteal surface of long bones.</p></div>
<div><h5>Endochondral ossification</h5><p><span class="k">Replaces</span> a cartilage template. Length of long bones, vertebrae, pelvis, base of skull.</p></div></div>
<div class="case"><b>Achondroplasia:</b> cartilage does not form normally, so endochondral ossification fails and long bones are short; intramembranous ossification is normal, so the skull is of normal size.</div>
`}
],
rr:["Cartilage: avascular, 60–80% water, collagen 15% (80% type II), cells 3–5%.","Perichondrium: fibrous + chondrogenic layers. Appositional growth at the surface; interstitial growth → isogenous groups (cell nests).","Articular cartilage has no perichondrium, slow turnover → osteoarthritis.","Hyaline (type II; trachea, ribs, joints, growth plates); elastic (type II + elastin; ear, epiglottis, larynx); fibrocartilage (types I + II, rows; discs, tendon insertions).","Compact bone: osteons with Haversian canals, concentric lamellae, Volkmann's canals. Spongy bone: trabeculae, not Haversian, continuous with marrow.","Osteoblasts: secrete osteoid, alkaline phosphatase. Osteocytes: from osteoblasts, canaliculi with gap junctions, mechanosensors.","Osteoclasts: fused monocytes, multinucleated, Howship's lacunae, acid + metalloproteinases.","Remodeling cycle: resting → osteoclast resorption → transition → osteoblast formation.","Intramembranous (no template: skull, clavicle) vs endochondral (cartilage template: long bone length). Achondroplasia hits endochondral only."],
cards:[["What makes up most of hyaline cartilage by wet weight?","Water, 60–80%."],["Main collagen of hyaline and elastic cartilage?","Type II."],["Collagen types in fibrocartilage?","Types I and II."],["Where is elastic cartilage found?","Epiglottis, larynx, pinna of the ear, auditory canal and tube."],["Where is fibrocartilage found?","Intervertebral discs, articular discs (knee, jaw), tendon insertions."],["How are chondrocytes arranged in fibrocartilage vs hyaline?","Fibrocartilage: parallel rows. Hyaline: isogenous groups."],["What are isogenous groups?","Clusters of chondrocytes from interstitial division sharing a lacuna (cell nests)."],["Appositional vs interstitial cartilage growth?","Appositional: added at the surface from the perichondrium. Interstitial: chondrocytes divide within the cartilage."],["Which cartilage lacks a perichondrium?","Articular (hyaline) cartilage."],["What is an osteon?","Concentric bone lamellae around a Haversian canal carrying vessels (Haversian system)."],["What do Volkmann's canals do?","Connect osteons (and periosteal vessels) to each other."],["Is spongy bone Haversian?","No: lamellar but usually not Haversian; its spaces join the marrow cavity."],["Origin of osteoprogenitor cells?","Bone-marrow-derived mesenchymal stem cells."],["What do osteoblasts secrete?","Osteoid (bone matrix) and alkaline phosphatase in matrix vesicles to start mineralization."],["Origin of osteocytes?","Osteoblasts that become enclosed in bone matrix."],["How do osteocytes communicate?","Through processes in canaliculi joined by gap junctions."],["Key sensing role of osteocytes?","Mechanosensory: regulate osteoblast and osteoclast activity."],["Origin of osteoclasts?","Fusion of peripheral blood monocytes/macrophages."],["Where are osteoclasts found?","In Howship's lacunae (resorption bays)."],["How do osteoclasts resorb bone?","By secreting acid and metalloproteinases."],["Bone remodeling is a balance between?","Osteoclast resorption and osteoblast formation."],["Which bones form by intramembranous ossification?","Skull, maxilla, mandible, pelvis, clavicle, subperiosteal surfaces of long bones."],["Why is the skull normal-sized in achondroplasia?","It forms by intramembranous ossification, which is normal; only endochondral ossification fails."],["Which cells repair bone after a fracture?","Osteoprogenitor cells of the periosteum and endosteum becoming osteoblasts."]]}
,
{id:"w2-muscle", title:"Histology of Muscle Tissue", who:"Dr. Dale W. Laird", y:3, mins:11,
big:"Skeletal, cardiac and smooth muscle share actin and myosin but differ in striations, nuclei, junctions and how the signal reaches the inside: skeletal fibres use triads, cardiac cells are coupled by intercalated discs, and smooth muscle uses dense bodies and caveolae.",
los:["Compare the histological features of the 3 muscle tissue types","Describe the organization of the conducting system used in muscle contraction","Explain the morphological and molecular basis of the cross-striations seen in skeletal muscle fibers","List the components of an intercalated disc and name their functions","Describe the similarities and differences between smooth, cardiac and skeletal muscle contraction"],
secs:[
{t:"Three muscle types at a glance", lo:[1,5], y:"H", h:`
<p class="why">The micrograph question is always "which muscle is this?": look at striations, nucleus position and branching.</p>
<div class="case">A teenage hockey player is hit into the boards: intense upper leg pain, no fracture, tendon, ligament or nerve injury. He has <b>torn his right hamstring</b>.</div>
<table class="tbl"><tr><th></th><th>Skeletal</th><th>Cardiac</th><th>Smooth</th></tr>
<tr><td>Striated?</td><td>Yes</td><td>Yes</td><td><span class="k">No</span></td></tr>
<tr><td>Cells</td><td>Long multinucleated syncytium</td><td><span class="k">Branching</span> cells</td><td>Spindle-shaped</td></tr>
<tr><td>Nuclei</td><td>Many, <span class="k">peripheral</span></td><td>One, <span class="k">central</span></td><td>One, central, cigar-shaped</td></tr>
<tr><td>Where</td><td>Attaches to bone</td><td>Only in the heart</td><td>Soft tissues, vessels, gut, airways, gland ducts</td></tr>
<tr><td>Control</td><td>Voluntary</td><td>Involuntary</td><td>Involuntary (autonomic)</td></tr>
<tr><td>Activity</td><td>Strong, quick, discontinuous</td><td>Strong, quick, continuous</td><td>Weak, slow</td></tr>
<tr><td>Gap junctions</td><td><span class="k">No</span></td><td>Yes</td><td>Yes (visceral type)</td></tr>
<tr><td>Conducting system</td><td>T-tubules + SR in triads</td><td>Wider T-tubules at Z line; diads</td><td>No T-tubules; caveolae</td></tr></table>
`},
{t:"Skeletal muscle: from whole muscle to myofibril", lo:[1], y:"H", h:`
<p class="why">The wrapping layers carry the vessels and nerves; the fibre types explain why postural muscles resist fatigue.</p>
<p>Muscle (wrapped in <b>epimysium</b>) → <b>fascicles</b> (wrapped in <b>perimysium</b>, which carries blood vessels) → <b>muscle fibres</b> = cells (wrapped in <b>endomysium</b>) → <b>myofibrils</b>.</p>
<ul><li>A fibre is a <span class="k">multinucleated syncytium</span> that can span the whole muscle length; nuclei sit at the periphery.</li>
<li>Voluntary. Can be repaired by <span class="k">satellite cells</span> at the fibre edge.</li></ul>
<table class="tbl"><tr><th>Fibre type</th><th>Features</th><th>Example</th></tr>
<tr><td><b>Red</b></td><td>Slow-twitch, high myoglobin, many mitochondria</td><td>Limbs, back</td></tr>
<tr><td><b>White</b></td><td>Fast-twitch, low myoglobin, few mitochondria, glycogen-rich</td><td>Digits</td></tr>
<tr><td><b>Intermediate</b></td><td>Between the two</td><td></td></tr></table>
<p class="small">The slide gives fibre size as "1–40 mm long, 10–100 mm in diameter"; the diameter should be 10–100 µm.</p>
`},
{t:"Why skeletal muscle is striated: the sarcomere", lo:[3], y:"H", h:`
<p class="why">Striations are just thick and thin filaments lined up in register; knowing which band changes length is a guaranteed question.</p>
<ul><li><b>I band</b> (isotropic, light): thin filaments only; bisected by the <span class="k">Z line (disc)</span>.</li>
<li><b>A band</b> (anisotropic, dark): the length of the thick (myosin) filaments; its centre is the paler <b>H zone</b> (thick only), bisected by the <b>M line</b>.</li>
<li><span class="k">Sarcomere = Z line to Z line</span>, the functional unit of contraction. Sarcomeres of neighbouring myofibrils are <b>in register</b>, so bands line up across the whole fibre.</li>
<li><b>Titin</b> anchors the thick filaments to the Z line.</li></ul>
<p>During contraction, myosin heads walk along actin: <span class="k">the I band and H zone shorten</span>; the A band stays the same length because the filaments slide, not shrink.</p>
<p><b>Thin filament regulation:</b></p>
<table class="tbl"><tr><th>Protein</th><th>Role</th></tr>
<tr><td>Tropomyosin</td><td>Lies along actin and <span class="k">blocks the myosin-binding sites</span> when Ca²⁺ is absent</td></tr>
<tr><td>Troponin T</td><td>Binds tropomyosin</td></tr>
<tr><td>Troponin I</td><td>Inhibitory; binds actin</td></tr>
<tr><td>Troponin C</td><td><span class="k">Binds Ca²⁺</span>; this shifts tropomyosin and exposes the binding sites</td></tr></table>
`},
{t:"The conducting system: T-tubules and SR", lo:[2], y:"H", h:`
<p class="why">The surface signal has to reach myofibrils deep in the fibre at the same instant; the T-tubule and SR arrangement is how.</p>
<ul><li><b>Sarcolemma</b> = muscle cell membrane. It dips into the fibre as <span class="k">T-tubules</span> (transverse tubules) that carry the impulse inside.</li>
<li><b>Sarcoplasmic reticulum (SR)</b> = the Ca²⁺ store wrapped around each myofibril, swelling into <b>terminal cisternae</b>.</li>
<li><span class="k">Triad = one T-tubule + two terminal cisternae</span>. In skeletal muscle triads sit at the <b>A–I band junctions</b>, with rows of mitochondria between myofibrils.</li></ul>
<table class="tbl"><tr><th></th><th>Skeletal</th><th>Cardiac</th><th>Smooth</th></tr>
<tr><td>T-tubules</td><td>At A–I junction</td><td>At the <span class="k">Z line</span>, wider</td><td><span class="k">None</span>; caveolae take their place</td></tr>
<tr><td>SR</td><td>Well developed, triads</td><td>Less developed, small terminal cisternae; triads poor, <span class="k">diads</span> more common</td><td>Rudimentary</td></tr>
<tr><td>Mitochondria</td><td>Rows between myofibrils</td><td>Very many, large, packed among myofibrils</td><td>Some</td></tr></table>
`},
{t:"Cardiac muscle and the intercalated disc", lo:[1,4], y:"H", h:`
<p class="why">The intercalated disc lets the heart contract as one unit: mechanical junctions hold cells together and gap junctions pass the impulse.</p>
<p>Cardiac muscle: <b>branching cardiomyocytes</b>, a single <b>central nucleus</b>, striated, joined end to end at stepped <span class="k">intercalated discs</span> (dark transverse lines on light microscopy).</p>
<table class="tbl"><tr><th>Disc component</th><th>Part of the disc</th><th>Function</th></tr>
<tr><td><b>Adherens junctions</b></td><td>Transverse part</td><td>Anchor actin of the end sarcomere; cell–cell adhesion</td></tr>
<tr><td><b>Desmosomes</b></td><td>Transverse part</td><td>Hold cells together under strain (intermediate filaments)</td></tr>
<tr><td><b>Gap junctions</b></td><td><span class="k">Longitudinal part</span></td><td><span class="k">Electrical coupling</span>: the impulse spreads cell to cell</td></tr></table>
<p class="small">Slide size "15 mm wide x 100 mm long" should read µm. The slide asks "Do they divide?": adult cardiomyocytes have very little capacity to divide, so lost heart muscle is replaced by scar.</p>
`},
{t:"Smooth muscle", lo:[1,5], y:"H", h:`
<p class="why">Smooth muscle has no sarcomeres, so its contraction looks different: the whole cell bunches up around dense bodies.</p>
<ul><li>Spindle cells with a central, elongated nucleus; <b>no striated sarcomeres</b>; not voluntary (autonomic).</li>
<li>Actin filaments attach to <span class="k">dense bodies</span> (α-actinin, the equivalent of Z lines); a lattice of intermediate filaments (<b>desmin, vimentin</b>) links dense bodies, so the cell shortens and bulges when it contracts.</li>
<li><span class="k">No T-tubules</span>: <b>caveolae</b> (flask-shaped membrane pits for Ca²⁺ delivery) act like T-tubules; SR is rudimentary.</li>
<li>Found in the respiratory tract, gut, gland ducts and blood vessels.</li></ul>
<div class="cmp"><div><h5>Visceral (single-unit)</h5><p>Spontaneous contractions, peristalsis. <span class="k">Few nerve contacts</span>; <span class="k">gap junctions</span> pass the impulse cell to cell. Intestine, uterus.</p></div>
<div><h5>Multiunit</h5><p>Contracts only with <span class="k">nerve stimulation</span>; many nerve contacts; <span class="k">no gap junctions</span>. Iris of the eye.</p></div></div>
`}
],
rr:["Skeletal: striated, multinucleated, peripheral nuclei, voluntary, no gap junctions, satellite cells repair.","Cardiac: striated, branched, central nucleus, intercalated discs, involuntary.","Smooth: no striations, spindle, central nucleus, dense bodies, caveolae, autonomic.","Epimysium (muscle) → perimysium (fascicle, carries vessels) → endomysium (fibre).","Red fibres: slow, myoglobin, mitochondria (back, limbs). White: fast, glycogen (digits).","Sarcomere = Z to Z. I band = thin only (Z line). A band = thick filament length (H zone, M line). Contraction shortens I and H, not A.","Tropomyosin blocks myosin sites; troponin C binds Ca²⁺ to uncover them (T binds tropomyosin, I inhibits).","Triad = T-tubule + 2 terminal cisternae at A–I junction (skeletal); cardiac T-tubules at Z line, diads.","Intercalated disc: adherens + desmosomes (transverse, mechanical) and gap junctions (longitudinal, electrical).","Visceral smooth muscle: gap junctions, spontaneous (gut, uterus). Multiunit: nerve-driven, no gap junctions (iris)."],
cards:[["Which muscle types are striated?","Skeletal and cardiac."],["Nucleus position: skeletal vs cardiac vs smooth?","Skeletal: many, peripheral. Cardiac: one, central. Smooth: one, central, elongated."],["Which muscle type lacks gap junctions?","Skeletal muscle."],["What repairs skeletal muscle?","Satellite cells."],["Connective tissue layers of skeletal muscle?","Epimysium (whole muscle), perimysium (fascicle, carries vessels), endomysium (each fibre)."],["Red vs white skeletal fibres?","Red: slow-twitch, high myoglobin and mitochondria. White: fast-twitch, low myoglobin, glycogen-rich."],["Define the sarcomere.","The segment from Z line to Z line; the functional unit of contraction."],["What does the I band contain and what divides it?","Thin (actin) filaments only; divided by the Z line."],["What does the A band represent?","The length of the thick (myosin) filaments; contains the H zone and M line."],["Which bands shorten during contraction?","I band and H zone (the A band stays the same)."],["Role of tropomyosin?","Blocks myosin-binding sites on actin in the absence of Ca²⁺."],["Roles of troponin T, I and C?","T binds tropomyosin, I inhibits (binds actin), C binds Ca²⁺."],["What is a triad?","A T-tubule flanked by two terminal cisternae of SR."],["Where are triads in skeletal muscle?","At the A–I band junctions."],["How do cardiac T-tubules differ from skeletal?","Located at the Z line and wider; SR less developed; diads more common than triads."],["Three components of the intercalated disc?","Adherens junctions, desmosomes, gap junctions."],["Function of gap junctions in the intercalated disc?","Electrical coupling so the impulse spreads cell to cell."],["Where in the disc are gap junctions found?","On the longitudinal part of the stepped disc."],["What replaces T-tubules in smooth muscle?","Caveolae."],["What do actin filaments anchor to in smooth muscle?","Dense bodies (α-actinin)."],["Intermediate filaments in smooth muscle?","Desmin and vimentin."],["Visceral vs multiunit smooth muscle?","Visceral: spontaneous, few nerves, gap junctions (gut, uterus). Multiunit: needs nerve stimulation, no gap junctions (iris)."],["Contraction character of each muscle type?","Skeletal: strong, quick, discontinuous, voluntary. Cardiac: strong, quick, continuous, involuntary. Smooth: weak, slow, involuntary."]]}
,
