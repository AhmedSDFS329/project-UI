export default function Landing() { return <h1 className="text-2xl font-bold">Landing</h1> } 
import { Link } from 'react-router-dom'

const features = [
  { n: '01', title: 'Workout Dashboard', text: 'Review your workout activity and progress from one organized dashboard.', to: '/dashboard', cta: 'View dashboard' },
  { n: '02', title: 'Exercise Library', text: 'Browse exercises and explore details to find movements that suit your routine.', to: '/exercises', cta: 'Browse exercises' },
  { n: '03', title: 'Custom Routines', text: 'Create and organize workout routines around your goals and schedule.', to: '/routines/new', cta: 'Build a routine' },
  { n: '04', title: 'Workout History', text: 'Review completed workouts and reflect on your training consistency.', to: '/history', cta: 'View history' },
  { n: '05', title: 'Active Workout', text: 'Open your workout session page and follow your planned training.', to: '/workout', cta: 'Open workout' },
  { n: '06', title: 'My Routines', text: 'Find your saved routines and keep your workout plans organized.', to: '/routines', cta: 'View routines' },
]

const demoBars = [
  { d: 'M', h: 45 }, { d: 'T', h: 70 }, { d: 'W', h: 50 }, { d: 'T2', h: 85 },
  { d: 'F', h: 60 }, { d: 'S', h: 95 }, { d: 'S2', h: 35 },
]

export default function Landing() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-slate-950 to-slate-950" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2 lg:py-32">
          <div>
            <span className="inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-300">
              Your fitness journey starts here
            </span>
            <h1 className="mt-7 max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Build better habits. <span className="text-cyan-300">Become stronger.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
              Plan your workouts, discover exercises, create custom routines, and follow your progress in one simple fitness planner.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link to="/register" className="inline-flex items-center justify-center rounded-xl bg-cyan-400 px-6 py-3.5 font-semibold text-slate-950 hover:bg-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-300">
                Start Your Journey
              </Link>
              <Link to="/exercises" className="inline-flex items-center justify-center rounded-xl border border-slate-700 px-6 py-3.5 font-semibold text-slate-200 hover:border-cyan-400 hover:text-cyan-300">
                Explore Exercises
              </Link>
            </div>
            <div className="mt-12 grid max-w-lg grid-cols-3 gap-5 border-t border-slate-800 pt-7">
              {[['Plan', 'Your workouts'], ['Track', 'Your progress'], ['Improve', 'Your habits']].map(([t, s]) => (
                <div key={t}>
                  <p className="text-xl font-bold sm:text-2xl">{t}</p>
                  <p className="mt-1 text-xs text-slate-400 sm:text-sm">{s}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mx-auto w-full max-w-xl">
            <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5 shadow-2xl shadow-cyan-950/20 sm:p-7">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-slate-400">YOUR OVERVIEW</p>
                  <h2 className="mt-2 text-xl font-bold sm:text-2xl">Keep moving forward</h2>
                </div>
                <span className="rounded-xl bg-cyan-400/10 px-3 py-2 text-sm font-semibold text-cyan-300">FitTrack</span>
              </div>
              <div className="mt-7 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4 sm:p-5">
                  <p className="text-sm text-slate-400">Weekly workouts</p>
                  <p className="mt-3 text-3xl font-bold">04</p>
                  <p className="mt-2 text-xs text-cyan-300">Stay consistent</p>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4 sm:p-5">
                  <p className="text-sm text-slate-400">Active minutes</p>
                  <p className="mt-3 text-3xl font-bold">180</p>
                  <p className="mt-2 text-xs text-cyan-300">Keep progressing</p>
                </div>
              </div>
              <div className="mt-5 rounded-2xl border border-slate-800 bg-slate-950 p-5">
                <h3 className="font-semibold">Weekly activity</h3>
                <p className="mt-1 text-sm text-slate-400">Example activity visualization</p>
                <div className="mt-6 flex h-36 items-end justify-around gap-3" role="img" aria-label="Illustrative weekly activity chart">
                  {demoBars.map((b) => (
                    <div key={b.d} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                      <div className="w-full rounded-t-lg bg-cyan-400/70" style={{ height: `${b.h}%` }} />
                      <span className="text-xs text-slate-500">{b.d.charAt(0)}</span>
                    </div>
                  ))}
                </div>
              </div>
              <Link to="/dashboard" className="mt-5 flex items-center justify-between rounded-xl border border-slate-700 px-4 py-3 text-sm font-medium text-slate-200 hover:border-cyan-400 hover:text-cyan-300">
                Open dashboard <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="border-t border-slate-800 bg-slate-900/40">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold tracking-widest text-cyan-300">EVERYTHING IN ONE PLACE</p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Make every workout count</h2>
            <p className="mt-4 leading-7 text-slate-400">The tools you need to organize training and monitor your progress.</p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <article key={f.n} className="rounded-2xl border border-slate-800 bg-slate-950 p-6 transition hover:border-cyan-400/50">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10 text-xl text-cyan-300" aria-hidden="true">{f.n}</div>
                <h3 className="mt-5 text-lg font-bold">{f.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">{f.text}</p>
                <Link to={f.to} className="mt-5 inline-flex font-semibold text-cyan-300 hover:text-cyan-200">
                  {f.cta} <span className="ml-2" aria-hidden="true">&rarr;</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-cyan-400/10 to-slate-900 p-8 text-center sm:p-12 lg:p-16">
          <h2 className="text-3xl font-bold sm:text-4xl">Ready to start your next workout?</h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-300">
            Create your account and start organizing your fitness journey with FitTrack.
          </p>
          <Link to="/register" className="mt-8 inline-flex rounded-xl bg-cyan-400 px-6 py-3.5 font-semibold text-slate-950 hover:bg-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-300">
            Create Your Account
          </Link>
        </div>
      </section>
    </>
  )
}