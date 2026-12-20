import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { KEYS } from '../utils/storageKeys'

const ThemeContext = createContext(null)

const initialTheme = () => {
  try {
    const saved = localStorage.getItem(KEYS.theme)
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // storage blocked: fall back to dark
  }
  return 'dark'
}

/** Light / dark theme, persisted in localStorage and applied as data-theme on <html>. */
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(initialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem(KEYS.theme, theme)
    } catch {
      // ignore
    }
  }, [theme])

  const toggleTheme = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), [])
  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme])
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used inside <ThemeProvider>')
  return ctx
}
