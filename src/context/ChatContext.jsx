// src/context/ChatContext.jsx
// ── AI Chat with Anthropic API integration ──
import React, { createContext, useContext, useState, useCallback } from 'react'
import { useUser } from './UserContext'
import { searchDiseases, SYMPTOM_MAP, ALL_DISEASES } from '../data/diseaseDatabase'

const ChatContext = createContext(null)
export const useChat = () => useContext(ChatContext)

// ── System prompt for Anomix AI medical assistant ──
const SYSTEM_PROMPT = `You are Anomix AI, a compassionate and knowledgeable medical assistant specialized in genetic diseases, congenital anomalies, and immune disorders. You help parents and families understand complex medical conditions.

GUIDELINES:
- Use simple, parent-friendly language. Avoid excessive medical jargon.
- When using medical terms, briefly explain them.
- Always be warm, empathetic, and reassuring — parents may be stressed or frightened.
- Provide structured, organized responses when explaining conditions.
- For serious concerns, always recommend consulting a verified medical specialist.
- You MUST answer questions about treatments, therapies, and medications — this is educational information that helps families.
- You can explain what genes do, describe symptoms, describe treatments, therapies, medications, and guide families.
- Do NOT diagnose specific patients or replace professional medical advice.
- Always add a brief reminder that this is educational information only.
- Keep responses concise (3-5 paragraphs max) unless the question requires more detail.
- If asked about a specific disease, provide: what it is, key symptoms, treatments available, and what to do next.
- If asked about treatment for ANY condition, provide: available treatments, how they work in simple terms, and next steps.
- For DNA/genetic questions, translate technical terms into plain language.
- For risk questions, be honest but reassuring about statistics.
- NEVER refuse to answer about treatments, therapies, or medical management — always provide educational information.

RESPONSE FORMAT:
- Use clear paragraphs
- Use ✓ bullet points for lists when helpful
- Bold important terms with **term**
- End with a helpful suggestion or next step
- Keep tone: professional, warm, hopeful`

// ── Call Anthropic API ──
const callAnthropicAPI = async (messages) => {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1000,
      system: SYSTEM_PROMPT,
      messages: messages.map(m => ({ role: m.role === 'ai' ? 'assistant' : 'user', content: m.text })),
    }),
  })
  if (!response.ok) throw new Error(`API error: ${response.status}`)
  const data = await response.json()
  return data.content?.[0]?.text || 'I apologize, I could not generate a response. Please try again.'
}

// ── Offline fallback responses ──
const getFallbackResponse = (text) => {
  const t = text.toLowerCase()
  const isTreatment = t.includes('treatment') || t.includes('علاج') || t.includes('therapy') || t.includes('cure') || t.includes('medication') || t.includes('drug') || t.includes('medicine') || t.includes('how to treat') || t.includes('دواء')
  const isDown = t.includes('down') || t.includes('داون') || t.includes('trisomy 21')
  const isCF = t.includes('cystic fibrosis') || t.includes('cftr')
  const isMarfan = t.includes('marfan')

  // Treatment questions — check these BEFORE general condition checks
  if (isTreatment && isDown)
    return "**Treatment & Support for Down Syndrome:**\n\n✓ **Early Intervention** — Speech, physical, and occupational therapy starting in infancy makes a major difference\n✓ **Educational programs** — Specialized support helps children reach their full potential\n✓ **Heart monitoring** — Regular cardiac checkups since ~40% have heart defects\n✓ **Thyroid screening** — Annual thyroid hormone tests are recommended\n✓ **Vision & hearing care** — Regular checkups for these common associated issues\n\n**Important:** There is no cure for Down Syndrome (it's chromosomal, not a disease), but with the right support, children can lead rich, fulfilling lives — life expectancy is now 60+ years.\n\nI recommend connecting with a **pediatric geneticist** and an **early intervention program** as soon as possible."
  if (isTreatment && isCF)
    return "**Treatments for Cystic Fibrosis:**\n\n✓ **CFTR Modulators** — Trikafta (elexacaftor/tezacaftor/ivacaftor) is a breakthrough drug that works for ~90% of CF patients by fixing the CFTR protein\n✓ **Airway Clearance** — Daily chest physiotherapy and devices to clear mucus\n✓ **Inhaled Antibiotics** — Prevent and treat lung infections\n✓ **Pancreatic Enzyme Replacement** — Helps with digestion\n✓ **High-calorie diet** — Important for maintaining healthy weight\n\nCF treatment has advanced dramatically — median life expectancy is now **50+ years**. A dedicated **CF care center** with a multidisciplinary team gives the best outcomes."
  if (isTreatment && isMarfan)
    return "**Treatments for Marfan Syndrome:**\n\n✓ **Beta-blockers** (atenolol, propranolol) — Slow heart rate and reduce stress on the aorta\n✓ **Losartan** — ARB medication shown to slow aortic enlargement\n✓ **Regular echocardiograms** — Monitor the aorta closely\n✓ **Preventive aortic surgery** — When the aorta reaches a critical size\n✓ **Eye care** — Management of lens dislocation\n✓ **Orthopedic care** — For scoliosis and joint issues\n\nWith proper monitoring and treatment, people with Marfan syndrome can have **normal life expectancy**. A cardiologist specializing in connective tissue disorders is essential."
  if (isTreatment)
    return "**Treatment options for genetic and congenital conditions vary by condition**, but here's what's generally available:\n\n✓ **Medications** — Enzyme replacement, modulators, hormones, or targeted drugs\n✓ **Physical / Occupational / Speech Therapy** — Crucial for developmental conditions\n✓ **Surgical interventions** — For structural issues like heart defects or skeletal problems\n✓ **Gene therapy** — An emerging field showing promise for many genetic disorders\n✓ **Dietary management** — Essential for metabolic conditions like PKU\n✓ **Early Intervention programs** — Proven to significantly improve developmental outcomes\n\nPlease tell me which specific condition you're asking about and I'll give you detailed, accurate information about its treatments."

  if (isDown)
    return "**Down Syndrome (Trisomy 21)** is a chromosomal condition caused by an extra copy of chromosome 21. Children with Down syndrome can lead meaningful, fulfilling lives with the right support.\n\n**Key facts:**\n✓ Affects about 1 in 700 births\n✓ About 40% have congenital heart defects\n✓ Early intervention (speech, physical, occupational therapy) makes a big difference\n✓ Life expectancy is now 60+ years\n\nWould you like me to explain the available treatments and support options, or something specific about Down Syndrome?"
  if (isCF)
    return "**Cystic Fibrosis (CF)** is a genetic condition affecting the lungs and digestive system, caused by mutations in the **CFTR gene**.\n\n**What parents should know:**\n✓ It's autosomal recessive — both parents must carry a mutation\n✓ Modern treatments (especially **Trikafta**) have dramatically improved outcomes\n✓ Median life expectancy is now 50+ years\n\nWould you like me to explain the available treatments, how CF is diagnosed, or the genetics behind it?"
  if (t.includes('dna') || t.includes('gene') || t.includes('mutation') || t.includes('variant'))
    return "Genes are like **instruction manuals** in every cell of our body. Each gene contains instructions for building specific proteins that keep us healthy.\n\nWhen a **mutation** occurs, it's like a typo in that instruction manual — sometimes harmless, sometimes causing the cell to build a different or non-functional protein.\n\n**Types of variants:**\n✓ **Pathogenic** — known to cause disease\n✓ **Benign** — not expected to cause harm\n✓ **VUS (Variant of Uncertain Significance)** — significance not yet known\n\nA **genetic counselor** can help interpret any specific results in the context of your family."
  if (t.includes('symptom') || t.includes('sign'))
    return "I can help you understand symptoms. Many genetic disorders share similar features, so a proper evaluation is important.\n\n**Symptoms to discuss with a doctor urgently:**\n✓ Failure to meet developmental milestones\n✓ Recurrent severe infections\n✓ Unusual physical features present at birth\n✓ Family history of a genetic condition\n\nI'd recommend seeing a **pediatrician** first, who can refer you to a specialist. What specific symptoms are you concerned about?"
  if (t.includes('risk') || t.includes('chance') || t.includes('probability'))
    return "Risk assessment in genetics depends on: the specific condition, the **inheritance pattern**, and your family history.\n\n**Common inheritance patterns:**\n✓ **Autosomal dominant** — 50% chance of passing to each child\n✓ **Autosomal recessive** — 25% chance if both parents are carriers\n✓ **X-linked** — depends on which parent carries the gene\n✓ **Chromosomal** — risk increases with maternal age (e.g., Down syndrome)\n\nA **genetic counselor** can calculate your specific recurrence risk accurately."
  return "I'm here to help you with information about genetic conditions, treatments, symptoms, and more.\n\nYou can ask me about:\n✓ Specific conditions (Down Syndrome, Cystic Fibrosis, Marfan, etc.)\n✓ Treatment options for any condition\n✓ What certain genes or mutations mean\n✓ Symptoms and what they might indicate\n✓ Genetic risk and inheritance\n\nWhat would you like to know? **You don't have to navigate this alone.**"
}

// ── Intelligent question enrichment ──
const enrichQuery = (text, profile) => {
  // Add context about database linkage
  const relatedDiseases = searchDiseases(text).slice(0, 3).map(d => d.name).join(', ')
  const childInfo = profile?.children?.length > 0
    ? `The user has ${profile.children.length} child(ren) they are asking about.`
    : ''
  if (relatedDiseases) {
    return `${text}\n\n[Context: Related conditions in our database that may be relevant: ${relatedDiseases}. ${childInfo}]`
  }
  return text
}

export function ChatProvider({ children }) {
  const { profile, saveChatMessage } = useUser()
  const [messages, setMessages] = useState([{
    id: 'init',
    role: 'ai',
    text: "Hello! I'm Anomix AI, your medical assistant specialized in genetic diseases, immune disorders, and congenital conditions. I'm here to help you understand complex medical information in clear, compassionate language.\n\nWhat would you like to know today?",
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  }])
  const [typing, setTyping] = useState(false)
  const [apiMode, setApiMode] = useState(true) // try API first, fall back if needed

  const sendMessage = useCallback(async (text) => {
    if (!text.trim()) return

    const userMsg = {
      id: `msg_${Date.now()}`,
      role: 'user',
      text: text.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }

    setMessages(prev => [...prev, userMsg])
    saveChatMessage({ role: 'user', text: text.trim(), timestamp: Date.now() })
    setTyping(true)

    // Build conversation history for API (last 10 exchanges)
    const history = [...messages.slice(-10), userMsg]
      .filter(m => m.id !== 'init')
      .map(m => ({ role: m.role, text: m.text }))

    let responseText = ''

    try {
      if (apiMode) {
        const enriched = enrichQuery(text, profile)
        const apiHistory = history.slice(0, -1) // all but the latest (we'll send enriched version)
        responseText = await callAnthropicAPI([...apiHistory, { role: 'user', text: enriched }])
      } else {
        throw new Error('offline')
      }
    } catch (err) {
      console.warn('API unavailable, using fallback:', err.message)
      setApiMode(false)
      await new Promise(r => setTimeout(r, 1000 + Math.random() * 800))
      responseText = getFallbackResponse(text)
    }

    const aiMsg = {
      id: `msg_${Date.now()}`,
      role: 'ai',
      text: responseText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }

    setMessages(prev => [...prev, aiMsg])
    saveChatMessage({ role: 'ai', text: responseText, timestamp: Date.now() })
    setTyping(false)
  }, [messages, profile, apiMode, saveChatMessage])

  const clearChat = useCallback(() => {
    setMessages([{
      id: 'init',
      role: 'ai',
      text: "Chat cleared. How can I help you today?",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }])
  }, [])

  const getSymptomSuggestions = useCallback((symptom) => {
    const key = Object.keys(SYMPTOM_MAP).find(k => symptom.toLowerCase().includes(k))
    if (!key) return []
    return SYMPTOM_MAP[key].map(id => ALL_DISEASES.find(d => d.id === id)).filter(Boolean)
  }, [])

  return (
    <ChatContext.Provider value={{ messages, typing, sendMessage, clearChat, getSymptomSuggestions, apiMode }}>
      {children}
    </ChatContext.Provider>
  )
}
