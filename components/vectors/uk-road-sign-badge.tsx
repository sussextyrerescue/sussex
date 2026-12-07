import { cn } from "@/lib/utils"

interface UkRoadSignBadgeProps {
  road: string
  className?: string
}

/**
 * Authentic UK A-road route badge inspired by British primary route signage.
 */
export function UkRoadSignBadge({ road, className }: UkRoadSignBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-tarmac/20 bg-signal px-2 py-0.5 font-mono text-xs font-bold tracking-wider text-signal-foreground shadow-2xs",
        className
      )}
    >
      {road}
    </span>
  )
}

interface UkNumberPlateProps {
  plate: string
  className?: string
}

/**
 * Authentic UK VRM registration plate badge with GB/UK left band.
 */
export function UkNumberPlate({ plate, className }: UkNumberPlateProps) {
  return (
    <span
      className={cn(
        "inline-flex items-stretch overflow-hidden rounded-md border border-tarmac/25 bg-signal font-mono text-xs font-extrabold tracking-widest text-signal-foreground uppercase shadow-2xs",
        className
      )}
    >
      <span className="flex items-center bg-primary px-1.5 text-[9px] font-bold text-primary-foreground">
        UK
      </span>
      <span className="px-2 py-0.5">{plate}</span>
    </span>
  )
}
