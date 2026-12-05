import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import useLocalStorage from '../hooks/useLocalStorage';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';

const FALLBACK_ROUTINES = [
  {
    id: 'default-full-body',
    name: 'Full Body Starter Workout',
    exercises: [
      { id: 1, name: 'Push-Ups', sets: 3, reps: 12 },
      { id: 9, name: 'Bodyweight Squats', sets: 3, reps: 15 },
      { id: 7, name: 'Single-Arm Dumbbell Row', sets: 3, reps: 12 },
      { id: 21, name: 'Forearm Plank', sets: 3, reps: 45 },
    ],
  },
];

function formatDuration(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function ActiveWorkout() {
  const [savedRoutines] = useLocalStorage('fp_routines', []);
  const [, setHistory] = useLocalStorage('fp_history', []);

  const availableRoutines = savedRoutines.length > 0 ? savedRoutines : FALLBACK_ROUTINES;
  const [selectedRoutineId, setSelectedRoutineId] = useState(availableRoutines[0].id);

  const activeRoutine =
    availableRoutines.find((r) => String(r.id) === String(selectedRoutineId)) || availableRoutines[0];

  const [checkedSets, setCheckedSets] = useState({});
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const [restSeconds, setRestSeconds] = useState(60);
  const [restRunning, setRestRunning] = useState(false);

  const [showFinishModal, setShowFinishModal] = useState(false);
  const [completedSummary, setCompletedSummary] = useState(null);

  useEffect(() => {
    if (completedSummary) return;

    const timerId = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [completedSummary]);

  useEffect(() => {
    if (!restRunning) return;
    if (restSeconds <= 0) {
      setRestRunning(false);
      return;
    }

    const restId = setInterval(() => {
      setRestSeconds((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(restId);
  }, [restRunning, restSeconds]);

  const handleRoutineChange = (newId) => {
    setSelectedRoutineId(newId);
    setCheckedSets({});
    setElapsedSeconds(0);
    setRestRunning(false);
    setRestSeconds(60);
  };

  const toggleSetCheckbox = (exIndex, setIndex) => {
    const key = `${exIndex}-${setIndex}`;
    setCheckedSets((prev) => {
      const nextVal = !prev[key];
      if (nextVal) {
        setRestSeconds(60);
        setRestRunning(true);
      }
      return { ...prev, [key]: nextVal };
    });
  };

  const exercisesList = activeRoutine.exercises || [];

  const totalSets = exercisesList.reduce((acc, ex) => acc + (Number(ex.sets) || 3), 0);
  const completedSetsCount = Object.values(checkedSets).filter(Boolean).length;
  const progressPercent = totalSets > 0 ? Math.round((completedSetsCount / totalSets) * 100) : 0;

  const handleFinishWorkout = () => {
    const durationMinutes = Math.max(1, Math.round(elapsedSeconds / 60));
    const estimatedCalories = durationMinutes * 7;

    const newEntry = {
      id: Date.now(),
      routineName: activeRoutine.name,
      name: activeRoutine.name,
      date: new Date().toISOString().split('T')[0],
      duration: durationMinutes,
      durationSeconds: elapsedSeconds,
      exercisesCount: exercisesList.length,
      setsCompleted: completedSetsCount,
      calories: estimatedCalories,
    };

    setHistory((prev) => [newEntry, ...prev]);
    setShowFinishModal(false);
    setRestRunning(false);
    setCompletedSummary(newEntry);
  };

  const handleStartAnother = () => {
    setCheckedSets({});
    setElapsedSeconds(0);
    setRestSeconds(60);
    setRestRunning(false);
    setCompletedSummary(null);
  };

  if (completedSummary) {
    return (
      <div className="mx-auto max-w-xl px-4 py-12">
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center">
          <span className="text-5xl" aria-hidden="true">
            🎉
          </span>
          <h1 className="mt-4 text-2xl font-bold text-white">Workout Saved!</h1>
          <p className="mt-1 text-sm text-slate-400">{completedSummary.routineName}</p>

          <div className="mt-6 grid grid-cols-3 gap-3 rounded-xl border border-slate-800 bg-slate-950 p-4">
            <div>
              <p className="text-xs text-slate-400">Duration</p>
              <p className="mt-1 text-lg font-bold text-cyan-400">
                {formatDuration(completedSummary.durationSeconds)}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Sets Done</p>
              <p className="mt-1 text-lg font-bold text-white">
                {completedSummary.setsCompleted}/{totalSets}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Calories</p>
              <p className="mt-1 text-lg font-bold text-emerald-400">
                {completedSummary.calories} kcal
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/history"
              className="rounded-xl bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              View Workout History
            </Link>
            <Button variant="secondary" onClick={handleStartAnother}>
              Start Another Session
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900 p-6 sm:flex-row sm:items-center">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
            Active Workout
          </span>
          <h1 className="mt-1 text-2xl font-bold text-white">{activeRoutine.name}</h1>

          {availableRoutines.length > 1 && (
            <div className="mt-3">
              <label htmlFor="select-routine" className="mr-2 text-xs text-slate-400">
                Switch Routine:
              </label>
              <select
                id="select-routine"
                value={activeRoutine.id}
                onChange={(e) => handleRoutineChange(e.target.value)}
                className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs text-white"
              >
                {availableRoutines.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        <div className="flex items-center gap-4">
          <div className="rounded-xl border border-slate-800 bg-slate-950 px-4 py-2.5 text-center">
            <p className="text-xs text-slate-400">Session Time</p>
            <p className="font-mono text-2xl font-bold text-cyan-400">
              {formatDuration(elapsedSeconds)}
            </p>
          </div>
          <Button variant="primary" onClick={() => setShowFinishModal(true)}>
            Finish Workout
          </Button>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
        <div className="mb-2 flex items-center justify-between text-xs text-slate-400">
          <span>
            Completed Sets: <strong className="text-white">{completedSetsCount}</strong> of{' '}
            <strong className="text-white">{totalSets}</strong>
          </span>
          <span className="font-semibold text-cyan-400">{progressPercent}%</span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-950">
          <div
            className="h-full rounded-full bg-cyan-400 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {exercisesList.map((exercise, exIndex) => {
            const setsCount = Number(exercise.sets) || 3;
            const repsCount = exercise.reps || 10;

            return (
              <div
                key={`${exercise.id || exercise.name}-${exIndex}`}
                className="rounded-2xl border border-slate-800 bg-slate-900 p-5"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-white">
                    {exIndex + 1}. {exercise.name}
                  </h2>
                  <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-cyan-400">
                    {setsCount} sets × {repsCount} reps
                  </span>
                </div>

                <div className="mt-4 space-y-2">
                  {Array.from({ length: setsCount }).map((_, setIndex) => {
                    const checkboxId = `set-${exIndex}-${setIndex}`;
                    const isChecked = Boolean(checkedSets[`${exIndex}-${setIndex}`]);

                    return (
                      <label
                        key={checkboxId}
                        htmlFor={checkboxId}
                        className={`flex cursor-pointer items-center justify-between rounded-xl border px-4 py-2.5 transition ${
                          isChecked
                            ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                            : 'border-slate-800 bg-slate-950 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <span className="text-sm font-medium">
                          Set {setIndex + 1} — {repsCount} reps
                        </span>
                        <input
                          id={checkboxId}
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleSetCheckbox(exIndex, setIndex)}
                          className="h-4 w-4 accent-cyan-400"
                        />
                      </label>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <aside className="space-y-4">
          <div
            role="status"
            aria-live="polite"
            className="rounded-2xl border border-slate-800 bg-slate-900 p-5 text-center"
          >
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
              Rest Timer
            </h2>
            <p className="my-4 font-mono text-4xl font-bold text-cyan-400">
              {formatDuration(restSeconds)}
            </p>

            <div className="mb-4 flex justify-center gap-2">
              {[30, 60, 90].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => {
                    setRestSeconds(preset);
                    setRestRunning(false);
                  }}
                  className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1 text-xs text-slate-300 hover:border-cyan-400"
                >
                  {preset}s
                </button>
              ))}
            </div>

            <div className="flex justify-center gap-2">
              <Button variant="primary" onClick={() => setRestRunning((r) => !r)}>
                {restRunning ? 'Pause' : 'Start'}
              </Button>
              <Button
                variant="secondary"
                onClick={() => {
                  setRestRunning(false);
                  setRestSeconds(60);
                }}
              >
                Reset
              </Button>
            </div>
          </div>
        </aside>
      </div>

      <Modal
        open={showFinishModal}
        title="Finish & Log Workout"
        onClose={() => setShowFinishModal(false)}
        onConfirm={handleFinishWorkout}
        confirmLabel="Save to History"
        cancelLabel="Continue Workout"
      >
        <p className="text-sm text-slate-300">
          You completed <strong className="text-white">{completedSetsCount}</strong> of{' '}
          <strong className="text-white">{totalSets}</strong> sets in{' '}
          <strong className="text-white">{formatDuration(elapsedSeconds)}</strong>. Save this session
          to your workout history?
        </p>
      </Modal>
    </div>
  );
}
