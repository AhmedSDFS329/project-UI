# Bonus Track 1: Performance and Code Splitting

**FitTrack · SW 302 · measured on 19–20 Dec 2026 with `npm run build`, Vitest and Lighthouse**

This report compares the application before and after the optimisation. The numbers come from the real build output and from an automated render-count test (`tests/renderCount.test.jsx`). The evidence is the build report, the render-count test and two Lighthouse runs on the deployed site. A React DevTools Profiler screenshot was **not** produced.

## 1. Route-based code splitting (`React.lazy` + `<Suspense>`)

Every page is imported with `React.lazy` in `frontend/src/App.jsx` and wrapped in a `<Suspense>` with a spinner fallback, so a page is downloaded only when the user opens it.

| | Before (single bundle) | After (code splitting) |
|---|---|---|
| JavaScript needed on first load | **785.00 kB** (226.29 kB gzip) | **297.92 kB** (94.36 kB gzip) |
| Number of JavaScript files | 1 | 22 (one per page plus shared code) |
| Charts library (Recharts) | inside the main bundle | separate 409.24 kB chunk, downloaded only for Dashboard and History |
| Public pages (Login, Register, Landing) | download everything | download 2.5 – 7.5 kB extra |

First-load JavaScript is **62 % smaller** (58 % smaller when gzipped). The "before" figure is the build of the previous version of the project; the "after" figures are from the current build:

```
dist/assets/index-BIb5I2o-.js            297.92 kB │ gzip:  94.36 kB
dist/assets/WeeklyBarChart-a7znYvMf.js   409.24 kB │ gzip: 116.82 kB   (charts, loaded on demand)
dist/assets/RoutineBuilder-O1OVc7DL.js    54.46 kB │ gzip:  17.52 kB   (includes drag and drop)
dist/assets/Dashboard-w18KRP6Y.js         26.31 kB │ gzip:   8.54 kB
dist/assets/ExerciseLibrary-q0X2PQ9m.js   17.56 kB │ gzip:   4.86 kB
dist/assets/ActiveWorkout-7EIFiKaL.js     10.31 kB │ gzip:   3.32 kB
dist/assets/Login-zIKNcDXW.js              2.48 kB │ gzip:   1.25 kB
```

## 2. Memoisation and re-render control

* `React.memo` on `ExerciseCard` (list item) and on the two chart components (`WeeklyBarChart`, `TypeDonut`).
* `useMemo` for the library filtering/sorting/pagination and for the dashboard and history statistics (`getTotals`, `getWeeklyMinutes`, `getTypeDistribution`).
* `useCallback` for the handlers passed to the memoised cards (`openEditModal`, `handleDeleteRequest`) and for the search handler.

### Render-count test

`tests/renderCount.test.jsx` renders the 8 cards of one library page and forces 5 unrelated updates of the parent (the same thing that happens when a modal opens). The number of card renders is counted:

| Version | Card renders |
|---------|--------------|
| Without `React.memo` | **48** (8 cards × 6 renders) |
| With `React.memo` | **8** (rendered once) |

That is **83 % fewer renders**. Reproduce with:

```
cd frontend
npx vitest run renderCount --reporter=verbose
```

## 3. Lighthouse on the deployed site

Lighthouse (Chrome DevTools, Navigation mode, device emulation at 400 px width, Incognito window) was run on the live Dashboard page `https://project-ui-dusky.vercel.app/dashboard` after logging in with the demo account. It was run twice on the same page; the scores vary slightly between runs, so both are reported.

| Category | Run 1 (10:21 PM) | Run 2 (10:25 PM) |
|---|---|---|
| Performance | 95 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 82 | 82 |

![Lighthouse run 1 on the live Dashboard (Performance 95)](screenshots/16-lighthouse-dashboard-run1.png)

![Lighthouse run 2 on the live Dashboard (Performance 100)](screenshots/17-lighthouse-dashboard-run2.png)

Only the Dashboard page was measured. SEO is lower because the app is a login-protected single-page app with no search-engine optimisation work.
