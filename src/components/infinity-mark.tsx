// The ∞ from the Doot wordmark. Two symmetric loops meeting at the centre.
export const INFINITY_PATH =
  "M60 30C48 14 36 8 24 8 12 8 4 18 4 30s8 22 20 22c12 0 24-6 36-22 12-16 24-22 36-22 12 0 20 10 20 22s-8 22-20 22c-12 0-24-6-36-22Z";

export function InfinityMark({
  className,
  animated = false,
  strokeWidth = 8,
}: {
  className?: string;
  animated?: boolean;
  strokeWidth?: number;
}) {
  return (
    <svg viewBox="0 0 120 60" fill="none" aria-hidden className={className}>
      <path
        d={INFINITY_PATH}
        pathLength={1}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        className={animated ? "animate-draw" : undefined}
      />
      {animated && (
        <path
          d={INFINITY_PATH}
          pathLength={1}
          stroke="var(--fg)"
          strokeOpacity={0.55}
          strokeWidth={strokeWidth / 2.5}
          strokeLinecap="round"
          className="animate-flow"
        />
      )}
    </svg>
  );
}
