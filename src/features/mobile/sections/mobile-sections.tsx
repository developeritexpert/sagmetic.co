"use client";

import dynamic from "next/dynamic";
import { ViewportDeferredSection, withSectionLoaded } from "@/components/viewport-deferred-section";
import { MobileHeroStatsSection } from "./hero-stats-section";

const MobileFrameworkDecisionSectionDeferred = dynamic<{ onLoaded: () => void }>(
  () => import("./framework-decision-section").then(({ MobileFrameworkDecisionSection }) => withSectionLoaded(MobileFrameworkDecisionSection)),
  { ssr: false },
);
const MobileCostSectionDeferred = dynamic<{ onLoaded: () => void }>(
  () => import("./cost-section").then(({ MobileCostSection }) => withSectionLoaded(MobileCostSection)),
  { ssr: false },
);
const MobileOfflineSyncSectionDeferred = dynamic<{ onLoaded: () => void }>(
  () => import("./offline-sync-section").then(({ MobileOfflineSyncSection }) => withSectionLoaded(MobileOfflineSyncSection)),
  { ssr: false },
);
const MobileStoreReviewSectionDeferred = dynamic<{ onLoaded: () => void }>(
  () => import("./store-review-section").then(({ MobileStoreReviewSection }) => withSectionLoaded(MobileStoreReviewSection)),
  { ssr: false },
);
const MobilePostLaunchSectionDeferred = dynamic<{ onLoaded: () => void }>(
  () => import("./post-launch-section").then(({ MobilePostLaunchSection }) => withSectionLoaded(MobilePostLaunchSection)),
  { ssr: false },
);
const MobileTimelineRelatedSectionDeferred = dynamic<{ onLoaded: () => void }>(
  () => import("./timeline-related-section").then(({ MobileTimelineRelatedSection }) => withSectionLoaded(MobileTimelineRelatedSection)),
  { ssr: false },
);
const MobileFaqCtaSectionDeferred = dynamic<{ onLoaded: () => void }>(
  () => import("./faq-cta-section").then(({ MobileFaqCtaSection }) => withSectionLoaded(MobileFaqCtaSection)),
  { ssr: false },
);

export function MobileSections() {
  return (
    <>
      <MobileHeroStatsSection />
      <ViewportDeferredSection Section={MobileFrameworkDecisionSectionDeferred} estimatedHeight={{ wide: 888, narrow: 1809 }} />
      <ViewportDeferredSection Section={MobileCostSectionDeferred} estimatedHeight={{ wide: 754, narrow: 965 }} />
      <ViewportDeferredSection Section={MobileOfflineSyncSectionDeferred} estimatedHeight={{ wide: 726, narrow: 1173 }} />
      <ViewportDeferredSection Section={MobileStoreReviewSectionDeferred} estimatedHeight={{ wide: 872, narrow: 1457 }} />
      <ViewportDeferredSection Section={MobilePostLaunchSectionDeferred} estimatedHeight={{ wide: 535, narrow: 971 }} />
      <ViewportDeferredSection Section={MobileTimelineRelatedSectionDeferred} estimatedHeight={{ wide: 962, narrow: 1541 }} />
      <ViewportDeferredSection Section={MobileFaqCtaSectionDeferred} estimatedHeight={{ wide: 1192, narrow: 1338 }} />
    </>
  );
}
