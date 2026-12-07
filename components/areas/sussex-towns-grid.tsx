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
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { UkRoadSignBadge } from "@/components/vectors/uk-road-sign-badge"
import { sussexAreas } from "@/lib/data/areas"

type CountyFilter = "all" | "East Sussex" | "West Sussex"

/**
 * Filterable grid of all East & West Sussex mobile tyre fitting hubs.
 */
export function SussexTownsGrid() {
  const [county, setCounty] = React.useState<CountyFilter>("all")

  const filteredAreas = React.useMemo(() => {
    if (county === "all") return sussexAreas
    return sussexAreas.filter((area) => area.county === county)
  }, [county])

  return (
    <section className="border-y bg-secondary/45 py-14 sm:py-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
              Sussex Town Directory
            </span>
            <h2 className="font-heading text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">
              Towns &amp; Postcode Districts We Serve
            </h2>
          </div>

          <ToggleGroup
            variant="outline"
            value={[county]}
            onValueChange={(vals) => {
              const next = vals[vals.length - 1] as CountyFilter | undefined
              if (next) setCounty(next)
            }}
            className="bg-card p-1 rounded-2xl"
          >
            <ToggleGroupItem value="all">All Sussex</ToggleGroupItem>
            <ToggleGroupItem value="East Sussex">East Sussex</ToggleGroupItem>
            <ToggleGroupItem value="West Sussex">West Sussex</ToggleGroupItem>
          </ToggleGroup>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredAreas.map((area) => (
            <Card key={area.id} className="justify-between border-border/80">
              <CardHeader className="gap-2">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="secondary" className="font-mono text-[11px]">
                    {area.county}
                  </Badge>
                  <Badge className="bg-signal text-signal-foreground font-mono text-[11px] font-bold">
                    <HugeiconsIcon icon={Clock01Icon} data-icon="inline-start" />
                    {area.avgEta}
                  </Badge>
                </div>
                <CardTitle className="font-heading text-xl font-bold uppercase tracking-tight">
                  {area.name}
                </CardTitle>
                <CardDescription className="leading-relaxed">
                  {area.summary}
                </CardDescription>
              </CardHeader>

              <CardContent className="flex flex-col gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {area.postcodes.map((pc) => (
                    <Badge key={pc} variant="outline" className="font-mono text-xs">
                      {pc}
                    </Badge>
                  ))}
                  {area.corridors.map((road) => (
                    <UkRoadSignBadge key={road} road={road} />
                  ))}
                </div>

                <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
                  {area.landmarks.map((lm) => (
                    <span key={lm} className="inline-flex items-center gap-1">
                      <HugeiconsIcon
                        icon={Location01Icon}
                        className="size-3 text-primary"
                      />
                      {lm}
                    </span>
                  ))}
                </div>
              </CardContent>

              <CardFooter className="border-t pt-4">
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full justify-between text-primary hover:text-primary"
                  render={<Link href={`/contact?postcode=${area.postcodes[0]}`} />}
                  nativeButton={false}
                >
                  <span>Book Mobile Fitter in {area.shortName}</span>
                  <HugeiconsIcon icon={ArrowRight01Icon} data-icon="inline-end" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
