// src/context/AuthContext.jsx
// Complete authentication system with JWT simulation, roles, and secure session handling
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'

const AuthContext = createContext(null)
export const useAuth = () => useContext(AuthContext)

// ── Simulated secure storage (in production: use httpOnly cookies + backend JWT) ──
const SESSION_KEY = 'anomix_session_v2'

// ── Mock user database (in production: replace with real API calls) ──
const BASE_USERS = [
  {
    id: 'usr_001', email: 'parent@example.com', password: 'Parent123!',
    role: 'parent', name: 'Sarah Hassan', initials: 'SH',
    verified: true, createdAt: '2024-01-15',
    profile: { children: [], reports: [], chatHistory: [] }
  },
  {
    id: 'usr_002', email: 'admin@anomix.ai', password: 'Admin123!',
    role: 'admin', name: 'Admin User', initials: 'AU',
    verified: true, createdAt: '2023-06-01',
    profile: {}
  },
  {
    id: 'usr_003', email: 'doctor@example.com', password: 'Doctor123!',
    role: 'doctor', name: 'Dr. Amal Al-Rashid', initials: 'AA',
    verified: true, createdAt: '2024-02-10',
    doctorId: 'doc_001',
    profile: {}
  },
]

// Load any previously registered users from sessionStorage
const REGISTERED_USERS_KEY = 'anomix_registered_users'
const getRegisteredUsers = () => {
  try { return JSON.parse(sessionStorage.getItem(REGISTERED_USERS_KEY) || '[]') } catch { return [] }
}
const saveRegisteredUsers = (users) => {
  // Only save the extra registered ones (not base users)
  const extra = users.filter(u => !BASE_USERS.find(b => b.id === u.id))
  sessionStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(extra))
}

// MOCK_USERS is now a live array combining base + registered
const MOCK_USERS = [...BASE_USERS, ...getRegisteredUsers()]

// ── Simulated JWT token generation ──
const generateToken = (userId) => {
  const payload = { userId, iat: Date.now(), exp: Date.now() + 24 * 60 * 60 * 1000 }
  return btoa(JSON.stringify(payload))
}

const parseToken = (token) => {
  try {
    const payload = JSON.parse(atob(token))
    if (payload.exp < Date.now()) return null
    return payload
  } catch { return null }
}

// ── Password validation ──
export const validatePassword = (pw) => {
  const checks = {
    length: pw.length >= 8,
    upper: /[A-Z]/.test(pw),
    lower: /[a-z]/.test(pw),
    number: /\d/.test(pw),
    special: /[!@#$%^&*]/.test(pw),
  }
  const strength = Object.values(checks).filter(Boolean).length
  return { checks, strength, valid: checks.length && checks.upper && checks.lower && checks.number }
}

// ── Email validation ──
export const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [authError, setAuthError] = useState(null)

  // Restore session on mount
  useEffect(() => {
    const stored = sessionStorage.getItem(SESSION_KEY)
    if (stored) {
      try {
        const { token, userData } = JSON.parse(stored)
        const payload = parseToken(token)
        if (payload) {
          setUser(userData)
        } else {
          sessionStorage.removeItem(SESSION_KEY)
        }
      } catch {
        sessionStorage.removeItem(SESSION_KEY)
      }
    }
    setLoading(false)
  }, [])

  const login = useCallback(async (email, password) => {
    setAuthError(null)
    // Simulate API delay
    await new Promise(r => setTimeout(r, 800))

    const found = MOCK_USERS.find(u =>
      u.email.toLowerCase() === email.toLowerCase() && u.password === password
    )
    if (!found) {
      const err = 'Invalid email or password. Please try again.'
      setAuthError(err)
      throw new Error(err)
    }

    const token = generateToken(found.id)
    const userData = {
      id: found.id, email: found.email, role: found.role,
      name: found.name, initials: found.initials,
      verified: found.verified, createdAt: found.createdAt,
      doctorId: found.doctorId || null,
    }
    sessionStorage.setItem(SESSION_KEY, JSON.stringify({ token, userData }))
    setUser(userData)
    return userData
  }, [])

  const register = useCallback(async ({ name, email, password, role = 'parent' }) => {
    setAuthError(null)
    await new Promise(r => setTimeout(r, 1000))

    if (MOCK_USERS.find(u => u.email.toLowerCase() === email.toLowerCase())) {
      const err = 'An account with this email already exists.'
      setAuthError(err)
      throw new Error(err)
    }

    const id = `usr_${Date.now()}`
    const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    const newUser = {
      id, email, role, name, initials,
      verified: role === 'parent',
      createdAt: new Date().toISOString().split('T')[0],
      doctorId: null,
    }
    MOCK_USERS.push({ ...newUser, password, profile: {} })
    saveRegisteredUsers(MOCK_USERS)

    const token = generateToken(id)
    sessionStorage.setItem(SESSION_KEY, JSON.stringify({ token, userData: newUser }))
    setUser(newUser)
    return newUser
  }, [])

  const logout = useCallback(() => {
    sessionStorage.removeItem(SESSION_KEY)
    setUser(null)
    setAuthError(null)
  }, [])

  const resetPassword = useCallback(async (email) => {
    await new Promise(r => setTimeout(r, 800))
    const found = MOCK_USERS.find(u => u.email.toLowerCase() === email.toLowerCase())
    if (!found) throw new Error('No account found with this email address.')
    // In production: send reset email via backend
    return true
  }, [])

  const updateProfile = useCallback((updates) => {
    setUser(prev => {
      const updated = { ...prev, ...updates }
      const stored = sessionStorage.getItem(SESSION_KEY)
      if (stored) {
        const parsed = JSON.parse(stored)
        sessionStorage.setItem(SESSION_KEY, JSON.stringify({ ...parsed, userData: updated }))
      }
      return updated
    })
  }, [])

  return (
    <AuthContext.Provider value={{
      user, loading, authError, setAuthError,
      login, register, logout, resetPassword, updateProfile,
      isParent: user?.role === 'parent',
      isDoctor: user?.role === 'doctor',
      isAdmin:  user?.role === 'admin',
    }}>
      {children}
    </AuthContext.Provider>
  )
}
