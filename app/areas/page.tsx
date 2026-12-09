import type { Metadata } from "next"
import { Badge } from "@/components/ui/badge"
import { BaseLocationMap } from "@/components/areas/base-location-map"
import { CorridorResponseTable } from "@/components/areas/corridor-response-table"
import { SussexCoverageShowcase } from "@/components/areas/sussex-coverage-showcase"
import { SussexTownsGrid } from "@/components/areas/sussex-towns-grid"
import { EmergencyBanner } from "@/components/home/emergency-banner"
import { TyreTreadPattern } from "@/components/vectors/tyre-tread-pattern"

export const metadata: Metadata = {
  title: "Areas We Cover Across Sussex",
  description:
    "24/7 mobile tyre fitting from Goring-by-Sea (BN12 4NW) across Worthing, Brighton & Hove, Littlehampton, Chichester, Horsham, Crawley, Lewes & Eastbourne.",
}

export default function AreasPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b bg-secondary/50 py-14 sm:py-16">
        <TyreTreadPattern opacity={0.04} />
        <div className="relative mx-auto flex max-w-7xl flex-col gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="bg-signal font-mono text-xs font-bold text-signal-foreground uppercase">
              East &amp; West Sussex Coverage
            </Badge>
            <Badge variant="outline" className="bg-background font-mono text-xs">
              Based in Goring-by-Sea • BN12 4NW
            </Badge>
          </div>
          <h1 className="max-w-3xl font-heading text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl">
            Where We Fit Tyres Across Sussex
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Tap any town on the interactive Sussex map below to check road
            routes and postcodes — or view our Goring-by-Sea base on Google Maps.
          </p>
        </div>
      </section>

      <SussexCoverageShowcase />
      <SussexTownsGrid />
      <CorridorResponseTable />
      <BaseLocationMap />
      <EmergencyBanner />
    </>
  )
}
