import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useDebounce from '../../hooks/useDebounce'
import { exerciseService } from '../../services/exerciseService'

const PAGES = [
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Exercise Library', to: '/exercises' },
  { label: 'Routine Builder', to: '/routines/new' },
  { label: 'My Routines', to: '/routines' },
  { label: 'Active Workout', to: '/workout' },
  { label: 'Workout History', to: '/history' },
]

/** Ctrl/Cmd + K quick search: jump to any page or exercise. Esc closes it. */
export default function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [exercises, setExercises] = useState([])
  const [active, setActive] = useState(0)
  const inputRef = useRef(null)
  const navigate = useNavigate()
  const debounced = useDebounce(query, 150)

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((o) => !o)
      } else if (e.key === 'Escape') {
        setOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    if (!open) return
    inputRef.current?.focus()
    exerciseService.list().then(setExercises).catch(() => setExercises([]))
  }, [open])

  const results = useMemo(() => {
    const q = debounced.trim().toLowerCase()
    const pages = PAGES.filter((p) => !q || p.label.toLowerCase().includes(q)).map((p) => ({ ...p, kind: 'Page' }))
    const found = q
      ? exercises
          .filter((e) => e.name.toLowerCase().includes(q))
          .slice(0, 6)
          .map((e) => ({ label: e.name, to: `/exercises/${e.id}`, kind: 'Exercise' }))
      : []
    return [...pages, ...found]
  }, [debounced, exercises])

  const close = () => {
    setOpen(false)
    setQuery('')
    setActive(0)
  }
  const go = (item) => {
    if (!item) return
    navigate(item.to)
    close()
  }

  const onInputKey = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((i) => Math.min(i + 1, results.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((i) => Math.max(i - 1, 0))
    } else if (e.key === 'Enter') {
      go(results[active])
    }
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 p-4 pt-24" onClick={close}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Quick search"
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-700 bg-brandCard"
        onClick={(e) => e.stopPropagation()}
      >
        <label htmlFor="palette-input" className="sr-only">
          Search pages and exercises
        </label>
        <input
          id="palette-input"
          ref={inputRef}
          role="combobox"
          aria-expanded="true"
          aria-controls="palette-list"
          aria-activedescendant={results[active] ? `palette-${active}` : undefined}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setActive(0)
          }}
          onKeyDown={onInputKey}
          placeholder="Search pages or exercises..."
          className="w-full border-b border-slate-700 bg-transparent px-4 py-4 text-brandText placeholder:text-brandMuted focus:outline-none"
        />
        <ul id="palette-list" role="listbox" className="max-h-72 overflow-y-auto p-2">
          {results.length === 0 && <li className="px-3 py-6 text-center text-sm text-brandMuted">No results.</li>}
          {results.map((item, i) => (
            <li
              key={item.kind + item.to}
              id={`palette-${i}`}
              role="option"
              aria-selected={i === active}
              onMouseEnter={() => setActive(i)}
              onClick={() => go(item)}
              className={`flex cursor-pointer items-center justify-between rounded-lg px-3 py-3 text-sm ${
                i === active ? 'bg-brandAccent/15 text-brandAccent' : 'text-brandText'
              }`}
            >
              <span>{item.label}</span>
              <span className="text-xs text-brandMuted">{item.kind}</span>
            </li>
          ))}
        </ul>
        <p className="border-t border-slate-700 px-4 py-2 text-xs text-brandMuted">↑ ↓ to move · Enter to open · Esc to close</p>
      </div>
    </div>
  )
}
