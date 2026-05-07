// src/components/shared/UIComponents.jsx
import React from 'react'
import { IStar, IShield, ICheck } from '../Icons'

export const RiskGauge = ({ value, label, color }) => {
  const r=34, cx=48, cy=48, circ=2*Math.PI*r
  const filled=(value/100)*circ*0.75, offset=-(circ*0.125)
  return (
    <div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:6}}>
      <svg width="96" height="76" viewBox="0 0 96 76">
        <circle cx={cx} cy={cx} r={r} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="6.5" strokeDasharray={`${circ*.75} ${circ*.25}`} strokeDashoffset={offset} strokeLinecap="round"/>
        <circle cx={cx} cy={cx} r={r} fill="none" stroke={color} strokeWidth="6.5" strokeDasharray={`${filled} ${circ-filled}`} strokeDashoffset={offset} strokeLinecap="round" style={{transition:'stroke-dasharray 1.2s ease'}}/>
        <text x={cx} y={cx+6} textAnchor="middle" fontSize="15" fontWeight="700" fill="white" fontFamily="Syne,sans-serif">{value}%</text>
      </svg>
      <span style={{fontSize:12,color:'var(--text-secondary)',textAlign:'center',lineHeight:1.4}}>{label}</span>
    </div>
  )
}

export const DNAIllustration = ({style={}}) => (
  <svg width="180" height="240" viewBox="0 0 180 240" style={{animation:'float 5s ease-in-out infinite',...style}}>
    <defs>
      <linearGradient id="dg1" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#1DBDA6" stopOpacity=".9"/><stop offset="100%" stopColor="#A78BFA" stopOpacity=".9"/></linearGradient>
      <linearGradient id="dg2" x1="100%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stopColor="#E8C97A" stopOpacity=".6"/><stop offset="100%" stopColor="#1DBDA6" stopOpacity=".6"/></linearGradient>
    </defs>
    {[0,1,2,3,4,5,6,7,8,9].map(i=>{
      const y=20+i*22, w=Math.sin(i*.6)*34
      const c=['#F4A8C0','#1DBDA6','#A78BFA','#E8C97A']
      return <g key={i}><line x1={52+w} y1={y} x2={128-w} y2={y} stroke="url(#dg2)" strokeWidth="1.5" strokeLinecap="round" opacity=".55"/><circle cx={52+w} cy={y} r="5" fill={c[i%4]} opacity=".92"/><circle cx={128-w} cy={y} r="5" fill={c[(i+2)%4]} opacity=".92"/></g>
    })}
    <path d={`M ${52+Math.sin(0)*34} 20 `+[1,2,3,4,5,6,7,8,9].map(i=>`L ${52+Math.sin(i*.6)*34} ${20+i*22}`).join(' ')} stroke="url(#dg1)" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    <path d={`M ${128-Math.sin(0)*34} 20 `+[1,2,3,4,5,6,7,8,9].map(i=>`L ${128-Math.sin(i*.6)*34} ${20+i*22}`).join(' ')} stroke="url(#dg1)" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
  </svg>
)

export const LogoIcon = ({size=26}) => (
  <svg width={size} height={size} viewBox="0 0 26 26" fill="none">
    <path d="M13 4 Q16 8 13 12 Q10 16 13 20" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none"/>
    <path d="M9 6 Q12 10 9 14 Q6 18 9 22" stroke="rgba(255,255,255,.6)" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
    <path d="M17 4 Q20 8 17 12 Q14 16 17 20" stroke="rgba(255,255,255,.6)" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
    {[1,2,3,4].map(i=>{const y=6+i*4,bx=13+Math.sin(i*.8)*4;return<line key={i} x1={bx-4} y1={y} x2={bx+4} y2={y} stroke="rgba(255,255,255,.85)" strokeWidth="1.2" strokeLinecap="round"/>})}
  </svg>
)

export const VerifiedBadge = ({size='sm'}) => (
  <span style={{display:'inline-flex',alignItems:'center',gap:4,fontSize:size==='sm'?11:13,color:'#4ADE80',fontWeight:600}}>
    <IShield/> Verified Doctor
  </span>
)

export const StarRating = ({rating, count, size=12}) => (
  <div style={{display:'flex',alignItems:'center',gap:5}}>
    <div style={{display:'flex',gap:2,color:'#E8C97A'}}>
      {[1,2,3,4,5].map(s=><IStar key={s} size={size}/>)}
    </div>
    <span style={{fontSize:12,color:'var(--text-secondary)'}}>{rating} ({count} reviews)</span>
  </div>
)

export const Disclaimer = ({context='general'}) => (
  <div className="disclaimer-bar">
    <span style={{fontSize:16,flexShrink:0}}>⚠️</span>
    <span style={{fontSize:12,color:'var(--text-secondary)',lineHeight:1.6}}>
      <strong style={{color:'var(--gold)'}}>Medical Disclaimer:</strong> This platform provides supportive information only and does not replace professional medical diagnosis, advice, or treatment. Always consult a qualified healthcare provider for medical decisions.
      {context==='dna' && ' DNA interpretations are for informational purposes and should be confirmed by a certified clinical geneticist.'}
      {context==='risk' && ' Risk scores are estimates based on provided data and do not constitute a clinical diagnosis.'}
      {context==='chat' && ' AI responses are not a substitute for professional medical consultation.'}
    </span>
  </div>
)

export const SectionHeader = ({title, action, onAction}) => (
  <div className="section-header">
    <div className="section-title" style={{fontSize:15}}>{title}</div>
    {action&&<span className="section-link" onClick={onAction}>{action}</span>}
  </div>
)

export const StatCard = ({icon,value,label,sub,color}) => (
  <div className="card" style={{padding:20,borderLeft:`3px solid ${color}`}}>
    <div style={{fontSize:22,marginBottom:8}}>{icon}</div>
    <div style={{fontSize:26,fontWeight:700,fontFamily:'Syne,sans-serif',color}}>{value}</div>
    <div style={{fontSize:13,fontWeight:500,marginTop:4}}>{label}</div>
    <div style={{fontSize:11,color:'var(--text-tertiary)',marginTop:2}}>{sub}</div>
  </div>
)

export const EmptyState = ({icon='🔬', title, description, action, onAction}) => (
  <div style={{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:'60px 20px',textAlign:'center',color:'var(--text-tertiary)'}}>
    <div style={{fontSize:48,marginBottom:14}}>{icon}</div>
    {title&&<div style={{fontWeight:700,fontSize:18,fontFamily:'Syne,sans-serif',marginBottom:8,color:'var(--text-secondary)'}}>{title}</div>}
    {description&&<div style={{fontSize:14,lineHeight:1.7,maxWidth:360,color:'var(--text-tertiary)',marginBottom:action?20:0}}>{description}</div>}
    {action&&<button className="btn btn-outline" onClick={onAction}>{action}</button>}
  </div>
)

export const SeverityBadge = ({level}) => {
  const m={High:'high',Moderate:'med',Low:'low'}
  return <span className={`tag tag-${m[level]||'teal'}`}>{level}</span>
}

export const AIInsight = ({text}) => (
  <div style={{background:'rgba(29,189,166,0.08)',border:'1px solid rgba(29,189,166,0.2)',borderRadius:10,padding:'12px 14px'}}>
    <div style={{fontSize:11,color:'var(--teal)',fontWeight:600,marginBottom:5,letterSpacing:'0.5px'}}>AI INSIGHT</div>
    <div style={{fontSize:13,color:'var(--text-secondary)',lineHeight:1.65}}>{text}</div>
  </div>
)

export const Spinner = ({size=20}) => (
  <div style={{width:size,height:size,border:`2px solid var(--glass-border)`,borderTopColor:'var(--teal)',borderRadius:'50%',animation:'spin 1s linear infinite'}}/>
)

export const ProgressSteps = ({steps, current}) => (
  <div className="step-indicator">
    {steps.map((s,i)=>(
      <React.Fragment key={s}>
        <div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:6}}>
          <div className={`step-dot ${i<current?'done':i===current?'active':'pending'}`}>
            {i<current?<ICheck/>:i+1}
          </div>
          <span style={{fontSize:11,color:i<=current?'var(--teal-light)':'var(--text-tertiary)',fontWeight:i===current?600:400,whiteSpace:'nowrap'}}>{s}</span>
        </div>
        {i<steps.length-1&&<div className={`step-line ${i<current?'done':'pending'}`} style={{margin:'0 8px',marginBottom:20}}/>}
      </React.Fragment>
    ))}
  </div>
)
