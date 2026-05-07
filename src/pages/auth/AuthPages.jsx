// src/pages/auth/AuthPages.jsx
import React, { useState } from 'react'
import { useAuth, validateEmail, validatePassword } from '../../context/AuthContext'
import { LogoIcon, Spinner } from '../../components/shared/UIComponents'
import { DNAIllustration } from '../../components/shared/UIComponents'
import { IMail, ILock, IEye, IShield } from '../../components/Icons'

// ── Login Page ──
export function LoginPage({ onNavigate }) {
  const { login, authError, setAuthError } = useAuth()
  const [form, setForm] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [showPw, setShowPw] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setAuthError(null)
    if (!form.email || !form.password) { setAuthError('Please fill in all fields.'); return }
    if (!validateEmail(form.email)) { setAuthError('Please enter a valid email address.'); return }
    setLoading(true)
    try { await login(form.email, form.password) }
    catch (err) { /* error already set in context */ }
    finally { setLoading(false) }
  }

  return (
    <div className="auth-screen">
      <div className="auth-panel">
        {/* Logo */}
        <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:40}}>
          <div className="logo-icon"><LogoIcon size={26}/></div>
          <div>
            <div className="logo-text">Anomix <span className="logo-ai">AI</span></div>
            <div className="logo-sub">Genetic Intelligence</div>
          </div>
        </div>

        <div style={{width:'100%',maxWidth:400}}>
          <h1 style={{fontSize:26,fontWeight:800,marginBottom:6}}>Welcome back</h1>
          <p style={{fontSize:14,color:'var(--text-secondary)',marginBottom:28}}>Sign in to your private and secure account.</p>

          {authError&&<div className="alert alert-error" style={{marginBottom:16}}><span>⚠️</span>{authError}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <div style={{position:'relative'}}>
                <div style={{position:'absolute',left:12,top:'50%',transform:'translateY(-50%)',color:'var(--text-tertiary)'}}><IMail/></div>
                <input className="form-input" type="email" placeholder="your@email.com" style={{paddingLeft:38}} value={form.email} onChange={e=>setForm(f=>({...f,email:e.target.value}))} autoComplete="email"/>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <div style={{position:'relative'}}>
                <div style={{position:'absolute',left:12,top:'50%',transform:'translateY(-50%)',color:'var(--text-tertiary)'}}><ILock/></div>
                <input className="form-input" type={showPw?'text':'password'} placeholder="Your password" style={{paddingLeft:38,paddingRight:40}} value={form.password} onChange={e=>setForm(f=>({...f,password:e.target.value}))} autoComplete="current-password"/>
                <button type="button" onClick={()=>setShowPw(v=>!v)} style={{position:'absolute',right:12,top:'50%',transform:'translateY(-50%)',background:'none',border:'none',color:'var(--text-tertiary)',cursor:'pointer'}}><IEye/></button>
              </div>
            </div>
            <div style={{textAlign:'right',marginBottom:20,marginTop:-8}}>
              <span className="section-link" onClick={()=>onNavigate('forgot')} style={{fontSize:13}}>Forgot password?</span>
            </div>
            <button className="btn btn-primary btn-block btn-lg" type="submit" disabled={loading}>
              {loading?<><Spinner size={16}/> Signing in...</>:'Sign In Securely'}
            </button>
          </form>

          <div style={{textAlign:'center',marginTop:24,paddingTop:20,borderTop:'1px solid var(--glass-border)'}}>
            <span style={{fontSize:13,color:'var(--text-secondary)'}}>Don't have an account? </span>
            <span className="section-link" onClick={()=>onNavigate('register')} style={{fontWeight:600}}>Create Account</span>
          </div>

          {/* Demo credentials */}
          <div style={{marginTop:20,padding:'12px 16px',background:'rgba(29,189,166,.07)',border:'1px solid rgba(29,189,166,.18)',borderRadius:10}}>
            <div style={{fontSize:11,color:'var(--teal)',fontWeight:600,marginBottom:8}}>DEMO CREDENTIALS</div>
            {[
              {role:'Parent',email:'parent@example.com',pw:'Parent123!'},
              {role:'Doctor',email:'doctor@example.com',pw:'Doctor123!'},
              {role:'Admin', email:'admin@anomix.ai',   pw:'Admin123!'},
            ].map(d=>(
              <div key={d.role} style={{display:'flex',justifyContent:'space-between',fontSize:11,color:'var(--text-secondary)',marginBottom:4,cursor:'pointer'}} onClick={()=>setForm({email:d.email,password:d.pw})}>
                <span style={{color:'var(--teal-light)',fontWeight:600}}>{d.role}</span>
                <span>{d.email}</span>
              </div>
            ))}
          </div>

          <div style={{display:'flex',alignItems:'center',gap:6,marginTop:16,justifyContent:'center'}}>
            <IShield/><span style={{fontSize:11,color:'var(--text-tertiary)'}}>End-to-end encrypted · HIPAA-compliant · Your data is private</span>
          </div>
        </div>
      </div>

      <div className="auth-visual">
        <div style={{textAlign:'center',maxWidth:440}}>
          <DNAIllustration style={{margin:'0 auto 32px'}}/>
          <h2 style={{fontSize:28,fontWeight:800,marginBottom:12,lineHeight:1.2}}>
            Understanding your child's health with{' '}
            <span style={{background:'linear-gradient(135deg,var(--teal),var(--lavender))',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text'}}>
              clarity and care.
            </span>
          </h2>
          <p style={{color:'var(--text-secondary)',fontSize:15,lineHeight:1.7}}>
            AI-powered genetic analysis, verified specialist consultations, and compassionate support — all in one secure platform built for families.
          </p>
          <div style={{display:'flex',justifyContent:'center',gap:28,marginTop:28}}>
            {[['12,400+','Families'],['98.2%','Accuracy'],['86','Countries']].map(([n,l])=>(
              <div key={l} style={{textAlign:'center'}}>
                <div style={{fontSize:20,fontWeight:700,fontFamily:'Syne,sans-serif',color:'var(--teal-light)'}}>{n}</div>
                <div style={{fontSize:12,color:'var(--text-tertiary)'}}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Register Page ──
export function RegisterPage({ onNavigate }) {
  const { register, authError, setAuthError } = useAuth()
  const [form, setForm] = useState({ name:'', email:'', password:'', confirmPw:'', role:'parent', agreeTerms:false })
  const [loading, setLoading] = useState(false)
  const [showPw, setShowPw] = useState(false)
  const pwStrength = form.password ? validatePassword(form.password) : null

  const handleSubmit = async (e) => {
    e.preventDefault()
    setAuthError(null)
    if (!form.name||!form.email||!form.password) { setAuthError('Please fill in all required fields.'); return }
    if (!validateEmail(form.email)) { setAuthError('Please enter a valid email address.'); return }
    if (form.password !== form.confirmPw) { setAuthError('Passwords do not match.'); return }
    if (!pwStrength?.valid) { setAuthError('Password must be at least 8 characters with uppercase, lowercase, and a number.'); return }
    if (!form.agreeTerms) { setAuthError('Please agree to the Terms of Service and Privacy Policy.'); return }
    setLoading(true)
    try { await register({ name:form.name, email:form.email, password:form.password, role:form.role }) }
    catch {}
    finally { setLoading(false) }
  }

  const strengthColors = ['','var(--red)','var(--gold)','var(--gold)','var(--teal)','var(--teal)']
  const strengthLabels = ['','Weak','Fair','Good','Strong','Very Strong']

  return (
    <div className="auth-screen">
      <div className="auth-panel" style={{width:520}}>
        <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:32}}>
          <div className="logo-icon"><LogoIcon size={26}/></div>
          <div>
            <div className="logo-text">Anomix <span className="logo-ai">AI</span></div>
            <div className="logo-sub">Genetic Intelligence</div>
          </div>
        </div>

        <div style={{width:'100%',maxWidth:440}}>
          <h1 style={{fontSize:24,fontWeight:800,marginBottom:6}}>Create Your Account</h1>
          <p style={{fontSize:14,color:'var(--text-secondary)',marginBottom:24}}>Your personal, private, and secure Anomix AI account.</p>

          {authError&&<div className="alert alert-error">{authError}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Account Type</label>
              <div style={{display:'flex',gap:10}}>
                {[{v:'parent',l:'👨‍👩‍👧 Parent / Family'},{v:'doctor',l:'🩺 Medical Doctor'}].map(opt=>(
                  <div key={opt.v} onClick={()=>setForm(f=>({...f,role:opt.v}))} style={{flex:1,padding:'10px 14px',borderRadius:'var(--radius-sm)',border:`1px solid ${form.role===opt.v?'var(--teal)':'var(--glass-border)'}`,background:form.role===opt.v?'rgba(29,189,166,.12)':'var(--glass)',cursor:'pointer',fontSize:13,color:form.role===opt.v?'var(--teal-light)':'var(--text-secondary)',textAlign:'center',transition:'all .2s',userSelect:'none'}}>
                    {opt.l}
                  </div>
                ))}
              </div>
              {form.role==='doctor'&&<div className="form-hint">👆 Doctors must complete verification before appearing on the platform. You will be able to submit credentials after registration.</div>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <input className="form-input" placeholder="Your full name" value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))}/>
              </div>
              <div className="form-group">
                <label className="form-label">Email Address *</label>
                <input className="form-input" type="email" placeholder="your@email.com" value={form.email} onChange={e=>setForm(f=>({...f,email:e.target.value}))}/>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Password *</label>
                <div style={{position:'relative'}}>
                  <input className="form-input" type={showPw?'text':'password'} placeholder="Create password" value={form.password} onChange={e=>setForm(f=>({...f,password:e.target.value}))} style={{paddingRight:40}}/>
                  <button type="button" onClick={()=>setShowPw(v=>!v)} style={{position:'absolute',right:10,top:'50%',transform:'translateY(-50%)',background:'none',border:'none',color:'var(--text-tertiary)',cursor:'pointer'}}><IEye/></button>
                </div>
                {pwStrength&&<div style={{marginTop:8}}>
                  <div style={{display:'flex',gap:3,marginBottom:4}}>
                    {[1,2,3,4,5].map(i=><div key={i} style={{flex:1,height:3,borderRadius:2,background:i<=pwStrength.strength?strengthColors[pwStrength.strength]:'var(--glass-border)',transition:'all .3s'}}/>)}
                  </div>
                  <div style={{fontSize:11,color:strengthColors[pwStrength.strength]}}>{strengthLabels[pwStrength.strength]}</div>
                </div>}
              </div>
              <div className="form-group">
                <label className="form-label">Confirm Password *</label>
                <input className={`form-input ${form.confirmPw&&form.confirmPw!==form.password?"input-error":""}`} type="password" placeholder="Repeat password" value={form.confirmPw} onChange={e=>setForm(f=>({...f,confirmPw:e.target.value}))}/>
                {form.confirmPw&&form.confirmPw!==form.password&&<div className="form-error">Passwords do not match</div>}
              </div>
            </div>

            <div style={{display:'flex',gap:10,alignItems:'flex-start',marginBottom:20,padding:'12px 14px',background:'var(--glass)',borderRadius:'var(--radius-sm)',border:'1px solid var(--glass-border)'}}>
              <input type="checkbox" id="terms" checked={form.agreeTerms} onChange={e=>setForm(f=>({...f,agreeTerms:e.target.checked}))} style={{marginTop:2,cursor:'pointer',accentColor:'var(--teal)',flexShrink:0}}/>
              <label htmlFor="terms" style={{fontSize:13,color:'var(--text-secondary)',cursor:'pointer',lineHeight:1.6}}>
                I agree to the <span style={{color:'var(--teal)'}}>Terms of Service</span> and <span style={{color:'var(--teal)'}}>Privacy Policy</span>. I understand that my data is stored securely and never shared without consent.
              </label>
            </div>

            <button className="btn btn-primary btn-block btn-lg" type="submit" disabled={loading}>
              {loading?<><Spinner size={16}/> Creating account...</>:'Create Secure Account'}
            </button>
          </form>

          <div style={{textAlign:'center',marginTop:20,paddingTop:16,borderTop:'1px solid var(--glass-border)'}}>
            <span style={{fontSize:13,color:'var(--text-secondary)'}}>Already have an account? </span>
            <span className="section-link" onClick={()=>onNavigate('login')} style={{fontWeight:600}}>Sign In</span>
          </div>
        </div>
      </div>
      <div className="auth-visual">
        <div style={{textAlign:'center',maxWidth:400}}>
          <div style={{fontSize:72,marginBottom:24}}>🔒</div>
          <h2 style={{fontSize:24,fontWeight:800,marginBottom:14}}>Your Privacy is Sacred</h2>
          <div style={{display:'flex',flexDirection:'column',gap:14}}>
            {[
              ['🔐','End-to-end encrypted','Your genetic data and reports are encrypted at rest and in transit'],
              ['🛡️','HIPAA-compliant design','Built following healthcare privacy standards from the ground up'],
              ['👁️','You own your data','Delete your account and data at any time, no questions asked'],
              ['✅','Zero third-party sharing','We never sell or share your personal or medical data'],
            ].map(([icon,title,desc])=>(
              <div key={title} style={{display:'flex',gap:12,alignItems:'flex-start',textAlign:'left',background:'var(--glass)',border:'1px solid var(--glass-border)',borderRadius:12,padding:'12px 16px'}}>
                <span style={{fontSize:20,flexShrink:0}}>{icon}</span>
                <div><div style={{fontSize:13,fontWeight:600,marginBottom:3}}>{title}</div><div style={{fontSize:12,color:'var(--text-secondary)',lineHeight:1.5}}>{desc}</div></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Forgot Password Page ──
export function ForgotPasswordPage({ onNavigate }) {
  const { resetPassword } = useAuth()
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateEmail(email)) { setError('Please enter a valid email address.'); return }
    setLoading(true)
    try { await resetPassword(email); setSent(true) }
    catch (err) { setError(err.message) }
    finally { setLoading(false) }
  }

  return (
    <div className="auth-screen" style={{justifyContent:'center',alignItems:'center'}}>
      <div style={{width:'100%',maxWidth:440,padding:48,position:'relative',zIndex:1}}>
        <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:40}}>
          <div className="logo-icon"><LogoIcon size={26}/></div>
          <div><div className="logo-text">Anomix <span className="logo-ai">AI</span></div></div>
        </div>

        {!sent ? (
          <>
            <h1 style={{fontSize:24,fontWeight:800,marginBottom:8}}>Reset Password</h1>
            <p style={{fontSize:14,color:'var(--text-secondary)',marginBottom:28}}>Enter your account email and we'll send you reset instructions.</p>
            {error&&<div className="alert alert-error">{error}</div>}
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input className="form-input" type="email" placeholder="your@email.com" value={email} onChange={e=>setEmail(e.target.value)} autoFocus/>
              </div>
              <button className="btn btn-primary btn-block btn-lg" type="submit" disabled={loading}>
                {loading?<><Spinner size={16}/> Sending...</>:'Send Reset Link'}
              </button>
            </form>
          </>
        ) : (
          <div className="alert alert-success" style={{padding:24,flexDirection:'column',textAlign:'center',gap:12}}>
            <div style={{fontSize:40}}>📧</div>
            <div style={{fontWeight:700,fontSize:16}}>Reset Email Sent</div>
            <div style={{fontSize:14,lineHeight:1.6}}>If an account exists for <strong>{email}</strong>, you'll receive password reset instructions within a few minutes. Check your spam folder if you don't see it.</div>
          </div>
        )}
        <div style={{textAlign:'center',marginTop:24}}>
          <span className="section-link" onClick={()=>onNavigate('login')}>← Back to Sign In</span>
        </div>
      </div>
    </div>
  )
}
