import { NavLink, Link } from 'react-router-dom'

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
  return (
    <aside className="w-full border-b border-slate-700 bg-brandBg p-4 lg:fixed lg:inset-y-0 lg:left-0 lg:flex lg:w-60 lg:flex-col lg:border-b-0 lg:border-r lg:p-5">
      <Link to="/" className="mb-5 flex items-center gap-3 text-xl font-bold" aria-label="FitTrack home">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brandAccent text-brandBg">F</span>
        FitTrack
      </Link>

      <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-brandMuted">Workspace</p>

      <nav aria-label="Main navigation" className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:flex lg:flex-col">
        {links.map((l) => (
          <NavLink key={l.to} to={l.to} end={l.end ?? l.to === '/dashboard'} className={linkClass}>
            {l.label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-6 border-t border-slate-700 pt-5 lg:mt-auto">
        <p className="font-semibold">Alex Morgan</p>
        <p className="mt-1 text-sm text-brandMuted">Profile & Settings</p>
        <Link to="/" className="mt-3 inline-block text-sm text-brandAccent hover:underline">
          Back to Home
        </Link>
      </div>
    </aside>
  )
}