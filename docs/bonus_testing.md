 ✓ tests/Login.test.jsx > Login page (form validation + user interaction) > shows field-level errors when the form is submitted empty
 ✓ tests/Login.test.jsx > Login page (form validation + user interaction) > shows an error for wrong credentials and stays on the page
 ✓ tests/Login.test.jsx > Login page (form validation + user interaction) > logs in with the demo account and redirects to the dashboard
 ✓ tests/useFetch.test.jsx > useFetch hook > goes from loading to data
 ✓ tests/useFetch.test.jsx > useFetch hook > exposes the error and can refetch successfully
 ✓ tests/useFetch.test.jsx > useFetch hook > retries failed requests when retries is set
 ✓ tests/useFetch.test.jsx > useFetch hook > mutate updates optimistically and rolls back when the request fails
RENDER_COUNT without React.memo: 48
RENDER_COUNT with React.memo: 8
 ✓ tests/renderCount.test.jsx > render counts: 8 cards, 5 unrelated parent updates > without memo every card re-renders on every parent update
 ✓ tests/renderCount.test.jsx > render counts: 8 cards, 5 unrelated parent updates > with React.memo the cards render only once
 ✓ tests/ExerciseLibrary.test.jsx > ExerciseLibrary (mocked API states) > shows a loading placeholder, then the exercise cards
 ✓ tests/ExerciseLibrary.test.jsx > ExerciseLibrary (mocked API states) > shows an error with a retry button when the API fails, then recovers
 ✓ tests/ExerciseLibrary.test.jsx > ExerciseLibrary (mocked API states) > shows the empty state when the search matches nothing
 ✓ tests/ExerciseLibrary.test.jsx > ExerciseLibrary (mocked API states) > filters the list from the URL parameters (bookmarkable filters)
 ✓ tests/ProtectedRoute.test.jsx > ProtectedRoute (conditional rendering) > redirects visitors who are not logged in to /login
 ✓ tests/ProtectedRoute.test.jsx > ProtectedRoute (conditional rendering) > renders the private page when a session exists
 ✓ tests/useDebounce.test.jsx > useDebounce hook > only updates after the delay has passed without changes
 ✓ tests/validators.test.js > form validators > required rejects empty and whitespace-only values
 ✓ tests/validators.test.js > form validators > isEmail accepts valid addresses and rejects invalid ones
 ✓ tests/validators.test.js > form validators > minLength enforces the minimum length
 ✓ tests/validators.test.js > form validators > passwordsMatch compares both passwords
 ✓ tests/validators.test.js > form validators > firstError returns the first message only
 Test Files  7 passed (7)
      Tests  21 passed (21)
```

## End-to-end check in a real browser

A Playwright script drove the running application in Chromium (17 scenarios) and reported **17 passed, 0 failed, no console errors**: protected-route redirect, login validation and wrong password, login returning to the requested page, theme toggle persisting after a refresh, library search/filter/sort/pagination with URL parameters, empty state, custom exercise create/edit/delete, exercise details and 404, routine creation with keyboard reordering and editing, workout to history, CSV export and delete, forced API failure with retry and rollback, `Ctrl+K` quick search, logout, registration with a duplicate email, 404 page, and no horizontal scrolling at 375 px on 10 pages.
