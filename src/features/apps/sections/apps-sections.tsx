import { AppsFaqCtaSection } from "./faq-cta-section";
import { AppsHeroStatsSection } from "./hero-stats-section";
import { AppsPricingSection } from "./pricing-section";
import { AppsStackDecisionSection } from "./stack-decision-section";
import { AppsSuccessDecisionsSection } from "./success-decisions-section";
import { AppsTimelineRelatedSection } from "./timeline-related-section";
import { AppsWhatWeBuildSection } from "./what-we-build-section";

export function AppsSections() {
  return (
    <>
      <AppsHeroStatsSection />
      <AppsWhatWeBuildSection />
      <AppsSuccessDecisionsSection />
      <AppsPricingSection />
      <AppsStackDecisionSection />
      <AppsTimelineRelatedSection />
      <AppsFaqCtaSection />
    </>
  );
}
