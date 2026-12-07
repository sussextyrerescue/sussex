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
import { ServiceVectorIllustration } from "@/components/vectors/service-illustrations"
import { tyreServices } from "@/lib/data/services"
import { buildWhatsappUrl, siteConfig } from "@/lib/site-config"

/**
 * Visual, scannable service catalog with custom per-service vector illustrations.
 */
export function ServiceCatalog() {
  return (
    <section className="bg-background py-14 sm:py-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tyreServices.map((service) => (
            <Card
              key={service.id}
              id={service.id}
              className="scroll-mt-28 justify-between border-border/80"
            >
              <CardHeader className="gap-3 border-b pb-4">
                <ServiceVectorIllustration serviceId={service.id} />

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <Badge
                    variant={service.popular ? "default" : "secondary"}
                    className="font-mono text-xs uppercase"
                  >
                    {service.badge}
                  </Badge>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-primary">
                    <HugeiconsIcon icon={Clock01Icon} className="size-3.5" />
                    {service.responseWindow}
                  </span>
                </div>
                <CardTitle className="font-heading text-2xl font-bold tracking-tight uppercase">
                  {service.title}
                </CardTitle>
                <CardDescription className="text-sm leading-relaxed">
                  {service.fullDescription}
                </CardDescription>
              </CardHeader>

              <CardContent className="pt-4">
                <ul className="flex flex-col gap-2">
                  {service.included.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-foreground/90"
                    >
                      <HugeiconsIcon
                        icon={CheckmarkCircle02Icon}
                        className="mt-0.5 size-4 shrink-0 text-primary"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter className="flex flex-wrap items-center justify-between gap-2 border-t bg-muted/30 pt-4">
                <span className="font-mono text-xs font-bold text-foreground">
                  {service.priceFrom}
                </span>
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    render={<a href={siteConfig.phoneHref} />}
                    nativeButton={false}
                  >
                    <HugeiconsIcon icon={Call02Icon} data-icon="inline-start" />
                    Call
                  </Button>
                  <Button
                    size="sm"
                    className="bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90"
                    render={
                      <a
                        href={buildWhatsappUrl(
                          `Hi, I need help with ${service.title}.`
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
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
