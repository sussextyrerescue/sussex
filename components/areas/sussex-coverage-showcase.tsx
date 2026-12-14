"use client"

import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import {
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
import { SussexRouteMapSvg } from "@/components/vectors/sussex-route-map-svg"
import { sussexAreas } from "@/lib/data/areas"
import { buildWhatsappUrl, siteConfig } from "@/lib/site-config"

/**
 * Interactive Sussex route map synced with clickable town hubs (no postcodes).
 */
export function SussexCoverageShowcase() {
  const [selectedTownId, setSelectedTownId] = React.useState("worthing")

  const activeArea =
    sussexAreas.find((a) => a.id === selectedTownId) ?? sussexAreas[0]

  return (
    <section className="bg-background py-14 sm:py-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:px-8">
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

        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SussexRouteMapSvg
              selectedTownId={activeArea.id}
              onSelectTown={setSelectedTownId}
            />
          </div>

          <Card className="border-border/80 shadow-sm lg:col-span-5">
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
