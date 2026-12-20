import { memo } from 'react';
import { Link } from 'react-router-dom';

function ExerciseCard({ exercise, onEdit, onDelete }) {
  return (
    <article className="flex flex-col justify-between rounded-2xl border border-slate-700 bg-brandCard p-5 transition hover:border-brandAccent/60">
      <div>
        <div className="flex items-start justify-between gap-2">
          <span className="text-3xl" aria-hidden="true">
            {exercise.emoji || '🏋️'}
          </span>
          <div className="flex items-center gap-1">
            <span className="rounded-full bg-brandBg px-2.5 py-0.5 text-xs capitalize text-brandAccent">
              {exercise.type || 'strength'}
            </span>
            {exercise.isCustom && (
              <>
                <button
                  type="button"
                  aria-label={`Edit ${exercise.name}`}
                  onClick={() => onEdit(exercise)}
                  className="rounded-lg p-1.5 text-xs text-brandMuted hover:bg-slate-800 hover:text-white"
                >
                  ✏️
                </button>
                <button
                  type="button"
                  aria-label={`Delete ${exercise.name}`}
                  onClick={() => onDelete(exercise)}
                  className="rounded-lg p-1.5 text-xs text-brandMuted hover:bg-slate-800 hover:text-red-400"
                >
                  🗑️
                </button>
              </>
            )}
          </div>
        </div>

        <h3 className="mt-3 text-lg font-semibold text-white">{exercise.name}</h3>
        <p className="mt-1 text-xs font-medium text-brandAccent">
          {exercise.muscle} · {exercise.equipment} · {exercise.difficulty}
        </p>
        <p className="mt-2 line-clamp-2 text-sm text-brandMuted">{exercise.description}</p>
      </div>

      <div className="mt-4 pt-2">
        <Link
          to={`/exercises/${exercise.id}`}
          className="inline-flex w-full items-center justify-center rounded-xl border border-brandAccent/40 bg-brandBg px-4 py-2 text-sm font-medium text-brandAccent transition hover:bg-brandAccent hover:text-slate-950"
        >
          View Details
        </Link>
      </div>
    </article>
  );
}

// memo: a card only re-renders when its own exercise (or handlers) change.
export default memo(ExerciseCard);
