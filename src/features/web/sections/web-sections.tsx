"use client";

import dynamic from "next/dynamic";
import { ViewportDeferredSection, withSectionLoaded } from "@/components/viewport-deferred-section";
import { WebHeroStatsSection } from "./hero-stats-section";

const WebServicesGridSection = dynamic<{ onLoaded: () => void }>(
  () => import("./services-grid-section").then(({ WebServicesGridSection }) => withSectionLoaded(WebServicesGridSection)),
  { ssr: false },
);
const WebStandardsSection = dynamic<{ onLoaded: () => void }>(
  () => import("./standards-section").then(({ WebStandardsSection }) => withSectionLoaded(WebStandardsSection)),
  { ssr: false },
);
const WebProcessSection = dynamic<{ onLoaded: () => void }>(
  () => import("./process-section").then(({ WebProcessSection }) => withSectionLoaded(WebProcessSection)),
  { ssr: false },
);
const WebPlatformComparisonSection = dynamic<{ onLoaded: () => void }>(
  () => import("./platform-comparison-section").then(({ WebPlatformComparisonSection }) => withSectionLoaded(WebPlatformComparisonSection)),
  { ssr: false },
);
const WebFeaturedProjectsSection = dynamic<{ onLoaded: () => void }>(
  () => import("./featured-projects-section").then(({ WebFeaturedProjectsSection }) => withSectionLoaded(WebFeaturedProjectsSection)),
  { ssr: false },
);
const WebTestimonialsSection = dynamic<{ onLoaded: () => void }>(
  () => import("./testimonials-section").then(({ WebTestimonialsSection }) => withSectionLoaded(WebTestimonialsSection)),
  { ssr: false },
);
const WebFaqCtaSection = dynamic<{ onLoaded: () => void }>(
  () => import("./faq-cta-section").then(({ WebFaqCtaSection }) => withSectionLoaded(WebFaqCtaSection)),
  { ssr: false },
);

export function WebSections() {
  return (
    <>
      <WebHeroStatsSection />
      <ViewportDeferredSection Section={WebFeaturedProjectsSection} estimatedHeight={{ wide: 603, narrow: 1241 }} />
      <ViewportDeferredSection id="web-services" Section={WebServicesGridSection} estimatedHeight={{ wide: 893, narrow: 1761 }} />
      <ViewportDeferredSection Section={WebStandardsSection} estimatedHeight={{ wide: 1304, narrow: 1854 }} />
      <ViewportDeferredSection Section={WebProcessSection} estimatedHeight={{ wide: 381, narrow: 954 }} />
      <ViewportDeferredSection Section={WebPlatformComparisonSection} estimatedHeight={{ wide: 593, narrow: 753 }} />
      <ViewportDeferredSection Section={WebTestimonialsSection} estimatedHeight={{ wide: 411, narrow: 772 }} />
      <ViewportDeferredSection Section={WebFaqCtaSection} estimatedHeight={{ wide: 1611, narrow: 1712 }} />
    </>
  );
}
