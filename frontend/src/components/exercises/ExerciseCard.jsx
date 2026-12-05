import { Link } from 'react-router-dom';

const DIFFICULTY_COLORS = {
  Beginner: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  Intermediate: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  Advanced: 'bg-rose-500/15 text-rose-400 border-rose-500/30',
};

export default function ExerciseCard({ exercise, onEdit, onDelete }) {
  const badgeClass = DIFFICULTY_COLORS[exercise.difficulty] || 'bg-slate-800 text-slate-300';

  return (
    <article className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900 p-5 transition hover:border-cyan-500/50">
      <div>
        <div className="flex items-start justify-between gap-2">
          <span className="text-3xl" aria-hidden="true">
            {exercise.emoji || '🏋️'}
          </span>

          <div className="flex items-center gap-1.5">
            <span className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${badgeClass}`}>
              {exercise.difficulty}
            </span>
            <button
              type="button"
              aria-label={`Edit ${exercise.name}`}
              onClick={() => onEdit(exercise)}
              className="rounded-lg p-1.5 text-xs text-slate-400 hover:bg-slate-800 hover:text-cyan-400"
            >
              ✏️
            </button>
            <button
              type="button"
              aria-label={`Delete ${exercise.name}`}
              onClick={() => onDelete(exercise)}
              className="rounded-lg p-1.5 text-xs text-slate-400 hover:bg-slate-800 hover:text-rose-400"
            >
              🗑️
            </button>
          </div>
        </div>

        <h3 className="mt-3 text-lg font-semibold text-white">{exercise.name}</h3>

        <div className="mt-2 flex flex-wrap gap-2 text-xs text-slate-400">
          <span className="rounded-md bg-slate-800 px-2 py-1 text-cyan-400">{exercise.muscle}</span>
          <span className="rounded-md bg-slate-800 px-2 py-1">{exercise.equipment}</span>
        </div>

        {exercise.description && (
          <p className="mt-3 line-clamp-2 text-sm text-slate-400">{exercise.description}</p>
        )}
      </div>

      <div className="mt-5">
        <Link
          to={`/exercises/${exercise.id}`}
          className="block w-full rounded-xl border border-cyan-500/40 bg-slate-950 py-2 text-center text-sm font-medium text-cyan-400 transition hover:bg-cyan-500 hover:text-slate-950"
        >
          View Details
        </Link>
      </div>
    </article>
  );
}
