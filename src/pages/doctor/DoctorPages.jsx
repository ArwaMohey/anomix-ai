// src/pages/doctor/DoctorPages.jsx
import React, { useState } from 'react'
import { useDoctors } from '../../context/DoctorContext'
import { useAuth } from '../../context/AuthContext'
import { ProgressSteps, Spinner, Disclaimer, VerifiedBadge, StarRating } from '../../components/shared/UIComponents'
import { IUpload, IFile, ICheck, IChat, IVideo } from '../../components/Icons'

// ── Doctor Onboarding (4-step application) ──
export function DoctorOnboarding() {
  const { submitApplication, loading } = useDoctors()
  const [step, setStep] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [docs, setDocs] = useState({ license: null, certification: null, id: null })
  const [form, setForm] = useState({
    fullName:'', specialty:'', subspecialties:'', country:'', city:'',
    hospital:'', department:'', experience:'', professionalEmail:'',
    phone:'', bio:'', languages:'', consultationTypes:[], availability:'',
    linkedIn:'', website:'',
  })

  const STEPS = ['Registration','Documents','Review','Submit']
  const SPECIALTIES = ['Genetic Counselor','Clinical Geneticist','Pediatric Geneticist','Pediatric Immunologist','Pediatrician','Craniofacial Surgeon','Neonatologist','Metabolic Specialist','Neurologist','Ophthalmologist','Other']

  const setF = (k,v) => setForm(f=>({...f,[k]:v}))
  const toggleConsult = (t) => setF('consultationTypes', form.consultationTypes.includes(t) ? form.consultationTypes.filter(x=>x!==t) : [...form.consultationTypes,t])

  const handleFileUpload = (key, e) => {
    const file = e.target.files?.[0]
    if (file) setDocs(d=>({...d,[key]:file}))
  }

  const handleSubmit = async () => {
    const profileData = {
      ...form,
      subspecialties: form.subspecialties.split(',').map(s=>s.trim()).filter(Boolean),
      languages: form.languages.split(',').map(s=>s.trim()).filter(Boolean),
      experience: parseInt(form.experience)||0,
    }
    await submitApplication(profileData, docs)
    setSubmitted(true)
  }

  if (submitted) return (
    <div className="page-pad" style={{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',minHeight:'70vh',textAlign:'center'}}>
      <div style={{fontSize:60,marginBottom:20}}>📋</div>
      <h2 style={{fontSize:26,fontWeight:800,marginBottom:12}}>Application Submitted Successfully</h2>
      <p style={{fontSize:15,color:'var(--text-secondary)',maxWidth:500,lineHeight:1.7,marginBottom:24}}>
        Your application is now under admin review. This process typically takes <strong>2–5 business days</strong>. You'll be notified by email once a decision is made.
      </p>
      <div style={{background:'rgba(29,189,166,.08)',border:'1px solid rgba(29,189,166,.2)',borderRadius:14,padding:'20px 28px',maxWidth:440,textAlign:'left'}}>
        <div style={{fontWeight:600,marginBottom:10,color:'var(--teal-light)'}}>What happens next?</div>
        {['Admin verifies your credentials against official registries','Your uploaded documents are reviewed for authenticity','Hospital affiliation is confirmed','If approved, your profile goes live with a Verified badge','If rejected, you\'ll receive a detailed reason and can reapply'].map((s,i)=>(
          <div key={i} style={{display:'flex',gap:8,fontSize:13,color:'var(--text-secondary)',marginBottom:6}}>
            <span style={{color:'var(--teal)',flexShrink:0,marginTop:1}}>{i+1}.</span>{s}
          </div>
        ))}
      </div>
      <div style={{marginTop:20,padding:'10px 16px',background:'rgba(232,201,122,.08)',border:'1px solid rgba(232,201,122,.2)',borderRadius:10,fontSize:12,color:'var(--gold)',maxWidth:440}}>
        ⚠️ Your profile will <strong>not</strong> be visible to any users until full admin verification is complete.
      </div>
    </div>
  )

  return (
    <div className="page-pad">
      <div style={{marginBottom:28}}>
        <h1 className="page-title">Doctor Application</h1>
        <p className="page-sub">Complete all steps to apply for a verified doctor profile on Anomix AI. Your profile will remain hidden until fully verified by our admin team.</p>
      </div>

      <div style={{maxWidth:700}}>
        <ProgressSteps steps={STEPS} current={step}/>

        <div className="card card-static" style={{padding:32}}>
          {/* Step 0: Registration */}
          {step===0&&<div>
            <h2 style={{fontSize:18,fontWeight:700,marginBottom:20}}>Personal & Professional Information</h2>
            <div className="form-row">
              <div className="form-group"><label className="form-label">Full Name *</label><input className="form-input" placeholder="Dr. First Last" value={form.fullName} onChange={e=>setF('fullName',e.target.value)}/></div>
              <div className="form-group"><label className="form-label">Professional Email *</label><input className="form-input" type="email" placeholder="doctor@hospital.org" value={form.professionalEmail} onChange={e=>setF('professionalEmail',e.target.value)}/></div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Medical Specialty *</label>
                <select className="form-input" value={form.specialty} onChange={e=>setF('specialty',e.target.value)}>
                  <option value="">Select specialty...</option>
                  {SPECIALTIES.map(s=><option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="form-group"><label className="form-label">Sub-specialties</label><input className="form-input" placeholder="e.g. SCID, Prenatal Genetics (comma-separated)" value={form.subspecialties} onChange={e=>setF('subspecialties',e.target.value)}/></div>
            </div>
            <div className="form-row">
              <div className="form-group"><label className="form-label">Hospital / Clinic *</label><input className="form-input" placeholder="Hospital name" value={form.hospital} onChange={e=>setF('hospital',e.target.value)}/></div>
              <div className="form-group"><label className="form-label">Department</label><input className="form-input" placeholder="e.g. Dept. of Medical Genetics" value={form.department} onChange={e=>setF('department',e.target.value)}/></div>
            </div>
            <div className="form-row">
              <div className="form-group"><label className="form-label">Country *</label><input className="form-input" placeholder="e.g. Egypt" value={form.country} onChange={e=>setF('country',e.target.value)}/></div>
              <div className="form-group"><label className="form-label">City *</label><input className="form-input" placeholder="e.g. Cairo" value={form.city} onChange={e=>setF('city',e.target.value)}/></div>
            </div>
            <div className="form-row">
              <div className="form-group"><label className="form-label">Years of Experience *</label><input className="form-input" type="number" placeholder="e.g. 12" value={form.experience} onChange={e=>setF('experience',e.target.value)}/></div>
              <div className="form-group"><label className="form-label">Phone Number</label><input className="form-input" placeholder="+XX-XXX-XXXX-XXXX" value={form.phone} onChange={e=>setF('phone',e.target.value)}/></div>
            </div>
            <div className="form-row">
              <div className="form-group"><label className="form-label">Languages Spoken</label><input className="form-input" placeholder="Arabic, English (comma-separated)" value={form.languages} onChange={e=>setF('languages',e.target.value)}/></div>
              <div className="form-group"><label className="form-label">Availability</label><input className="form-input" placeholder="e.g. Mon–Fri, 9AM–5PM (GMT+2)" value={form.availability} onChange={e=>setF('availability',e.target.value)}/></div>
            </div>
            <div className="form-group">
              <label className="form-label">Consultation Types</label>
              <div style={{display:'flex',gap:10}}>
                {['chat','video'].map(t=>(
                  <div key={t} onClick={()=>toggleConsult(t)} style={{padding:'10px 20px',borderRadius:'var(--radius-sm)',border:`1px solid ${form.consultationTypes.includes(t)?'var(--teal)':'var(--glass-border)'}`,background:form.consultationTypes.includes(t)?'rgba(29,189,166,.12)':'var(--glass)',cursor:'pointer',fontSize:13,color:form.consultationTypes.includes(t)?'var(--teal-light)':'var(--text-secondary)',transition:'all .2s',userSelect:'none'}}>
                    {t==='chat'?'💬 Text Chat':'📹 Video Call'}
                  </div>
                ))}
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Professional Bio</label>
              <textarea className="form-input" style={{minHeight:90,resize:'vertical'}} placeholder="Brief professional biography (visible on your public profile)..." value={form.bio} onChange={e=>setF('bio',e.target.value)}/>
            </div>
            <div className="form-row">
              <div className="form-group"><label className="form-label">LinkedIn (optional)</label><input className="form-input" placeholder="linkedin.com/in/yourprofile" value={form.linkedIn} onChange={e=>setF('linkedIn',e.target.value)}/></div>
              <div className="form-group"><label className="form-label">Official Website (optional)</label><input className="form-input" placeholder="hospital.org/staff/yourname" value={form.website} onChange={e=>setF('website',e.target.value)}/></div>
            </div>
          </div>}

          {/* Step 1: Documents */}
          {step===1&&<div>
            <h2 style={{fontSize:18,fontWeight:700,marginBottom:8}}>Document Upload</h2>
            <p style={{fontSize:14,color:'var(--text-secondary)',marginBottom:24,lineHeight:1.6}}>All documents are encrypted and stored securely. They are only accessible to Anomix AI administrators for verification purposes and will never be shared publicly.</p>
            {[
              {key:'license',       label:'Medical License *',          desc:'Upload your current, valid medical license issued by your national or regional authority.',required:true},
              {key:'certification', label:'Specialization Certificate *',desc:'Board certification or equivalent proof of your specialty.',required:true},
              {key:'id',            label:'ID Verification (Recommended)',desc:'Government-issued photo ID for identity verification.',required:false},
            ].map(doc=>(
              <div key={doc.key} className="upload-zone" style={{marginBottom:16}} onClick={()=>document.getElementById(`upload-${doc.key}`).click()}>
                <input id={`upload-${doc.key}`} type="file" accept=".pdf,.jpg,.jpeg,.png" style={{display:'none'}} onChange={e=>handleFileUpload(doc.key,e)}/>
                {docs[doc.key] ? (
                  <div style={{display:'flex',alignItems:'center',gap:12,justifyContent:'center'}}>
                    <span style={{color:'var(--teal)',fontSize:20}}>✅</span>
                    <div>
                      <div style={{fontWeight:600,fontSize:14,color:'var(--teal-light)'}}>{docs[doc.key].name}</div>
                      <div style={{fontSize:12,color:'var(--text-tertiary)'}}>{(docs[doc.key].size/1024).toFixed(1)} KB · Click to replace</div>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div style={{fontSize:28,marginBottom:8}}><IUpload/></div>
                    <div style={{fontWeight:600,marginBottom:4}}>{doc.label}</div>
                    <div style={{fontSize:13,color:'var(--text-secondary)',marginBottom:4}}>{doc.desc}</div>
                    <div style={{fontSize:12,color:'var(--text-tertiary)'}}>PDF, JPG, or PNG · Max 10MB · Click or drag to upload</div>
                    {doc.required&&!docs[doc.key]&&<div style={{marginTop:8,fontSize:11,color:'var(--red)'}}>Required</div>}
                  </div>
                )}
              </div>
            ))}
            <div style={{padding:'12px 16px',background:'rgba(29,189,166,.07)',border:'1px solid rgba(29,189,166,.18)',borderRadius:10,fontSize:13,color:'var(--text-secondary)',lineHeight:1.6}}>
              🔒 <strong style={{color:'var(--teal-light)'}}>Secure Upload:</strong> All documents are end-to-end encrypted using AES-256. Only Anomix AI admin staff can access them for verification. Documents are permanently deleted after verification is complete.
            </div>
          </div>}

          {/* Step 2: Review */}
          {step===2&&<div>
            <h2 style={{fontSize:18,fontWeight:700,marginBottom:20}}>Review Your Application</h2>
            <div className="grid-2" style={{marginBottom:16}}>
              {[['Full Name',form.fullName],['Specialty',form.specialty],['Hospital',form.hospital],['Country',`${form.city}, ${form.country}`],['Experience',`${form.experience} years`],['Email',form.professionalEmail]].map(([k,v])=>(
                <div key={k} style={{padding:'10px 14px',background:'var(--glass)',borderRadius:10}}>
                  <div style={{fontSize:11,color:'var(--text-tertiary)',marginBottom:3}}>{k.toUpperCase()}</div>
                  <div style={{fontSize:13,fontWeight:500}}>{v||'—'}</div>
                </div>
              ))}
            </div>
            <div style={{marginBottom:16}}>
              <div style={{fontSize:13,fontWeight:600,marginBottom:10}}>Uploaded Documents</div>
              {['license','certification','id'].map(k=>(
                <div key={k} style={{display:'flex',alignItems:'center',gap:10,padding:'8px 0',borderBottom:'1px solid var(--glass-border)'}}>
                  <span style={{color:docs[k]?'#4ADE80':'#F48080',fontSize:16}}>{docs[k]?'✅':'❌'}</span>
                  <span style={{fontSize:13,color:'var(--text-secondary)',textTransform:'capitalize'}}>{k==='id'?'ID Document':k==='license'?'Medical License':'Certification'}</span>
                  {docs[k]&&<span style={{fontSize:12,color:'var(--text-tertiary)',marginLeft:'auto'}}>{docs[k].name}</span>}
                </div>
              ))}
            </div>
            {!docs.license&&<div className="alert alert-error">⚠️ Medical license is required. Please go back and upload it.</div>}
            {!docs.certification&&<div className="alert alert-error">⚠️ Specialization certificate is required.</div>}
            <div className="alert alert-warning">
              ⚠️ By submitting this application, you confirm that all information provided is accurate and authentic. Providing false information is grounds for permanent rejection from the platform.
            </div>
          </div>}

          {/* Step 3: Submit confirmation */}
          {step===3&&<div style={{textAlign:'center',padding:'20px 0'}}>
            <div style={{fontSize:56,marginBottom:16}}>🩺</div>
            <h2 style={{fontSize:22,fontWeight:800,marginBottom:12}}>Ready to Submit</h2>
            <p style={{fontSize:14,color:'var(--text-secondary)',lineHeight:1.7,maxWidth:400,margin:'0 auto 24px'}}>
              Your application is complete. After submission, our admin team will review your credentials within 2–5 business days. Your profile will remain completely hidden until verification is successful.
            </p>
          </div>}

          {/* Navigation */}
          <div style={{display:'flex',justifyContent:'space-between',marginTop:28,paddingTop:20,borderTop:'1px solid var(--glass-border)'}}>
            {step>0?<button className="btn btn-ghost" onClick={()=>setStep(s=>s-1)}>← Previous</button>:<div/>}
            {step<3
              ? <button className="btn btn-primary btn-lg" onClick={()=>setStep(s=>s+1)} disabled={step===2&&(!docs.license||!docs.certification)}>Continue →</button>
              : <button className="btn btn-primary btn-lg" onClick={handleSubmit} disabled={loading}>
                  {loading?<><Spinner size={16}/> Submitting...</>:'🚀 Submit Application'}
                </button>
            }
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Doctor Home Dashboard ──
export function DoctorHome({ setPage }) {
  const { user } = useAuth()
  const { applications } = useDoctors()
  const myApp = applications.find(a => a.userId === user?.id || a.profile?.fullName === user?.name)
  const isVerified = myApp?.status === 'verified'

  return (
    <div className="page-pad">
      <div style={{marginBottom:28}}>
        <h1 className="page-title">Doctor Portal</h1>
        <p className="page-sub">Welcome, {user?.name}. Manage your profile, consultations, and patient messages.</p>
      </div>

      {!myApp && (
        <div className="card" style={{padding:32,textAlign:'center',border:'2px dashed var(--glass-border)'}}>
          <div style={{fontSize:48,marginBottom:16}}>📋</div>
          <h2 style={{fontSize:20,fontWeight:700,marginBottom:10}}>Complete Your Verification</h2>
          <p style={{color:'var(--text-secondary)',fontSize:14,lineHeight:1.7,maxWidth:420,margin:'0 auto 20px'}}>You haven't submitted a doctor application yet. Complete the verification process to appear on the platform and receive patient consultations.</p>
          <button className="btn btn-primary btn-lg" onClick={()=>setPage('doctor-onboarding')}>Start Verification Process</button>
        </div>
      )}

      {myApp?.status==='pending'&&(
        <div className="alert alert-warning" style={{marginBottom:20}}>
          ⏳ <strong>Application Under Review</strong> — Your credentials are being verified by our admin team. You'll be notified within 2–5 business days. Your profile is hidden until approved.
        </div>
      )}

      {myApp?.status==='rejected'&&(
        <div className="alert alert-error" style={{marginBottom:20,flexDirection:'column',gap:8}}>
          <div>❌ <strong>Application Rejected</strong></div>
          <div style={{fontSize:13}}>Reason: {myApp.rejectionReason}</div>
          <button className="btn btn-outline btn-sm" style={{width:'fit-content'}} onClick={()=>setPage('doctor-onboarding')}>Reapply with Updated Documents</button>
        </div>
      )}

      {isVerified&&(
        <div>
          <div className="grid-4" style={{marginBottom:24}}>
            {[
              {icon:'💬',value:'8', label:'Messages',    sub:'3 unread',      color:'#1DBDA6'},
              {icon:'⭐',value:'4.9',label:'Rating',     sub:'47 reviews',    color:'#E8C97A'},
              {icon:'👥',value:'156',label:'Consultations',sub:'This month',  color:'#A78BFA'},
              {icon:'✅',value:'Verified',label:'Status',sub:'Active profile',color:'#4ADE80'},
            ].map(s=>(
              <div key={s.label} className="card" style={{padding:18,borderLeft:`3px solid ${s.color}`}}>
                <div style={{fontSize:20,marginBottom:6}}>{s.icon}</div>
                <div style={{fontSize:22,fontWeight:700,fontFamily:'Syne,sans-serif',color:s.color}}>{s.value}</div>
                <div style={{fontSize:12,fontWeight:500,marginTop:3}}>{s.label}</div>
                <div style={{fontSize:11,color:'var(--text-tertiary)',marginTop:2}}>{s.sub}</div>
              </div>
            ))}
          </div>
          <div className="grid-2">
            <div className="card" style={{padding:24}}>
              <div style={{fontWeight:600,fontSize:15,marginBottom:14}}>Recent Messages</div>
              {[
                {from:'Sarah H.',  msg:"What does this FGFR2 variant mean for my daughter?",     time:'2h ago',unread:true},
                {from:'Parent_AE',msg:"Is Down syndrome genetic or can it recur in future pregnancies?",time:'5h ago',unread:true},
                {from:'Ahmed F.', msg:"Thank you for explaining the DNA report clearly.",           time:'1d ago',unread:false},
              ].map((m,i)=>(
                <div key={i} style={{display:'flex',gap:12,padding:'10px 0',borderBottom:i<2?'1px solid var(--glass-border)':'none',cursor:'pointer'}}>
                  <div style={{width:36,height:36,borderRadius:'50%',background:'rgba(29,189,166,.2)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:13,fontWeight:600,flexShrink:0,color:'var(--teal-light)'}}>{m.from[0]}</div>
                  <div style={{flex:1}}>
                    <div style={{display:'flex',justifyContent:'space-between',marginBottom:3}}>
                      <span style={{fontSize:13,fontWeight:m.unread?600:400}}>{m.from}</span>
                      <span style={{fontSize:11,color:'var(--text-tertiary)'}}>{m.time}</span>
                    </div>
                    <div style={{fontSize:12,color:'var(--text-secondary)',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{m.msg}</div>
                  </div>
                  {m.unread&&<div style={{width:8,height:8,borderRadius:'50%',background:'var(--teal)',flexShrink:0,marginTop:4}}/>}
                </div>
              ))}
              <button className="btn btn-outline btn-block btn-sm" style={{marginTop:14}} onClick={()=>setPage('doctor-messages')}>View All Messages</button>
            </div>
            <div className="card" style={{padding:24}}>
              <div style={{fontWeight:600,fontSize:15,marginBottom:14}}>My Verified Profile Preview</div>
              {myApp&&<DoctorProfileCard doctor={{...myApp.profile,doctorId:myApp.doctorId}} compact/>}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// ── Doctor Profile Card (reusable) ──
export function DoctorProfileCard({ doctor, compact=false, onBook }) {
  const [tab, setTab] = useState('about')
  if (!doctor) return null
  return (
    <div>
      <div style={{display:'flex',gap:14,marginBottom:16,alignItems:'flex-start'}}>
        <div style={{width:compact?48:64,height:compact?48:64,borderRadius:'50%',background:`${doctor.color||'#1DBDA6'}28`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:compact?16:20,fontWeight:700,color:doctor.color||'var(--teal)',fontFamily:'Syne,sans-serif',flexShrink:0}}>{doctor.initials}</div>
        <div style={{flex:1}}>
          <div style={{display:'flex',alignItems:'center',gap:8,flexWrap:'wrap',marginBottom:4}}>
            <div style={{fontWeight:700,fontSize:compact?14:17}}>{doctor.fullName}</div>
            <VerifiedBadge/>
          </div>
          <div style={{fontSize:12,color:doctor.color||'var(--teal)',fontWeight:500,marginBottom:2}}>{doctor.specialty}</div>
          <div style={{fontSize:11,color:'var(--text-tertiary)'}}>{doctor.hospital} · {doctor.country}</div>
          {doctor.rating&&<div style={{marginTop:6}}><StarRating rating={doctor.rating} count={doctor.reviewCount}/></div>}
        </div>
      </div>
      {!compact&&<>
        <div style={{display:'flex',flexWrap:'wrap',gap:6,marginBottom:14}}>
          <span className="tag tag-teal" style={{fontSize:10}}>🌍 {doctor.country}</span>
          <span className="tag tag-lavender" style={{fontSize:10}}>✦ {doctor.experience} yrs exp</span>
          <span style={{fontSize:11,color:doctor.availability?.includes('Today')?'var(--teal)':'var(--text-tertiary)'}}> 📅 {doctor.availability||'Contact for availability'}</span>
        </div>
        <div style={{fontSize:13,color:'var(--text-secondary)',marginBottom:14,lineHeight:1.55}}>
          {doctor.subspecialties?.join(' · ')}
        </div>
        {doctor.bio&&<div style={{fontSize:13,color:'var(--text-secondary)',lineHeight:1.7,marginBottom:16,padding:'12px 14px',background:'var(--glass)',borderRadius:10}}>{doctor.bio}</div>}
        <div style={{display:'flex',gap:8,flexWrap:'wrap',marginBottom:14}}>
          {doctor.languages?.map(l=><span key={l} className="tag tag-gold" style={{fontSize:10}}>{l}</span>)}
          {doctor.consultationTypes?.map(t=><span key={t} className="tag tag-teal" style={{fontSize:10}}>{t==='video'?'📹 Video':'💬 Chat'}</span>)}
          {doctor.responseTime&&<span style={{fontSize:11,color:'var(--text-secondary)'}}>⚡ {doctor.responseTime}</span>}
        </div>
        {onBook&&<div style={{display:'flex',gap:8}}>
          <button className="btn btn-primary" style={{flex:1,fontSize:12}} onClick={()=>onBook('video')}><IVideo/> Video Call</button>
          <button className="btn btn-outline" style={{flex:1,fontSize:12}} onClick={()=>onBook('chat')}><IChat/> Message</button>
        </div>}
      </>}
    </div>
  )
}

// ── Doctor Messages ──
export function DoctorMessages() {
  const [input, setInput] = useState('')
  const [active, setActive] = useState(0)
  const [chats, setChats] = useState([
    { id:0, patient:'Sarah H.', initials:'SH', lastMsg:'What does FGFR2 mean?', time:'2h ago', unread:true, messages:[
      {role:'patient',text:"Hello Dr. Al-Rashid. My daughter's DNA report mentions a pathogenic variant in FGFR2. What does this mean?",time:'2h ago'},
      {role:'doctor', text:"Thank you for reaching out. FGFR2 (Fibroblast Growth Factor Receptor 2) is a gene important for bone and tissue development. A pathogenic variant here can affect how bones — especially facial bones — develop. Could you share the full report so I can give you more specific guidance?",time:'1.5h ago'},
    ]},
    { id:1, patient:'Ahmed F.', initials:'AF', lastMsg:'Thank you doctor', time:'1d ago', unread:false, messages:[
      {role:'patient',text:"Doctor, my son was diagnosed with Down syndrome. Is this something that can happen again in future pregnancies?",time:'2d ago'},
      {role:'doctor', text:"This is an important question. For standard Trisomy 21, the recurrence risk is about 1% above the age-related baseline, but it depends on the exact type. I'd recommend a chromosome analysis of both parents to rule out a translocation type. Would you like to schedule a detailed consultation?",time:'2d ago'},
      {role:'patient',text:"Thank you doctor, that helps so much.",time:'1d ago'},
    ]},
  ])

  const activeChat = chats[active]
  const send = () => {
    if(!input.trim()) return
    setChats(prev=>prev.map((c,i)=>i===active?{...c,messages:[...c.messages,{role:'doctor',text:input,time:'Just now'}],lastMsg:input}:c))
    setInput('')
  }

  return (
    <div style={{padding:24,height:'calc(100vh - 57px)',display:'flex',flexDirection:'column'}}>
      <div style={{marginBottom:16}}>
        <h1 className="page-title" style={{fontSize:22}}>Patient Messages</h1>
        <p className="page-sub" style={{fontSize:13}}>Direct encrypted communication with your patients.</p>
      </div>
      <div style={{display:'flex',gap:16,flex:1,minHeight:0}}>
        {/* Conversation list */}
        <div style={{width:240,background:'var(--glass)',borderRadius:14,border:'1px solid var(--glass-border)',overflow:'hidden',display:'flex',flexDirection:'column',flexShrink:0}}>
          <div style={{padding:'12px 14px',borderBottom:'1px solid var(--glass-border)',fontSize:13,fontWeight:600}}>Conversations</div>
          <div style={{overflowY:'auto',flex:1}}>
            {chats.map((c,i)=>(
              <div key={c.id} onClick={()=>setActive(i)} style={{padding:'12px 14px',cursor:'pointer',background:active===i?'rgba(29,189,166,.12)':'transparent',borderLeft:`3px solid ${active===i?'var(--teal)':'transparent'}`,transition:'all .2s'}}>
                <div style={{display:'flex',justifyContent:'space-between',marginBottom:4}}>
                  <span style={{fontSize:13,fontWeight:600}}>{c.patient}</span>
                  <span style={{fontSize:11,color:'var(--text-tertiary)'}}>{c.time}</span>
                </div>
                <div style={{fontSize:12,color:'var(--text-secondary)',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{c.lastMsg}</div>
                {c.unread&&<div style={{width:7,height:7,borderRadius:'50%',background:'var(--teal)',marginTop:6}}/>}
              </div>
            ))}
          </div>
        </div>
        {/* Chat window */}
        <div style={{flex:1,display:'flex',flexDirection:'column',minHeight:0}}>
          <div style={{padding:'12px 16px',background:'var(--glass)',border:'1px solid var(--glass-border)',borderRadius:'14px 14px 0 0',display:'flex',alignItems:'center',gap:10}}>
            <div style={{width:36,height:36,borderRadius:'50%',background:'rgba(29,189,166,.2)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:13,fontWeight:600,color:'var(--teal-light)'}}>{activeChat.initials}</div>
            <div><div style={{fontWeight:600,fontSize:14}}>{activeChat.patient}</div><div style={{fontSize:11,color:'var(--teal)'}}>● Patient</div></div>
          </div>
          <div style={{flex:1,overflowY:'auto',padding:16,display:'flex',flexDirection:'column',gap:12,background:'rgba(0,0,0,.1)',border:'1px solid var(--glass-border)',borderTop:'none'}}>
            <Disclaimer context="chat"/>
            {activeChat.messages.map((m,i)=>(
              <div key={i} style={{display:'flex',flexDirection:m.role==='doctor'?'row-reverse':'row',gap:8}}>
                <div className={`chat-bubble ${m.role==='doctor'?'chat-user':'chat-doctor'}`}>{m.text}</div>
              </div>
            ))}
          </div>
          <div className="chat-input-bar" style={{borderRadius:'0 0 14px 14px',borderTop:'none'}}>
            <input className="chat-input" placeholder="Write a response..." value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==='Enter'&&send()}/>
            <button className="btn btn-primary btn-sm" onClick={send}>Send</button>
          </div>
        </div>
      </div>
    </div>
  )
}
