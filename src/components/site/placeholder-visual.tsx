import { cn } from "@/lib/utils";

/**
 * Self-contained SVG "scene" used in place of photography (no real project
 * imagery is available). Layered gradients + a plot grid evoke a gated plotted
 * layout in the brand palette, so the demo looks intentional rather than broken.
 */
export function PlaceholderVisual({
  variant = "layout",
  label,
  className,
}: {
  variant?: "layout" | "clubhouse" | "park" | "entrance" | "aerial";
  label?: string;
  className?: string;
}) {
  const id = `pv-${variant}`;
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <svg
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        role="img"
        aria-label={label ?? "Illustrative project visual (demo placeholder)"}
      >
        <defs>
          <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="hsl(42 44% 94%)" />
            <stop offset="100%" stopColor="hsl(40 30% 86%)" />
          </linearGradient>
          <linearGradient id={`${id}-land`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="hsl(150 30% 34%)" />
            <stop offset="100%" stopColor="hsl(156 40% 18%)" />
          </linearGradient>
          <linearGradient id={`${id}-hill`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="hsl(150 24% 46%)" />
            <stop offset="100%" stopColor="hsl(150 28% 38%)" />
          </linearGradient>
        </defs>

        <rect width="400" height="300" fill={`url(#${id}-sky)`} />
        {/* sun / accent */}
        <circle cx="320" cy="70" r="30" fill="hsl(36 54% 60%)" opacity="0.5" />
        {/* distant hills */}
        <path d="M0 150 Q100 110 200 140 T400 130 V300 H0 Z" fill={`url(#${id}-hill)`} opacity="0.8" />
        {/* land */}
        <path d="M0 185 Q140 160 400 180 V300 H0 Z" fill={`url(#${id}-land)`} />

        {variant === "layout" || variant === "aerial" ? (
          <g stroke="hsl(42 44% 92%)" strokeWidth="1.5" opacity="0.65">
            {[210, 235, 260, 285].map((y) => (
              <line key={y} x1="0" y1={y} x2="400" y2={y} />
            ))}
            {[60, 130, 200, 270, 340].map((x) => (
              <line key={x} x1={x} y1="190" x2={x} y2="300" />
            ))}
          </g>
        ) : null}

        {variant === "clubhouse" ? (
          <g>
            <rect x="150" y="150" width="100" height="55" rx="3" fill="hsl(42 40% 90%)" />
            <polygon points="145,150 255,150 200,125" fill="hsl(36 48% 52%)" />
            <rect x="170" y="170" width="16" height="35" fill="hsl(156 40% 24%)" />
            <rect x="214" y="170" width="16" height="35" fill="hsl(156 40% 24%)" />
          </g>
        ) : null}

        {variant === "park" ? (
          <g>
            {[120, 200, 280].map((x, i) => (
              <g key={x}>
                <rect x={x - 3} y={170 - i * 4} width="6" height="30" fill="hsl(150 30% 26%)" />
                <circle cx={x} cy={165 - i * 4} r="18" fill="hsl(150 34% 40%)" />
              </g>
            ))}
          </g>
        ) : null}

        {variant === "entrance" ? (
          <g fill="hsl(42 40% 90%)">
            <rect x="120" y="135" width="14" height="70" />
            <rect x="266" y="135" width="14" height="70" />
            <rect x="120" y="128" width="160" height="14" rx="3" />
          </g>
        ) : null}
      </svg>

      <span className="pointer-events-none absolute bottom-2 right-2 rounded bg-background/70 px-2 py-0.5 text-[10px] font-medium text-muted-foreground backdrop-blur-sm">
        Demo visual
      </span>
      {label ? (
        <span className="pointer-events-none absolute bottom-2 left-2 rounded bg-background/70 px-2 py-0.5 text-[10px] font-medium text-foreground backdrop-blur-sm">
          {label}
        </span>
      ) : null}
    </div>
  );
}
