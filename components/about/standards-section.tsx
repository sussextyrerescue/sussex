import { HugeiconsIcon } from "@hugeicons/react"
import {
  CheckmarkCircle02Icon,
  ShieldCheck,
} from "@hugeicons/core-free-icons"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const standards = [
  {
    badge: "BSAU159",
    title: "British Standard Repairs",
    description:
      "Every safe puncture repair uses a proper BSAU159 internal mushroom plug-patch — never temporary external string plugs.",
  },
  {
    badge: "Balanced",
    title: "Digital Wheel Balancing",
    description:
      "Every fitted wheel is digitally balanced on board so your steering stays smooth at town and motorway speeds.",
  },
  {
    badge: "Torqued",
    title: "Calibrated Wheel Torque",
    description:
      "Wheel nuts and bolts are hand-torqued to your vehicle's exact setting, with alloy protection sleeves used throughout.",
  },
  {
    badge: "Clean Finish",
    title: "Old Tyres Taken Away",
    description:
      "Worn or damaged tyres are removed cleanly from your driveway or roadside for responsible UK recycling.",
  },
]

/**
 * Workmanship, safety, and clean-fitting standards grid for /about.
 */
export function StandardsSection() {
  return (
    <section className="bg-background py-14 sm:py-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 text-center md:mx-auto md:max-w-2xl">
          <span className="font-mono text-xs font-semibold tracking-widest text-primary uppercase">
            How Every Tyre Is Fitted
          </span>
          <h2 className="font-heading text-3xl font-extrabold tracking-tight uppercase sm:text-4xl">
            Careful Workmanship on Every Callout
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {standards.map((item) => (
            <Card key={item.badge} className="border-border/80">
              <CardHeader className="gap-2">
                <div className="flex items-center justify-between gap-2">
                  <Badge className="bg-accent font-mono text-xs font-bold text-accent-foreground">
                    {item.badge}
                  </Badge>
                  <HugeiconsIcon
                    icon={ShieldCheck}
                    className="size-5 text-primary"
                  />
                </div>
                <CardTitle className="font-heading text-xl font-bold tracking-tight uppercase">
                  {item.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <CardDescription className="leading-relaxed">
                  {item.description}
                </CardDescription>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                  <HugeiconsIcon
                    icon={CheckmarkCircle02Icon}
                    className="size-3.5"
                  />
                  Included as Standard
                </span>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
