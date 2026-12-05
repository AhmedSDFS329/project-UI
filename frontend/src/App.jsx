import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import ExerciseLibrary from './pages/ExerciseLibrary'
import ExerciseDetails from './pages/ExerciseDetails'
import RoutineBuilder from './pages/RoutineBuilder'
import ActiveWorkout from './pages/ActiveWorkout'
import WorkoutHistory from './pages/WorkoutHistory'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/exercises" element={<ExerciseLibrary />} />
        <Route path="/exercises/:id" element={<ExerciseDetails />} />
        <Route path="/routines/new" element={<RoutineBuilder />} />
        <Route path="/routines/:id/edit" element={<RoutineBuilder />} />
        <Route path="/workout" element={<ActiveWorkout />} />
        <Route path="/history" element={<WorkoutHistory />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}