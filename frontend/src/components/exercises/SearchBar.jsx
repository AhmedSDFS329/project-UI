import { useEffect, useState } from 'react';
import useDebounce from '../../hooks/useDebounce';

/** Search box that reports the text 300 ms after the user stops typing. */
export default function SearchBar({ value, onChange }) {
  const [text, setText] = useState(value);
  const [seen, setSeen] = useState(value);
  const debounced = useDebounce(text, 300);

  // Keep the box in sync when the value changes from outside (URL, "clear filters").
  if (value !== seen) {
    setSeen(value);
    setText(value);
  }

  useEffect(() => {
    if (debounced !== value) onChange(debounced);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounced]);

  return (
    <div className="w-full">
      <label htmlFor="exercise-search" className="sr-only">
        Search exercises
      </label>
      <div className="relative">
        <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-brandMuted" aria-hidden="true">
          🔍
        </span>
        <input
          id="exercise-search"
          type="search"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Search by name, muscle, or equipment..."
          className="w-full rounded-xl border border-slate-700 bg-brandCard py-2.5 pl-10 pr-10 text-sm text-white placeholder-brandMuted focus:border-brandAccent focus:outline-none"
        />
        {text && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              setText('');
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
