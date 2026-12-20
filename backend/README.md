# Backend (mock REST API)

FitTrack uses a **mock REST backend** (allowed by the project description: "an asynchronous
service layer with simulated network latency"). There is no server to start: the API runs in the
browser and stores its data in `localStorage`.

## Where the code is

| Part | Location |
|------|----------|
| Simulated network (random latency 250-650 ms, errors, request abort) | `frontend/src/services/http.js` |
| Exercises API (GET list, GET by id, POST, PUT, DELETE) | `frontend/src/services/exerciseService.js` |
| Routines API (full CRUD + add exercise) | `frontend/src/services/routineService.js` |
| Workout history API (GET, POST, DELETE) | `frontend/src/services/historyService.js` |
| Auth API (register, login, logout, session) | `frontend/src/services/authService.js` |
| Seed data | `exercises.json` and `workouts.json` in this folder (copies of `frontend/src/data/`) |

The service functions return Promises, validate their input (HTTP-style status codes such as 404, 409, 422)
and are consumed with `async/await` and `try/catch` in the pages through the `useFetch` hook.

## Running it

Nothing extra is needed:

```bash
cd frontend
npm install
npm run dev
```

## Demo login

`demo@fittrack.com` / `Demo1234`

## Testing error states

Tick **"Simulate network failure (demo)"** in the sidebar (or run
`localStorage.setItem('fittrack-simulate-failure', '1')` in the browser console). Every API
call then fails with a 503 error so the error alerts, retry buttons and optimistic-update
rollback can be demonstrated. Untick it to go back to normal.

## Note

The seed JSON files in this folder are reference copies. The application reads the ones in
`frontend/src/data/`, so edit those if you change the demo data.
