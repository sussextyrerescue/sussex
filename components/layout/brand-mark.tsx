import Link from "next/link"
import { cn } from "@/lib/utils"

interface BrandMarkProps {
  className?: string
  inverted?: boolean
}

/**
 * Custom geometric tyre & Sussex Rapid Rescue emblem.
 */
export function BrandMark({ className, inverted = false }: BrandMarkProps) {
  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-center gap-2.5 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className
      )}
    >
      <span className="relative flex size-10 shrink-0 items-center justify-center rounded-xl bg-tarmac text-tarmac-foreground shadow-sm ring-1 ring-border/20 transition-transform duration-200 group-hover:scale-[1.03]">
        <svg
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
          className="size-7"
        >
          <circle
            cx="20"
            cy="20"
            r="16"
            stroke="currentColor"
            strokeWidth="4.5"
            strokeDasharray="5 2.5"
          />
          <circle
            cx="20"
            cy="20"
            r="10.5"
            className="stroke-primary"
            strokeWidth="2.5"
          />
          <path
            d="M20 9.5V20M20 20L29.5 16.5M20 20L26 28.5M20 20L14 28.5M20 20L10.5 16.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <circle cx="20" cy="20" r="3.2" className="fill-signal" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-heading text-base font-bold tracking-tight uppercase sm:text-lg",
            inverted ? "text-tarmac-foreground" : "text-foreground"
          )}
        >
          Sussex Rapid <span className="text-primary">Tyre Rescue</span>
        </span>
        <span
          className={cn(
            "font-mono text-[10px] font-medium tracking-wider uppercase",
            inverted ? "text-tarmac-foreground/70" : "text-muted-foreground"
          )}
        >
          24/7 Mobile Tyre Fitter • BN12
        </span>
      </span>
    </Link>
  )
}
