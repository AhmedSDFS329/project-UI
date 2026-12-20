import { useTheme } from '../../context/ThemeContext'

export default function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-pressed={!isDark}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-slate-600 px-3 text-sm hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-brandAccent ${className}`}
    >
      <span aria-hidden="true">{isDark ? '☀️' : '🌙'}</span>
      <span className="ml-2 hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
    </button>
  )
}
