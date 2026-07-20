const TABS = [
  { id: 'log', label: 'Log', icon: '✍️' },
  { id: 'history', label: 'History', icon: '📅' },
  { id: 'patterns', label: 'Patterns', icon: '📊' },
]

export default function BottomNav({ active, onChange }) {
  return (
    <nav className="bottom-nav">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          className={`nav-btn ${active === tab.id ? 'active' : ''}`}
          onClick={() => onChange(tab.id)}
        >
          <span className="nav-icon">{tab.icon}</span>
          <span>{tab.label}</span>
        </button>
      ))}
    </nav>
  )
}
