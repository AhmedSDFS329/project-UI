import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import TopBar from './TopBar'
import CommandPalette from '../ui/CommandPalette'

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-brandBg text-brandText lg:flex">
      <CommandPalette />
      <Sidebar />
      <main id="main" className="min-w-0 flex-1 p-4 sm:p-6 lg:ml-60 lg:p-8">
        <TopBar />
        <Outlet />
        <footer className="mt-10 border-t border-slate-700 pt-5 text-center text-xs text-brandMuted">
          FitTrack · Fitness & Workout Planner
        </footer>
      </main>
    </div>
  )
}