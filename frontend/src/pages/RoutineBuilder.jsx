import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import { exerciseService } from '../services/exerciseService'
import { routineService } from '../services/routineService'
import { useToast } from '../context/ToastContext'
import { ErrorState, PageSkeleton } from '../components/ui/Feedback'
import SortableExerciseList from '../components/routines/SortableExerciseList'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import { required, minLength, firstError } from '../utils/validators'

const GOALS = ['Strength', 'Muscle', 'Weight Loss', 'Endurance', 'General Fitness']
const LEVELS = ['Beginner', 'Intermediate', 'Advanced']
const selectClass =
  'w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-3 text-white focus:border-brandAccent focus:outline-none'

let uidCounter = 0
const withUid = (ex) => ({ ...ex, uid: ex.uid ?? `ex-${Date.now()}-${uidCounter++}` })

const emptyForm = { name: '', goal: 'Strength', level: 'Beginner', days: 3, duration: 45 }

export default function RoutineBuilder() {
  const { id } = useParams()
  const navigate = useNavigate()
  const toast = useToast()
  const library = useFetch((o) => exerciseService.list(o))
  const routine = useFetch(
    (o) => (id ? routineService.get(id, o) : Promise.resolve(null)),
    [id]
  )
  const exercises = library.data ?? []

  const [form, setForm] = useState(emptyForm)
  const [items, setItems] = useState([])
  const [loadedFor, setLoadedFor] = useState(null)
  const [pick, setPick] = useState({ name: '', sets: 3, reps: 10 })
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)

  // Fill the form once when the routine being edited has loaded.
  if (routine.data && loadedFor !== routine.data.id) {
    const r = routine.data
    setLoadedFor(r.id)
    setForm({ name: r.name, goal: r.goal, level: r.level, days: r.days, duration: r.duration })
    setItems((r.exercises || []).map(withUid))
  }

  if (id && routine.error?.status === 404) {
    return (
      <div className="py-16 text-center">
        <h1 className="text-3xl font-bold">Routine not found</h1>
        <Link to="/routines" className="mt-4 inline-block text-brandAccent underline">Back to My Routines</Link>
      </div>
    )
  }
  if ((id && routine.loading && !routine.data) || (library.loading && !library.data)) return <PageSkeleton cards={3} />
  if (routine.error) return <ErrorState error={routine.error} onRetry={routine.refetch} title="Could not load this routine" />
  if (library.error && !library.data) return <ErrorState error={library.error} onRetry={library.refetch} title="Could not load exercises" />

  const existing = routine.data

  const handleField = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: name === 'days' || name === 'duration' ? Number(value) : value }))
  }

  const addExercise = () => {
    if (!pick.name) {
      setErrors((er) => ({ ...er, exercises: 'Choose an exercise to add.' }))
      return
    }
    setItems((list) => [...list, withUid({ name: pick.name, sets: pick.sets, reps: pick.reps })])
    setErrors((er) => ({ ...er, exercises: '' }))
    setMessage(`${pick.name} added.`)
  }

  const removeExercise = (uid) => {
    const removed = items.find((i) => i.uid === uid)
    setItems((list) => list.filter((i) => i.uid !== uid))
    setMessage(`${removed.name} removed.`)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const found = {
      name: firstError(required(form.name, 'Routine name'), minLength(form.name, 3, 'Routine name')),
      exercises: items.length ? '' : 'Add at least one exercise.',
    }
    setErrors(found)
    if (found.name || found.exercises) return

    const payload = { ...form, name: form.name.trim(), exercises: items }
    setSaving(true)
    try {
      if (existing) await routineService.update(existing.id, payload)
      else await routineService.create(payload)
      toast.success(existing ? 'Routine updated.' : 'Routine saved.')
      navigate('/routines')
    } catch (err) {
      toast.error(`Could not save the routine: ${err.message}`)
      setSaving(false)
    }
  }

  const totalSets = items.reduce((s, x) => s + Number(x.sets), 0)
  const totalReps = items.reduce((s, x) => s + Number(x.sets) * Number(x.reps), 0)

  return (
    <div>
      <header className="mb-8">
        <h1 className="text-3xl font-bold">{existing ? 'Edit Routine' : 'Routine Builder'}</h1>
        <p className="mt-2 text-brandMuted">Create a workout plan that matches your goals.</p>
      </header>

      <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 items-start gap-6 xl:grid-cols-3">
        <section className="min-w-0 space-y-6 xl:col-span-2">
          <div className="rounded-2xl border border-slate-700 bg-brandCard p-5">
            <h2 className="text-xl font-bold">Routine Information</h2>
            <div className="mt-5 grid grid-cols-1 gap-x-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Input id="name" name="name" label="Routine Name" placeholder="e.g. Upper Body Strength"
                  value={form.name} onChange={handleField} error={errors.name} />
              </div>
              <div className="mb-4">
                <label htmlFor="goal" className="mb-2 block text-sm font-medium">Fitness Goal</label>
                <select id="goal" name="goal" value={form.goal} onChange={handleField} className={selectClass}>
                  {GOALS.map((g) => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
              <div className="mb-4">
                <label htmlFor="level" className="mb-2 block text-sm font-medium">Difficulty Level</label>
                <select id="level" name="level" value={form.level} onChange={handleField} className={selectClass}>
                  {LEVELS.map((l) => <option key={l} value={l}>{l}</option>)}
                </select>
              </div>
              <div className="mb-4">
                <label htmlFor="days" className="mb-2 block text-sm font-medium">Days Per Week</label>
                <select id="days" name="days" value={form.days} onChange={handleField} className={selectClass}>
                  {[2, 3, 4, 5, 6].map((d) => <option key={d} value={d}>{d} days</option>)}
                </select>
              </div>
              <div className="mb-4">
                <label htmlFor="duration" className="mb-2 block text-sm font-medium">Session Duration</label>
                <select id="duration" name="duration" value={form.duration} onChange={handleField} className={selectClass}>
                  {[20, 30, 45, 60, 90].map((d) => <option key={d} value={d}>{d} minutes</option>)}
                </select>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-700 bg-brandCard p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold">Exercises</h2>
                <p className="mt-1 text-sm text-brandMuted">Add exercises to your routine.</p>
              </div>
              <Link to="/exercises" className="text-sm font-semibold text-brandAccent hover:underline">Browse Library</Link>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="pick-name" className="mb-2 block text-sm font-medium">Exercise</label>
                <select id="pick-name" value={pick.name} onChange={(e) => setPick({ ...pick, name: e.target.value })} className={selectClass}>
                  <option value="">Choose...</option>
                  {exercises.map((ex) => <option key={ex.id} value={ex.name}>{ex.name}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="pick-sets" className="mb-2 block text-sm font-medium">Sets</label>
                <select id="pick-sets" value={pick.sets} onChange={(e) => setPick({ ...pick, sets: Number(e.target.value) })} className={selectClass}>
                  {[2, 3, 4, 5].map((n) => <option key={n} value={n}>{n} sets</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="pick-reps" className="mb-2 block text-sm font-medium">Reps</label>
                <select id="pick-reps" value={pick.reps} onChange={(e) => setPick({ ...pick, reps: Number(e.target.value) })} className={selectClass}>
                  {[8, 10, 12, 15].map((n) => <option key={n} value={n}>{n} reps</option>)}
                </select>
              </div>
            </div>

            <Button className="mt-4" onClick={addExercise}>+ Add Exercise</Button>
            {errors.exercises && <p role="alert" className="mt-2 text-sm text-red-400">{errors.exercises}</p>}
            <p role="status" aria-live="polite" className="mt-2 text-sm text-brandMuted">{message}</p>

            <div className="mt-5">
              {items.length === 0 ? (
                <p className="rounded-lg border border-dashed border-slate-700 px-4 py-8 text-center text-brandMuted">
                  No exercises added yet. Choose an exercise above.
                </p>
              ) : (
                <>
                  <p className="mb-3 text-xs text-brandMuted">Drag the handle (or use the keyboard) to change the order.</p>
                  <SortableExerciseList items={items} onReorder={setItems} onRemove={removeExercise} />
                </>
              )}
            </div>
          </div>
        </section>

        <aside className="h-fit rounded-2xl border border-slate-700 bg-brandCard p-5">
          <h2 className="text-xl font-bold">Routine Summary</h2>
          <p className="mt-2 text-sm text-brandMuted">Review your plan before saving it.</p>
          <div className="mt-5 space-y-3">
            {[['Exercises', items.length], ['Total Sets', totalSets], ['Total Reps', totalReps]].map(([label, value]) => (
              <div key={label} className="flex items-center justify-between rounded-lg bg-slate-800 p-4">
                <span className="text-sm text-brandMuted">{label}</span>
                <span className="text-xl font-bold">{value}</span>
              </div>
            ))}
            <div className="rounded-lg border border-slate-700 p-4 text-sm">
              <p className="text-brandMuted">Goal</p>
              <p className="mt-1 font-semibold">{form.goal}</p>
              <p className="mt-3 text-brandMuted">Training Days</p>
              <p className="mt-1 font-semibold">{form.days} days per week</p>
              <p className="mt-3 text-brandMuted">Session Duration</p>
              <p className="mt-1 font-semibold">{form.duration} minutes</p>
            </div>
          </div>
          <Button type="submit" className="mt-5 w-full py-3" disabled={saving}>
            {saving ? 'Saving...' : existing ? 'Save Changes' : 'Save Routine'}
          </Button>
          <Link to="/routines" className="mt-3 block rounded-lg border border-slate-600 px-4 py-3 text-center text-sm font-semibold hover:bg-slate-800">
            View My Routines
          </Link>
        </aside>
      </form>
    </div>
  )
}