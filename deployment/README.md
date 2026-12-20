# Deployment

FitTrack is a static single-page app (Vite build). No environment variables, database or server are needed.

**Live URL:** `TODO: paste the public URL here after deploying (Vercel / Netlify / GitHub Pages)`

## Build

```bash
cd frontend
npm ci
npm run build      # output goes to frontend/dist
npm test           # automated tests
```

## Deploy to Vercel (recommended)

1. Push the repository to GitHub.
2. In Vercel choose **Add New > Project** and import the repository.
3. Set **Root Directory** to `frontend`. Vercel detects Vite automatically
   (build command `npm run build`, output directory `dist`).
4. Click **Deploy**. `frontend/vercel.json` already contains the rewrite so that refreshing a page such as
   `/exercises` does not give a 404.

## Deploy to Netlify

Base directory `frontend`, build command `npm run build`, publish directory `frontend/dist`.
`frontend/public/_redirects` contains the SPA fallback rule.

## Continuous integration

`.github/workflows/ci.yml` runs `npm ci`, `npm run build` and `npm test` on every push and pull request.
