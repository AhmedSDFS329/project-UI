import seed from '../data/workouts.json'
import { ApiError, respond } from './http'
import { nextId, read, write } from './storage'

const KEY = 'fittrack-workout-history-v2'
// The demo data is shifted so its newest workout is "yesterday". That keeps the
// dashboard (last 7 days, streak) meaningful whenever the app is opened.
const DAY = 24 * 60 * 60 * 1000
function seedRows() {
  const newest = Math.max(...seed.map((w) => new Date(w.date).getTime()))
  const shift = Math.round((Date.now() - DAY - newest) / DAY) * DAY
  return seed.map((w) => ({ ...w, date: new Date(new Date(w.date).getTime() + shift).toISOString() }))
}

const rows = () => read(KEY, seedRows())

export const historyService = {
  list: (options) => respond(() => [...rows()].sort((a, b) => new Date(b.date) - new Date(a.date)), options),

  create: (data, options) =>
    respond(() => {
      if (!data?.name) throw new ApiError('Workout name is required.', 422)
      const item = { ...data, id: nextId() }
      write(KEY, [item, ...rows()])
      return item
    }, options),

  remove: (id, options) =>
    respond(() => {
      write(KEY, rows().filter((w) => w.id !== id))
      return { id }
    }, options),
}
