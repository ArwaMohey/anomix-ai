// src/pages/settings/SettingsPage.jsx
import React, { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useUser } from '../../context/UserContext'
import { Spinner } from '../../components/shared/UIComponents'
import { ICheck, IPlus, IClose, ILock, IMail } from '../../components/Icons'

export function SettingsPage() {
  const { user, logout, updateProfile } = useAuth()
  const { profile, saveProfile, loading, saved, addChild, removeChild, displayName } = useUser()
  const [tab, setTab] = useState('profile')
  const [form, setForm] = useState({ displayName: '', phone: '', country: '', city: '', medicalNotes: '' })
  const [pwForm, setPwForm] = useState({ current: '', next: '', confirm: '' })
  const [pwError, setPwError] = useState('')
  const [pwSaved, setPwSaved] = useState(false)
  const [childForm, setChildForm] = useState({ name: '', age: '', condition: '' })
  const [showChildForm, setShowChildForm] = useState(false)

  useEffect(() => {
    setForm({
      displayName: profile.displayName || user?.name || '',
      phone: profile.phone || '',
      country: profile.country || '',
      city: profile.city || '',
      medicalNotes: profile.medicalNotes || '',
    })
  }, [profile, user])

  const setF = (k, v) => setForm(f => ({ ...f, [k]: v }))
  const setPw = (k, v) => setPwForm(f => ({ ...f, [k]: v }))

  const handleSaveProfile = async (e) => {
    e.preventDefault()
    await saveProfile(form)
    updateProfile({ name: form.displayName })
  }

  const handleChangePassword = async (e) => {
    e.preventDefault()
    setPwError('')
    if (pwForm.next.length < 8) { setPwError('New password must be at least 8 characters.'); return }
    if (pwForm.next !== pwForm.confirm) { setPwError('Passwords do not match.'); return }
    await new Promise(r => setTimeout(r, 600))
    setPwSaved(true)
    setPwForm({ current: '', next: '', confirm: '' })
    setTimeout(() => setPwSaved(false), 3000)
  }

  const handleAddChild = () => {
    if (!childForm.name) return
    addChild(childForm)
    setChildForm({ name: '', age: '', condition: '' })
    setShowChildForm(false)
  }

  const inp = { width: '100%', padding: '11px 14px', background: 'var(--glass)', border: '1px solid var(--glass-border)', borderRadius: 'var(--radius-sm)', color: 'var(--text-primary)', fontSize: 14, fontFamily: 'DM Sans,sans-serif', outline: 'none' }

  return (
    <div className="page-pad">
      <div style={{ marginBottom: 28 }}>
        <h1 className="page-title">Account Settings</h1>
        <p className="page-sub">Manage your personal profile, security, and preferences.</p>
      </div>

      <div style={{ display: 'flex', gap: 24 }}>
        {/* Sidebar nav */}
        <div style={{ width: 200, flexShrink: 0 }}>
          <div className="card card-static" style={{ padding: 8 }}>
            {[
              { id: 'profile', label: '👤 My Profile' },
              { id: 'children', label: '👶 Children' },
              { id: 'password', label: '🔒 Change Password' },
              { id: 'preferences', label: '⚙️ Preferences' },
              { id: 'danger', label: '⚠️ Account' },
            ].map(t => (
              <div key={t.id} onClick={() => setTab(t.id)} style={{ padding: '10px 12px', borderRadius: 8, cursor: 'pointer', fontSize: 14, fontWeight: tab === t.id ? 600 : 400, color: tab === t.id ? 'var(--teal-light)' : 'var(--text-secondary)', background: tab === t.id ? 'rgba(29,189,166,.12)' : 'transparent', marginBottom: 2, transition: 'all .2s' }}>
                {t.label}
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div style={{ flex: 1 }}>
          {/* Profile */}
          {tab === 'profile' && (
            <div className="card card-static" style={{ padding: 28 }}>
              <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 24, fontFamily: 'Syne,sans-serif' }}>Personal Information</div>

              {/* Avatar display */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 28, padding: '16px 20px', background: 'var(--glass)', borderRadius: 12 }}>
                <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'linear-gradient(135deg,var(--teal-dim),var(--lavender-dim))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, fontWeight: 700, color: 'white' }}>
                  {(form.displayName || 'U').split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 16 }}>{form.displayName || user?.name}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-tertiary)', display: 'flex', alignItems: 'center', gap: 6 }}>
                    <IMail/> {user?.email}
                  </div>
                </div>
              </div>

              {saved && <div className="alert alert-success" style={{ marginBottom: 16 }}><ICheck/> Profile saved successfully</div>}

              <form onSubmit={handleSaveProfile}>
                <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                  <div>
                    <label style={{ display: 'block', fontSize: 13, color: 'var(--text-secondary)', marginBottom: 8 }}>Display Name</label>
                    <input style={inp} value={form.displayName} onChange={e => setF('displayName', e.target.value)} placeholder="Your name"/>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: 13, color: 'var(--text-secondary)', marginBottom: 8 }}>Phone (optional)</label>
                    <input style={inp} value={form.phone} onChange={e => setF('phone', e.target.value)} placeholder="+20 XX XXXX XXXX"/>
                  </div>
                </div>
                <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                  <div>
                    <label style={{ display: 'block', fontSize: 13, color: 'var(--text-secondary)', marginBottom: 8 }}>Country</label>
                    <input style={inp} value={form.country} onChange={e => setF('country', e.target.value)} placeholder="e.g. Egypt"/>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: 13, color: 'var(--text-secondary)', marginBottom: 8 }}>City</label>
                    <input style={inp} value={form.city} onChange={e => setF('city', e.target.value)} placeholder="e.g. Cairo"/>
                  </div>
                </div>
                <div style={{ marginBottom: 20 }}>
                  <label style={{ display: 'block', fontSize: 13, color: 'var(--text-secondary)', marginBottom: 8 }}>Medical Notes (optional)</label>
                  <textarea style={{ ...inp, minHeight: 80, resize: 'vertical' }} value={form.medicalNotes} onChange={e => setF('medicalNotes', e.target.value)} placeholder="Any family medical history notes you'd like to remember..."/>
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                  <button className="btn btn-primary" type="submit" disabled={loading}>
                    {loading ? <Spinner size={14}/> : <ICheck/>} Save Changes
                  </button>
                  <div style={{ fontSize: 12, color: 'var(--text-tertiary)', alignSelf: 'center' }}>
                    Account email: <strong style={{ color: 'var(--text-secondary)' }}>{user?.email}</strong> (cannot be changed)
                  </div>
                </div>
              </form>
            </div>
          )}

          {/* Children */}
          {tab === 'children' && (
            <div className="card card-static" style={{ padding: 28 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <div style={{ fontWeight: 700, fontSize: 18, fontFamily: 'Syne,sans-serif' }}>Child Profiles</div>
                <button className="btn btn-outline btn-sm" onClick={() => setShowChildForm(v => !v)}><IPlus/> Add Child</button>
              </div>

              {showChildForm && (
                <div style={{ background: 'rgba(29,189,166,.07)', border: '1px solid rgba(29,189,166,.2)', borderRadius: 12, padding: 20, marginBottom: 20 }}>
                  <div style={{ fontWeight: 600, marginBottom: 14, fontSize: 14 }}>New Child Profile</div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
                    <div>
                      <label style={{ display: 'block', fontSize: 12, color: 'var(--text-secondary)', marginBottom: 6 }}>Name *</label>
                      <input style={{ ...inp, padding: '9px 12px' }} placeholder="Child's name" value={childForm.name} onChange={e => setChildForm(f => ({ ...f, name: e.target.value }))}/>
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: 12, color: 'var(--text-secondary)', marginBottom: 6 }}>Age</label>
                      <input style={{ ...inp, padding: '9px 12px' }} placeholder="e.g. 4 years" value={childForm.age} onChange={e => setChildForm(f => ({ ...f, age: e.target.value }))}/>
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: 12, color: 'var(--text-secondary)', marginBottom: 6 }}>Condition (if known)</label>
                      <input style={{ ...inp, padding: '9px 12px' }} placeholder="e.g. Down Syndrome" value={childForm.condition} onChange={e => setChildForm(f => ({ ...f, condition: e.target.value }))}/>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                    <button className="btn btn-primary btn-sm" onClick={handleAddChild} disabled={!childForm.name}>Save Child</button>
                    <button className="btn btn-ghost btn-sm" onClick={() => setShowChildForm(false)}>Cancel</button>
                  </div>
                </div>
              )}

              {(!profile.children || profile.children.length === 0) ? (
                <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--text-tertiary)' }}>
                  <div style={{ fontSize: 36, marginBottom: 10 }}>👶</div>
                  <div style={{ fontSize: 14 }}>No child profiles yet. Add a child to personalize your experience.</div>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {profile.children.map(c => (
                    <div key={c.id} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', background: 'var(--glass)', borderRadius: 12 }}>
                      <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(29,189,166,.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>👶</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 600 }}>{c.name}</div>
                        <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{c.age}{c.condition ? ` · ${c.condition}` : ''}</div>
                      </div>
                      <button onClick={() => removeChild(c.id)} style={{ background: 'none', border: 'none', color: 'var(--text-tertiary)', cursor: 'pointer', padding: 4 }}><IClose/></button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Password */}
          {tab === 'password' && (
            <div className="card card-static" style={{ padding: 28 }}>
              <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 24, fontFamily: 'Syne,sans-serif' }}>Change Password</div>
              {pwSaved && <div className="alert alert-success" style={{ marginBottom: 16 }}><ICheck/> Password changed successfully</div>}
              {pwError && <div className="alert alert-error" style={{ marginBottom: 16 }}>{pwError}</div>}
              <form onSubmit={handleChangePassword} style={{ maxWidth: 400 }}>
                {[['Current Password', 'current'], ['New Password (min 8 chars)', 'next'], ['Confirm New Password', 'confirm']].map(([label, key]) => (
                  <div key={key} style={{ marginBottom: 16 }}>
                    <label style={{ display: 'block', fontSize: 13, color: 'var(--text-secondary)', marginBottom: 8 }}>{label}</label>
                    <input style={inp} type="password" placeholder="••••••••" value={pwForm[key]} onChange={e => setPw(key, e.target.value)}/>
                  </div>
                ))}
                <button className="btn btn-primary" type="submit"><ILock/> Update Password</button>
              </form>
            </div>
          )}

          {/* Preferences */}
          {tab === 'preferences' && (
            <div className="card card-static" style={{ padding: 28 }}>
              <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 24, fontFamily: 'Syne,sans-serif' }}>Preferences</div>
              {[
                { label: 'Email notifications', desc: 'Receive updates about your reports and appointments', key: 'notifications' },
              ].map(pref => (
                <div key={pref.key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', borderBottom: '1px solid var(--glass-border)' }}>
                  <div>
                    <div style={{ fontWeight: 500, marginBottom: 3 }}>{pref.label}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{pref.desc}</div>
                  </div>
                  <div onClick={() => saveProfile({ [pref.key]: !profile[pref.key] })} style={{ width: 44, height: 24, borderRadius: 12, background: profile[pref.key] !== false ? 'var(--teal)' : 'var(--glass-border)', cursor: 'pointer', position: 'relative', transition: 'all .2s', flexShrink: 0 }}>
                    <div style={{ width: 18, height: 18, borderRadius: '50%', background: 'white', position: 'absolute', top: 3, left: profile[pref.key] !== false ? 23 : 3, transition: 'all .2s' }}/>
                  </div>
                </div>
              ))}
              <div style={{ marginTop: 24, padding: '14px 16px', background: 'rgba(29,189,166,.07)', border: '1px solid rgba(29,189,166,.18)', borderRadius: 10 }}>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                  🔒 <strong style={{ color: 'var(--teal-light)' }}>Privacy:</strong> Your medical data is stored locally on your device and is never shared with third parties. Documents uploaded are encrypted and only accessible to verified specialists you contact.
                </div>
              </div>
            </div>
          )}

          {/* Danger zone */}
          {tab === 'danger' && (
            <div className="card card-static" style={{ padding: 28 }}>
              <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 6, fontFamily: 'Syne,sans-serif' }}>Account Management</div>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 24 }}>Manage your session and account data.</p>
              <div style={{ padding: '16px 0', borderBottom: '1px solid var(--glass-border)', marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: 500 }}>Sign Out</div>
                  <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>End your current session securely</div>
                </div>
                <button className="btn btn-ghost" onClick={logout}>Sign Out</button>
              </div>
              <div style={{ padding: '16px', background: 'rgba(244,128,128,.07)', border: '1px solid rgba(244,128,128,.2)', borderRadius: 12 }}>
                <div style={{ fontWeight: 500, marginBottom: 4, color: '#F48080' }}>Delete Account</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 12 }}>This will permanently delete your account and all data. This cannot be undone.</div>
                <button className="btn btn-danger btn-sm" onClick={() => alert('In production: sends account deletion request to backend with confirmation email.')}>Request Account Deletion</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
