import { MobileCostSection } from "./cost-section";
import { MobileFaqCtaSection } from "./faq-cta-section";
import { MobileFrameworkDecisionSection } from "./framework-decision-section";
import { MobileHeroStatsSection } from "./hero-stats-section";
import { MobileOfflineSyncSection } from "./offline-sync-section";
import { MobilePostLaunchSection } from "./post-launch-section";
import { MobileStoreReviewSection } from "./store-review-section";
import { MobileTimelineRelatedSection } from "./timeline-related-section";

export function MobileSections() {
  return (
    <>
      <MobileHeroStatsSection />
      <MobileFrameworkDecisionSection />
      <MobileCostSection />
      <MobileOfflineSyncSection />
      <MobileStoreReviewSection />
      <MobilePostLaunchSection />
      <MobileTimelineRelatedSection />
      <MobileFaqCtaSection />
    </>
  );
}
