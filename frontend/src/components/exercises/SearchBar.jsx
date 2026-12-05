import { useEffect, useState } from 'react';

export default function SearchBar({ value, onChange }) {
  const [text, setText] = useState(value);

  useEffect(() => {
    setText(value);
  }, [value]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (text !== value) {
        onChange(text);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [text, value, onChange]);

  return (
    <div className="relative w-full">
      <label htmlFor="exercise-search-input" className="sr-only">
        Search exercises
      </label>
      <input
        id="exercise-search-input"
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Search by exercise name, muscle, or equipment..."
        className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 pr-10 text-sm text-white placeholder-slate-400 focus:border-cyan-400 focus:outline-none"
      />
      {text && (
        <button
          type="button"
          aria-label="Clear search query"
          onClick={() => {
            setText('');
            onChange('');
          }}
          className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-white"
        >
          ✕
        </button>
      )}
    </div>
  );
}
