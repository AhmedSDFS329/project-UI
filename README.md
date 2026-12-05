# FitTrack — Fitness & Workout Planner (SW 302 – Fall 2026)

A responsive React Single Page Application (SPA) built with Vite, React Router, Recharts, and Tailwind CSS v4 that allows users to explore exercises, build workout routines, run live workout sessions, and track workout history.

## Team Members
- **Ahmed** — Dashboard, Analytics Charts, Exercise Details, Workout History
- **Noureldin Hisham** — Exercise Library, Custom Exercises CRUD, Active Workout Session, Documentation
- **Ziad** — Routine Builder, Authentication (Login & Register), Form Validation, Theme Toggle

## Features
- **Exercise Library (`/exercises`)**:
  - Debounced search across exercise name, target muscle, and equipment.
  - Multi-filter support (Muscle, Equipment, Difficulty, Type: Strength/Cardio/Flexibility) and sorting (A–Z, Z–A, Difficulty).
  - Pagination (8 exercises per page) and dedicated empty states (`Empty search` and `No filter matches`).
  - Full CRUD for custom exercises with form validation persisted in `localStorage`.
- **Exercise Details (`/exercises/:id`)**: Step-by-step instructions, target muscles, safety tips, and common mistakes.
- **Active Workout (`/workout`)**:
  - Live `mm:ss` session stopwatch with interval cleanup and progress bar.
  - Set-by-set tracking (`Current Set`, `Target Reps`, `Rest`), rest countdown timer (`Pause`/`Resume` & `Skip`), exercise order navigation (`Current` / `Upcoming` / `Done`), and session reset.
  - Logs completed sessions to workout history and displays a post-workout summary (`Duration`, `Completed Sets`, `Calories`).
- **Routines, Auth & Dashboard (`/`, `/login`, `/register`, `/dashboard`, `/routines`, `/history`)**: Interactive charts, custom routine builder, user authentication, and workout logs.

## Project Structure (`frontend/src/`)
```text
src/
├── components/
│   ├── exercises/
│   │   ├── ExerciseCard.jsx
│   │   ├── FilterBar.jsx
│   │   └── SearchBar.jsx
│   ├── layout/
│   │   ├── AppLayout.jsx
│   │   └── PublicLayout.jsx
│   ├── ui/
│   │   ├── Button.jsx
│   │   ├── EmptyState.jsx
│   │   ├── Input.jsx
│   │   └── Modal.jsx
│   └── workout/
│       ├── ExerciseOrderList.jsx
│       ├── FinishSummary.jsx
│       └── RestTimer.jsx
├── data/
│   └── exercises.json
├── hooks/
│   ├── useExercises.js
│   ├── useHistory.js
│   └── useLocalStorage.js
├── pages/
│   ├── ActiveWorkout.jsx
│   ├── ExerciseDetails.jsx
│   └── ExerciseLibrary.jsx
└── utils/
    └── stats.js
