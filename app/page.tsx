import { HeroSection } from "@/components/home/hero-section"
import { TrustStrip } from "@/components/home/trust-strip"
import { ServicesOverview } from "@/components/home/services-overview"
import { ProcessSection } from "@/components/home/process-section"
import { CoverageSection } from "@/components/home/coverage-section"
import { BrandsSection } from "@/components/home/brands-section"
import { ReviewsSection } from "@/components/home/reviews-section"
import { EmergencyBanner } from "@/components/home/emergency-banner"
import { RoadStripDivider } from "@/components/vectors/tyre-tread-pattern"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustStrip />
      <ServicesOverview />
      <RoadStripDivider />
      <ProcessSection />
      <CoverageSection />
      <BrandsSection />
      <ReviewsSection />
      <EmergencyBanner />
    </>
  )
}
