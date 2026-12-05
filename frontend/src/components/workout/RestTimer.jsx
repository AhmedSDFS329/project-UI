import { useEffect, useState } from 'react';
import Button from '../ui/Button';

export default function RestTimer({ initialSeconds = 60, onComplete }) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    setSecondsLeft(initialSeconds);
    setIsPaused(false);
  }, [initialSeconds]);

  useEffect(() => {
    if (isPaused) return;
    if (secondsLeft <= 0) {
      onComplete();
      return;
    }

    const id = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(id);
  }, [isPaused, secondsLeft, onComplete]);

  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-between gap-3 rounded-xl border border-brandAccent/40 bg-brandBg p-4 sm:flex-row"
    >
      <div>
        <p className="text-xs uppercase tracking-wider text-brandAccent">Rest Period</p>
        <p className="text-2xl font-bold text-white">{secondsLeft}s</p>
      </div>
      <div className="flex gap-2">
        <Button variant="secondary" onClick={() => setIsPaused((p) => !p)}>
          {isPaused ? 'Resume' : 'Pause'}
        </Button>
        <Button variant="primary" onClick={onComplete}>
          Skip
        </Button>
      </div>
    </div>
  );
}
