import { ServicesCatalogueSection } from "./services-catalogue-section";
import { ServicesCoverageSection } from "./services-coverage-section";
import { ServicesEngagementsPricingSection } from "./services-engagements-pricing-section";
import { ServicesEvaluationSection } from "./services-evaluation-section";
import { ServicesFaqCtaSection } from "./services-faq-cta-section";
import { ServicesHeroStatsSection } from "./services-hero-stats-section";
import { ServicesTimelineStandardsSection } from "./services-timeline-standards-section";

export function DeferredServicesSections() {
  return (
    <>
      <ServicesHeroStatsSection />
      <ServicesCoverageSection />
      <div id="catalogue"><ServicesCatalogueSection /></div>
      <ServicesEngagementsPricingSection />
      <ServicesEvaluationSection />
      <ServicesTimelineStandardsSection />
      <ServicesFaqCtaSection />
    </>
  );
}
