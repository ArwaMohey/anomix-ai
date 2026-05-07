// src/pages/parent/RiskCalculator.jsx
// ── Advanced Genetic Risk Calculator ──
import React, { useState, useCallback } from 'react'
import { useUser } from '../../context/UserContext'
import { RiskGauge, Disclaimer, ProgressSteps, Spinner } from '../../components/shared/UIComponents'
import { IChevR, IArrowL, ICheck, IShield } from '../../components/Icons'

// ─── Risk Scoring Engine ───────────────────────────────────────────────
const computeRisk = (form) => {
  let score = 0
  const flags = []
  const recommendations = []

  // ── Age factors ──
  const ma = parseInt(form.motherAge) || 0
  const fa = parseInt(form.fatherAge) || 0
  if (ma >= 35) { score += ma >= 40 ? 18 : 10; flags.push('Advanced maternal age') }
  if (ma < 18)  { score += 6;  flags.push('Young maternal age') }
  if (fa >= 45) { score += 8;  flags.push('Advanced paternal age') }

  // ── Consanguinity ──
  const consanMap = { none: 0, distant: 8, second: 14, first: 22 }
  score += consanMap[form.consanguinity] || 0
  if (form.consanguinity && form.consanguinity !== 'none') {
    flags.push(`Parental consanguinity (${form.consanguinity} cousin)`)
    recommendations.push('Carrier screening for both parents is strongly recommended')
  }

  // ── Family medical history ──
  if (form.familyGeneticDisease)    { score += 20; flags.push('Known genetic disease in family') }
  if (form.familyCongenital)        { score += 14; flags.push('Congenital anomaly in family history') }
  if (form.familyDevDelay)          { score += 10; flags.push('Developmental delay in family history') }
  if (form.familyImmuneDisorder)    { score += 10; flags.push('Immune disorder in family history') }
  if (form.familyMiscarriages)      { score += 8;  flags.push('Recurrent miscarriages in family') }

  // ── History relationships ──
  if (form.affectedSide === 'both') score += 6
  if (form.familyGeneticDisease && form.affectedSide === 'both') {
    flags.push('Bilateral family history increases recurrence risk')
  }

  // ── Pregnancy history ──
  const misCount = parseInt(form.miscarriageCount) || 0
  if (misCount >= 2) { score += 12; flags.push(`${misCount} previous miscarriages`) }
  else if (misCount === 1) { score += 4 }
  if (form.previousStillbirth)  { score += 12; flags.push('Previous stillbirth') }
  if (form.previousAbnormality) { score += 18; flags.push('Previous child with abnormalities') }
  if (form.previousAbnormality) recommendations.push('Chromosomal microarray for the affected child (if not done)')

  // ── Child symptoms ──
  const symScores = {
    devDelay: 10, speechDelay: 6, physicalAbnormality: 12,
    heartDefect: 14, muscleWeakness: 8, immuneIssue: 10,
    seizures: 10, feedingDiff: 6, growthDelay: 6,
  }
  let symTotal = 0
  Object.entries(symScores).forEach(([k, v]) => {
    if (form[`sym_${k}`]) { symTotal += v; flags.push(`Child symptom: ${k.replace(/([A-Z])/g,' $1').toLowerCase()}`) }
  })
  score += Math.min(symTotal, 28) // cap symptom contribution

  // ── Combinations that multiply risk ──
  if (form.familyGeneticDisease && form.consanguinity !== 'none') score += 8
  if (form.previousAbnormality && form.familyGeneticDisease) score += 6
  if (symTotal > 15) { score += 5; flags.push('Multiple co-occurring symptoms increase specificity') }

  // ── Genetic testing ──
  if (form.prevGeneticTest === 'abnormal') {
    score += 20; flags.push('Previous abnormal genetic test result')
    recommendations.push('Full chromosomal microarray and/or WES analysis recommended')
  } else if (form.prevGeneticTest === 'carrier') {
    score += 10; flags.push('Known carrier status')
    recommendations.push('Partner carrier testing is essential to determine recurrence risk')
  }

  // ── Ethnicity-specific risks ──
  const ethMap = {
    ashkenazi: { score: 6, flag: 'Ashkenazi Jewish background (higher risk for specific conditions)', rec: 'Ashkenazi Jewish disease panel (Gaucher, Tay-Sachs, BRCA) recommended' },
    mediterranean: { score: 4, flag: 'Mediterranean background (thalassemia risk)', rec: 'Hemoglobin electrophoresis and thalassemia carrier testing recommended' },
    'african-american': { score: 4, flag: 'West African/African-American background (sickle cell risk)', rec: 'Sickle cell trait carrier testing recommended' },
    'south-asian': { score: 4, flag: 'South Asian background (thalassemia risk)', rec: 'Beta-thalassemia carrier testing recommended' },
  }
  if (form.ethnicity && ethMap[form.ethnicity]) {
    score += ethMap[form.ethnicity].score
    flags.push(ethMap[form.ethnicity].flag)
    recommendations.push(ethMap[form.ethnicity].rec)
  }

  // ── Maternal exposures ──
  if (form.exposureMedication) { score += 6;  flags.push('Teratogenic medication exposure') }
  if (form.exposureIllness)    { score += 6;  flags.push('Significant illness during pregnancy') }
  if (form.exposureEnvironment){ score += 4;  flags.push('Environmental toxin exposure') }

  // ── Build recommendations ──
  if (score >= 20)  recommendations.push('Consultation with a certified genetic counselor within 4–6 weeks')
  if (score >= 30)  recommendations.push('Whole exome sequencing (WES) may be warranted')
  if (ma >= 35)     recommendations.push('Cell-free DNA prenatal screening (NIPT) for any future pregnancy')
  if (form.sym_heartDefect) recommendations.push('Pediatric cardiology evaluation and echocardiogram')
  if (form.sym_immuneIssue) recommendations.push('Pediatric immunology consultation and immune work-up')
  if (form.sym_devDelay)    recommendations.push('Developmental pediatrics assessment and early intervention enrollment')
  if (form.familyMiscarriages && misCount >= 2) recommendations.push('Recurrent pregnancy loss panel (karyotype, antiphospholipid antibodies, thrombophilia screen)')

  // ── Normalize score to 0–100 ──
  const normalized = Math.min(Math.round(score * 1.8), 96)

  // ── Determine risk level ──
  let level, color, levelDesc
  if (normalized < 22) {
    level = 'Low'; color = '#1DBDA6'; levelDesc = 'Your current risk profile suggests a lower-than-average chance of a significant genetic condition. Continue regular prenatal care and routine screening.'
  } else if (normalized < 55) {
    level = 'Moderate'; color = '#E8C97A'; levelDesc = 'Several factors in your profile suggest an elevated risk. While this does not mean a condition is certain, further evaluation by a genetic counselor is recommended.'
  } else {
    level = 'High'; color = '#F48080'; levelDesc = 'Multiple significant risk factors are present. A comprehensive genetic evaluation is strongly recommended as soon as possible. This does not mean a condition is definite — early action enables the best outcomes.'
  }

  // ── Sub-scores ──
  const sub = {
    chromosomal: Math.min(Math.round((((consanMap[form.consanguinity]||0) + (form.familyGeneticDisease?15:0) + (ma>=35?12:0)) / 40) * 100), 95),
    autosomalRecessive: Math.min(Math.round((((consanMap[form.consanguinity]||0)*1.5 + (form.familyGeneticDisease?12:0) + (form.previousAbnormality?15:0)) / 50) * 100), 95),
    immune: Math.min(Math.round(((form.familyImmuneDisorder?20:0) + (form.sym_immuneIssue?20:0)) / 40 * 100), 95),
    congenital: Math.min(Math.round(((form.familyCongenital?15:0) + (form.sym_physicalAbnormality?15:0) + (form.sym_heartDefect?20:0)) / 50 * 100), 95),
  }

  // Remove duplicates
  const uniqueRecs = [...new Set(recommendations)]

  return { score: normalized, level, color, levelDesc, flags: [...new Set(flags)], recommendations: uniqueRecs, sub }
}

// ─── Step Components ──────────────────────────────────────────────────

const SectionTitle = ({ children }) => (
  <h3 style={{ fontSize: 17, fontWeight: 700, fontFamily: 'Syne,sans-serif', marginBottom: 18, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: 8 }}>{children}</h3>
)

const FormGroup = ({ label, hint, children }) => (
  <div style={{ marginBottom: 18 }}>
    <label style={{ display: 'block', fontSize: 13, color: 'var(--text-secondary)', marginBottom: 7, fontWeight: 500 }}>{label}</label>
    {hint && <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginBottom: 6 }}>{hint}</div>}
    {children}
  </div>
)

const inp = { width: '100%', padding: '11px 14px', background: 'var(--glass)', border: '1px solid var(--glass-border)', borderRadius: 'var(--radius-sm)', color: 'var(--text-primary)', fontSize: 14, fontFamily: 'DM Sans,sans-serif', outline: 'none', transition: 'border-color .2s' }

const ToggleChip = ({ label, active, onClick }) => (
  <div onClick={onClick} style={{ padding: '8px 14px', borderRadius: 20, border: `1px solid ${active ? 'var(--teal)' : 'var(--glass-border)'}`, background: active ? 'rgba(29,189,166,.14)' : 'var(--glass)', cursor: 'pointer', fontSize: 13, color: active ? 'var(--teal-light)' : 'var(--text-secondary)', transition: 'all .2s', userSelect: 'none', display: 'flex', alignItems: 'center', gap: 5 }}>
    {active && '✓ '}{label}
  </div>
)

const RadioGroup = ({ options, value, onChange }) => (
  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
    {options.map(([v, label]) => (
      <div key={v} onClick={() => onChange(v)} style={{ padding: '10px 16px', borderRadius: 'var(--radius-sm)', border: `1px solid ${value === v ? 'var(--teal)' : 'var(--glass-border)'}`, background: value === v ? 'rgba(29,189,166,.12)' : 'var(--glass)', cursor: 'pointer', fontSize: 13, color: value === v ? 'var(--teal-light)' : 'var(--text-secondary)', transition: 'all .2s', userSelect: 'none' }}>{label}</div>
    ))}
  </div>
)

// ─── Step 1: Basic Info ────────────────────────────────────────────────
function Step1({ form, setF }) {
  return (
    <div>
      <SectionTitle>👨‍👩‍👧 Basic Family Information</SectionTitle>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <FormGroup label="Mother's Age *">
          <input style={inp} type="number" min="14" max="55" placeholder="e.g. 32" value={form.motherAge} onChange={e => setF('motherAge', e.target.value)}/>
          {form.motherAge >= 35 && <div style={{ fontSize: 11, color: '#E8C97A', marginTop: 5 }}>⚠️ Advanced maternal age — additional screening recommended</div>}
        </FormGroup>
        <FormGroup label="Father's Age *">
          <input style={inp} type="number" min="14" max="80" placeholder="e.g. 35" value={form.fatherAge} onChange={e => setF('fatherAge', e.target.value)}/>
          {form.fatherAge >= 45 && <div style={{ fontSize: 11, color: '#E8C97A', marginTop: 5 }}>⚠️ Advanced paternal age increases de novo mutation risk</div>}
        </FormGroup>
      </div>

      <FormGroup label="Parental Relationship (Consanguinity)" hint="Are the parents biologically related to each other?">
        <RadioGroup
          value={form.consanguinity}
          onChange={v => setF('consanguinity', v)}
          options={[['none', 'Not related'], ['distant', 'Distant cousins (3rd+)'], ['second', 'Second cousins'], ['first', 'First cousins']]}
        />
        {form.consanguinity && form.consanguinity !== 'none' && (
          <div style={{ marginTop: 10, padding: '10px 12px', background: 'rgba(244,128,128,.08)', border: '1px solid rgba(244,128,128,.2)', borderRadius: 8, fontSize: 12, color: '#F48080' }}>
            ⚠️ Consanguinity significantly increases the risk of autosomal recessive conditions. Carrier screening is strongly recommended for both parents.
          </div>
        )}
      </FormGroup>

      <FormGroup label="Ethnicity / Ethnic Background" hint="Some genetic conditions are more prevalent in certain populations.">
        <select style={{ ...inp }} value={form.ethnicity} onChange={e => setF('ethnicity', e.target.value)}>
          <option value="">Prefer not to say / Unknown</option>
          <option value="ashkenazi">Ashkenazi Jewish</option>
          <option value="mediterranean">Mediterranean (Greek, Italian, Turkish, Egyptian, Lebanese)</option>
          <option value="african-american">African / African-American / West African</option>
          <option value="south-asian">South Asian (Indian, Pakistani, Bangladeshi, Sri Lankan)</option>
          <option value="east-asian">East Asian (Chinese, Japanese, Korean)</option>
          <option value="arab">Arab / Middle Eastern</option>
          <option value="caucasian">European / Caucasian</option>
          <option value="hispanic">Hispanic / Latino</option>
          <option value="mixed">Mixed / Other</option>
        </select>
      </FormGroup>
    </div>
  )
}

// ─── Step 2: Family History ────────────────────────────────────────────
function Step2({ form, setF }) {
  const FHIST = [
    { key: 'familyGeneticDisease',    label: 'Known genetic disease',         icon: '🧬', desc: 'e.g. Down syndrome, CF, Fragile X, PKU' },
    { key: 'familyCongenital',        label: 'Congenital anomalies',           icon: '💠', desc: 'Heart defects, cleft palate, limb differences, etc.' },
    { key: 'familyDevDelay',          label: 'Developmental or intellectual disability', icon: '🧠', desc: 'In parents, siblings, or extended family' },
    { key: 'familyImmuneDisorder',    label: 'Immune disorder',                icon: '🛡️', desc: 'SCID, DiGeorge, Wiskott-Aldrich, etc.' },
    { key: 'familyMiscarriages',      label: 'Recurrent pregnancy loss',       icon: '⚠️', desc: '2 or more miscarriages in the family' },
  ]
  return (
    <div>
      <SectionTitle>🏥 Family Medical History</SectionTitle>
      <FormGroup label="Does your family have a history of any of the following?" hint="Select all that apply — this includes siblings, parents, grandparents, aunts, uncles.">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {FHIST.map(f => (
            <div key={f.key} onClick={() => setF(f.key, !form[f.key])} style={{ padding: '14px 16px', borderRadius: 12, border: `1px solid ${form[f.key] ? 'var(--teal)' : 'var(--glass-border)'}`, background: form[f.key] ? 'rgba(29,189,166,.1)' : 'var(--glass)', cursor: 'pointer', transition: 'all .2s', userSelect: 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <span style={{ fontSize: 18 }}>{f.icon}</span>
                <span style={{ fontWeight: form[f.key] ? 600 : 400, fontSize: 13, color: form[f.key] ? 'var(--teal-light)' : 'var(--text-primary)' }}>{form[f.key] ? '✓ ' : ''}{f.label}</span>
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-tertiary)', paddingLeft: 26 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </FormGroup>

      {(form.familyGeneticDisease || form.familyCongenital || form.familyDevDelay) && (
        <FormGroup label="Which side of the family?" hint="Helps determine inheritance pattern.">
          <RadioGroup value={form.affectedSide} onChange={v => setF('affectedSide', v)}
            options={[['maternal', "Mother's side only"], ['paternal', "Father's side only"], ['both', 'Both sides'], ['unknown', 'Unknown']]}/>
        </FormGroup>
      )}

      {form.familyGeneticDisease && (
        <FormGroup label="Specify known genetic conditions (optional)">
          <input style={inp} placeholder="e.g. Cystic fibrosis in maternal uncle, Down syndrome in cousin" value={form.familyDiseaseDetail} onChange={e => setF('familyDiseaseDetail', e.target.value)}/>
        </FormGroup>
      )}
    </div>
  )
}

// ─── Step 3: Pregnancy History ─────────────────────────────────────────
function Step3({ form, setF }) {
  return (
    <div>
      <SectionTitle>🤰 Pregnancy History</SectionTitle>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 8 }}>
        <FormGroup label="Total previous pregnancies">
          <input style={inp} type="number" min="0" placeholder="0" value={form.totalPregnancies} onChange={e => setF('totalPregnancies', e.target.value)}/>
        </FormGroup>
        <FormGroup label="Number of miscarriages">
          <input style={inp} type="number" min="0" placeholder="0" value={form.miscarriageCount} onChange={e => setF('miscarriageCount', e.target.value)}/>
        </FormGroup>
      </div>

      {parseInt(form.miscarriageCount) >= 2 && (
        <div style={{ padding: '12px 14px', background: 'rgba(244,128,128,.07)', border: '1px solid rgba(244,128,128,.2)', borderRadius: 10, marginBottom: 16, fontSize: 12, color: '#F48080' }}>
          ⚠️ Two or more miscarriages may indicate a chromosomal or thrombophilia issue. A recurrent pregnancy loss panel is recommended.
        </div>
      )}

      <FormGroup label="Pregnancy outcomes — select any that apply:">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[
            { key: 'previousStillbirth',  label: 'Previous stillbirth (after 20 weeks)', icon: '⚠️' },
            { key: 'previousAbnormality', label: 'Previous child born with congenital anomaly or genetic condition', icon: '🧬' },
            { key: 'previousPreterm',     label: 'Previous preterm birth (before 37 weeks)', icon: '👶' },
          ].map(item => (
            <div key={item.key} onClick={() => setF(item.key, !form[item.key])} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', borderRadius: 10, border: `1px solid ${form[item.key] ? 'var(--teal)' : 'var(--glass-border)'}`, background: form[item.key] ? 'rgba(29,189,166,.08)' : 'var(--glass)', cursor: 'pointer', transition: 'all .2s' }}>
              <div style={{ width: 20, height: 20, borderRadius: 4, border: `2px solid ${form[item.key] ? 'var(--teal)' : 'var(--glass-border)'}`, background: form[item.key] ? 'var(--teal)' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'all .2s' }}>
                {form[item.key] && <ICheck/>}
              </div>
              <span style={{ fontSize: 18 }}>{item.icon}</span>
              <span style={{ fontSize: 13, color: form[item.key] ? 'var(--teal-light)' : 'var(--text-secondary)' }}>{item.label}</span>
            </div>
          ))}
        </div>
      </FormGroup>

      {form.previousAbnormality && (
        <FormGroup label="What was the condition of the previous child? (optional)">
          <input style={inp} placeholder="e.g. Cleft palate, Down syndrome, heart defect" value={form.previousAbnormalityDetail} onChange={e => setF('previousAbnormalityDetail', e.target.value)}/>
        </FormGroup>
      )}

      <FormGroup label="Current pregnancy status">
        <RadioGroup value={form.pregnancyStatus} onChange={v => setF('pregnancyStatus', v)}
          options={[['planning', 'Planning pregnancy'], ['pregnant', 'Currently pregnant'], ['postnatal', 'Baby already born'], ['none', 'Not applicable']]}/>
      </FormGroup>

      {form.pregnancyStatus === 'pregnant' && (
        <FormGroup label="Gestational age (weeks)">
          <input style={inp} type="number" min="4" max="42" placeholder="e.g. 16" value={form.gestationalAge} onChange={e => setF('gestationalAge', e.target.value)}/>
        </FormGroup>
      )}
    </div>
  )
}

// ─── Step 4: Child Symptoms ────────────────────────────────────────────
function Step4({ form, setF }) {
  const SYMPTOMS = [
    { key: 'devDelay',          label: 'Developmental delay',           icon: '🧠', desc: 'Not reaching age-appropriate milestones' },
    { key: 'speechDelay',       label: 'Speech / language delay',       icon: '💬', desc: 'Limited words, unclear speech for age' },
    { key: 'physicalAbnormality', label: 'Physical/structural differences', icon: '💠', desc: 'Unusual features, body proportions, extra/missing digits' },
    { key: 'heartDefect',       label: 'Heart defect or murmur',        icon: '🫀', desc: 'Diagnosed or suspected cardiac issue' },
    { key: 'muscleWeakness',    label: 'Muscle weakness / hypotonia',   icon: '💪', desc: 'Floppy baby, difficulty holding head, weak grip' },
    { key: 'immuneIssue',       label: 'Immune system problems',        icon: '🛡️', desc: 'Very frequent or severe infections' },
    { key: 'seizures',          label: 'Seizures or epilepsy',          icon: '⚡', desc: 'Any type of seizure activity' },
    { key: 'feedingDiff',       label: 'Feeding difficulties',          icon: '🍼', desc: 'Poor latch, aspiration, tube feeding needed' },
    { key: 'growthDelay',       label: 'Growth concerns',               icon: '📏', desc: 'Significantly above or below expected growth curves' },
  ]

  const anySelected = SYMPTOMS.some(s => form[`sym_${s.key}`])

  return (
    <div>
      <SectionTitle>👶 Child Symptoms & Signs</SectionTitle>
      <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 20, lineHeight: 1.6 }}>
        Select any symptoms your child currently has or has shown. If you are planning a pregnancy and don't yet have a child, you may skip this section.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 16 }}>
        {SYMPTOMS.map(s => {
          const active = form[`sym_${s.key}`]
          return (
            <div key={s.key} onClick={() => setF(`sym_${s.key}`, !active)} style={{ padding: '14px', borderRadius: 12, border: `1px solid ${active ? 'var(--teal)' : 'var(--glass-border)'}`, background: active ? 'rgba(29,189,166,.1)' : 'var(--glass)', cursor: 'pointer', transition: 'all .2s', userSelect: 'none' }}>
              <div style={{ fontSize: 22, marginBottom: 6 }}>{s.icon}</div>
              <div style={{ fontWeight: active ? 600 : 400, fontSize: 12, color: active ? 'var(--teal-light)' : 'var(--text-primary)', marginBottom: 3 }}>
                {active && '✓ '}{s.label}
              </div>
              <div style={{ fontSize: 10, color: 'var(--text-tertiary)', lineHeight: 1.4 }}>{s.desc}</div>
            </div>
          )
        })}
      </div>

      {anySelected && (
        <div style={{ marginTop: 6 }}>
          <FormGroup label="Additional symptom details (optional)" hint="Any specific observations about these symptoms that might be helpful.">
            <textarea style={{ ...inp, minHeight: 70, resize: 'vertical' }} placeholder="e.g. Developmental delay noticed at 18 months, currently in speech therapy..." value={form.symptomNotes} onChange={e => setF('symptomNotes', e.target.value)}/>
          </FormGroup>
        </div>
      )}
    </div>
  )
}

// ─── Step 5: Genetic Testing & Exposures ──────────────────────────────
function Step5({ form, setF }) {
  return (
    <div>
      <SectionTitle>🔬 Genetic Testing & Risk Factors</SectionTitle>

      <FormGroup label="Previous genetic testing">
        <RadioGroup value={form.prevGeneticTest} onChange={v => setF('prevGeneticTest', v)}
          options={[['none', 'None done'], ['normal', 'Done — normal results'], ['carrier', 'Done — carrier detected'], ['abnormal', 'Done — abnormal results'], ['pending', 'Pending / in progress']]}/>
      </FormGroup>

      {form.prevGeneticTest === 'abnormal' && (
        <FormGroup label="What was the abnormal finding? (optional)">
          <input style={inp} placeholder="e.g. Pathogenic variant in CFTR, Chromosomal deletion 22q11" value={form.geneticTestDetail} onChange={e => setF('geneticTestDetail', e.target.value)}/>
        </FormGroup>
      )}

      <FormGroup label="Maternal exposures during this or previous pregnancy" hint="Select all that apply during the first trimester (critical development period).">
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {[
            { key: 'exposureMedication',  label: '💊 Medication (prescription)' },
            { key: 'exposureIllness',     label: '🤒 Significant illness (Rubella, CMV, Zika, COVID)' },
            { key: 'exposureEnvironment', label: '☢️ Environmental toxins (radiation, chemicals)' },
            { key: 'exposureAlcohol',     label: '🍷 Alcohol use during pregnancy' },
          ].map(e => (
            <ToggleChip key={e.key} label={e.label} active={form[e.key]} onClick={() => setF(e.key, !form[e.key])}/>
          ))}
        </div>
      </FormGroup>

      {(form.exposureMedication || form.exposureIllness) && (
        <FormGroup label="Please describe the exposure (optional)">
          <input style={inp} placeholder="e.g. Valproic acid in weeks 6–10, Rubella infection at 8 weeks" value={form.exposureDetail} onChange={e => setF('exposureDetail', e.target.value)}/>
        </FormGroup>
      )}

      <FormGroup label="Prenatal tests completed (this pregnancy — select all done)">
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {['NIPT (cell-free DNA)', 'Nuchal translucency', 'Amniocentesis', 'CVS', 'Anatomy ultrasound (20 weeks)', 'Carrier screening'].map(t => (
            <ToggleChip key={t} label={t} active={form[`test_${t}`]} onClick={() => setF(`test_${t}`, !form[`test_${t}`])}/>
          ))}
        </div>
      </FormGroup>

      <FormGroup label="Additional notes (optional)" hint="Anything else you feel is relevant that hasn't been captured above.">
        <textarea style={{ ...inp, minHeight: 70, resize: 'vertical' }} placeholder="Any additional medical, family, or pregnancy information..." value={form.additionalNotes} onChange={e => setF('additionalNotes', e.target.value)}/>
      </FormGroup>
    </div>
  )
}

// ─── Results Screen ────────────────────────────────────────────────────
function ResultsScreen({ result, form, onReset, setPage }) {
  const { saveRiskAssessment } = useUser()
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    saveRiskAssessment({ ...result, formSummary: { motherAge: form.motherAge, fatherAge: form.fatherAge } })
    setSaved(true)
  }

  const levelColor = { Low: '#1DBDA6', Moderate: '#E8C97A', High: '#F48080' }[result.level]

  return (
    <div>
      {/* Summary card */}
      <div className="card card-glow" style={{ padding: 32, marginBottom: 24, textAlign: 'center' }}>
        <div style={{ fontSize: 52, marginBottom: 14 }}>📊</div>
        <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 10 }}>Risk Assessment Complete</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: 14, lineHeight: 1.7, maxWidth: 500, margin: '0 auto 24px' }}>
          Based on the information you provided, our AI has generated a personalized genetic risk profile for your family.
        </p>

        {/* Gauges */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 28, marginBottom: 24, flexWrap: 'wrap' }}>
          <RiskGauge value={result.score}       label="Overall Risk"         color={levelColor}/>
          <RiskGauge value={result.sub.chromosomal}       label="Chromosomal Risk"     color="#A78BFA"/>
          <RiskGauge value={result.sub.autosomalRecessive} label="Recessive Risk"       color="#1DBDA6"/>
          <RiskGauge value={result.sub.immune}            label="Immune Risk"          color="#F4A8C0"/>
          <RiskGauge value={result.sub.congenital}        label="Congenital Risk"      color="#E8C97A"/>
        </div>

        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '10px 20px', borderRadius: 20, background: `${levelColor}18`, border: `1px solid ${levelColor}40`, fontSize: 14, fontWeight: 700, color: levelColor }}>
          {result.level === 'Low' ? '✅' : result.level === 'Moderate' ? '⚠️' : '🔴'} {result.level} Risk Profile
        </div>
      </div>

      {/* Explanation */}
      <div className="card" style={{ padding: 24, marginBottom: 16, background: `${levelColor}08`, border: `1px solid ${levelColor}25` }}>
        <div style={{ fontWeight: 600, fontSize: 15, color: levelColor, marginBottom: 10 }}>What this means for your family</div>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.75 }}>{result.levelDesc}</p>
      </div>

      {/* Risk flags */}
      {result.flags.length > 0 && (
        <div className="card" style={{ padding: 24, marginBottom: 16 }}>
          <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 14 }}>🔍 Identified Risk Factors</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {result.flags.map((f, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                <span style={{ color: levelColor, flexShrink: 0, marginTop: 2 }}>●</span>{f}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recommendations */}
      {result.recommendations.length > 0 && (
        <div className="card" style={{ padding: 24, marginBottom: 16, background: 'rgba(29,189,166,.06)', border: '1px solid rgba(29,189,166,.2)' }}>
          <div style={{ fontWeight: 600, fontSize: 15, color: 'var(--teal-light)', marginBottom: 14 }}>🧭 Recommended Next Steps</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {result.recommendations.map((r, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                <span style={{ color: 'var(--teal)', flexShrink: 0, marginTop: 2, fontWeight: 700 }}>{i + 1}.</span>{r}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Disclaimer */}
      <div style={{ background: 'rgba(232,201,122,.07)', border: '1px solid rgba(232,201,122,.2)', borderRadius: 12, padding: '14px 18px', marginBottom: 24, display: 'flex', gap: 10 }}>
        <IShield/>
        <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.65 }}>
          <strong style={{ color: 'var(--gold)' }}>Medical Disclaimer:</strong> This tool provides supportive insights based on provided information and is not a medical diagnosis. Risk scores are estimates only. Always consult a qualified genetic counselor or physician for accurate assessment and advice.
        </div>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <button className="btn btn-primary btn-lg" onClick={() => setPage('doctors')}>🩺 Book Specialist Consultation</button>
        <button className="btn btn-outline" onClick={() => setPage('chat')}>💬 Discuss with AI</button>
        {!saved
          ? <button className="btn btn-ghost" onClick={handleSave}>💾 Save to My Records</button>
          : <span className="btn btn-ghost" style={{ color: '#4ADE80', cursor: 'default' }}><ICheck/> Saved!</span>
        }
        <button className="btn btn-ghost" onClick={onReset}>🔄 New Assessment</button>
      </div>
    </div>
  )
}

// ─── Main Component ────────────────────────────────────────────────────
const STEPS = ['Basic Info', 'Family History', 'Pregnancy', 'Child Symptoms', 'Testing & Factors']

export function RiskCalculatorPage({ setPage }) {
  const [step, setStep] = useState(0)
  const [processing, setProcessing] = useState(false)
  const [result, setResult] = useState(null)
  const [form, setForm] = useState({
    // Basic
    motherAge: '', fatherAge: '', consanguinity: 'none', ethnicity: '',
    // Family history
    familyGeneticDisease: false, familyCongenital: false, familyDevDelay: false,
    familyImmuneDisorder: false, familyMiscarriages: false, affectedSide: '',
    familyDiseaseDetail: '',
    // Pregnancy
    totalPregnancies: '', miscarriageCount: '0', previousStillbirth: false,
    previousAbnormality: false, previousPreterm: false, previousAbnormalityDetail: '',
    pregnancyStatus: 'planning', gestationalAge: '',
    // Symptoms
    sym_devDelay: false, sym_speechDelay: false, sym_physicalAbnormality: false,
    sym_heartDefect: false, sym_muscleWeakness: false, sym_immuneIssue: false,
    sym_seizures: false, sym_feedingDiff: false, sym_growthDelay: false, symptomNotes: '',
    // Testing
    prevGeneticTest: 'none', geneticTestDetail: '',
    exposureMedication: false, exposureIllness: false, exposureEnvironment: false, exposureAlcohol: false,
    exposureDetail: '', additionalNotes: '',
  })

  const setF = useCallback((k, v) => setForm(f => ({ ...f, [k]: v })), [])

  const handleGenerate = async () => {
    setProcessing(true)
    await new Promise(r => setTimeout(r, 1400)) // simulate processing
    const computed = computeRisk(form)
    setResult(computed)
    setProcessing(false)
  }

  const handleReset = () => {
    setResult(null)
    setStep(0)
    setForm(f => ({ ...Object.fromEntries(Object.keys(f).map(k => [k, typeof f[k] === 'boolean' ? false : ''])), consanguinity: 'none', pregnancyStatus: 'planning', prevGeneticTest: 'none', miscarriageCount: '0' }))
  }

  const STEP_COMPONENTS = [Step1, Step2, Step3, Step4, Step5]
  const CurrentStep = STEP_COMPONENTS[step]

  return (
    <div className="page-pad">
      <div style={{ marginBottom: 24 }}>
        <h1 className="page-title">Genetic Risk Assessment</h1>
        <p className="page-sub">A comprehensive, AI-powered analysis of genetic risk factors specific to your family — based on 5 detailed input categories.</p>
      </div>

      <Disclaimer context="risk"/>

      {result ? (
        <ResultsScreen result={result} form={form} onReset={handleReset} setPage={setPage}/>
      ) : (
        <div style={{ maxWidth: 780 }}>
          <ProgressSteps steps={STEPS} current={step}/>

          <div className="card card-static" style={{ padding: 32 }}>
            <CurrentStep form={form} setF={setF}/>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 28, paddingTop: 20, borderTop: '1px solid var(--glass-border)' }}>
              {step > 0
                ? <button className="btn btn-ghost" onClick={() => setStep(s => s - 1)}><IArrowL/> Back</button>
                : <div/>
              }
              {step < STEPS.length - 1
                ? <button className="btn btn-primary btn-lg" onClick={() => setStep(s => s + 1)}>Continue <IChevR/></button>
                : <button className="btn btn-primary btn-lg" onClick={handleGenerate} disabled={processing}>
                    {processing ? <><Spinner size={16}/> Analyzing...</> : '🔬 Generate AI Report'}
                  </button>
              }
            </div>

            {/* Progress indicator */}
            <div style={{ marginTop: 16, textAlign: 'center', fontSize: 12, color: 'var(--text-tertiary)' }}>
              Step {step + 1} of {STEPS.length} — {STEPS[step]}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
