import type { Metadata } from "next";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { ServicesCatalogueSection } from "@/features/services/sections/services-catalogue-section";
import { ServicesCoverageSection } from "@/features/services/sections/services-coverage-section";
import { ServicesEngagementsPricingSection } from "@/features/services/sections/services-engagements-pricing-section";
import { ServicesEvaluationSection } from "@/features/services/sections/services-evaluation-section";
import { ServicesFaqCtaSection } from "@/features/services/sections/services-faq-cta-section";
import { ServicesHeroStatsSection } from "@/features/services/sections/services-hero-stats-section";
import { ServicesTimelineStandardsSection } from "@/features/services/sections/services-timeline-standards-section";

export const metadata: Metadata = {
  title: "Software Development Services | DEV.co",
  description:
    "Discovery, design, build, QA, cloud and support — staffed in house, so nothing falls into the gap between vendors.",
};

export default function ServicesPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-white dark:bg-[var(--surface-dark)]">
        <ServicesHeroStatsSection />
        <ServicesCoverageSection />
        <ServicesCatalogueSection />
        <ServicesEngagementsPricingSection />
        <ServicesEvaluationSection />
        <ServicesTimelineStandardsSection />
        <ServicesFaqCtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
