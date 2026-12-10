import { MvpDeliverablesSection } from "./deliverables-section";
import { MvpFailureModesSection } from "./failure-modes-section";
import { MvpFaqCtaSection } from "./faq-cta-section";
import { MvpHeroStatsSection } from "./hero-stats-section";
import { MvpPricingSection } from "./pricing-section";
import { MvpScopingSection } from "./scoping-section";
import { MvpTimelineSection } from "./timeline-section";
import { WhatMvpIsSection } from "./what-mvp-is-section";

export function MvpSections() {
  return (
    <>
      <MvpHeroStatsSection />
      <WhatMvpIsSection />
      <MvpScopingSection />
      <MvpPricingSection />
      <MvpTimelineSection />
      <MvpDeliverablesSection />
      <MvpFailureModesSection />
      <MvpFaqCtaSection />
    </>
  );
}
