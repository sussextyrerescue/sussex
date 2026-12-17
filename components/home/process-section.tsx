import Image from "next/image"
import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  ArrowRight01Icon,
  ShieldCheck,
  Wrench01Icon,
} from "@hugeicons/core-free-icons"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { siteConfig } from "@/lib/site-config"

const fittingSteps = [
  {
    step: "01",
    title: "Call or WhatsApp Your Tyre Size",
    description:
      `Message or call ${siteConfig.phoneDisplay} with your town/location, reg plate, or a quick photo of your tyre sidewall.`,
  },
  {
    step: "02",
    title: "Agree an Upfront All-In Price",
    description:
      "Pick from budget, mid-range, or premium brands. Your quote already covers fitting, balancing, a new valve, and old tyre disposal.",
  },
  {
    step: "03",
    title: "Van Arrives in 30–45 Mins",
    description:
      "Dispatched directly from Worthing to your home driveway, workplace car park, or roadside location.",
  },
  {
    step: "04",
    title: "Fitted, Balanced & Road-Ready",
    description:
      "Wheel is spin-balanced on board, torqued accurately to car spec, and checked before you pay by card, cash, or transfer.",
  },
]

/**
 * 4-step local mobile fitting workflow paired with real mobile workshop van photography.
 */
export function ProcessSection() {
  return (
    <section className="border-y bg-secondary/50 py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="flex flex-col gap-5 lg:col-span-6">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-xs font-semibold tracking-widest text-primary uppercase">
              Simple 4-Step Process
            </span>
            <h2 className="font-heading text-2xl font-bold leading-snug tracking-tight sm:text-3xl">
              From WhatsApp or Call to Back on the Road
            </h2>
          </div>

          <Card className="overflow-hidden border-border/80 bg-card p-5 shadow-sm">
            <CardContent className="flex flex-col gap-4 p-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge variant="secondary" className="font-mono text-xs">
                  <HugeiconsIcon icon={Wrench01Icon} data-icon="inline-start" />
                  Digital Wheel Balancer
                </Badge>
                <Badge className="bg-signal font-mono text-xs font-bold text-signal-foreground">
                  <HugeiconsIcon icon={ShieldCheck} data-icon="inline-start" />
                  Torque Calibrated
                </Badge>
              </div>
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-muted">
                <Image
                  src="/images/mobile-tyre-van-workshop.jpg"
                  alt="Mobile tyre fitting workshop van with tyre racks and wheel balancing equipment"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="grid grid-cols-3 gap-3 border-t pt-4 text-center">
                <div>
                  <p className="font-heading text-xl font-bold text-foreground">
                    30–45 Min
                  </p>
                  <p className="text-xs text-muted-foreground">Avg. Arrival</p>
                </div>
                <div>
                  <p className="font-heading text-xl font-bold text-primary">
                    Open 24/7
                  </p>
                  <p className="text-xs text-muted-foreground">Day &amp; Night</p>
                </div>
                <div>
                  <p className="font-heading text-xl font-bold text-foreground">
                    Worthing
                  </p>
                  <p className="text-xs text-muted-foreground">Sussex Base</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-6">
          {fittingSteps.map((item) => (
            <div
              key={item.step}
              className="flex items-start gap-4 rounded-2xl border bg-card p-5 shadow-2xs"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-tarmac font-mono text-sm font-bold text-signal">
                {item.step}
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="font-heading text-base font-bold tracking-tight">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </div>
          ))}

          <div className="pt-2">
            <Button
              size="lg"
              render={<Link href="/contact" />}
              nativeButton={false}
            >
              Get in Touch or Send Tyre Details
              <HugeiconsIcon icon={ArrowRight01Icon} data-icon="inline-end" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
