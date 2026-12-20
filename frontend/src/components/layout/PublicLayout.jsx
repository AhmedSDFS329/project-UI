import { Outlet, Link, NavLink } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import ThemeToggle from '../ui/ThemeToggle'

export default function PublicLayout() {
  const { user } = useAuth()
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:rounded focus:bg-white focus:p-2 focus:text-black">
        Skip to content
      </a>
      <header className="border-b border-slate-800">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8" aria-label="Main navigation">
          <Link to="/" className="flex items-center gap-3 text-xl font-bold" aria-label="FitTrack home">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400 text-slate-950">F</span>
            FitTrack
          </Link>
          <div className="flex items-center gap-3">
            <NavLink to="/dashboard" className="hidden px-3 py-2 text-sm text-slate-300 hover:text-cyan-300 sm:block">Dashboard</NavLink>
            <ThemeToggle />
            {user ? (
              <Link to="/dashboard" className="rounded-xl bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-300">
                Open App
              </Link>
            ) : (
              <>
                <NavLink to="/login" className="px-3 py-2 text-sm font-semibold text-slate-200 hover:text-cyan-300">Log in</NavLink>
                <Link to="/register" className="rounded-xl bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-300">
                  Get Started
                </Link>
              </>
            )}
          </div>
        </nav>
      </header>
      <main id="main"><Outlet /></main>
      <footer className="border-t border-slate-800 py-6 text-center text-sm text-slate-500">
        © 2026 FitTrack · Fitness & Workout Planner
      </footer>
    </div>
  )
}