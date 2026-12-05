function download(filename, content, mime) {
  const blob = new Blob([content], { type: mime })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

export function exportJSON(history) {
  download('fittrack-history.json', JSON.stringify(history, null, 2), 'application/json')
}

export function exportCSV(history) {
  const header = ['Workout', 'Date', 'Duration (min)', 'Completed', 'Total', 'Type']
  const escape = (v) => `"${String(v).replace(/"/g, '""')}"`
  const rows = history.map((w) => [
    w.name,
    new Date(w.date).toISOString().slice(0, 10),
    Math.round(Number(w.durationSeconds || 0) / 60),
    w.completedExercises ?? w.exercises ?? 0,
    w.exercises ?? 0,
    w.type || 'strength',
  ])
  const csv = [header, ...rows].map((r) => r.map(escape).join(',')).join('\n')
  download('fittrack-history.csv', csv, 'text/csv')
}