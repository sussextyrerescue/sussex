import { cn } from "@/lib/utils"

interface TyreShopHeroSvgProps {
  className?: string
}

/**
 * Custom crisp vector illustration representing a Sussex tyre shop & mobile rescue unit:
 * stacked tyres on rack, alloy wheel on mount, digital PSI gauge, and hydraulic jack.
 */
export function TyreShopHeroSvg({ className }: TyreShopHeroSvgProps) {
  return (
    <svg
      viewBox="0 0 540 400"
      fill="none"
      role="img"
      aria-label="Sussex Rapid Mobile Tyre Rescue workshop illustration with tyre rack, alloy wheel, pressure gauge, and mobile service gear"
      className={cn("h-auto w-full select-none", className)}
    >
      {/* Workshop Frame */}
      <rect
        x="12"
        y="12"
        width="516"
        height="376"
        rx="24"
        className="fill-card stroke-border"
        strokeWidth="1.5"
      />

      {/* Subtle Concrete Floor */}
      <rect
        x="24"
        y="314"
        width="492"
        height="54"
        rx="14"
        className="fill-secondary"
      />
      <line
        x1="44"
        y1="341"
        x2="496"
        y2="341"
        className="stroke-signal"
        strokeWidth="2.5"
        strokeDasharray="16 12"
        strokeLinecap="round"
      />

      {/* Workshop Top Signboard */}
      <rect
        x="32"
        y="32"
        width="476"
        height="46"
        rx="12"
        className="fill-tarmac"
      />
      <rect x="44" y="42" width="66" height="26" rx="7" className="fill-signal" />
      <text
        x="77"
        y="59"
        textAnchor="middle"
        className="font-mono text-[11px] font-extrabold fill-signal-foreground"
      >
        24/7
      </text>
      <text
        x="126"
        y="59"
        className="font-heading text-[16px] font-bold tracking-wide uppercase fill-tarmac-foreground"
      >
        GORING-BY-SEA &amp; SUSSEX TYRE RESCUE
      </text>
      <rect
        x="416"
        y="43"
        width="78"
        height="24"
        rx="6"
        className="fill-primary"
      />
      <text
        x="455"
        y="59"
        textAnchor="middle"
        className="font-mono text-[10px] font-bold fill-primary-foreground"
      >
        BN12 4NW
      </text>

      {/* Left Tyre Storage Rack */}
      <rect
        x="40"
        y="108"
        width="160"
        height="206"
        rx="14"
        className="fill-muted/70 stroke-border"
        strokeWidth="1.5"
      />
      {/* Rack Uprights */}
      <line x1="56" y1="118" x2="56" y2="314" className="stroke-primary" strokeWidth="4" strokeLinecap="round" />
      <line x1="184" y1="118" x2="184" y2="314" className="stroke-primary" strokeWidth="4" strokeLinecap="round" />
      {/* Top Shelf Tyres (Side Profiles) */}
      {[0, 1, 2, 3].map((i) => (
        <g key={`top-${i}`} transform={`translate(${66 + i * 28}, 126)`}>
          <rect width="22" height="68" rx="7" className="fill-tarmac stroke-border" />
          <line x1="5" y1="14" x2="17" y2="14" className="stroke-signal" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="5" y1="28" x2="17" y2="28" className="stroke-white/30" strokeWidth="2" strokeLinecap="round" />
          <line x1="5" y1="42" x2="17" y2="42" className="stroke-white/30" strokeWidth="2" strokeLinecap="round" />
          <line x1="5" y1="54" x2="17" y2="54" className="stroke-signal" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      ))}
      <line x1="48" y1="198" x2="192" y2="198" className="stroke-tarmac/50 dark:stroke-white/25" strokeWidth="4" />

      {/* Bottom Shelf Tyres */}
      {[0, 1, 2, 3].map((i) => (
        <g key={`bot-${i}`} transform={`translate(${66 + i * 28}, 216)`}>
          <rect width="22" height="72" rx="7" className="fill-tarmac stroke-border" />
          <line x1="5" y1="16" x2="17" y2="16" className="stroke-primary" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="5" y1="32" x2="17" y2="32" className="stroke-white/30" strokeWidth="2" strokeLinecap="round" />
          <line x1="5" y1="48" x2="17" y2="48" className="stroke-white/30" strokeWidth="2" strokeLinecap="round" />
          <line x1="5" y1="60" x2="17" y2="60" className="stroke-primary" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      ))}
      <line x1="48" y1="292" x2="192" y2="292" className="stroke-tarmac/50 dark:stroke-white/25" strokeWidth="4" />

      {/* Centre Large Featured Tyre & Alloy Wheel */}
      <circle cx="320" cy="210" r="102" className="fill-tarmac stroke-border" strokeWidth="2" />
      <circle
        cx="320"
        cy="210"
        r="95"
        stroke="currentColor"
        className="text-white/15"
        strokeWidth="8"
        strokeDasharray="10 6"
      />
      <circle
        cx="320"
        cy="210"
        r="64"
        className="fill-secondary stroke-primary"
        strokeWidth="5"
      />
      <circle cx="320" cy="210" r="54" className="fill-background stroke-border" strokeWidth="1.5" />
      {/* Caliper */}
      <path
        d="M356 186C364 198 364 222 356 234L344 228C349 218 349 202 344 192L356 186Z"
        className="fill-primary"
      />
      {/* 5 Twin Spokes */}
      {[0, 72, 144, 216, 288].map((angle) => (
        <g key={angle} transform={`rotate(${angle} 320 210)`}>
          <path
            d="M315 210L311 158L316 156L320 204L324 156L329 158L325 210Z"
            className="fill-tarmac dark:fill-slate-200"
          />
        </g>
      ))}
      <circle cx="320" cy="210" r="16" className="fill-tarmac stroke-primary" strokeWidth="2.5" />
      <circle cx="320" cy="210" r="6.5" className="fill-signal" />

      {/* Right Side: Digital Pressure Gauge & Torque Wrench Card */}
      <rect
        x="434"
        y="112"
        width="74"
        height="92"
        rx="14"
        className="fill-secondary stroke-border"
        strokeWidth="1.5"
      />
      <circle cx="471" cy="148" r="24" className="fill-tarmac stroke-primary" strokeWidth="2.5" />
      <text
        x="471"
        y="147"
        textAnchor="middle"
        className="font-mono text-[11px] font-bold fill-signal"
      >
        34
      </text>
      <text
        x="471"
        y="158"
        textAnchor="middle"
        className="font-mono text-[7px] fill-tarmac-foreground/80"
      >
        PSI OK
      </text>
      <text
        x="471"
        y="190"
        textAnchor="middle"
        className="font-mono text-[8px] font-bold uppercase fill-foreground"
      >
        BALANCED
      </text>

      {/* Hydraulic Trolley Jack Silhouette */}
      <g transform="translate(422, 274)">
        <rect x="8" y="22" width="70" height="14" rx="5" className="fill-primary" />
        <path d="M20 22L44 4L56 10L36 22H20Z" className="fill-signal" />
        <line x1="68" y1="24" x2="88" y2="-18" className="stroke-tarmac dark:stroke-slate-300" strokeWidth="4" strokeLinecap="round" />
        <circle cx="16" cy="37" r="6" className="fill-tarmac" />
        <circle cx="68" cy="37" r="6" className="fill-tarmac" />
      </g>

      {/* Bottom Floor Badge */}
      <rect
        x="220"
        y="324"
        width="200"
        height="24"
        rx="12"
        className="fill-card stroke-border"
      />
      <text
        x="320"
        y="340"
        textAnchor="middle"
        className="font-mono text-[10px] font-bold uppercase fill-foreground"
      >
        HOME • WORK • ROADSIDE
      </text>
    </svg>
  )
}
