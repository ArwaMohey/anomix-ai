// src/App.jsx
import React, { useState } from 'react'
import { useAuth } from './context/AuthContext'
import { useUser } from './context/UserContext'
import { LoginPage, RegisterPage, ForgotPasswordPage } from './pages/auth/AuthPages'
import { AdminHome, AdminDoctorReview, AdminStoryReview } from './pages/admin/AdminDashboard'
import { DoctorOnboarding, DoctorHome, DoctorMessages } from './pages/doctor/DoctorPages'
import { HomePage, DashboardPage, DNAPage } from './pages/parent/ParentPages'
import { LibraryPage }        from './pages/parent/LibraryPage'
import { RiskCalculatorPage } from './pages/parent/RiskCalculator'
import { ChatPage }           from './pages/parent/ChatPage'
import { DoctorsPage }        from './pages/parent/DoctorsPage'
import { StoriesPage }        from './pages/parent/StoriesPage'
import { SettingsPage }       from './pages/settings/SettingsPage'
import Sidebar from './components/layout/Sidebar'
import Topbar  from './components/layout/Topbar'
import { Spinner } from './components/shared/UIComponents'

function LoadingScreen() {
  return (
    <div style={{display:'flex',height:'100vh',alignItems:'center',justifyContent:'center',flexDirection:'column',gap:16,background:'var(--navy)'}}>
      <Spinner size={36}/>
      <div style={{fontSize:14,color:'var(--text-secondary)'}}>Loading Anomix AI...</div>
    </div>
  )
}

function Placeholder({title,icon,desc}) {
  return (
    <div className="page-pad" style={{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',minHeight:'60vh',textAlign:'center'}}>
      <div style={{fontSize:56,marginBottom:16}}>{icon}</div>
      <h1 style={{fontSize:24,fontWeight:800,marginBottom:10}}>{title}</h1>
      <p style={{fontSize:14,color:'var(--text-secondary)',maxWidth:380,lineHeight:1.7}}>{desc}</p>
    </div>
  )
}

function AdminApp() {
  const [page, setPage] = useState('admin-home')
  const MAP = {'admin-home':AdminHome,'admin-doctors':AdminDoctorReview,'admin-stories':AdminStoryReview,'admin-users':()=><Placeholder title="User Management" icon="👥" desc="Available in v3.0."/>,'admin-reports':()=><Placeholder title="Analytics" icon="📊" desc="Available in v3.0."/>,'admin-settings':SettingsPage}
  const Page = MAP[page] || AdminHome
  return <div className="app-root"><Sidebar page={page} setPage={setPage}/><div className="main-content"><Topbar page={page} setPage={setPage}/><Page setPage={setPage}/></div></div>
}

function DoctorApp() {
  const [page, setPage] = useState('doctor-home')
  const MAP = {'doctor-home':DoctorHome,'doctor-onboarding':DoctorOnboarding,'doctor-messages':DoctorMessages,'doctor-profile':()=><Placeholder title="My Profile" icon="👤" desc="Available in v3.0."/>,'doctor-cases':()=><Placeholder title="My Cases" icon="📋" desc="Available in v3.0."/>,'doctor-settings':SettingsPage}
  const Page = MAP[page] || DoctorHome
  return <div className="app-root"><Sidebar page={page} setPage={setPage}/><div className="main-content"><Topbar page={page} setPage={setPage}/><Page setPage={setPage}/></div></div>
}

function ParentApp() {
  const [page, setPage] = useState('home')
  const MAP = {home:HomePage,dashboard:DashboardPage,library:LibraryPage,dna:DNAPage,chat:ChatPage,risk:RiskCalculatorPage,doctors:DoctorsPage,stories:StoriesPage,settings:SettingsPage,profile:SettingsPage}
  const Page = MAP[page] || HomePage
  return <div className="app-root"><Sidebar page={page} setPage={setPage}/><div className="main-content"><Topbar page={page} setPage={setPage}/><Page setPage={setPage}/></div></div>
}

function AuthApp() {
  const [authPage, setAuthPage] = useState('login')
  if (authPage === 'register') return <RegisterPage onNavigate={setAuthPage}/>
  if (authPage === 'forgot')   return <ForgotPasswordPage onNavigate={setAuthPage}/>
  return <LoginPage onNavigate={setAuthPage}/>
}

export default function App() {
  const { user, loading, isAdmin, isDoctor } = useAuth()
  if (loading)  return <LoadingScreen/>
  if (!user)    return <AuthApp/>
  if (isAdmin)  return <AdminApp/>
  if (isDoctor) return <DoctorApp/>
  return <ParentApp/>
}
