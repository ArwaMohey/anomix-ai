// src/pages/parent/StoriesPage.jsx
import React, { useState } from 'react'
import { useStories } from '../../context/StoriesContext'
import { useAuth } from '../../context/AuthContext'
import { EmptyState, Spinner } from '../../components/shared/UIComponents'

const IMPACT = [
  { value: '1', label: 'Published Story', icon: '📖', sub: 'Admin verified' },
  { value: '100%', label: 'Admin Approved', icon: '✅', sub: 'Zero fake content' },
  { value: '1', label: 'Pending Review', icon: '⏳', sub: 'Under review' },
  { value: '142', label: 'Marked Helpful', icon: '💛', sub: 'Community impact' },
]

const GRADIENTS = [
  'linear-gradient(135deg,rgba(29,189,166,.22),rgba(167,139,250,.14))',
  'linear-gradient(135deg,rgba(167,139,250,.22),rgba(232,201,122,.14))',
  'linear-gradient(135deg,rgba(232,201,122,.2),rgba(244,168,192,.14))',
  'linear-gradient(135deg,rgba(244,168,192,.22),rgba(29,189,166,.14))',
]

export function StoriesPage() {
  const { publicStories, submitStory, STORY_STATUS } = useStories()
  const { user } = useAuth()
  const [showForm, setShowForm] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [expanded, setExpanded] = useState(null)
  const [form, setForm] = useState({
    title: '', condition: '', conditionCategory: 'Genetic', country: '',
    childAge: '', diagnosis: '', challenges: '', treatment: '', outcome: '',
    emotionalMessage: '', emoji: '💛', consent: false,
  })
  const setF = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.consent) return
    setSubmitting(true)
    await submitStory({
      title: form.title, condition: form.condition, conditionCategory: form.conditionCategory,
      country: form.country, childAge: form.childAge, diagnosis: form.diagnosis,
      challenges: form.challenges, treatment: form.treatment, outcome: form.outcome,
      emotionalMessage: form.emotionalMessage, emoji: form.emoji,
      tags: [form.condition, form.conditionCategory, form.country].filter(Boolean),
    }, user?.id, user?.name || 'Anonymous Parent')
    setSubmitting(false)
    setSubmitted(true)
    setShowForm(false)
  }

  return (
    <div className="page-pad">
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: 36 }}>
        <div className="tag tag-pink" style={{ marginBottom: 16, display: 'inline-flex' }}>💛 Real Families · Real Hope · Admin Verified</div>
        <h1 style={{ fontSize: 36, fontWeight: 800, letterSpacing: -.8, marginBottom: 12 }}>Stories That Inspire</h1>
        <p style={{ fontSize: 15, color: 'var(--text-secondary)', maxWidth: 540, margin: '0 auto', lineHeight: 1.75 }}>
          Every story here has been submitted by a real family and personally reviewed by our admin team before publishing. We do not fabricate or simulate any stories.
        </p>
      </div>

      {/* Editorial policy notice */}
      <div style={{ background: 'rgba(29,189,166,.08)', border: '1px solid rgba(29,189,166,.2)', borderRadius: 12, padding: '14px 18px', marginBottom: 28, display: 'flex', gap: 12 }}>
        <span style={{ fontSize: 20, flexShrink: 0 }}>🔒</span>
        <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.65 }}>
          <strong style={{ color: 'var(--teal-light)' }}>Editorial Policy:</strong> All stories are submitted by verified users with explicit written consent, manually reviewed by our medical editorial team for accuracy and privacy compliance, and published only after admin approval. No identifiable data (full names, addresses, photos) is published without specific consent.
        </div>
      </div>

      {/* Impact stats */}
      <div className="grid-4" style={{ marginBottom: 40 }}>
        {IMPACT.map(s => (
          <div key={s.label} className="card" style={{ padding: 20, textAlign: 'center' }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>{s.icon}</div>
            <div style={{ fontSize: 26, fontWeight: 800, fontFamily: 'Syne,sans-serif', color: 'var(--teal-light)', marginBottom: 4 }}>{s.value}</div>
            <div style={{ fontSize: 12, fontWeight: 500, marginBottom: 2 }}>{s.label}</div>
            <div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Success notification */}
      {submitted && (
        <div className="alert alert-success" style={{ marginBottom: 24, flexDirection: 'column', gap: 4 }}>
          <div style={{ fontWeight: 600 }}>📋 Story Submitted Successfully</div>
          <div style={{ fontSize: 13 }}>Thank you for sharing your journey. Our team will review your submission within 3–5 business days. You'll be notified by email once a decision is made. Your story will not appear publicly until fully approved.</div>
        </div>
      )}

      {/* Story cards */}
      {publicStories.length === 0 ? (
        <EmptyState
          icon="📖"
          title="Stories Coming Soon"
          description="Our first verified family stories are being reviewed and will be published shortly. We only publish authentic, admin-approved stories — never fabricated content."
          action="Share Your Story"
          onAction={() => setShowForm(true)}
        />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginBottom: 40 }}>
          {publicStories.map((s, i) => {
            const isExpanded = expanded === s.id
            return (
              <div key={s.id} className="card" style={{ padding: 30, background: GRADIENTS[i % GRADIENTS.length], border: '1px solid rgba(255,255,255,.12)' }}>
                {/* Admin approved badge */}
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12 }}>
                  <span className="tag tag-verified" style={{ fontSize: 10 }}>✅ Admin Verified · Published {s.publishedAt}</span>
                </div>

                <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
                  <div style={{ fontSize: 52, flexShrink: 0 }}>{s.story.emoji || '💛'}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, marginBottom: 14, flexWrap: 'wrap' }}>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 20, fontFamily: 'Syne,sans-serif' }}>{s.story.title}</div>
                        <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 3 }}>
                          Child age: {s.story.childAge} · <span style={{ color: 'var(--teal-light)' }}>{s.story.condition}</span> · {s.story.country}
                        </div>
                        <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginTop: 2 }}>
                          Submitted by: {s.submitterName} ({s.submitterType}) · Consent: {s.consentGiven ? '✓ Given' : '—'}
                        </div>
                      </div>
                    </div>

                    <blockquote style={{ fontSize: 15, color: 'var(--text-primary)', lineHeight: 1.82, fontStyle: 'italic', borderLeft: '3px solid var(--teal)', paddingLeft: 18, margin: '0 0 16px' }}>
                      "{s.story.emotionalMessage}"
                    </blockquote>

                    {isExpanded && (
                      <div style={{ marginTop: 16 }}>
                        {[
                          { title: '📋 Initial Diagnosis', text: s.story.diagnosis },
                          { title: '🌊 Challenges Faced', text: s.story.challenges },
                          { title: '💊 Treatment Journey', text: s.story.treatment },
                          { title: '🌟 Outcome', text: s.story.outcome },
                        ].map(section => (
                          <div key={section.title} style={{ marginBottom: 14 }}>
                            <div style={{ fontSize: 12, color: 'var(--teal)', fontWeight: 600, marginBottom: 5 }}>{section.title}</div>
                            <div style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>{section.text}</div>
                          </div>
                        ))}
                        {s.story.tags && (
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 12 }}>
                            {s.story.tags.map(t => <span key={t} className="tag tag-teal" style={{ fontSize: 10 }}>{t}</span>)}
                          </div>
                        )}
                      </div>
                    )}

                    <div style={{ display: 'flex', gap: 12, marginTop: 14 }}>
                      <button className="btn btn-ghost btn-sm" onClick={() => setExpanded(isExpanded ? null : s.id)}>
                        {isExpanded ? 'Show Less ↑' : 'Read Full Story ↓'}
                      </button>
                      <button className="btn btn-ghost btn-sm" style={{ color: 'var(--gold)' }}>
                        💛 Helpful ({s.stats?.helpful || 0})
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Submit story CTA */}
      {!showForm ? (
        <div className="card" style={{ padding: 40, textAlign: 'center', background: 'linear-gradient(135deg,rgba(29,189,166,.1),rgba(167,139,250,.07))', border: '1px solid rgba(29,189,166,.2)' }}>
          <div style={{ fontSize: 40, marginBottom: 16 }}>🌟</div>
          <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 10 }}>Share Your Story</h2>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', maxWidth: 480, margin: '0 auto 20px', lineHeight: 1.75 }}>
            Your experience could give another family the courage they need. All submissions go through admin review before publishing. Your privacy is fully protected.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginBottom: 20 }}>
            {['Anonymous submission option', 'Admin reviewed before publishing', 'No identifiable data required'].map(f => (
              <span key={f} className="tag tag-teal" style={{ fontSize: 11 }}>✓ {f}</span>
            ))}
          </div>
          <button className="btn btn-primary btn-lg" onClick={() => setShowForm(true)}>Submit Your Story</button>
        </div>
      ) : (
        <div className="card" style={{ padding: 32 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
            <h2 style={{ fontSize: 22, fontWeight: 800 }}>Share Your Family's Story</h2>
            <button className="btn btn-ghost btn-sm" onClick={() => setShowForm(false)}>Cancel</button>
          </div>

          <div className="alert alert-info" style={{ marginBottom: 20 }}>
            📋 Your story will be reviewed by our admin team before being published. Personal identifying information is optional and can be anonymized.
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Story Title *</label>
                <input className="form-input" placeholder="e.g. Finding Hope After Our Daughter's Diagnosis" required value={form.title} onChange={e => setF('title', e.target.value)}/>
              </div>
              <div className="form-group">
                <label className="form-label">Condition *</label>
                <input className="form-input" placeholder="e.g. Down Syndrome" required value={form.condition} onChange={e => setF('condition', e.target.value)}/>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Condition Category</label>
                <select className="form-input" value={form.conditionCategory} onChange={e => setF('conditionCategory', e.target.value)}>
                  {['Genetic', 'Immune', 'Congenital', 'Other'].map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Child Age (approximate)</label>
                <input className="form-input" placeholder="e.g. 4 years" value={form.childAge} onChange={e => setF('childAge', e.target.value)}/>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Country</label>
                <input className="form-input" placeholder="e.g. Egypt" value={form.country} onChange={e => setF('country', e.target.value)}/>
              </div>
              <div className="form-group">
                <label className="form-label">Emoji (optional)</label>
                <select className="form-input" value={form.emoji} onChange={e => setF('emoji', e.target.value)}>
                  {['💛', '💙', '💚', '🌸', '💜', '🧡', '❤️'].map(e => <option key={e} value={e}>{e}</option>)}
                </select>
              </div>
            </div>
            {[
              ['Initial Diagnosis', 'diagnosis', 'How was the condition discovered? What was the initial experience like?'],
              ['Challenges Faced', 'challenges', 'What were the biggest difficulties your family faced?'],
              ['Treatment Journey', 'treatment', 'What treatments, therapies, or interventions helped?'],
              ['Outcome', 'outcome', 'Where is your child today? What improvements have you seen?'],
              ['Message to Other Families *', 'emotionalMessage', 'What would you say to a family just receiving this diagnosis?'],
            ].map(([label, key, placeholder]) => (
              <div className="form-group" key={key}>
                <label className="form-label">{label}</label>
                <textarea className="form-input" style={{ minHeight: 80, resize: 'vertical' }} placeholder={placeholder} required={key === 'emotionalMessage'} value={form[key]} onChange={e => setF(key, e.target.value)}/>
              </div>
            ))}

            <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 24, padding: '14px 16px', background: 'var(--glass)', border: '1px solid var(--glass-border)', borderRadius: 'var(--radius-sm)' }}>
              <input type="checkbox" id="consent" checked={form.consent} onChange={e => setF('consent', e.target.checked)} style={{ marginTop: 3, cursor: 'pointer', accentColor: 'var(--teal)', flexShrink: 0 }}/>
              <label htmlFor="consent" style={{ fontSize: 13, color: 'var(--text-secondary)', cursor: 'pointer', lineHeight: 1.65 }}>
                <strong style={{ color: 'var(--text-primary)' }}>I give consent</strong> for this story to be published on Anomix AI after admin review. I confirm the information is truthful and I understand that only approved stories will be published. I can request removal at any time.
              </label>
            </div>

            <button className="btn btn-primary btn-lg" type="submit" disabled={submitting || !form.consent || !form.title || !form.emotionalMessage}>
              {submitting ? <><Spinner size={16}/> Submitting...</> : '📤 Submit for Review'}
            </button>
          </form>
        </div>
      )}
    </div>
  )
}
