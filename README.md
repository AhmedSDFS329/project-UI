# FitTrack — Fitness & Workout Planner (SW 302 – Fall 2026)

A responsive React Single Page Application (SPA) built with Vite, React Router, Recharts and Tailwind CSS v4 (installed locally, no CDN). Users can explore exercises, build workout routines, run live workout sessions and track their history.

**Live demo:** https://project-ui-dusky.vercel.app  
**Demo login:** `demo@fittrack.com` / `Demo1234`

## Bonus Features Implemented

| Track | Feature | Where it lives | How to test it (TAs) |
|-------|---------|----------------|----------------------|
| **1. Performance & code splitting** | `React.lazy` + `<Suspense>` on every route, `useMemo` / `useCallback` / `React.memo` on the library and dashboard | `frontend/src/App.jsx`, `pages/ExerciseLibrary.jsx`, `pages/Dashboard.jsx`, `components/exercises/ExerciseCard.jsx`, `components/dashboard/*` | Run `npm run build` and look at the many separate `dist/assets/*.js` files; open DevTools > Network and watch a page chunk load when you navigate. Evidence: `docs/bonus_performance.pdf` (bundle 785 kB → 298 kB; renders 48 → 8). Run `npm test` and read the `RENDER_COUNT` lines with `npx vitest run renderCount --reporter=verbose`. |
| **2. Custom hooks & URL state** | `useDebounce`, `useFetch` (abort + retry + optimistic `mutate`) and `useLocalStorage` hooks with JSDoc; `useSearchParams` on the Exercise Library | `frontend/src/hooks/*`, `pages/ExerciseLibrary.jsx`, `components/exercises/SearchBar.jsx` | Open `/exercises`, type in the search box, change a filter, sort or page: the address bar updates (`?q=...&muscle=...&page=2`). Copy the URL into a new tab or refresh: the same view appears. |
| **3. Rich interactive UX** | Drag-and-drop (mouse, touch **and keyboard**) ordering with `@dnd-kit`, optimistic CRUD with rollback + error toast, Light/Dark theme (Context + `localStorage`), keyboard shortcuts (`Ctrl/Cmd + K` quick search, `Esc` closes dialogs) | `components/routines/SortableExerciseList.jsx`, `pages/RoutineBuilder.jsx`, `hooks/useFetch.js`, `context/ThemeContext.jsx`, `components/ui/CommandPalette.jsx`, `components/ui/Modal.jsx` | (a) `/routines/new`: add 3 exercises, drag the ⠿ handle, or focus it and press Space, ↑/↓, Space. (b) Tick **Simulate network failure** in the sidebar, then delete a workout on `/history`: the row disappears, comes back, and an error toast appears. (c) Click the Light/Dark button, refresh: the theme stays. (d) Press `Ctrl+K`, type a name, press Enter. |
| **4. Automated tests & CI/CD** | 21 tests in 7 files (Vitest + React Testing Library), GitHub Actions workflow that runs build + tests | `tests/*.test.js(x)`, `frontend/vitest.config.js`, `.github/workflows/ci.yml`, `deployment/README.md` | `cd frontend && npm test`. Evidence: `docs/bonus_testing.pdf`. Live URL: see `deployment/README.md` (https://project-ui-dusky.vercel.app). |

## Team Members
- **Ahmed Osama** — Dashboard, Analytics Charts, Exercise Details, Workout History
- **Noureldin Hisham** — Exercise Library, Custom Exercises CRUD, Active Workout Session, Documentation
- **Ziad** — Routine Builder, Authentication (Login & Register), Form Validation

## Project Description
FitTrack is the *Fitness & Workout Planner* project idea: users browse an exercise library, build and reorder custom routines, log live workouts with a set tracker and rest timer, and analyse their activity on a dashboard with a bar chart and a doughnut chart. Everything is protected behind a login.

## Getting Started
```bash
cd frontend
npm install
npm run dev        # http://localhost:5173
```
Other commands: `npm run build` (production build), `npm test` (automated tests), `npm run lint`.

**Demo login:** `demo@fittrack.com` / `Demo1234` (or create a new account on `/register`).

### Mock API (backend)
The backend is a **mock REST API with simulated network latency** (allowed by the project description). There is no separate server to start: it runs with the frontend and stores data in `localStorage`. Details and the list of endpoints are in [`backend/README.md`](backend/README.md). To demo loading/error states, tick **Simulate network failure** in the sidebar.

## Features
- **Landing, Register, Login** – controlled forms with field-level validation, hashed demo passwords, simulated session persisted in `localStorage`, redirect back to the page you tried to open.
- **Protected routes** – every app page redirects to `/login` when you are logged out.
- **Dashboard (`/dashboard`)** – summary cards (workouts, minutes, calories, streak), weekly bar chart, workout-type doughnut chart, recent workouts. Charts update when the history changes.
- **Exercise Library (`/exercises`)** – debounced search, filters (muscle, equipment, difficulty, type), sorting, pagination, empty states, full CRUD for custom exercises (confirmation modal for delete) with optimistic updates.
- **Exercise Details (`/exercises/:id`)** – steps, target muscles, safety tips, common mistakes, embedded video (YouTube embed link) or media preview, and an "Add to Routine" form with sets/reps/rest.
- **Routine Builder / My Routines (`/routines/new`, `/routines/:id/edit`, `/routines`)** – create, edit, reorder (drag and drop) and delete routines, start a workout from a routine.
- **Active Workout (`/workout`)** – stopwatch, set-by-set tracking, rest timer, progress saved if you leave the page, finish summary that is saved to the history.
- **Workout History (`/history`)** – stats, chart, type filter, export to **CSV or JSON**, delete with confirmation.
- **Loading, error and empty states, toast notifications, 404 page, light/dark theme, mobile menu.**
- **Accessibility** – semantic HTML, linked labels, `aria-live` toasts, `aria-label` on icon buttons, focus handling in dialogs, keyboard-operable drag and drop, skip link, reduced-motion support.

## Global State
| Context | File | Holds |
|---------|------|-------|
| `AuthContext` | `frontend/src/context/AuthContext.jsx` | `user`, `login`, `register`, `logout` (session persisted in `localStorage`) |
| `ToastContext` | `frontend/src/context/ToastContext.jsx` | `toast.success / error / info` notifications |
| `ThemeContext` | `frontend/src/context/ThemeContext.jsx` | `theme`, `toggleTheme` (persisted) |

Server-like data (exercises, routines, history) is read and written through `frontend/src/services/*` and loaded in pages with the `useFetch` hook.

## Project Structure
```text
/docs         report, testing checklist, bonus evidence PDFs, screenshots
/frontend     React + Tailwind source (src/components, pages, context, hooks, services, utils)
/backend      mock API documentation and seed data
/tests        automated tests (Vitest + React Testing Library)
/deployment   deployment instructions
/.github      CI workflow (build + test on every push / pull request)
```
```text
frontend/src/
  App.jsx
  index.css
  main.jsx
  components/
    auth/
      AuthShell.jsx
    dashboard/
      StatCard.jsx
      TypeDonut.jsx
      WeeklyBarChart.jsx
    exercises/
      AddToRoutineForm.jsx
      ExerciseCard.jsx
      ExerciseMedia.jsx
      FilterBar.jsx
      SearchBar.jsx
    layout/
      AppLayout.jsx
      ProtectedRoute.jsx
      PublicLayout.jsx
      Sidebar.jsx
      TopBar.jsx
    routines/
      SortableExerciseList.jsx
    ui/
      Button.jsx
      CommandPalette.jsx
      EmptyState.jsx
      Feedback.jsx
      Input.jsx
      Modal.jsx
      ThemeToggle.jsx
    workout/
      ExerciseOrderList.jsx
      FinishSummary.jsx
      RestTimer.jsx
  context/
    .gitkeep
    AuthContext.jsx
    ThemeContext.jsx
    ToastContext.jsx
  data/
    exercises.json
    workouts.json
  hooks/
    useDebounce.js
    useFetch.js
    useLocalStorage.js
  pages/
    ActiveWorkout.jsx
    Dashboard.jsx
    ExerciseDetails.jsx
    ExerciseLibrary.jsx
    Landing.jsx
    Login.jsx
    MyRoutines.jsx
    NotFound.jsx
    Register.jsx
    RoutineBuilder.jsx
    WorkoutHistory.jsx
  services/
    .gitkeep
    authService.js
    exerciseService.js
    historyService.js
    http.js
    routineService.js
    storage.js
  utils/
    exportData.js
    stats.js
    storageKeys.js
    validators.js
```

## Documents
- [`docs/project-report.pdf`](docs/project-report.pdf) – project report (source: `docs/project-report.md`)
- [`docs/phase2-report.md`](docs/phase2-report.md) – Phase 2 design report
- [`docs/testing-checklist.md`](docs/testing-checklist.md) – responsive / accessibility checklist and test results
- [`docs/bonus_performance.pdf`](docs/bonus_performance.pdf), [`docs/bonus_testing.pdf`](docs/bonus_testing.pdf) – bonus evidence
- [`backend/README.md`](backend/README.md), [`deployment/README.md`](deployment/README.md)

> Authentication is simulated in the browser and is **not secure**; it exists for this course prototype only.
