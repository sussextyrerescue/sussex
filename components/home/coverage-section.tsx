"use client"

import * as React from "react"
import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  ArrowRight01Icon,
  Clock01Icon,
  Location01Icon,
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
import { SussexRouteMapSvg } from "@/components/vectors/sussex-route-map-svg"
import { UkRoadSignBadge } from "@/components/vectors/uk-road-sign-badge"
import { sussexAreas } from "@/lib/data/areas"

/**
 * Interactive Sussex A27 / A23 route map and live town dispatch selector.
 */
export function CoverageSection() {
  const [selectedTownId, setSelectedTownId] = React.useState("worthing")
  const activeArea =
    sussexAreas.find((a) => a.id === selectedTownId) ?? sussexAreas[0]

  return (
    <section className="bg-background py-16 sm:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="flex max-w-2xl flex-col gap-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
              East &amp; West Sussex Network
            </span>
            <h2 className="font-heading text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">
              Tap a Sussex Hub to Check Coverage &amp; Arrival Times
            </h2>
            <p className="text-base text-muted-foreground">
              Stationed along the A27 coastal route and A23 Gatwick corridor for
              rapid response to homes, business parks, and roadside verges.
            </p>
          </div>
          <Button
            variant="outline"
            render={<Link href="/areas" />}
            nativeButton={false}
          >
            All Sussex Postcodes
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
          <div className="lg:col-span-7">
            <SussexRouteMapSvg
              selectedTownId={activeArea.id}
              onSelectTown={setSelectedTownId}
            />
          </div>

          <Card className="border-border/80 lg:col-span-5">
            <CardHeader className="border-b pb-4">
              <div className="flex items-center justify-between gap-2">
                <Badge variant="secondary" className="font-mono text-xs">
                  {activeArea.county}
                </Badge>
                <Badge className="bg-signal text-signal-foreground font-mono text-xs font-bold">
                  <HugeiconsIcon icon={Clock01Icon} data-icon="inline-start" />
                  {activeArea.avgEta} ETA
                </Badge>
              </div>
              <CardTitle className="font-heading text-2xl font-bold uppercase tracking-tight">
                {activeArea.name}
              </CardTitle>
              <CardDescription className="leading-relaxed">
                {activeArea.summary}
              </CardDescription>
            </CardHeader>

            <CardContent className="flex flex-col gap-4 pt-4">
              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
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
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Primary Road Corridors
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {activeArea.corridors.map((road) => (
                    <UkRoadSignBadge key={road} road={road} />
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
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

            <CardFooter className="border-t pt-4">
              <Button
                className="w-full"
                render={<Link href={`/contact?postcode=${activeArea.postcodes[0]}`} />}
                nativeButton={false}
              >
                Book Mobile Fitter in {activeArea.shortName}
                <HugeiconsIcon icon={ArrowRight01Icon} data-icon="inline-end" />
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </section>
  )
}
