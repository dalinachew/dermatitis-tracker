import { useState } from 'react'
import ChipGroup from '../components/ChipGroup'
import {
  SYMPTOMS,
  HAND_OPTIONS,
  COMMON_PRODUCTS,
  COMMON_MATERIALS,
  COMMON_FOODS,
  COMMON_ACTIVITIES,
  severityColor,
} from '../lib/constants'

function todayISO() {
  const d = new Date()
  const offset = d.getTimezoneOffset()
  return new Date(d.getTime() - offset * 60000).toISOString().slice(0, 10)
}

const emptyForm = {
  date: todayISO(),
  severity: null,
  symptoms: [],
  hand: HAND_OPTIONS[2],
  products: [],
  materials: [],
  foods: [],
  activities: [],
  notes: '',
}

export default function LogScreen({ onSave }) {
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  function toggleListField(field, option) {
    setForm((f) => ({
      ...f,
      [field]: f[field].includes(option)
        ? f[field].filter((s) => s !== option)
        : [...f[field], option],
    }))
  }

  function addToListField(field, value) {
    setForm((f) => (f[field].includes(value) ? f : { ...f, [field]: [...f[field], value] }))
  }

  function toggleSymptom(symptom) {
    toggleListField('symptoms', symptom)
  }

  function handleSave() {
    if (!form.severity) {
      setError('Please rate today’s severity.')
      return
    }
    const entry = {
      id: Date.now(),
      date: form.date,
      severity: form.severity,
      symptoms: form.symptoms,
      hand: form.hand,
      products: form.products,
      materials: form.materials,
      foods: form.foods,
      activities: form.activities,
      notes: form.notes.trim(),
    }
    onSave(entry)
    setForm({ ...emptyForm, date: form.date })
    setError('')
  }

  return (
    <div className="screen">
      <div className="top-bar" style={{ padding: 0, marginBottom: 18 }}>
        <h1>Log today</h1>
        <p>Track exposures and symptoms as they happen.</p>
      </div>

      <div className="section">
        <span className="section-label">Date</span>
        <input
          type="date"
          className="text-input"
          value={form.date}
          onChange={(e) => update('date', e.target.value)}
        />
      </div>

      <div className="section">
        <span className="section-label">Severity (1 = mild, 10 = severe)</span>
        <div className="severity-grid">
          {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              className={`severity-btn ${form.severity === n ? 'selected' : ''}`}
              style={{ background: severityColor(n) }}
              onClick={() => update('severity', n)}
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      <div className="section">
        <span className="section-label">Symptoms</span>
        <div className="chip-row">
          {SYMPTOMS.map((symptom) => (
            <button
              key={symptom}
              type="button"
              className={`chip ${form.symptoms.includes(symptom) ? 'selected' : ''}`}
              onClick={() => toggleSymptom(symptom)}
            >
              {symptom}
            </button>
          ))}
        </div>
      </div>

      <div className="section">
        <span className="section-label">Hand(s) affected</span>
        <select
          className="text-input"
          value={form.hand}
          onChange={(e) => update('hand', e.target.value)}
        >
          {HAND_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <ChipGroup
        label="Products used"
        options={COMMON_PRODUCTS}
        selected={form.products}
        onToggle={(v) => toggleListField('products', v)}
        onAddCustom={(v) => addToListField('products', v)}
      />
      <ChipGroup
        label="Materials touched"
        options={COMMON_MATERIALS}
        selected={form.materials}
        onToggle={(v) => toggleListField('materials', v)}
        onAddCustom={(v) => addToListField('materials', v)}
      />
      <ChipGroup
        label="Foods handled"
        options={COMMON_FOODS}
        selected={form.foods}
        onToggle={(v) => toggleListField('foods', v)}
        onAddCustom={(v) => addToListField('foods', v)}
      />
      <ChipGroup
        label="Activities"
        options={COMMON_ACTIVITIES}
        selected={form.activities}
        onToggle={(v) => toggleListField('activities', v)}
        onAddCustom={(v) => addToListField('activities', v)}
      />

      <div className="section">
        <span className="section-label">Notes</span>
        <textarea
          className="text-input"
          placeholder="Anything else worth remembering..."
          value={form.notes}
          onChange={(e) => update('notes', e.target.value)}
        />
      </div>

      {error && (
        <p style={{ color: '#b0483a', fontSize: '0.88rem', marginBottom: 12 }}>{error}</p>
      )}

      <button className="primary-btn" onClick={handleSave}>
        Save entry
      </button>
    </div>
  )
}
