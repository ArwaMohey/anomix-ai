// src/pages/parent/DoctorsPage.jsx
import React, { useState } from 'react'
import { useDoctors } from '../../context/DoctorContext'
import { VerifiedBadge, StarRating, EmptyState, Disclaimer } from '../../components/shared/UIComponents'
import { IVideo, IChat, IShield } from '../../components/Icons'

export function DoctorsPage({ setPage }) {
  const { verifiedDoctors } = useDoctors()
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)

  const filtered = verifiedDoctors.filter(d =>
    (filter === 'All' || d.country === filter || d.specialty.includes(filter)) &&
    (!search || d.fullName.toLowerCase().includes(search.toLowerCase()) || d.specialty.toLowerCase().includes(search.toLowerCase()))
  )

  if (selected) {
    const d = selected
    return (
      <div className="page-pad">
        <button className="btn btn-ghost btn-sm" style={{ marginBottom: 22 }} onClick={() => setSelected(null)}>← Back to Specialists</button>
        <Disclaimer context="general"/>
        <div style={{ display: 'flex', gap: 28 }}>
          <div style={{ flex: 2 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 20, marginBottom: 24 }}>
              <div style={{ width: 80, height: 80, borderRadius: '50%', background: `${d.color}28`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, fontWeight: 700, color: d.color, fontFamily: 'Syne,sans-serif', flexShrink: 0 }}>{d.initials}</div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 6 }}>
                  <h1 style={{ fontSize: 24, fontWeight: 800 }}>{d.fullName}</h1>
                  <VerifiedBadge/>
                </div>
                <div style={{ fontSize: 14, color: d.color, fontWeight: 600, marginBottom: 4 }}>{d.specialty}</div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{d.hospital} · {d.city}, {d.country}</div>
                {d.rating && <div style={{ marginTop: 8 }}><StarRating rating={d.rating} count={d.reviewCount}/></div>}
              </div>
            </div>

            {/* Credentials verified banner */}
            <div style={{ background: 'rgba(74,222,128,.08)', border: '1px solid rgba(74,222,128,.22)', borderRadius: 12, padding: '14px 18px', marginBottom: 20, display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <IShield/>
              <div>
                <div style={{ fontWeight: 600, fontSize: 13, color: '#4ADE80', marginBottom: 3 }}>Credentials Verified by Anomix AI Admin Team</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6 }}>This doctor's medical license, specialization certificates, and hospital affiliation have been manually reviewed and confirmed. Their profile was only published after full verification.</div>
              </div>
            </div>

            {/* Bio */}
            {d.bio && (
              <div className="card" style={{ padding: 20, marginBottom: 16 }}>
                <div style={{ fontWeight: 600, marginBottom: 10, fontSize: 14 }}>About Dr. {d.fullName.split(' ').pop()}</div>
                <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.75 }}>{d.bio}</p>
              </div>
            )}

            {/* Details grid */}
            <div className="grid-2" style={{ marginBottom: 16 }}>
              {[
                ['Specialty', d.specialty],
                ['Sub-specialties', d.subspecialties?.join(', ') || '—'],
                ['Hospital', d.hospital],
                ['Location', `${d.city}, ${d.country}`],
                ['Experience', `${d.experience} years`],
                ['Languages', d.languages?.join(', ')],
                ['Availability', d.availability || '—'],
                ['Response Time', d.responseTime || '—'],
              ].map(([k, v]) => (
                <div key={k} className="card card-static" style={{ padding: '12px 16px' }}>
                  <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginBottom: 3, textTransform: 'uppercase', letterSpacing: '.6px' }}>{k}</div>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{v}</div>
                </div>
              ))}
            </div>

            {/* Consultation types */}
            <div className="card" style={{ padding: 20 }}>
              <div style={{ fontWeight: 600, marginBottom: 14, fontSize: 14 }}>Consultation Options</div>
              <div style={{ display: 'flex', gap: 12 }}>
                {d.consultationTypes?.includes('video') && (
                  <div style={{ flex: 1, padding: 16, background: 'rgba(29,189,166,.08)', border: '1px solid rgba(29,189,166,.2)', borderRadius: 12, textAlign: 'center' }}>
                    <div style={{ fontSize: 28, marginBottom: 8 }}>📹</div>
                    <div style={{ fontWeight: 600, marginBottom: 4 }}>Video Call</div>
                    <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Face-to-face consultation</div>
                    <button className="btn btn-primary btn-sm" style={{ marginTop: 12, width: '100%' }} onClick={() => alert('In production: opens video booking calendar')}>Book Video Call</button>
                  </div>
                )}
                {d.consultationTypes?.includes('chat') && (
                  <div style={{ flex: 1, padding: 16, background: 'rgba(167,139,250,.08)', border: '1px solid rgba(167,139,250,.2)', borderRadius: 12, textAlign: 'center' }}>
                    <div style={{ fontSize: 28, marginBottom: 8 }}>💬</div>
                    <div style={{ fontWeight: 600, marginBottom: 4 }}>Text Chat</div>
                    <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Async messaging</div>
                    <button className="btn btn-lavender btn-sm" style={{ marginTop: 12, width: '100%' }} onClick={() => alert('In production: opens secure messaging')}>Send Message</button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="card" style={{ padding: 20 }}>
              <div style={{ fontWeight: 600, marginBottom: 14, fontSize: 14 }}>🗓️ Next Available Slot</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--teal-light)', marginBottom: 8 }}>{d.nextSlot || 'Contact for availability'}</div>
              <button className="btn btn-primary btn-block" style={{ marginBottom: 8 }} onClick={() => alert('In production: opens booking flow')}>Book Appointment</button>
              <div style={{ fontSize: 11, color: 'var(--text-tertiary)', textAlign: 'center' }}>No upfront payment required to enquire</div>
            </div>

            <div className="card" style={{ padding: 20 }}>
              <div style={{ fontWeight: 600, marginBottom: 12, fontSize: 14 }}>✅ Verification Details</div>
              {[
                { label: 'Medical License', verified: true },
                { label: 'Specialization Cert.', verified: true },
                { label: 'Hospital Affiliation', verified: true },
                { label: 'Identity Confirmed', verified: true },
              ].map(v => (
                <div key={v.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 0', borderBottom: '1px solid var(--glass-border)', fontSize: 13 }}>
                  <span style={{ color: 'var(--text-secondary)' }}>{v.label}</span>
                  <span style={{ color: '#4ADE80', fontWeight: 600 }}>✓ Verified</span>
                </div>
              ))}
            </div>

            <div className="card" style={{ padding: 16, background: 'rgba(29,189,166,.07)', border: '1px solid rgba(29,189,166,.2)' }}>
              <div style={{ fontWeight: 600, fontSize: 12, color: 'var(--teal)', marginBottom: 6 }}>🔒 Your Privacy</div>
              <div style={{ fontSize: 11, color: 'var(--text-secondary)', lineHeight: 1.65 }}>All communications are end-to-end encrypted. Medical reports shared in chat are accessible only to you and this doctor.</div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="page-pad">
      <div style={{ marginBottom: 24 }}>
        <h1 className="page-title">Find Your Specialist</h1>
        <p className="page-sub">Every doctor listed here has been personally verified by our admin team. Zero fake or unverified profiles.</p>
      </div>

      {/* Trust banner */}
      <div style={{ background: 'rgba(74,222,128,.07)', border: '1px solid rgba(74,222,128,.2)', borderRadius: 12, padding: '14px 18px', marginBottom: 24, display: 'flex', gap: 12, alignItems: 'center' }}>
        <IShield/>
        <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
          <strong style={{ color: '#4ADE80' }}>100% Verified Specialists</strong> — Every doctor on this page has undergone manual credential verification including license check, hospital affiliation confirmation, and identity validation. No unverified profiles are shown.
        </div>
      </div>

      {verifiedDoctors.length === 0 ? (
        /* Fallback - no verified doctors yet */
        <div style={{ textAlign: 'center', padding: '80px 20px' }}>
          <div style={{ fontSize: 64, marginBottom: 20 }}>🩺</div>
          <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 12 }}>Verified Specialists Coming Soon</h2>
          <p style={{ fontSize: 15, color: 'var(--text-secondary)', maxWidth: 500, margin: '0 auto 28px', lineHeight: 1.75 }}>
            Our admin team is currently reviewing doctor applications. We only list doctors after thorough credential verification. No fake or placeholder profiles are shown.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <div style={{ padding: '16px 20px', background: 'var(--glass)', border: '1px solid var(--glass-border)', borderRadius: 12, textAlign: 'center', minWidth: 160 }}>
              <div style={{ fontSize: 24, marginBottom: 6 }}>⏳</div>
              <div style={{ fontWeight: 600, marginBottom: 4, fontSize: 14 }}>Applications Pending</div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Under admin review</div>
            </div>
            <div style={{ padding: '16px 20px', background: 'var(--glass)', border: '1px solid var(--glass-border)', borderRadius: 12, textAlign: 'center', minWidth: 160 }}>
              <div style={{ fontSize: 24, marginBottom: 6 }}>🔒</div>
              <div style={{ fontWeight: 600, marginBottom: 4, fontSize: 14 }}>Zero Fake Profiles</div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Our strict policy</div>
            </div>
          </div>
          <div style={{ marginTop: 28 }}>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 14 }}>In the meantime, you can use our AI assistant for immediate guidance.</p>
            <button className="btn btn-primary btn-lg" onClick={() => setPage('chat')}>Chat with AI Assistant</button>
          </div>
        </div>
      ) : (
        <>
          {/* Filters */}
          <div style={{ display: 'flex', gap: 12, marginBottom: 28, flexWrap: 'wrap', alignItems: 'center' }}>
            <input className="topbar-search" style={{ flex: 1, maxWidth: 360 }} placeholder="Search by name, specialty, condition..." value={search} onChange={e => setSearch(e.target.value)}/>
            {['All', 'Egypt', 'USA', 'Saudi Arabia', 'Qatar', 'Germany', 'UAE'].map(f => (
              <button key={f} className={`btn ${filter === f ? 'btn-primary' : 'btn-ghost'} btn-sm`} onClick={() => setFilter(f)}>{f}</button>
            ))}
          </div>

          <div style={{ fontSize: 13, color: 'var(--text-tertiary)', marginBottom: 16 }}>{filtered.length} verified specialist{filtered.length !== 1 ? 's' : ''} available</div>

          {filtered.length === 0 ? (
            <EmptyState icon="🔍" title="No specialists match your search" description="Try different keywords or remove the country filter."/>
          ) : (
            <div className="grid-3">
              {filtered.map((d) => (
                <div key={d.doctorId} className="card" style={{ padding: 22, cursor: 'pointer' }} onClick={() => setSelected(d)}>
                  <div style={{ display: 'flex', gap: 14, marginBottom: 14 }}>
                    <div style={{ width: 56, height: 56, borderRadius: '50%', background: `${d.color}28`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 700, color: d.color, fontFamily: 'Syne,sans-serif', flexShrink: 0 }}>{d.initials}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginBottom: 2 }}>
                        <div style={{ fontWeight: 600, fontSize: 14 }}>{d.fullName}</div>
                      </div>
                      <VerifiedBadge/>
                      <div style={{ fontSize: 12, color: d.color, fontWeight: 500, marginTop: 3 }}>{d.specialty}</div>
                      <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginTop: 1 }}>{d.hospital}</div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
                    <span className="tag tag-teal" style={{ fontSize: 10 }}>🌍 {d.country}</span>
                    <span className="tag tag-lavender" style={{ fontSize: 10 }}>✦ {d.experience} yrs</span>
                    {d.availability && <span style={{ fontSize: 11, color: d.availability.includes('Today') ? 'var(--teal)' : 'var(--text-tertiary)' }}>📅 {d.availability}</span>}
                  </div>

                  <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 14, lineHeight: 1.55 }}>
                    {d.subspecialties?.slice(0, 2).join(' · ')}{d.subspecialties?.length > 2 ? ' +more' : ''}
                  </div>

                  {d.rating && <div style={{ marginBottom: 14 }}><StarRating rating={d.rating} count={d.reviewCount} size={12}/></div>}

                  <div style={{ display: 'flex', gap: 8 }}>
                    {d.consultationTypes?.includes('video') && (
                      <button className="btn btn-primary" style={{ flex: 1, fontSize: 12, padding: 8 }} onClick={e => { e.stopPropagation(); setSelected(d) }}>
                        <IVideo/> Video Call
                      </button>
                    )}
                    {d.consultationTypes?.includes('chat') && (
                      <button className="btn btn-ghost" style={{ padding: '8px 14px', fontSize: 12 }} onClick={e => { e.stopPropagation(); setSelected(d) }}>
                        <IChat/> Message
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}
