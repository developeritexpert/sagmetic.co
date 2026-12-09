"use client";

import dynamic from "next/dynamic";
import { ViewportDeferredSection, withSectionLoaded } from "@/components/viewport-deferred-section";
import { MvpHeroStatsSection } from "./hero-stats-section";

const WhatMvpIsSection = dynamic<{ onLoaded: () => void }>(
  () => import("./what-mvp-is-section").then(({ WhatMvpIsSection }) => withSectionLoaded(WhatMvpIsSection)),
  { ssr: false },
);
const MvpScopingSection = dynamic<{ onLoaded: () => void }>(
  () => import("./scoping-section").then(({ MvpScopingSection }) => withSectionLoaded(MvpScopingSection)),
  { ssr: false },
);
const MvpPricingSection = dynamic<{ onLoaded: () => void }>(
  () => import("./pricing-section").then(({ MvpPricingSection }) => withSectionLoaded(MvpPricingSection)),
  { ssr: false },
);
const MvpTimelineSection = dynamic<{ onLoaded: () => void }>(
  () => import("./timeline-section").then(({ MvpTimelineSection }) => withSectionLoaded(MvpTimelineSection)),
  { ssr: false },
);
const MvpDeliverablesSection = dynamic<{ onLoaded: () => void }>(
  () => import("./deliverables-section").then(({ MvpDeliverablesSection }) => withSectionLoaded(MvpDeliverablesSection)),
  { ssr: false },
);
const MvpFailureModesSection = dynamic<{ onLoaded: () => void }>(
  () => import("./failure-modes-section").then(({ MvpFailureModesSection }) => withSectionLoaded(MvpFailureModesSection)),
  { ssr: false },
);
const MvpFaqCtaSection = dynamic<{ onLoaded: () => void }>(
  () => import("./faq-cta-section").then(({ MvpFaqCtaSection }) => withSectionLoaded(MvpFaqCtaSection)),
  { ssr: false },
);

export function MvpSections() {
  return (
    <>
      <MvpHeroStatsSection />
      <ViewportDeferredSection Section={WhatMvpIsSection} estimatedHeight={{ wide: 503, narrow: 1026 }} />
      <ViewportDeferredSection Section={MvpScopingSection} estimatedHeight={{ wide: 565, narrow: 636 }} />
      <ViewportDeferredSection Section={MvpPricingSection} estimatedHeight={{ wide: 586, narrow: 657 }} />
      <ViewportDeferredSection Section={MvpTimelineSection} estimatedHeight={{ wide: 447, narrow: 754 }} />
      <ViewportDeferredSection Section={MvpDeliverablesSection} estimatedHeight={{ wide: 493, narrow: 917 }} />
      <ViewportDeferredSection Section={MvpFailureModesSection} estimatedHeight={{ wide: 650, narrow: 1082 }} />
      <ViewportDeferredSection Section={MvpFaqCtaSection} estimatedHeight={{ wide: 1607, narrow: 1938 }} />
    </>
  );
}
