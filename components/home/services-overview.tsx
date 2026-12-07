import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  ArrowRight01Icon,
  CheckmarkCircle02Icon,
  Clock01Icon,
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
import { ServiceVectorIllustration } from "@/components/vectors/service-illustrations"
import { tyreServices } from "@/lib/data/services"

/**
 * 6-card modular grid showcasing tyre services with custom vector illustrations.
 */
export function ServicesOverview() {
  return (
    <section className="bg-background py-16 sm:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="flex max-w-2xl flex-col gap-2">
            <span className="font-mono text-xs font-semibold tracking-widest text-primary uppercase">
              Tyre Shop Services — Delivered Mobile
            </span>
            <h2 className="font-heading text-3xl font-extrabold tracking-tight uppercase sm:text-4xl">
              Everything You Need for Tyres, Wheels &amp; Punctures
            </h2>
            <p className="text-base text-muted-foreground">
              Proper tyre fitting, digital balancing, safe puncture repairs, and
              locking nut removal — carried out cleanly at your car.
            </p>
          </div>
          <Button
            variant="outline"
            render={<Link href="/services" />}
            nativeButton={false}
          >
            See Full Service Guide
            <HugeiconsIcon icon={ArrowRight01Icon} data-icon="inline-end" />
          </Button>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {tyreServices.map((service) => (
            <Card
              key={service.id}
              className="justify-between border-border/80 transition-shadow duration-200 hover:shadow-md"
            >
              <CardHeader className="gap-3">
                <ServiceVectorIllustration serviceId={service.id} />

                <div className="flex items-center justify-between gap-2 pt-1">
                  <Badge
                    variant={service.popular ? "default" : "secondary"}
                    className="font-mono text-[11px] uppercase"
                  >
                    {service.badge}
                  </Badge>
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground">
                    <HugeiconsIcon
                      icon={Clock01Icon}
                      className="size-3.5 text-primary"
                    />
                    {service.responseWindow}
                  </span>
                </div>
                <CardTitle className="font-heading text-xl font-bold tracking-tight uppercase">
                  {service.title}
                </CardTitle>
                <CardDescription className="leading-relaxed">
                  {service.shortDescription}
                </CardDescription>
              </CardHeader>

              <CardContent>
                <ul className="flex flex-col gap-2">
                  {service.included.slice(0, 2).map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-xs text-foreground/85"
                    >
                      <HugeiconsIcon
                        icon={CheckmarkCircle02Icon}
                        className="mt-0.5 size-3.5 shrink-0 text-primary"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter className="justify-between border-t pt-4">
                <span className="font-mono text-xs font-semibold text-foreground">
                  {service.priceFrom}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-primary hover:text-primary"
                  render={<Link href={`/services#${service.id}`} />}
                  nativeButton={false}
                >
                  Details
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
