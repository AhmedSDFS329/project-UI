import { useEffect, useState } from 'react';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import ExerciseOrderList from '../components/workout/ExerciseOrderList';
import RestTimer from '../components/workout/RestTimer';
import FinishSummary from '../components/workout/FinishSummary';
import useLocalStorage from '../hooks/useLocalStorage';
import useFetch from '../hooks/useFetch';
import { historyService } from '../services/historyService';
import { exerciseService } from '../services/exerciseService';
import { useToast } from '../context/ToastContext';
import { CALORIES_PER_MINUTE } from '../utils/stats';

const DEFAULT_ROUTINE = {
  id: 'default-routine',
  name: 'Full Body Starter Routine',
  goal: 'General Fitness',
  level: 'Beginner',
  days: 3,
  duration: '30 min',
  exercises: [
    { name: 'Push-Ups', sets: 3, reps: '12', rest: 45 },
    { name: 'Bodyweight Squats', sets: 3, reps: '15', rest: 60 },
    { name: 'Single-Arm Dumbbell Row', sets: 3, reps: '12', rest: 45 },
    { name: 'Forearm Plank', sets: 3, reps: '45 sec', rest: 45 },
  ],
};

function formatTime(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function ActiveWorkout() {
  const [storedRoutine] = useLocalStorage('fittrack-active-routine', null);
  const toast = useToast();
  const { data: libraryData } = useFetch((o) => exerciseService.list(o));
  const library = libraryData ?? [];

  const rawRoutine =
    storedRoutine && storedRoutine.exercises?.length > 0 ? storedRoutine : DEFAULT_ROUTINE;

  const routine = {
    ...rawRoutine,
    exercises: rawRoutine.exercises.map((ex) => ({
      name: ex.name || ex.title || 'Exercise',
      sets: Number(ex.sets) || 3,
      reps: ex.reps || '12',
      rest: Number(ex.rest) || 60,
    })),
  };

  const exercises = routine.exercises;

  // The session is saved so leaving the page does not lose progress.
  // It is tied to the routine, so starting a different one begins fresh.
  const routineKey = JSON.stringify([routine.id, exercises]);
  const freshSession = {
    routineKey,
    elapsedSeconds: 0,
    currentIndex: 0,
    setsByExercise: {},
    completedIndices: [],
    totalSetsDone: 0,
  };
  const [saved, setSaved] = useLocalStorage('fittrack-session-progress', freshSession);
  const session = saved?.routineKey === routineKey ? saved : freshSession;
  const { elapsedSeconds, currentIndex, setsByExercise, completedIndices, totalSetsDone } = session;

  const updateSession = (changes) =>
    setSaved((prev) => {
      const base = prev?.routineKey === routineKey ? prev : freshSession;
      return { ...base, ...(typeof changes === 'function' ? changes(base) : changes) };
    });

  const [isResting, setIsResting] = useState(false);
  const [showFinishModal, setShowFinishModal] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [summaryData, setSummaryData] = useState(null);

  useEffect(() => {
    if (summaryData) return;

    const id = setInterval(() => {
      updateSession((s) => ({ elapsedSeconds: s.elapsedSeconds + 1 }));
    }, 1000);

    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [summaryData, routineKey]);

  const currentExercise = exercises[currentIndex];
  const isCurrentExerciseDone = completedIndices.includes(currentIndex);
  const currentSet = setsByExercise[currentIndex] || 1;
  const targetSets = currentExercise.sets;
  const progressPercent = Math.round((completedIndices.length / exercises.length) * 100);

  const handleSelectExercise = (idx) => {
    updateSession({ currentIndex: idx });
    setIsResting(false);
  };

  const handleCompleteSet = () => {
    if (isCurrentExerciseDone) return;

    const changes = { totalSetsDone: totalSetsDone + 1 };

    if (currentSet < targetSets) {
      changes.setsByExercise = { ...setsByExercise, [currentIndex]: currentSet + 1 };
      setIsResting(true);
    } else {
      changes.completedIndices = [...completedIndices, currentIndex];
      setIsResting(false);
      if (currentIndex < exercises.length - 1) {
        changes.currentIndex = currentIndex + 1;
      }
    }
    updateSession(changes);
  };

  // Most common exercise type in the routine (used by the history filter).
  const getRoutineType = () => {
    const counts = {};
    exercises.forEach((ex) => {
      const type = library.find((item) => item.name === ex.name)?.type || 'strength';
      counts[type] = (counts[type] || 0) + 1;
    });
    return Object.keys(counts).sort((a, b) => counts[b] - counts[a])[0];
  };

  const handleConfirmFinish = async () => {
    const minutes = Math.max(1, Math.round(elapsedSeconds / 60));
    const calories = minutes * CALORIES_PER_MINUTE;

    const record = {
      id: Date.now(),
      name: routine.name,
      date: new Date().toISOString(),
      durationSeconds: elapsedSeconds,
      exercises: exercises.length,
      completedExercises: completedIndices.length,
      type: getRoutineType(),
    };

    try {
      await historyService.create(record);
    } catch (err) {
      setShowFinishModal(false);
      toast.error(`Could not save the workout: ${err.message}. Your progress is kept, please try again.`);
      return;
    }
    setSaved(null);
    toast.success('Workout saved to your history.');
    setShowFinishModal(false);
    setSummaryData({
      durationFormatted: formatTime(elapsedSeconds),
      setsCompleted: totalSetsDone,
      calories,
    });
  };

  const handleConfirmReset = () => {
    setSaved(freshSession);
    setIsResting(false);
    setShowResetModal(false);
  };

  if (summaryData) {
    return <FinishSummary routineName={routine.name} summary={summaryData} />;
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-700 bg-brandCard p-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <span className="text-xs font-medium uppercase tracking-wider text-brandAccent">
              Active Session
            </span>
            <h1 className="mt-1 text-2xl font-bold text-white">{routine.name}</h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="rounded-xl border border-slate-700 bg-brandBg px-4 py-2 text-center">
              <p className="text-xs text-brandMuted">Elapsed Time</p>
              <p className="font-mono text-xl font-bold text-brandAccent">
                {formatTime(elapsedSeconds)}
              </p>
            </div>
            <Button variant="danger" onClick={() => setShowResetModal(true)}>
              Reset Session
            </Button>
          </div>
        </div>

        <div className="mt-5">
          <div className="mb-1.5 flex justify-between text-xs text-brandMuted">
            <span>
              {completedIndices.length} of {exercises.length} exercises completed
            </span>
            <span>{progressPercent}%</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-brandBg">
            <div
              className="h-full rounded-full bg-brandAccent transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-4 rounded-2xl border border-slate-700 bg-brandCard p-6 lg:col-span-2">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-brandAccent/15 px-3 py-1 text-xs font-medium text-brandAccent">
              Exercise {currentIndex + 1} of {exercises.length}
            </span>
            <span className="text-sm font-medium text-brandMuted">
              Set <strong className="text-white">{currentSet}</strong>/{targetSets}
            </span>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white">{currentExercise.name}</h2>
            <div className="mt-3 flex flex-wrap gap-4 text-sm text-brandMuted">
              <span>
                Target Reps: <strong className="text-white">{currentExercise.reps}</strong>
              </span>
              <span>
                Rest: <strong className="text-white">{currentExercise.rest}s</strong>
              </span>
            </div>
          </div>

          {isResting && (
            <RestTimer
              initialSeconds={currentExercise.rest}
              onComplete={() => setIsResting(false)}
            />
          )}

          <div className="pt-2">
            <Button
              variant="primary"
              disabled={isCurrentExerciseDone || isResting}
              onClick={handleCompleteSet}
              className="w-full py-3 text-base"
            >
              {isCurrentExerciseDone
                ? 'Exercise Completed'
                : isResting
                  ? 'Resting...'
                  : currentSet < targetSets
                  ? 'Complete Set'
                  : 'Complete Exercise'}
            </Button>
          </div>

          <div className="flex items-center justify-between border-t border-slate-700 pt-4">
            <Button
              variant="secondary"
              disabled={currentIndex === 0}
              onClick={() => handleSelectExercise(currentIndex - 1)}
            >
              Previous Exercise
            </Button>
            <Button
              variant="secondary"
              disabled={currentIndex === exercises.length - 1}
              onClick={() => handleSelectExercise(currentIndex + 1)}
            >
              Next Exercise
            </Button>
          </div>
        </div>

        <div className="space-y-4">
          <ExerciseOrderList
            exercises={exercises}
            currentIndex={currentIndex}
            completedIndices={completedIndices}
            onSelect={handleSelectExercise}
          />

          <Button
            variant="primary"
            onClick={() => setShowFinishModal(true)}
            className="w-full py-3"
          >
            Finish Workout
          </Button>
        </div>
      </div>

      <Modal
        open={showFinishModal}
        title="Finish Workout"
        onClose={() => setShowFinishModal(false)}
        onConfirm={handleConfirmFinish}
        confirmLabel="Finish & Save"
        cancelLabel="Keep Training"
      >
        <p className="text-sm text-brandMuted">
          You completed <strong className="text-white">{completedIndices.length}</strong> of{' '}
          <strong className="text-white">{exercises.length}</strong> exercises in{' '}
          <strong className="text-white">{formatTime(elapsedSeconds)}</strong>. Save this workout to
          your history?
        </p>
      </Modal>

      <Modal
        open={showResetModal}
        title="Reset Session"
        danger
        onClose={() => setShowResetModal(false)}
        onConfirm={handleConfirmReset}
        confirmLabel="Reset"
        cancelLabel="Cancel"
      >
        <p className="text-sm text-brandMuted">
          Are you sure you want to reset your current timer and set progress?
        </p>
      </Modal>
    </div>
  );
}
