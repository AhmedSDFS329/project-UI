import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import { historyService } from '../services/historyService'
import { useAuth } from '../context/AuthContext'
import { getTotals, getWeeklyMinutes, getTypeDistribution, toMinutes } from '../utils/stats'
import StatCard from '../components/dashboard/StatCard'
import WeeklyBarChart from '../components/dashboard/WeeklyBarChart'
import TypeDonut from '../components/dashboard/TypeDonut'
import { ErrorState, PageSkeleton } from '../components/ui/Feedback'

const fmt = (d) => new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

export default function Dashboard() {
  const { user } = useAuth()
  const { data: history, loading, error, refetch } = useFetch((o) => historyService.list(o))

  // Aggregations are only recomputed when the history changes.
  const stats = useMemo(
    () =>
      history && {
        totals: getTotals(history),
        weekly: getWeeklyMinutes(history),
        distribution: getTypeDistribution(history),
        recent: history.slice(0, 3),
      },
    [history]
  )

  if (loading && !history) return <PageSkeleton />
  if (error && !history) return <ErrorState error={error} onRetry={refetch} title="Could not load your dashboard" />

  const { totals, weekly, distribution, recent } = stats

  return (
    <div>
      <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="mt-2 text-brandMuted">Welcome back, {user?.name ?? 'Guest'}! Here's your fitness progress at a glance.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link to="/workout" className="rounded-lg bg-brandAccent px-4 py-3 text-center text-sm font-bold text-brandBg hover:opacity-90">Start Workout</Link>
          <Link to="/routines/new" className="rounded-lg border border-slate-600 px-4 py-3 text-center text-sm font-semibold hover:bg-brandCard">Build Routine</Link>
        </div>
      </header>

      <section aria-label="Fitness statistics" className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Workouts" value={totals.workouts} note="Completed all time" />
        <StatCard label="Active Minutes" value={totals.minutes.toLocaleString()} unit="min" note="Training time all time" />
        <StatCard label="Calories Burned" value={totals.calories.toLocaleString()} unit="kcal" note="Estimated total" />
        <StatCard label="Current Streak" value={totals.streak + ' days'} note="Keep showing up" noteClass="text-brandSuccess" />
      </section>

      <section aria-label="Workout analytics" className="mb-8 grid grid-cols-1 gap-5 xl:grid-cols-3">
        <article className="rounded-2xl border border-slate-700 bg-brandCard p-5 xl:col-span-2">
          <h2 className="text-lg font-bold">Weekly Activity</h2>
          <p className="mb-4 mt-1 text-sm text-brandMuted">Workout duration by day (last 7 days)</p>
          <WeeklyBarChart data={weekly} />
        </article>
        <article className="rounded-2xl border border-slate-700 bg-brandCard p-5">
          <h2 className="text-lg font-bold">Workout Distribution</h2>
          <p className="mb-4 mt-1 text-sm text-brandMuted">Completed workouts by type</p>
          {history.length ? <TypeDonut data={distribution} total={history.length} /> : <p className="text-sm text-brandMuted">No workouts yet.</p>}
        </article>
      </section>

      <section aria-labelledby="recent-heading" className="rounded-2xl border border-slate-700 bg-brandCard p-5">
        <div className="mb-5 flex items-center justify-between">
          <h2 id="recent-heading" className="text-lg font-bold">Recent Workouts</h2>
          <Link to="/history" className="text-sm font-semibold text-brandAccent hover:underline">View History &rarr;</Link>
        </div>
        <div className="relative overflow-x-auto">
          <table className="w-full min-w-[620px] text-left text-sm">
            <thead>
              <tr className="bg-brandBg text-brandMuted">
                <th scope="col" className="px-4 py-3 font-medium">Date</th>
                <th scope="col" className="px-4 py-3 font-medium">Workout</th>
                <th scope="col" className="px-4 py-3 font-medium">Duration</th>
                <th scope="col" className="px-4 py-3 font-medium">Exercises</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {recent.length === 0 && (
                <tr><td colSpan={4} className="px-4 py-8 text-center text-brandMuted">No workouts logged yet.</td></tr>
              )}
              {recent.map((w) => (
                <tr key={w.id}>
                  <td className="px-4 py-4 text-brandMuted">{fmt(w.date)}</td>
                  <td className="px-4 py-4 font-medium">{w.name}</td>
                  <td className="px-4 py-4">{toMinutes(w.durationSeconds)} min</td>
                  <td className="px-4 py-4">{w.completedExercises} / {w.exercises}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
