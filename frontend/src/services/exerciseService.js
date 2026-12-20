import baseExercises from '../data/exercises.json'
import { ApiError, respond } from './http'
import { nextId, read, write } from './storage'

const KEY = 'fittrack-custom-exercises'
const custom = () => read(KEY, [])
const all = () => {
  const customIds = new Set(custom().map((e) => e.id))
  return [...baseExercises.filter((e) => !customIds.has(e.id)), ...custom()]
}

const validate = (data) => {
  if (!data?.name || data.name.trim().length < 3) throw new ApiError('Exercise name must be at least 3 characters.', 422)
}

// GET /exercises, GET /exercises/:id, POST, PUT, DELETE
export const exerciseService = {
  list: (options) => respond(all, options),

  get: (id, options) =>
    respond(() => {
      const found = all().find((e) => String(e.id) === String(id))
      if (!found) throw new ApiError('Exercise not found.', 404)
      return found
    }, options),

  create: (data, options) =>
    respond(() => {
      validate(data)
      const item = { ...data, id: nextId(), isCustom: true }
      write(KEY, [...custom(), item])
      return item
    }, options),

  update: (data, options) =>
    respond(() => {
      validate(data)
      const item = { ...data, isCustom: true }
      const list = custom()
      write(KEY, list.some((e) => e.id === item.id) ? list.map((e) => (e.id === item.id ? item : e)) : [...list, item])
      return item
    }, options),

  remove: (id, options) =>
    respond(() => {
      write(KEY, custom().filter((e) => e.id !== id))
      return { id }
    }, options),
}
