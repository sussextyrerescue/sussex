import type { Metadata } from "next"
import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import { Call02Icon, WhatsappIcon } from "@hugeicons/core-free-icons"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { EmergencyBanner } from "@/components/home/emergency-banner"
import { PricingTransparency } from "@/components/services/pricing-transparency"
import { ServiceCatalog } from "@/components/services/service-catalog"
import { ServiceFaqs } from "@/components/services/service-faqs"
import { TyreSizeDecoder } from "@/components/services/tyre-size-decoder"
import { TyreTreadPattern } from "@/components/vectors/tyre-tread-pattern"
import { siteConfig } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Mobile Tyre Services & Pricing",
  description:
    "24/7 emergency mobile tyre fitting, BSAU159 puncture repairs, locking wheel nut extraction, TPMS sensor resets, and EV/fleet tyre services across Sussex.",
}

export default function ServicesPage() {
  return (
    <>
      {/* Services Hero Banner */}
      <section className="relative overflow-hidden border-b bg-secondary/50 py-14 sm:py-16">
        <TyreTreadPattern opacity={0.04} />
        <div className="relative mx-auto flex max-w-7xl flex-col gap-5 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="bg-signal text-signal-foreground font-mono text-xs font-bold uppercase">
              All-Inclusive Mobile Services
            </Badge>
            <Badge variant="outline" className="bg-background font-mono text-xs">
              Zero Call-Out Fee
            </Badge>
          </div>
          <h1 className="max-w-3xl font-heading text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl">
            Professional Mobile Tyre Services Delivered Across Sussex
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Whether you need an urgent A27 roadside replacement, a BSAU159
            puncture repair on your driveway, or locking wheel nut removal, our
            self-contained vans bring the full tyre depot to you.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button
              size="lg"
              className="font-mono font-bold"
              render={<a href={siteConfig.phoneHref} />}
              nativeButton={false}
            >
              <HugeiconsIcon icon={Call02Icon} data-icon="inline-start" />
              Call {siteConfig.phoneDisplay}
            </Button>
            <Button
              size="lg"
              className="bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90"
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
              WhatsApp Photo Quote
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-background"
              render={<Link href="/contact" />}
              nativeButton={false}
            >
              Book Online Slot
            </Button>
          </div>
        </div>
      </section>

      <ServiceCatalog />
      <TyreSizeDecoder />
      <PricingTransparency />
      <ServiceFaqs />
      <EmergencyBanner />
    </>
  )
}
