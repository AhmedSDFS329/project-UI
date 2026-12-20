import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import useLocalStorage from '../hooks/useLocalStorage'
import useFetch from '../hooks/useFetch'
import { routineService } from '../services/routineService'
import { useToast } from '../context/ToastContext'
import { ErrorState, PageSkeleton } from '../components/ui/Feedback'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import StatCard from '../components/dashboard/StatCard'
import { KEYS } from '../utils/storageKeys'

export default function MyRoutines() {
  const navigate = useNavigate()
  const { data, loading, error, refetch, mutate } = useFetch((o) => routineService.list(o))
  const routines = data ?? []
  const toast = useToast()
  const [active, setActive] = useLocalStorage(KEYS.activeRoutine, null)
  const [toDelete, setToDelete] = useState(null)

  const totalDays = routines.reduce((s, r) => s + Number(r.days || 0), 0)
  const totalExercises = routines.reduce((s, r) => s + (r.exercises || []).length, 0)

  const start = (routine) => {
    setActive(routine)
    navigate('/workout')
  }

  // Optimistic delete with rollback if the request fails.
  const confirmDelete = async () => {
    const target = toDelete
    setToDelete(null)
    try {
      await mutate((list) => list.filter((r) => r.id !== target.id), () => routineService.remove(target.id))
      if (active?.id === target.id) setActive(null)
      toast.success(`"${target.name}" deleted.`)
    } catch (err) {
      toast.error(`Could not delete the routine: ${err.message}`)
    }
  }

  if (loading && !data) return <PageSkeleton cards={3} />
  if (error && !data) return <ErrorState error={error} onRetry={refetch} title="Could not load your routines" />

  return (
    <div>
      <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">My Routines</h1>
          <p className="mt-2 text-brandMuted">Manage your workout plans in one place.</p>
        </div>
        <Link to="/routines/new" className="rounded-lg bg-brandAccent px-5 py-3 text-center font-semibold text-brandBg hover:opacity-90">
          + Create Routine
        </Link>
      </header>

      <section aria-label="Routine statistics" className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Total Routines" value={routines.length} note="Saved plans" />
        <StatCard label="Training Days / Week" value={totalDays} note="Across all routines" />
        <StatCard label="Exercises Planned" value={totalExercises} note="Across all routines" />
      </section>

      <h2 className="mb-5 text-xl font-bold">Your Saved Routines</h2>

      {routines.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-700 bg-brandCard p-10 text-center">
          <div className="mb-4 text-4xl" aria-hidden="true">🏋️</div>
          <h3 className="text-xl font-bold">No routines yet</h3>
          <p className="mx-auto mt-2 max-w-md text-brandMuted">
            Create your first workout routine to start planning your training.
          </p>
          <Link to="/routines/new" className="mt-6 inline-block rounded-lg bg-brandAccent px-5 py-3 font-semibold text-brandBg hover:opacity-90">
            Build a Routine
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {routines.map((r) => {
            const sets = (r.exercises || []).reduce((s, x) => s + Number(x.sets || 0), 0)
            return (
              <article key={r.id} className="rounded-2xl border border-slate-700 bg-brandCard p-6">
                <h3 className="text-xl font-bold">{r.name}</h3>
                <p className="mt-2 text-sm text-brandMuted">{r.goal} · {r.level}</p>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  {[
                    ['Exercises', (r.exercises || []).length],
                    ['Days / Week', r.days],
                    ['Duration', `${r.duration} min`],
                    ['Total Sets', sets],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-lg bg-slate-800 p-3">
                      <p className="text-xs text-brandMuted">{label}</p>
                      <p className="mt-1 font-semibold">{value}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Button className="flex-1" onClick={() => start(r)}>Start Workout</Button>
                  <Link to={`/routines/${r.id}/edit`}
                    className="rounded-lg border border-slate-600 px-4 py-2 text-sm font-medium hover:bg-slate-800">
                    Edit
                  </Link>
                  <Button variant="danger" onClick={() => setToDelete(r)} aria-label={`Delete ${r.name}`}>Delete</Button>
                </div>
              </article>
            )
          })}
        </div>
      )}

      <Modal
        open={!!toDelete}
        title="Delete routine?"
        onClose={() => setToDelete(null)}
        onConfirm={confirmDelete}
        confirmLabel="Delete"
        danger
      >
        {toDelete && <>"{toDelete.name}" will be removed. This can't be undone.</>}
      </Modal>
    </div>
  )
}