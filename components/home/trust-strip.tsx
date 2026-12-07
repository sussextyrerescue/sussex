import { HugeiconsIcon } from "@hugeicons/react"
import {
  Call02Icon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  Location01Icon,
} from "@hugeicons/core-free-icons"
import { siteConfig } from "@/lib/site-config"

const trustItems = [
  {
    icon: Clock01Icon,
    value: "Open 24/7",
    label: "Day & Night Rescue",
    detail: "Including weekends & bank holidays",
  },
  {
    icon: Call02Icon,
    value: siteConfig.phoneDisplay,
    label: "Direct Fitter Line",
    detail: "Call or WhatsApp straight to the fitter",
  },
  {
    icon: CheckmarkCircle02Icon,
    value: "All-Inclusive",
    label: "Upfront Tyre Quotes",
    detail: "Fitting, balancing & new valve included",
  },
  {
    icon: Location01Icon,
    value: siteConfig.address.postcode,
    label: "Goring-by-Sea Base",
    detail: "Serving Worthing, Brighton & Sussex",
  },
]

/**
 * Honest 4-column local tyre shop trust strip displayed below the hero.
 */
export function TrustStrip() {
  return (
    <section
      aria-label="Sussex Rapid Mobile Tyre Rescue key highlights"
      className="border-b bg-card"
    >
      <div className="mx-auto grid max-w-7xl divide-y sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
        {trustItems.map((item) => (
          <div
            key={item.label}
            className="flex items-center gap-4 px-6 py-6 sm:py-7"
          >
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
        ))}
      </div>
    </section>
  )
}
