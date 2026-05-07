// src/components/layout/Sidebar.jsx
import React from 'react'
import { useAuth } from '../../context/AuthContext'
import { useUser } from '../../context/UserContext'
import { LogoIcon } from '../shared/UIComponents'
import { IHome,ILibrary,IDNA,IChat,IDoctor,IHeart,IRisk,ISettings,IAdmin,ILogout } from '../Icons'

const PARENT_NAV = [
  {id:'home',      label:'Home',           Icon:IHome},
  {id:'dashboard', label:'Dashboard',       Icon:IHome},
  {id:'library',   label:'Disease Library', Icon:ILibrary, badge:'35+'},
  {id:'dna',       label:'DNA Analysis',    Icon:IDNA},
  {id:'chat',      label:'AI Assistant',    Icon:IChat},
  {id:'risk',      label:'Risk Calculator', Icon:IRisk},
  {id:'doctors',   label:'Find Doctors',    Icon:IDoctor},
  {id:'stories',   label:'Success Stories', Icon:IHeart},
]
const DOCTOR_NAV = [
  {id:'doctor-home',     label:'My Dashboard',    Icon:IHome},
  {id:'doctor-messages', label:'Patient Messages', Icon:IChat, badge:'2'},
  {id:'doctor-profile',  label:'My Profile',       Icon:IDoctor},
  {id:'doctor-cases',    label:'My Cases',          Icon:ILibrary},
]
const ADMIN_NAV = [
  {id:'admin-home',    label:'Admin Overview',   Icon:IAdmin},
  {id:'admin-doctors', label:'Doctor Approvals', Icon:IDoctor, badge:'1', badgeRed:true},
  {id:'admin-stories', label:'Story Review',     Icon:IHeart,  badge:'1'},
  {id:'admin-users',   label:'User Management',  Icon:ISettings},
  {id:'admin-reports', label:'Reports',          Icon:ILibrary},
]

export default function Sidebar({ page, setPage }) {
  const { user, logout, isAdmin, isDoctor } = useAuth()
  const { displayName } = useUser()
  const navItems = isAdmin ? ADMIN_NAV : isDoctor ? DOCTOR_NAV : PARENT_NAV
  const roleColor = isAdmin ? '#E8C97A' : isDoctor ? '#A78BFA' : '#1DBDA6'
  const roleLabel = isAdmin ? 'Administrator' : isDoctor ? 'Verified Doctor' : 'Parent Account'
  const settingsPage = isAdmin ? 'admin-settings' : isDoctor ? 'doctor-settings' : 'settings'

  return (
    <nav className="sidebar">
      <div className="logo-wrap">
        <div style={{display:'flex',alignItems:'center',gap:10}}>
          <div className="logo-icon"><LogoIcon size={26}/></div>
          <div>
            <div className="logo-text">Anomix <span className="logo-ai">AI</span></div>
            <div className="logo-sub">Genetic Intelligence</div>
          </div>
        </div>
      </div>

      <div className="nav-section">
        <div className="nav-label">Navigation</div>
        {navItems.map(({id,label,Icon,badge,badgeRed})=>(
          <div key={id} className={`nav-item ${page===id?'active':''}`} onClick={()=>setPage(id)}>
            <span className="nav-icon"><Icon/></span>{label}
            {badge&&<span className={`nav-badge ${badgeRed?'nav-badge-red':''}`}>{badge}</span>}
          </div>
        ))}
      </div>

      <div className="nav-section" style={{marginTop:8}}>
        <div className="nav-label">Account</div>
        <div className={`nav-item ${page===settingsPage?'active':''}`} onClick={()=>setPage(settingsPage)}>
          <span className="nav-icon"><ISettings/></span>Settings
        </div>
      </div>

      <div className="sidebar-footer">
        <div className="user-card" onClick={()=>setPage(settingsPage)}>
          <div className="user-avatar" style={{background:`linear-gradient(135deg,${roleColor}99,${roleColor}55)`}}>
            {(displayName||user?.name||'U').split(' ').map(n=>n[0]).join('').toUpperCase().slice(0,2)}
          </div>
          <div style={{flex:1,minWidth:0}}>
            <div className="user-name" style={{overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{displayName||user?.name}</div>
            <div className="user-role-label" style={{color:roleColor}}>{roleLabel}</div>
          </div>
        </div>
        <div style={{display:'flex',gap:5,marginTop:10,flexWrap:'wrap'}}>
          {['HIPAA Safe','Encrypted','AI Verified'].map(b=>(
            <span key={b} style={{fontSize:9,padding:'3px 7px',borderRadius:20,background:'rgba(29,189,166,.1)',color:'var(--teal)',border:'1px solid rgba(29,189,166,.2)',fontWeight:500}}>{b}</span>
          ))}
        </div>
        <button className="btn btn-ghost btn-sm btn-block" style={{marginTop:10,fontSize:12,display:'flex',alignItems:'center',gap:6,justifyContent:'center'}} onClick={logout}>
          <ILogout/> Sign Out
        </button>
      </div>
    </nav>
  )
}
