import { cn } from "@/lib/utils"

interface ServiceVanSvgProps {
  className?: string
}

/**
 * Crisp side-profile vector of a Sussex Mobile Tyres equipped workshop van.
 */
export function ServiceVanSvg({ className }: ServiceVanSvgProps) {
  return (
    <svg
      viewBox="0 0 560 280"
      fill="none"
      role="img"
      aria-label="Illustration of a Sussex Mobile Tyres workshop van fitted with computerised wheel balancing and tyre storage"
      className={cn("h-auto w-full select-none", className)}
    >
      {/* Subtle Road Base */}
      <rect
        x="24"
        y="236"
        width="512"
        height="18"
        rx="9"
        className="fill-tarmac/10 dark:fill-white/10"
      />
      <line
        x1="48"
        y1="245"
        x2="512"
        y2="245"
        stroke="currentColor"
        className="text-signal"
        strokeWidth="2.5"
        strokeDasharray="18 14"
        strokeLinecap="round"
      />

      {/* Amber Roof Light Bar */}
      <rect x="336" y="42" width="54" height="10" rx="5" className="fill-signal" />
      <rect x="348" y="40" width="30" height="4" rx="2" className="fill-primary" />

      {/* Main Van Chassis */}
      <path
        d="M66 64C66 56.268 72.268 50 80 50H364C380 50 396 58 408 72L446 116L486 128C496 131 502 140 502 150V204C502 210.627 496.627 216 490 216H78C71.3726 216 66 210.627 66 204V64Z"
        className="fill-card stroke-border"
        strokeWidth="2.5"
      />

      {/* Upper Cobalt Livery Band */}
      <path
        d="M68 64C68 57.3726 73.3726 52 80 52H362L364 114H68V64Z"
        className="fill-primary"
      />

      {/* High-Vis Signal Chevron Rear Stripe */}
      <path d="M68 114H126L104 214H68V114Z" className="fill-signal" />
      <path d="M92 114H110L88 214H70L92 114Z" className="fill-tarmac" />

      {/* Open Workshop Bay (Digital Balancer + Tyre Rack) */}
      <rect
        x="146"
        y="124"
        width="178"
        height="80"
        rx="8"
        className="fill-tarmac stroke-border"
        strokeWidth="2"
      />
      {/* Stacked Tyres Inside Van */}
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${158 + i * 24}, 148)`}>
          <rect width="18" height="46" rx="5" className="fill-white/15 stroke-white/30" />
          <line x1="4" y1="12" x2="14" y2="12" className="stroke-signal" strokeWidth="2" />
          <line x1="4" y1="24" x2="14" y2="24" className="stroke-signal" strokeWidth="2" />
          <line x1="4" y1="36" x2="14" y2="36" className="stroke-signal" strokeWidth="2" />
        </g>
      ))}
      {/* Computerised Wheel Balancer Unit */}
      <rect x="242" y="150" width="66" height="46" rx="6" className="fill-primary/25 stroke-primary" />
      <rect x="250" y="136" width="32" height="18" rx="3" className="fill-tarmac-foreground/90" />
      <rect x="254" y="140" width="24" height="10" rx="1.5" className="fill-primary" />
      <circle cx="290" cy="173" r="14" className="fill-tarmac stroke-signal" strokeWidth="3" />

      {/* Brand Wordmark on Side Panel */}
      <text
        x="86"
        y="84"
        className="font-heading text-[18px] font-bold tracking-wide uppercase fill-primary-foreground"
      >
        SUSSEX RAPID TYRE RESCUE
      </text>
      <text
        x="86"
        y="101"
        className="font-mono text-[10px] font-medium tracking-widest uppercase fill-signal"
      >
        24/7 • 07883 095002 • WORTHING
      </text>

      {/* Cab Window */}
      <path
        d="M374 68H396L432 114H374V68Z"
        className="fill-tarmac/85 stroke-border"
        strokeWidth="2"
      />

      {/* Headlight & Bumper */}
      <rect x="484" y="154" width="16" height="18" rx="4" className="fill-signal" />
      <rect x="478" y="190" width="28" height="18" rx="6" className="fill-tarmac" />
      <rect x="62" y="192" width="32" height="16" rx="5" className="fill-tarmac" />

      {/* Wheel Arches */}
      <circle cx="136" cy="212" r="42" className="fill-background" />
      <circle cx="422" cy="212" r="42" className="fill-background" />

      {/* Rear & Front Tyres */}
      {[136, 422].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="212" r="35" className="fill-tarmac stroke-border" strokeWidth="2" />
          <circle
            cx={cx}
            cy="212"
            r="22"
            className="fill-secondary stroke-primary"
            strokeWidth="3"
          />
          <circle cx={cx} cy="212" r="7" className="fill-signal" />
        </g>
      ))}
    </svg>
  )
}
