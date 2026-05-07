// src/data/diseaseDatabase.js
// ─── Scalable Medical Library ───
// Core Layer: fully detailed, manually curated
// Extended Layer: structured imports (name, category, genes, desc)

// ── CORE LAYER — Full clinical detail ──
export const CORE_DISEASES = [
  {
    id: 'down-syndrome', tier: 'core',
    name: 'Down Syndrome', category: 'Genetic', gene: 'Trisomy 21',
    severity: 'Moderate', treatment: true, emoji: '🧬', color: '#1DBDA6',
    inheritance: 'Chromosomal (non-disjunction)', prevalence: '1 in 700 births',
    description: 'A chromosomal condition caused by the presence of all or part of a third copy of chromosome 21, associated with intellectual disability and characteristic physical features.',
    symptoms: ['Developmental delays', 'Low muscle tone (hypotonia)', 'Characteristic facial features', 'Congenital heart defects (40%)', 'Short stature', 'Hearing & vision issues'],
    diagnosis: ['Prenatal NIPT screening', 'Amniocentesis or CVS', 'Chromosomal karyotype', 'Nuchal translucency ultrasound'],
    treatments: ['Early intervention programs', 'Physical, occupational & speech therapy', 'Cardiac surgery if needed', 'Educational support programs'],
    prognosis: 'With appropriate support, many individuals lead fulfilling, semi-independent lives. Life expectancy has increased to 60+ years.',
    genes: ['Chromosome 21 (full trisomy)', 'DYRK1A', 'KCNJ6'], chromosome: 'Chromosome 21',
    resources: ['NDSS — National Down Syndrome Society', 'Global Down Syndrome Foundation'],
    tags: ['chromosomal', 'intellectual disability', 'heart defect', 'common'],
    relatedConditions: ['Alzheimer\'s (higher risk)', 'Leukemia (higher risk)', 'Thyroid disorders'],
    subtypes: ['Trisomy 21 (most common)', 'Mosaic Down Syndrome', 'Translocation Down Syndrome'],
  },
  {
    id: 'cystic-fibrosis', tier: 'core',
    name: 'Cystic Fibrosis', category: 'Genetic', gene: 'CFTR',
    severity: 'High', treatment: true, emoji: '🫁', color: '#A78BFA',
    inheritance: 'Autosomal Recessive', prevalence: '1 in 3,500 births',
    description: 'A hereditary disease affecting the lungs and digestive system. A defective CFTR gene causes thick mucus buildup, leading to severe respiratory and digestive complications.',
    symptoms: ['Persistent cough with thick mucus', 'Frequent lung infections', 'Wheezing or shortness of breath', 'Poor growth and weight gain', 'Salty-tasting skin', 'Digestive issues'],
    diagnosis: ['Newborn screening (IRT)', 'Sweat chloride test (gold standard)', 'CFTR genetic panel', 'Lung function (spirometry) tests'],
    treatments: ['CFTR modulator therapies (Trikafta — FDA approved)', 'Chest physiotherapy', 'Inhaled medications (bronchodilators)', 'Pancreatic enzyme replacement', 'Lung transplant (advanced cases)'],
    prognosis: 'Median survival has improved dramatically to 50+ years with modern CFTR modulators. Trikafta eligible from age 2.',
    genes: ['CFTR (7q31.2)', 'F508del (most common variant)', 'G551D', 'W1282X'], chromosome: '7q31.2',
    resources: ['Cystic Fibrosis Foundation', 'CF Trust UK', 'ECFS — European CF Society'],
    tags: ['lung', 'digestive', 'recessive', 'CFTR', 'mucus'],
    relatedConditions: ['Bronchiectasis', 'Pancreatic insufficiency', 'CF-related diabetes'],
    subtypes: ['Classic CF (pancreatic insufficient)', 'Atypical/Mild CF', 'CFTR-related disorder'],
  },
  {
    id: 'marfan-syndrome', tier: 'core',
    name: 'Marfan Syndrome', category: 'Genetic', gene: 'FBN1',
    severity: 'Moderate', treatment: false, emoji: '🦴', color: '#E8C97A',
    inheritance: 'Autosomal Dominant', prevalence: '1 in 5,000',
    description: 'A connective tissue disorder caused by FBN1 mutations affecting the skeletal system, cardiovascular system, and eyes. Connective tissue throughout the body is weakened.',
    symptoms: ['Tall slender build', 'Long arms, legs, fingers', 'Aortic aneurysm (dangerous)', 'Lens dislocation', 'Scoliosis', 'Flat feet', 'Stretch marks'],
    diagnosis: ['Ghent clinical criteria assessment', 'Echocardiogram (aorta check)', 'FBN1 genetic testing', 'Eye slit-lamp examination', 'Spine X-ray for scoliosis'],
    treatments: ['Beta-blockers (atenolol/propranolol) to reduce aortic strain', 'Losartan (ARB) therapy', 'Aortic root surgery when indicated', 'Orthopedic interventions', 'Annual cardiac imaging'],
    prognosis: 'With proactive monitoring and management, normal or near-normal life expectancy is achievable. Avoid contact sports.',
    genes: ['FBN1 (15q21.1)', 'TGFBR1', 'TGFBR2', 'SMAD3'], chromosome: '15q21.1',
    resources: ['The Marfan Foundation', 'Marfan Trust UK'],
    tags: ['connective tissue', 'heart', 'aorta', 'dominant', 'tall'],
    relatedConditions: ['Loeys-Dietz syndrome', 'Ehlers-Danlos syndrome', 'Bicuspid aortic valve'],
    subtypes: ['Classic Marfan', 'Marfan-related disorders (MASS phenotype)'],
  },
  {
    id: 'scid', tier: 'core',
    name: 'Severe Combined Immunodeficiency (SCID)', category: 'Immune', gene: 'ADA, IL2RG',
    severity: 'High', treatment: true, emoji: '🛡️', color: '#F4A8C0',
    inheritance: 'X-linked or Autosomal Recessive', prevalence: '1 in 50,000–100,000',
    description: 'A group of rare, life-threatening immune disorders caused by mutations affecting T and B lymphocyte development, leaving the patient severely vulnerable to infections.',
    symptoms: ['Recurrent severe infections from birth', 'Failure to thrive', 'Persistent diarrhea', 'Opportunistic infections (PCP, CMV)', 'Absent or tiny lymph nodes', 'Family history of infant deaths'],
    diagnosis: ['Newborn screening (TREC assay — measures T cells)', 'Flow cytometry (lymphocyte counts)', 'Genetic panel for SCID genes', 'Immune function tests (immunoglobulins, lymphocyte proliferation)'],
    treatments: ['Hematopoietic stem cell transplant (HSCT) — potentially curative', 'Gene therapy (ADA-SCID — approved in EU)', 'PEG-ADA enzyme replacement (ADA-SCID)', 'Protective isolation until treatment', 'IVIG infusions'],
    prognosis: 'Excellent with early treatment. >90% long-term survival with matched sibling donor HSCT. Gene therapy showing >80% efficacy.',
    genes: ['IL2RG (Xq13.1) — X-linked', 'ADA (20q13.1)', 'RAG1 (11p13)', 'RAG2 (11p13)', 'JAK3'], chromosome: 'Xq13.1 (X-linked form)',
    resources: ['Immune Deficiency Foundation', 'Jeffrey Modell Foundation', 'ESID — European Society for Immunodeficiencies'],
    tags: ['immune', 'T cell', 'B cell', 'infections', 'transplant', 'gene therapy'],
    relatedConditions: ['Omenn syndrome', 'Leaky SCID', 'Combined immunodeficiency'],
    subtypes: ['X-linked SCID (most common in boys)', 'ADA-SCID', 'RAG1/RAG2 SCID', 'Jak3-SCID'],
  },
  {
    id: 'cleft-palate', tier: 'core',
    name: 'Cleft Palate & Lip', category: 'Congenital', gene: 'IRF6, GRHL3',
    severity: 'Low', treatment: true, emoji: '👶', color: '#1DBDA6',
    inheritance: 'Multifactorial', prevalence: '1 in 700 births',
    description: 'Incomplete closure of the roof of the mouth (palate) or lip during fetal development, occurring alone or together, caused by genetic and environmental factors.',
    symptoms: ['Opening in the palate (visible at birth)', 'Cleft lip with or without palate involvement', 'Feeding difficulties in newborns', 'Nasal voice quality', 'Recurrent ear infections', 'Dental/orthodontic problems', 'Speech difficulties'],
    diagnosis: ['Prenatal ultrasound (visible ~20 weeks for cleft lip)', 'Physical examination at birth', 'Genetic evaluation for associated syndromes (Van der Woude, 22q11)'],
    treatments: ['Palate repair surgery (typically 10–12 months)', 'Lip repair surgery (3–6 months)', 'Specialized feeding bottles/nipples', 'Speech-language therapy', 'Ear tube placement (grommets)', 'Orthodontic treatment'],
    prognosis: 'Excellent with surgical correction. Most children achieve normal function, speech, and appearance with comprehensive team care.',
    genes: ['IRF6 (1q32.3)', 'GRHL3', 'FGFR1', 'MSX1', 'TBX22'], chromosome: '1q32.3',
    resources: ['Smile Train', 'Cleft Palate Foundation', 'ACPA — American Cleft Palate-Craniofacial Association'],
    tags: ['facial', 'surgery', 'speech', 'feeding', 'congenital', 'common'],
    relatedConditions: ['Van der Woude syndrome', 'Pierre Robin sequence', '22q11 deletion'],
    subtypes: ['Cleft lip only', 'Cleft palate only', 'Cleft lip and palate', 'Submucous cleft'],
  },
  {
    id: 'pku', tier: 'core',
    name: 'Phenylketonuria (PKU)', category: 'Genetic', gene: 'PAH',
    severity: 'Moderate', treatment: true, emoji: '⚗️', color: '#A78BFA',
    inheritance: 'Autosomal Recessive', prevalence: '1 in 10,000–15,000',
    description: 'A metabolic disorder caused by a deficiency of the enzyme phenylalanine hydroxylase (PAH), leading to toxic accumulation of phenylalanine in the blood and brain.',
    symptoms: ['Intellectual disability (if untreated)', 'Behavioral and psychiatric problems', 'Seizures', 'Fair skin, hair, and blue eyes', 'Musty body odor', 'Eczema', 'Motor difficulties'],
    diagnosis: ['Newborn blood spot screening (Guthrie test)', 'Plasma amino acid analysis (elevated Phe)', 'PAH genetic mutation panel', 'Regular blood phenylalanine level monitoring'],
    treatments: ['Low-phenylalanine diet (lifelong)', 'Phenylalanine-free medical formula', 'Sapropterin dihydrochloride (Kuvan — BH4 therapy)', 'Pegvaliase (PEGylated phenylalanine ammonia lyase)', 'Large neutral amino acid supplementation'],
    prognosis: 'With early dietary treatment, individuals develop normally with near-normal cognitive function and near-normal life expectancy.',
    genes: ['PAH (12q23.2)', 'GCH1', 'PCBD1', 'QDPR'], chromosome: '12q23.2',
    resources: ['National PKU Alliance', 'European PKU Association', 'NSPKU (UK)'],
    tags: ['metabolic', 'diet', 'phenylalanine', 'newborn screening', 'brain'],
    relatedConditions: ['Hyperphenylalaninemia', 'Maternal PKU syndrome', 'BH4-deficient hyperphenylalaninemia'],
    subtypes: ['Classic PKU', 'Mild PKU', 'Mild hyperphenylalaninemia', 'BH4-responsive PKU'],
  },
  {
    id: 'achondroplasia', tier: 'core',
    name: 'Achondroplasia', category: 'Genetic', gene: 'FGFR3',
    severity: 'Low', treatment: false, emoji: '🧩', color: '#1DBDA6',
    inheritance: 'Autosomal Dominant (80% de novo mutation)', prevalence: '1 in 15,000–40,000',
    description: 'The most common form of dwarfism, caused by a specific gain-of-function mutation in the FGFR3 gene that inhibits bone growth, resulting in disproportionate short stature.',
    symptoms: ['Short stature (average adult height ~130 cm)', 'Short arms and legs with normal torso', 'Large head with prominent forehead', 'Midface hypoplasia (sleep apnea risk)', 'Spinal stenosis', 'Bowed legs', 'Trident hand appearance'],
    diagnosis: ['Prenatal ultrasound (shortened limb bones from ~24 weeks)', 'FGFR3 p.Gly380Arg molecular testing', 'X-ray skeletal survey', 'MRI of spine (stenosis assessment)'],
    treatments: ['Vosoritide (Voxzogo — FDA & EMA approved 2021, ages 5+)', 'Orthopedic interventions for spine/limb issues', 'Spinal decompression surgery for stenosis', 'ENT management for ear infections/hearing', 'Regular neurology follow-up'],
    prognosis: 'Normal intelligence and life expectancy. Management focuses on monitoring and treating complications. Vosoritide increases growth velocity significantly.',
    genes: ['FGFR3 (4p16.3)', 'p.Gly380Arg most common pathogenic variant (97% of cases)'], chromosome: '4p16.3',
    resources: ['Little People of America (LPA)', 'POSNA — Pediatric Orthopaedic Society'],
    tags: ['dwarfism', 'FGFR3', 'dominant', 'skeletal', 'growth'],
    relatedConditions: ['Hypochondroplasia', 'SADDAN syndrome', 'Thanatophoric dysplasia'],
    subtypes: ['Classic achondroplasia', 'Hypochondroplasia (milder allelic variant)'],
  },
  {
    id: 'fragile-x', tier: 'core',
    name: 'Fragile X Syndrome', category: 'Genetic', gene: 'FMR1',
    severity: 'High', treatment: false, emoji: '🧠', color: '#A78BFA',
    inheritance: 'X-linked dominant (repeat expansion)', prevalence: '1 in 4,000 males; 1 in 8,000 females',
    description: 'The most common inherited cause of intellectual disability and autism, caused by expansion of a CGG repeat in the FMR1 gene on the X chromosome, silencing the gene.',
    symptoms: ['Intellectual disability (mild to severe)', 'Autism spectrum features', 'Attention difficulties (ADHD)', 'Anxiety', 'Characteristic facial features (large ears, long face)', 'Large testes after puberty', 'Joint hypermobility', 'Sensory sensitivities'],
    diagnosis: ['FMR1 CGG repeat expansion testing (molecular PCR + Southern blot)', 'Chromosomal microarray', 'Clinical genetic assessment'],
    treatments: ['Special education and behavioral therapy', 'Speech-language therapy', 'Occupational therapy', 'Medications for anxiety, ADHD, seizures', 'Gene therapy research ongoing'],
    prognosis: 'Lifelong condition. Many individuals achieve significant independence with appropriate support. Females often less severely affected.',
    genes: ['FMR1 (Xq27.3) — CGG repeat expansion (>200 repeats = full mutation)'], chromosome: 'Xq27.3',
    resources: ['FRAXA Research Foundation', 'National Fragile X Foundation'],
    tags: ['X-linked', 'intellectual disability', 'autism', 'repeat expansion', 'FMR1'],
    relatedConditions: ['Fragile X-associated tremor/ataxia syndrome (FXTAS)', 'Fragile X-associated premature ovarian insufficiency (FXPOI)', 'Autism spectrum disorder'],
    subtypes: ['Full mutation (>200 repeats)', 'Premutation (55–200 repeats)', 'Mosaic'],
  },
  {
    id: 'turner-syndrome', tier: 'core',
    name: 'Turner Syndrome', category: 'Genetic', gene: 'Monosomy X (45,X)',
    severity: 'Moderate', treatment: true, emoji: '♀️', color: '#F4A8C0',
    inheritance: 'Chromosomal (sporadic)', prevalence: '1 in 2,500 female births',
    description: 'A chromosomal condition in females caused by complete or partial absence of one X chromosome, affecting physical development, fertility, and sometimes heart structure.',
    symptoms: ['Short stature', 'Ovarian failure (infertility in most)', 'Webbed neck', 'Broad chest with widely spaced nipples', 'Low-set ears', 'Heart defects (coarctation of aorta — 10%)', 'Lymphedema of hands/feet at birth', 'Learning difficulties (spatial skills)'],
    diagnosis: ['Prenatal ultrasound + NIPT', 'Chromosomal karyotype (gold standard)', 'Echocardiogram for cardiac defects', 'Hormone levels (elevated FSH/LH)'],
    treatments: ['Growth hormone therapy (FDA approved, improves adult height)', 'Estrogen replacement therapy (puberty induction and maintenance)', 'Cardiac surgery if needed', 'Fertility options (egg donation)', 'Regular cardiac and renal monitoring'],
    prognosis: 'Near-normal life expectancy with appropriate medical care. Most require lifelong hormone therapy. Intelligence usually normal.',
    genes: ['Monosomy X (45,X)', 'SHOX haploinsufficiency (short stature)', 'DIAPH2'], chromosome: 'X chromosome',
    resources: ['Turner Syndrome Society of the US', 'Turner Syndrome Support Society (UK)'],
    tags: ['X chromosome', 'female', 'short stature', 'infertility', 'heart'],
    relatedConditions: ['Noonan syndrome', 'Mosaic Turner syndrome'],
    subtypes: ['45,X (classic)', '45,X/46,XX mosaicism', 'Isochromosome Xq', 'Partial deletion of X'],
  },
  {
    id: 'craniofacial-anomaly', tier: 'core',
    name: 'Craniofacial Anomalies', category: 'Congenital', gene: 'FGFR2',
    severity: 'High', treatment: true, emoji: '💠', color: '#F4A8C0',
    inheritance: 'Autosomal Dominant (syndromic forms)', prevalence: '~1 in 2,500 (craniosynostosis)',
    description: 'A broad group of conditions affecting the development of the skull and face, including Apert syndrome, Crouzon syndrome, and isolated craniosynostosis.',
    symptoms: ['Premature fusion of skull bones (craniosynostosis)', 'Bulging or wide-set eyes (proptosis)', 'Midface underdevelopment', 'Airway obstruction / obstructive sleep apnea', 'Raised intracranial pressure', 'Hearing loss', 'Fused fingers or toes (Apert)'],
    diagnosis: ['Prenatal ultrasound (can detect skull shape)', '3D CT scan of skull', 'FGFR1-3 / TWIST1 genetic panel', 'Ophthalmologic & airway evaluation', 'Developmental assessment'],
    treatments: ['Cranial vault remodeling surgery (within first year)', 'Midface advancement (Le Fort III osteotomy)', 'Tracheostomy if airway compromised', 'Multidisciplinary craniofacial team (plastic surgery, neurosurgery, ENT, ophthalmology)'],
    prognosis: 'Excellent surgical outcomes with experienced craniofacial teams. Intelligence usually unaffected without prolonged brain compression.',
    genes: ['FGFR2 (10q26)', 'FGFR1', 'FGFR3', 'TWIST1 (Saethre-Chotzen)'], chromosome: '10q26',
    resources: ["Children's Craniofacial Association", 'ACPA — Craniofacial Team'],
    tags: ['skull', 'facial', 'surgery', 'FGFR2', 'craniosynostosis'],
    relatedConditions: ['Apert syndrome', 'Crouzon syndrome', 'Pfeiffer syndrome', 'Saethre-Chotzen syndrome'],
    subtypes: ['Apert syndrome (severe, syndactyly)', 'Crouzon syndrome', 'Pfeiffer syndrome', 'Isolated craniosynostosis'],
  },
]

// ── EXTENDED LAYER — Structured, importable dataset ──
export const EXTENDED_DISEASES = [
  { id:'williams', tier:'extended', name:'Williams Syndrome',         category:'Genetic',    gene:'ELN (7q11.23)',    severity:'Moderate', emoji:'🎵', color:'#1DBDA6', description:'Caused by microdeletion of chromosome 7q11.23, causing distinctive facial features, cardiovascular disease, and a friendly personality.' },
  { id:'prader-willi', tier:'extended', name:'Prader-Willi Syndrome', category:'Genetic',    gene:'SNRPN (15q11-q13)',severity:'Moderate', emoji:'🧬', color:'#A78BFA', description:'Caused by loss of function of genes on chromosome 15. Characterized by hypotonia, obesity, intellectual disability, and insatiable hunger.' },
  { id:'angelman',  tier:'extended', name:'Angelman Syndrome',        category:'Genetic',    gene:'UBE3A (15q11-q13)',severity:'High',     emoji:'🧠', color:'#E8C97A', description:'Caused by loss of UBE3A function on maternal chromosome 15. Features include severe intellectual disability, seizures, and a happy demeanor.' },
  { id:'beckwith',  tier:'extended', name:'Beckwith-Wiedemann Syndrome', category:'Genetic', gene:'IGF2 (11p15.5)',   severity:'Moderate', emoji:'👶', color:'#F4A8C0', description:'An overgrowth disorder caused by imprinting defects on chromosome 11p15, with features including macroglossia, omphalocele, and hypoglycemia.' },
  { id:'kabuki',    tier:'extended', name:'Kabuki Syndrome',           category:'Genetic',    gene:'KMT2D, KDM6A',    severity:'Moderate', emoji:'🎭', color:'#1DBDA6', description:'Caused by mutations in KMT2D or KDM6A, characterized by distinctive facial features, skeletal anomalies, and intellectual disability.' },
  { id:'noonan',    tier:'extended', name:'Noonan Syndrome',           category:'Genetic',    gene:'PTPN11, RAF1',    severity:'Moderate', emoji:'💛', color:'#A78BFA', description:'A genetic disorder caused by mutations in RAS/MAPK pathway genes, with features including short stature, heart defects, and characteristic facies.' },
  { id:'digeorge',  tier:'extended', name:'DiGeorge Syndrome (22q11)', category:'Immune',     gene:'TBX1 (22q11)',    severity:'High',     emoji:'🫀', color:'#E8C97A', description:'Caused by microdeletion of chromosome 22q11.2, resulting in heart defects, immune deficiency (T cell), and palatal abnormalities.' },
  { id:'wiskott',   tier:'extended', name:'Wiskott-Aldrich Syndrome',  category:'Immune',     gene:'WAS (Xp11.23)',   severity:'High',     emoji:'🛡️', color:'#F4A8C0', description:'X-linked immune disorder caused by WAS mutations. Features include eczema, thrombocytopenia, and recurrent infections.' },
  { id:'chediak',   tier:'extended', name:'Chédiak-Higashi Syndrome',  category:'Immune',     gene:'LYST (1q42)',     severity:'High',     emoji:'🔬', color:'#1DBDA6', description:'Rare autosomal recessive immune disorder caused by LYST mutations, with partial albinism, recurrent infections, and bleeding tendency.' },
  { id:'chronic-gran', tier:'extended', name:'Chronic Granulomatous Disease', category:'Immune', gene:'CYBB (Xp21)',  severity:'High',     emoji:'⚡', color:'#A78BFA', description:'An inherited immune disorder where phagocytes fail to kill certain bacteria and fungi, causing recurrent life-threatening infections.' },
  { id:'spina-bifida', tier:'extended', name:'Spina Bifida',           category:'Congenital', gene:'MTHFR (folate)', severity:'Moderate', emoji:'🦴', color:'#E8C97A', description:'A neural tube defect where the spinal column does not fully close during development, ranging from mild to severe with varying neurological impact.' },
  { id:'hydrocephalus', tier:'extended', name:'Congenital Hydrocephalus', category:'Congenital', gene:'L1CAM, CCDC88C', severity:'High',  emoji:'🧠', color:'#F4A8C0', description:'Abnormal accumulation of cerebrospinal fluid in the brain ventricles, causing increased intracranial pressure.' },
  { id:'pierre-robin', tier:'extended', name:'Pierre Robin Sequence', category:'Congenital',  gene:'SOX9, KCNJ2',    severity:'Moderate', emoji:'👶', color:'#1DBDA6', description:'A cluster of birth defects including micrognathia (small jaw), glossoptosis (tongue falling back), and often cleft palate.' },
  { id:'charge',    tier:'extended', name:'CHARGE Syndrome',           category:'Congenital', gene:'CHD7 (8q12)',     severity:'High',     emoji:'💙', color:'#A78BFA', description:'A syndrome caused by CHD7 mutations, characterized by Coloboma, Heart defects, Atresia choanae, growth Retardation, Genital abnormalities, Ear abnormalities.' },
  { id:'goldenhar', tier:'extended', name:'Goldenhar Syndrome',        category:'Congenital', gene:'FOXI3 (sporadic)',severity:'Moderate', emoji:'👁️', color:'#E8C97A', description:'A congenital defect affecting the first and second branchial arches, causing hemifacial microsomia, ear malformations, and eye abnormalities.' },
  { id:'hyper-ige', tier:'extended', name:'Hyper-IgE Syndrome',        category:'Immune',     gene:'STAT3, DOCK8',    severity:'Moderate', emoji:'🛡️', color:'#F4A8C0', description:'A rare immune disorder marked by extremely high IgE levels, eczema, recurrent skin and lung infections, and skeletal abnormalities.' },
  { id:'xla',       tier:'extended', name:'X-linked Agammaglobulinemia', category:'Immune',   gene:'BTK (Xq22)',      severity:'High',     emoji:'⚡', color:'#1DBDA6', description:'An X-linked primary immune deficiency caused by BTK mutations, with near-absent B cells and antibodies, causing recurrent bacterial infections.' },
  { id:'mps-i',     tier:'extended', name:'Mucopolysaccharidosis Type I (Hurler)', category:'Genetic', gene:'IDUA (4p16)', severity:'High', emoji:'🧬', color:'#A78BFA', description:'A lysosomal storage disorder caused by deficiency of alpha-L-iduronidase, causing progressive multi-organ damage.' },
  { id:'gaucher',   tier:'extended', name:'Gaucher Disease',           category:'Genetic',    gene:'GBA (1q22)',      severity:'Moderate', emoji:'⚗️', color:'#E8C97A', description:'The most common lysosomal storage disorder, caused by GBA mutations, resulting in glucocerebroside accumulation in organs.' },
  { id:'fabry',     tier:'extended', name:'Fabry Disease',             category:'Genetic',    gene:'GLA (Xq22)',      severity:'Moderate', emoji:'🫀', color:'#F4A8C0', description:'An X-linked lysosomal storage disorder caused by alpha-galactosidase A deficiency, affecting the kidneys, heart, and nervous system.' },
  { id:'rett',      tier:'extended', name:'Rett Syndrome',             category:'Genetic',    gene:'MECP2 (Xq28)',    severity:'High',     emoji:'🧠', color:'#1DBDA6', description:'An X-linked neurodevelopmental disorder almost exclusively affecting females, caused by MECP2 mutations, with regression of skills and hand stereotypies.' },
  { id:'rubinstein', tier:'extended', name:'Rubinstein-Taybi Syndrome', category:'Genetic',  gene:'CREBBP, EP300',   severity:'Moderate', emoji:'👋', color:'#A78BFA', description:'Caused by CREBBP or EP300 mutations, featuring broad thumbs/toes, distinctive facial features, and intellectual disability.' },
  { id:'hereditary-oa', tier:'extended', name:'Hereditary Spastic Paraplegia', category:'Genetic', gene:'SPG4/SPAST', severity:'Moderate', emoji:'🦿', color:'#E8C97A', description:'A group of inherited neurological disorders characterized by progressive lower limb spasticity and weakness.' },
  { id:'sca',       tier:'extended', name:'Spinocerebellar Ataxias',   category:'Genetic',    gene:'ATXN1, ATXN2, ATXN3', severity:'High', emoji:'🧬', color:'#F4A8C0', description:'A group of hereditary ataxias causing progressive cerebellar degeneration, with coordination, balance, and speech difficulties.' },
  { id:'dmd',       tier:'extended', name:'Duchenne Muscular Dystrophy', category:'Genetic',  gene:'DMD (Xp21)',      severity:'High',     emoji:'💪', color:'#1DBDA6', description:'The most common and severe muscular dystrophy, caused by out-of-frame DMD mutations causing absence of dystrophin, leading to progressive muscle weakness.' },
]

// ── Combined database ──
export const ALL_DISEASES = [...CORE_DISEASES, ...EXTENDED_DISEASES]

// ── Search index (built once, used for fast lookup) ──
export const buildSearchIndex = (diseases) => diseases.map(d => ({
  id: d.id, name: d.name.toLowerCase(), category: d.category.toLowerCase(),
  gene: (d.gene || '').toLowerCase(), tags: (d.tags || []).join(' ').toLowerCase(),
  symptoms: (d.symptoms || []).join(' ').toLowerCase(),
  description: (d.description || '').toLowerCase(),
}))

export const SEARCH_INDEX = buildSearchIndex(ALL_DISEASES)

// ── Smart search function ──
export const searchDiseases = (query, filters = {}) => {
  let results = ALL_DISEASES
  const q = query.toLowerCase().trim()

  if (filters.category && filters.category !== 'All') {
    results = results.filter(d => d.category === filters.category)
  }
  if (filters.severity && filters.severity !== 'All') {
    results = results.filter(d => d.severity === filters.severity)
  }

  if (!q) return results

  const scored = results.map(d => {
    const idx = SEARCH_INDEX.find(i => i.id === d.id)
    let score = 0
    if (idx.name.includes(q)) score += 10
    if (idx.name.startsWith(q)) score += 5
    if (idx.gene.includes(q)) score += 8
    if (idx.tags.includes(q)) score += 6
    if (idx.symptoms.includes(q)) score += 4
    if (idx.description.includes(q)) score += 2
    // Fuzzy: check first 3 chars
    if (q.length >= 3 && idx.name.includes(q.slice(0,3))) score += 1
    return { ...d, _score: score }
  }).filter(d => d._score > 0).sort((a,b) => b._score - a._score)

  return scored
}

// ── Get disease by id ──
export const getDiseaseById = (id) => ALL_DISEASES.find(d => d.id === id)

// ── Symptom-to-disease mapping ──
export const SYMPTOM_MAP = {
  'developmental delay': ['down-syndrome', 'fragile-x', 'angelman', 'rett'],
  'intellectual disability': ['down-syndrome', 'fragile-x', 'angelman', 'pku', 'rett'],
  'short stature': ['achondroplasia', 'turner-syndrome', 'noonan'],
  'heart defect': ['down-syndrome', 'turner-syndrome', 'digeorge', 'noonan', 'craniofacial-anomaly'],
  'recurrent infections': ['scid', 'wiskott', 'xla', 'digeorge', 'chronic-gran'],
  'lung': ['cystic-fibrosis'],
  'seizures': ['fragile-x', 'angelman', 'pku', 'rett'],
  'tall': ['marfan-syndrome'],
  'muscle weakness': ['dmd'],
  'autism': ['fragile-x', 'rett', 'angelman'],
  'feeding difficulties': ['cleft-palate', 'pierre-robin', 'down-syndrome'],
  'hearing loss': ['craniofacial-anomaly', 'charge'],
}

// ── Named exports for filters ──
export const DISEASE_CATEGORIES = ['All', 'Genetic', 'Immune', 'Congenital']
export const DISEASE_SEVERITIES  = ['All', 'Low', 'Moderate', 'High']
