// src/pages/admin/AdminDashboard.jsx
import React, { useState } from 'react'
import { useDoctors } from '../../context/DoctorContext'
import { useStories } from '../../context/StoriesContext'
import { Spinner, EmptyState } from '../../components/shared/UIComponents'
import { ICheck, IClose, IFlag, IFile, IEye } from '../../components/Icons'

// ── Admin Home ──
export function AdminHome({ setPage }) {
  const { stats: dStats } = useDoctors()
  const { stats: sStats } = useStories()

  return (
    <div className="page-pad">
      <div style={{marginBottom:28}}>
        <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:6}}>
          <h1 className="page-title">Admin Control Panel</h1>
          <span className="tag tag-gold">⚡ Administrator</span>
        </div>
        <p className="page-sub">Manage doctor verifications, story approvals, users, and platform integrity.</p>
      </div>

      {/* Action required alerts */}
      {dStats.pending > 0 &&
        <div className="alert alert-warning" style={{cursor:'pointer'}} onClick={()=>setPage('admin-doctors')}>
          🩺 <strong>{dStats.pending} doctor application{dStats.pending>1?'s':''} awaiting review</strong> — Click to review now
        </div>
      }
      {sStats.pending > 0 &&
        <div className="alert alert-info" style={{cursor:'pointer'}} onClick={()=>setPage('admin-stories')}>
          📖 <strong>{sStats.pending} story submission{sStats.pending>1?'s':''} awaiting review</strong> — Click to review now
        </div>
      }

      {/* Stats */}
      <div className="grid-4" style={{marginBottom:28}}>
        {[
          {icon:'🩺',value:dStats.verified, label:'Verified Doctors', sub:'Active on platform', color:'#4ADE80'},
          {icon:'⏳',value:dStats.pending,  label:'Pending Review',   sub:'Awaiting approval', color:'#E8C97A'},
          {icon:'❌',value:dStats.rejected, label:'Rejected',         sub:'Not approved',       color:'#F48080'},
          {icon:'📖',value:sStats.approved, label:'Published Stories',sub:'Admin approved',      color:'#1DBDA6'},
        ].map(s=>(
          <div key={s.label} className="card" style={{padding:20,borderLeft:`3px solid ${s.color}`}}>
            <div style={{fontSize:22,marginBottom:8}}>{s.icon}</div>
            <div style={{fontSize:28,fontWeight:700,fontFamily:'Syne,sans-serif',color:s.color}}>{s.value}</div>
            <div style={{fontSize:13,fontWeight:500,marginTop:4}}>{s.label}</div>
            <div style={{fontSize:11,color:'var(--text-tertiary)',marginTop:2}}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="grid-2" style={{marginBottom:24}}>
        <div className="card" style={{padding:24}}>
          <div className="section-title" style={{marginBottom:16,fontSize:15}}>🔒 Anti-Fake Data Policy</div>
          {[
            '✅ No doctor appears publicly without full admin verification',
            '✅ All story submissions require admin review before publishing',
            '✅ Doctor credentials cross-checked with official registries',
            '✅ All admin actions are logged with timestamp and reviewer ID',
            '✅ Pending doctors are completely hidden from user-facing pages',
            '✅ Zero tolerance for fake, incomplete, or unverified profiles',
          ].map((p,i)=>(
            <div key={i} style={{fontSize:13,color:'var(--text-secondary)',padding:'6px 0',borderBottom:i<5?'1px solid var(--glass-border)':'none',lineHeight:1.5}}>{p}</div>
          ))}
        </div>
        <div className="card" style={{padding:24}}>
          <div className="section-title" style={{marginBottom:16,fontSize:15}}>⚡ Quick Admin Actions</div>
          <div style={{display:'flex',flexDirection:'column',gap:10}}>
            {[
              {label:'Review Doctor Applications', badge:dStats.pending, page:'admin-doctors', color:'var(--gold)'},
              {label:'Review Story Submissions',   badge:sStats.pending, page:'admin-stories', color:'var(--teal)'},
              {label:'Manage All Users',           badge:null,           page:'admin-users',   color:'var(--lavender)'},
              {label:'Platform Reports',           badge:null,           page:'admin-reports', color:'var(--pink)'},
            ].map(a=>(
              <div key={a.label} className="card card-static" style={{padding:'12px 16px',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'space-between'}} onClick={()=>setPage(a.page)}>
                <span style={{fontSize:13,fontWeight:500}}>{a.label}</span>
                <div style={{display:'flex',alignItems:'center',gap:8}}>
                  {a.badge>0&&<span style={{background:a.color,color:'var(--navy)',fontSize:11,fontWeight:700,padding:'2px 8px',borderRadius:10}}>{a.badge}</span>}
                  <span style={{color:'var(--text-tertiary)'}}>→</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Audit log */}
      <div className="card" style={{padding:24}}>
        <div className="section-title" style={{marginBottom:16,fontSize:15}}>📋 Recent Admin Actions Log</div>
        <table className="data-table">
          <thead><tr><th>Action</th><th>Target</th><th>Reviewer</th><th>Date</th><th>Status</th></tr></thead>
          <tbody>
            {[
              {action:'Doctor Approved', target:'Dr. Amal Al-Rashid', reviewer:'admin@anomix.ai', date:'2024-02-12', status:'verified'},
              {action:'Doctor Rejected', target:'Dr. Y. Al-Mutairi',  reviewer:'admin@anomix.ai', date:'2025-03-18', status:'rejected'},
              {action:'Story Approved',  target:'Finding Hope After...', reviewer:'admin@anomix.ai', date:'2024-03-06', status:'verified'},
            ].map((row,i)=>(
              <tr key={i}>
                <td style={{fontWeight:500}}>{row.action}</td>
                <td style={{color:'var(--text-secondary)'}}>{row.target}</td>
                <td style={{color:'var(--text-tertiary)',fontSize:12}}>{row.reviewer}</td>
                <td style={{color:'var(--text-tertiary)',fontSize:12}}>{row.date}</td>
                <td><span className={`tag tag-${row.status==='verified'?'verified':'rejected'}`}>{row.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// ── Doctor Approvals ──
export function AdminDoctorReview() {
  const { applications, approveDoctor, rejectDoctor, suspendDoctor, reinstateDoctor, loading, DOC_STATUS } = useDoctors()
  const [selected, setSelected] = useState(null)
  const [rejectReason, setRejectReason] = useState('')
  const [adminNotes, setAdminNotes] = useState('')
  const [activeTab, setActiveTab] = useState('pending')
  const [confirming, setConfirming] = useState(null)

  const tabApplications = applications.filter(a => a.status === activeTab)

  const handleApprove = async (id) => {
    await approveDoctor(id, adminNotes)
    setSelected(null); setAdminNotes(''); setConfirming(null)
  }
  const handleReject = async (id) => {
    if (!rejectReason.trim()) return
    await rejectDoctor(id, rejectReason)
    setSelected(null); setRejectReason(''); setConfirming(null)
  }

  if (selected) {
    const app = applications.find(a => a.id === selected)
    if (!app) return null
    const d = app.profile
    return (
      <div className="page-pad">
        <button className="btn btn-ghost btn-sm" style={{marginBottom:20}} onClick={()=>setSelected(null)}>← Back to Applications</button>
        <div style={{display:'flex',gap:24}}>
          <div style={{flex:2}}>
            <div style={{display:'flex',alignItems:'center',gap:14,marginBottom:24}}>
              <div style={{width:60,height:60,borderRadius:'50%',background:`${d.color}30`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:20,fontWeight:700,color:d.color,fontFamily:'Syne,sans-serif'}}>{d.initials}</div>
              <div>
                <h2 style={{fontSize:22,fontWeight:700}}>{d.fullName}</h2>
                <div style={{color:'var(--text-secondary)',fontSize:13}}>{d.specialty} · {d.hospital} · {d.country}</div>
                <div style={{marginTop:6}}><span className={`tag tag-${app.status==='verified'?'verified':app.status==='pending'?'pending':'rejected'}`}>{app.status.toUpperCase()}</span></div>
              </div>
            </div>

            <div className="grid-2" style={{marginBottom:20}}>
              {[
                ['Specialty',   d.specialty],
                ['Sub-specialties', d.subspecialties?.join(', ')],
                ['Hospital',    d.hospital],
                ['Country',     `${d.city}, ${d.country}`],
                ['Experience',  `${d.experience} years`],
                ['Languages',   d.languages?.join(', ')],
                ['Email',       d.professionalEmail],
                ['Consultations', d.consultationTypes?.join(', ')],
              ].map(([k,v])=>(
                <div key={k} className="card card-static" style={{padding:'12px 16px'}}>
                  <div style={{fontSize:11,color:'var(--text-tertiary)',marginBottom:3,textTransform:'uppercase',letterSpacing:'.6px'}}>{k}</div>
                  <div style={{fontSize:13,fontWeight:500}}>{v||'—'}</div>
                </div>
              ))}
            </div>

            {d.bio&&<div className="card card-static" style={{padding:20,marginBottom:20}}>
              <div style={{fontSize:11,color:'var(--text-tertiary)',marginBottom:8,textTransform:'uppercase',letterSpacing:'.6px'}}>Professional Bio</div>
              <div style={{fontSize:14,color:'var(--text-secondary)',lineHeight:1.7}}>{d.bio}</div>
            </div>}
          </div>

          <div style={{flex:1}}>
            {/* Document Status */}
            <div className="card card-static" style={{padding:20,marginBottom:16}}>
              <div style={{fontWeight:600,fontSize:14,marginBottom:14}}>📄 Submitted Documents</div>
              {Object.entries(app.documents).map(([key,doc])=>(
                <div key={key} style={{display:'flex',alignItems:'center',gap:10,padding:'10px 0',borderBottom:'1px solid var(--glass-border)'}}>
                  <div style={{width:32,height:32,borderRadius:8,background:'var(--glass)',display:'flex',alignItems:'center',justifyContent:'center'}}><IFile/></div>
                  <div style={{flex:1}}>
                    <div style={{fontSize:13,fontWeight:500,textTransform:'capitalize'}}>{key === 'id' ? 'ID Document' : key === 'license' ? 'Medical License' : 'Certification'}</div>
                    <div style={{fontSize:11,color:'var(--text-tertiary)'}}>{doc.name || 'Not uploaded'}</div>
                  </div>
                  <span className={`tag ${doc.uploaded?doc.verified?'tag-verified':'tag-pending':'tag-rejected'}`} style={{fontSize:10}}>
                    {doc.uploaded ? doc.verified ? '✓ Verified' : 'Uploaded' : '✗ Missing'}
                  </span>
                </div>
              ))}
              {!app.documents.license.uploaded&&<div className="alert alert-error" style={{marginTop:12}}>⚠️ Medical license is required and has not been uploaded.</div>}
            </div>

            {/* Admin Notes */}
            <div className="card card-static" style={{padding:20,marginBottom:16}}>
              <div style={{fontWeight:600,fontSize:14,marginBottom:10}}>📝 Admin Notes</div>
              {app.adminNotes&&<div style={{fontSize:13,color:'var(--text-secondary)',marginBottom:12,padding:'10px 12px',background:'var(--glass)',borderRadius:8,lineHeight:1.6}}>{app.adminNotes}</div>}
              {app.status === DOC_STATUS.PENDING && <>
                <textarea className="form-input" style={{width:'100%',minHeight:80,resize:'vertical'}} placeholder="Add verification notes (visible in audit log)..." value={adminNotes} onChange={e=>setAdminNotes(e.target.value)}/>
              </>}
              {app.rejectionReason&&<div className="alert alert-error" style={{marginTop:10}}>Rejection reason: {app.rejectionReason}</div>}
            </div>

            {/* Actions */}
            {app.status === DOC_STATUS.PENDING && (
              <div style={{display:'flex',flexDirection:'column',gap:10}}>
                {!app.documents.license.uploaded&&<div style={{fontSize:12,color:'var(--red)',textAlign:'center',marginBottom:4}}>⚠️ Cannot approve — medical license not uploaded</div>}
                <button className="btn btn-success btn-block" disabled={loading||!app.documents.license.uploaded} onClick={()=>setConfirming('approve')}>
                  {loading?<Spinner size={16}/>:<><ICheck/> Approve & Verify Doctor</>}
                </button>
                <textarea className="form-input" style={{width:'100%',minHeight:70,resize:'vertical'}} placeholder="Rejection reason (required to reject)..." value={rejectReason} onChange={e=>setRejectReason(e.target.value)}/>
                <button className="btn btn-danger btn-block" disabled={loading||!rejectReason.trim()} onClick={()=>handleReject(app.id)}>
                  {loading?<Spinner size={16}/>:<><IClose/> Reject Application</>}
                </button>
              </div>
            )}
            {app.status === DOC_STATUS.VERIFIED && (
              <button className="btn btn-danger btn-block" onClick={()=>suspendDoctor(app.id)}>Suspend Doctor</button>
            )}
            {app.status === DOC_STATUS.SUSPENDED && (
              <button className="btn btn-success btn-block" onClick={()=>reinstateDoctor(app.id)}>Reinstate Doctor</button>
            )}

            {confirming === 'approve' && (
              <div className="alert alert-warning" style={{flexDirection:'column',gap:10,marginTop:10}}>
                <div style={{fontWeight:600}}>Confirm Approval</div>
                <div style={{fontSize:13}}>This will make <strong>{d.fullName}</strong> visible to all users with a Verified badge. Have you confirmed their credentials?</div>
                <div style={{display:'flex',gap:8}}>
                  <button className="btn btn-success btn-sm" onClick={()=>handleApprove(app.id)} disabled={loading}>Yes, Approve</button>
                  <button className="btn btn-ghost btn-sm" onClick={()=>setConfirming(null)}>Cancel</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="page-pad">
      <div style={{marginBottom:24}}>
        <h1 className="page-title">Doctor Verification Queue</h1>
        <p className="page-sub">Review, approve, or reject doctor applications. Only approved doctors appear on the platform.</p>
      </div>

      <div className="tab-bar" style={{marginBottom:24,width:'fit-content'}}>
        {[
          {k:'pending',  l:'Pending Review', count: applications.filter(a=>a.status==='pending').length},
          {k:'verified', l:'Verified',       count: applications.filter(a=>a.status==='verified').length},
          {k:'rejected', l:'Rejected',       count: applications.filter(a=>a.status==='rejected').length},
          {k:'suspended',l:'Suspended',      count: applications.filter(a=>a.status==='suspended').length},
        ].map(t=>(
          <div key={t.k} className={`tab ${activeTab===t.k?'active':''}`} onClick={()=>setActiveTab(t.k)} style={{display:'flex',alignItems:'center',gap:6}}>
            {t.l}
            {t.count>0&&<span style={{background:activeTab===t.k?'rgba(255,255,255,.3)':'var(--glass)',padding:'1px 6px',borderRadius:10,fontSize:10,fontWeight:700}}>{t.count}</span>}
          </div>
        ))}
      </div>

      {tabApplications.length === 0 ? (
        <EmptyState icon={activeTab==='pending'?'⏳':'✅'} title={`No ${activeTab} applications`} description={activeTab==='pending'?'All applications have been reviewed.':'Doctor applications will appear here.'}/>
      ) : (
        <div style={{display:'flex',flexDirection:'column',gap:14}}>
          {tabApplications.map(app=>{
            const d = app.profile
            const docsOk = app.documents.license.uploaded && app.documents.certification.uploaded
            return (
              <div key={app.id} className="card card-static" style={{padding:22,cursor:'pointer',...( app.status==='pending'?{borderColor:'rgba(232,201,122,.2)'}:{})}} onClick={()=>setSelected(app.id)}>
                <div style={{display:'flex',alignItems:'center',gap:16}}>
                  <div style={{width:48,height:48,borderRadius:'50%',background:`${d.color}28`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:16,fontWeight:700,color:d.color,fontFamily:'Syne,sans-serif',flexShrink:0}}>{d.initials}</div>
                  <div style={{flex:1}}>
                    <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:4}}>
                      <div style={{fontWeight:600,fontSize:15}}>{d.fullName}</div>
                      <span className={`tag tag-${app.status==='verified'?'verified':app.status==='pending'?'pending':'rejected'}`} style={{fontSize:10}}>{app.status.toUpperCase()}</span>
                      {!docsOk&&<span className="tag tag-high" style={{fontSize:10}}>⚠️ Docs Incomplete</span>}
                    </div>
                    <div style={{fontSize:12,color:'var(--text-secondary)'}}>{d.specialty} · {d.hospital} · {d.country}</div>
                    <div style={{fontSize:11,color:'var(--text-tertiary)',marginTop:3}}>Submitted: {app.submittedAt} {app.reviewedAt&&`· Reviewed: ${app.reviewedAt}`}</div>
                  </div>
                  <div style={{display:'flex',gap:8,alignItems:'center'}}>
                    <div style={{fontSize:11,color:'var(--text-tertiary)',textAlign:'right'}}>
                      <div>License: <span style={{color:app.documents.license.uploaded?'#4ADE80':'#F48080'}}>{app.documents.license.uploaded?'✓':'✗'}</span></div>
                      <div>Cert: <span style={{color:app.documents.certification.uploaded?'#4ADE80':'#F48080'}}>{app.documents.certification.uploaded?'✓':'✗'}</span></div>
                    </div>
                    <button className="btn btn-ghost btn-sm" onClick={e=>{e.stopPropagation();setSelected(app.id)}}><IEye/> Review</button>
                  </div>
                </div>
                {app.rejectionReason&&<div style={{marginTop:12,padding:'8px 12px',background:'rgba(244,128,128,.08)',border:'1px solid rgba(244,128,128,.2)',borderRadius:8,fontSize:12,color:'#F48080'}}>Rejection reason: {app.rejectionReason}</div>}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

// ── Admin Story Review ──
export function AdminStoryReview() {
  const { allStories, approveStory, rejectStory, STORY_STATUS } = useStories()
  const [activeTab, setActiveTab] = useState('pending')
  const [selected, setSelected] = useState(null)
  const [rejectReason, setRejectReason] = useState('')

  const tabStories = allStories.filter(s => s.status === activeTab)

  if (selected) {
    const story = allStories.find(s => s.id === selected)
    if (!story) return null
    return (
      <div className="page-pad">
        <button className="btn btn-ghost btn-sm" style={{marginBottom:20}} onClick={()=>setSelected(null)}>← Back to Stories</button>
        <div className="grid-2">
          <div>
            <div className="card card-static" style={{padding:24,marginBottom:16}}>
              <div style={{display:'flex',gap:12,alignItems:'center',marginBottom:16}}>
                <span style={{fontSize:40}}>{story.story.emoji||'💛'}</span>
                <div>
                  <h2 style={{fontSize:18,fontWeight:700}}>{story.story.title}</h2>
                  <div style={{fontSize:12,color:'var(--text-secondary)',marginTop:3}}>{story.story.condition} · {story.story.country}</div>
                </div>
              </div>
              {[
                ['Condition', story.story.condition],
                ['Submitter', `${story.submitterName} (${story.submitterType})`],
                ['Consent Given', story.consentGiven?'✅ Yes':'❌ No'],
                ['Submitted', story.submittedAt],
              ].map(([k,v])=>(
                <div key={k} style={{display:'flex',justifyContent:'space-between',padding:'8px 0',borderBottom:'1px solid var(--glass-border)',fontSize:13}}>
                  <span style={{color:'var(--text-tertiary)'}}>{k}</span>
                  <span style={{fontWeight:500}}>{v}</span>
                </div>
              ))}
            </div>
            {story.status===STORY_STATUS.PENDING&&(
              <div className="card card-static" style={{padding:20}}>
                <div style={{fontWeight:600,fontSize:14,marginBottom:12}}>Admin Decision</div>
                <button className="btn btn-success btn-block" style={{marginBottom:10}} onClick={()=>{approveStory(story.id);setSelected(null)}}>✅ Approve & Publish Story</button>
                <textarea className="form-input" style={{width:'100%',minHeight:70,resize:'vertical',marginBottom:8}} placeholder="Rejection reason (required)..." value={rejectReason} onChange={e=>setRejectReason(e.target.value)}/>
                <button className="btn btn-danger btn-block" disabled={!rejectReason.trim()} onClick={()=>{rejectStory(story.id,rejectReason);setSelected(null)}}>❌ Reject Story</button>
              </div>
            )}
          </div>
          <div>
            <div className="card card-static" style={{padding:24}}>
              <div style={{fontWeight:600,fontSize:14,marginBottom:14}}>Story Content Preview</div>
              {[
                {title:'Initial Diagnosis',  text:story.story.diagnosis},
                {title:'Challenges Faced',   text:story.story.challenges},
                {title:'Treatment Journey',  text:story.story.treatment},
                {title:'Outcome',            text:story.story.outcome},
                {title:'Message to Families',text:story.story.emotionalMessage},
              ].map(s=>(
                <div key={s.title} style={{marginBottom:16}}>
                  <div style={{fontSize:11,color:'var(--teal)',fontWeight:600,marginBottom:5,textTransform:'uppercase',letterSpacing:'.5px'}}>{s.title}</div>
                  <div style={{fontSize:13,color:'var(--text-secondary)',lineHeight:1.7}}>{s.text||'—'}</div>
                  <div style={{height:1,background:'var(--glass-border)',marginTop:12}}/>
                </div>
              ))}
              <div style={{display:'flex',flexWrap:'wrap',gap:6,marginTop:8}}>
                {story.story.tags?.map(t=><span key={t} className="tag tag-teal" style={{fontSize:10}}>{t}</span>)}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="page-pad">
      <div style={{marginBottom:24}}>
        <h1 className="page-title">Story Review Queue</h1>
        <p className="page-sub">All submitted stories must pass admin review before being published. Zero fake stories allowed.</p>
      </div>
      <div style={{background:'rgba(29,189,166,.08)',border:'1px solid rgba(29,189,166,.2)',borderRadius:12,padding:'14px 18px',marginBottom:24,fontSize:13,color:'var(--text-secondary)'}}>
        <strong style={{color:'var(--teal-light)'}}>🔒 Editorial Policy:</strong> Only stories from verified users with explicit consent are published. All submissions are manually reviewed for medical accuracy, privacy compliance, and authenticity before appearing publicly.
      </div>
      <div className="tab-bar" style={{marginBottom:24,width:'fit-content'}}>
        {[{k:'pending',l:'Pending'},{k:'approved',l:'Published'},{k:'rejected',l:'Rejected'}].map(t=>(
          <div key={t.k} className={`tab ${activeTab===t.k?'active':''}`} onClick={()=>setActiveTab(t.k)}>{t.l} ({allStories.filter(s=>s.status===t.k).length})</div>
        ))}
      </div>
      {tabStories.length===0 ? <EmptyState icon="📖" title="No stories in this category" description="Submitted stories will appear here for review."/> : (
        <div style={{display:'flex',flexDirection:'column',gap:14}}>
          {tabStories.map(s=>(
            <div key={s.id} className="card card-static" style={{padding:20,cursor:'pointer'}} onClick={()=>setSelected(s.id)}>
              <div style={{display:'flex',gap:16,alignItems:'center'}}>
                <span style={{fontSize:32,flexShrink:0}}>{s.story.emoji||'💛'}</span>
                <div style={{flex:1}}>
                  <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:4}}>
                    <div style={{fontWeight:600}}>{s.story.title}</div>
                    <span className={`tag tag-${s.status==='approved'?'verified':s.status==='pending'?'pending':'rejected'}`} style={{fontSize:10}}>{s.status.toUpperCase()}</span>
                    {!s.consentGiven&&<span className="tag tag-high" style={{fontSize:10}}>⚠️ No Consent</span>}
                  </div>
                  <div style={{fontSize:12,color:'var(--text-secondary)'}}>{s.story.condition} · {s.story.country} · By: {s.submitterName}</div>
                  <div style={{fontSize:11,color:'var(--text-tertiary)',marginTop:3}}>Submitted: {s.submittedAt}</div>
                </div>
                <button className="btn btn-ghost btn-sm"><IEye/> Review</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
