// src/pages/parent/ChatPage.jsx
import React, { useRef, useEffect, useState } from 'react'
import { useChat } from '../../context/ChatContext'
import { useUser } from '../../context/UserContext'
import { Disclaimer, Spinner } from '../../components/shared/UIComponents'
import { ISend, IMic, IUpload } from '../../components/Icons'

const SUGGESTIONS = [
  'What is Down Syndrome?',
  'What does the CFTR gene do?',
  'Is Fragile X syndrome curable?',
  'What specialists does my child need?',
  'How is genetic risk calculated?',
  'What does a VUS result mean?',
]

// Render AI message text with basic markdown (bold, bullets)
function MessageText({ text }) {
  const lines = text.split('\n').filter(l => l !== undefined)
  return (
    <div style={{ fontSize: 14, lineHeight: 1.7, color: 'inherit' }}>
      {lines.map((line, i) => {
        if (!line.trim()) return <br key={i}/>
        // Bold **text**
        const parts = line.split(/(\*\*[^*]+\*\*)/g).map((p, j) =>
          p.startsWith('**') && p.endsWith('**')
            ? <strong key={j} style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{p.slice(2, -2)}</strong>
            : p
        )
        // Bullet points
        if (line.trim().startsWith('✓') || line.trim().startsWith('•')) {
          return <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 4 }}><span style={{ color: 'var(--teal)', flexShrink: 0 }}>{line.trim()[0]}</span><span>{parts.map((p, j) => typeof p === 'string' ? p.replace(/^[✓•]\s*/, '') : p)}</span></div>
        }
        return <p key={i} style={{ marginBottom: 6 }}>{parts}</p>
      })}
    </div>
  )
}

export function ChatPage({ setPage }) {
  const { messages, typing, sendMessage, clearChat, apiMode } = useChat()
  const { displayName } = useUser()
  const [input, setInput] = useState('')
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  const send = (text) => {
    const msg = text || input.trim()
    if (!msg) return
    setInput('')
    sendMessage(msg)
  }

  return (
    <div style={{ padding: 24, height: 'calc(100vh - 57px)', display: 'flex', flexDirection: 'column' }}>
      <div style={{ marginBottom: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h1 className="page-title" style={{ fontSize: 22 }}>AI Medical Assistant</h1>
            <p className="page-sub" style={{ fontSize: 13 }}>Ask anything about genetic conditions, symptoms, genes, or treatments.</p>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            {/* API mode indicator */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: apiMode ? 'var(--teal)' : 'var(--gold)', background: apiMode ? 'rgba(29,189,166,.1)' : 'rgba(232,201,122,.1)', padding: '4px 10px', borderRadius: 20, border: `1px solid ${apiMode ? 'rgba(29,189,166,.2)' : 'rgba(232,201,122,.2)'}` }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: apiMode ? 'var(--teal)' : 'var(--gold)', display: 'inline-block', animation: 'pulse 2s infinite' }}/>
              {apiMode ? 'Claude AI Active' : 'Smart Fallback Mode'}
            </div>
            <button className="btn btn-ghost btn-sm" onClick={clearChat}>Clear Chat</button>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 18, flex: 1, minHeight: 0 }}>
        {/* Main chat column */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          {/* AI header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', background: 'rgba(29,189,166,.08)', border: '1px solid rgba(29,189,166,.2)', borderRadius: 14, marginBottom: 10 }}>
            <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'linear-gradient(135deg,var(--teal-dim),var(--lavender-dim))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🤖</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600 }}>Anomix AI Medical Assistant</div>
              <div style={{ fontSize: 11, color: 'var(--teal)', display: 'flex', alignItems: 'center', gap: 5 }}>
                <span style={{ width: 6, height: 6, background: 'var(--teal)', borderRadius: '50%', display: 'inline-block', animation: 'pulse 2s infinite' }}/>
                Specialized in Genetic Diseases · Immune Disorders · Congenital Conditions
              </div>
            </div>
            <div style={{ marginLeft: 'auto', display: 'flex', gap: 6 }}>
              {['Genetics', 'Immune', 'Congenital'].map(t => <span key={t} className="tag tag-teal" style={{ fontSize: 10 }}>{t}</span>)}
            </div>
          </div>

          <Disclaimer context="chat"/>

          {/* Messages */}
          <div className="card" style={{ flex: 1, padding: 18, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 12 }}>
            {messages.map((m) => (
              <div key={m.id} style={{ display: 'flex', gap: 10, flexDirection: m.role === 'user' ? 'row-reverse' : 'row', alignItems: 'flex-end' }}>
                {m.role === 'ai' && (
                  <div style={{ width: 30, height: 30, borderRadius: '50%', background: 'linear-gradient(135deg,var(--teal-dim),var(--lavender-dim))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, flexShrink: 0 }}>🤖</div>
                )}
                {m.role === 'user' && (
                  <div style={{ width: 30, height: 30, borderRadius: '50%', background: 'linear-gradient(135deg,var(--teal),var(--lavender))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, flexShrink: 0, color: 'white' }}>
                    {(displayName || 'U')[0].toUpperCase()}
                  </div>
                )}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 3, maxWidth: '78%', alignItems: m.role === 'user' ? 'flex-end' : 'flex-start' }}>
                  <div className={`chat-bubble ${m.role === 'ai' ? 'chat-ai' : 'chat-user'}`}>
                    {m.role === 'ai' ? <MessageText text={m.text}/> : m.text}
                  </div>
                  <span style={{ fontSize: 10, color: 'var(--text-tertiary)' }}>{m.time}</span>
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {typing && (
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-end' }}>
                <div style={{ width: 30, height: 30, borderRadius: '50%', background: 'linear-gradient(135deg,var(--teal-dim),var(--lavender-dim))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>🤖</div>
                <div className="chat-bubble chat-ai" style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '12px 16px' }}>
                  {[0, 1, 2].map(i => <span key={i} style={{ width: 7, height: 7, background: 'var(--teal)', borderRadius: '50%', display: 'inline-block', animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite` }}/>)}
                </div>
              </div>
            )}
            <div ref={bottomRef}/>
          </div>

          {/* Suggestions */}
          <div style={{ display: 'flex', gap: 7, marginBottom: 10, flexWrap: 'wrap' }}>
            {SUGGESTIONS.map(s => (
              <button key={s} className="btn btn-ghost btn-sm" onClick={() => send(s)} style={{ fontSize: 11 }}>{s}</button>
            ))}
          </div>

          {/* Input bar */}
          <div className="chat-input-bar">
            <button style={{ background: 'none', border: 'none', color: 'var(--text-tertiary)', cursor: 'pointer', padding: 4 }} title="Voice input (coming soon)" onClick={() => alert('Voice input coming in v3')}>
              <IMic/>
            </button>
            <input
              className="chat-input"
              placeholder={`Ask about a condition, gene, symptom, or treatment…`}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && !e.shiftKey && !typing && send()}
              disabled={typing}
            />
            <button style={{ background: 'none', border: 'none', color: 'var(--text-tertiary)', cursor: 'pointer', padding: 4 }} title="Attach file (coming soon)">
              <IUpload/>
            </button>
            <button className="btn btn-primary btn-sm" onClick={() => send()} disabled={!input.trim() || typing}>
              {typing ? <Spinner size={14}/> : <ISend/>}
            </button>
          </div>
        </div>

        {/* Side panel */}
        <div style={{ width: 230, display: 'flex', flexDirection: 'column', gap: 14, flexShrink: 0 }}>
          <div className="card" style={{ padding: 16 }}>
            <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 12 }}>🩺 Need a Doctor?</div>
            <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 12 }}>For a personalized consultation with a verified medical specialist, visit our doctor directory.</p>
            <button className="btn btn-outline btn-block btn-sm" onClick={() => setPage('doctors')}>Find Verified Specialists</button>
          </div>

          <div className="card" style={{ padding: 16 }}>
            <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 10 }}>📚 Explore Conditions</div>
            <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 12 }}>Browse our full library of genetic conditions, immune disorders, and congenital anomalies.</p>
            <button className="btn btn-ghost btn-block btn-sm" onClick={() => setPage('library')}>Open Library</button>
          </div>

          <div className="card" style={{ padding: 14, background: 'rgba(167,139,250,.07)', border: '1px solid rgba(167,139,250,.18)' }}>
            <div style={{ fontWeight: 600, fontSize: 12, marginBottom: 6, color: 'var(--lavender)' }}>⚠️ Medical Disclaimer</div>
            <div style={{ fontSize: 11, color: 'var(--text-secondary)', lineHeight: 1.65 }}>
              AI responses are for educational purposes only. This is not medical advice. Always consult a qualified healthcare professional for diagnosis and treatment.
            </div>
          </div>

          {messages.length > 3 && (
            <div className="card" style={{ padding: 14 }}>
              <div style={{ fontWeight: 600, fontSize: 12, marginBottom: 8 }}>💾 Chat History</div>
              <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{messages.length} messages in this session. Your history is saved to your profile.</div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
