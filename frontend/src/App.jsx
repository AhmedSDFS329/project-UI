import { lazy, Suspense } from 'react'
import { Routes, Route, useParams } from 'react-router-dom'
import PublicLayout from './components/layout/PublicLayout'
import AppLayout from './components/layout/AppLayout'
import ProtectedRoute from './components/layout/ProtectedRoute'
import { Spinner } from './components/ui/Feedback'

// Route-based code splitting: each page is downloaded only when it is opened.
const Landing = lazy(() => import('./pages/Landing'))
const Login = lazy(() => import('./pages/Login'))
const Register = lazy(() => import('./pages/Register'))
const Dashboard = lazy(() => import('./pages/Dashboard'))
const ExerciseLibrary = lazy(() => import('./pages/ExerciseLibrary'))
const ExerciseDetails = lazy(() => import('./pages/ExerciseDetails'))
const RoutineBuilder = lazy(() => import('./pages/RoutineBuilder'))
const MyRoutines = lazy(() => import('./pages/MyRoutines'))
const ActiveWorkout = lazy(() => import('./pages/ActiveWorkout'))
const WorkoutHistory = lazy(() => import('./pages/WorkoutHistory'))
const NotFound = lazy(() => import('./pages/NotFound'))

// Remount the builder when switching between "new" and "edit" so the form resets.
function RoutineBuilderRoute() {
  const { id } = useParams()
  return <RoutineBuilder key={id ?? 'new'} />
}

export default function App() {
  return (
    <Suspense fallback={<Spinner label="Loading page..." />}>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/exercises" element={<ExerciseLibrary />} />
            <Route path="/exercises/:id" element={<ExerciseDetails />} />
            <Route path="/routines" element={<MyRoutines />} />
            <Route path="/routines/new" element={<RoutineBuilderRoute />} />
            <Route path="/routines/:id/edit" element={<RoutineBuilderRoute />} />
            <Route path="/workout" element={<ActiveWorkout />} />
            <Route path="/history" element={<WorkoutHistory />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  )
}
