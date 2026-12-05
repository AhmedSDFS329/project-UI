import { Link } from 'react-router-dom';

export default function FinishSummary({ routineName, summary }) {
  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-slate-700 bg-brandCard p-8 text-center">
      <span className="text-5xl" aria-hidden="true">
        🏆
      </span>
      <h1 className="mt-4 text-2xl font-bold text-white">Workout Completed!</h1>
      <p className="mt-1 text-sm text-brandMuted">{routineName}</p>

      <div className="mt-6 grid grid-cols-3 gap-4 rounded-xl border border-slate-700 bg-brandBg p-4">
        <div>
          <p className="text-xs text-brandMuted">Duration</p>
          <p className="mt-1 text-lg font-bold text-brandAccent">{summary.durationFormatted}</p>
        </div>
        <div>
          <p className="text-xs text-brandMuted">Completed Sets</p>
          <p className="mt-1 text-lg font-bold text-white">{summary.setsCompleted}</p>
        </div>
        <div>
          <p className="text-xs text-brandMuted">Calories</p>
          <p className="mt-1 text-lg font-bold text-brandSuccess">{summary.calories} kcal</p>
        </div>
      </div>

      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Link
          to="/dashboard"
          className="inline-flex items-center justify-center rounded-xl bg-brandAccent px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:opacity-90"
        >
          Return to Dashboard
        </Link>
        <Link
          to="/history"
          className="inline-flex items-center justify-center rounded-xl border border-slate-600 bg-brandBg px-5 py-2.5 text-sm font-medium text-white transition hover:border-brandAccent"
        >
          View History
        </Link>
      </div>
    </div>
  );
}
