const STORAGE_KEY = 'dermatitis-entries'

export function loadEntries() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveEntries(entries) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
}

export function addEntry(entry) {
  const entries = loadEntries()
  const next = [entry, ...entries]
  saveEntries(next)
  return next
}

export function deleteEntry(id) {
  const entries = loadEntries().filter((e) => e.id !== id)
  saveEntries(entries)
  return entries
}
