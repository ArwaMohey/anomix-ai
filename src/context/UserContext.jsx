// src/context/UserContext.jsx
// ── Real user profile system, linked to auth session ──
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { useAuth } from './AuthContext'

const UserContext = createContext(null)
export const useUser = () => useContext(UserContext)

const PROFILE_KEY = (id) => `anomix_profile_${id}`

const DEFAULT_PROFILE = {
  displayName: '',
  phone: '',
  country: '',
  city: '',
  children: [],
  medicalNotes: '',
  preferredLanguage: 'en',
  notifications: true,
  chatHistory: [],
  uploadedReports: [],
  riskAssessments: [],
  savedDiseases: [],
}

export function UserProvider({ children }) {
  const { user } = useAuth()
  const [profile, setProfile] = useState(DEFAULT_PROFILE)
  const [loading, setLoading] = useState(false)
  const [saved, setSaved] = useState(false)

  // Load profile when user changes
  useEffect(() => {
    if (user?.id) {
      try {
        const stored = localStorage.getItem(PROFILE_KEY(user.id))
        if (stored) {
          setProfile(p => ({ ...DEFAULT_PROFILE, ...JSON.parse(stored) }))
        } else {
          // Seed from auth user name
          setProfile(p => ({ ...DEFAULT_PROFILE, displayName: user.name || '' }))
        }
      } catch {
        setProfile({ ...DEFAULT_PROFILE, displayName: user.name || '' })
      }
    } else {
      setProfile(DEFAULT_PROFILE)
    }
  }, [user?.id])

  const saveProfile = useCallback(async (updates) => {
    if (!user?.id) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 500))
    const updated = { ...profile, ...updates }
    setProfile(updated)
    try {
      localStorage.setItem(PROFILE_KEY(user.id), JSON.stringify(updated))
    } catch (e) {
      console.warn('Storage full')
    }
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
    setLoading(false)
    return updated
  }, [profile, user?.id])

  const addChild = useCallback((child) => {
    const updated = { ...profile, children: [...(profile.children || []), { ...child, id: `child_${Date.now()}` }] }
    saveProfile(updated)
  }, [profile, saveProfile])

  const removeChild = useCallback((childId) => {
    saveProfile({ children: profile.children.filter(c => c.id !== childId) })
  }, [profile, saveProfile])

  const saveChatMessage = useCallback((message) => {
    const updated = { ...profile, chatHistory: [...(profile.chatHistory || []).slice(-49), message] }
    setProfile(updated)
    try {
      localStorage.setItem(PROFILE_KEY(user?.id), JSON.stringify(updated))
    } catch {}
  }, [profile, user?.id])

  const saveRiskAssessment = useCallback((assessment) => {
    const updated = { ...profile, riskAssessments: [{ ...assessment, id: `risk_${Date.now()}`, date: new Date().toISOString() }, ...(profile.riskAssessments || []).slice(0, 9)] }
    saveProfile(updated)
  }, [profile, saveProfile])

  const toggleSavedDisease = useCallback((diseaseId) => {
    const saved = profile.savedDiseases || []
    const updated = saved.includes(diseaseId) ? saved.filter(id => id !== diseaseId) : [...saved, diseaseId]
    saveProfile({ savedDiseases: updated })
  }, [profile, saveProfile])

  // Computed display name — always from real user data
  const displayName = profile.displayName || user?.name || 'User'
  const initials = displayName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || '??'
  const greeting = () => {
    const h = new Date().getHours()
    if (h < 12) return 'Good morning'
    if (h < 17) return 'Good afternoon'
    return 'Good evening'
  }

  return (
    <UserContext.Provider value={{
      profile, displayName, initials, loading, saved,
      greeting: greeting(),
      saveProfile, addChild, removeChild,
      saveChatMessage, saveRiskAssessment, toggleSavedDisease,
    }}>
      {children}
    </UserContext.Provider>
  )
}
