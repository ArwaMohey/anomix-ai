// src/pages/parent/LibraryPage.jsx
import React, { useState, useMemo, useCallback } from 'react'
import { ALL_DISEASES, searchDiseases, DISEASE_CATEGORIES } from '../../data/diseaseDatabase'
import { SeverityBadge, EmptyState } from '../../components/shared/UIComponents'
import { IArrowL, IChevR, ISearch } from '../../components/Icons'

// ─── Disease Detail ───────────────────────────────────────────────────
function DiseaseDetail({ disease: d, onBack, setPage }) {
  const [openTab, setOpenTab] = useState('overview')
  const isFull = d.tier === 'core'

  const TABS = isFull
    ? [['overview', 'Overview'], ['symptoms', 'Symptoms'], ['diagnosis', 'Diagnosis'], ['treatment', 'Treatment'], ['genes', 'Genetics']]
    : [['overview', 'Overview'], ['genes', 'Genetics']]

  return (
    <div className="page-pad">
      <button onClick={onBack} className="btn btn-ghost btn-sm" style={{ marginBottom: 20, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
        <IArrowL/> Back to Library
      </button>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 20, marginBottom: 24 }}>
        <div style={{ fontSize: 56, lineHeight: 1 }}>{d.emoji}</div>
        <div style={{ flex: 1 }}>
          <h1 className="page-title" style={{ fontSize: 26, marginBottom: 10 }}>{d.name}</h1>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <span className="tag tag-teal">{d.category}</span>
            <SeverityBadge level={d.severity}/>
            {d.inheritance && <span className="tag tag-lavender">{d.inheritance}</span>}
            {d.treatment && <span className="tag tag-verified">Treatment Available</span>}
            <span className="tag" style={{ background: 'rgba(255,255,255,.06)', color: 'var(--text-tertiary)', fontSize: 10 }}>
              {d.tier === 'core' ? '★ Full Clinical Detail' : 'Extended Database'}
            </span>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      {(d.prevalence || d.chromosome) && (
        <div style={{ display: 'flex', gap: 0, background: 'rgba(29,189,166,.07)', border: '1px solid rgba(29,189,166,.18)', borderRadius: 12, marginBottom: 22, overflow: 'hidden' }}>
          {[d.prevalence && ['Prevalence', d.prevalence], d.chromosome && ['Chromosome', d.chromosome], d.gene && ['Gene(s)', d.gene.split(',')[0]]].filter(Boolean).map(([k, v], i, arr) => (
            <div key={k} style={{ flex: 1, padding: '12px 16px', borderRight: i < arr.length - 1 ? '1px solid rgba(29,189,166,.18)' : 'none' }}>
              <div style={{ fontSize: 10, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '.6px', marginBottom: 4 }}>{k}</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--teal-light)' }}>{v}</div>
            </div>
          ))}
        </div>
      )}

      <div style={{ display: 'flex', gap: 24 }}>
        <div style={{ flex: 2 }}>
          {/* Tabs */}
          <div className="tab-bar" style={{ marginBottom: 20, width: 'fit-content' }}>
            {TABS.map(([id, label]) => <div key={id} className={`tab ${openTab === id ? 'active' : ''}`} onClick={() => setOpenTab(id)}>{label}</div>)}
          </div>

          {openTab === 'overview' && (
            <div>
              <div className="card" style={{ padding: 22, marginBottom: 14 }}>
                <div style={{ fontWeight: 600, marginBottom: 10, color: 'var(--teal-light)', fontSize: 14 }}>📋 Medical Definition</div>
                <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.8 }}>{d.description}</p>
              </div>
              {d.subtypes?.length > 0 && (
                <div className="card" style={{ padding: 22, marginBottom: 14 }}>
                  <div style={{ fontWeight: 600, marginBottom: 10, color: 'var(--teal-light)', fontSize: 14 }}>🔀 Subtypes</div>
                  {d.subtypes.map((s, i) => <div key={i} style={{ fontSize: 13, color: 'var(--text-secondary)', padding: '5px 0', borderBottom: i < d.subtypes.length - 1 ? '1px solid var(--glass-border)' : 'none' }}>• {s}</div>)}
                </div>
              )}
              {d.relatedConditions?.length > 0 && (
                <div className="card" style={{ padding: 22 }}>
                  <div style={{ fontWeight: 600, marginBottom: 10, color: 'var(--teal-light)', fontSize: 14 }}>🔗 Related Conditions</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {d.relatedConditions.map(r => <span key={r} className="tag tag-lavender" style={{ fontSize: 11 }}>{r}</span>)}
                  </div>
                </div>
              )}
            </div>
          )}

          {openTab === 'symptoms' && isFull && (
            <div className="card" style={{ padding: 22 }}>
              <div style={{ fontWeight: 600, marginBottom: 14, color: 'var(--teal-light)', fontSize: 14 }}>🔍 Symptoms & Signs</div>
              {d.symptoms?.map((s, i) => (
                <div key={i} style={{ display: 'flex', gap: 10, fontSize: 14, color: 'var(--text-secondary)', padding: '8px 0', borderBottom: i < d.symptoms.length - 1 ? '1px solid var(--glass-border)' : 'none', lineHeight: 1.6 }}>
                  <span style={{ color: 'var(--teal)', flexShrink: 0 }}>✓</span>{s}
                </div>
              ))}
            </div>
          )}

          {openTab === 'diagnosis' && isFull && (
            <div>
              <div className="card" style={{ padding: 22, marginBottom: 14 }}>
                <div style={{ fontWeight: 600, marginBottom: 14, color: 'var(--teal-light)', fontSize: 14 }}>🏥 Diagnosis Methods</div>
                {d.diagnosis?.map((s, i) => (
                  <div key={i} style={{ display: 'flex', gap: 10, fontSize: 14, color: 'var(--text-secondary)', padding: '8px 0', borderBottom: i < d.diagnosis.length - 1 ? '1px solid var(--glass-border)' : 'none', lineHeight: 1.6 }}>
                    <span style={{ color: 'var(--teal)', flexShrink: 0 }}>✓</span>{s}
                  </div>
                ))}
              </div>
              {d.prognosis && (
                <div className="card" style={{ padding: 22 }}>
                  <div style={{ fontWeight: 600, marginBottom: 10, color: 'var(--teal-light)', fontSize: 14 }}>📈 Prognosis</div>
                  <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.75 }}>{d.prognosis}</p>
                </div>
              )}
            </div>
          )}

          {openTab === 'treatment' && isFull && (
            <div className="card" style={{ padding: 22 }}>
              <div style={{ fontWeight: 600, marginBottom: 14, color: 'var(--teal-light)', fontSize: 14 }}>💊 Treatment Options</div>
              {d.treatments?.map((s, i) => (
                <div key={i} style={{ display: 'flex', gap: 10, fontSize: 14, color: 'var(--text-secondary)', padding: '8px 0', borderBottom: i < d.treatments.length - 1 ? '1px solid var(--glass-border)' : 'none', lineHeight: 1.6 }}>
                  <span style={{ color: 'var(--teal)', flexShrink: 0 }}>✓</span>{s}
                </div>
              ))}
            </div>
          )}

          {openTab === 'genes' && (
            <div>
              <div className="card" style={{ padding: 22, marginBottom: 14 }}>
                <div style={{ fontWeight: 600, marginBottom: 14, color: 'var(--teal-light)', fontSize: 14 }}>🧬 Related Genes</div>
                {(d.genes || [d.gene]).filter(Boolean).map(g => (
                  <div key={g} style={{ padding: '8px 12px', background: 'var(--glass)', borderRadius: 8, marginBottom: 8, fontSize: 13, fontFamily: 'monospace', color: 'var(--teal-light)', wordBreak: 'break-all' }}>{g}</div>
                ))}
                {d.chromosome && <div style={{ marginTop: 10, fontSize: 12, color: 'var(--text-tertiary)' }}>Chromosome location: <strong style={{ color: 'var(--text-secondary)' }}>{d.chromosome}</strong></div>}
              </div>
              {d.tags?.length > 0 && (
                <div className="card" style={{ padding: 20 }}>
                  <div style={{ fontWeight: 600, marginBottom: 10, fontSize: 14 }}>🏷️ Search Tags</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                    {d.tags.map(t => <span key={t} className="tag tag-teal" style={{ fontSize: 10 }}>{t}</span>)}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14 }}>
          {d.resources?.length > 0 && (
            <div className="card" style={{ padding: 20 }}>
              <div style={{ fontWeight: 600, marginBottom: 12, fontSize: 14 }}>🌐 Patient Resources</div>
              {d.resources.map(r => <div key={r} style={{ fontSize: 13, color: 'var(--teal)', padding: '7px 0', borderBottom: '1px solid var(--glass-border)', cursor: 'pointer' }}>→ {r}</div>)}
            </div>
          )}
          <div className="card" style={{ padding: 20, background: 'rgba(29,189,166,.07)', border: '1px solid rgba(29,189,166,.22)' }}>
            <div style={{ fontWeight: 600, marginBottom: 8, fontSize: 14, color: 'var(--teal)' }}>Need Help?</div>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 14 }}>Ask our AI assistant or connect with a verified specialist who knows this condition.</p>
            <button className="btn btn-primary btn-block btn-sm" style={{ marginBottom: 8 }} onClick={() => setPage('chat')}>Ask AI Assistant</button>
            <button className="btn btn-outline btn-block btn-sm" onClick={() => setPage('doctors')}>Find Specialist</button>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Main Library Page ────────────────────────────────────────────────
const CATEGORIES = ['All', 'Genetic', 'Immune', 'Congenital']
const SEVERITIES = ['All', 'Low', 'Moderate', 'High']
const TIERS = ['All', 'Core (Full Detail)', 'Extended']

export function LibraryPage({ setPage }) {
  const [selected, setSelected] = useState(null)
  const [query, setQuery] = useState('')
  const [cat, setCat] = useState('All')
  const [severity, setSeverity] = useState('All')
  const [tier, setTier] = useState('All')
  const [page, setLibPage] = useState(1)
  const PER_PAGE = 12

  const filtered = useMemo(() => {
    const base = searchDiseases(query, {
      category: cat,
      severity: severity !== 'All' ? severity : undefined,
    })
    if (tier === 'Core (Full Detail)') return base.filter(d => d.tier === 'core')
    if (tier === 'Extended') return base.filter(d => d.tier === 'extended')
    return base
  }, [query, cat, severity, tier])

  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)
  const totalPages = Math.ceil(filtered.length / PER_PAGE)

  const handleSearch = useCallback((e) => { setQuery(e.target.value); setLibPage(1) }, [])
  const handleCat = useCallback((c) => { setCat(c); setLibPage(1) }, [])

  if (selected) return <DiseaseDetail disease={selected} onBack={() => setSelected(null)} setPage={setPage}/>

  return (
    <div className="page-pad">
      <div style={{ marginBottom: 24 }}>
        <h1 className="page-title">Medical Disease Library</h1>
        <p className="page-sub">Comprehensive, searchable database of {ALL_DISEASES.length}+ genetic conditions, immune disorders, and congenital malformations — explained clearly for families.</p>
      </div>

      {/* Search bar */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 18, alignItems: 'center' }}>
        <div style={{ flex: 1, position: 'relative', maxWidth: 500 }}>
          <div style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-tertiary)' }}><ISearch/></div>
          <input className="topbar-search" style={{ paddingLeft: 38, width: '100%', maxWidth: '100%', padding: '11px 14px 11px 38px', fontSize: 14 }} placeholder="Search by name, gene, symptom, keyword..." value={query} onChange={handleSearch} autoFocus/>
        </div>
        <span style={{ fontSize: 13, color: 'var(--text-tertiary)', flexShrink: 0 }}>{filtered.length} of {ALL_DISEASES.length} conditions</span>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap', alignItems: 'center' }}>
        <div className="tab-bar">
          {CATEGORIES.map(c => <div key={c} className={`tab ${cat === c ? 'active' : ''}`} onClick={() => handleCat(c)}>{c}</div>)}
        </div>
        <select style={{ padding: '8px 12px', background: 'var(--glass)', border: '1px solid var(--glass-border)', borderRadius: 8, color: 'var(--text-secondary)', fontSize: 13, outline: 'none' }} value={severity} onChange={e => { setSeverity(e.target.value); setLibPage(1) }}>
          {SEVERITIES.map(s => <option key={s} value={s}>{s === 'All' ? 'All Severities' : `${s} Severity`}</option>)}
        </select>
        <select style={{ padding: '8px 12px', background: 'var(--glass)', border: '1px solid var(--glass-border)', borderRadius: 8, color: 'var(--text-secondary)', fontSize: 13, outline: 'none' }} value={tier} onChange={e => { setTier(e.target.value); setLibPage(1) }}>
          {TIERS.map(t => <option key={t} value={t}>{t === 'All' ? 'All Entries' : t}</option>)}
        </select>
        {(query || cat !== 'All' || severity !== 'All' || tier !== 'All') && (
          <button className="btn btn-ghost btn-sm" onClick={() => { setQuery(''); setCat('All'); setSeverity('All'); setTier('All'); setLibPage(1) }}>✕ Clear filters</button>
        )}
      </div>

      {/* Disease grid */}
      {paginated.length === 0 ? (
        <EmptyState icon="🔍" title="No conditions found" description="Try different search terms or remove filters. You can search by condition name, gene symbol, or symptom."/>
      ) : (
        <>
          <div className="grid-3">
            {paginated.map(d => (
              <div key={d.id} className="card" style={{ padding: 20, cursor: 'pointer' }} onClick={() => setSelected(d)}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                  <div style={{ fontSize: 32 }}>{d.emoji}</div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
                    <SeverityBadge level={d.severity}/>
                    {d.tier === 'core' && <span style={{ fontSize: 9, color: 'var(--gold)', background: 'rgba(232,201,122,.1)', border: '1px solid rgba(232,201,122,.2)', padding: '1px 6px', borderRadius: 10, fontWeight: 600 }}>★ CORE</span>}
                  </div>
                </div>
                <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 3 }}>{d.name}</div>
                <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginBottom: 10 }}>{d.category} Disorder</div>
                <div style={{ fontSize: 11, fontFamily: 'monospace', color: d.color, background: `${d.color}15`, padding: '3px 8px', borderRadius: 5, display: 'inline-block', marginBottom: 12 }}>{d.gene?.split(',')[0]}</div>
                <div style={{ fontSize: 11, color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: 12, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>{d.description}</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 11, color: d.treatment ? 'var(--teal)' : 'var(--text-tertiary)' }}>{d.treatment ? '✓ Treatment available' : '○ Supportive care'}</span>
                  <IChevR/>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 28, alignItems: 'center' }}>
              <button className="btn btn-ghost btn-sm" disabled={page === 1} onClick={() => setLibPage(p => p - 1)}>← Prev</button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                <button key={p} className={`btn btn-sm ${p === page ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setLibPage(p)} style={{ minWidth: 36 }}>{p}</button>
              ))}
              <button className="btn btn-ghost btn-sm" disabled={page === totalPages} onClick={() => setLibPage(p => p + 1)}>Next →</button>
            </div>
          )}
        </>
      )}

      {/* Search tips */}
      {!query && (
        <div style={{ marginTop: 24, padding: '14px 18px', background: 'var(--glass)', border: '1px solid var(--glass-border)', borderRadius: 12 }}>
          <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>
            💡 <strong style={{ color: 'var(--text-secondary)' }}>Search tips:</strong> Try searching by gene name (e.g. "CFTR", "FGFR3"), symptom keyword (e.g. "seizures", "heart"), or condition name. Autocomplete results appear as you type.
          </div>
        </div>
      )}
    </div>
  )
}
