import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import { historyService } from '../services/historyService'
import { useToast } from '../context/ToastContext'
import { ErrorState, PageSkeleton } from '../components/ui/Feedback'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import StatCard from '../components/dashboard/StatCard'
import WeeklyBarChart from '../components/dashboard/WeeklyBarChart'
import { getTotals, getWeeklyMinutes, toMinutes } from '../utils/stats'
import { exportCSV, exportJSON } from '../utils/exportData'

const fmt = (d) =>
  new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

export default function WorkoutHistory() {
  const { data, loading, error, refetch, mutate } = useFetch((o) => historyService.list(o))
  const toast = useToast()
  const [filter, setFilter] = useState('all')
  const [toDelete, setToDelete] = useState(null)

  const history = useMemo(() => data ?? [], [data])
  const totals = useMemo(() => getTotals(history), [history])
  const weekly = useMemo(() => getWeeklyMinutes(history), [history])
  const planned = history.reduce((s, w) => s + Number(w.exercises || 0), 0)
  const done = history.reduce((s, w) => s + Number(w.completedExercises ?? w.exercises ?? 0), 0)
  const completion = planned ? Math.round((done / planned) * 100) : 0

  const filtered = history.filter((w) => filter === 'all' || (w.type || 'strength') === filter)

  // Optimistic delete: the row disappears at once and comes back if the request fails.
  const confirmDelete = async () => {
    const target = toDelete
    setToDelete(null)
    try {
      await mutate((list) => list.filter((w) => w.id !== target.id), () => historyService.remove(target.id))
      toast.success('Workout deleted.')
    } catch (err) {
      toast.error(`Could not delete the workout: ${err.message}`)
    }
  }

  if (loading && !data) return <PageSkeleton />
  if (error && !data) return <ErrorState error={error} onRetry={refetch} title="Could not load your history" />

  return (
    <div>
      <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Workout History</h1>
          <p className="mt-2 text-brandMuted">Review your past workouts and track your progress.</p>
        </div>
        <Link
          to="/workout"
          className="rounded-lg bg-brandAccent px-5 py-3 text-center font-semibold text-brandBg hover:opacity-90"
        >
          + Start Workout
        </Link>
      </header>

      <section aria-label="History statistics" className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Workouts" value={totals.workouts} note="All time" />
        <StatCard label="Total Duration" value={totals.minutes.toLocaleString()} unit="min" note="Training time" />
        <StatCard label="Exercises Completed" value={done} note={`of ${planned} planned`} />
        <StatCard label="Average Completion" value={`${completion}%`} note="Across all sessions" noteClass="text-brandSuccess" />
      </section>

      <section className="mb-8 rounded-2xl border border-slate-700 bg-brandCard p-5">
        <h2 className="text-lg font-bold">Workout Activity</h2>
        <p className="mb-4 mt-1 text-sm text-brandMuted">Duration by day (last 7 days)</p>
        <WeeklyBarChart data={weekly} />
      </section>

      <section className="rounded-2xl border border-slate-700 bg-brandCard p-5">
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-lg font-bold">Recent Workouts</h2>
            <p className="mt-1 text-sm text-brandMuted">Showing {filtered.length} of {history.length} workouts</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <label htmlFor="history-filter" className="sr-only">Filter workout type</label>
            <select
              id="history-filter"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm focus:border-brandAccent focus:outline-none"
            >
              <option value="all">All Workouts</option>
              <option value="strength">Strength</option>
              <option value="cardio">Cardio</option>
              <option value="flexibility">Flexibility</option>
            </select>
            <Button variant="secondary" onClick={() => exportCSV(filtered)} disabled={!filtered.length}>
              Export CSV
            </Button>
            <Button variant="secondary" onClick={() => exportJSON(filtered)} disabled={!filtered.length}>
              Export JSON
            </Button>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-700 p-10 text-center">
            <h3 className="text-lg font-bold">No workouts found</h3>
            <p className="mt-2 text-sm text-brandMuted">
              {history.length === 0
                ? 'Complete a workout and it will show up here.'
                : 'Try a different filter.'}
            </p>
            {filter !== 'all' && (
              <Button className="mt-4" onClick={() => setFilter('all')}>Clear Filter</Button>
            )}
          </div>
        ) : (
          <div className="relative overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="bg-brandBg text-brandMuted">
                  <th scope="col" className="px-4 py-3 font-medium">Workout</th>
                  <th scope="col" className="px-4 py-3 font-medium">Date</th>
                  <th scope="col" className="px-4 py-3 font-medium">Duration</th>
                  <th scope="col" className="px-4 py-3 font-medium">Exercises</th>
                  <th scope="col" className="px-4 py-3 font-medium">Type</th>
                  <th scope="col" className="px-4 py-3 font-medium"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700">
                {filtered.map((w) => (
                  <tr key={w.id}>
                    <td className="px-4 py-4 font-medium">{w.name}</td>
                    <td className="px-4 py-4 text-brandMuted">{fmt(w.date)}</td>
                    <td className="px-4 py-4">{toMinutes(w.durationSeconds)} min</td>
                    <td className="px-4 py-4">{w.completedExercises ?? w.exercises} / {w.exercises}</td>
                    <td className="px-4 py-4 capitalize text-brandMuted">{w.type || 'strength'}</td>
                    <td className="px-4 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => setToDelete(w)}
                        aria-label={`Delete ${w.name} on ${fmt(w.date)}`}
                        className="text-sm font-semibold text-red-400 hover:text-red-300"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <Modal
        open={!!toDelete}
        title="Delete workout?"
        onClose={() => setToDelete(null)}
        onConfirm={confirmDelete}
        confirmLabel="Delete"
        danger
      >
        {toDelete && <>"{toDelete.name}" will be removed from your history. This can't be undone.</>}
      </Modal>
    </div>
  )
}