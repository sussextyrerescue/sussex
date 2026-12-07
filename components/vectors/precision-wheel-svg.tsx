import { cn } from "@/lib/utils"

export type TyreCalloutPart = "width" | "profile" | "rim" | "speed" | null

interface PrecisionWheelSvgProps {
  className?: string
  highlightPart?: TyreCalloutPart
  showCallouts?: boolean
}

/**
 * Technical precision alloy wheel & tyre cutaway vector with optional spec callouts.
 */
export function PrecisionWheelSvg({
  className,
  highlightPart = null,
  showCallouts = true,
}: PrecisionWheelSvgProps) {
  const isHighlighted = (part: Exclude<TyreCalloutPart, null>) =>
    highlightPart === part

  return (
    <svg
      viewBox="0 0 460 360"
      fill="none"
      role="img"
      aria-label="Technical diagram of a car tyre and multi-spoke alloy wheel showing width, profile, rim diameter, and speed rating"
      className={cn("h-auto w-full select-none", className)}
    >
      {/* Ground Contact Shadow */}
      <ellipse
        cx="210"
        cy="322"
        rx="125"
        ry="14"
        className="fill-foreground/10"
      />

      {/* Outer Rubber Tyre Profile */}
      <circle
        cx="210"
        cy="180"
        r="138"
        className="fill-tarmac stroke-border"
        strokeWidth="2"
      />

      {/* Directional Tread Blocks */}
      <circle
        cx="210"
        cy="180"
        r="131"
        stroke="currentColor"
        className={cn(
          "transition-colors duration-200",
          isHighlighted("width") ? "text-signal" : "text-white/15"
        )}
        strokeWidth="9"
        strokeDasharray="10 6"
      />

      {/* Sidewall Spec Arc Ring */}
      <circle
        cx="210"
        cy="180"
        r="110"
        stroke="currentColor"
        className={cn(
          "transition-colors duration-200",
          isHighlighted("profile") ? "text-signal" : "text-white/20"
        )}
        strokeWidth={isHighlighted("profile") ? "6" : "2"}
        strokeDasharray="4 4"
      />

      {/* Outer Rim Lip */}
      <circle
        cx="210"
        cy="180"
        r="86"
        className={cn(
          "fill-secondary transition-colors duration-200",
          isHighlighted("rim") ? "stroke-signal" : "stroke-primary"
        )}
        strokeWidth={isHighlighted("rim") ? "7" : "5"}
      />

      {/* Inner Rim Barrel */}
      <circle
        cx="210"
        cy="180"
        r="74"
        className="fill-background stroke-border"
        strokeWidth="2"
      />

      {/* Brake Rotor Disc */}
      <circle
        cx="210"
        cy="180"
        r="54"
        className="fill-muted stroke-border"
        strokeWidth="2"
        strokeDasharray="3 3"
      />

      {/* Cobalt Performance Brake Caliper */}
      <path
        d="M258 148C268 164 268 196 258 212L242 204C248 190 248 170 242 156L258 148Z"
        className="fill-primary"
      />

      {/* 5 Twin-Spoke Precision Alloy */}
      {[0, 72, 144, 216, 288].map((angle) => (
        <g key={angle} transform={`rotate(${angle} 210 180)`}>
          <path
            d="M203 180L198 106L205 104L210 172L215 104L222 106L217 180Z"
            className="fill-tarmac dark:fill-slate-200"
          />
        </g>
      ))}

      {/* Centre Hub & Signal Cap */}
      <circle
        cx="210"
        cy="180"
        r="22"
        className="fill-tarmac stroke-primary"
        strokeWidth="3"
      />
      <circle cx="210" cy="180" r="9" className="fill-signal" />

      {/* 5 Wheel Nuts */}
      {[36, 108, 180, 252, 324].map((angle) => (
        <g key={angle} transform={`rotate(${angle} 210 180)`}>
          <circle cx="210" cy="165" r="2.8" className="fill-white/80" />
        </g>
      ))}

      {/* Technical Sidewall Text */}
      <text
        x="210"
        y="76"
        textAnchor="middle"
        className={cn(
          "font-mono text-[10px] font-bold tracking-[0.22em] uppercase",
          isHighlighted("speed") ? "fill-signal" : "fill-white/70"
        )}
      >
        225/45 R17 94W XL
      </text>

      {showCallouts && (
        <g className="font-mono text-[11px] font-semibold">
          {/* Width Callout */}
          <path
            d="M312 72H352"
            className={cn(
              isHighlighted("width") ? "stroke-primary" : "stroke-muted-foreground/60"
            )}
            strokeWidth="1.5"
            strokeDasharray="3 2"
          />
          <circle
            cx="312"
            cy="72"
            r="3.5"
            className={isHighlighted("width") ? "fill-primary" : "fill-signal"}
          />
          <rect
            x="354"
            y="55"
            width="96"
            height="34"
            rx="8"
            className={cn(
              "stroke-border",
              isHighlighted("width") ? "fill-primary" : "fill-card"
            )}
          />
          <text
            x="364"
            y="70"
            className={
              isHighlighted("width")
                ? "fill-primary-foreground text-[9px]"
                : "fill-muted-foreground text-[9px]"
            }
          >
            TREAD WIDTH
          </text>
          <text
            x="364"
            y="82"
            className={
              isHighlighted("width")
                ? "fill-primary-foreground text-[11px]"
                : "fill-foreground text-[11px]"
            }
          >
            225 mm
          </text>

          {/* Profile Callout */}
          <path
            d="M322 150H352"
            className={cn(
              isHighlighted("profile") ? "stroke-primary" : "stroke-muted-foreground/60"
            )}
            strokeWidth="1.5"
            strokeDasharray="3 2"
          />
          <circle
            cx="322"
            cy="150"
            r="3.5"
            className={isHighlighted("profile") ? "fill-primary" : "fill-signal"}
          />
          <rect
            x="354"
            y="133"
            width="96"
            height="34"
            rx="8"
            className={cn(
              "stroke-border",
              isHighlighted("profile") ? "fill-primary" : "fill-card"
            )}
          />
          <text
            x="364"
            y="148"
            className={
              isHighlighted("profile")
                ? "fill-primary-foreground text-[9px]"
                : "fill-muted-foreground text-[9px]"
            }
          >
            ASPECT RATIO
          </text>
          <text
            x="364"
            y="160"
            className={
              isHighlighted("profile")
                ? "fill-primary-foreground text-[11px]"
                : "fill-foreground text-[11px]"
            }
          >
            45% Sidewall
          </text>

          {/* Rim Callout */}
          <path
            d="M294 226H352"
            className={cn(
              isHighlighted("rim") ? "stroke-primary" : "stroke-muted-foreground/60"
            )}
            strokeWidth="1.5"
            strokeDasharray="3 2"
          />
          <circle
            cx="294"
            cy="226"
            r="3.5"
            className={isHighlighted("rim") ? "fill-primary" : "fill-signal"}
          />
          <rect
            x="354"
            y="209"
            width="96"
            height="34"
            rx="8"
            className={cn(
              "stroke-border",
              isHighlighted("rim") ? "fill-primary" : "fill-card"
            )}
          />
          <text
            x="364"
            y="224"
            className={
              isHighlighted("rim")
                ? "fill-primary-foreground text-[9px]"
                : "fill-muted-foreground text-[9px]"
            }
          >
            ALLOY RIM
          </text>
          <text
            x="364"
            y="236"
            className={
              isHighlighted("rim")
                ? "fill-primary-foreground text-[11px]"
                : "fill-foreground text-[11px]"
            }
          >
            R17 Inch
          </text>

          {/* Speed / Load Callout */}
          <path
            d="M276 286H352"
            className={cn(
              isHighlighted("speed") ? "stroke-primary" : "stroke-muted-foreground/60"
            )}
            strokeWidth="1.5"
            strokeDasharray="3 2"
          />
          <circle
            cx="276"
            cy="286"
            r="3.5"
            className={isHighlighted("speed") ? "fill-primary" : "fill-signal"}
          />
          <rect
            x="354"
            y="269"
            width="96"
            height="34"
            rx="8"
            className={cn(
              "stroke-border",
              isHighlighted("speed") ? "fill-primary" : "fill-card"
            )}
          />
          <text
            x="364"
            y="284"
            className={
              isHighlighted("speed")
                ? "fill-primary-foreground text-[9px]"
                : "fill-muted-foreground text-[9px]"
            }
          >
            LOAD &amp; SPEED
          </text>
          <text
            x="364"
            y="296"
            className={
              isHighlighted("speed")
                ? "fill-primary-foreground text-[11px]"
                : "fill-foreground text-[11px]"
            }
          >
            94W (168 mph)
          </text>
        </g>
      )}
    </svg>
  )
}
