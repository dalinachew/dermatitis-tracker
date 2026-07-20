import { useState } from 'react'

export default function ChipGroup({ label, options, selected, onToggle, onAddCustom, freeText = true }) {
  const [customValue, setCustomValue] = useState('')

  function handleAddCustom() {
    const value = customValue.trim()
    if (value) onAddCustom(value)
    setCustomValue('')
  }

  const customTags = selected.filter((s) => !options.includes(s))

  return (
    <div className="section">
      <span className="section-label">{label}</span>
      <div className="chip-row">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            className={`chip ${selected.includes(option) ? 'selected' : ''}`}
            onClick={() => onToggle(option)}
          >
            {option}
          </button>
        ))}
        {customTags.map((tag) => (
          <button
            key={tag}
            type="button"
            className="chip selected"
            onClick={() => onToggle(tag)}
          >
            {tag}
          </button>
        ))}
      </div>
      {freeText && (
        <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
          <input
            className="text-input"
            placeholder="Add other..."
            value={customValue}
            onChange={(e) => setCustomValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                handleAddCustom()
              }
            }}
          />
          <button type="button" className="chip" onClick={handleAddCustom}>
            Add
          </button>
        </div>
      )}
    </div>
  )
}
