"use client";

import dynamic from "next/dynamic";
import { ViewportDeferredSection, withSectionLoaded } from "@/components/viewport-deferred-section";
import { AppsHeroStatsSection } from "./hero-stats-section";

const AppsWhatWeBuildSection = dynamic<{ onLoaded: () => void }>(
  () => import("./what-we-build-section").then(({ AppsWhatWeBuildSection }) => withSectionLoaded(AppsWhatWeBuildSection)),
  { ssr: false },
);
const AppsSuccessDecisionsSection = dynamic<{ onLoaded: () => void }>(
  () => import("./success-decisions-section").then(({ AppsSuccessDecisionsSection }) => withSectionLoaded(AppsSuccessDecisionsSection)),
  { ssr: false },
);
const AppsPricingSection = dynamic<{ onLoaded: () => void }>(
  () => import("./pricing-section").then(({ AppsPricingSection }) => withSectionLoaded(AppsPricingSection)),
  { ssr: false },
);
const AppsStackDecisionSection = dynamic<{ onLoaded: () => void }>(
  () => import("./stack-decision-section").then(({ AppsStackDecisionSection }) => withSectionLoaded(AppsStackDecisionSection)),
  { ssr: false },
);
const AppsTimelineRelatedSection = dynamic<{ onLoaded: () => void }>(
  () => import("./timeline-related-section").then(({ AppsTimelineRelatedSection }) => withSectionLoaded(AppsTimelineRelatedSection)),
  { ssr: false },
);
const AppsFaqCtaSection = dynamic<{ onLoaded: () => void }>(
  () => import("./faq-cta-section").then(({ AppsFaqCtaSection }) => withSectionLoaded(AppsFaqCtaSection)),
  { ssr: false },
);

export function AppsSections() {
  return (
    <>
      <AppsHeroStatsSection />
      <ViewportDeferredSection Section={AppsWhatWeBuildSection} estimatedHeight={{ wide: 650, narrow: 1323 }} />
      <ViewportDeferredSection Section={AppsSuccessDecisionsSection} estimatedHeight={{ wide: 502, narrow: 928 }} />
      <ViewportDeferredSection Section={AppsPricingSection} estimatedHeight={{ wide: 632, narrow: 721 }} />
      <ViewportDeferredSection Section={AppsStackDecisionSection} estimatedHeight={{ wide: 694, narrow: 1315 }} />
      <ViewportDeferredSection Section={AppsTimelineRelatedSection} estimatedHeight={{ wide: 1158, narrow: 1841 }} />
      <ViewportDeferredSection Section={AppsFaqCtaSection} estimatedHeight={{ wide: 1240, narrow: 1445 }} />
    </>
  );
}
