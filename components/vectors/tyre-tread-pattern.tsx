import { useId } from "react"
import { cn } from "@/lib/utils"

interface TyreTreadPatternProps {
  className?: string
  opacity?: number
}

/**
 * Subtle directional tyre-tread SVG background pattern for automotive texture.
 */
export function TyreTreadPattern({
  className,
  opacity = 0.045,
}: TyreTreadPatternProps) {
  const patternId = useId()

  return (
    <svg
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 size-full text-foreground",
        className
      )}
      style={{ opacity }}
    >
      <defs>
        <pattern
          id={patternId}
          width="56"
          height="56"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M8 6L26 22L8 38M48 6L30 22L48 38M8 34L26 50M48 34L30 50"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="28"
            y1="0"
            x2="28"
            y2="56"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  )
}

/**
 * Crisp asphalt road-marking divider separating major page sections.
 */
export function RoadStripDivider({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("relative h-3 w-full overflow-hidden bg-tarmac", className)}
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4">
        {Array.from({ length: 18 }).map((_, idx) => (
          <span
            key={idx}
            className="h-1 w-8 rounded-full bg-signal/85 first:bg-primary last:bg-primary"
          />
        ))}
      </div>
    </div>
  )
}
