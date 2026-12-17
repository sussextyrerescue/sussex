import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  CheckmarkCircle02Icon,
  Clock01Icon,
  Location01Icon,
  StarIcon,
} from "@hugeicons/core-free-icons"
import { siteConfig } from "@/lib/site-config"

const trustItems = [
  {
    icon: Clock01Icon,
    value: "30–45 Min",
    label: "Rapid Arrival Time",
    detail: "Fast dispatch across Worthing & Sussex",
    href: undefined,
  },
  {
    icon: StarIcon,
    value: "4.9 / 5 ★",
    label: "Customer Reviews",
    detail: "Read verified local driver feedback ↓",
    href: "#reviews",
  },
  {
    icon: CheckmarkCircle02Icon,
    value: "Open 24/7",
    label: "Day & Night Rescue",
    detail: `Direct fitter line: ${siteConfig.phoneDisplay}`,
    href: siteConfig.phoneHref,
  },
  {
    icon: Location01Icon,
    value: "Worthing Base",
    label: "All-Inclusive Quotes",
    detail: "Fitting, balancing & valve included",
    href: undefined,
  },
]

/**
 * 4-column trust strip highlighting rapid arrival minutes, customer reviews, 24/7 line, and Worthing base.
 */
export function TrustStrip() {
  return (
    <section
      aria-label="Sussex Rapid Tyre Rescue key highlights"
      className="border-b bg-card"
    >
      <div className="mx-auto grid max-w-7xl divide-y sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
        {trustItems.map((item) => {
          const content = (
            <div className="flex items-center gap-4 px-6 py-6 transition-colors hover:bg-muted/40 sm:py-7">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-accent text-primary">
                <HugeiconsIcon icon={item.icon} className="size-6" />
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-heading text-2xl font-extrabold tracking-tight text-foreground">
                  {item.value}
                </span>
                <span className="text-xs font-semibold tracking-wide text-foreground/85 uppercase">
                  {item.label}
                </span>
                <span className="text-xs text-muted-foreground">
                  {item.detail}
                </span>
              </div>
            </div>
          )

          if (item.href?.startsWith("#")) {
            return (
              <Link key={item.label} href={item.href} className="block">
                {content}
              </Link>
            )
          }

          if (item.href) {
            return (
              <a key={item.label} href={item.href} className="block">
                {content}
              </a>
            )
          }

          return <div key={item.label}>{content}</div>
        })}
      </div>
    </section>
  )
}
