# Phase 2 Responsive & Accessibility Testing Checklist

**Coordinator:** Nour   

Tick each item after checking it in a real browser.   

| Evaluation Check | Desktop | Tablet | Mobile | Status |
| :--- | :---: | :---: | :---: | :---: |
| **Sidebar / Mobile Navigation Drawer Functions** | [ ] | [ ] | [x] | Partial (mobile only) |
| **All Links Connect Functional Pages Correctly** | [ ] | [ ] | [x] | Partial (mobile only) |
| **No Horizontal Scrollbars or Page Overflow** | [ ] | [ ] | [x] | Partial (mobile only) |
| **Cards and Containers Stack Vertically on Narrow Screens** | [ ] | [ ] | [x] | Partial (mobile only) |
| **Form Inputs & Buttons Are Touch-Friendly (>=44px)** | [ ] | [ ] | [ ] | Pending |
| **Charts and Data Visualizations Remain Legible** | [ ] | [ ] | [x] | Partial (mobile only) |
| **Text Contrast Meets Readability Standards (WCAG AA)** | [ ] | [ ] | [ ] | Pending |
| **Design Adheres to Zewail Teal Color System (`#00B0C8`)** | [ ] | [ ] | [ ] | Pending |

**Real-device test (mobile):** iPhone 15 Pro, Safari, 20 Dec 2026, live site https://project-ui-dusky.vercel.app. The tester reported that the app worked as expected on the phone. Only the Mobile column was ticked for the items that were observed; Desktop and Tablet are still to be checked, and touch-target size and text contrast were not checked by eye (Lighthouse Accessibility scored 100 on the Dashboard, see `docs/bonus_performance.pdf`).

## Automated verification (Phase 4)

Run on 19 Dec 2026 against the running app in Chromium (Playwright) plus `npm test` (Vitest). The manual table above still has to be ticked by the team on real devices.

| Area | Result |
| :--- | :---: |
| Logged-out visit to `/dashboard` redirects to `/login`, and login returns to the requested page | Pass |
| Login / register validation, wrong password, duplicate email | Pass |
| Exercise Library: search, filters, sort, pagination, URL parameters, empty state | Pass |
| Custom exercise create / edit / delete (confirmation modal, optimistic update) | Pass |
| Exercise Details loads, media preview, 404 for unknown id | Pass |
| Routine Builder: validation, keyboard drag-and-drop ordering, save, edit, add from Details | Pass |
| Active workout from a routine, progress kept after leaving the page, finish saved to history | Pass |
| History: CSV export, delete with confirmation | Pass |
| API failure: error state with retry, optimistic delete rolled back with error toast | Pass |
| Ctrl+K quick search and Esc | Pass |
| Logout, light/dark theme persists after refresh, 404 page | Pass |
| No horizontal scroll at 375 px on all 10 pages | Pass |
| Console errors during the run | None |
| `npm test`: 21 tests in 7 files | Pass |

Not covered by automation: real phones/tablets, screen readers, a Lighthouse audit.
