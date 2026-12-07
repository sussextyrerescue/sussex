"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  Call02Icon,
  Clock01Icon,
  Location01Icon,
  Menu01Icon,
  WhatsappIcon,
} from "@hugeicons/core-free-icons"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { BrandMark } from "@/components/layout/brand-mark"
import { ThemeToggle } from "@/components/layout/theme-toggle"
import { siteConfig } from "@/lib/site-config"
import { cn } from "@/lib/utils"

/**
 * Sticky global navigation header with 24/7 Goring-by-Sea / Sussex bar and mobile drawer.
 */
export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = React.useState(false)

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/90 backdrop-blur-md">
      {/* Top 24/7 Local Utility Bar */}
      <div className="hidden border-b bg-tarmac text-tarmac-foreground md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-1.5 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <span className="size-2 rounded-full bg-signal animate-pulse" />
              <span className="font-mono uppercase tracking-wide text-signal">
                Open 24/7
              </span>
            </span>
            <Separator orientation="vertical" className="h-3.5 bg-white/20" />
            <span className="inline-flex items-center gap-1.5 text-tarmac-foreground/85">
              <HugeiconsIcon
                icon={Location01Icon}
                className="size-3.5 text-signal"
              />
              Based in {siteConfig.address.line2} ({siteConfig.address.postcode})
              — Covering All Sussex
            </span>
          </div>

          <div className="flex items-center gap-3 text-tarmac-foreground/85">
            <span className="inline-flex items-center gap-1.5">
              <HugeiconsIcon
                icon={Clock01Icon}
                className="size-3.5 text-signal"
              />
              {siteConfig.hours.standard}
            </span>
            <Badge className="bg-signal text-signal-foreground font-mono text-[10px] font-bold uppercase tracking-wider">
              Direct Local Fitter
            </Badge>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <BrandMark />

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {siteConfig.navLinks.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-xl px-3.5 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-accent font-semibold text-accent-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 sm:flex">
            <Button
              variant="outline"
              size="sm"
              className="border-whatsapp/30 text-whatsapp hover:bg-whatsapp/10 hover:text-whatsapp"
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
              size="sm"
              className="font-mono font-semibold"
              render={<a href={siteConfig.phoneHref} />}
              nativeButton={false}
            >
              <HugeiconsIcon icon={Call02Icon} data-icon="inline-start" />
              {siteConfig.phoneDisplay}
            </Button>
          </div>

          <ThemeToggle />

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="icon-sm"
                  className="lg:hidden"
                  aria-label="Open navigation menu"
                />
              }
            >
              <HugeiconsIcon icon={Menu01Icon} strokeWidth={2} />
            </SheetTrigger>
            <SheetContent side="right" className="flex flex-col gap-0 p-0">
              <SheetHeader className="border-b px-6 py-5 text-left">
                <SheetTitle className="font-heading text-lg uppercase tracking-tight">
                  {siteConfig.name}
                </SheetTitle>
                <SheetDescription>{siteConfig.tagline}</SheetDescription>
              </SheetHeader>

              <nav
                aria-label="Mobile navigation"
                className="flex flex-col gap-1.5 p-4"
              >
                {siteConfig.navLinks.map((item) => {
                  const active =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href)
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors",
                        active
                          ? "bg-primary text-primary-foreground"
                          : "text-foreground hover:bg-muted"
                      )}
                    >
                      <span>{item.label}</span>
                      {active && (
                        <span className="size-2 rounded-full bg-signal" />
                      )}
                    </Link>
                  )
                })}
              </nav>

              <SheetFooter className="mt-auto border-t bg-muted/40 p-5">
                <div className="flex flex-col gap-2.5">
                  <Button
                    size="lg"
                    className="w-full font-mono font-semibold"
                    render={<a href={siteConfig.phoneHref} />}
                    nativeButton={false}
                  >
                    <HugeiconsIcon icon={Call02Icon} data-icon="inline-start" />
                    Call {siteConfig.phoneDisplay}
                  </Button>
                  <Button
                    size="lg"
                    className="w-full bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90"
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
                </div>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
