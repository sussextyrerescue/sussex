import Image from "next/image"
import { HugeiconsIcon } from "@hugeicons/react"
import { Wrench01Icon } from "@hugeicons/core-free-icons"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const vanGear = [
  {
    code: "01",
    title: "Computerised Spin Balancer",
    detail:
      "Every fitted wheel is digitally balanced inside the van to eliminate steering wheel vibration at motorway speeds.",
  },
  {
    code: "02",
    title: "Alloy-Safe Bead & Rim Protection",
    detail:
      "Nylon-sheathed mounting heads protect diamond-cut, painted, and oversized EV alloys from lever marks.",
  },
  {
    code: "03",
    title: "Master Locking Nut Extraction",
    detail:
      "Specialist non-destructive extraction kits safely remove missing-key or rounded locking wheel bolts on-site.",
  },
  {
    code: "04",
    title: "Wireless TPMS Diagnostics",
    detail:
      "Full sensor cloning, valve stem rebuilds, and ECU dashboard warning resets completed at your kerbside.",
  },
]

/**
 * Inside-the-van mobile workshop capabilities showcase with real mobile van photography.
 */
export function VanEquipmentSection() {
  return (
    <section className="border-y bg-secondary/45 py-14 sm:py-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 md:max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
            Workshop On Wheels
          </span>
          <h2 className="font-heading text-2xl font-bold leading-snug tracking-tight sm:text-3xl">
            Everything Inside Our Sussex Mobile Fitting Vans
          </h2>
          <p className="text-base text-muted-foreground">
            We do not cut corners with basic roadside jacks — every unit is a
            full self-powered tyre workshop.
          </p>
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-12">
          <Card className="overflow-hidden border-border/80 bg-card p-5 lg:col-span-6">
            <CardContent className="flex flex-col gap-3 p-0">
              <div className="flex items-center justify-between gap-2">
                <Badge className="bg-signal font-mono text-xs font-bold text-signal-foreground">
                  <HugeiconsIcon icon={Wrench01Icon} data-icon="inline-start" />
                  Self-Powered Unit
                </Badge>
                <span className="font-mono text-xs text-muted-foreground">
                  30–45 Min Dispatch
                </span>
              </div>
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-muted">
                <Image
                  src="/images/mobile-tyre-van-workshop.jpg"
                  alt="Mobile tyre workshop van stocked with tyres, wheel balancer, and impact tools"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {vanGear.map((item) => (
              <Card key={item.code} className="border-border/80">
                <CardHeader className="gap-1.5 pb-2">
                  <span className="font-mono text-xs font-bold text-primary">
                    SPEC {item.code}
                  </span>
                  <CardTitle className="font-heading text-lg font-bold uppercase">
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="leading-relaxed">
                    {item.detail}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
