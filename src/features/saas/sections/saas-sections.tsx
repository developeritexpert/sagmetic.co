"use client";

import dynamic from "next/dynamic";
import { ViewportDeferredSection, withSectionLoaded } from "@/components/viewport-deferred-section";
import { SaasHeroStatsSection } from "./hero-stats-section";

const SaasTenancyArchitectureSection = dynamic<{ onLoaded: () => void }>(
  () => import("./tenancy-architecture-section").then(({ SaasTenancyArchitectureSection }) => withSectionLoaded(SaasTenancyArchitectureSection)),
  { ssr: false },
);
const SaasPricingSection = dynamic<{ onLoaded: () => void }>(
  () => import("./pricing-section").then(({ SaasPricingSection }) => withSectionLoaded(SaasPricingSection)),
  { ssr: false },
);
const SaasBillingSection = dynamic<{ onLoaded: () => void }>(
  () => import("./billing-section").then(({ SaasBillingSection }) => withSectionLoaded(SaasBillingSection)),
  { ssr: false },
);
const SaasUsageMeteringSection = dynamic<{ onLoaded: () => void }>(
  () => import("./usage-metering-section").then(({ SaasUsageMeteringSection }) => withSectionLoaded(SaasUsageMeteringSection)),
  { ssr: false },
);
const SaasAccessRetentionSection = dynamic<{ onLoaded: () => void }>(
  () => import("./access-retention-section").then(({ SaasAccessRetentionSection }) => withSectionLoaded(SaasAccessRetentionSection)),
  { ssr: false },
);
const SaasTimelineRelatedSection = dynamic<{ onLoaded: () => void }>(
  () => import("./timeline-related-section").then(({ SaasTimelineRelatedSection }) => withSectionLoaded(SaasTimelineRelatedSection)),
  { ssr: false },
);
const SaasFaqCtaSection = dynamic<{ onLoaded: () => void }>(
  () => import("./faq-cta-section").then(({ SaasFaqCtaSection }) => withSectionLoaded(SaasFaqCtaSection)),
  { ssr: false },
);

export function SaasSections() {
  return (
    <>
      <SaasHeroStatsSection />
      <ViewportDeferredSection Section={SaasTenancyArchitectureSection} estimatedHeight={{ wide: 694, narrow: 1337 }} />
      <ViewportDeferredSection Section={SaasPricingSection} estimatedHeight={{ wide: 593, narrow: 691 }} />
      <ViewportDeferredSection Section={SaasBillingSection} estimatedHeight={{ wide: 482, narrow: 898 }} />
      <ViewportDeferredSection Section={SaasUsageMeteringSection} estimatedHeight={{ wide: 652, narrow: 1295 }} />
      <ViewportDeferredSection Section={SaasAccessRetentionSection} estimatedHeight={{ wide: 464, narrow: 891 }} />
      <ViewportDeferredSection Section={SaasTimelineRelatedSection} estimatedHeight={{ wide: 977, narrow: 1479 }} />
      <ViewportDeferredSection Section={SaasFaqCtaSection} estimatedHeight={{ wide: 1134, narrow: 1283 }} />
    </>
  );
}
