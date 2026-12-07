import { HugeiconsIcon } from "@hugeicons/react"
import {
  ArrowRight01Icon,
  Call02Icon,
  Clock01Icon,
  Location01Icon,
  ShieldCheck,
  WhatsappIcon,
} from "@hugeicons/core-free-icons"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { UkRoadSignBadge } from "@/components/vectors/uk-road-sign-badge"
import { siteConfig } from "@/lib/site-config"

/**
 * Direct 24/7 phone, WhatsApp, and Goring-by-Sea (BN12 4NW) address & map card (no email).
 */
export function DirectChannels() {
  return (
    <div className="flex flex-col gap-5">
      <Card className="border-primary/25 bg-tarmac text-tarmac-foreground">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between gap-2">
            <Badge className="bg-signal font-mono text-xs font-bold text-signal-foreground uppercase">
              Open 24/7
            </Badge>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-signal">
              <span className="size-2 rounded-full bg-signal animate-pulse" />
              Direct Fitter Line
            </span>
          </div>
          <CardTitle className="font-heading text-2xl font-bold tracking-tight uppercase">
            Call or WhatsApp {siteConfig.phoneDisplay}
          </CardTitle>
          <CardDescription className="text-tarmac-foreground/75">
            Speak straight to me 24/7 — send a photo of your tyre size on
            WhatsApp or call for immediate roadside help.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <Button
            size="lg"
            className="w-full bg-signal font-mono text-sm font-bold text-signal-foreground hover:bg-signal/90"
            render={<a href={siteConfig.phoneHref} />}
            nativeButton={false}
          >
            <HugeiconsIcon icon={Call02Icon} data-icon="inline-start" />
            Call {siteConfig.phoneDisplay}
          </Button>
          <Button
            size="lg"
            className="w-full bg-whatsapp font-semibold text-whatsapp-foreground hover:bg-whatsapp/90"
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
            WhatsApp {siteConfig.whatsappDisplay}
          </Button>
        </CardContent>
      </Card>

      <Card className="border-border/80">
        <CardHeader className="border-b pb-4">
          <CardTitle className="font-heading text-xl font-bold tracking-tight uppercase">
            Address &amp; Opening Hours
          </CardTitle>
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

          <div className="flex items-start gap-3">
            <HugeiconsIcon
              icon={Clock01Icon}
              className="mt-0.5 size-5 shrink-0 text-primary"
            />
            <div className="flex flex-col gap-0.5">
              <span className="font-semibold text-foreground">
                Opening Times
              </span>
              <span className="font-mono text-xs font-semibold text-primary">
                {siteConfig.hours.standard}
              </span>
              <span className="text-muted-foreground">
                {siteConfig.hours.emergency}
              </span>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border">
            <iframe
              title="Sussex Rapid Mobile Tyre Rescue — Goring-by-Sea Map"
              src={siteConfig.googleMapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-48 w-full border-0"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex flex-wrap items-center gap-1.5">
              {siteConfig.corridors.map((road) => (
                <UkRoadSignBadge key={road} road={road} />
              ))}
            </div>
            <a
              href={siteConfig.googleMapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
            >
              Google Maps
              <HugeiconsIcon icon={ArrowRight01Icon} className="size-3.5" />
            </a>
          </div>
        </CardContent>
      </Card>

      <Alert className="border-primary/20 bg-accent/50">
        <HugeiconsIcon icon={ShieldCheck} className="text-primary" />
        <AlertTitle>Quick Tip for Fastest Quote</AlertTitle>
        <AlertDescription>
          Send your reg plate or tyre sidewall numbers (e.g.{" "}
          <span className="font-mono font-semibold text-foreground">
            205/55 R16
          </span>
          ) plus your postcode on WhatsApp.
        </AlertDescription>
      </Alert>
    </div>
  )
}
