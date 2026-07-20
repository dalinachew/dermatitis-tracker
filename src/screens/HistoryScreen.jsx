import { useMemo, useState } from 'react'
import { severityColor } from '../lib/constants'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'mild', label: 'Mild (1-3)' },
  { id: 'moderate', label: 'Moderate (4-6)' },
  { id: 'severe', label: 'Severe (7-10)' },
]

function matchesFilter(severity, filter) {
  if (filter === 'all') return true
  if (filter === 'mild') return severity <= 3
  if (filter === 'moderate') return severity >= 4 && severity <= 6
  if (filter === 'severe') return severity >= 7
  return true
}

function allTags(entry) {
  return [...entry.products, ...entry.materials, ...entry.foods, ...entry.activities]
}

function formatDate(iso) {
  const d = new Date(iso + 'T00:00:00')
  return d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })
}

export default function HistoryScreen({ entries, onDelete }) {
  const [filter, setFilter] = useState('all')
  const [expandedId, setExpandedId] = useState(null)

  const sorted = useMemo(
    () => [...entries].sort((a, b) => (a.date < b.date ? 1 : -1)),
    [entries]
  )
  const filtered = sorted.filter((e) => matchesFilter(e.severity, filter))

  return (
    <div className="screen">
      <div className="top-bar" style={{ padding: 0, marginBottom: 18 }}>
        <h1>History</h1>
        <p>{entries.length} entr{entries.length === 1 ? 'y' : 'ies'} logged</p>
      </div>

      <div className="filter-row">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            className={`chip ${filter === f.id ? 'selected' : ''}`}
            style={{ whiteSpace: 'nowrap' }}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="empty-state">
          <p>No entries {filter !== 'all' ? 'match this filter' : 'yet'}.</p>
        </div>
      )}

      {filtered.map((entry) => {
        const expanded = expandedId === entry.id
        const tags = allTags(entry)
        return (
          <div
            key={entry.id}
            className="history-card"
            onClick={() => setExpandedId(expanded ? null : entry.id)}
          >
            <div className="history-card-head">
              <span className="history-date">{formatDate(entry.date)}</span>
              <span className="severity-badge" style={{ background: severityColor(entry.severity) }}>
                {entry.severity}
              </span>
            </div>
            {entry.symptoms.length > 0 && (
              <p className="symptom-summary">{entry.symptoms.join(', ')}</p>
            )}
            {tags.length > 0 && (
              <div className="tag-row">
                {tags.slice(0, expanded ? tags.length : 4).map((tag, i) => (
                  <span className="tag" key={`${tag}-${i}`}>{tag}</span>
                ))}
                {!expanded && tags.length > 4 && (
                  <span className="tag">+{tags.length - 4} more</span>
                )}
              </div>
            )}

            {expanded && (
              <div className="detail-grid">
                <div className="detail-row"><b>Hand(s):</b>{entry.hand}</div>
                {entry.products.length > 0 && (
                  <div className="detail-row"><b>Products:</b>{entry.products.join(', ')}</div>
                )}
                {entry.materials.length > 0 && (
                  <div className="detail-row"><b>Materials:</b>{entry.materials.join(', ')}</div>
                )}
                {entry.foods.length > 0 && (
                  <div className="detail-row"><b>Foods:</b>{entry.foods.join(', ')}</div>
                )}
                {entry.activities.length > 0 && (
                  <div className="detail-row"><b>Activities:</b>{entry.activities.join(', ')}</div>
                )}
                {entry.notes && (
                  <div className="detail-row"><b>Notes:</b>{entry.notes}</div>
                )}
                <button
                  className="delete-btn"
                  onClick={(e) => {
                    e.stopPropagation()
                    if (confirm('Delete this entry?')) onDelete(entry.id)
                  }}
                >
                  Delete entry
                </button>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
