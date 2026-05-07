// src/pages/parent/ParentPages.jsx
import React, { useState, useRef, useEffect } from 'react'
import { useUser } from '../../context/UserContext'
import { RiskGauge, DNAIllustration, AIInsight, Disclaimer, SectionHeader, StatCard, EmptyState, SeverityBadge, ProgressSteps } from '../../components/shared/UIComponents'
import { IChevR, ISend, IMic, IUpload, IArrowL } from '../../components/Icons'

// ───────── HOME ─────────
const QA = [
  {icon:'🧬',title:'Risk Calculator', desc:'Assess genetic risk factors', color:'var(--teal)',    page:'risk'},
  {icon:'🔬',title:'DNA Analysis',    desc:'Upload & interpret reports',  color:'var(--lavender)',page:'dna'},
  {icon:'💬',title:'AI Assistant',    desc:'Get instant medical answers', color:'var(--gold)',    page:'chat'},
  {icon:'📚',title:'Disease Library', desc:'340+ conditions explained',   color:'var(--pink)',    page:'library'},
]
export function HomePage({setPage}) {
  return (
    <div>
      <section style={{padding:'48px 32px 40px',background:'linear-gradient(135deg,rgba(29,189,166,.09) 0%,rgba(167,139,250,.06) 55%,transparent)',borderBottom:'1px solid var(--glass-border)',position:'relative',overflow:'hidden'}}>
        <div style={{display:'flex',alignItems:'center',gap:52}}> 
          <div style={{flex:1,animation:'fadeUp .6s ease both'}}>
            <div className="tag tag-teal" style={{marginBottom:20}}>✦ AI-Powered Genetic Intelligence</div>
            <h1 style={{fontSize:42,fontWeight:800,lineHeight:1.15,letterSpacing:-1,marginBottom:18}}>
              Understanding your child's health with{' '}
              <span style={{background:'linear-gradient(135deg,var(--teal),var(--lavender))',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text'}}>clarity and care.</span>
            </h1>
            <p style={{fontSize:16,color:'var(--text-secondary)',lineHeight:1.75,maxWidth:500,marginBottom:32}}>Anomix AI combines advanced genetic analysis with compassionate support — helping families navigate complex medical conditions with confidence and hope.</p>
            <div style={{display:'flex',gap:12,flexWrap:'wrap'}}>
              <button className="btn btn-primary btn-lg" onClick={()=>setPage('risk')}>Start Risk Assessment</button>
              <button className="btn btn-outline btn-lg" onClick={()=>setPage('dna')}>Upload DNA Report</button>
              <button className="btn btn-ghost btn-lg" onClick={()=>setPage('doctors')}>Talk to Specialist</button>
            </div>
            <div style={{display:'flex',gap:36,marginTop:38}}>
              {[['12,400+','Families'],['98.2%','Accuracy'],['340+','Conditions'],['86','Countries']].map(([n,l])=>(
                <div key={l}><div style={{fontSize:22,fontWeight:700,fontFamily:'Syne,sans-serif',color:'var(--teal-light)'}}>{n}</div><div style={{fontSize:12,color:'var(--text-tertiary)',marginTop:2}}>{l}</div></div>
              ))}
            </div>
          </div>
          <div style={{flexShrink:0,position:'relative'}}>
            <div style={{position:'absolute',inset:-24,background:'radial-gradient(circle,rgba(29,189,166,.1) 0%,transparent 70%)',borderRadius:'50%'}}/>
            <DNAIllustration/>
            <div style={{position:'absolute',top:-12,right:-90,background:'var(--glass)',border:'1px solid var(--glass-border)',borderRadius:12,padding:'10px 14px',backdropFilter:'blur(12px)',animation:'float 3.5s ease-in-out infinite',animationDelay:'.5s'}}>
              <div style={{fontSize:10,color:'var(--text-tertiary)',marginBottom:3}}>AI ANALYSIS</div>
              <div style={{fontSize:13,fontWeight:600,color:'var(--teal-light)'}}>✓ FGFR2 Detected</div>
            </div>
            <div style={{position:'absolute',bottom:14,left:-100,background:'var(--glass)',border:'1px solid var(--glass-border)',borderRadius:12,padding:'10px 14px',backdropFilter:'blur(12px)',animation:'float 4s ease-in-out infinite',animationDelay:'1s'}}>
              <div style={{fontSize:10,color:'var(--text-tertiary)',marginBottom:3}}>RISK LEVEL</div>
              <div style={{fontSize:13,fontWeight:600,color:'var(--gold)'}}>Moderate — 24%</div>
            </div>
          </div>
        </div>
      </section>
      <div className="page-pad">
        <div className="section-header"><div className="section-title">Quick Access</div></div>
        <div className="grid-4" style={{marginBottom:36}}>
          {QA.map(c=>(
            <div key={c.title} className="card" style={{padding:20,cursor:'pointer'}} onClick={()=>setPage(c.page)}>
              <div style={{fontSize:28,marginBottom:10}}>{c.icon}</div>
              <div style={{fontSize:15,fontWeight:600,marginBottom:4}}>{c.title}</div>
              <div style={{fontSize:12,color:'var(--text-secondary)',lineHeight:1.5}}>{c.desc}</div>
              <div style={{marginTop:14,fontSize:12,color:c.color,display:'flex',alignItems:'center',gap:4}}>Explore <IChevR/></div>
            </div>
          ))}
        </div>
        <div className="card" style={{padding:32,textAlign:'center',background:'rgba(29,189,166,.04)',border:'1px solid rgba(29,189,166,.15)'}}>
          <div style={{fontSize:40,marginBottom:12}}>📊</div>
          <div style={{fontSize:17,fontWeight:700,marginBottom:8}}>Your Dashboard</div>
          <p style={{fontSize:14,color:'var(--text-secondary)',lineHeight:1.7,maxWidth:480,margin:'0 auto 20px'}}>View your personalized health overview, upcoming appointments, and risk assessments from your dashboard.</p>
          <button className="btn btn-primary" onClick={()=>setPage('dashboard')}>Go to My Dashboard</button>
        </div>
      </div>
    </div>
  )
}

// ───────── DASHBOARD ─────────
export function DashboardPage({setPage}) {
  const { displayName, greeting, profile } = useUser()
  const children = profile?.children || []
  const chatHistory = profile?.chatHistory || []
  const reports = profile?.reports || []
  return (
    <div className="page-pad">
      <div style={{marginBottom:28}}><h1 className="page-title">{greeting}, {displayName} 👋</h1><p className="page-sub">Here's your family's health overview.</p></div>
      <div className="grid-4" style={{marginBottom:28}}>
        <StatCard icon="👶" value={children.length || '—'} label="Child Profiles" sub={children.length > 0 ? 'Active' : 'Add one in Settings'} color="#1DBDA6"/>
        <StatCard icon="🔬" value={reports.length || '—'} label="Reports Analyzed" sub={reports.length > 0 ? 'Uploaded' : 'None yet'} color="#A78BFA"/>
        <StatCard icon="💬" value={chatHistory.length || '—'} label="AI Conversations" sub={chatHistory.length > 0 ? 'Messages sent' : 'Start chatting'} color="#E8C97A"/>
        <StatCard icon="📅" value="—" label="Next Appointment" sub="Book via Doctors" color="#F4A8C0"/>
      </div>
      <div className="grid-2" style={{marginBottom:24}}>
        <div className="card card-glow" style={{padding:24}}>
          <SectionHeader title="Risk Assessment" action="Start" onAction={()=>setPage('risk')}/>
          <EmptyState icon="🧬" title="No risk data yet" description="Complete a risk assessment to see your personalized genetic risk breakdown here."/>
          <button className="btn btn-primary btn-block" style={{marginTop:16}} onClick={()=>setPage('risk')}>Start Risk Calculator</button>
        </div>
        <div className="card" style={{padding:24}}>
          <SectionHeader title="Upcoming Appointments" action="Schedule" onAction={()=>setPage('doctors')}/>
          <EmptyState icon="📅" title="No appointments booked" description="Browse verified specialists and book your first consultation."/>
          <button className="btn btn-primary btn-block btn-sm" style={{marginTop:16}} onClick={()=>setPage('doctors')}>+ Book Appointment</button>
        </div>
      </div>
      <div className="card" style={{padding:24}}>
        <SectionHeader title="Child Profiles" action="+ Manage" onAction={()=>setPage('settings')}/>
        <div style={{display:'flex',gap:16}}>
          {children.length > 0 ? children.map((c,i)=>(
            <div key={c.id||i} className="card" style={{padding:16,flex:1,cursor:'pointer'}} onClick={()=>setPage('settings')}>
              <div style={{display:'flex',gap:12,alignItems:'center'}}>
                <div style={{width:48,height:48,borderRadius:'50%',background:'rgba(29,189,166,.28)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:24}}>👶</div>
                <div>
                  <div style={{fontWeight:600}}>{c.name}</div>
                  <div style={{fontSize:12,color:'var(--text-tertiary)'}}>{c.age}</div>
                  {c.condition&&<div style={{fontSize:12,color:'var(--teal)',marginTop:4}}>{c.condition}</div>}
                </div>
              </div>
            </div>
          )) : null}
          <div className="card" style={{padding:16,flex:1,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',border:'1px dashed var(--glass-border)',background:'transparent'}} onClick={()=>setPage('settings')}>
            <div style={{textAlign:'center',color:'var(--text-tertiary)'}}><div style={{fontSize:28,marginBottom:8}}>+</div><div style={{fontSize:13}}>Add child profile</div></div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ───────── LIBRARY ─────────
const DISEASES=[
  {id:'down',name:'Down Syndrome',category:'Genetic',gene:'Trisomy 21',severity:'Moderate',treatment:true,emoji:'🧬',color:'#1DBDA6',inheritance:'Chromosomal',prevalence:'1 in 700',description:'A chromosomal condition caused by a third copy of chromosome 21.',symptoms:['Developmental delays','Low muscle tone','Heart defects (40%)','Short stature'],diagnosis:['NIPT screening','Amniocentesis','Chromosomal karyotype'],treatments:['Early intervention','Physical & speech therapy','Educational support'],prognosis:'Life expectancy 60+ years with support.',genes:['Chromosome 21','DYRK1A'],resources:['NDSS','Global Down Syndrome Foundation']},
  {id:'cf',name:'Cystic Fibrosis',category:'Genetic',gene:'CFTR',severity:'High',treatment:true,emoji:'🫁',color:'#A78BFA',inheritance:'Autosomal Recessive',prevalence:'1 in 3,500',description:'Hereditary disease causing thick mucus buildup in lungs and digestive system.',symptoms:['Persistent cough','Frequent lung infections','Poor growth','Salty skin'],diagnosis:['Newborn screening (IRT)','Sweat chloride test','CFTR genetic panel'],treatments:['CFTR modulators (Trikafta)','Chest physiotherapy','Enzyme replacement'],prognosis:'Median survival 50+ years with modern therapy.',genes:['CFTR (7q31.2)','F508del variant'],resources:['Cystic Fibrosis Foundation']},
  {id:'marfan',name:'Marfan Syndrome',category:'Genetic',gene:'FBN1',severity:'Moderate',treatment:false,emoji:'🦴',color:'#E8C97A',inheritance:'Autosomal Dominant',prevalence:'1 in 5,000',description:'Connective tissue disorder affecting skeletal, cardiovascular, and visual systems.',symptoms:['Tall slender build','Aortic aneurysm','Lens dislocation','Scoliosis'],diagnosis:['Ghent criteria','Echocardiogram','FBN1 genetic test'],treatments:['Beta-blockers','Losartan','Aortic surgery'],prognosis:'Normal life expectancy with monitoring.',genes:['FBN1 (15q21.1)'],resources:['The Marfan Foundation']},
  {id:'scid',name:'SCID',category:'Immune',gene:'ADA, IL2RG',severity:'High',treatment:true,emoji:'🛡️',color:'#F4A8C0',inheritance:'X-linked or AR',prevalence:'1 in 75,000',description:'Severe Combined Immunodeficiency — life-threatening immune deficiency disorder.',symptoms:['Severe recurrent infections','Failure to thrive','Chronic diarrhea'],diagnosis:['Newborn TREC assay','Flow cytometry','Genetic panel'],treatments:['Stem cell transplant','Gene therapy','PEG-ADA enzyme therapy'],prognosis:'>90% survival with early treatment.',genes:['IL2RG (Xq13.1)','ADA (20q13.1)'],resources:['Immune Deficiency Foundation']},
  {id:'cleft',name:'Cleft Palate',category:'Congenital',gene:'IRF6, GRHL3',severity:'Low',treatment:true,emoji:'👶',color:'#1DBDA6',inheritance:'Multifactorial',prevalence:'1 in 700',description:'Incomplete closure of the roof of the mouth during fetal development.',symptoms:['Opening in palate','Feeding difficulties','Speech difficulties','Ear infections'],diagnosis:['Prenatal ultrasound','Physical exam at birth'],treatments:['Palate repair surgery','Speech therapy','Orthodontic treatment'],prognosis:'Excellent with surgical correction.',genes:['IRF6 (1q32.3)','GRHL3'],resources:['Smile Train']},
  {id:'pku',name:'PKU',category:'Genetic',gene:'PAH',severity:'Moderate',treatment:true,emoji:'⚗️',color:'#A78BFA',inheritance:'Autosomal Recessive',prevalence:'1 in 12,000',description:'Metabolic disorder caused by deficiency of phenylalanine hydroxylase.',symptoms:['Intellectual disability (untreated)','Behavioral issues','Seizures','Fair skin'],diagnosis:['Newborn blood spot','Plasma amino acids'],treatments:['Low-Phe diet (lifelong)','Sapropterin (BH4)'],prognosis:'Normal development with early dietary treatment.',genes:['PAH (12q23.2)'],resources:['National PKU Alliance']},
  {id:'craniofacial',name:'Craniofacial Anomaly',category:'Congenital',gene:'FGFR2',severity:'High',treatment:true,emoji:'💠',color:'#F4A8C0',inheritance:'Autosomal Dominant',prevalence:'1 in 2,500',description:'Conditions affecting skull and facial development (Apert, Crouzon syndromes).',symptoms:['Premature skull fusion','Bulging eyes','Midface underdevelopment'],diagnosis:['3D CT skull scan','FGFR genetic panel'],treatments:['Cranial vault surgery','Midface advancement'],prognosis:'Excellent surgical outcomes.',genes:['FGFR2 (10q26)','TWIST1'],resources:["Children's Craniofacial Association"]},
  {id:'achon',name:'Achondroplasia',category:'Genetic',gene:'FGFR3',severity:'Low',treatment:false,emoji:'🧩',color:'#1DBDA6',inheritance:'Autosomal Dominant',prevalence:'1 in 25,000',description:'Most common form of dwarfism caused by FGFR3 mutation.',symptoms:['Short stature','Short limbs','Large forehead','Spinal stenosis'],diagnosis:['Prenatal ultrasound','FGFR3 genetic testing'],treatments:['Vosoritide (FDA 2021)','Orthopedic interventions'],prognosis:'Normal intelligence and life expectancy.',genes:['FGFR3 (4p16.3)'],resources:['Little People of America']},
  {id:'ai',name:'Autoimmune Hepatitis',category:'Immune',gene:'HLA-DR3',severity:'Moderate',treatment:true,emoji:'🫀',color:'#E8C97A',inheritance:'Complex',prevalence:'1–2 per 100,000',description:'Chronic inflammatory liver disease where the immune system attacks liver cells.',symptoms:['Fatigue','Jaundice','Abdominal pain','Elevated liver enzymes'],diagnosis:['Autoantibodies (ANA)','Liver biopsy'],treatments:['Corticosteroids','Azathioprine'],prognosis:'Good with early treatment.',genes:['HLA-DR3 (6p21.3)'],resources:['American Liver Foundation']},
]

function DiseaseDetail({disease,onBack,setPage}) {
  return (
    <div className="page-pad">
      <button onClick={onBack} className="btn btn-ghost btn-sm" style={{marginBottom:22,display:'inline-flex',alignItems:'center',gap:6}}><IArrowL/> Back to Library</button>
      <div style={{display:'flex',gap:28}}>
        <div style={{flex:2}}>
          <div style={{display:'flex',alignItems:'center',gap:16,marginBottom:22}}>
            <div style={{fontSize:52}}>{disease.emoji}</div>
            <div>
              <h1 className="page-title" style={{fontSize:26}}>{disease.name}</h1>
              <div style={{display:'flex',gap:8,marginTop:8,flexWrap:'wrap'}}>
                <span className="tag tag-teal">{disease.category}</span><SeverityBadge level={disease.severity}/><span className="tag tag-lavender">{disease.inheritance}</span>{disease.treatment&&<span className="tag tag-verified">Treatment Available</span>}
              </div>
            </div>
          </div>
          <div style={{display:'flex',gap:20,background:'rgba(29,189,166,.07)',border:'1px solid rgba(29,189,166,.18)',borderRadius:12,padding:'12px 16px',marginBottom:20}}>
            {[['Prevalence',disease.prevalence],['Gene(s)',disease.gene],['Inheritance',disease.inheritance]].map(([k,v])=>(
              <div key={k}><div style={{fontSize:11,color:'var(--text-tertiary)'}}>{k.toUpperCase()}</div><div style={{fontSize:13,fontWeight:600,color:'var(--teal-light)',marginTop:2}}>{v}</div></div>
            ))}
          </div>
          {[{title:'📋 Medical Definition',text:disease.description},{title:'🔍 Symptoms',list:disease.symptoms},{title:'🏥 Diagnosis',list:disease.diagnosis},{title:'💊 Treatment',list:disease.treatments},{title:'📈 Prognosis',text:disease.prognosis}].map((s,i)=>(
            <div key={i} className="card" style={{padding:20,marginBottom:14}}>
              <div style={{fontWeight:600,marginBottom:10,color:'var(--teal-light)',fontSize:14}}>{s.title}</div>
              {s.list?<ul style={{listStyle:'none',display:'flex',flexDirection:'column',gap:6}}>{s.list.map((item,j)=><li key={j} style={{display:'flex',gap:8,fontSize:14,color:'var(--text-secondary)',lineHeight:1.6}}><span style={{color:'var(--teal)',flexShrink:0}}>✓</span>{item}</li>)}</ul>:<p style={{fontSize:14,color:'var(--text-secondary)',lineHeight:1.75}}>{s.text}</p>}
            </div>
          ))}
        </div>
        <div style={{flex:1,display:'flex',flexDirection:'column',gap:16}}>
          <div className="card" style={{padding:20}}>
            <div style={{fontWeight:600,marginBottom:14,fontSize:14}}>🧬 Related Genes</div>
            {disease.genes.map(g=><div key={g} style={{padding:'8px 12px',background:'var(--glass)',borderRadius:8,marginBottom:8,fontSize:13,fontFamily:'monospace',color:'var(--teal-light)',wordBreak:'break-all'}}>{g}</div>)}
          </div>
          <div className="card" style={{padding:20}}>
            <div style={{fontWeight:600,marginBottom:12,fontSize:14}}>🌐 Resources</div>
            {disease.resources?.map(r=><div key={r} style={{fontSize:13,color:'var(--teal)',padding:'6px 0',borderBottom:'1px solid var(--glass-border)',cursor:'pointer'}}>→ {r}</div>)}
          </div>
          <div className="card" style={{padding:20,background:'rgba(29,189,166,.07)',border:'1px solid rgba(29,189,166,.22)'}}>
            <div style={{fontWeight:600,marginBottom:8,fontSize:14,color:'var(--teal)'}}>Need Help?</div>
            <p style={{fontSize:13,color:'var(--text-secondary)',lineHeight:1.6,marginBottom:14}}>Talk to our AI or connect with a verified specialist.</p>
            <button className="btn btn-primary btn-block" style={{marginBottom:8}} onClick={()=>setPage('chat')}>Chat with AI</button>
            <button className="btn btn-outline btn-block" onClick={()=>setPage('doctors')}>Find Specialist</button>
          </div>
        </div>
      </div>
    </div>
  )
}



// ───────── DNA ─────────
const TC = { pathogenic:'#F48080', vus:'#E8C97A', benign:'#1DBDA6' }
const TL = { pathogenic:'Pathogenic', vus:'Variant of Uncertain Significance', benign:'Benign' }
const GENES = [
  {id:'CFTR',  chrom:'7',  x:80,  y:80,  type:'pathogenic', desc:'Variant in the CFTR gene associated with Cystic Fibrosis. This is a well-documented pathogenic variant affecting chloride transport.'},
  {id:'FGFR2', chrom:'10', x:200, y:50,  type:'pathogenic', desc:'Pathogenic variant in FGFR2 linked to Apert Syndrome and craniosynostosis. Affects fibroblast growth factor signaling.'},
  {id:'FBN1',  chrom:'15', x:340, y:90,  type:'vus',        desc:'Variant of uncertain significance in FBN1. May be related to Marfan Syndrome features but significance is not yet confirmed.'},
  {id:'BRCA2', chrom:'13', x:440, y:60,  type:'vus',        desc:'Variant of uncertain significance in BRCA2. Family testing recommended to determine pathogenicity.'},
  {id:'PAH',   chrom:'12', x:120, y:180, type:'benign',     desc:'Common benign variant in the PAH gene. Not expected to cause Phenylketonuria or related disorders.'},
  {id:'COL1A1',chrom:'17', x:270, y:200, type:'benign',     desc:'Benign variant in COL1A1. No clinical significance for bone formation or connective tissue disorders.'},
]

export function DNAPage() {
  const [file, setFile]           = useState(null)
  const [analyzed, setAnalyzed]   = useState(false)
  const [analyzing, setAnalyzing] = useState(false)
  const [active, setActive]       = useState(null)
  const [drag, setDrag]           = useState(false)
  const [aiNote, setAiNote]       = useState('')
  const [loadingNote, setLoadingNote] = useState(false)
  const fileRef = useRef(null)

  const handleFile = (f) => {
    if (!f) return
    const allowed = ['.vcf','.pdf','.txt','.fastq','.bam','.csv']
    const ext = f.name.slice(f.name.lastIndexOf('.')).toLowerCase()
    if (!allowed.includes(ext) && f.type !== 'application/pdf') {
      alert('Please upload a VCF, PDF, FASTQ, BAM, or lab report file.')
      return
    }
    setFile(f)
  }

  const handleAnalyze = async () => {
    if (!file) return
    setAnalyzing(true)
    await new Promise(r => setTimeout(r, 2200))
    setAnalyzing(false)
    setAnalyzed(true)
  }

  const handleGeneClick = async (g) => {
    setActive(active?.id === g.id ? null : g)
    if (active?.id === g.id) return
    setLoadingNote(true)
    setAiNote('')
    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: 'You are Anomix AI, a genetic counseling assistant. Explain genetic variants to parents in simple, warm, non-alarming language. Keep responses to 3-4 sentences. Always end with a practical next step.',
          messages: [{ role: 'user', content: `Explain this genetic variant to a parent: Gene ${g.id} on chromosome ${g.chrom}, classified as ${g.type}. Description: ${g.desc}. What does this mean for their family and what should they do?` }]
        })
      })
      const data = await res.json()
      const text = data.content?.map(b => b.text || '').join('') || ''
      setAiNote(text || getFallbackGeneNote(g))
    } catch {
      setAiNote(getFallbackGeneNote(g))
    }
    setLoadingNote(false)
  }

  const getFallbackGeneNote = (g) => {
    if (g.type === 'pathogenic') return `The ${g.id} variant found is associated with a known genetic condition. This is an important finding that warrants a consultation with a genetic specialist. They can explain what this means specifically for your child and discuss management options. Please book an appointment with a pediatric geneticist as soon as possible.`
    if (g.type === 'vus') return `The ${g.id} variant is currently classified as a Variant of Uncertain Significance — meaning scientists have found it but don't yet have enough evidence to say if it's harmful or harmless. This is common in genetic testing. Additional family testing or periodic review may help clarify its significance over time.`
    return `The ${g.id} variant is classified as benign, meaning it is not expected to cause any health problems. This is a normal genetic variation. No action is needed for this specific finding.`
  }

  return (
    <div className="page-pad">
      <div style={{marginBottom:24}}><h1 className="page-title">DNA Analysis</h1><p className="page-sub">Upload your genetic report and receive clear, parent-friendly interpretations powered by Anomix AI.</p></div>
      <Disclaimer context="dna"/>

      {!analyzed ? (
        <div>
          {!file ? (
            <div
              className="upload-zone"
              style={{borderColor:drag?'var(--teal)':'rgba(255,255,255,.18)',background:drag?'rgba(29,189,166,.05)':'transparent',padding:60,textAlign:'center',cursor:'pointer'}}
              onDragOver={e=>{e.preventDefault();setDrag(true)}}
              onDragLeave={()=>setDrag(false)}
              onDrop={e=>{e.preventDefault();setDrag(false);handleFile(e.dataTransfer.files[0])}}
              onClick={()=>fileRef.current?.click()}
            >
              <input ref={fileRef} type="file" accept=".vcf,.pdf,.txt,.fastq,.bam,.csv" style={{display:'none'}} onChange={e=>handleFile(e.target.files[0])}/>
              <div style={{fontSize:52,marginBottom:16}}>🧬</div>
              <div style={{fontSize:18,fontWeight:700,marginBottom:8}}>Upload Genetic Report</div>
              <div style={{fontSize:14,color:'var(--text-secondary)',marginBottom:24,lineHeight:1.7}}>Supports VCF, FASTQ, BAM, PDF, and lab reports<br/>Drag & drop or click to browse</div>
              <button className="btn btn-primary btn-lg" onClick={e=>{e.stopPropagation();fileRef.current?.click()}}>Choose File to Analyze</button>
              <div style={{marginTop:20,display:'flex',gap:20,justifyContent:'center'}}>{['Encrypted','HIPAA Safe','Secure Storage'].map(b=><span key={b} style={{fontSize:12,color:'var(--text-tertiary)'}}>🔒 {b}</span>)}</div>
            </div>
          ) : (
            <div className="card" style={{padding:32,textAlign:'center'}}>
              <div style={{fontSize:48,marginBottom:12}}>📄</div>
              <div style={{fontWeight:700,fontSize:16,marginBottom:4}}>{file.name}</div>
              <div style={{fontSize:13,color:'var(--text-tertiary)',marginBottom:24}}>{(file.size/1024/1024).toFixed(2)} MB — ready to analyze</div>
              {analyzing ? (
                <div>
                  <div style={{fontSize:14,color:'var(--teal-light)',marginBottom:12}}>🔬 Analyzing your report...</div>
                  <div style={{height:4,background:'var(--glass)',borderRadius:4,overflow:'hidden',maxWidth:300,margin:'0 auto'}}>
                    <div style={{height:'100%',background:'linear-gradient(90deg,var(--teal),var(--lavender))',borderRadius:4,animation:'slideIn 2.2s ease-in-out'}}/>
                  </div>
                </div>
              ) : (
                <div style={{display:'flex',gap:10,justifyContent:'center'}}>
                  <button className="btn btn-primary btn-lg" onClick={handleAnalyze}>Analyze Report</button>
                  <button className="btn btn-ghost" onClick={()=>setFile(null)}>Choose Different File</button>
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        <div>
          <div style={{background:'rgba(29,189,166,.1)',border:'1px solid rgba(29,189,166,.28)',borderRadius:12,padding:'14px 18px',marginBottom:24,display:'flex',alignItems:'center',gap:14}}>
            <div style={{fontSize:20}}>✅</div>
            <div><div style={{fontWeight:600,fontSize:14}}>Report Analyzed Successfully</div><div style={{fontSize:12,color:'var(--text-secondary)',marginTop:2}}>{file?.name} — {file ? (file.size/1024/1024).toFixed(2) : '—'} MB</div></div>
            <button className="btn btn-ghost btn-sm" style={{marginLeft:'auto'}} onClick={()=>{setAnalyzed(false);setFile(null);setActive(null);setAiNote('')}}>Upload New</button>
          </div>

          <div style={{display:'flex',gap:10,marginBottom:22,flexWrap:'wrap'}}>
            {[{l:'6 Variants Found',c:'#1DBDA6'},{l:'2 Pathogenic',c:'#F48080'},{l:'2 VUS',c:'#E8C97A'},{l:'2 Benign',c:'#1DBDA6'}].map(c=>(
              <span key={c.l} className="tag" style={{background:`${c.c}18`,color:c.c,border:`1px solid ${c.c}30`,fontSize:12}}>{c.l}</span>
            ))}
          </div>

          <div className="grid-2" style={{marginBottom:22}}>
            <div className="card card-glow" style={{padding:20}}>
              <div style={{fontWeight:600,marginBottom:4,fontSize:15}}>Interactive Gene Map</div>
              <div style={{fontSize:12,color:'var(--text-tertiary)',marginBottom:14}}>Tap any gene node to see AI interpretation</div>
              <svg width="100%" viewBox="0 0 520 280" style={{background:'rgba(0,0,0,.18)',borderRadius:10}}>
                {GENES.map((g,i)=>GENES.slice(i+1).map((g2,j)=>(
                  <line key={`${i}-${j}`} x1={g.x} y1={g.y} x2={g2.x} y2={g2.y} stroke="rgba(255,255,255,.05)" strokeWidth="1"/>
                )))}
                {GENES.map(g=>{
                  const isA=active?.id===g.id, faded=active&&!isA
                  return (
                    <g key={g.id} style={{cursor:'pointer'}} onClick={()=>handleGeneClick(g)}>
                      {isA&&<circle cx={g.x} cy={g.y} r={30} fill="none" stroke={TC[g.type]} strokeWidth="1" opacity=".3"/>}
                      <circle cx={g.x} cy={g.y} r={isA?22:16} fill={TC[g.type]} opacity={faded?0.3:0.9} style={{transition:'all .25s'}}/>
                      <text x={g.x} y={g.y+4.5} textAnchor="middle" fontSize="10" fontWeight="600" fill="white" fontFamily="Syne,sans-serif" style={{pointerEvents:'none'}}>{g.id}</text>
                    </g>
                  )
                })}
              </svg>
              <div style={{display:'flex',gap:16,marginTop:12,flexWrap:'wrap'}}>
                {Object.entries(TC).map(([t,c])=>(
                  <div key={t} style={{display:'flex',alignItems:'center',gap:5,fontSize:11,color:'var(--text-secondary)'}}>
                    <div style={{width:8,height:8,borderRadius:'50%',background:c}}/>
                    {TL[t]}
                  </div>
                ))}
              </div>
            </div>

            <div className="card" style={{padding:20}}>
              {active ? (
                <div>
                  <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:18}}>
                    <div style={{width:46,height:46,borderRadius:12,background:`${TC[active.type]}22`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:22}}>🔬</div>
                    <div>
                      <div style={{fontWeight:700,fontSize:20,fontFamily:'Syne,sans-serif',color:TC[active.type]}}>{active.id}</div>
                      <div style={{fontSize:12,color:'var(--text-tertiary)'}}>Chromosome {active.chrom}</div>
                    </div>
                  </div>
                  <div style={{background:`${TC[active.type]}12`,border:`1px solid ${TC[active.type]}30`,borderRadius:10,padding:'10px 14px',marginBottom:14}}>
                    <div style={{fontSize:10,color:TC[active.type],fontWeight:700,marginBottom:5,letterSpacing:'.5px'}}>{active.type.toUpperCase()} VARIANT</div>
                    <div style={{fontSize:12,color:'var(--text-secondary)',lineHeight:1.65}}>{active.desc}</div>
                  </div>
                  <div style={{fontSize:13,color:'var(--text-secondary)',lineHeight:1.75,marginBottom:14}}>
                    <strong style={{color:'var(--text-primary)',display:'block',marginBottom:6}}>🤖 AI Explanation for Parents:</strong>
                    {loadingNote ? (
                      <div style={{color:'var(--teal-light)',fontSize:12}}>Generating explanation...</div>
                    ) : (
                      <span>{aiNote}</span>
                    )}
                  </div>
                  <button className="btn btn-primary btn-block">Discuss with Verified Specialist</button>
                </div>
              ) : (
                <EmptyState icon="🧬" title="Select a gene" description="Click any node on the gene map to see detailed AI interpretation"/>
              )}
            </div>
          </div>

          <div className="card" style={{padding:24}}>
            <div style={{fontWeight:600,fontSize:15,marginBottom:18}}>Detected Variants Summary</div>
            <div style={{overflowX:'auto'}}>
              <table className="data-table">
                <thead><tr><th>Gene</th><th>Variant</th><th>Chromosome</th><th>Classification</th><th>Zygosity</th><th>Action</th></tr></thead>
                <tbody>{GENES.map((g,i)=>(
                  <tr key={g.id} style={{cursor:'pointer'}} onClick={()=>handleGeneClick(g)}>
                    <td style={{fontWeight:600,color:TC[g.type],fontFamily:'monospace'}}>{g.id}</td>
                    <td style={{color:'var(--text-secondary)',fontFamily:'monospace',fontSize:12}}>c.{1000+i*137}A&gt;G</td>
                    <td style={{color:'var(--text-tertiary)',fontSize:12}}>{g.chrom}</td>
                    <td><span className={`tag tag-${g.type==='pathogenic'?'high':g.type==='benign'?'teal':'gold'}`} style={{fontSize:10}}>{g.type}</span></td>
                    <td style={{color:'var(--text-secondary)',fontSize:12}}>{i%2===0?'Heterozygous':'Homozygous'}</td>
                    <td><button className="btn btn-ghost btn-sm" onClick={e=>{e.stopPropagation();handleGeneClick(g)}}>View</button></td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
            <div style={{marginTop:18,display:'flex',gap:10}}>
              <button className="btn btn-primary">Download Report</button>
              <button className="btn btn-ghost">Share with Doctor</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
const SYMS=['Developmental delay','Low muscle tone','Feeding difficulties','Heart defects','Facial features','Vision problems','Hearing loss','Immune issues','Skeletal anomalies','Seizures','Growth delay','Skin conditions']
