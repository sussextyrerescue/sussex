"use client"

import { cn } from "@/lib/utils"
import { sussexAreas } from "@/lib/data/areas"

interface SussexRouteMapSvgProps {
  selectedTownId?: string
  onSelectTown?: (townId: string) => void
  className?: string
}

/**
 * Stylized interactive SVG corridor map of East & West Sussex (A27, A259 & A23 hubs).
 */
export function SussexRouteMapSvg({
  selectedTownId = "worthing",
  onSelectTown,
  className,
}: SussexRouteMapSvgProps) {
  return (
    <svg
      viewBox="0 0 640 360"
      fill="none"
      role="img"
      aria-label="Interactive Sussex road corridor map covering A27 coastal towns and A23 inland towns"
      className={cn("h-auto w-full select-none", className)}
    >
      <rect
        x="8"
        y="8"
        width="624"
        height="344"
        rx="20"
        className="fill-card stroke-border"
        strokeWidth="1.5"
      />

      {/* Subtle Map Grid */}
      <g className="stroke-border/50" strokeWidth="1" strokeDasharray="4 6">
        <line x1="160" y1="20" x2="160" y2="340" />
        <line x1="320" y1="20" x2="320" y2="340" />
        <line x1="480" y1="20" x2="480" y2="340" />
        <line x1="20" y1="120" x2="620" y2="120" />
        <line x1="20" y1="240" x2="620" y2="240" />
      </g>

      {/* English Channel Coastal Contour */}
      <path
        d="M10 300C95 288 175 296 252 284C332 272 410 284 488 268C545 256 595 264 630 254V332C630 343.046 621.046 352 610 352H28C16.9543 352 10 343.046 10 332V300Z"
        className="fill-primary/10"
      />
      <path
        d="M12 300C95 288 175 296 252 284C332 272 410 284 488 268C545 256 595 264 630 254"
        className="stroke-primary/45"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <text
        x="320"
        y="330"
        textAnchor="middle"
        className="font-mono text-[11px] font-medium tracking-[0.26em] uppercase fill-primary/65"
      >
        ENGLISH CHANNEL — SUSSEX COAST
      </text>

      {/* A23 North-South Corridor */}
      <path
        d="M316 64L352 136L314 246"
        className="stroke-primary"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* A24 Branch */}
      <path
        d="M212 94L216 246"
        className="stroke-muted-foreground/45"
        strokeWidth="3"
        strokeDasharray="6 5"
        strokeLinecap="round"
      />
      {/* A27 / A259 Coastal Corridor */}
      <path
        d="M72 232L134 256L216 246L314 246L388 218L474 246L562 218"
        className="stroke-tarmac dark:stroke-slate-300"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Road Shield Labels (Positioned cleanly away from town pins) */}
      <g className="font-mono text-[10px] font-bold">
        <rect x="294" y="182" width="34" height="18" rx="4" className="fill-primary" />
        <text x="311" y="195" textAnchor="middle" className="fill-primary-foreground">
          A23
        </text>
        <rect x="247" y="237" width="34" height="18" rx="4" className="fill-signal" />
        <text x="264" y="250" textAnchor="middle" className="fill-signal-foreground">
          A27
        </text>
        <rect x="172" y="156" width="34" height="18" rx="4" className="fill-secondary stroke-border" />
        <text x="189" y="169" textAnchor="middle" className="fill-foreground">
          A24
        </text>
        <rect x="498" y="220" width="40" height="18" rx="4" className="fill-signal" />
        <text x="518" y="233" textAnchor="middle" className="fill-signal-foreground">
          A259
        </text>
      </g>

      {/* Interactive Town Pins */}
      {sussexAreas.map((area) => {
        const isSelected = area.id === selectedTownId
        return (
          <g
            key={area.id}
            transform={`translate(${area.mapX}, ${area.mapY})`}
            onClick={() => onSelectTown?.(area.id)}
            className={onSelectTown ? "cursor-pointer" : undefined}
          >
            {isSelected && (
              <circle r="18" className="fill-primary/20 animate-ping" />
            )}
            <circle
              r={isSelected ? "10" : "7"}
              className={cn(
                "stroke-2 transition-all duration-200",
                isSelected
                  ? "fill-signal stroke-tarmac"
                  : "fill-card stroke-primary hover:fill-primary"
              )}
            />
            <circle
              r={isSelected ? "3.5" : "2.5"}
              className={isSelected ? "fill-tarmac" : "fill-primary"}
            />
            <g transform={`translate(0, ${area.labelAbove ? -20 : 22})`}>
              <rect
                x="-48"
                y="-11"
                width="96"
                height="18"
                rx="5"
                className={cn(
                  "transition-colors",
                  isSelected
                    ? "fill-tarmac stroke-tarmac"
                    : "fill-background/95 stroke-border"
                )}
              />
              <text
                y="1"
                textAnchor="middle"
                className={cn(
                  "font-sans text-[10px] font-semibold",
                  isSelected ? "fill-signal" : "fill-foreground"
                )}
              >
                {area.shortName}
              </text>
            </g>
          </g>
        )
      })}
    </svg>
  )
}
