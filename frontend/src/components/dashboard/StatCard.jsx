export default function StatCard({ label, value, unit, note, noteClass = 'text-brandMuted' }) {
  return (
    <article className="rounded-2xl border border-slate-700 bg-brandCard p-5">
      <p className="text-sm text-brandMuted">{label}</p>
      <p className="mt-3 text-3xl font-bold">
        {value}
        {unit && <span className="ml-1 text-base">{unit}</span>}
      </p>
      <p className={`mt-2 text-xs ${noteClass}`}>{note}</p>
    </article>
  )
}
