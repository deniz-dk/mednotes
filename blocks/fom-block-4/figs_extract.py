"""Extract lecture-slide figures into img/ and write src/figs.js.
Source PDFs live in ref/ (git-ignored); only the rendered images are committed.
Run: python3 figs_extract.py /path/to/uploads"""
import pymupdf as fitz, sys, json, pathlib
U=pathlib.Path(sys.argv[1]); here=pathlib.Path(__file__).parent; out=here/'img'; out.mkdir(exist_ok=True)
P={'rash':'15a47aca-Describing_the_Rash.pdf','fever':'2707302c-Approach_to_a_patient_with_Fever_-_Slides.pdf','peds':'9d40b566-Paediatric_Fever_2021.pdf',
 'sepsis':'75f2c6a4-LeeperChampion_BasicsSepsis_slidesStudents.pdf','acute':'f166933e-Pathology_of_Acute_Inflammation_Notes.pdf','chronic':'Pathology_of_chronic_inflammation_notes.pdf',
 'allergy':'682c36b4-Kuprowski_Allergy.pdf','testing':'71393a00-Understanding_Allergy_Testing_2021.pdf','interp':'72654f04-Al_Mutawa_Interpreting_Micro_Tests_Slides.pdf',
 'class':'cd1b189a-Al_MutawaTroyerDevlin_ClassificationMicrobes_Slides.pdf'}
WHO={'rash':'Describing the Rash','fever':'Fever & Hyperthermia','peds':'Paediatric Fever','sepsis':'Basics of Sepsis','acute':'Pathology of Acute Inflammation','chronic':'Pathology of Chronic Inflammation','allergy':'Approach to Allergy','testing':'Understanding Allergy Testing','interp':'Interpreting Micro Tests','class':'Classification of Microbes'}
# (lecture, section, pdf, page, crop fractions or None, caption)
F=[
('w14-rash','Primary lesions','rash',6,None,'Primary lesions you can see or feel: macule, patch, papule, plaque, nodule, tumour'),
('w14-rash','Primary lesions','rash',8,None,'Fluid-filled and special primary lesions: vesicle, bulla, pustule, wheal, cyst, comedo, burrow, telangiectasia'),
('w14-rash','Primary lesions','rash',9,None,'Fluid lesions in cross-section: where the fluid sits in the skin'),
('w14-rash','Secondary lesions','rash',11,None,'Secondary lesions: what the surface does next (scale, crust, erosion, ulcer, excoriation, lichenification…)'),
('w14-rash',"Arrangement & distribution",'rash',13,None,'Configuration: linear, annular, grouped, zosteriform, target, serpiginous, reticulated, nummular'),
('w14-rash','Provocation signs & traps','rash',16,None,'Provocation signs: Koebner, Nikolsky, Auspitz, Darier'),
('w14-rash','Practice cases','rash',18,None,'Worked example: plaque psoriasis on the arms'),
('w14-rash','Practice cases','rash',19,None,'Worked example: grouped vesicles on the lip = herpes simplex'),
('w14-rash','Practice cases','rash',25,None,'Case: unilateral dermatomal vesicles = herpes zoster'),
('w14-fever',"Why fever happens & how antipyretics work",'fever',4,None,'From infection to fever: cytokines → PGE₂ → raised set point'),
('w14-fever','Fever vs hyperthermia','fever',5,None,'Fever (set point raised) vs hyperthermia (heat gain beats heat loss)'),
('w14-fever',"Why fever happens & how antipyretics work",'fever',7,None,'Where antipyretics act: less PGE₂ → set point returns to normal'),
('w14-peds','Kawasaki disease & MIS-C','peds',25,None,'Kawasaki disease: fever ≥5 days + 4 of 5 features (conjunctivitis, rash, adenopathy, strawberry tongue, hand/foot changes)'),
('w14-sepsis',"Definition & septic shock",'sepsis',14,None,'What goes wrong in the microcirculation in sepsis'),
('w14-sepsis','The 4 links in the chain of survival','sepsis',26,None,'The chain of survival: recognition → treatment → source control → life support'),
('w14-sepsis','Recognising sepsis','sepsis',29,None,'Pillars of early detection: physiology, symptoms, high-risk populations'),
('w14-sepsis','The 4 links in the chain of survival','sepsis',31,None,'Every hour of antibiotic delay after hypotension raises mortality'),
('w14-sepsis','Archetypal cases','sepsis',36,None,'Case 1: a rapidly spreading rash after a trivial scratch = necrotising fasciitis until proven otherwise'),
('w14-acute','Cardinal signs & why they happen','acute',4,None,'The cardinal signs of inflammation'),
('w14-acute',"The 4 pathologic types",'acute',10,'img','Gross specimens: acutely inflamed appendix'),
('w14-acute',"Cardinal signs & why they happen",'acute',11,None,'Neutrophils: multilobed nuclei, the hallmark of acute inflammation'),
('w14-acute','The 4 pathologic types','acute',17,'img','Fibrinous pericarditis'),
('w14-acute','The 4 pathologic types','acute',18,'img','Serous inflammation: skin blister (histology)'),
('w14-acute','The 4 pathologic types','acute',20,'img','Ulcer: a breach through the mucosa (histology)'),
('w14-chronic','Granulomas','chronic',9,'img','Lung with a small nodule (arrow): neoplasm or inflammation?'),
('w14-chronic','Granulomas','chronic',10,'img','Cut nodule: chalky, cheese-like centre = caseating granuloma (classic for TB)'),
('w14-chronic','Granulomas','chronic',12,'img','Granuloma under the microscope'),
('w14-chronic','Case: nasal polyps (allergic chronic inflammation)','chronic',15,'img','Nasal polyps removed from a patient with long-standing allergic rhinitis'),
('w14-chronic','Chronic inflammatory cells','chronic',17,'img','Eosinophils: bright red granules, bilobed nuclei (allergic nasal polyp)'),
('w14-chronic','Chronic inflammatory cells','chronic',19,'img','Lymphocytes: small round cells that are mostly nucleus'),
('w14-chronic','Chronic inflammatory cells','chronic',20,'img','Plasma cells: off-centre "clock-face" nuclei'),
('w15-allergy','Gell & Coombs hypersensitivity','allergy',8,'img','Type I: IgE on mast cells'),
('w15-allergy','Gell & Coombs hypersensitivity','allergy',9,'img','Type II: antibodies against cells'),
('w15-allergy','Gell & Coombs hypersensitivity','allergy',10,'img','Type III: immune complexes'),
('w15-allergy','Gell & Coombs hypersensitivity','allergy',11,'img','Type IV: T-cell mediated'),
('w15-allergy','Anaphylaxis: recognise it','allergy',14,None,'Clinical criteria for anaphylaxis (WAO)'),
('w15-allergy','Anaphylaxis: treat it','allergy',54,None,'Using an EpiPen (1): fist grip, orange tip down, remove the cap'),
('w15-allergy','Anaphylaxis: treat it','allergy',55,None,'Using an EpiPen (2): outer thigh, push until it clicks, hold, then go to the ED'),
('w15-allergy','Allergic rhinitis','allergy',25,None,'Classifying allergic rhinitis: intermittent vs persistent, mild vs moderate–severe'),
('w15-allergy','Food reactions & food allergy pathogenesis','allergy',37,None,'Dual-antigen hypothesis: sensitised through the skin, tolerant through the gut'),
('w15-allergy','Immediate food allergy: diagnose & treat','allergy',45,'all','The top food allergens in North America'),
('w15-allergy',"Drug allergy & penicillin labels",'allergy',63,None,'Penicillin reactions by Gell & Coombs type'),
('w15-allergy','Venom (stinging insect) allergy','allergy',77,'img','Normal local reaction to a sting'),
('w15-allergy','Venom (stinging insect) allergy','allergy',87,'img','Yellow jacket: the insect most likely to have stung you'),
('w15-allergy','Venom (stinging insect) allergy','allergy',97,None,'Risk of a systemic reaction on the next sting, by original reaction'),
('w15-testing','Skin testing','testing',26,None,'Skin prick vs intradermal testing'),
('w15-testing','Skin testing','testing',27,None,'Skin prick test: a positive is a wheal ≥3 mm larger than the negative control'),
('w15-testing','Skin testing','testing',29,'img','Intradermal testing (used for drugs and venom)'),
('w15-testing','Likelihood ratios (concept, not calculation)','testing',19,None,'Same test, different pre-test probability → very different post-test probability'),
('w13-interp',"Gram stain: the extra clues",'interp',17,'img','Blood culture Gram stain: Gram-positive cocci in chains'),
('w13-interp',"Gram stain: the extra clues",'interp',18,'img','Blood culture Gram stain: Gram-negative bacilli'),
('w13-interp',"Gram stain: the extra clues",'interp',19,'img','Blood culture Gram stain: budding yeast'),
('w13-interp','CSF & meningitis','interp',27,(0,0.3,1,0.85),'CSF parameters by cause of meningitis'),
('w13-interp','CSF & meningitis','interp',32,'all','Cryptococcus in CSF: India ink and stained smear'),
('w13-class','Gram-positive vs Gram-negative','class',11,'img','Gram-positive vs Gram-negative cell walls'),
('w13-class','The lab calls with a Gram stain: what is it, and what do you do?','class',15,(0,0.22,1,1),'S. aureus: Gram-positive cocci in clusters, catalase positive, coagulase positive'),
('w13-class','The strep and enterococci you\'ll actually meet','class',16,(0,0.22,1,1),'Streptococci: hemolysis on blood agar; cocci in chains'),
('w13-class','Virus structure','class',34,None,'Enveloped viruses take their envelope from the host membrane as they bud'),
('w13-class','Viral replication cycle (7 steps)','class',47,None,'Influenza replication cycle'),
('w13-class','Fungi','class',56,None,'Yeasts (budding single cells) vs moulds (hyphae)'),
('w13-class','Fungi','class',58,'img','Mould under the microscope (lactophenol cotton blue)'),
('w13-class','Mycobacteria','class',60,'img','Mycobacteria: mycolic-acid wall; acid-fast bacilli on Ziehl-Neelsen stain'),
('w13-class','Parasites & prions','class',66,'img','Parasite diagnostics: smears, PCR, rapid malaria antigen test'),
]
figs={}
for i,(lid,sec,key,pg,crop,cap) in enumerate(F):
    d=fitz.open(U/P[key]); p=d[pg-1]; r=p.rect
    if crop in ('img','all'):
        rs=[fitz.Rect(x['bbox']) & r for x in p.get_image_info()]
        rs=[q for q in rs if q.width*q.height>0.02*r.width*r.height]
        rs.sort(key=lambda q:-q.width*q.height)
        clip=rs[0] if crop=='img' else fitz.Rect(min(q.x0 for q in rs),min(q.y0 for q in rs),max(q.x1 for q in rs),max(q.y1 for q in rs))
        clip=(clip+(-6,-6,6,6))&r
    elif crop: clip=fitz.Rect(r.x0+crop[0]*r.width,r.y0+crop[1]*r.height,r.x0+crop[2]*r.width,r.y0+crop[3]*r.height)
    else: clip=r
    z=min(1500/clip.width,1100/clip.height,4); pix=p.get_pixmap(matrix=fitz.Matrix(z,z),clip=clip)
    name=f'{lid}-{key}-{pg}.jpg'; pix.save(out/name,jpg_quality=74)
    figs.setdefault(lid,{}).setdefault(sec,[]).append({'f':'img/'+name,'c':cap,'s':f'{WHO[key]}, slide {pg}'})
(here/'src'/'figs.js').write_text('/* Lecture-slide figures (generated by figs_extract.py) */\nB4.figs='+json.dumps(figs,ensure_ascii=False,indent=0)+';\n')
print(len(F),'figures')
