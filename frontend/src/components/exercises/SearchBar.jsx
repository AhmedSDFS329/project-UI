import { useEffect, useState } from 'react';

export default function SearchBar({ value, onChange }) {
  const [localQuery, setLocalQuery] = useState(value);

  useEffect(() => {
    setLocalQuery(value);
  }, [value]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (localQuery !== value) {
        onChange(localQuery);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [localQuery, value, onChange]);

  return (
    <div className="w-full">
      <label htmlFor="exercise-search" className="sr-only">
        Search exercises
      </label>
      <div className="relative">
        <span
          className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-brandMuted"
          aria-hidden="true"
        >
          🔍
        </span>
        <input
          id="exercise-search"
          type="text"
          value={localQuery}
          onChange={(e) => setLocalQuery(e.target.value)}
          placeholder="Search by name, muscle, or equipment..."
          className="w-full rounded-xl border border-slate-700 bg-brandCard py-2.5 pl-10 pr-10 text-sm text-white placeholder-brandMuted focus:border-brandAccent focus:outline-none"
        />
        {localQuery && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              setLocalQuery('');
              onChange('');
            }}
            className="absolute inset-y-0 right-3 flex items-center text-brandMuted hover:text-white"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
}
