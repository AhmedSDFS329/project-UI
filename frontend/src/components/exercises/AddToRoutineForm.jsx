import { useState } from 'react'
import { Link } from 'react-router-dom'
import useFetch from '../../hooks/useFetch'
import { routineService } from '../../services/routineService'
import { useToast } from '../../context/ToastContext'
import Button from '../ui/Button'

const selectClass =
  'w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-3 text-white focus:border-brandAccent focus:outline-none'

export default function AddToRoutineForm({ exerciseName }) {
  const { data, loading, error, refetch } = useFetch((o) => routineService.list(o))
  const routines = data ?? []
  const toast = useToast()
  const [routineId, setRoutineId] = useState('')
  const [sets, setSets] = useState(3)
  const [reps, setReps] = useState(10)
  const [rest, setRest] = useState(60)
  const [fieldError, setFieldError] = useState('')
  const [saving, setSaving] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!routineId) {
      setFieldError('Please select a routine first.')
      return
    }
    setFieldError('')
    setSaving(true)
    try {
      await routineService.addExercise(routineId, { name: exerciseName, sets, reps, rest })
      toast.success(`${exerciseName} added to your routine.`)
    } catch (err) {
      toast.error(`Could not add the exercise: ${err.message}`)
    } finally {
      setSaving(false)
    }
  }

  return (
    <aside className="h-fit rounded-xl border border-slate-700 bg-brandCard p-5">
      <h2 className="text-xl font-bold">Add to Routine</h2>
      <p className="mt-2 text-sm text-brandMuted">
        Choose your sets and repetitions before building your workout.
      </p>

      {error && (
        <p role="alert" className="mt-4 text-sm text-red-400">
          Could not load your routines. <button type="button" onClick={refetch} className="underline">Retry</button>
        </p>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
        <div>
          <label htmlFor="routine" className="mb-2 block text-sm font-medium">Select Routine</label>
          <select id="routine" value={routineId} onChange={(e) => setRoutineId(e.target.value)} disabled={loading}
            aria-invalid={!!fieldError} aria-describedby={fieldError ? 'routine-error' : undefined} className={selectClass}>
            <option value="">{loading ? 'Loading routines...' : 'Choose a routine...'}</option>
            {routines.map((r) => (
              <option key={r.id} value={r.id}>{r.name}</option>
            ))}
          </select>
          {fieldError && <p id="routine-error" role="alert" className="mt-1 text-sm text-red-400">{fieldError}</p>}
          {!loading && !error && routines.length === 0 && (
            <p className="mt-1 text-xs text-brandMuted">
              No routines yet. <Link to="/routines/new" className="text-brandAccent underline">Create one in the Routine Builder</Link> first.
            </p>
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

        <Button type="submit" className="w-full" disabled={saving}>{saving ? 'Adding...' : 'Add to Routine'}</Button>
      </form>
    </aside>
  )
}
