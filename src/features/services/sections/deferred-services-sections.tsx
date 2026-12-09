"use client";

import dynamic from "next/dynamic";
import { ViewportDeferredSection, withSectionLoaded } from "@/components/viewport-deferred-section";
import { ServicesHeroStatsSection } from "./services-hero-stats-section";

const ServicesCoverageSection = dynamic<{ onLoaded: () => void }>(
  () => import("./services-coverage-section").then(({ ServicesCoverageSection }) => withSectionLoaded(ServicesCoverageSection)),
  { ssr: false },
);
const ServicesCatalogueSection = dynamic<{ onLoaded: () => void }>(
  () => import("./services-catalogue-section").then(({ ServicesCatalogueSection }) => withSectionLoaded(ServicesCatalogueSection)),
  { ssr: false },
);
const ServicesEngagementsPricingSection = dynamic<{ onLoaded: () => void }>(
  () => import("./services-engagements-pricing-section").then(({ ServicesEngagementsPricingSection }) => withSectionLoaded(ServicesEngagementsPricingSection)),
  { ssr: false },
);
const ServicesEvaluationSection = dynamic<{ onLoaded: () => void }>(
  () => import("./services-evaluation-section").then(({ ServicesEvaluationSection }) => withSectionLoaded(ServicesEvaluationSection)),
  { ssr: false },
);
const ServicesTimelineStandardsSection = dynamic<{ onLoaded: () => void }>(
  () => import("./services-timeline-standards-section").then(({ ServicesTimelineStandardsSection }) => withSectionLoaded(ServicesTimelineStandardsSection)),
  { ssr: false },
);
const ServicesFaqCtaSection = dynamic<{ onLoaded: () => void }>(
  () => import("./services-faq-cta-section").then(({ ServicesFaqCtaSection }) => withSectionLoaded(ServicesFaqCtaSection)),
  { ssr: false },
);

export function DeferredServicesSections() {
  return (
    <>
      <ServicesHeroStatsSection />
      <ViewportDeferredSection Section={ServicesCoverageSection} estimatedHeight={{ wide: 784, narrow: 1241 }} />
      <ViewportDeferredSection id="catalogue" Section={ServicesCatalogueSection} estimatedHeight={{ wide: 893, narrow: 1387 }} />
      <ViewportDeferredSection Section={ServicesEngagementsPricingSection} estimatedHeight={{ wide: 1399, narrow: 2384 }} />
      <ViewportDeferredSection Section={ServicesEvaluationSection} estimatedHeight={{ wide: 479, narrow: 895 }} />
      <ViewportDeferredSection Section={ServicesTimelineStandardsSection} estimatedHeight={{ wide: 1447, narrow: 2397 }} />
      <ViewportDeferredSection Section={ServicesFaqCtaSection} estimatedHeight={{ wide: 1350, narrow: 1540 }} />
    </>
  );
}
