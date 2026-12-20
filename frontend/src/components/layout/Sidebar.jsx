import { useState } from 'react'
import { NavLink, Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import ThemeToggle from '../ui/ThemeToggle'
import { FAILURE_KEY } from '../../services/http'

const links = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/exercises', label: 'Exercise Library' },
  { to: '/routines/new', label: 'Routine Builder' },
  { to: '/routines', label: 'My Routines', end: true },
  { to: '/workout', label: 'Active Workout' },
  { to: '/history', label: 'Workout History & Progress' },
]

const linkClass = ({ isActive }) =>
  `block rounded-lg px-3 py-3 text-sm ${
    isActive
      ? 'bg-brandAccent/15 font-semibold text-brandAccent'
      : 'text-brandMuted hover:bg-brandCard hover:text-brandText'
  }`

export default function Sidebar() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const [failing, setFailing] = useState(() => localStorage.getItem(FAILURE_KEY) === '1')

  const toggleFailure = (e) => {
    setFailing(e.target.checked)
    if (e.target.checked) localStorage.setItem(FAILURE_KEY, '1')
    else localStorage.removeItem(FAILURE_KEY)
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <aside className="w-full border-b border-slate-700 bg-brandBg p-4 lg:fixed lg:inset-y-0 lg:left-0 lg:flex lg:w-60 lg:flex-col lg:border-b-0 lg:border-r lg:p-5">
      <div className="flex items-center justify-between lg:mb-5">
        <Link to="/" className="flex items-center gap-3 text-xl font-bold" aria-label="FitTrack home">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brandAccent text-brandBg">F</span>
          FitTrack
        </Link>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="app-menu"
          className="min-h-11 rounded-lg border border-slate-700 px-4 text-sm lg:hidden"
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      <div id="app-menu" className={`${open ? 'block' : 'hidden'} mt-4 lg:mt-0 lg:flex lg:flex-1 lg:flex-col`}>

      <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-brandMuted">Workspace</p>

      <nav aria-label="Main navigation" className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:flex lg:flex-col">
        {links.map((l) => (
          <NavLink key={l.to} to={l.to} end={l.end ?? l.to === '/dashboard'} className={linkClass} onClick={() => setOpen(false)}>
            {l.label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-6 border-t border-slate-700 pt-5 lg:mt-auto">
        <div className="mb-4 flex items-center gap-2">
          <ThemeToggle />
          <p className="text-xs text-brandMuted">
            <kbd className="rounded border border-slate-600 px-1">Ctrl</kbd> + <kbd className="rounded border border-slate-600 px-1">K</kbd> quick search
          </p>
        </div>
        <label className="mb-4 flex items-center gap-2 text-xs text-brandMuted">
          <input type="checkbox" checked={failing} onChange={toggleFailure} className="h-4 w-4 accent-cyan-400" />
          Simulate network failure (demo)
        </label>
        <p className="font-semibold">{user?.name ?? 'Guest'}</p>
        <p className="mt-1 break-all text-sm text-brandMuted">{user?.email ?? 'Not logged in'}</p>
        <div className="mt-3 flex flex-wrap gap-4 text-sm text-brandAccent">
          <Link to="/" className="hover:underline">Back to Home</Link>
          {user ? (
            <button type="button" onClick={handleLogout} className="hover:underline">Log out</button>
          ) : (
            <Link to="/login" className="hover:underline">Log in</Link>
          )}
        </div>
      </div>
      </div>
    </aside>
  )
}