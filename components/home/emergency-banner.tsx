import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  ArrowRight01Icon,
  Call02Icon,
  WhatsappIcon,
} from "@hugeicons/core-free-icons"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TyreTreadPattern } from "@/components/vectors/tyre-tread-pattern"
import { siteConfig } from "@/lib/site-config"

/**
 * High-contrast Tarmac 24/7 direct fitter banner across pages.
 */
export function EmergencyBanner() {
  return (
    <section className="relative overflow-hidden bg-tarmac py-14 text-tarmac-foreground sm:py-16">
      <TyreTreadPattern opacity={0.07} className="text-white" />

      <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
        <div className="flex max-w-2xl flex-col gap-3">
          <Badge className="bg-signal font-mono text-xs font-bold tracking-wider text-signal-foreground uppercase">
            Open 24/7 • Based in Worthing, West Sussex
          </Badge>
          <h2 className="font-heading text-2xl font-bold leading-snug tracking-tight sm:text-3xl">
            Need a Tyre Fitted or Repaired Today in Sussex?
          </h2>
          <p className="text-sm leading-relaxed text-tarmac-foreground/80 sm:text-base">
            Call or WhatsApp {siteConfig.phoneDisplay} directly — send a quick
            photo of your tyre size and your location for an immediate, honest
            quote from our Worthing mobile tyre fitter.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            size="lg"
            className="h-11 bg-signal px-5 font-mono text-sm font-bold text-signal-foreground hover:bg-signal/90"
            render={<a href={siteConfig.phoneHref} />}
            nativeButton={false}
          >
            <HugeiconsIcon icon={Call02Icon} data-icon="inline-start" />
            {siteConfig.phoneDisplay}
          </Button>
          <Button
            size="lg"
            className="h-11 bg-whatsapp px-5 font-semibold text-whatsapp-foreground hover:bg-whatsapp/90"
            render={
              <a
                href={siteConfig.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
            nativeButton={false}
          >
            <HugeiconsIcon icon={WhatsappIcon} data-icon="inline-start" />
            WhatsApp Quote
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="h-11 border-white/25 bg-transparent px-5 text-tarmac-foreground hover:bg-white/10 hover:text-tarmac-foreground"
            render={<Link href="/contact" />}
            nativeButton={false}
          >
            Location &amp; Contact
            <HugeiconsIcon icon={ArrowRight01Icon} data-icon="inline-end" />
          </Button>
        </div>
      </div>
    </section>
  )
}
