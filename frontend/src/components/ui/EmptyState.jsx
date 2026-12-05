import Button from './Button';

export default function EmptyState({
  icon = '🔍',
  title,
  description,
  badges = [],
  actionLabel,
  onAction,
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center rounded-2xl border border-slate-700 bg-brandCard px-6 py-12 text-center"
    >
      <span className="mb-3 text-4xl" aria-hidden="true">
        {icon}
      </span>
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      {description && <p className="mt-1 max-w-md text-sm text-brandMuted">{description}</p>}

      {badges.length > 0 && (
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {badges.map((badge) => (
            <span
              key={badge}
              className="rounded-full border border-slate-600 bg-brandBg px-3 py-1 text-xs text-brandAccent"
            >
              {badge}
            </span>
          ))}
        </div>
      )}

      {actionLabel && onAction && (
        <div className="mt-6">
          <Button variant="secondary" onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
}
