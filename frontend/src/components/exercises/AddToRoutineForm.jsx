import { useState } from 'react'
import useLocalStorage from '../../hooks/useLocalStorage'
import Button from '../ui/Button'

const selectClass =
  'w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-3 text-white focus:border-brandAccent focus:outline-none'

export default function AddToRoutineForm({ exerciseName }) {
  const [routines, setRoutines] = useLocalStorage('fittrack-routines', [])
  const [routineId, setRoutineId] = useState('')
  const [sets, setSets] = useState(3)
  const [reps, setReps] = useState(10)
  const [rest, setRest] = useState(60)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setMessage('')
    if (!routineId) {
      setError('Please select a routine first.')
      return
    }
    setError('')
    setRoutines(
      routines.map((r) =>
        String(r.id) === routineId
          ? { ...r, exercises: [...(r.exercises || []), { name: exerciseName, sets, reps, rest }] }
          : r
      )
    )
    setMessage(`${exerciseName} added to your routine.`)
  }

  return (
    <aside className="h-fit rounded-xl border border-slate-700 bg-brandCard p-5">
      <h2 className="text-xl font-bold">Add to Routine</h2>
      <p className="mt-2 text-sm text-brandMuted">
        Choose your sets and repetitions before building your workout.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
        <div>
          <label htmlFor="routine" className="mb-2 block text-sm font-medium">Select Routine</label>
          <select id="routine" value={routineId} onChange={(e) => setRoutineId(e.target.value)}
            aria-invalid={!!error} aria-describedby={error ? 'routine-error' : undefined} className={selectClass}>
            <option value="">Choose a routine...</option>
            {routines.map((r) => (
              <option key={r.id} value={r.id}>{r.name}</option>
            ))}
          </select>
          {error && <p id="routine-error" role="alert" className="mt-1 text-sm text-red-400">{error}</p>}
          {routines.length === 0 && (
            <p className="mt-1 text-xs text-brandMuted">No routines yet. Create one in the Routine Builder first.</p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="sets" className="mb-2 block text-sm font-medium">Sets</label>
            <select id="sets" value={sets} onChange={(e) => setSets(Number(e.target.value))} className={selectClass}>
              {[2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="reps" className="mb-2 block text-sm font-medium">Reps</label>
            <select id="reps" value={reps} onChange={(e) => setReps(Number(e.target.value))} className={selectClass}>
              {[8, 10, 12, 15].map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="rest" className="mb-2 block text-sm font-medium">Rest Between Sets</label>
          <select id="rest" value={rest} onChange={(e) => setRest(Number(e.target.value))} className={selectClass}>
            {[30, 60, 90, 120].map((n) => <option key={n} value={n}>{n} seconds</option>)}
          </select>
        </div>

        <div className="rounded-lg bg-slate-800 p-4">
          <p className="text-sm text-brandMuted">Workout Summary</p>
          <div className="mt-3 flex justify-between text-sm">
            <span className="text-brandMuted">Total sets</span><span className="font-semibold">{sets}</span>
          </div>
          <div className="mt-2 flex justify-between text-sm">
            <span className="text-brandMuted">Total reps</span><span className="font-semibold">{sets * reps}</span>
          </div>
          <div className="mt-2 flex justify-between text-sm">
            <span className="text-brandMuted">Rest time</span><span className="font-semibold">{rest} sec</span>
          </div>
        </div>

        <Button type="submit" className="w-full">Add to Routine</Button>
        <p role="status" aria-live="polite" className="text-sm text-brandSuccess">{message}</p>
      </form>
    </aside>
  )
}