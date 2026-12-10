import { SaasAccessRetentionSection } from "./access-retention-section";
import { SaasBillingSection } from "./billing-section";
import { SaasFaqCtaSection } from "./faq-cta-section";
import { SaasHeroStatsSection } from "./hero-stats-section";
import { SaasPricingSection } from "./pricing-section";
import { SaasTenancyArchitectureSection } from "./tenancy-architecture-section";
import { SaasTimelineRelatedSection } from "./timeline-related-section";
import { SaasUsageMeteringSection } from "./usage-metering-section";

export function SaasSections() {
  return (
    <>
      <SaasHeroStatsSection />
      <SaasTenancyArchitectureSection />
      <SaasPricingSection />
      <SaasBillingSection />
      <SaasUsageMeteringSection />
      <SaasAccessRetentionSection />
      <SaasTimelineRelatedSection />
      <SaasFaqCtaSection />
    </>
  );
}
