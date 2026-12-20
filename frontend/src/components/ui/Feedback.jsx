import Button from './Button'

export function Spinner({ label = 'Loading...' }) {
  return (
    <div role="status" className="flex items-center justify-center gap-3 py-16 text-brandMuted">
      <span className="h-6 w-6 animate-spin rounded-full border-2 border-slate-600 border-t-brandAccent" aria-hidden="true" />
      <span>{label}</span>
    </div>
  )
}

export function Skeleton({ className = '' }) {
  return <div aria-hidden="true" className={`animate-pulse rounded-xl bg-slate-800 ${className}`} />
}

/** Placeholder blocks shown while a page's data is loading. */
export function PageSkeleton({ cards = 4 }) {
  return (
    <div role="status" aria-busy="true" aria-label="Loading content">
      <span className="sr-only">Loading...</span>
      <Skeleton className="mb-3 h-8 w-56" />
      <Skeleton className="mb-8 h-4 w-80 max-w-full" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: cards }, (_, i) => (
          <Skeleton key={i} className="h-32" />
        ))}
      </div>
      <Skeleton className="mt-6 h-64" />
    </div>
  )
}

/** Friendly error with a retry button (used when an API request fails). */
export function ErrorState({ error, onRetry, title = 'Something went wrong' }) {
  return (
    <div role="alert" className="rounded-2xl border border-red-500/40 bg-red-500/10 p-8 text-center">
      <h2 className="text-lg font-bold text-brandText">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-brandMuted">
        {error?.message || 'We could not load this data.'}
      </p>
      {onRetry && (
        <Button className="mt-5" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  )
}
