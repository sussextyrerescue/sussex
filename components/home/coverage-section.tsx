"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  ArrowRight01Icon,
  Call02Icon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  WhatsappIcon,
} from "@hugeicons/core-free-icons"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { sussexAreas } from "@/lib/data/areas"
import { buildWhatsappUrl, siteConfig } from "@/lib/site-config"

/**
 * Real-life tyre fitting 2x2 photo showcase paired with interactive Sussex town selector (no postcodes).
 */
export function CoverageSection() {
  const [selectedTownId, setSelectedTownId] = React.useState("worthing")
  const activeArea =
    sussexAreas.find((a) => a.id === selectedTownId) ?? sussexAreas[0]

  const coverageCards = [
    {
      src: "/images/mobile-tyre-van-hero.jpg",
      alt: "Sussex Rapid Tyre Rescue mobile van attending a roadside and driveway callout",
      title: `${activeArea.shortName} Coverage`,
      subtitle: `${activeArea.avgEta} average arrival`,
    },
    {
      src: "/images/tyre-mounting.jpg",
      alt: "Technician mounting a car tyre onto an alloy rim",
      title: "Home, Work & Roadside",
      subtitle: "Fitted cleanly at your car",
    },
    {
      src: "/images/puncture-repair.jpg",
      alt: "Technician repairing a car tyre puncture",
      title: "Safe Puncture Repairs",
      subtitle: "Checked & repaired on-site",
    },
    {
      src: "/images/wheel-balancing.jpg",
      alt: "Wheel balancing and alignment inspection on car alloy",
      title: "Precision Wheel Balancing",
      subtitle: "All vehicles across Sussex",
    },
  ]

  return (
    <section className="bg-background py-16 sm:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="flex max-w-2xl flex-col gap-2">
            <span className="font-mono text-xs font-semibold tracking-widest text-primary uppercase">
              East &amp; West Sussex Coverage
            </span>
            <h2 className="font-heading text-2xl font-bold leading-snug tracking-tight sm:text-3xl">
              Tap a Sussex Town to Check Routes &amp; Arrival Times
            </h2>
            <p className="text-base text-muted-foreground">
              {siteConfig.location.baseSummary} — serving Worthing, Brighton,
              Littlehampton, Horsham, and wider East &amp; West Sussex.
            </p>
          </div>
          <Button
            variant="outline"
            render={<Link href="/areas" />}
            nativeButton={false}
          >
            All Sussex Areas &amp; Map
            <HugeiconsIcon icon={ArrowRight01Icon} data-icon="inline-end" />
          </Button>
        </div>

        {/* Town Quick Pills */}
        <div className="flex flex-wrap gap-2">
          {sussexAreas.map((area) => {
            const active = area.id === activeArea.id
            return (
              <Button
                key={area.id}
                type="button"
                size="sm"
                variant={active ? "default" : "outline"}
                onClick={() => setSelectedTownId(area.id)}
              >
                {area.shortName}
              </Button>
            )
          })}
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-12">
          {/* Balanced 2x2 Real-Life Tyre Technician Photo Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {coverageCards.map((card) => (
              <div
                key={card.title}
                className="overflow-hidden rounded-2xl border bg-card shadow-2xs"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                  <Image
                    src={card.src}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 28vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col gap-0.5 border-t px-4 py-3">
                  <span className="font-heading text-sm font-bold tracking-tight text-foreground">
                    {card.title}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {card.subtitle}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <Card className="justify-between border-border/80 lg:col-span-5">
            <CardHeader className="border-b pb-4">
              <div className="flex items-center justify-between gap-2">
                <Badge variant="secondary" className="font-mono text-xs">
                  {activeArea.county}
                </Badge>
                <Badge className="bg-signal font-mono text-xs font-bold text-signal-foreground">
                  <HugeiconsIcon icon={Clock01Icon} data-icon="inline-start" />
                  {activeArea.avgEta} ETA
                </Badge>
              </div>
              <CardTitle className="font-heading text-xl font-bold tracking-tight">
                {activeArea.name}
              </CardTitle>
              <CardDescription className="leading-relaxed">
                {activeArea.summary}
              </CardDescription>
            </CardHeader>

            <CardContent className="flex flex-col gap-3 pt-4">
              <span className="font-mono text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                Where We Fit
              </span>
              <ul className="flex flex-col gap-2 text-xs text-foreground/85">
                {[
                  "Home driveways & residential streets",
                  "Workplace & commercial car parks",
                  "24/7 roadside emergency breakdowns",
                ].map((spot) => (
                  <li key={spot} className="inline-flex items-center gap-2">
                    <HugeiconsIcon
                      icon={CheckmarkCircle02Icon}
                      className="size-3.5 shrink-0 text-primary"
                    />
                    <span>{spot}</span>
                  </li>
                ))}
              </ul>
            </CardContent>

            <CardFooter className="grid grid-cols-2 gap-2.5 border-t pt-4">
              <Button
                className="w-full font-mono font-semibold"
                render={<a href={siteConfig.phoneHref} />}
                nativeButton={false}
              >
                <HugeiconsIcon icon={Call02Icon} data-icon="inline-start" />
                Call Now
              </Button>
              <Button
                className="w-full bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90"
                render={
                  <a
                    href={buildWhatsappUrl(
                      `Hi, I need a mobile tyre fitter in ${activeArea.name}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
                nativeButton={false}
              >
                <HugeiconsIcon icon={WhatsappIcon} data-icon="inline-start" />
                WhatsApp
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </section>
  )
}
