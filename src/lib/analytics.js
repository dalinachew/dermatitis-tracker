function allTags(entry) {
  return [...entry.products, ...entry.materials, ...entry.foods, ...entry.activities]
}

export function computeStats(entries) {
  const totalDays = entries.length
  const avgSeverity = totalDays
    ? entries.reduce((sum, e) => sum + e.severity, 0) / totalDays
    : 0
  const severeDays = entries.filter((e) => e.severity >= 7).length
  return { totalDays, avgSeverity, severeDays }
}

export function computeExposureSeverity(entries) {
  const map = new Map()
  for (const entry of entries) {
    for (const tag of allTags(entry)) {
      if (!map.has(tag)) map.set(tag, [])
      map.get(tag).push(entry.severity)
    }
  }
  const result = []
  for (const [tag, severities] of map.entries()) {
    const avg = severities.reduce((a, b) => a + b, 0) / severities.length
    result.push({ tag, avg, count: severities.length })
  }
  return result
}

export function topSuspects(entries, limit = 8) {
  return computeExposureSeverity(entries)
    .filter((e) => e.count >= 1)
    .sort((a, b) => b.avg - a.avg || b.count - a.count)
    .slice(0, limit)
}

export function betterDays(entries, limit = 6) {
  return computeExposureSeverity(entries)
    .filter((e) => e.avg <= 4)
    .sort((a, b) => a.avg - b.avg)
    .slice(0, limit)
}
