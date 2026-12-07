import { cn } from "@/lib/utils"

interface ServiceVectorIllustrationProps {
  serviceId: string
  className?: string
}

/**
 * Dedicated clean vector illustration for each of the 6 core tyre shop services.
 */
export function ServiceVectorIllustration({
  serviceId,
  className,
}: ServiceVectorIllustrationProps) {
  return (
    <svg
      viewBox="0 0 240 110"
      fill="none"
      aria-hidden="true"
      className={cn("h-auto w-full select-none", className)}
    >
      <rect
        x="1"
        y="1"
        width="238"
        height="108"
        rx="14"
        className="fill-secondary/75 stroke-border"
      />

      {serviceId === "mobile-fitting" && (
        <g>
          {/* Driveway curb + fitted wheel + torque wrench */}
          <path d="M16 86H224" className="stroke-border" strokeWidth="2" />
          <rect x="28" y="34" width="66" height="52" rx="8" className="fill-card stroke-border" />
          <path d="M40 34L61 18L82 34" className="fill-primary/20 stroke-primary" strokeWidth="2" strokeLinejoin="round" />
          <rect x="54" y="58" width="14" height="28" rx="2" className="fill-tarmac" />
          <circle cx="144" cy="56" r="30" className="fill-tarmac stroke-border" strokeWidth="2" />
          <circle cx="144" cy="56" r="18" className="fill-secondary stroke-primary" strokeWidth="3" />
          <circle cx="144" cy="56" r="6" className="fill-signal" />
          {/* Torque wrench */}
          <path d="M188 28L206 76" className="stroke-primary" strokeWidth="5" strokeLinecap="round" />
          <circle cx="188" cy="28" r="8" className="fill-card stroke-primary" strokeWidth="2.5" />
          <rect x="199" y="68" width="12" height="16" rx="4" transform="rotate(-20 199 68)" className="fill-signal" />
        </g>
      )}

      {serviceId === "emergency-callout" && (
        <g>
          {/* Roadside hazard triangle + flashing beacon + tyre */}
          <rect x="16" y="82" width="208" height="12" rx="6" className="fill-tarmac/15" />
          <line x1="28" y1="88" x2="212" y2="88" className="stroke-signal" strokeWidth="2" strokeDasharray="10 8" />
          {/* Warning triangle */}
          <path d="M58 26L86 76H30L58 26Z" className="fill-signal stroke-tarmac" strokeWidth="2.5" strokeLinejoin="round" />
          <line x1="58" y1="44" x2="58" y2="59" className="stroke-tarmac" strokeWidth="3" strokeLinecap="round" />
          <circle cx="58" cy="67" r="2.2" className="fill-tarmac" />
          {/* 24/7 Beacon & Wheel */}
          <circle cx="148" cy="54" r="28" className="fill-tarmac" />
          <circle cx="148" cy="54" r="16" className="fill-secondary stroke-primary" strokeWidth="3" />
          <circle cx="148" cy="54" r="5" className="fill-signal" />
          <rect x="186" y="24" width="38" height="20" rx="6" className="fill-primary" />
          <text x="205" y="38" textAnchor="middle" className="font-mono text-[10px] font-bold fill-primary-foreground">
            24/7
          </text>
        </g>
      )}

      {serviceId === "puncture-repair" && (
        <g>
          {/* Tyre tread cross-section + mushroom patch repair */}
          <path
            d="M36 48C68 34 172 34 204 48V78C172 66 68 66 36 78V48Z"
            className="fill-tarmac"
          />
          {/* Tread grooves */}
          {[56, 84, 156, 184].map((x) => (
            <rect key={x} x={x} y="36" width="8" height="10" rx="2" className="fill-background" />
          ))}
          {/* BSAU159 Internal Mushroom Plug */}
          <path d="M120 26V72" className="stroke-signal" strokeWidth="6" strokeLinecap="round" />
          <rect x="98" y="68" width="44" height="8" rx="4" className="fill-primary" />
          <circle cx="120" cy="22" r="9" className="fill-whatsapp" />
          <path d="M116 22L119 25L125 19" className="stroke-white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <text x="120" y="96" textAnchor="middle" className="font-mono text-[9px] font-bold uppercase fill-foreground">
            BSAU159 INTERNAL PATCH
          </text>
        </g>
      )}

      {serviceId === "locking-nut" && (
        <g>
          {/* Alloy wheel centre + security lug socket extraction */}
          <circle cx="88" cy="55" r="36" className="fill-secondary stroke-primary" strokeWidth="3.5" />
          <circle cx="88" cy="55" r="14" className="fill-tarmac" />
          {[0, 72, 144, 216, 288].map((a) => (
            <g key={a} transform={`rotate(${a} 88 55)`}>
              <circle cx="88" cy="31" r="4" className="fill-tarmac" />
            </g>
          ))}
          <circle cx="88" cy="31" r="5" className="fill-signal stroke-tarmac" strokeWidth="1.5" />
          {/* Extractor sleeve */}
          <rect x="144" y="42" width="54" height="24" rx="5" className="fill-primary" />
          <rect x="132" y="46" width="14" height="16" rx="3" className="fill-signal" />
          <path d="M104 35L128 48" className="stroke-primary" strokeWidth="2" strokeDasharray="3 3" />
          <text x="171" y="84" textAnchor="middle" className="font-mono text-[9px] font-bold uppercase fill-foreground">
            ALLOY-SAFE KEY
          </text>
        </g>
      )}

      {serviceId === "tpms" && (
        <g>
          {/* Digital TPMS sensor + PSI readout gauge */}
          <rect x="34" y="24" width="84" height="62" rx="12" className="fill-tarmac stroke-primary" strokeWidth="2" />
          <text x="76" y="54" textAnchor="middle" className="font-mono text-[18px] font-extrabold fill-signal">
            34 PSI
          </text>
          <text x="76" y="72" textAnchor="middle" className="font-mono text-[9px] fill-tarmac-foreground/80">
            TPMS SYNCED
          </text>
          {/* Radio waves */}
          <path d="M132 45C138 51 138 59 132 65" className="stroke-primary" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M142 38C151 47 151 63 142 72" className="stroke-primary" strokeWidth="2.5" strokeLinecap="round" />
          {/* Valve Stem */}
          <rect x="166" y="46" width="38" height="18" rx="4" className="fill-card stroke-border" strokeWidth="2" />
          <rect x="156" y="50" width="12" height="10" rx="2" className="fill-signal" />
          <rect x="200" y="34" width="12" height="42" rx="4" className="fill-tarmac" />
        </g>
      )}

      {serviceId === "vehicles-ev" && (
        <g>
          {/* 3-Tyre range: Car + 4x4/SUV + Van/EV */}
          <circle cx="64" cy="60" r="24" className="fill-tarmac" />
          <circle cx="64" cy="60" r="13" className="fill-secondary stroke-primary" strokeWidth="2.5" />
          <circle cx="122" cy="55" r="29" className="fill-tarmac" />
          <circle cx="122" cy="55" r="16" className="fill-secondary stroke-signal" strokeWidth="3" />
          <circle cx="184" cy="58" r="26" className="fill-tarmac" />
          <circle cx="184" cy="58" r="14" className="fill-secondary stroke-whatsapp" strokeWidth="2.5" />
          <text x="64" y="96" textAnchor="middle" className="font-mono text-[8px] font-bold fill-foreground">
            CAR
          </text>
          <text x="122" y="96" textAnchor="middle" className="font-mono text-[8px] font-bold fill-foreground">
            4x4 / VAN
          </text>
          <text x="184" y="96" textAnchor="middle" className="font-mono text-[8px] font-bold fill-foreground">
            EV / XL
          </text>
        </g>
      )}
    </svg>
  )
}
