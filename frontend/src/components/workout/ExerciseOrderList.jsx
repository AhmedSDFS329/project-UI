export default function ExerciseOrderList({ exercises, currentIndex, completedIndices, onSelect }) {
  return (
    <div className="rounded-2xl border border-slate-700 bg-brandCard p-5">
      <h2 className="mb-4 text-base font-semibold text-white">Workout Order</h2>
      <ul className="space-y-2.5">
        {exercises.map((item, idx) => {
          const isDone = completedIndices.includes(idx);
          const isCurrent = idx === currentIndex;

          let statusLabel = 'Upcoming';
          let badgeStyle = 'bg-slate-800 text-brandMuted';

          if (isDone) {
            statusLabel = 'Done';
            badgeStyle = 'bg-emerald-500/20 text-brandSuccess';
          } else if (isCurrent) {
            statusLabel = 'Current';
            badgeStyle = 'bg-brandAccent/20 text-brandAccent';
          }

          return (
            <li key={`${item.name}-${idx}`}>
              <button
                type="button"
                onClick={() => onSelect(idx)}
                className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition ${
                  isCurrent
                    ? 'border-brandAccent bg-brandBg'
                    : 'border-slate-700/70 bg-brandBg/50 hover:border-slate-600'
                }`}
              >
                <div>
                  <p className={`text-sm font-medium ${isDone ? 'text-brandMuted line-through' : 'text-white'}`}>
                    {idx + 1}. {item.name}
                  </p>
                  <p className="text-xs text-brandMuted">
                    {item.sets} sets × {item.reps} reps
                  </p>
                </div>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${badgeStyle}`}>
                  {statusLabel}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
