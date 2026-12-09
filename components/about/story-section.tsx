import Image from "next/image"
import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  ArrowRight01Icon,
  Call02Icon,
  CheckmarkCircle02Icon,
  Location01Icon,
} from "@hugeicons/core-free-icons"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { UkRoadSignBadge } from "@/components/vectors/uk-road-sign-badge"
import { siteConfig } from "@/lib/site-config"

const localCommitments = [
  "You speak directly to the mobile tyre fitter — never a national call centre",
  "Based right in Goring-by-Sea (BN12 4NW) for fast West & East Sussex callouts",
  "Honest puncture check first — I repair whenever safe before recommending a new tyre",
  "Clear, all-inclusive quote agreed upfront with balancing and new valve included",
]

/**
 * Authentic personal local tyre specialist story for /about with real-life photography.
 */
export function StorySection() {
  return (
    <section className="bg-background py-14 sm:py-16">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="flex flex-col gap-5 lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className="font-mono text-xs uppercase">
              Local Independent Fitter
            </Badge>
            <UkRoadSignBadge road="A27" />
            <UkRoadSignBadge road="A259" />
          </div>

          <h2 className="font-heading text-2xl font-bold leading-snug tracking-tight sm:text-3xl">
            Personal 1-on-1 Tyre Rescue — Straight From Goring-by-Sea
          </h2>

          <p className="text-base leading-relaxed text-muted-foreground">
            {siteConfig.name} is an independent local mobile tyre service run
            for drivers across Goring-by-Sea, Worthing, Brighton, Littlehampton,
            and Sussex. Instead of wasting hours at a busy tyre depot, you deal
            directly with one dedicated fitter who comes straight to your home,
            workplace, or roadside 24/7.
          </p>

          <ul className="flex flex-col gap-2.5">
            {localCommitments.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm font-medium text-foreground/90"
              >
                <HugeiconsIcon
                  icon={CheckmarkCircle02Icon}
                  className="mt-0.5 size-4 shrink-0 text-primary"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button
              size="lg"
              className="font-mono font-bold"
              render={<a href={siteConfig.phoneHref} />}
              nativeButton={false}
            >
              <HugeiconsIcon icon={Call02Icon} data-icon="inline-start" />
              Call {siteConfig.phoneDisplay}
            </Button>
            <Button
              size="lg"
              variant="outline"
              render={<Link href="/areas" />}
              nativeButton={false}
            >
              <HugeiconsIcon icon={Location01Icon} data-icon="inline-start" />
              Areas Covered
              <HugeiconsIcon icon={ArrowRight01Icon} data-icon="inline-end" />
            </Button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <Card className="overflow-hidden border-border/80 bg-secondary/40 p-4 sm:p-5">
            <CardContent className="flex flex-col gap-4 p-0">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-muted">
                <Image
                  src="https://images.unsplash.com/photo-1772657617701-edfa21ee009e?auto=format&fit=crop&w=1000&q=80"
                  alt="Performance car tyre and wheel rim close-up"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="grid grid-cols-3 gap-3 border-t pt-4 text-center">
                <div>
                  <p className="font-heading text-2xl font-extrabold text-primary">
                    24/7
                  </p>
                  <p className="text-xs text-muted-foreground">Open Hours</p>
                </div>
                <div>
                  <p className="font-heading text-2xl font-extrabold text-foreground">
                    1-on-1
                  </p>
                  <p className="text-xs text-muted-foreground">Direct Fitter</p>
                </div>
                <div>
                  <p className="font-heading text-2xl font-extrabold text-foreground">
                    {siteConfig.address.postcode}
                  </p>
                  <p className="text-xs text-muted-foreground">Goring Base</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
