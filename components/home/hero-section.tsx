import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  ArrowRight01Icon,
  Call02Icon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  Location01Icon,
  WhatsappIcon,
} from "@hugeicons/core-free-icons"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
} from "@/components/ui/card"
import { TyreShopHeroSvg } from "@/components/vectors/tyre-shop-hero-svg"
import { TyreTreadPattern } from "@/components/vectors/tyre-tread-pattern"
import { UkRoadSignBadge } from "@/components/vectors/uk-road-sign-badge"
import { siteConfig } from "@/lib/site-config"

const heroHighlights = [
  "Speak straight to the local fitter — no call centre",
  "New tyres, puncture repairs & locking nut removal",
  "Wheel balancing & new rubber valve included",
  "Home driveway, workplace or roadside rescue",
]

/**
 * Bright editorial hero section showcasing authentic local tyre-shop vectors and direct 24/7 contact.
 */
export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b bg-gradient-to-b from-secondary/70 via-background to-background">
      <TyreTreadPattern opacity={0.045} />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
        {/* Left: Personal Local Tyre Specialist Pitch */}
        <div className="flex flex-col gap-6 lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge className="bg-signal px-3 py-1 font-mono text-xs font-bold tracking-wider text-signal-foreground uppercase">
              Open 24/7 • Mobile Tyre Rescue
            </Badge>
            <Badge
              variant="outline"
              className="gap-1.5 bg-background/85 px-2.5 py-1 font-mono text-xs"
            >
              <HugeiconsIcon icon={Location01Icon} className="text-primary" />
              Goring-by-Sea • {siteConfig.address.postcode}
            </Badge>
          </div>

          <div className="flex flex-col gap-3">
            <h1 className="font-heading text-4xl font-extrabold leading-[0.98] tracking-tight text-foreground uppercase sm:text-5xl lg:text-6xl">
              24/7 Mobile Tyre Fitting{" "}
              <span className="text-primary">Across Sussex</span> — Straight to
              Your Car
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Flat tyre at home, work, or stuck on the roadside? Based in
              Goring-by-Sea (West Sussex), I bring new tyres, puncture repairs,
              and wheel balancing directly to you — day or night.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-medium tracking-wider text-muted-foreground uppercase">
              Routes Covered:
            </span>
            {siteConfig.corridors.map((road) => (
              <UkRoadSignBadge key={road} road={road} />
            ))}
          </div>

          <ul className="grid gap-2.5 sm:grid-cols-2">
            {heroHighlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-sm font-medium text-foreground/90"
              >
                <HugeiconsIcon
                  icon={CheckmarkCircle02Icon}
                  className="mt-0.5 size-4 shrink-0 text-primary"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button
              size="lg"
              className="h-11 px-5 font-mono text-sm font-bold"
              render={<a href={siteConfig.phoneHref} />}
              nativeButton={false}
            >
              <HugeiconsIcon icon={Call02Icon} data-icon="inline-start" />
              Call {siteConfig.phoneDisplay}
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
              WhatsApp Photo
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="h-11 bg-background/85 px-5"
              render={<Link href="/services" />}
              nativeButton={false}
            >
              View Services
              <HugeiconsIcon icon={ArrowRight01Icon} data-icon="inline-end" />
            </Button>
          </div>
        </div>

        {/* Right: Authentic Tyre Shop Vector Showcase */}
        <div className="lg:col-span-6">
          <Card className="overflow-hidden border-border/80 bg-card/95 p-0 shadow-lg">
            <CardContent className="p-3 sm:p-4">
              <TyreShopHeroSvg />
            </CardContent>
            <CardFooter className="flex flex-wrap items-center justify-between gap-2 border-t bg-muted/40 px-5 py-3 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                <HugeiconsIcon
                  icon={Clock01Icon}
                  className="size-3.5 text-primary"
                />
                {siteConfig.hours.standard}
              </span>
              <a
                href={siteConfig.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono font-semibold text-whatsapp hover:underline"
              >
                <HugeiconsIcon icon={WhatsappIcon} className="size-3.5" />
                Send Tyre Size on WhatsApp: {siteConfig.whatsappDisplay}
              </a>
            </CardFooter>
          </Card>
        </div>
      </div>
    </section>
  )
}
