export default function AuthShell({ eyebrow, title, subtitle, intro, children }) {
  return (
    <div className="flex min-h-[calc(100vh-130px)] flex-col lg:flex-row">
      <section
        className="hidden bg-slate-900 p-12 lg:flex lg:w-1/2 lg:flex-col lg:justify-center"
        aria-label="FitTrack introduction"
      >
        <div className="max-w-lg">
          <p className="mb-4 text-sm font-semibold tracking-widest text-cyan-300">{intro.eyebrow}</p>
          <h1 className="text-4xl font-bold leading-tight xl:text-5xl">{intro.title}</h1>
          <p className="mt-5 leading-7 text-slate-300">{intro.text}</p>
          <div className="mt-8 rounded-2xl border border-slate-700 bg-slate-800 p-5">
            <p className="font-semibold">{intro.cardTitle}</p>
            <p className="mt-2 text-sm text-slate-400">{intro.cardText}</p>
          </div>
        </div>
      </section>

      <section className="flex flex-1 items-center justify-center px-5 py-10 sm:px-8 lg:w-1/2">
        <div className="w-full max-w-md">
          <p className="mb-2 text-sm font-semibold text-cyan-300">{eyebrow}</p>
          <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>
          <p className="mt-3 text-sm leading-6 text-slate-400">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>
      </section>
    </div>
  )
}