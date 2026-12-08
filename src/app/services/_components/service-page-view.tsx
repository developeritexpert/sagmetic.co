import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import type { ServicePageData } from "../service-page.types";
import { ServiceCatalogueSection } from "./catalogue-section";
import {
  EngagementModelsSection,
  PartnerEvaluationSection,
  PricingTableSection,
} from "./engagements-and-pricing";
import {
  ComparisonTableSection,
  FeaturedProjectsSection,
  GridCardsSection,
  NumberedStandardsSection,
  ProcessCardsSection,
  TestimonialsSection,
  TextGridSection,
} from "./extra-sections";
import { EnterpriseSections } from "./enterprise-sections";
import { FaqAccordionSection } from "./faq-accordion";
import {
  ServiceCoverageSection,
  ServiceHeroSection,
  ServiceStatsBar,
} from "./hero-and-stats";
import {
  BottomCtaSection,
  EngineeringStandardsSection,
  TimelineSection,
} from "./process-and-faq";

export function ServicePageView({ data }: { data: ServicePageData }) {
  return (
    <>
      <SiteHeader />
      <main className="bg-white dark:bg-[var(--surface-dark)]">
        {data.enterprise ? (
          <EnterpriseSections data={data.enterprise} />
        ) : (
          <>
            <ServiceHeroSection hero={data.hero} />
            <ServiceStatsBar stats={data.stats} />
            {data.coverage ? <ServiceCoverageSection coverage={data.coverage} /> : null}
            {data.catalogue ? <ServiceCatalogueSection catalogue={data.catalogue} /> : null}
            {data.gridSections?.[0] ? <GridCardsSection data={data.gridSections[0]} /> : null}
            {data.numberedStandards ? <NumberedStandardsSection data={data.numberedStandards} /> : null}
            {data.processCards ? <ProcessCardsSection data={data.processCards} /> : null}
            {data.prePricingTable ? <ComparisonTableSection data={data.prePricingTable} /> : null}
            {data.comparisonTable ? <ComparisonTableSection data={data.comparisonTable} /> : null}
            {data.textGridTop ? <TextGridSection data={data.textGridTop} /> : null}
            {data.gridSections?.[1] ? <GridCardsSection data={data.gridSections[1]} /> : null}
            {data.textGridBottom ? <TextGridSection data={data.textGridBottom} /> : null}
            {data.engagements ? <EngagementModelsSection engagements={data.engagements} /> : null}
            {data.pricing ? <PricingTableSection pricing={data.pricing} /> : null}
            {data.evaluation ? <PartnerEvaluationSection evaluation={data.evaluation} /> : null}
            {data.timeline ? <TimelineSection timeline={data.timeline} /> : null}
            {data.standards ? <EngineeringStandardsSection standards={data.standards} /> : null}
            {data.featuredProjects ? <FeaturedProjectsSection data={data.featuredProjects} /> : null}
            {data.testimonials ? <TestimonialsSection data={data.testimonials} /> : null}
            {data.relatedGrid ? <GridCardsSection data={data.relatedGrid} /> : null}
          </>
        )}
        <FaqAccordionSection faq={data.faq} />
        <BottomCtaSection bottomCta={data.bottomCta} />
      </main>
      <SiteFooter />
    </>
  );
}
