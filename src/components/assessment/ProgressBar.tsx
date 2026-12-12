interface ProgressBarProps {
  current: number;
  total: number;
  sectionLabel: string;
}

export function ProgressBar({ current, total, sectionLabel }: ProgressBarProps) {
  const safeTotal = Math.max(total, 1);
  const ratio = Math.min(Math.max(current / safeTotal, 0), 1);

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p
          aria-live="polite"
          aria-atomic="true"
          className="font-body text-sm font-medium text-charcoal"
        >
          Question {current} of {total}
        </p>
        <span className="font-body text-xs font-medium tracking-wide text-muted uppercase">
          {sectionLabel}
        </span>
      </div>
      <div
        aria-label={`Question ${current} of ${total}`}
        aria-valuemax={total}
        aria-valuemin={1}
        aria-valuenow={current}
        className="h-1.5 w-full overflow-hidden rounded-full bg-charcoal/12"
        role="progressbar"
      >
        <div
          className="h-full rounded-full bg-charcoal"
          style={{ width: `${ratio * 100}%` }}
        />
      </div>
    </div>
  );
}
