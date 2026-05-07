// src/context/DoctorContext.jsx
// Complete doctor verification & management system
import React, { createContext, useContext, useState, useCallback } from 'react'

const DoctorContext = createContext(null)
export const useDoctors = () => useContext(DoctorContext)

// ── Doctor verification statuses ──
export const DOC_STATUS = {
  PENDING:  'pending',   // Under admin review — HIDDEN from users
  VERIFIED: 'verified',  // Approved — visible to users
  REJECTED: 'rejected',  // Rejected — hidden with reason
  SUSPENDED:'suspended', // Temporarily suspended
}

// ── Initial doctor applications store ──
// In production: fetched from secure backend API
const INITIAL_APPLICATIONS = [
  {
    id: 'app_001',
    doctorId: 'doc_001',
    userId: 'usr_003',
    status: DOC_STATUS.VERIFIED,
    submittedAt: '2024-02-10',
    reviewedAt: '2024-02-12',
    reviewedBy: 'admin@anomix.ai',
    rejectionReason: null,
    adminNotes: 'Verified via Cairo University Hospital staff directory and medical syndicate registry.',
    documents: {
      license: { name: 'medical_license_2024.pdf', uploaded: true, verified: true },
      certification: { name: 'genetics_cert.pdf', uploaded: true, verified: true },
      id: { name: 'national_id.pdf', uploaded: true, verified: true },
    },
    profile: {
      fullName: 'Dr. Amal Al-Rashid',
      specialty: 'Genetic Counselor',
      subspecialties: ['Chromosomal Disorders', 'Prenatal Genetics', 'Carrier Screening'],
      country: 'Egypt',
      city: 'Cairo',
      hospital: 'Cairo University Hospital',
      department: 'Department of Medical Genetics',
      experience: 14,
      professionalEmail: 'amal.alrashid@cumed.edu.eg',
      phone: '+20-10-XXXX-XXXX',
      bio: 'Dr. Al-Rashid has dedicated 14 years to supporting families navigating chromosomal conditions and prenatal genetic diagnoses, bringing both medical precision and compassionate communication to every consultation.',
      languages: ['Arabic', 'English', 'French'],
      consultationTypes: ['chat', 'video'],
      availability: 'Sun–Thu, 9:00 AM – 5:00 PM (Cairo Time)',
      linkedIn: 'linkedin.com/in/amal-alrashid',
      website: null,
      rating: 4.9,
      reviewCount: 47,
      responseTime: '< 2 hours',
      initials: 'AA',
      color: '#1DBDA6',
    }
  },
  {
    id: 'app_002',
    doctorId: 'doc_002',
    userId: null,
    status: DOC_STATUS.PENDING,
    submittedAt: '2025-04-28',
    reviewedAt: null,
    reviewedBy: null,
    rejectionReason: null,
    adminNotes: '',
    documents: {
      license: { name: 'MB_license.pdf', uploaded: true, verified: false },
      certification: { name: 'immunology_board.pdf', uploaded: true, verified: false },
      id: { name: null, uploaded: false, verified: false },
    },
    profile: {
      fullName: 'Dr. Michael Brennan',
      specialty: 'Pediatric Immunologist',
      subspecialties: ['Primary Immunodeficiency', 'SCID', 'Bone Marrow Transplant'],
      country: 'USA',
      city: 'Boston, MA',
      hospital: "Boston Children's Hospital",
      department: 'Division of Immunology',
      experience: 22,
      professionalEmail: 'mbrennan@bch.harvard.edu',
      phone: '+1-617-XXX-XXXX',
      bio: 'Internationally recognized pediatric immunologist with 22 years experience in treating primary immunodeficiencies and performing stem cell transplants.',
      languages: ['English', 'Spanish'],
      consultationTypes: ['video'],
      availability: 'Mon–Fri, 2:00–5:00 PM (EST)',
      linkedIn: null,
      website: 'bch.harvard.edu/staff/brennan',
      rating: null,
      reviewCount: 0,
      responseTime: 'Within 24 hours',
      initials: 'MB',
      color: '#A78BFA',
    }
  },
  {
    id: 'app_003',
    doctorId: 'doc_003',
    userId: null,
    status: DOC_STATUS.REJECTED,
    submittedAt: '2025-03-15',
    reviewedAt: '2025-03-18',
    reviewedBy: 'admin@anomix.ai',
    rejectionReason: 'License number could not be verified with the Saudi Commission for Health Specialties registry. Please resubmit with updated credentials.',
    adminNotes: 'License number provided (SC-XXXX) returned no results in SCFHS database. Possible transcription error.',
    documents: {
      license: { name: 'lic_incomplete.pdf', uploaded: true, verified: false },
      certification: { name: null, uploaded: false, verified: false },
      id: { name: 'id_scan.pdf', uploaded: true, verified: false },
    },
    profile: {
      fullName: 'Dr. Yousef Al-Mutairi',
      specialty: 'Pediatric Surgeon',
      subspecialties: ['Craniofacial', 'Cleft Repair'],
      country: 'Saudi Arabia',
      city: 'Riyadh',
      hospital: 'King Fahad Medical City',
      department: 'Pediatric Surgery',
      experience: 11,
      professionalEmail: 'y.almutairi@kfmc.med.sa',
      phone: '+966-XX-XXXX-XXXX',
      bio: '',
      languages: ['Arabic', 'English'],
      consultationTypes: ['chat'],
      availability: 'Mon–Thu',
      linkedIn: null, website: null,
      rating: null, reviewCount: 0,
      responseTime: null, initials: 'YM', color: '#E8C97A',
    }
  },
]

// ── Verified reviews store ── 
const INITIAL_REVIEWS = [
  {
    id: 'rev_001', doctorId: 'doc_001', userId: 'usr_001',
    userName: 'Sarah H.', rating: 5,
    text: 'Dr. Al-Rashid explained everything clearly and made us feel supported throughout our journey.',
    date: '2024-03-20', verified: true
  },
]

export function DoctorProvider({ children }) {
  const [applications, setApplications] = useState(INITIAL_APPLICATIONS)
  const [reviews] = useState(INITIAL_REVIEWS)
  const [loading, setLoading] = useState(false)

  // ── Only return VERIFIED doctors (safe for user-facing display) ──
  const verifiedDoctors = applications
    .filter(a => a.status === DOC_STATUS.VERIFIED)
    .map(a => ({ ...a.profile, doctorId: a.doctorId, applicationId: a.id }))

  // ── Submit new doctor application ──
  const submitApplication = useCallback(async (profileData, documents) => {
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    const newApp = {
      id: `app_${Date.now()}`,
      doctorId: `doc_${Date.now()}`,
      userId: null,
      status: DOC_STATUS.PENDING,
      submittedAt: new Date().toISOString().split('T')[0],
      reviewedAt: null,
      reviewedBy: null,
      rejectionReason: null,
      adminNotes: '',
      documents: {
        license: { name: documents.license?.name || null, uploaded: !!documents.license, verified: false },
        certification: { name: documents.certification?.name || null, uploaded: !!documents.certification, verified: false },
        id: { name: documents.id?.name || null, uploaded: !!documents.id, verified: false },
      },
      profile: { ...profileData, rating: null, reviewCount: 0, responseTime: null, initials: profileData.fullName.split(' ').map(n=>n[0]).join('').toUpperCase().slice(0,2), color: '#1DBDA6' }
    }
    setApplications(prev => [newApp, ...prev])
    setLoading(false)
    return newApp
  }, [])

  // ── Admin: approve doctor ──
  const approveDoctor = useCallback(async (applicationId, adminNotes = '') => {
    setLoading(true)
    await new Promise(r => setTimeout(r, 600))
    setApplications(prev => prev.map(a =>
      a.id === applicationId
        ? { ...a, status: DOC_STATUS.VERIFIED, reviewedAt: new Date().toISOString().split('T')[0], reviewedBy: 'admin@anomix.ai', adminNotes,
            documents: { license:{...a.documents.license,verified:true}, certification:{...a.documents.certification,verified:true}, id:{...a.documents.id,verified:true} }
          }
        : a
    ))
    setLoading(false)
  }, [])

  // ── Admin: reject doctor ──
  const rejectDoctor = useCallback(async (applicationId, reason) => {
    setLoading(true)
    await new Promise(r => setTimeout(r, 600))
    setApplications(prev => prev.map(a =>
      a.id === applicationId
        ? { ...a, status: DOC_STATUS.REJECTED, reviewedAt: new Date().toISOString().split('T')[0], reviewedBy: 'admin@anomix.ai', rejectionReason: reason }
        : a
    ))
    setLoading(false)
  }, [])

  // ── Admin: suspend doctor ──
  const suspendDoctor = useCallback((applicationId) => {
    setApplications(prev => prev.map(a =>
      a.id === applicationId ? { ...a, status: DOC_STATUS.SUSPENDED } : a
    ))
  }, [])

  // ── Admin: reinstate doctor ──
  const reinstateDoctor = useCallback((applicationId) => {
    setApplications(prev => prev.map(a =>
      a.id === applicationId ? { ...a, status: DOC_STATUS.VERIFIED } : a
    ))
  }, [])

  const getReviewsForDoctor = useCallback((doctorId) =>
    reviews.filter(r => r.doctorId === doctorId && r.verified), [reviews])

  const stats = {
    total:     applications.length,
    verified:  applications.filter(a => a.status === DOC_STATUS.VERIFIED).length,
    pending:   applications.filter(a => a.status === DOC_STATUS.PENDING).length,
    rejected:  applications.filter(a => a.status === DOC_STATUS.REJECTED).length,
    suspended: applications.filter(a => a.status === DOC_STATUS.SUSPENDED).length,
  }

  return (
    <DoctorContext.Provider value={{
      applications, verifiedDoctors, reviews, loading, stats,
      submitApplication, approveDoctor, rejectDoctor, suspendDoctor, reinstateDoctor,
      getReviewsForDoctor, DOC_STATUS,
    }}>
      {children}
    </DoctorContext.Provider>
  )
}
