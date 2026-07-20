import { useEffect, useState } from 'react'
import BottomNav from './components/BottomNav'
import LogScreen from './screens/LogScreen'
import HistoryScreen from './screens/HistoryScreen'
import PatternsScreen from './screens/PatternsScreen'
import { loadEntries, addEntry, deleteEntry } from './lib/storage'

function App() {
  const [tab, setTab] = useState('log')
  const [entries, setEntries] = useState([])

  useEffect(() => {
    setEntries(loadEntries())
  }, [])

  function handleSave(entry) {
    setEntries(addEntry(entry))
    setTab('history')
  }

  function handleDelete(id) {
    setEntries(deleteEntry(id))
  }

  return (
    <div className="app-shell">
      {tab === 'log' && <LogScreen onSave={handleSave} />}
      {tab === 'history' && <HistoryScreen entries={entries} onDelete={handleDelete} />}
      {tab === 'patterns' && <PatternsScreen entries={entries} />}
      <BottomNav active={tab} onChange={setTab} />
    </div>
  )
}

export default App
