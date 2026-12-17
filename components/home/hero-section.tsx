import Image from "next/image"
import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  ArrowRight01Icon,
  Call02Icon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  Location01Icon,
  StarIcon,
  WhatsappIcon,
} from "@hugeicons/core-free-icons"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { TyreTreadPattern } from "@/components/vectors/tyre-tread-pattern"
import { siteConfig } from "@/lib/site-config"

const heroHighlights = [
  "30–45 min rapid arrival across Sussex",
  "Speak straight to the local fitter — no call centre",
  "New tyres, puncture repairs & locking nut removal",
  "Wheel balancing & new rubber valve included",
]

/**
 * Editorial hero featuring our Sussex Rapid Tyre Rescue mobile van, arrival ETA in minutes, and customer reviews highlight.
 */
export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b bg-gradient-to-b from-secondary/70 via-background to-background">
      <TyreTreadPattern opacity={0.045} />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
        {/* Left: Pitch, Customer Reviews Pill & Direct 24/7 Actions */}
        <div className="flex flex-col gap-6 lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="bg-signal px-3 py-1 font-mono text-xs font-bold tracking-wider text-signal-foreground uppercase">
              Open 24/7 • 30–45 Min Arrival
            </Badge>
            <Badge
              variant="outline"
              className="gap-1.5 bg-background/85 px-2.5 py-1 font-mono text-xs"
            >
              <HugeiconsIcon icon={Location01Icon} className="text-primary" />
              {siteConfig.location.baseSummary}
            </Badge>
          </div>

          <div className="flex flex-col gap-3">
            <h1 className="font-heading text-3xl font-extrabold leading-[1.12] tracking-tight text-foreground sm:text-4xl lg:text-[2.65rem]">
              24/7 Mobile Tyre Fitting{" "}
              <span className="text-primary">Across Sussex</span> — Straight to
              Your Car
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Flat tyre at home, work, or stuck on the roadside? Based in
              Worthing, West Sussex, our fully equipped mobile tyre van arrives
              within 30–45 mins for new tyres, puncture repairs, and wheel
              balancing — day or night.
            </p>
          </div>

          {/* Visible Customer Reviews Rating Pill in Hero */}
          <Link
            href="#reviews"
            className="group inline-flex w-fit flex-wrap items-center gap-2.5 rounded-2xl border bg-card px-3.5 py-2 shadow-2xs transition-colors hover:border-primary/40 hover:bg-accent/50"
          >
            <span className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <HugeiconsIcon
                  key={i}
                  icon={StarIcon}
                  className="size-4 fill-signal text-signal"
                />
              ))}
            </span>
            <span className="font-mono text-xs font-bold text-foreground">
              4.9 / 5 Customer Reviews
            </span>
            <span className="text-xs font-medium text-primary group-hover:underline">
              Read driver feedback →
            </span>
          </Link>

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

        {/* Right: Sussex Rapid Tyre Rescue Mobile Van Hero Showcase */}
        <div className="lg:col-span-6">
          <Card className="overflow-hidden border-border/80 bg-card/95 p-0 shadow-lg">
            <CardContent className="flex flex-col gap-2.5 p-3 sm:p-4">
              {/* Primary Mobile Workshop Van Photo */}
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-muted">
                <Image
                  src="/images/mobile-tyre-van-hero.jpg"
                  alt="Sussex Rapid Tyre Rescue mobile tyre workshop van fitting a tyre on a driveway"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                <div className="absolute inset-x-4 bottom-3.5 flex flex-wrap items-center justify-between gap-2 text-white">
                  <span className="font-heading text-sm font-semibold tracking-tight sm:text-base">
                    Fully Equipped Mobile Tyre Van at Your Door
                  </span>
                  <Badge className="bg-signal font-mono text-[10px] font-bold text-signal-foreground uppercase">
                    30–45 Min ETA
                  </Badge>
                </div>
              </div>

              {/* Supporting Tyre Fitting & Roadside Photos */}
              <div className="grid grid-cols-2 gap-2.5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
                  <Image
                    src="/images/tyre-mounting.jpg"
                    alt="Technician mounting a new car tyre onto an alloy rim"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <span className="absolute bottom-2.5 left-3 font-mono text-[11px] font-semibold text-white">
                    On-Board Balancing
                  </span>
                </div>

                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
                  <Image
                    src="/images/puncture-repair.jpg"
                    alt="Safe BSAU159 tyre puncture repair and tread check"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <span className="absolute bottom-2.5 left-3 font-mono text-[11px] font-semibold text-white">
                    24/7 Roadside Rescue
                  </span>
                </div>
              </div>
            </CardContent>

            <CardFooter className="flex flex-wrap items-center justify-between gap-2 border-t bg-muted/40 px-5 py-3 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                <HugeiconsIcon
                  icon={Clock01Icon}
                  className="size-3.5 text-primary"
                />
                {siteConfig.hours.standard} • Avg. 30–45 Min
              </span>
              <a
                href={siteConfig.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono font-semibold text-whatsapp hover:underline"
              >
                <HugeiconsIcon icon={WhatsappIcon} className="size-3.5" />
                WhatsApp: {siteConfig.whatsappDisplay}
              </a>
            </CardFooter>
          </Card>
        </div>
      </div>
    </section>
  )
}
