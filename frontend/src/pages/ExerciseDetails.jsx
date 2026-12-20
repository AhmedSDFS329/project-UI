import { Link, useParams } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import { exerciseService } from '../services/exerciseService'
import AddToRoutineForm from '../components/exercises/AddToRoutineForm'
import ExerciseMedia from '../components/exercises/ExerciseMedia'
import { ErrorState, PageSkeleton } from '../components/ui/Feedback'

const levelColor = {
  Beginner: 'bg-green-500/10 text-green-400',
  Intermediate: 'bg-yellow-500/10 text-yellow-400',
  Advanced: 'bg-red-500/10 text-red-400',
}

export default function ExerciseDetails() {
  const { id } = useParams()
  const { data: exercise, loading, error, refetch } = useFetch((o) => exerciseService.get(id, o), [id])

  if (loading && !exercise) return <PageSkeleton cards={3} />
  if (error && error.status !== 404) return <ErrorState error={error} onRetry={refetch} title="Could not load this exercise" />

  if (!exercise) {
    return (
      <div className="py-16 text-center">
        <h1 className="text-3xl font-bold">Exercise not found</h1>
        <p className="mt-2 text-brandMuted">We couldn't find an exercise with that ID.</p>
        <Link to="/exercises" className="mt-4 inline-block text-brandAccent underline">
          Back to Exercise Library
        </Link>
      </div>
    )
  }

  return (
    <div>
      <header className="mb-8">
        <Link to="/exercises" className="mb-4 inline-block text-sm text-brandMuted hover:text-brandAccent">
          &larr; Back to Exercise Library
        </Link>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">{exercise.name}</h1>
            <p className="mt-2 text-brandMuted">Learn the correct technique and train safely.</p>
          </div>
          <span className={`rounded-full px-3 py-2 text-sm font-medium ${levelColor[exercise.difficulty]}`}>
            {exercise.difficulty}
          </span>
        </div>
      </header>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <ExerciseMedia exercise={exercise} />

          <section className="rounded-xl border border-slate-700 bg-brandCard p-5">
            <h2 className="text-lg font-bold">Exercise Overview</h2>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                ['Muscle Group', exercise.muscle],
                ['Equipment', exercise.equipment],
                ['Difficulty', exercise.difficulty],
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg bg-slate-800 p-4">
                  <p className="text-sm text-brandMuted">{label}</p>
                  <p className="mt-1 font-semibold">{value}</p>
                </div>
              ))}
            </div>
            <div className="mt-5">
              <h3 className="mb-3 font-semibold">Targeted Muscles</h3>
              <div className="flex flex-wrap gap-2">
                {exercise.targets?.map((t) => (
                  <span key={t} className="rounded-full bg-brandAccent/10 px-3 py-2 text-sm text-brandAccent">{t}</span>
                ))}
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-slate-700 bg-brandCard p-5">
            <h2 className="text-lg font-bold">How to Perform</h2>
            <ol className="mt-5 space-y-5">
              {exercise.steps?.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brandAccent font-bold text-brandBg">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold">{s.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-brandMuted">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <section className="rounded-xl border border-slate-700 bg-brandCard p-5">
              <h2 className="text-lg font-bold">Safety Tips</h2>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-brandMuted">
                {exercise.safetyTips?.map((t) => <li key={t}>✓ {t}</li>)}
              </ul>
            </section>
            <section className="rounded-xl border border-slate-700 bg-brandCard p-5">
              <h2 className="text-lg font-bold">Common Mistakes</h2>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-brandMuted">
                {exercise.mistakes?.map((t) => <li key={t}>• {t}</li>)}
              </ul>
            </section>
          </div>
        </div>

        <AddToRoutineForm exerciseName={exercise.name} />
      </section>
    </div>
  )
}
