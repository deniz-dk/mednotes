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
{id:"w2-nerve", title:"Histology of Nerves and Supporting Cells", who:"Dr. Dale W. Laird", y:3, mins:10,
big:"Neurons carry the signal and never divide; Schwann cells (PNS, one axon segment each) and oligodendrocytes (CNS, many axons each) wrap them in myelin with gaps at the nodes of Ranvier, astrocytes, microglia and ependymal cells support the CNS, and only peripheral nerves can regrow because Schwann cells guide the new axon.",
los:["Describe the organization of a neuron","Describe myelination","Explain the structure and function of a synapse","Identify neuroglia cells and explain their function","Describe peripheral nerve fiber repair"],
secs:[
{t:"The case and the architecture of a nerve", lo:[1], y:"H", h:`
<p class="why">A nerve is wrapped like a muscle, and the three neuron types (motor, sensory, integrative) tell you which way a signal runs, which is exactly what the case asks about the sciatic nerve.</p>
<div class="case">A teenage hockey player is hit heavily into the boards. Afterwards he has <b>pain running down the back of his right leg, tingling in the right foot</b> and general weakness of the right leg. No fracture, muscle damage or torn ligament: likely <b>compression of the sciatic nerve</b> (e.g. at a herniated disc); MRI ordered.</div>
<p>A peripheral nerve is bundled in three connective tissue layers:</p>
<table class="tbl"><tr><th>Layer</th><th>Wraps</th></tr>
<tr><td><span class="k">Epineurium</span></td><td>The entire nerve</td></tr>
<tr><td><span class="k">Perineurium</span></td><td>Each fascicle (bundle of fibres)</td></tr>
<tr><td><span class="k">Endoneurium</span></td><td>Each nerve fibre</td></tr></table>
<p>Nervous tissue has two kinds of cell: <b>neurons</b> (about 80–100 billion; receive and conduct electrical signals) and <b>supporting cells</b> (Schwann cells, oligodendrocytes, astrocytes), which are non-conducting and <b>nourish, protect and insulate</b> nerve fibres.</p>
<table class="tbl"><tr><th>Type</th><th>Shape</th><th>Carries</th></tr>
<tr><td><b>Motor</b></td><td><span class="k">Multipolar</span></td><td>Brain, cord, ganglia → effector cells (muscle, glands): <span class="k">efferent</span></td></tr>
<tr><td><b>Sensory</b></td><td><span class="k">Pseudo-unipolar or bipolar</span>, cell body in ganglia</td><td>Receptors → CNS: <span class="k">afferent</span></td></tr>
<tr><td><b>Integrative</b> (interneurons)</td><td>Multipolar</td><td>Networks between sensory and motor neurons; <span class="k">99% of all neurons</span></td></tr></table>
<p>The sciatic nerve carries <b>both motor and sensory</b> fibres, and <b>both myelinated and unmyelinated</b> ones (most nerves are mixed), which is why the boy has pain, tingling and weakness together. Sciatica usually settles with rest, physical therapy and medication; surgery is occasionally needed.</p>
`},
{t:"Inside a neuron", lo:[1], y:"H", h:`
<p class="why">The perikaryon makes everything the axon needs, so anything that must reach the synapse has to be shipped down the axon on microtubules.</p>
<ul><li><b>Perikaryon</b> = soma = cell body: large round nucleus with a prominent nucleolus.</li>
<li><span class="k">Nissl bodies</span> = stacks of rough ER (protein synthesis); they stain purple on H&amp;E.</li>
<li>Organelles extend into the <b>dendrites</b>, but <span class="k">Nissl bodies and Golgi are not found in the axon</span>.</li>
<li>The <span class="k">axon hillock</span> is the pale start of the axon, free of Nissl substance.</li>
<li><span class="k">Axonal transport on microtubules</span> delivers vesicles to the synapse (neurofilaments, the neuron's intermediate filaments, give structure).</li>
<li><span class="k">Neurons do not divide.</span></li></ul>
`},
{t:"The synapse and the neuromuscular junction", lo:[3], y:"H", h:`
<p class="why">Every message between neuron and target crosses a gap chemically; the neuromuscular junction is the version you will see on a slide and meet again in excitation-contraction coupling.</p>
<ul><li><span class="k">Terminal bouton</span> = the axon terminus at the effector cell, full of mitochondria and synaptic vesicles.</li>
<li><span class="k">Synaptic cleft</span> = the narrow gap (<b>20–30 nm</b>) between the presynaptic and postsynaptic membranes.</li>
<li><b>Synaptic vesicles</b> carry <b>acetylcholine or norepinephrine</b>; they travel along <span class="k">microtubules</span> using motor proteins (not intermediate filaments) and release their contents into the cleft when an action potential arrives.</li>
<li>The <b>neurotransmitter</b> stimulates receptors on the postsynaptic membrane. At the muscle, the postsynaptic membrane is thrown into <b>junctional folds</b>.</li></ul>
<p>At a <span class="k">motor end plate</span>, one motor neuron branches to contact many muscle fibres. Each fibre needs its own ending because <span class="k">skeletal muscle fibres have no gap junctions</span> to pass depolarization along.</p>
`},
{t:"Myelination in the PNS: Schwann cells", lo:[2], y:"H", h:`
<p class="why">Myelin is how axons conduct fast, and the Schwann cell rules (one cell, one axon segment) are the classic true/false trap.</p>
<div class="cmp"><div><h5>Unmyelinated fibres</h5><p>Axons sit in pockets of <b>Schwann cell cytoplasm</b> ("ensheathing"). <span class="k">One Schwann cell can engulf many axons.</span> The fold of membrane leading into each pocket is the <b>mesaxon</b>.</p></div>
<div><h5>Myelinated fibres</h5><p>The Schwann cell wraps its membrane round the axon <b>&gt;150 times</b>, squeezing out its cytoplasm. <span class="k">Each Schwann cell myelinates only one axon</span> (a segment of it); <span class="k">one axon is myelinated by many Schwann cells</span>.</p></div></div>
<ul><li>The <b>myelin sheath</b> = concentric layers of lipid membrane plus proteins (<b>myelin basic protein</b>) that <span class="k">insulate the axon</span>. Thick (dense) lines form where the <b>inner leaflets of the bilayer fuse</b>.</li>
<li><span class="k">Schmidt-Lantermann clefts</span>: pockets of Schwann cell cytoplasm that cross the compact myelin. Here <b>connexin 32 (Cx32)</b> channels let small molecules pass <i>within</i> the Schwann cell, needed for myelin health.</li>
<li><span class="k">Charcot-Marie-Tooth disease</span>: Cx32 mutations at the clefts. The slide quiz stresses that this is <b>not</b> a failure of gap junctions <i>between</i> Schwann cells.</li></ul>
<p class="small">The slide titled "Schmidt-Lantermann Cleft" mostly shows the one-cell, one-axon rule and the chain of Schwann cells, with satellite cells around the sensory cell body in its ganglion.</p>
`},
{t:"Nodes of Ranvier and myelin in the CNS", lo:[2,4], y:"H", h:`
<p class="why">The nodes are what make conduction saltatory, and the oligodendrocyte's one-to-many pattern is the mirror image of the Schwann cell's.</p>
<ul><li><span class="k">Node of Ranvier</span> = the space between adjacent Schwann cells, <b>devoid of myelin</b>; it <span class="k">allows fast saltatory signal transmission</span>. The myelin ends on each side in cytoplasm-filled paranodal loops. The myelinated stretch between two nodes is an <b>internode</b>.</li>
<li><span class="k">Oligodendrocytes</span> myelinate in the <b>CNS</b>: <span class="k">one cell myelinates many axons</span> (40–50 internodal segments) through separate processes. On H&amp;E: small, round, dark nuclei with a perinuclear halo, next to larger neurons with pale nuclei and big nucleoli.</li>
<li>Demyelinating disease causes severe neurological disorders: <span class="k">multiple sclerosis = loss of myelination in the CNS</span>.</li></ul>
<table class="tbl"><tr><th></th><th>Schwann cell</th><th>Oligodendrocyte</th></tr>
<tr><td>Where</td><td>PNS</td><td>CNS</td></tr>
<tr><td>Axons myelinated per cell</td><td><span class="k">One</span> (a single segment)</td><td><span class="k">Many</span> (40–50 segments)</td></tr>
<tr><td>Unmyelinated axons</td><td>Ensheathes many</td><td></td></tr>
<tr><td>After injury</td><td>Proliferates, guides regrowth</td><td>Does not proliferate</td></tr></table>
`},
{t:"Neuroglia of the CNS", lo:[4], y:"H", h:`
<p class="why">"Match the glial cell to its job" is the slide's own quiz format.</p>
<table class="tbl"><tr><th>Cell</th><th>Function</th></tr>
<tr><td><span class="k">Astrocytes</span></td><td>Star-shaped network scaffold between capillaries, fibres and neurons; <b>end feet</b> on capillaries; metabolic exchange and <b>potassium spatial buffering</b>; <span class="k">maintain the blood-brain barrier</span> (bridging cells between axons and blood vessels)</td></tr>
<tr><td><span class="k">Microglia</span></td><td>CNS defence: migratory; <span class="k">become phagocytic</span> (amoeboid) when the CNS is damaged</td></tr>
<tr><td><span class="k">Ependymal cells</span></td><td>Simple epithelial lining of the <b>ventricles and spinal canal</b>; <span class="k">ciliated to move cerebrospinal fluid</span></td></tr>
<tr><td><span class="k">Oligodendrocytes</span></td><td>CNS myelin (one cell, many axons)</td></tr></table>
<p>The blood-brain barrier itself is made by the <span class="k">tight junctions of the capillary endothelial cells</span>; astrocytes maintain it.</p>
`},
{t:"Peripheral nerve repair", lo:[5], y:"H", h:`
<p class="why">This is why a cut finger can regain feeling but a cut spinal cord does not: only the PNS has the Schwann cells and endoneurium to guide regrowth.</p>
<ol class="steps"><li><b>Schwann cells proliferate.</b></li>
<li><b>Schwann cells and macrophages phagocytose the myelin.</b></li>
<li><b>The axon degenerates</b>: the distal stump fully (<span class="k">anterograde, Wallerian degeneration</span>) and the proximal stump back a short way (retrograde). The soma swells and its Nissl bodies break up (<span class="k">chromatolysis</span>).</li>
<li><b>The proximal axon sends out sprouts</b> that grow between cords of Schwann cells; one sprout bridges the gap and re-innervates the muscle, and stray sprouts degenerate.</li>
<li><b>Schwann cells make new myelin</b> once the axon has regrown. The neuromuscular junction is re-established, chromatolysis reverses, and the new <span class="k">internodes are shorter</span>.</li></ol>
<p><span class="k">No repair in the CNS</span>: oligodendrocytes do not proliferate and no endoneurium is produced.</p>
`}
],

rr:["Epineurium (whole nerve) → perineurium (fascicle) → endoneurium (fibre).","Motor = multipolar, efferent. Sensory = pseudo-unipolar or bipolar, afferent, cell body in ganglion. Interneurons = 99% of neurons.","Perikaryon has Nissl bodies (rough ER) and Golgi; the axon has neither. Axon hillock = start of axon. Neurons do not divide.","Vesicles ride microtubules to the terminal bouton; cleft 20–30 nm; ACh or norepinephrine.","One motor neuron → many end plates; each muscle fibre must be innervated (no gap junctions).","Schwann cell: myelinates one segment of one axon, or ensheathes many unmyelinated axons. Oligodendrocyte: myelinates 40–50 segments of many axons.","Myelin = >150 membrane wraps with myelin basic protein. Schmidt-Lantermann clefts carry Cx32 (CMT when mutated).","Node of Ranvier: unmyelinated gap between Schwann cells → saltatory conduction. MS = CNS demyelination.","Astrocytes: scaffold, K⁺ buffering, maintain BBB (endothelial tight junctions form it). Microglia: phagocytes. Ependyma: ciliated lining moving CSF.","PNS repair: Schwann cells proliferate, clear myelin with macrophages, guide sprouts, remyelinate (shorter internodes). CNS: no repair."],
cards:[["Three connective tissue layers of a peripheral nerve?","Epineurium (whole nerve), perineurium (each fascicle), endoneurium (each fibre)."],["What do supporting cells of the nervous system do?","Non-conducting; nourish, protect and insulate nerve fibres."],["Shape of motor neurons?","Multipolar."],["Shape of sensory neurons?","Pseudo-unipolar or bipolar, with cell bodies in ganglia."],["Afferent vs efferent?","Afferent = sensory, toward the CNS. Efferent = motor, from the CNS to effectors."],["What share of neurons are interneurons?","99%."],["What are Nissl bodies?","Stacks of rough ER in the neuron cell body."],["Which organelles are absent from the axon?","Nissl bodies (rough ER) and Golgi."],["Can neurons divide?","No."],["Along what do synaptic vesicles travel to the terminal?","Microtubules (motor proteins), not intermediate filaments."],["Width of the synaptic cleft?","20–30 nm."],["Why must every skeletal muscle fibre have its own nerve ending?","Muscle fibres have no gap junctions to pass depolarization."],["How many axons does a myelinating Schwann cell wrap?","One (a single segment of one axon)."],["How many axons can a non-myelinating Schwann cell hold?","Many, ensheathed in its cytoplasm."],["How many internodes does one oligodendrocyte make?","40–50, on many axons."],["What is myelin made of?","Concentric lipid membrane layers with proteins such as myelin basic protein."],["What is a Schmidt-Lantermann cleft?","A pocket of Schwann cell cytoplasm crossing the myelin; has Cx32 channels for intracellular transfer of small molecules."],["Cause of Charcot-Marie-Tooth disease (as taught)?","Cx32 mutations at Schmidt-Lantermann clefts."],["What is a node of Ranvier?","The unmyelinated gap between adjacent Schwann cells; allows saltatory conduction."],["Multiple sclerosis is loss of myelin where?","In the CNS."],["Three functions of astrocytes?","Scaffold between capillaries and neurons; metabolic exchange and K⁺ buffering; maintain the blood-brain barrier."],["What actually forms the blood-brain barrier?","Tight junctions between capillary endothelial cells."],["Which glial cell becomes phagocytic after CNS injury?","Microglia."],["Function of ependymal cells?","Ciliated simple epithelium lining ventricles and spinal canal; moves CSF."],["What is Wallerian degeneration?","Anterograde degeneration of the axon distal to an injury."],["What is chromatolysis?","Breakdown of Nissl bodies with swelling of the injured neuron's soma."],["Who guides the regenerating peripheral axon?","Schwann cells (cords of proliferating Schwann cells)."],["How do repaired internodes differ?","They are shorter."],["Why doesn't the CNS repair?","Oligodendrocytes don't proliferate and no endoneurium is made."]]}
]},
{name:"3 · Cell communication: nerve to muscle", lectures:[
{id:"w2-cc1", title:"Cellular Communication 1: Propagating the Action Potential", who:"", y:2, mins:7,
big:"An action potential moves down the axon because the depolarized patch pulls positive charge into the next patch of membrane, it cannot go backwards because the membrane behind it is refractory (Na⁺ channels inactivated, extra K⁺ channels open), and myelin makes it leap from node to node.",
los:["Analyze the role of cellular communication in homeostasis and disease (Cellular Communication parts 1 and 2 and the small group session)"],
secs:[
{t:"Body to brain and brain to body", lo:[1], y:"M", h:`
<p class="why">Every movement and every sensation is a chain of cells passing a signal one way; this module is the "how does the signal move" part of that chain.</p>
<p>The module frames communication across the levels of organization: <b>cell → tissue → organ → organ system</b>. A simple yoga stretch needs two directions of traffic:</p>
<div class="cmp"><div><h5>Brain to body (efferent)</h5><p>Neurons carry messages that make the body <b>move, secrete or react</b>. A motor neuron's cell body sits in the spinal cord and its axon runs all the way to the leg muscle (cell body, axon, axon terminal).</p></div>
<div><h5>Body to brain (afferent)</h5><p>Different neurons <b>sense changes in the internal or external environment</b> and send that information back to the brain.</p></div></div>
<p><span class="k">Action potentials are unidirectional.</span> The two directions of traffic use different neurons; a single axon never sends its signal backwards.</p>
<p class="small">This module is an image set with captions; the narration (and the in-class cases on disrupted communication) is not in the PDF, so these notes follow the captions and the questions they pose.</p>
`},
{t:"How an action potential moves forward", lo:[1], y:"H", h:`
<p class="why">The slide asks "what causes it to move forward down the axon?": the answer is local current plus a refractory wake behind it.</p>
<p><span class="k">Propagation relies on attraction of positive charge to negative charge.</span></p>
<ol class="steps"><li><b>Depolarize.</b> In response to a signal, the soma end of the axon becomes depolarized: the inside turns positive.</li>
<li><b>Spread.</b> Positive charge inside flows (local current) toward the still-negative inside of the next patch, depolarizing it to threshold. Meanwhile the first patch <b>repolarizes</b>.</li>
<li><b>Can't go back.</b> Behind the wave, <span class="k">Na⁺ channels are inactivated and additional K⁺ channels have opened</span>, so that membrane cannot depolarize again (it is refractory).</li>
<li><b>Travel on.</b> The pattern "resting | depolarized | repolarizing" slides along the axon to the terminal.</li></ol>
<p>So the <span class="k">inactivation gate</span> of the Na⁺ channel is what makes the action potential one-way.</p>
`},
{t:"Myelin and saltatory conduction", lo:[1], y:"H", h:`
<p class="why">Myelin is the difference between a fast and a slow nerve, so losing it causes disease.</p>
<ul><li>In a myelinated axon (Schwann cells in the PNS), the myelin sheath insulates the axon; the gaps are the <span class="k">nodes of Ranvier</span>.</li>
<li>Na⁺ enters only at a node. The voltage pulse spreads quickly under the myelin segment and <span class="k">regenerates at the next node</span>: the signal jumps node to node (<b>saltatory conduction</b>), which is faster than the continuous wave in an unmyelinated axon.</li>
<li>Behind the pulse the membrane is depolarized; ahead it is still polarized (+ outside, − inside).</li></ul>
<p><b>Development:</b> <span class="k">myelin begins to develop in the womb but takes up to two years</span> to be fully established.</p>
<div class="case"><b>In class:</b> what symptoms would you predict in a person with myelin degradation? Reason it through: slower or failed conduction along the affected axons, so motor axons give weakness and sensory axons give altered sensation (the nerve lecture's example is multiple sclerosis in the CNS).</div>
`}
],

rr:["Levels: cell → tissue → organ → organ system.","Efferent neurons (brain to body) and afferent neurons (body to brain) are different cells.","Action potentials are unidirectional because of the Na⁺ channel inactivation gate.","Forward movement: positive charge inside is attracted to the negative inside of the next segment (local current).","Behind the wave: Na⁺ channels inactivated + extra K⁺ channels open = refractory.","Myelin insulates; Na⁺ enters at nodes of Ranvier; the pulse regenerates node to node (saltatory, faster).","Myelin starts in the womb and takes up to 2 years to be fully established."],
cards:[["Why can't an action potential travel backwards?","The membrane behind it is refractory: Na⁺ channels are inactivated (inactivation gate) and extra K⁺ channels are open."],["What drives the action potential forward?","Attraction of positive charge (inside the depolarized zone) to negative charge (inside the next resting segment): local current."],["What happens to the first segment as the depolarization spreads?","It repolarizes."],["Where does Na⁺ enter in a myelinated axon?","At the nodes of Ranvier."],["What is saltatory conduction?","The action potential regenerates only at nodes, jumping node to node under the insulating myelin."],["Myelinated vs unmyelinated conduction speed?","Myelinated is faster."],["When is myelination complete?","It starts in the womb and takes up to two years after birth."],["Brain-to-body neurons are called?","Efferent (motor)."],["Body-to-brain neurons are called?","Afferent (sensory)."],["Order of the three parts of a neuron the signal travels?","Cell body (soma) → axon → axon terminal."],["Predict a symptom of myelin degradation.","Slowed or failed conduction: weakness and altered sensation."],["Levels of organization shown at the start of the module?","Cell, tissue, organ, organ system."],["Charge across a resting axon membrane?","Positive outside, negative inside."],["Which ion enters at a node of Ranvier to regenerate the impulse?","Na⁺."],["What happens to the resting membrane just ahead of the depolarized zone?","Local current brings it to threshold, so it depolarizes next."]]}
,
{id:"w2-cc2", title:"Cellular Communication 2: The NMJ and Muscle Contraction", who:"", y:3, mins:10,
big:"Weakness and fatigue can come from anywhere along the chain from brain to sarcomere; at the end of the chain, an action potential crosses the NMJ, runs down the T-tubules, makes the SR release Ca²⁺ onto troponin, and myosin heads pull the thin filaments toward the M line until Ca²⁺ is pumped back.",
los:["Analyze the role of cellular communication in homeostasis and disease","Describe the structural components of the skeletal muscle fibre (cell), thick myofilament, thin myofilament and its associated proteins","Explain how the sliding filament theory of muscle contraction works","Describe the events that occur within the muscle during excitation-contraction coupling","Explain how muscle contractions can be graded"],
secs:[
{t:"Weakness and fatigue: where the chain can break", lo:[1], y:"M", h:`
<p class="why">"Weak and tired" is a common complaint, and the module's opening map shows how many different places along the path from brain to muscle can cause it.</p>
<p>The opening slide circles <b>muscle weakness and fatigue</b> with eight causes. Sorting them by where they act along the pathway:</p>
<table class="tbl"><tr><th>Level</th><th>Causes on the slide</th></tr>
<tr><td>Brain</td><td>Stroke</td></tr>
<tr><td>Spinal cord</td><td>Spinal cord injury</td></tr>
<tr><td>Motor neurons</td><td>ALS</td></tr>
<tr><td>Myelin</td><td>MS (CNS), Guillain-Barré syndrome (peripheral nerves)</td></tr>
<tr><td>Neuromuscular junction</td><td><span class="k">Myasthenia gravis</span>; poisoning (many poisons act here)</td></tr>
<tr><td>Muscle fibre</td><td>Muscular dystrophy</td></tr></table>
<p class="small">The slide only lists the eight conditions; the level each acts at is added to organize them. Their details come in later blocks.</p>
`},
{t:"From muscle to myofilament", lo:[2], y:"H", h:`
<p class="why">You need the parts list (fibre, SR, T-tubules, actin, troponin, tropomyosin, myosin) before the contraction steps make sense; the histology lecture gave the bands, this gives the molecules.</p>
<p><b>Whole muscle → fascicle → muscle cell (fibre) → myofibril → sarcomere → myofilaments</b> (thick and thin).</p>
<p><b>The muscle fibre:</b> <span class="k">sarcolemma</span> (cell membrane), <span class="k">transverse (T) tubules</span> dipping in from it, <span class="k">sarcoplasmic reticulum (SR)</span> wrapped round each myofibril with <b>lateral sacs</b> beside the T-tubules, and mitochondria.</p>
<div class="cmp"><div><h5>Thin myofilament</h5><ul><li>Twisted double strand of <span class="k">G-actin</span> beads, each with a <b>myosin-binding site</b>.</li><li><span class="k">Tropomyosin</span> strands lie along the actin.</li><li><span class="k">Troponin</span> complexes sit on tropomyosin.</li><li>Anchored at the Z line.</li></ul></div>
<div><h5>Thick myofilament</h5><ul><li>Made of many <span class="k">myosin</span> molecules.</li><li>Each myosin = <span class="k">2 long polypeptide chains</span>, each forming part of the <b>tail</b> and one <b>head</b>.</li><li>Each head has an <span class="k">actin-binding site</span> and an <span class="k">ATP-binding site (ATPase)</span>; the head pivots in the <b>powerstroke</b>.</li></ul></div></div>
<p><b>Titin</b> runs from the Z line through the thick filaments.</p>
`},
{t:"Sliding filament theory", lo:[3], y:"H", h:`
<p class="why">Contraction is filaments sliding past each other, not shrinking; this is the core idea the module builds toward.</p>
<ul><li>A <span class="k">sarcomere runs Z line to Z line</span>: thin filaments anchored at the Z lines, thick filaments centred on the <b>M line</b>, titin connecting them.</li>
<li>Myosin heads bind actin and pull the thin filaments <span class="k">toward the centre (M line)</span>. The thin filaments slide over the thick ones, so the <b>sarcomere shortens</b> while <b>each filament keeps its length</b>.</li>
<li>Sarcomeres sit end to end along a myofibril; a muscle cell from the biceps may contain up to <span class="k">100,000 sarcomeres</span>, so tiny shortenings add up to a large movement.</li></ul>
`},
{t:"Excitation-contraction coupling, step by step", lo:[4], y:"H", h:`
<p class="why">This ten-step sequence links the nerve signal to the sarcomere; every step is a place where disease or a drug can interfere.</p>
<ol class="steps"><li><b>Neurotransmitter release</b> at the axon terminal (NMJ).</li>
<li><b>Action potential</b> spreads along the <span class="k">sarcolemma and down the T-tubule</span>.</li>
<li>A <span class="k">voltage sensor</span> in the T-tubule membrane detects it.</li>
<li>The linked <span class="k">Ca²⁺ channel on the SR opens</span>.</li>
<li><span class="k">Ca²⁺ is released and binds troponin</span>, which moves tropomyosin off the myosin-binding sites.</li>
<li><b>Myosin heads bind actin and pull</b> (powerstroke).</li>
<li>The thin filaments and <b>Z lines are pulled inward</b>: contraction.</li>
<li><span class="k">Ca²⁺-ATPase pumps Ca²⁺ back into the SR</span>.</li>
<li>Ca²⁺ leaves troponin; binding sites are covered again.</li>
<li>Myosin heads detach and the filaments slide back: relaxation.</li></ol>
<p>Relaxation needs energy too: the Ca²⁺-ATPase spends ATP to clear Ca²⁺.</p>
<p class="small">The module lists "how can muscle contractions be graded?" as an outcome, but none of the slides in the PDF covers grading; expect it in the small group session.</p>
`}
],

rr:["Weakness/fatigue causes on the slide: stroke, spinal cord injury, ALS, MS, Guillain-Barré, myasthenia gravis, poisoning, muscular dystrophy.","Muscle → fascicle → fibre → myofibril → sarcomere → thick and thin myofilaments.","Fibre: sarcolemma, T-tubules, SR with lateral sacs, mitochondria.","Thin filament: G-actin (myosin-binding sites), tropomyosin, troponin.","Myosin: 2 polypeptide chains → tail + 2 heads; each head has actin-binding and ATPase sites.","Sliding filament: heads pull thin filaments toward the M line; sarcomere shortens, filaments don't.","Up to 100,000 sarcomeres in one biceps cell.","E-C coupling: ACh → AP along sarcolemma and T-tubule → voltage sensor → SR Ca²⁺ channel → Ca²⁺ on troponin → crossbridges pull.","Relaxation: Ca²⁺-ATPase pumps Ca²⁺ into SR → Ca²⁺ leaves troponin → heads detach."],
cards:[["Name the eight causes of weakness and fatigue on the opening slide.","ALS, MS, Guillain-Barré syndrome, muscular dystrophy, poisoning, myasthenia gravis, stroke, spinal cord injury."],["Which slide condition acts at the neuromuscular junction?","Myasthenia gravis."],["Order from whole muscle to myofilament?","Muscle → fascicle → fibre → myofibril → sarcomere → myofilaments."],["What are the lateral sacs?","The parts of the SR next to the T-tubules."],["Three proteins of the thin filament?","G-actin, tropomyosin, troponin."],["What sits on G-actin that myosin needs?","Myosin-binding sites."],["Structure of a myosin molecule?","Two long polypeptide chains forming a tail and two heads."],["Two binding sites on each myosin head?","Actin-binding site and ATP-binding site (ATPase)."],["What is the powerstroke?","The pivot of the myosin head that pulls the thin filament."],["Which way are thin filaments pulled?","Toward the centre of the sarcomere (M line)."],["During contraction, do filaments shorten?","No; they slide, and the sarcomere shortens."],["How many sarcomeres in one biceps muscle cell?","Up to 100,000."],["Where does the muscle action potential travel after the NMJ?","Along the sarcolemma and down the T-tubules."],["What links the T-tubule to the SR in E-C coupling?","A voltage sensor in the T-tubule linked to a Ca²⁺ channel on the SR."],["What does Ca²⁺ bind to start contraction?","Troponin."],["What ends contraction?","Ca²⁺-ATPase pumps Ca²⁺ back into the SR; Ca²⁺ leaves troponin; myosin detaches."],["Does relaxation use ATP?","Yes: the SR Ca²⁺-ATPase pumps Ca²⁺."],["Which protein connects the Z line to the thick filaments?","Titin."]]}
]},
{name:"4 · Anatomy, body systems and imaging", lectures:[
{id:"w2-anat", title:"Foundations in Anatomy", who:"Dr. Charys M. Martin", y:3, mins:10,
big:"Every anatomical description assumes the anatomical position; from there, three planes, paired terms of relationship and laterality, named movements and a handful of surface landmarks let you say exactly where something is and how it moves.",
los:["Apply concepts of human anatomy and body systems physiology and integrate into an approach to patient examination","Demonstrate the anatomical position, anatomical planes (median, sagittal, coronal, transverse), terms of direction, relationship and comparison (e.g. superior, dorsal, proximal), terms of laterality (e.g. bilateral, contralateral) and terms of movement (e.g. dorsiflexion, circumduction, pronation)","Using proper anatomical terminology, demonstrate the location of common anatomical surface landmarks used during physical examination"],
secs:[
{t:"Anatomical position, supine and prone", lo:[2], y:"H", h:`
<p class="why">All other terms are defined from this one posture, whatever position the patient is actually in.</p>
<p><span class="k">Anatomical position</span>: standing upright, facing forward, <b>arms at the sides with palms facing forward</b>, feet together.</p>
<div class="cmp"><div><h5>Supine</h5><p>Lying <span class="k">face up</span> (on the back).</p></div><div><h5>Prone</h5><p>Lying <span class="k">face down</span>.</p></div></div>
<p class="small">The objective's "superior, dorm, proximal" is a typo for "dorsal".</p>
`},
{t:"Anatomical planes and how scans are viewed", lo:[2], y:"H", h:`
<p class="why">Every CT and MRI is a slice in one of these planes, and the axial viewing convention flips left and right on the screen.</p>
<table class="tbl"><tr><th>Plane</th><th>Divides</th><th>Notes</th></tr>
<tr><td><span class="k">Coronal</span></td><td>Front from back</td><td>Vertical, side to side (a full-body coronal MRI looks at the patient face on)</td></tr>
<tr><td><span class="k">Sagittal</span></td><td>Right from left</td><td>Vertical, front to back. The <b>median (midsagittal) plane</b> runs down the midline; parallel ones off the midline are parasagittal. The foot has its own median sagittal plane.</td></tr>
<tr><td><span class="k">Transverse (axial)</span></td><td>Upper from lower</td><td>Horizontal; most CT slices</td></tr></table>
<p><b>Axial convention:</b> <span class="k">read axial scans as if standing at the foot of the bed looking toward the patient's head</span>. So the <span class="k">patient's right is on the viewer's left</span>, and anterior is at the top.</p>
`},
{t:"Terms of relationship and laterality", lo:[2], y:"H", h:`
<p class="why">The slide's matching exercises are exactly how these terms get tested: pick the right word for a pair of structures.</p>
<table class="tbl"><tr><th>Pair</th><th>Meaning</th></tr>
<tr><td>Superior / inferior</td><td>Toward the head / toward the feet</td></tr>
<tr><td>Anterior (ventral) / posterior (dorsal)</td><td>Front / back</td></tr>
<tr><td>Medial / lateral</td><td>Toward / away from the midline</td></tr>
<tr><td>Proximal / distal</td><td>Nearer / farther from the limb's attachment (along a limb)</td></tr>
<tr><td>Superficial / deep</td><td>Nearer / farther from the surface</td></tr></table>
<p><b>Answers to the slide's exercise:</b> the heart is <i>superior</i> to the diaphragm; muscles are <i>deep</i> to the skin; the shoulder is <i>proximal</i> to the elbow; the thumb is <i>lateral</i> to the index finger (palms forward); the pelvis is <i>inferior</i> to the skull; the ankle is <i>distal</i> to the knee; the spinal cord is <i>posterior</i> to the belly button.</p>
<table class="tbl"><tr><th>Laterality</th><th>Meaning</th><th>Slide example</th></tr>
<tr><td><span class="k">Unilateral</span></td><td>Occurs on one side</td><td>Heart, spleen</td></tr>
<tr><td><span class="k">Bilateral</span></td><td>Paired right and left structures</td><td>Lungs, femurs</td></tr>
<tr><td><span class="k">Ipsilateral</span></td><td>Same side of the body</td><td>Liver and right kidney</td></tr>
<tr><td><span class="k">Contralateral</span></td><td>Opposite side</td><td>Liver (right) and spleen (left)</td></tr></table>
`},
{t:"Terms of movement", lo:[2], y:"H", h:`
<p class="why">Movement terms come in opposite pairs; describe the joint's position by naming which half of the pair it is in.</p>
<table class="tbl"><tr><th>Pair</th><th>What happens</th></tr>
<tr><td><span class="k">Flexion / extension</span></td><td>Arm swings forward and up / back (bending vs straightening a joint)</td></tr>
<tr><td><span class="k">Abduction / adduction</span></td><td>Limb moves <b>away from</b> / <b>toward</b> the body's midline</td></tr>
<tr><td><span class="k">Circumduction</span></td><td>Limb end traces a circle (combines the above)</td></tr>
<tr><td>Protraction / retraction</td><td>Shoulders move forward / back</td></tr>
<tr><td>Elevation / depression</td><td>Shoulder shrugs up / drops down</td></tr>
<tr><td><span class="k">Dorsiflexion / plantarflexion</span></td><td>Foot pulled up toward the shin / pointed down (from neutral)</td></tr>
<tr><td><span class="k">Supination / pronation</span></td><td>Forearm turns palm up (forward) / palm down (back)</td></tr></table>
`},
{t:"Surface landmarks: neck and thorax", lo:[3], y:"H", h:`
<p class="why">These are the landmarks you will put your hands on in every chest and neck exam.</p>
<p><b>Neck:</b></p>
<ul><li><span class="k">Sternocleidomastoid</span>: runs obliquely from behind the ear down to the sternum and clavicle.</li>
<li><span class="k">Thyroid cartilage</span> (Adam's apple), with the <span class="k">cricoid cartilage</span> just below it; the <b>thyroid gland</b> wraps the trachea below that.</li>
<li><span class="k">Jugular notch</span>: the V at the top of the sternum.</li>
<li><span class="k">C7 spinous process</span>: the prominent bump at the back of the base of the neck.</li></ul>
<p><b>Thorax:</b></p>
<ul><li><b>Jugular notch</b> at the top of the <b>sternum</b>; the <span class="k">sternal angle</span> a little below it.</li>
<li><span class="k">Anterior median line</span>: vertical line down the middle of the sternum. <span class="k">Midclavicular line</span>: vertical line through the middle of the clavicle.</li>
<li><span class="k">Costal margin</span>: the curved lower edge of the rib cage.</li>
<li><b>Axilla</b> (armpit), bounded by the <b>anterior and posterior axillary folds</b>; on the side of the chest the <b>anterior axillary, midaxillary and posterior axillary lines</b>.</li></ul>
`},
{t:"Surface landmarks: abdomen and limbs", lo:[3], y:"M", h:`
<p class="why">The abdominal landmarks set up the quadrants and regions in the next lecture; the limb names correct everyday words ("leg" means below the knee).</p>
<p><b>Abdomen:</b> diaphragm (dome), costal margin, <span class="k">umbilicus</span>, <span class="k">anterior superior iliac spine (ASIS)</span> at the front of the iliac crest, and the <span class="k">inguinal ligament</span> running from the ASIS toward the pubis.</p>
<table class="tbl"><tr><th>Region</th><th>Correct term</th></tr>
<tr><td>Hip to knee</td><td><span class="k">Thigh</span></td></tr>
<tr><td>Knee to ankle</td><td><span class="k">Leg</span></td></tr>
<tr><td>Hollow behind the knee</td><td><span class="k">Popliteal fossa</span></td></tr>
<tr><td>Buttock</td><td>Gluteal region</td></tr>
<tr><td>Shoulder to elbow</td><td><span class="k">Arm (brachium)</span></td></tr>
<tr><td>Elbow to wrist</td><td><span class="k">Forearm (antebrachium)</span></td></tr>
<tr><td>Hollow in front of the elbow</td><td><span class="k">Cubital fossa</span></td></tr>
<tr><td>Armpit</td><td>Axilla</td></tr></table>
`}
],

rr:["Anatomical position: upright, facing forward, arms at sides, palms forward, feet together.","Supine = face up; prone = face down.","Coronal = front/back; sagittal = right/left (median = midline); transverse (axial) = top/bottom.","Axial scans are viewed from the patient's feet: patient's right on the viewer's left.","Superior/inferior, anterior (ventral)/posterior (dorsal), medial/lateral, proximal/distal, superficial/deep.","Unilateral (spleen), bilateral (femurs), ipsilateral (liver + right kidney), contralateral (liver + spleen).","Abduction = away from midline; adduction = toward. Dorsiflexion = foot up; plantarflexion = down. Supination = palm up; pronation = palm down.","Neck: SCM, thyroid and cricoid cartilages, jugular notch, C7 spinous process.","Thorax: sternal angle, anterior median and midclavicular lines, costal margin, axillary folds and lines.","Arm = shoulder to elbow; forearm; thigh; leg = knee to ankle; cubital and popliteal fossae; ASIS and inguinal ligament."],
cards:[["Describe the anatomical position.","Upright, facing forward, arms at the sides with palms forward, feet together."],["Supine vs prone?","Supine = lying face up; prone = lying face down."],["Which plane separates front from back?","Coronal."],["Which plane separates right from left?","Sagittal (median sagittal through the midline)."],["Another name for the transverse plane?","Axial."],["How are axial CT/MRI images viewed?","As if standing at the foot of the bed looking toward the head: patient's right on the viewer's left."],["The thumb is ___ to the index finger.","Lateral (in anatomical position)."],["The shoulder is ___ to the elbow.","Proximal."],["The spinal cord is ___ to the umbilicus.","Posterior."],["Muscles are ___ to the skin.","Deep."],["Define ipsilateral.","On the same side of the body."],["Define contralateral.","On the opposite side of the body."],["The femurs are ___ structures.","Bilateral."],["The spleen is a ___ structure.","Unilateral."],["Abduction vs adduction?","Abduction moves away from the midline; adduction toward it."],["What is circumduction?","Moving the limb so its end traces a circle."],["Dorsiflexion vs plantarflexion?","Dorsiflexion pulls the foot up; plantarflexion points it down."],["Supination vs pronation?","Supination turns the palm up/forward; pronation turns it down/back."],["Protraction vs retraction?","Moving the shoulders forward vs back."],["Where is the jugular notch?","The V-shaped notch at the top of the sternum."],["Which cartilage lies just below the thyroid cartilage?","Cricoid cartilage."],["Which spinous process is the prominent one at the base of the neck?","C7."],["What is the costal margin?","The curved lower edge of the rib cage."],["Name the three lateral chest lines.","Anterior axillary, midaxillary and posterior axillary lines."],["Anatomical meaning of 'leg'?","Knee to ankle."],["Arm vs forearm?","Arm (brachium) = shoulder to elbow; forearm (antebrachium) = elbow to wrist."],["Hollow in front of the elbow? Behind the knee?","Cubital fossa; popliteal fossa."],["What does ASIS stand for?","Anterior superior iliac spine."]]}
,
{id:"w2-systems", title:"Introduction to the Body Systems", who:"Dr. Charys M. Martin", y:2, mins:12,
big:"The body can be mapped two ways, by region (head, thorax, abdomen, pelvis and perineum, limbs) and by system (nine systems, each with a job, major organs and associated structures); surface landmarks divide the abdomen into 4 quadrants or 9 regions so you can say where each organ lies.",
los:["Describe the overall regional and systemic organization and compartmentalization of the body","Using surface anatomical landmarks, locate the regions and quadrants used to compartmentalize the body","Outline which systems are found within each region and quadrant","Use proper anatomical terminology and surface landmarks to describe the location of each major organ and associated structures found within each region and quadrant","For each body system, describe the overall function of the system and list the organs and associated structures that function within the system"],
secs:[
{t:"Regional and systemic organization", lo:[1,3], y:"H", h:`
<p class="why">Clinicians think in regions when examining and in systems when reasoning; this map links the two.</p>
<table class="tbl"><tr><th>Region</th><th>Contents → system</th></tr>
<tr><td><b>Cranial</b></td><td>Viscerocranium → respiratory; neurocranium → special senses</td></tr>
<tr><td><b>Thoracic cavity</b></td><td>Lungs → respiratory; heart → cardiovascular</td></tr>
<tr><td><b>Abdominal cavity</b></td><td>Abdominal organs → digestive, urinary</td></tr>
<tr><td><b>Pelvis and perineum</b></td><td>Pelvic organs → reproductive, digestive, urinary; perineal structures → reproductive, urinary</td></tr>
<tr><td><b>Extremities</b></td><td>Upper and lower limbs → musculoskeletal</td></tr></table>
<p><b>Nine systems:</b> cardiovascular, respiratory, lymphatic, digestive, urinary, reproductive, endocrine, musculoskeletal, nervous.</p>
`},
{t:"Abdominal quadrants, regions and the peritoneum", lo:[2,3,4], y:"H", h:`
<p class="why">Abdominal pain is described by quadrant or region, so you need to know which organs sit under each.</p>
<p><span class="k">Four quadrants</span>: a vertical median line and a horizontal line through the <b>umbilicus</b> give RUQ, LUQ, RLQ, LLQ (named for the patient's side).</p>
<p><b>Slide drag-and-drop:</b> <span class="k">liver and gallbladder → RUQ</span>; <span class="k">stomach and spleen → LUQ</span>; <span class="k">appendix → RLQ</span>.</p>
<p><span class="k">Nine regions</span>: two vertical <b>midclavicular planes</b> and two horizontal planes, the <b>subcostal</b> (upper) and <b>transtubercular</b> (lower), give a 3 × 3 grid:</p>
<table class="tbl"><tr><td>Right hypochondriac</td><td><b>Epigastric</b></td><td>Left hypochondriac</td></tr>
<tr><td>Right lateral (lumbar)</td><td><b>Umbilical</b></td><td>Left lateral (lumbar)</td></tr>
<tr><td>Right inguinal</td><td><b>Pubic</b></td><td>Left inguinal</td></tr></table>
<p><b>Peritoneum</b> ("peri" = around, "ton" = stretched) lines the abdomen and wraps organs such as the liver, stomach and intestine; the space inside it is the <span class="k">peritoneal cavity</span>. <span class="k">Retroperitoneal</span> ("retro" = behind) structures lie behind it: <b>kidneys, aorta, IVC</b>.</p>
`},
{t:"Cardiovascular and respiratory systems", lo:[4,5], y:"H", h:`
<p class="why">Heart and lungs share the thorax and one job: getting O₂ in and CO₂ out of every cell.</p>
<div class="cmp"><div><h5>Cardiovascular</h5><ul><li><b>Function:</b> <span class="k">transport nutrients, O₂ and hormones to cells; remove wastes</span>.</li><li><b>Heart</b> = the pump, generating and conducting electrical impulses for contraction; pulmonary and systemic circulations.</li><li><b>Arteries</b> carry blood <span class="k">away from</span> the heart, <b>veins</b> toward it, <b>capillaries</b> connect them and are where O₂, nutrients and wastes exchange.</li><li><span class="k">Apex</span>: left side, between the 5th and 6th ribs (knowledge check answer c).</li></ul></div>
<div><h5>Respiratory</h5><ul><li><b>Function:</b> <span class="k">supply O₂ and dispose of CO₂</span>.</li><li><b>Major organ:</b> lungs.</li><li><b>Airway</b> (nasal cavity, paranasal sinuses, pharynx, larynx, trachea, bronchi): passageway that <b>moistens and warms</b> air.</li><li><span class="k">Alveoli</span> = main site of gas exchange.</li><li><b>Diaphragm and intercostal muscles</b> contract for inspiration.</li></ul></div></div>
<p><b>Major arteries</b> (slide labels, head to leg): common carotid, vertebral, subclavian → axillary, thoracic aorta → abdominal aorta → common iliac → internal and external iliac → femoral.</p>
`},
{t:"The lymphatic system", lo:[5], y:"H", h:`
<p class="why">Lymphatics return the fluid that leaks from capillaries and host immune cells; the primary vs secondary organ split is a knowledge-check favourite.</p>
<p><b>Function:</b> <span class="k">picks up fluid leaked from blood vessels and returns it to blood</span>, disposes of debris in the lymph, and houses lymphocytes for immunity.</p>
<div class="cmp"><div><h5>Primary lymphoid organs: produce lymphocytes</h5><p><span class="k">Thymus, red bone marrow</span></p></div>
<div><h5>Secondary lymphoid organs: store lymphocytes</h5><p>Tonsils, spleen, aggregated lymphoid nodules, appendix</p></div></div>
<p>Associated structures: <b>lymphocytes</b> (WBCs that fight infection), <b>lymph nodes</b> (cleanse lymph of pathogens), <b>lymphatic vessels</b> (transport).</p>
<p><b>Knowledge check:</b> lymph comes from <span class="k">excess interstitial fluid from capillaries</span>; lymphocytes are produced in <span class="k">red bone marrow</span>.</p>
`},
{t:"Digestive and urinary systems", lo:[4,5], y:"H", h:`
<p class="why">These two fill most of the abdomen and pelvis, so their organ lists anchor abdominal anatomy.</p>
<p><b>Digestive function:</b> <span class="k">break food into absorbable units</span> that enter the blood; indigestible food leaves as feces.</p>
<div class="cmp"><div><h5>GI tract (muscular tube, mouth to anus)</h5><p>Oral cavity → pharynx → esophagus → stomach → small intestine → large intestine → anus</p></div>
<div><h5>Accessory digestive organs</h5><p>Teeth, tongue, salivary glands, <span class="k">liver, gallbladder, pancreas</span></p></div></div>
<p><b>Urinary function:</b> <span class="k">eliminates waste, regulates blood volume and pressure, controls electrolytes and metabolites, regulates blood pH</span>.</p>
<table class="tbl"><tr><th>Organ</th><th>Job</th></tr>
<tr><td>Kidneys</td><td><span class="k">Filter blood</span> (retroperitoneal, under the lower ribs)</td></tr>
<tr><td>Ureters</td><td>Transport urine</td></tr>
<tr><td>Bladder</td><td>Stores and expels urine</td></tr>
<tr><td>Urethra</td><td>Drains urine from the bladder</td></tr></table>
`},
{t:"Reproductive and endocrine systems", lo:[5], y:"H", h:`
<p class="why">Know each organ's one-line job; the endocrine list splits into "pure" glands and organs that also belong to another system.</p>
<p><b>Reproductive function:</b> produce gametes; intercourse; in females, support the developing embryo/fetus.</p>
<div class="cmp"><div><h5>Female</h5><ul><li><b>Ovary</b>: gametes and hormones</li><li><b>Uterine tube</b>: receives and transports the egg/embryo</li><li><b>Uterus</b>: houses and nourishes embryo/fetus</li><li><b>Cervix</b>: opening to the uterus</li><li><b>Vagina</b>: receives the penis; passage for childbirth and menstrual flow</li></ul></div>
<div><h5>Male</h5><ul><li><b>Testis</b>: sperm and hormones</li><li><b>Epididymis</b>: sperm storage and maturation</li><li><b>Ductus deferens</b>: transports sperm</li><li><b>Seminal vesicles</b>: seminal fluid; <b>prostate</b>: prostatic fluid</li><li><b>Urethra</b>: urine and ejaculate out; <b>penis</b>: copulatory organ</li></ul></div></div>
<p><b>Endocrine function:</b> <span class="k">maintains homeostasis through circulating hormones</span>.</p>
<table class="tbl"><tr><th>Pure endocrine organ</th><th>Role</th></tr>
<tr><td>Pituitary</td><td>Acts on non-endocrine tissues; modulates other endocrine glands</td></tr>
<tr><td>Pineal</td><td>Circadian rhythms</td></tr>
<tr><td>Thyroid</td><td>Basal metabolic rate; blood Ca²⁺</td></tr>
<tr><td>Parathyroids</td><td>Blood Ca²⁺</td></tr>
<tr><td>Adrenals</td><td>Metabolism, immunity, blood pressure, stress response</td></tr></table>
<p><b>Other endocrine organs</b> (shared with another system): <span class="k">pancreas</span> (blood sugar; digestive), <span class="k">thymus</span> (immunity; lymphatic), <span class="k">gonads</span> (reproductive organs and secondary sex characteristics), <span class="k">hypothalamus</span> (controls the pituitary; nervous).</p>
`},
{t:"Musculoskeletal and nervous systems", lo:[5], y:"H", h:`
<p class="why">The nervous system's divisions (CNS/PNS, sensory/motor, somatic/autonomic) are the frame for every neuro exam and the slide's classification exercise.</p>
<p><b>Musculoskeletal function:</b> <span class="k">support the body, allow motion, protect vital organs</span> (the summary adds posture and heat production). Knowledge check: <b>cartilage</b> = smooth articulating surfaces; <b>ligaments</b> attach <span class="k">bone to bone</span>; <b>tendons</b> attach <span class="k">muscle to bone</span>; <b>bones</b> = structure and protection; <b>muscles</b> produce movement at joints; <b>joints</b> enable movement between bones.</p>
<p><b>Nervous function:</b> 1. <b>sensory input</b> (monitor stimuli through receptors), 2. <b>integration</b> (process and decide a response), 3. <b>motor output</b> (activate effectors).</p>
<ul class="tree"><li><b>CNS</b>: brain, spinal cord (integration and control)</li>
<li><b>PNS</b>: <span class="k">12 cranial and 31 spinal nerve pairs</span> (communication lines)<ul>
<li><b>Sensory (afferent)</b>: somatic and visceral sensory fibres, receptors → CNS</li>
<li><b>Motor (efferent)</b>: CNS → effectors<ul>
<li><b>Somatic</b> (voluntary) → skeletal muscle</li>
<li><b>Autonomic (ANS)</b> (involuntary) → cardiac muscle, smooth muscle, glands<ul>
<li><b>Sympathetic</b>: mobilizes during activity</li>
<li><b>Parasympathetic</b>: conserves energy, housekeeping at rest</li></ul></li></ul></li></ul></li></ul>
<p>A spinal nerve supplies a strip of skin (<span class="k">dermatome</span>) and a group of muscles (<span class="k">myotome</span>).</p>
<p><b>Classification exercise:</b> pain from skin = <span class="k">somatic sensory</span>; efferent to a gland = <span class="k">autonomic motor</span>; efferent to gluteus maximus = <span class="k">somatic motor</span>; stomachache = <span class="k">visceral sensory</span>.</p>
`}
],

rr:["Regions: cranial, thoracic cavity, abdominal cavity, pelvis and perineum, extremities.","Four quadrants via the umbilicus; liver/gallbladder RUQ, stomach/spleen LUQ, appendix RLQ.","Nine regions via midclavicular, subcostal and transtubercular planes: hypochondriac, epigastric, lumbar, umbilical, inguinal, pubic.","Retroperitoneal: kidneys, aorta, IVC.","CVS transports O₂, nutrients, hormones, removes wastes; arteries away, veins toward, capillaries exchange; apex left 5th–6th rib.","Respiratory: airway warms and moistens; alveoli exchange gas; diaphragm and intercostals for inspiration.","Lymphatic: returns leaked fluid; primary (thymus, red marrow) produce, secondary (tonsils, spleen, nodules, appendix) store lymphocytes.","Urinary: kidneys filter; ureters carry; bladder stores; urethra drains; also BP, electrolytes, pH.","Pure endocrine: pituitary, pineal, thyroid, parathyroids, adrenals. Others: pancreas, thymus, gonads, hypothalamus.","Ligament = bone to bone; tendon = muscle to bone. PNS = 12 cranial + 31 spinal pairs; somatic vs autonomic (sympathetic/parasympathetic) motor."],
cards:[["Five body regions?","Cranial, thoracic cavity, abdominal cavity, pelvis and perineum, extremities."],["Which systems live in the abdominal cavity?","Digestive and urinary."],["How are the four abdominal quadrants drawn?","A vertical median line and a horizontal line through the umbilicus."],["Quadrant of the liver and gallbladder?","Right upper quadrant."],["Quadrant of the stomach and spleen?","Left upper quadrant."],["Quadrant of the appendix?","Right lower quadrant."],["Which planes make the nine abdominal regions?","Two midclavicular (vertical); subcostal and transtubercular (horizontal)."],["Name the middle column of the nine regions, top to bottom.","Epigastric, umbilical, pubic."],["What does retroperitoneal mean? Examples?","Behind the peritoneum: kidneys, aorta, IVC."],["Function of the cardiovascular system?","Transport nutrients, O₂ and hormones to cells and remove wastes."],["Arteries vs veins?","Arteries carry blood away from the heart; veins toward it."],["Where does exchange happen in the circulation?","Capillaries."],["Where is the apex of the heart?","Left side, between the 5th and 6th ribs."],["Main site of gas exchange?","Alveoli."],["Muscles of inspiration on the slide?","Diaphragm and intercostal muscles."],["Where does lymph come from?","Excess interstitial fluid from capillaries."],["Primary lymphoid organs?","Thymus and red bone marrow (produce lymphocytes)."],["Secondary lymphoid organs?","Tonsils, spleen, aggregated lymphoid nodules, appendix (store lymphocytes)."],["Accessory digestive organs?","Teeth, tongue, salivary glands, liver, gallbladder, pancreas."],["Four functions of the urinary system?","Eliminate waste; regulate blood volume and pressure; control electrolytes and metabolites; regulate blood pH."],["Job of the epididymis?","Sperm storage and maturation."],["Job of the uterine tube?","Receive and transport the egg/developing embryo."],["Pure endocrine organs?","Pituitary, pineal, thyroid, parathyroids, adrenals."],["Which glands regulate blood calcium?","Thyroid and parathyroids."],["Which gland regulates circadian rhythm?","Pineal."],["What controls the pituitary?","The hypothalamus."],["Ligament vs tendon?","Ligament: bone to bone. Tendon: muscle to bone."],["Number of cranial and spinal nerve pairs?","12 cranial, 31 spinal."],["Somatic vs autonomic motor targets?","Somatic: skeletal muscle. Autonomic: cardiac muscle, smooth muscle, glands."],["Sympathetic vs parasympathetic?","Sympathetic mobilizes for activity; parasympathetic conserves energy and does housekeeping at rest."],["Classify a stomachache.","Visceral sensory."],["Classify efferent supply to a gland.","Autonomic motor."],["Dermatome vs myotome?","Dermatome: skin area supplied by one spinal nerve. Myotome: muscle group supplied by it."]]}
,
{id:"w2-imaging", title:"Introduction to Reading Radiologic Images and Ultrasound", who:"Leigh Gass (lesson notes)", y:3, mins:11,
big:"X-ray and CT show how much each tissue blocks ionizing X-rays (air black, bone and metal white), MRI shows radio signals from tissue in a magnet (T1, T2 or PD weighting decides what is bright), and ultrasound shows sound echoes (fluid black); each trades detail against cost, time and risk, and each has fixed reading conventions.",
los:["Demonstrate a basic awareness of conventional radiography (plain films), CT, MRI and ultrasound: their advantages, risks and the principles they are based on","Compare the general differences between plain film, CT, MRI and ultrasound","Recognize and distinguish bone, air, fluid and soft tissues as they appear on plain film, CT, MRI and ultrasound","Describe the conventions for reading conventional radiographs, ultrasound, and axial CT and MR images"],
secs:[
{t:"Conventional radiography: shadows of density", lo:[1,3], y:"H", h:`
<p class="why">Plain films are the first image ordered for most problems, and reading them means knowing why each tissue is a particular shade of grey.</p>
<p>The patient sits between an X-ray source and a detector. Tissue that blocks (absorbs) X-rays casts a "shadow"; the <span class="k">differential absorption</span> recorded on the detector is the image.</p>
<table class="tbl"><tr><th>Opacity</th><th>Appears</th></tr>
<tr><td><span class="k">Air</span> (least dense, absorbs least)</td><td><b>Black</b></td></tr>
<tr><td>Fat, soft tissue, liquid</td><td>Shades of grey (darker)</td></tr>
<tr><td><span class="k">Bone</span> (dense)</td><td>Light grey to white</td></tr>
<tr><td><span class="k">Metal</span> (absorbs all)</td><td><b>White</b></td></tr></table>
<p><span class="k">Thickness matters too</span>: a thicker piece of the same tissue looks whiter, because the beam passes through more of it.</p>
<ul><li><span class="k">Silhouetting</span>: a structure is seen only where it borders a different opacity (the heart's soft-tissue outline shows against the air-filled lungs). Neighbours of the same tissue blur together, so <b>muscles and tendons can't be told apart</b> and the <b>brain and internal joint structures aren't seen</b>.</li>
<li><span class="k">Summation (superimposition)</span>: 3-D anatomy is flattened to 2-D, so structures overlap and can mimic disease. Hence <span class="k">at least two views at right angles</span>.</li>
<li><b>Risk:</b> X-rays are <span class="k">ionizing</span> (they knock electrons off atoms), which can break DNA and cause cell death or mutation; dose-dependent, and low risk at diagnostic doses.</li></ul>
<p class="small">The notes' opacity chart draws soft tissue/liquid darker than fat. Fat is actually less dense than soft tissue and looks darker on a radiograph (the CT key in the same notes groups them together); the text simply says both are shades of grey.</p>
`},
{t:"Computed tomography", lo:[1,2,3], y:"H", h:`
<p class="why">CT is X-ray in slices: same physics, but no overlap and far better contrast, at the cost of a much bigger dose.</p>
<ul><li>The patient passes through a ring (<b>bore</b>) where an X-ray source and detector array <b>rotate continuously</b>, firing a fan-shaped beam. The data are thin, gap-free slices, usually <span class="k">axial</span>, that can be rebuilt in <b>any plane or in 3-D</b>.</li>
<li>Each slice is a matrix of <span class="k">voxels</span> (3-D pixels); the computer gives each voxel a grey value from its average X-ray attenuation, and can adjust contrast afterwards.</li>
<li>Appearance: <span class="k">bone white, soft tissues shades of grey, air black</span>. Different soft tissues attenuate similarly, so they can be hard to separate; bone is shown very well.</li>
<li>Advantages: <span class="k">no superimposition</span>, small lesions and fractures missed on plain film (e.g. vertebral) are seen, the brain is visible, and the heart can be captured in a single beat. Still <b>can't show internal joint structures</b>.</li>
<li>Costs and risks: more expensive than plain film; <span class="k">much larger dose of ionizing radiation</span>; not recommended in pregnancy.</li></ul>
`},
{t:"Magnetic resonance imaging", lo:[1,2,3], y:"H", h:`
<p class="why">MRI gives the most anatomical detail with no ionizing radiation; which tissue is bright depends on the weighting, a common exam question.</p>
<p>A powerful <b>magnet</b> plus pulses of <b>radio waves</b>; after each pulse the tissues give off signals that a receiver coil records. High signal = white ("bright"), intermediate = grey ("iso-intense"), low = black ("dark"). Slices are made of voxels and can be reformatted in any plane.</p>
<table class="tbl"><tr><th>Weighting</th><th>TE / TR</th><th>Shows best</th><th>Appearance</th></tr>
<tr><td><span class="k">T1</span></td><td>Short / short</td><td>Fat (often fat-suppressed to avoid artifact)</td><td>Fat-saturated T1: soft tissue grey; fluid, air and fat dark</td></tr>
<tr><td><span class="k">T2</span></td><td>Long / long</td><td><span class="k">Fluid</span>, so damaged or pathologic tissue</td><td>Fluid white; soft tissue grey; fat bright unless fat-saturated</td></tr>
<tr><td><span class="k">Proton density</span></td><td>Short TE / long TR</td><td>Dense tissue: <b>cartilage, tendon</b>, joint pain</td><td></td></tr></table>
<p><b>TE</b> (echo time) = when the signal is measured after the pulse; <b>TR</b> (repetition time) = interval between repeated pulses.</p>
<ul><li>Costs and risks: <span class="k">most expensive and slowest</span> (30–60 minutes lying still). The magnet can damage implanted electronics (<span class="k">pacemakers, cochlear implants</span>) and move <span class="k">ferromagnetic metal implants</span>, injuring surrounding tissue.</li></ul>
<p class="small">The notes' line "on a T1-weighted image ... fluid, air and fat appear as black" describes the fat-saturated T1 image shown; on a plain T1 image fat is bright, which is why it is suppressed.</p>
`},
{t:"Ultrasound", lo:[1,3,4], y:"H", h:`
<p class="why">Ultrasound is the cheapest and safest modality and the one you will hold yourself, so its greyscale and orientation rules matter early.</p>
<ul><li>A <b>transducer</b> with <span class="k">piezoelectric crystals</span> turns electricity into high-frequency sound pressure waves and, in reverse, turns returning echoes into electrical signals that a computer converts to points of light.</li>
<li>Uses: <b>anatomical</b> (structures) and <b>functional</b> (movement or speed of blood and tissue, softness or hardness of tissue); also therapy.</li>
<li>Appearance: <span class="k">high-density tissue reflects echoes = bright white</span>; <span class="k">fluid gives few or no echoes = black</span>; medium echoes = grey.</li>
<li>Costs and risks: <span class="k">no X-rays, very low risk, lowest cost</span>; risk rises with prolonged exposure or an untrained operator.</li></ul>
`},
{t:"Comparing the four modalities", lo:[2,3], y:"H", h:`
<p class="why">"Which test, and what will the tissue look like?" is the practical question; this table answers both at once.</p>
<table class="tbl"><tr><th></th><th>Plain film</th><th>CT</th><th>MRI</th><th>Ultrasound</th></tr>
<tr><td>Energy</td><td>X-rays</td><td>X-rays</td><td>Magnet + radio waves</td><td>Sound waves</td></tr>
<tr><td>Ionizing?</td><td>Yes (low)</td><td><span class="k">Yes (much higher)</span></td><td>No</td><td>No</td></tr>
<tr><td>Cost</td><td>Low</td><td>Higher</td><td><span class="k">Highest</span></td><td><span class="k">Lowest</span></td></tr>
<tr><td>Image</td><td>2-D projection (summation)</td><td>Axial slices, any plane</td><td>Slices, any plane</td><td>2-D plane under the probe</td></tr>
<tr><td>Air</td><td>Black</td><td>Black</td><td>Dark</td><td>Not described</td></tr>
<tr><td>Fluid</td><td>Grey</td><td>Grey</td><td>Dark on T1, <b>bright on T2</b></td><td><span class="k">Black</span></td></tr>
<tr><td>Bone</td><td>White</td><td><span class="k">White, best shown</span></td><td>Dark</td><td>Bright</td></tr>
<tr><td>Weak spot</td><td>Same-tissue neighbours, brain, joint interiors</td><td>Soft tissue vs soft tissue; joint interiors; dose</td><td>Time, cost, implants</td><td>Operator-dependent</td></tr></table>
<p class="small">The notes don't describe air or bone on MRI or air on ultrasound directly; the MRI keys show air dark, and bone (dense, little signal) dark is the standard appearance.</p>
`},
{t:"Reading conventions", lo:[4], y:"H", h:`
<p class="why">Left and right flip depending on the convention, and getting them wrong is how wrong-side errors start.</p>
<ul><li><b>Radiographs:</b> common views are <span class="k">AP, PA, lateral, oblique</span>. AP films are read <span class="k">as if facing the patient in anatomical position</span> (patient's right on your left). Views not in anatomical position are labelled by the <b>direction the beam passed</b> and the patient's position.</li>
<li><b>Axial CT and MRI:</b> read <span class="k">as if standing at the supine patient's feet looking toward the head</span>: anterior at the top, patient's right on the viewer's left. Slices can be shown in sagittal and coronal planes too.</li>
<li><b>Ultrasound</b> (a 2-D plane): 1) <span class="k">top of the screen = closest to the probe</span>, bottom = deeper; 2) <span class="k">left of the screen = the side of the probe with the indicator mark</span>.</li></ul>
<p>Across all of them: <b>you need anatomy</b> to recognise structures, and familiarity comes with practice.</p>
`}
],

rr:["Radiograph = differential absorption: air black, fat/soft tissue/fluid grey, bone light, metal white; thicker = whiter.","Silhouetting: an edge shows only against a different opacity. Summation: overlap in 2-D → need 2 views at right angles.","X-rays ionize: DNA damage, dose-dependent; low risk at diagnostic doses.","CT: rotating fan beam, voxels, axial slices reconstructable; bone white, air black; no superimposition; much higher dose, avoid in pregnancy.","MRI: magnet + radio waves, no ionizing radiation; most detail, most expensive, 30–60 min.","T1 (short TE/TR) shows fat; T2 (long TE/TR) shows fluid and pathology; PD (short TE, long TR) shows cartilage and tendon.","MRI contraindications: pacemakers, cochlear implants, ferromagnetic metal.","Ultrasound: piezoelectric transducer, echoes; dense = white, fluid = black; cheapest, safest.","AP films read as facing the patient; axial CT/MRI from the feet; US top = near probe, left = indicator side."],
cards:[["How is a radiograph formed?","X-rays pass through the patient; tissues absorb different amounts; the detector records what gets through (differential absorption)."],["Colour of air and metal on a radiograph?","Air black; metal white."],["Why does a thicker structure look whiter?","The beam passes through more tissue, so more radiation is absorbed."],["What is silhouetting?","A structure is visible only where it borders a different opacity (heart against lung air)."],["What can't plain films show?","Muscle vs tendon, the brain, internal joint structures."],["What is summation?","Overlap of structures in a 2-D projection that can mimic abnormality."],["Minimum number of radiographic views?","Two, at right angles."],["Why are X-rays a risk?","They are ionizing: they can break DNA, causing cell death or mutation (dose-dependent)."],["What is a voxel?","A small 3-D volume element; CT and MRI images are matrices of voxels."],["Main advantage of CT over plain film?","No superimposition, better contrast; detects small lesions and subtle fractures."],["CT appearance of bone, soft tissue, air?","Bone white, soft tissue grey, air black."],["Why avoid CT in pregnancy?","Much larger dose of ionizing radiation."],["Does MRI use ionizing radiation?","No: a magnet and radio waves."],["T1-weighted TE and TR?","Short TE, short TR; shows fat best."],["T2-weighted TE and TR?","Long TE, long TR; fluid bright, shows pathology."],["Proton density weighting?","Short TE, long TR; shows dense tissue (cartilage, tendon)."],["Why is T2 good for injury?","Fluid builds up around damaged tissue and is bright on T2."],["Three MRI safety concerns?","Pacemakers, cochlear implants, ferromagnetic metal implants."],["Most expensive and slowest modality?","MRI (30–60 minutes)."],["How does an ultrasound transducer work?","Piezoelectric crystals emit sound pressure waves and convert returning echoes to electrical signals."],["Fluid on ultrasound?","Black (few or no echoes)."],["Cheapest modality with no ionizing radiation?","Ultrasound."],["How are AP radiographs viewed?","As if facing the patient in anatomical position."],["How are axial CT/MRI images viewed?","From the supine patient's feet looking toward the head; patient's right on viewer's left."],["Ultrasound orientation rules?","Top of screen = nearest the probe; screen left = probe's indicator side."]]}
]},
{name:"5 · Evidence-based medicine", lectures:[
{id:"w2-ebm", title:"Introduction to Evidence-Based Medicine", who:"Katie Holmes, Maren Goodman (Western Libraries) and Ashley McKeown", y:2, mins:12,
big:"EBM integrates research evidence, clinical expertise and patient values through five steps (Ask, Acquire, Appraise, Apply, Assess); you ask with PICO, acquire with databases and Boolean search strings, and appraise for validity and bias, remembering that the evidence pyramid itself leaves out some people and some ways of knowing.",
los:["Define evidence-based medicine (EBM)","Identify the standard steps to develop a question and define evidence using an EBM model","Recognize levels of evidence and study designs within academic research","Recognize the biases and limitations in an evidence-based approach","Consider how epistemic injustice impacts medicine and the implications for your future professional practice","Identify relevant databases for medical research available through Western Libraries","Use and refine your search strategy using the PICO method, Boolean operators, inclusive keywords and terminology, and diverse forms of knowledge","Identify common sources of study bias in academic research","Explore traditional and anti-racist approaches to critical appraisal"],
secs:[
{t:"What EBM is: three circles and five A's", lo:[1,2], y:"H", h:`
<p class="why">The definition (three overlapping circles) and the five steps are the backbone of the module and of the in-class safe infant sleep case.</p>
<p><span class="k">Evidence-based medicine</span> is an approach to clinical decision-making that sits at the overlap of three circles:</p>
<ul><li><span class="k">Research evidence</span></li><li><span class="k">Clinical expertise</span></li><li><span class="k">Patient values and preferences</span></li></ul>
<p>It is tied to <b>empiricism</b> (understanding reality through direct observation, measurement or experience), which is <i>one</i> way of knowing. The term was first used in <span class="k">1991 by the Canadian physician Gordon Guyatt</span>; weighing evidence was not new, but EBM made it a formal, rigorous process.</p>
<table class="tbl"><tr><th>Step</th><th>What you do</th></tr>
<tr><td><span class="k">Ask</span></td><td>Turn the need for information into an answerable question</td></tr>
<tr><td><span class="k">Acquire</span></td><td>Find the evidence</td></tr>
<tr><td><span class="k">Appraise</span></td><td>Judge its validity, impact and applicability</td></tr>
<tr><td><span class="k">Apply</span></td><td>Integrate it with clinical expertise and the patient's values and preferences</td></tr>
<tr><td><span class="k">Assess</span></td><td>Evaluate how well you did the first four steps</td></tr></table>
<p>The online module covers Ask, Acquire and Appraise; Apply and Assess are done in class with the safe infant sleep resources (a scholarly article, Canadian public health guidelines and DynaMed recommendations).</p>
`},
{t:"Asking: question types and PICO", lo:[2,7], y:"H", h:`
<p class="why">A focused (foreground) question finds relevant evidence; PICO structures the question and then becomes your search terms.</p>
<table class="tbl"><tr><th>Question type</th><th>Asks about</th></tr>
<tr><td><b>Therapy</b> (most frequent)</td><td>Whether an intervention (drug, surgery, exercise, lifestyle counselling) improves outcomes in sick patients</td></tr>
<tr><td><b>Prevention</b></td><td>Whether an intervention or exposure prevents morbidity and mortality; weigh harms as well as benefits</td></tr>
<tr><td><b>Diagnosis</b></td><td>How well a test separates people with and without a condition</td></tr>
<tr><td><b>Prognosis</b></td><td>The likelihood that a patient will develop an illness (likely course)</td></tr>
<tr><td><b>Etiology</b> (causation)</td><td>Whether an intervention or exposure causes harm</td></tr></table>
<p><span class="k">PICO</span> = <b>P</b>opulation/patient/problem, <b>I</b>ntervention, <b>C</b>omparison/control, <b>O</b>utcome.</p>
<div class="case"><b>Worked example:</b> "Does exercise in comparison with diet reduce the incidence of people with heart disease from experiencing a heart attack?"<br>P = people with heart disease (had a cardiac event); I = moderate exercise; C = dietary changes/medications; O = fewer heart attacks and lower heart disease mortality. Type: <span class="k">prevention</span>.</div>
<p class="small">The module's definitions of prognosis ("the probable cause of a patient's disease or the likelihood that they will develop an illness") and etiology overlap; read prognosis as likely course or outcome and etiology as cause or harm.</p>
`},
{t:"The evidence pyramid and the best design per question", lo:[3], y:"H", h:`
<p class="why">Knowing where a study sits on the pyramid, and which design fits which question, is the "levels of evidence" objective.</p>
<p>Rigour rises toward the top; the <span class="k">quantity of evidence falls</span> toward the top.</p>
<table class="tbl"><tr><th>Level (top to bottom)</th><th>What it is</th></tr>
<tr><td><b>Clinical practice guidelines</b></td><td>Recommendations informed by a systematic review of evidence</td></tr>
<tr><td><b>Systematic review / meta-analysis</b> (secondary, pre-appraised, filtered)</td><td>Reviews all relevant studies on a question; a meta-analysis combines their data into one conclusion</td></tr>
<tr><td><b>Randomized controlled trial</b></td><td>Participants randomly put in experimental or control groups; prospective, tests treatment</td></tr>
<tr><td><b>Cohort study</b> (observational)</td><td>Follows an exposed group over time for the outcome (prospective)</td></tr>
<tr><td><b>Case-control study</b> (observational)</td><td>Compares people with the outcome (cases) and without (controls), looking back for risk factors; no intervention</td></tr>
<tr><td><b>Case report/series, narrative reviews, expert opinion, editorials</b></td><td>No design; single patients told as a story</td></tr>
<tr><td><b>Animal and laboratory studies</b></td><td>No humans involved</td></tr></table>
<p>If no systematic review exists, move down the pyramid to the next best form.</p>
<table class="tbl"><tr><th>Question</th><th>Optimal design (as taught)</th></tr>
<tr><td>Therapy</td><td><span class="k">RCT</span></td></tr>
<tr><td>Prevention</td><td>RCT optimal; cohort appropriate</td></tr>
<tr><td>Diagnosis</td><td>RCT</td></tr>
<tr><td>Prognosis</td><td><span class="k">Cohort study</span></td></tr>
<tr><td>Etiology</td><td>RCT, cohort or case-control</td></tr></table>
<p class="small">The module's table gives RCT as optimal for diagnosis; diagnostic accuracy questions are more usually answered by cross-sectional studies comparing a test against a reference standard. The pyramid image places guidelines above systematic reviews.</p>
`},
{t:"Bias in the evidence base: epistemic injustice", lo:[4,5], y:"H", h:`
<p class="why">The pyramid ranks methods, not whose questions get studied; this section is the module's argument for why "best evidence" can still underserve patients.</p>
<p><span class="k">Epistemic injustice</span> = injustice related to knowledge: when people "undermine, undercut, devalue, curtail, exclude, outright dismiss, or ... gaslight" someone in their capacity as a knower (Dunne 2020). Forms:</p>
<ul><li>Denying that someone's opinions are valid or reliable because of their social identity (who counts as a credible witness).</li>
<li>Erasing or destroying language, cultural practices and ways of knowing (cultural genocide of Indigenous peoples).</li>
<li>Keeping people isolated from others with similar experiences ("Me Too").</li>
<li>Not understanding needs because such people have been kept out of mainstream society (ableism).</li></ul>
<p><span class="k">Positionality</span> = the values, views and location in time and space that shape how one sees the world; tied to power and privilege. Researchers don't mirror the population: tenured faculty in Canada are <b>83% white</b> (population 67%) and <b>78% English first language</b> (58%).</p>
<p><b>Consequences:</b></p>
<ul><li><span class="k">Evidence gaps</span>: African Americans are underrepresented in family and twin studies of mood and anxiety disorders despite being 20% more likely to report serious psychological distress (Murphy 2016); women's health (e.g. endometriosis), especially racialized women's, is under-researched.</li>
<li><span class="k">Epistemicide</span>: theft or destruction of Indigenous knowledge (e.g. "Maslow's" hierarchy drawn from Blackfoot teaching); unethical research on Indigenous peoples, including <b>nutritional experiments on children in residential schools</b> in the 1940s–50s and genetic material used without consent.</li>
<li>Algorithms and search engines can suppress content from marginalized communities.</li></ul>
`},
{t:"Acquiring: databases and search strategy", lo:[6,7], y:"H", h:`
<p class="why">Knowing which tool answers which kind of question, and how to build a search string, is the practical skill you will use every week.</p>
<table class="tbl"><tr><th>Tool</th><th>Use</th></tr>
<tr><td><span class="k">DynaMed</span></td><td>Point-of-care clinical summaries by physicians; drug information, calculators; updated daily</td></tr>
<tr><td>AccessMedicine</td><td>60+ medical texts, images, self-assessment, case files</td></tr>
<tr><td><span class="k">Cochrane Library</span></td><td>Cochrane Reviews: systematic reviews and meta-analyses</td></tr>
<tr><td><span class="k">PubMed</span></td><td>National Library of Medicine; 4500+ biomedical journals</td></tr>
<tr><td>Scopus</td><td>Multidisciplinary: medicine, life, health and social sciences</td></tr></table>
<p><b>Building a search:</b> use PICO to brainstorm <b>keywords</b> and synonyms (heart attack, myocardial infarction), then combine with <span class="k">Boolean operators</span>: <b>OR</b> widens (synonyms), <b>AND</b> narrows (concepts), <b>NOT</b> excludes. Add <b>"quotation marks"</b> for phrases, <b>(brackets)</b> to group, and <b>truncation*</b> for word endings.</p>
<div class="case">("heart attack" OR "myocardial infarction") AND exercise AND diet*</div>
<p><b>Inclusive search:</b> ask what the community calls itself, what terms databases, your field and governments use, and which past terms are harmful or out of date ("red flags"). Look beyond academic literature: <b>practice guidelines, NGOs (Canadian Red Cross), IGOs (WHO, UN Refugee Agency), news and Indigenous news sources, government (Statistics Canada, PHAC, Rainbow Health Ontario), advocacy groups</b>, and people with lived experience.</p>
`},
{t:"Appraising: validity and study bias", lo:[8], y:"H", h:`
<p class="why">Before trusting a result, ask whether the study measured what it claimed (internal validity), whether it applies to your patient (external validity) and what bias could explain it.</p>
<p><span class="k">Critical appraisal</span> = "carefully and systematically examining research to judge its trustworthiness, and its value and relevance in a particular context" (Burls 2014).</p>
<div class="cmp"><div><h5>Internal validity</h5><p>Did the researchers study what they said they would, or can the result be explained by other factors?</p></div><div><h5>External validity</h5><p>= <span class="k">generalizability</span> to other situations, people, settings and measures.</p></div></div>
<table class="tbl"><tr><th>Bias</th><th>What goes wrong</th></tr>
<tr><td><span class="k">Selection</span></td><td>Participants differ systematically from the population of interest</td></tr>
<tr><td>Allocation</td><td>Systematic difference in how participants were put into intervention or control groups</td></tr>
<tr><td>Observation</td><td>Participants change behaviour because they know they are watched</td></tr>
<tr><td>Confirmation</td><td>Researchers favour information that supports their prior beliefs</td></tr>
<tr><td><span class="k">Confounding</span></td><td>Factors other than the intervention influence results</td></tr>
<tr><td><span class="k">Recall/reporting</span></td><td>Participants' recollections are inaccurate or incomplete</td></tr>
<tr><td><span class="k">Attrition</span></td><td>Participants are lost, leaving systematic differences between groups</td></tr></table>
`},
{t:"Critical appraisal tools, traditional and anti-racist", lo:[9], y:"M", h:`
<p class="why">Checklists make appraisal systematic, but the standard ones never ask who was left out; the module adds tools and approaches that do.</p>
<div class="cmp"><div><h5>Primary studies: key questions</h5><ul><li>Relevant? Adds anything new?</li><li>Clear question (population, type, outcomes)? Appropriate design?</li><li>Bias addressed? Followed the protocol?</li><li>Testable hypothesis? Correct statistics?</li><li>Do the data justify the conclusions (no firm claims from non-significant results, small samples, or association read as causation)?</li><li><span class="k">Conflicts of interest</span> and funding?</li></ul></div>
<div><h5>Reviews (CASP-style)</h5><ul><li>Focused question? Right study designs sought?</li><li>All important studies found (databases, reference lists)?</li><li>Quality of included studies assessed? Reasonable to combine?</li><li>Overall result and its <span class="k">precision (confidence intervals)</span>?</li><li>Applies to the local population? All important outcomes? Benefits worth harms and costs?</li></ul></div></div>
<p><b>Anti-racist appraisal:</b> representation is missing from standard checklists, yet underrepresentation skews results just as bad statistics do. <span class="k">Naicker's Critical Appraisal for Antiracism Tool</span> is used <b>alongside</b> standard tools to identify racial bias.</p>
<p>No appraisal tool yet covers the absence of Indigenous and other epistemologies. <span class="k">Etuaptmumk, "Two-Eyed Seeing"</span>, gifted by <b>Mi'kmaw Elder Albert Marshall</b>, means viewing the world through Indigenous ways of knowing and Western knowledge at the same time.</p>
`}
],

rr:["EBM = research evidence + clinical expertise + patient values and preferences; term coined 1991 by Gordon Guyatt (Canadian).","Five A's: Ask, Acquire, Appraise, Apply, Assess.","Question types: therapy (most common), prevention, diagnosis, prognosis, etiology.","PICO: population, intervention, comparison, outcome.","Pyramid (top down): guidelines, SR/meta-analysis, RCT, cohort, case-control, case reports/opinion, animal/lab. Rigour up, quantity down.","Best design: therapy RCT; prognosis cohort; etiology RCT, cohort or case-control.","Epistemic injustice = injustice related to knowledge; positionality shapes research; evidence gaps and epistemicide.","DynaMed (point of care), Cochrane (systematic reviews), PubMed (4500+ journals), Scopus, AccessMedicine.","Boolean: OR widens, AND narrows, NOT excludes; quotes, brackets, truncation*.","Internal vs external validity (generalizability); biases: selection, allocation, observation, confirmation, confounding, recall, attrition. Naicker's antiracism tool; Two-Eyed Seeing."],
cards:[["Three components of EBM?","Research evidence, clinical expertise, patient values and preferences."],["Who coined 'evidence-based medicine', and when?","Gordon Guyatt, a Canadian physician, in 1991."],["Philosophy EBM is tied to?","Empiricism: knowledge through observation, measurement, experience."],["The five A's of EBM?","Ask, Acquire, Appraise, Apply, Assess."],["What does the Apply step integrate?","The appraised evidence with clinical expertise and the patient's values and preferences."],["Most frequently asked question type?","Therapy (treatment)."],["What must prevention questions weigh?","Harms as well as benefits."],["What does PICO stand for?","Population/patient/problem, Intervention, Comparison/control, Outcome."],["Exercise vs diet to prevent heart attacks in heart disease: question type?","Prevention."],["Top of the evidence pyramid (as shown)?","Clinical practice guidelines, then systematic reviews/meta-analyses."],["What happens to quantity of evidence higher in the pyramid?","It decreases."],["Systematic review vs meta-analysis?","SR comprehensively reviews all relevant studies; a meta-analysis is a subset that combines their data into one conclusion."],["Cohort vs case-control?","Cohort follows an exposed group forward for the outcome; case-control compares those with and without the outcome, looking back for risk factors."],["Optimal design for a therapy question?","RCT."],["Optimal design for a prognosis question?","Cohort study."],["Define epistemic injustice.","Injustice related to knowledge: devaluing or dismissing people in their capacity as knowers."],["What is positionality?","The values, views and location in time and space that shape how one understands the world."],["Example of epistemicide by researchers on the module?","Nutritional experiments on residential school children; 'Maslow's' hierarchy taken from Blackfoot teaching."],["Database of Cochrane Reviews contains?","Systematic reviews and meta-analyses."],["Point-of-care clinical summary tool?","DynaMed."],["How many journals does PubMed index?","Over 4500 biomedical journals."],["Boolean OR vs AND?","OR widens (synonyms); AND narrows (combines concepts)."],["What does truncation (*) do?","Finds all word endings (diet* → diet, diets, dietary)."],["Define external validity.","Generalizability to other people, settings and measures."],["Define internal validity.","Whether the study measured what it set out to, without other explanations."],["Attrition bias?","Loss of participants leaving systematic differences between groups."],["Confounding bias?","Factors other than the intervention influence the results."],["Observation bias?","Participants change behaviour because they know they are observed."],["What does Naicker's tool add?","Questions to identify racial bias, used alongside standard appraisal tools."],["What is Two-Eyed Seeing (Etuaptmumk)?","Seeing with Indigenous and Western ways of knowing together; gifted by Mi'kmaw Elder Albert Marshall."]]}
]}
]});
