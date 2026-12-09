import type { Metadata } from "next"
import { Suspense } from "react"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { CalloutForm } from "@/components/contact/callout-form"
import { DirectChannels } from "@/components/contact/direct-channels"
import { TyreTreadPattern } from "@/components/vectors/tyre-tread-pattern"
import { siteConfig } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Contact & 24/7 WhatsApp Quote",
  description: `Call or WhatsApp ${siteConfig.phoneDisplay} 24/7 for mobile tyre fitting across Goring-by-Sea (${siteConfig.address.postcode}), Worthing & Sussex.`,
}

function FormFallback() {
  return (
    <div className="flex flex-col gap-4 rounded-3xl border bg-card p-6">
      <Skeleton className="h-8 w-56" />
      <Skeleton className="h-10 w-full" />
      <Skeleton className="h-10 w-full" />
      <Skeleton className="h-24 w-full" />
    </div>
  )
}

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b bg-secondary/50 py-14 sm:py-16">
        <TyreTreadPattern opacity={0.04} />
        <div className="relative mx-auto flex max-w-7xl flex-col gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="bg-signal font-mono text-xs font-bold text-signal-foreground uppercase">
              Open 24/7 • {siteConfig.phoneDisplay}
            </Badge>
            <Badge variant="outline" className="bg-background font-mono text-xs">
              {siteConfig.address.line2} • {siteConfig.address.postcode}
            </Badge>
          </div>
          <h1 className="max-w-3xl font-heading text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl">
            Contact {siteConfig.name}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Call or WhatsApp {siteConfig.phoneDisplay} anytime day or night, or
            fill in your tyre details below to send a quick WhatsApp quote
            message directly.
          </p>
        </div>
      </section>

      <section className="bg-background py-14 sm:py-16">
        <div className="mx-auto grid max-w-7xl items-start gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <Suspense fallback={<FormFallback />}>
              <CalloutForm />
            </Suspense>
          </div>
          <div className="lg:col-span-5">
            <DirectChannels />
          </div>
        </div>
      </section>
    </>
  )
}
