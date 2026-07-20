import { useMemo } from 'react'
import { computeStats, topSuspects, betterDays } from '../lib/analytics'
import { severityColor } from '../lib/constants'

export default function PatternsScreen({ entries }) {
  const stats = useMemo(() => computeStats(entries), [entries])
  const suspects = useMemo(() => topSuspects(entries), [entries])
  const good = useMemo(() => betterDays(entries), [entries])

  const maxAvg = suspects.length ? Math.max(...suspects.map((s) => s.avg)) : 10

  if (entries.length === 0) {
    return (
      <div className="screen">
        <div className="top-bar" style={{ padding: 0, marginBottom: 18 }}>
          <h1>Patterns</h1>
          <p>Insights will appear once you start logging.</p>
        </div>
        <div className="empty-state">
          <p>Log a few days to start spotting patterns in your exposures.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="screen">
      <div className="top-bar" style={{ padding: 0, marginBottom: 18 }}>
        <h1>Patterns</h1>
        <p>What your logs are pointing to.</p>
      </div>

      <div className="section stat-grid">
        <div className="stat-tile">
          <div className="stat-value">{stats.totalDays}</div>
          <div className="stat-label">Days logged</div>
        </div>
        <div className="stat-tile">
          <div className="stat-value">{stats.avgSeverity.toFixed(1)}</div>
          <div className="stat-label">Avg severity</div>
        </div>
        <div className="stat-tile">
          <div className="stat-value">{stats.severeDays}</div>
          <div className="stat-label">Severe days (7+)</div>
        </div>
      </div>

      <div className="section">
        <span className="section-label">Top suspects</span>
        <div className="card">
          {suspects.length === 0 && (
            <p style={{ color: 'var(--ink-soft)', fontSize: '0.88rem' }}>
              Add some products, materials, foods, or activities to your logs to see suspects here.
            </p>
          )}
          {suspects.map((s) => (
            <div className="bar-row" key={s.tag}>
              <span className="bar-label" title={s.tag}>{s.tag}</span>
              <div className="bar-track">
                <div
                  className="bar-fill"
                  style={{
                    width: `${Math.max(6, (s.avg / maxAvg) * 100)}%`,
                    background: severityColor(s.avg),
                  }}
                />
              </div>
              <span className="bar-value">{s.avg.toFixed(1)}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="section">
        <span className="section-label">Better days</span>
        <div className="card">
          {good.length === 0 && (
            <p style={{ color: 'var(--ink-soft)', fontSize: '0.88rem' }}>
              No low-severity exposures identified yet.
            </p>
          )}
          {good.map((s) => (
            <div className="bar-row" key={s.tag}>
              <span className="bar-label" title={s.tag}>{s.tag}</span>
              <div className="bar-track">
                <div
                  className="bar-fill"
                  style={{
                    width: `${Math.max(6, (s.avg / maxAvg) * 100)}%`,
                    background: severityColor(s.avg),
                  }}
                />
              </div>
              <span className="bar-value">{s.avg.toFixed(1)}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="section">
        <div className="note-box">
          These patterns are a starting point, not a diagnosis. Bring this data to a
          dermatologist to discuss patch testing for the exposures ranked highest above.
        </div>
      </div>
    </div>
  )
}
