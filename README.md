# FitTrack — Fitness & Workout Planner (SW 302 – Fall 2026)

A React Single Page Application (SPA) built with Vite, React Router, Recharts, and Tailwind CSS for browsing exercises, building custom workout routines, tracking live workout sessions, and analyzing workout history.

## Team Members
- **Ahmed** (`feature/ahmed-dashboard`) — Dashboard, Recharts Analytics, Exercise Details, Workout History
- **Nour** (`feature/noor-library`) — Exercise Library (Search, Filter, Sort, Pagination, CRUD), Active Workout Session, Exercise Dataset, Documentation
- **Ziad** (`feature/ziad-routines-auth`) — Routine Builder, Authentication (Login/Register), Validation, Dark/Light Theme

## Key Features
- **Authentication & Routing**: Multi-page SPA navigation using `react-router-dom` with dynamic routes (`/exercises/:id`, `/routines/:id/edit`) and a custom 404 page.
- **Exercise Library (`/exercises`)**:
  - Real-time debounced search across exercise name, target muscle, and equipment.
  - Multi-filter support (Muscle, Equipment, Difficulty) and sorting (A–Z, Z–A, Difficulty).
  - Pagination (8 exercises per page) and full CRUD operations persisted in `localStorage`.
- **Workout Routines (`/routines/new`, `/routines/:id/edit`)**: Controlled forms with validation to create, edit, and manage custom workout plans.
- **Active Workout (`/workout`)**: Interactive set checkboxes, progress tracking, built-in rest countdown timer, live session stopwatch, and automatic logging to workout history.
- **Dashboard & History (`/dashboard`, `/history`)**: Interactive Recharts visualizations and workout history management with JSON/CSV export.

## Project Structure (`frontend/src/`)
```text
src/
├── components/
│   ├── dashboard/       # StatCard, WeeklyBarChart, MuscleDonut
│   ├── exercises/       # ExerciseCard, FilterBar, SearchBar
│   ├── layout/          # Layout, Navbar, Footer
│   └── ui/              # Reusable Button, Input, Modal
├── data/
│   ├── exercises.json   # 24 categorized exercises
│   └── workouts.json    # Sample workout history data
├── hooks/
│   └── useLocalStorage.js
├── pages/
│   ├── Landing.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Dashboard.jsx
│   ├── ExerciseLibrary.jsx
│   ├── ExerciseDetails.jsx
│   ├── RoutineBuilder.jsx
│   ├── ActiveWorkout.jsx
│   ├── WorkoutHistory.jsx
│   └── NotFound.jsx
├── utils/
│   └── validators.js
├── App.jsx
└── main.jsx
