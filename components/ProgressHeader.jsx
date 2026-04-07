export default function ProgressHeader({
  progress,
  current,
  total,
  level,
  modeTitle,
  hearts,
  streak,
  onBack,
}) {
  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="rounded-full border border-white/70 bg-white/80 px-4 py-2 text-sm font-medium text-brand-primary transition hover:border-brand-primary/30 hover:text-brand-primary"
        >
          Back
        </button>
        <div className="flex flex-wrap justify-end gap-2 text-xs font-medium">
          <span className="rounded-full bg-brand-primary px-3 py-1 text-white">{level}</span>
          <span className="rounded-full bg-white/80 px-3 py-1 text-brand-muted">{modeTitle}</span>
          <span className="rounded-full bg-white/80 px-3 py-1 text-brand-muted shadow-sm">
            {current}/{total}
          </span>
          <span
            className={`rounded-full px-3 py-1 shadow-sm ${
              hearts <= 1 ? "bg-red-50 text-brand-danger" : "bg-white/80 text-brand-muted"
            }`}
          >
            Hearts: {hearts}
          </span>
        </div>
      </div>

      {streak >= 2 && (
        <div className="rounded-2xl border border-brand-primary/15 bg-white/75 px-4 py-3 text-center text-sm font-medium text-brand-primary">
          {streak} correct in a row
        </div>
      )}

      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm text-brand-muted">
          <span>Progress</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-white/80 shadow-inner">
          <div
            className="h-full rounded-full bg-brand-primary transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
