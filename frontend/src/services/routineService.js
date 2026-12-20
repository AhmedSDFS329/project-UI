import { ApiError, respond } from './http'
import { nextId, read, write } from './storage'
import { KEYS } from '../utils/storageKeys'

const rows = () => read(KEYS.routines, [])

const validate = (data) => {
  if (!data?.name || data.name.trim().length < 3) throw new ApiError('Routine name must be at least 3 characters.', 422)
  if (!data.exercises?.length) throw new ApiError('A routine needs at least one exercise.', 422)
}

export const routineService = {
  list: (options) => respond(rows, options),

  get: (id, options) =>
    respond(() => {
      const found = rows().find((r) => String(r.id) === String(id))
      if (!found) throw new ApiError('Routine not found.', 404)
      return found
    }, options),

  create: (data, options) =>
    respond(() => {
      validate(data)
      const item = { ...data, id: nextId() }
      write(KEYS.routines, [...rows(), item])
      return item
    }, options),

  update: (id, data, options) =>
    respond(() => {
      validate(data)
      if (!rows().some((r) => r.id === id)) throw new ApiError('Routine not found.', 404)
      const item = { ...data, id }
      write(KEYS.routines, rows().map((r) => (r.id === id ? item : r)))
      return item
    }, options),

  remove: (id, options) =>
    respond(() => {
      write(KEYS.routines, rows().filter((r) => r.id !== id))
      return { id }
    }, options),

  addExercise: (routineId, exercise, options) =>
    respond(() => {
      const routine = rows().find((r) => String(r.id) === String(routineId))
      if (!routine) throw new ApiError('Routine not found.', 404)
      const item = { ...routine, exercises: [...(routine.exercises || []), exercise] }
      write(KEYS.routines, rows().map((r) => (r.id === routine.id ? item : r)))
      return item
    }, options),
}
