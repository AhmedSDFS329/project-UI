import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'

const links = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/exercises', label: 'Exercises' },
  { to: '/routines/new', label: 'Routines' },
  { to: '/workout', label: 'Workout' },
  { to: '/history', label: 'History' },
]

const linkClass = ({ isActive }) =>
  `block rounded px-3 py-2 text-sm font-medium ${
    isActive ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-200'
  }`

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="border-b bg-white">
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3"
        aria-label="Main navigation"
      >
        <Link to="/" className="text-lg font-bold text-blue-700">
          FitPlanner
        </Link>

        <button
          type="button"
          className="rounded p-2 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} className={linkClass}>{l.label}</NavLink>
            </li>
          ))}
          <li>
            <NavLink to="/login" className={linkClass}>Login</NavLink>
          </li>
        </ul>
      </nav>

      {open && (
        <ul className="space-y-1 border-t px-4 py-2 md:hidden">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} className={linkClass} onClick={() => setOpen(false)}>
                {l.label}
              </NavLink>
            </li>
          ))}
          <li>
            <NavLink to="/login" className={linkClass} onClick={() => setOpen(false)}>
              Login
            </NavLink>
          </li>
        </ul>
      )}
    </header>
  )
}