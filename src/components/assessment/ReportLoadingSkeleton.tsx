import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";

export function ReportLoadingSkeleton() {
  const reducedMotion = usePrefersReducedMotion();
  const pulse = reducedMotion ? "" : "animate-pulse";

  return (
    <div className="space-y-4 py-6">
      {/* Headline skeleton */}
      <div className={`h-7 rounded-lg bg-charcoal/10 w-3/4 ${pulse}`} />
      {/* Body row skeletons */}
      <div className={`h-4 rounded bg-charcoal/10 w-full ${pulse}`} />
      <div className={`h-4 rounded bg-charcoal/10 w-5/6 ${pulse}`} />
    </div>
  );
}
