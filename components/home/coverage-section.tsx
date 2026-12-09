"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  ArrowRight01Icon,
  Call02Icon,
  Clock01Icon,
  Location01Icon,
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
import { UkRoadSignBadge } from "@/components/vectors/uk-road-sign-badge"
import { sussexAreas } from "@/lib/data/areas"
import { buildWhatsappUrl, siteConfig } from "@/lib/site-config"

/**
 * Real-life Sussex coastal & mobile tyre fitting 2x2 showcase paired with interactive town selector.
 */
export function CoverageSection() {
  const [selectedTownId, setSelectedTownId] = React.useState("worthing")
  const activeArea =
    sussexAreas.find((a) => a.id === selectedTownId) ?? sussexAreas[0]

  const coverageCards = [
    {
      src: "https://images.unsplash.com/photo-1758894494972-7e654df86fbe?auto=format&fit=crop&w=900&q=80",
      alt: "Sussex coastline and coastal towns covered 24/7",
      title: `${activeArea.shortName} Coverage`,
      subtitle: `${activeArea.avgEta} average arrival`,
    },
    {
      src: "https://images.unsplash.com/photo-1645445522156-9ac06bc7a767?auto=format&fit=crop&w=900&q=80",
      alt: "Mobile car tyre fitting at home, work, or roadside",
      title: "Home, Work & Roadside",
      subtitle: "Fitted cleanly at your car",
    },
    {
      src: "https://images.unsplash.com/photo-1671212041209-dd6ad053fd8d?auto=format&fit=crop&w=900&q=80",
      alt: "Car tyre and alloy wheel replacement",
      title: "Cars, 4x4s, Vans & EVs",
      subtitle: "Budget to premium brands",
    },
    {
      src: "https://images.unsplash.com/photo-1657779913243-6733f5d4961b?auto=format&fit=crop&w=900&q=80",
      alt: "Alloy wheel and brake inspection during tyre fitting",
      title: "A27, A259 & A23 Routes",
      subtitle: "24/7 emergency callout",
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
              Based in Goring-by-Sea (BN12 4NW) with fast access along the A259,
              A27, and A23 across coastal and inland Sussex.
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
          {/* Balanced 2x2 Real-Life Sussex & Tyre Photo Grid */}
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

            <CardContent className="flex flex-col gap-4 pt-4">
              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                  Postcodes Served
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {activeArea.postcodes.map((pc) => (
                    <Badge key={pc} variant="outline" className="font-mono">
                      {pc}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                  Primary Road Corridors
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {activeArea.corridors.map((road) => (
                    <UkRoadSignBadge key={road} road={road} />
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                  Frequent Dispatch Spots
                </span>
                <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-foreground/85">
                  {activeArea.landmarks.map((lm) => (
                    <span key={lm} className="inline-flex items-center gap-1">
                      <HugeiconsIcon
                        icon={Location01Icon}
                        className="size-3.5 text-primary"
                      />
                      {lm}
                    </span>
                  ))}
                </div>
              </div>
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
                      `Hi, I need a mobile tyre fitter in ${activeArea.name} (${activeArea.postcodes[0]}).`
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
