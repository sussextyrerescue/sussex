import type { Metadata } from "next"
import { Badge } from "@/components/ui/badge"
import { StandardsSection } from "@/components/about/standards-section"
import { StorySection } from "@/components/about/story-section"
import { VanEquipmentSection } from "@/components/about/van-equipment-section"
import { EmergencyBanner } from "@/components/home/emergency-banner"
import { TyreTreadPattern } from "@/components/vectors/tyre-tread-pattern"
import { siteConfig } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${siteConfig.name} — 24/7 independent mobile tyre fitting based in Worthing, West Sussex.`,
}

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b bg-secondary/50 py-14 sm:py-16">
        <TyreTreadPattern opacity={0.04} />
        <div className="relative mx-auto flex max-w-7xl flex-col gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="bg-signal font-mono text-xs font-bold text-signal-foreground uppercase">
              About {siteConfig.shortName}
            </Badge>
            <Badge variant="outline" className="bg-background font-mono text-xs">
              Open 24/7 • {siteConfig.location.baseSummary}
            </Badge>
          </div>
          <h1 className="max-w-3xl font-heading text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl">
            Your Local Sussex Mobile Tyre Specialist
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            We are based in Worthing, West Sussex, providing fast, honest 24/7
            mobile tyre fitting, puncture repairs, and emergency roadside help
            right across East &amp; West Sussex.
          </p>
        </div>
      </section>

      <StorySection />
      <VanEquipmentSection />
      <StandardsSection />
      <EmergencyBanner />
    </>
  )
}
