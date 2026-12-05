export const CALORIES_PER_MINUTE = 7

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export const toMinutes = (seconds) => Math.round(Number(seconds || 0) / 60)

const dayKey = (date) => new Date(date).toDateString()

export function getStreak(history) {
  const days = new Set(history.map((w) => dayKey(w.date)))
  let streak = 0
  const cursor = new Date()
  if (!days.has(cursor.toDateString())) cursor.setDate(cursor.getDate() - 1)
  while (days.has(cursor.toDateString())) {
    streak++
    cursor.setDate(cursor.getDate() - 1)
  }
  return streak
}

export function getTotals(history) {
  const totalSeconds = history.reduce((sum, w) => sum + Number(w.durationSeconds || 0), 0)
  const minutes = toMinutes(totalSeconds)
  return {
    workouts: history.length,
    minutes,
    calories: minutes * CALORIES_PER_MINUTE,
    streak: getStreak(history),
  }
}

export function getWeeklyMinutes(history) {
  const result = []
  for (let i = 6; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    const key = d.toDateString()
    const seconds = history
      .filter((w) => dayKey(w.date) === key)
      .reduce((sum, w) => sum + Number(w.durationSeconds || 0), 0)
    result.push({ day: DAY_NAMES[d.getDay()], minutes: toMinutes(seconds) })
  }
  return result
}

export function getTypeDistribution(history) {
  const counts = {}
  history.forEach((w) => {
    const type = w.type || 'strength'
    counts[type] = (counts[type] || 0) + 1
  })
  return Object.entries(counts).map(([name, value]) => ({ name, value }))
}
