// src/components/layout/Topbar.jsx
import React, { useState, useRef, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useUser } from '../../context/UserContext'
import { ISearch, IBell } from '../Icons'

// Quick searchable items
const SEARCH_ITEMS = [
  { label: 'Risk Calculator',    page: 'risk',      icon: '🧬', category: 'Tool' },
  { label: 'DNA Analysis',       page: 'dna',       icon: '🔬', category: 'Tool' },
  { label: 'AI Assistant',       page: 'chat',      icon: '💬', category: 'Tool' },
  { label: 'Disease Library',    page: 'library',   icon: '📚', category: 'Tool' },
  { label: 'Find Doctors',       page: 'doctors',   icon: '🩺', category: 'Tool' },
  { label: 'Dashboard',          page: 'dashboard', icon: '📊', category: 'Page' },
  { label: 'Stories',            page: 'stories',   icon: '📖', category: 'Page' },
  { label: 'Settings',           page: 'settings',  icon: '⚙️', category: 'Page' },
  { label: 'Down Syndrome',      page: 'library',   icon: '🧬', category: 'Disease' },
  { label: 'Cystic Fibrosis',    page: 'library',   icon: '🫁', category: 'Disease' },
  { label: 'Marfan Syndrome',    page: 'library',   icon: '🦴', category: 'Disease' },
  { label: 'SCID',               page: 'library',   icon: '🛡️', category: 'Disease' },
  { label: 'Cleft Palate',       page: 'library',   icon: '👶', category: 'Disease' },
  { label: 'PKU',                page: 'library',   icon: '⚗️', category: 'Disease' },
  { label: 'Achondroplasia',     page: 'library',   icon: '🧩', category: 'Disease' },
  { label: 'CFTR Gene',          page: 'chat',      icon: '🔬', category: 'Gene' },
  { label: 'FGFR2 Gene',         page: 'chat',      icon: '🔬', category: 'Gene' },
  { label: 'FBN1 Gene',          page: 'chat',      icon: '🔬', category: 'Gene' },
]

export default function Topbar({ page, setPage }) {
  const { isAdmin, isDoctor } = useAuth()
  const { displayName } = useUser()
  const roleColor = isAdmin ? '#E8C97A' : isDoctor ? '#A78BFA' : '#1DBDA6'
  const initials = (displayName||'U').split(' ').map(n=>n[0]).join('').toUpperCase().slice(0,2)
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const inputRef = useRef(null)
  const wrapRef = useRef(null)

  const results = query.trim().length > 0
    ? SEARCH_ITEMS.filter(i => i.label.toLowerCase().includes(query.toLowerCase())).slice(0, 6)
    : []

  useEffect(() => {
    const handler = (e) => { if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const handleSelect = (item) => {
    if (setPage) setPage(item.page)
    setQuery('')
    setOpen(false)
  }

  return (
    <header className="topbar">
      <div ref={wrapRef} style={{display:'flex',alignItems:'center',gap:10,flex:1,position:'relative'}}>
        <div style={{color:'var(--text-tertiary)',flexShrink:0}}><ISearch/></div>
        <input
          ref={inputRef}
          className="topbar-search"
          placeholder="Search diseases, genes, tools..."
          style={{border:'none',background:'transparent',padding:'6px 0',flex:1,outline:'none'}}
          value={query}
          onChange={e=>{ setQuery(e.target.value); setOpen(true) }}
          onFocus={()=>setOpen(true)}
          onKeyDown={e=>{ if(e.key==='Escape'){setQuery('');setOpen(false)} if(e.key==='Enter'&&results.length>0) handleSelect(results[0]) }}
        />
        {open && results.length > 0 && (
          <div style={{position:'absolute',top:'calc(100% + 10px)',left:0,right:0,background:'var(--navy)',border:'1px solid var(--glass-border)',borderRadius:12,boxShadow:'0 8px 32px rgba(0,0,0,.4)',zIndex:1000,overflow:'hidden'}}>
            {results.map((item,i)=>(
              <div key={i} onClick={()=>handleSelect(item)} style={{display:'flex',alignItems:'center',gap:12,padding:'10px 16px',cursor:'pointer',transition:'background .15s',borderBottom:i<results.length-1?'1px solid rgba(255,255,255,.05)':'none'}}
                onMouseEnter={e=>e.currentTarget.style.background='rgba(29,189,166,.08)'}
                onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
                <span style={{fontSize:16,flexShrink:0}}>{item.icon}</span>
                <span style={{fontSize:13,flex:1}}>{item.label}</span>
                <span style={{fontSize:10,color:'var(--text-tertiary)',background:'var(--glass)',padding:'2px 7px',borderRadius:10}}>{item.category}</span>
              </div>
            ))}
          </div>
        )}
        {open && query.trim().length > 0 && results.length === 0 && (
          <div style={{position:'absolute',top:'calc(100% + 10px)',left:0,right:0,background:'var(--navy)',border:'1px solid var(--glass-border)',borderRadius:12,zIndex:1000,padding:'14px 16px',fontSize:13,color:'var(--text-secondary)'}}>
            No results for "<strong>{query}</strong>"
          </div>
        )}
      </div>
      <div style={{display:'flex',alignItems:'center',gap:14,marginLeft:'auto'}}>
        {isAdmin && <span style={{fontSize:12,color:'var(--gold)',fontWeight:600,background:'rgba(232,201,122,.12)',border:'1px solid rgba(232,201,122,.2)',padding:'4px 10px',borderRadius:20}}>⚡ Admin Mode</span>}
        {isDoctor && <span style={{fontSize:12,color:'var(--lavender)',fontWeight:600,background:'rgba(167,139,250,.12)',border:'1px solid rgba(167,139,250,.2)',padding:'4px 10px',borderRadius:20}}>🩺 Doctor Portal</span>}
        <div style={{position:'relative',cursor:'pointer',color:'var(--text-secondary)'}}><IBell/><span className="notification-dot" style={{background:isAdmin?'var(--red)':'var(--teal)'}}/></div>
        <div style={{width:34,height:34,borderRadius:'50%',background:`linear-gradient(135deg,${roleColor}99,${roleColor}55)`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:13,fontWeight:600,cursor:'pointer',color:'white',flexShrink:0}}>
          {initials}
        </div>
      </div>
    </header>
  )
}
