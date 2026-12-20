import { useCallback, useRef, useState } from 'react'

// Writes to localStorage immediately, so the value is saved even if the
// component unmounts right after (for example save-then-navigate).
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved !== null ? JSON.parse(saved) : initialValue
    } catch {
      return initialValue
    }
  })
  const latest = useRef(value)

  const update = useCallback(
    (next) => {
      const resolved = typeof next === 'function' ? next(latest.current) : next
      latest.current = resolved
      try {
        localStorage.setItem(key, JSON.stringify(resolved))
      } catch {
        // storage full or blocked
      }
      setValue(resolved)
    },
    [key]
  )

  return [value, update]
}
