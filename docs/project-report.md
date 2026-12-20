# FitTrack: Fitness & Workout Planner

**SW 302 – User Interface Development, Fall 2026 · Project Report**
Team: Ahmed Osama, Noureldin Hisham, Ziad · Repository: `AhmedSDFS329/project-UI`

## 1. Project overview

FitTrack is a single-page web application for the *Fitness & Workout Planner* project idea. A user creates an account, browses an exercise library, builds and reorders custom workout routines, runs a live workout with a set tracker and rest timer, and studies their progress on a dashboard with charts. The goal of the project was to practise modern UI development: a design built with HTML5 and Tailwind CSS, a component-based React application, client-side routing, state management, asynchronous data handling, and accessibility.

The application has eight main screens: Landing, Register, Login, Dashboard, Exercise Library, Exercise Details, Routine Builder / My Routines, Active Workout and Workout History, plus a 404 page. All screens work on desktop and mobile, in a dark theme and a light theme.

**Live demo:** https://project-ui-dusky.vercel.app (demo login `demo@fittrack.com` / `Demo1234`) · **Repository:** https://github.com/AhmedSDFS329/project-UI

![Dashboard (desktop, dark theme)](screenshots/03-dashboard.png)

## 2. Implemented features

| Area | What the user can do |
|------|----------------------|
| Authentication | Register and log in with validated forms, stay logged in after a refresh, log out. Private pages redirect to `/login` and return the user to the page they wanted. A demo account is provided. |
| Dashboard | Summary cards (total workouts, active minutes, calories, streak), a weekly bar chart and a workout-type doughnut chart, and the latest workouts. The numbers and charts are computed from the history, so they change when a workout is added or deleted. |
| Exercise Library | Debounced search, filters (muscle, equipment, difficulty, type), sorting, pagination, empty states and full CRUD for custom exercises. Search, filters, sort and page are stored in the URL. |
| Exercise Details | Instruction steps, target muscles, safety tips, common mistakes, a video embed or media preview and an *Add to Routine* form (sets, reps, rest). |
| Routines | Create, edit and delete routines; reorder the exercises with drag and drop (mouse, touch or keyboard); start a workout from a routine. |
| Active Workout | Stopwatch, set-by-set tracking, rest timer, progress kept when leaving the page, summary saved to the history. |
| History | Statistics, chart, type filter, export to CSV or JSON, delete with confirmation. |
| Quality of life | Loading skeletons, error messages with a retry button, toast notifications, light/dark theme, `Ctrl+K` quick search, mobile menu. |

![Exercise Library with URL-synchronised filters](screenshots/04-library.png)

## 3. Technologies used

React 19 with Vite, React Router 7, Tailwind CSS 4 (installed locally through the Vite plugin, no CDN), Recharts for the charts, `@dnd-kit` for accessible drag and drop, Vitest with React Testing Library for automated tests, GitHub Actions for continuous integration, and `localStorage` as the persistence layer behind a mock REST service layer.

## 4. Architecture

### 4.1 Component structure

Pages live in `src/pages` and are loaded lazily by route. Reusable pieces are in `src/components`, grouped by feature: `layout` (public and application layouts, sidebar, top bar, protected route), `ui` (button, input, modal, empty state, feedback components, theme toggle, command palette), `exercises`, `routines`, `workout` and `dashboard`. Collections are rendered with `.map()` using stable keys, and data is passed down through props.

### 4.2 Data layer

Phase 4 asks for a REST backend or a mock one. We built a **mock REST service layer** in `src/services`. Each call returns a Promise after a random delay of 250–650 ms and can fail on purpose:

* `http.js` simulates the network (latency, 503 errors, request abort) and defines `ApiError` with HTTP-style status codes.
* `exerciseService`, `routineService`, `historyService` and `authService` expose list / get / create / update / remove style calls, validate their input (404, 409, 422) and store data in `localStorage`.

Pages never touch `localStorage` for server-like data; they call a service through the `useFetch` hook with `async/await` and `try/catch`.

### 4.3 State management

* **Global state with the React Context API**: `AuthContext` (user session, login, register, logout), `ToastContext` (notifications) and `ThemeContext` (light/dark, persisted).
* **Local state** with `useState` and `useEffect` for forms and UI. Forms are controlled inputs with field-level validation (`utils/validators.js`).
* **Custom hooks**: `useFetch` (loading, error, refetch, request abort, retry and an optimistic `mutate` that rolls back on failure), `useDebounce` and `useLocalStorage`.
* **URL state**: the Exercise Library reads and writes `useSearchParams`, so a filtered view can be bookmarked or shared.

### 4.4 Routing and protection

`react-router-dom` provides the routes, a dynamic parameter route for details (`/exercises/:id`), edit routes (`/routines/:id/edit`), `NavLink` highlighting and a fallback 404 route. A `ProtectedRoute` wraps all application pages and sends logged-out visitors to `/login`.

![Routine Builder with drag-and-drop ordering](screenshots/06-builder.png)

## 5. Responsive design and accessibility

The layout is mobile first: on small screens the sidebar becomes a top bar with a Menu button, grids collapse into a single column, tables scroll inside their own container and controls are at least 44 px high. We checked all ten pages at 375 px width and found no horizontal scrolling.

Accessibility measures: semantic landmarks and headings, every input has a linked `<label>`, error messages use `role="alert"` and `aria-describedby`, toasts are announced through live regions, icon buttons have `aria-label`, dialogs move focus in and out and close with `Esc`, drag and drop can be operated with the keyboard, a skip link is provided and animations respect `prefers-reduced-motion`. The light theme is built by re-mapping the colour tokens so that text keeps a strong contrast on both themes.

![Mobile dashboard and navigation menu](screenshots/13-mobile-dashboard.png)

## 6. Key technical challenges and solutions

| Challenge | Solution |
|-----------|----------|
| A routine saved just before navigating away could be lost, because `useLocalStorage` wrote to storage inside an effect that no longer ran after the page changed. | The hook now writes to `localStorage` immediately inside the setter, and the data is also reached through the service layer. |
| Leaving the Active Workout page reset the timer and completed sets. | The session is saved in `localStorage` and tied to the routine it belongs to; finishing or resetting clears it. |
| Making the UI feel instant without losing correctness. | Create, update and delete use optimistic updates: the list changes immediately and is restored with an error toast if the request fails (`useFetch.mutate`). |
| Adding a light theme to components that use many fixed palette colours. | Instead of editing every class, the theme overrides the CSS variables of the Tailwind palette under `html[data-theme='light']`. |
| Drag and drop must work for keyboard and touch users. | `@dnd-kit` with pointer and keyboard sensors, a labelled drag handle and a minimum target size of 44 px. |
| Tests required by the project live in `/tests`, outside `frontend`, so their imports could not find `node_modules`. | `vitest.config.js` aliases the shared packages to `frontend/node_modules`. |
| Demo workouts had fixed dates, so the "last 7 days" chart looked empty later. | The seed data is shifted so its newest workout is yesterday. |

![Error state with retry button](screenshots/11-error.png)

## 7. Testing

* **Automated tests** (`npm test`): 21 tests in 7 files cover validators, the Login form (validation, wrong password, success), the protected route (conditional rendering), the `useFetch` and `useDebounce` hooks (loading, error, retry, optimistic rollback, timing), the Exercise Library with mocked API states (loading, error and recovery, empty state, URL filters) and a render-count test that proves `React.memo` works.
* **End-to-end check in a real browser** (Chromium, 17 scenarios): login redirect, library search/filter/pagination, custom exercise CRUD, routine creation with keyboard reordering, workout to history, CSV export, forced API failure with retry and rollback, quick search, logout, registration and the mobile overflow check. All passed with no console errors.
* **Continuous integration**: `.github/workflows/ci.yml` runs `npm ci`, `npm run build` and `npm test` on every push and pull request.

## 8. Team contributions

| Member | Responsibility |
|--------|----------------|
| Ahmed Osama | Service layer, global state (Auth, Toast, Theme contexts), protected routes, Login and Register, CI workflow and deployment |
| Noureldin Hisham | Exercise Library, Exercise Details, Dashboard and charts, Workout History, performance work (memoisation, render-count test) |
| Ziad | Routine Builder and My Routines, Active Workout, layout and navigation components, validators tests and testing documentation |
| All members | Integration, bonus tracks, report and demo preparation |

## 9. Conclusion

FitTrack covers all requested screens and flows: a responsive, accessible React application with routing, global state, validated forms, charts, a mock REST layer with loading and error handling, and end-to-end CRUD. Future work could replace the mock service with a real REST API and add a real authentication server.
