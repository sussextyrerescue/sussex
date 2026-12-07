import { HugeiconsIcon } from "@hugeicons/react"
import {
  ArrowRight01Icon,
  Call02Icon,
  Location01Icon,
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
import { siteConfig } from "@/lib/site-config"

/**
 * Embedded Google Map showing the Goring-by-Sea (BN12 4NW) West Sussex home base.
 */
export function BaseLocationMap() {
  return (
    <section className="border-t bg-secondary/45 py-14 sm:py-16">
      <div className="mx-auto grid max-w-7xl items-stretch gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <Card className="justify-between border-border/80 lg:col-span-5">
          <CardHeader className="gap-2 border-b pb-4">
            <Badge className="bg-signal font-mono text-xs font-bold text-signal-foreground uppercase">
              Home Dispatch Location
            </Badge>
            <CardTitle className="font-heading text-2xl font-extrabold tracking-tight uppercase sm:text-3xl">
              Based in Goring-by-Sea, West Sussex
            </CardTitle>
            <CardDescription className="leading-relaxed">
              Operating 24/7 from Goring-by-Sea right beside the A259 and A27 —
              giving fast access across Worthing, Littlehampton, Brighton,
              Chichester, and Inland Sussex.
            </CardDescription>
          </CardHeader>

          <CardContent className="flex flex-col gap-4 pt-4 text-sm">
            <div className="flex items-start gap-3">
              <HugeiconsIcon
                icon={Location01Icon}
                className="mt-0.5 size-5 shrink-0 text-primary"
              />
              <div className="flex flex-col gap-0.5">
                <span className="font-semibold text-foreground">
                  {siteConfig.name}
                </span>
                <span className="text-muted-foreground">
                  {siteConfig.address.line1}
                </span>
                <span className="text-muted-foreground">
                  {siteConfig.address.line2}, {siteConfig.address.region}
                </span>
                <span className="font-mono font-bold text-primary">
                  {siteConfig.address.postcode}
                </span>
              </div>
            </div>
          </CardContent>

          <CardFooter className="flex flex-wrap gap-2.5 border-t pt-4">
            <Button
              className="font-mono font-semibold"
              render={<a href={siteConfig.phoneHref} />}
              nativeButton={false}
            >
              <HugeiconsIcon icon={Call02Icon} data-icon="inline-start" />
              {siteConfig.phoneDisplay}
            </Button>
            <Button
              className="bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90"
              render={
                <a
                  href={siteConfig.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
              nativeButton={false}
            >
              <HugeiconsIcon icon={WhatsappIcon} data-icon="inline-start" />
              WhatsApp
            </Button>
            <Button
              variant="outline"
              render={
                <a
                  href={siteConfig.googleMapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
              nativeButton={false}
            >
              Open in Google Maps
              <HugeiconsIcon icon={ArrowRight01Icon} data-icon="inline-end" />
            </Button>
          </CardFooter>
        </Card>

        <div className="overflow-hidden rounded-3xl border bg-card shadow-sm lg:col-span-7">
          <iframe
            title="Sussex Rapid Mobile Tyre Rescue — Goring-by-Sea BN12 4NW Map"
            src={siteConfig.googleMapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-80 w-full border-0 sm:h-96 lg:h-full lg:min-h-88"
          />
        </div>
      </div>
    </section>
  )
}
