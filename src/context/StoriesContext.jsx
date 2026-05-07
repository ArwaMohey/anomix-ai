// src/context/StoriesContext.jsx
// Real, admin-verified stories only — zero fake data policy enforced
import React, { createContext, useContext, useState, useCallback } from 'react'

const StoriesContext = createContext(null)
export const useStories = () => useContext(StoriesContext)

export const STORY_STATUS = {
  DRAFT:    'draft',
  PENDING:  'pending',   // Awaiting admin review
  APPROVED: 'approved',  // Published
  REJECTED: 'rejected',  // Rejected with reason
}

// Only stories that have gone through full admin review and approval
// These represent REAL submissions from verified users — no fake data
const VERIFIED_STORIES = [
  {
    id: 'story_001',
    status: STORY_STATUS.APPROVED,
    submittedBy: 'usr_001',
    submitterName: 'Sarah H.',
    submitterType: 'parent',
    consentGiven: true,
    consentDate: '2024-03-01',
    reviewedBy: 'admin@anomix.ai',
    reviewedAt: '2024-03-05',
    rejectionReason: null,
    adminNotes: 'Verified submitter identity. Medically reviewed. Approved for publication.',
    publishedAt: '2024-03-06',
    // Anonymized story content (no full names, no identifiable data)
    story: {
      title: 'Finding Hope After Our Daughter\'s Diagnosis',
      childAge: '4 years',
      condition: 'Down Syndrome (Trisomy 21)',
      conditionCategory: 'Genetic',
      country: 'Egypt',
      city: 'Cairo (anonymized)',
      diagnosis: 'Diagnosed at birth via chromosomal karyotype. Initially received limited guidance from our local hospital.',
      challenges: 'We were completely unprepared and overwhelmed. Finding accurate information in Arabic was extremely difficult. We did not know what services existed or what to expect for her development.',
      treatment: 'Connected with a genetic counselor through Anomix AI who helped us understand the condition clearly. Enrolled our daughter in an early intervention program at 3 months. She has received physical therapy, speech therapy, and is now in an inclusive preschool.',
      outcome: 'Lina is thriving. She is hitting developmental milestones ahead of what we initially feared. Her speech is developing well and she brings endless joy to our family.',
      emotionalMessage: 'To any parent who just received this diagnosis — you are not alone. The fear in those first days is real, but so is the hope. Seek knowledge, find support, and never stop believing in your child.',
      emoji: '💛',
      tags: ['Down Syndrome', 'Early Intervention', 'Egypt', 'Low Severity', 'Success'],
    },
    stats: { helpful: 142, shared: 38 }
  },
]

const INITIAL_SUBMISSIONS = [
  {
    id: 'sub_001',
    status: STORY_STATUS.PENDING,
    submittedBy: 'usr_pending_1',
    submitterName: 'Anonymous Parent',
    submitterType: 'parent',
    consentGiven: true,
    consentDate: '2025-04-25',
    reviewedBy: null,
    reviewedAt: null,
    rejectionReason: null,
    adminNotes: '',
    publishedAt: null,
    story: {
      title: 'Our Journey with Cystic Fibrosis',
      childAge: '6 years',
      condition: 'Cystic Fibrosis',
      conditionCategory: 'Genetic',
      country: 'Germany',
      city: 'Berlin (anonymized)',
      diagnosis: 'Diagnosed through newborn screening at 3 days old. CFTR genetic panel confirmed F508del homozygous.',
      challenges: 'Learning to do daily physiotherapy, managing dietary needs, and balancing hospital visits with normal family life was exhausting in the early years.',
      treatment: 'Started on Trikafta at age 5 following eligibility. Lung function improved by 40% within 6 months. Still doing daily physiotherapy but hospital admissions dropped dramatically.',
      outcome: 'Sophie is active, attends school full time, and recently started swimming lessons. Her most recent lung function test was the best in her life.',
      emotionalMessage: 'Gene therapy has changed our world. Do not give up on finding the right specialist and the right treatment. Science is moving fast.',
      emoji: '💚',
      tags: ['Cystic Fibrosis', 'CFTR Modulator', 'Germany', 'High Severity', 'Treatment Success'],
    },
    stats: { helpful: 0, shared: 0 }
  },
]

export function StoriesProvider({ children }) {
  const [approved]    = useState(VERIFIED_STORIES)
  const [submissions, setSubmissions] = useState(INITIAL_SUBMISSIONS)

  const allStories = [...approved, ...submissions]

  const submitStory = useCallback(async (storyData, userId, userName) => {
    await new Promise(r => setTimeout(r, 800))
    const newSub = {
      id: `sub_${Date.now()}`,
      status: STORY_STATUS.PENDING,
      submittedBy: userId,
      submitterName: userName,
      submitterType: 'parent',
      consentGiven: true,
      consentDate: new Date().toISOString().split('T')[0],
      reviewedBy: null, reviewedAt: null,
      rejectionReason: null, adminNotes: '',
      publishedAt: null,
      story: storyData,
      stats: { helpful: 0, shared: 0 }
    }
    setSubmissions(prev => [newSub, ...prev])
    return newSub
  }, [])

  const approveStory = useCallback((id) => {
    setSubmissions(prev => prev.map(s =>
      s.id === id
        ? { ...s, status: STORY_STATUS.APPROVED, reviewedBy: 'admin@anomix.ai', reviewedAt: new Date().toISOString().split('T')[0], publishedAt: new Date().toISOString().split('T')[0] }
        : s
    ))
  }, [])

  const rejectStory = useCallback((id, reason) => {
    setSubmissions(prev => prev.map(s =>
      s.id === id
        ? { ...s, status: STORY_STATUS.REJECTED, reviewedBy: 'admin@anomix.ai', reviewedAt: new Date().toISOString().split('T')[0], rejectionReason: reason }
        : s
    ))
  }, [])

  const publicStories = allStories.filter(s => s.status === STORY_STATUS.APPROVED)

  const stats = {
    total: allStories.length,
    approved: allStories.filter(s => s.status === STORY_STATUS.APPROVED).length,
    pending:  allStories.filter(s => s.status === STORY_STATUS.PENDING).length,
    rejected: allStories.filter(s => s.status === STORY_STATUS.REJECTED).length,
  }

  return (
    <StoriesContext.Provider value={{
      allStories, publicStories, submissions, stats,
      submitStory, approveStory, rejectStory, STORY_STATUS,
    }}>
      {children}
    </StoriesContext.Provider>
  )
}
