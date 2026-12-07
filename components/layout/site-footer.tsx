import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  Call02Icon,
  Clock01Icon,
  Location01Icon,
  WhatsappIcon,
} from "@hugeicons/core-free-icons"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { BrandMark } from "@/components/layout/brand-mark"
import { siteConfig } from "@/lib/site-config"

const footerServices = [
  { label: "Mobile Tyre Fitting", href: "/services#mobile-fitting" },
  { label: "24/7 Emergency Callout", href: "/services#emergency-callout" },
  { label: "Puncture Repair", href: "/services#puncture-repair" },
  { label: "Locking Wheel Nut Removal", href: "/services#locking-nut" },
  { label: "TPMS Valve & Sensor Reset", href: "/services#tpms" },
  { label: "Car, 4x4, Van & EV Tyres", href: "/services#vehicles-ev" },
]

const sussexHubs = [
  "Goring-by-Sea & Worthing (BN11–BN15)",
  "Brighton & Hove (BN1–BN3)",
  "Littlehampton & Bognor (BN16–PO22)",
  "Chichester & Arundel (PO18–PO20)",
  "Horsham & Crawley (RH10–RH13)",
  "Lewes & Eastbourne (BN7–BN23)",
]

/**
 * Global site footer with real Goring-by-Sea address, 24/7 phone & WhatsApp (no email).
 */
export function SiteFooter() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t bg-tarmac pb-20 text-tarmac-foreground md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Personal Brand */}
          <div className="flex flex-col gap-4">
            <BrandMark inverted />
            <p className="text-sm leading-relaxed text-tarmac-foreground/75">
              Independent 24/7 mobile tyre fitter based in Goring-by-Sea, West
              Sussex. Bringing tyre replacements, balancing, puncture repairs,
              and roadside help straight to your door or roadside.
            </p>
            <div className="flex flex-wrap gap-2">
              <Badge className="bg-signal font-mono text-[11px] font-bold text-signal-foreground">
                Open 24/7
              </Badge>
              <Badge
                variant="outline"
                className="border-white/20 font-mono text-[11px] text-tarmac-foreground"
              >
                Direct Personal Service
              </Badge>
            </div>
          </div>

          {/* Column 2: Tyre Shop Services */}
          <div className="flex flex-col gap-3">
            <h3 className="font-heading text-sm font-bold tracking-wider text-signal uppercase">
              Tyre Services
            </h3>
            <ul className="flex flex-col gap-2 text-sm text-tarmac-foreground/80">
              {footerServices.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="underline-offset-4 transition-colors hover:text-tarmac-foreground hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Sussex Coverage */}
          <div className="flex flex-col gap-3">
            <h3 className="font-heading text-sm font-bold tracking-wider text-signal uppercase">
              Sussex Areas Covered
            </h3>
            <ul className="flex flex-col gap-2 text-sm text-tarmac-foreground/80">
              {sussexHubs.map((hub) => (
                <li key={hub} className="flex items-start gap-2">
                  <HugeiconsIcon
                    icon={Location01Icon}
                    className="mt-0.5 size-4 shrink-0 text-primary"
                  />
                  <span>{hub}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/areas"
              className="mt-1 text-xs font-semibold tracking-wider text-signal uppercase underline-offset-4 hover:underline"
            >
              View Sussex Map &amp; Areas →
            </Link>
          </div>

          {/* Column 4: Direct Contact (Phone + WhatsApp + Address, No Email) */}
          <div className="flex flex-col gap-3.5">
            <h3 className="font-heading text-sm font-bold tracking-wider text-signal uppercase">
              24/7 Direct Line
            </h3>
            <div className="flex flex-col gap-2.5 text-sm text-tarmac-foreground/80">
              <a
                href={siteConfig.phoneHref}
                className="inline-flex items-center gap-2 font-mono font-semibold text-tarmac-foreground hover:text-signal"
              >
                <HugeiconsIcon icon={Call02Icon} className="size-4 text-signal" />
                {siteConfig.phoneDisplay}
              </a>
              <a
                href={siteConfig.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono font-semibold text-tarmac-foreground hover:text-whatsapp"
              >
                <HugeiconsIcon
                  icon={WhatsappIcon}
                  className="size-4 text-whatsapp"
                />
                WhatsApp: {siteConfig.whatsappDisplay}
              </a>
              <div className="inline-flex items-start gap-2">
                <HugeiconsIcon
                  icon={Location01Icon}
                  className="mt-0.5 size-4 shrink-0 text-primary"
                />
                <span>
                  {siteConfig.address.line1}, {siteConfig.address.line2},{" "}
                  {siteConfig.address.region}, {siteConfig.address.postcode}
                </span>
              </div>
              <div className="inline-flex items-start gap-2">
                <HugeiconsIcon
                  icon={Clock01Icon}
                  className="mt-0.5 size-4 shrink-0 text-signal"
                />
                <span>{siteConfig.hours.standard}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              <Button
                size="sm"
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
                WhatsApp Quote
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="border-white/20 bg-transparent text-tarmac-foreground hover:bg-white/10 hover:text-tarmac-foreground"
                render={<Link href="/contact" />}
                nativeButton={false}
              >
                Contact &amp; Map
              </Button>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-white/12" />

        <div className="flex flex-col items-start justify-between gap-4 text-xs text-tarmac-foreground/65 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {siteConfig.name}. Goring-by-Sea, West Sussex (
            {siteConfig.address.postcode}).
          </p>
          <div className="flex flex-wrap items-center gap-4">
            {siteConfig.navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-tarmac-foreground"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
