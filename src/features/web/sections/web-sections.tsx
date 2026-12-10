import { WebFaqCtaSection } from "./faq-cta-section";
import { WebFeaturedProjectsSection } from "./featured-projects-section";
import { WebHeroStatsSection } from "./hero-stats-section";
import { WebPlatformComparisonSection } from "./platform-comparison-section";
import { WebProcessSection } from "./process-section";
import { WebServicesGridSection } from "./services-grid-section";
import { WebStandardsSection } from "./standards-section";
import { WebTestimonialsSection } from "./testimonials-section";

export function WebSections() {
  return (
    <>
      <WebHeroStatsSection />
      <WebFeaturedProjectsSection />
      <div id="web-services"><WebServicesGridSection /></div>
      <WebStandardsSection />
      <WebProcessSection />
      <WebPlatformComparisonSection />
      <WebTestimonialsSection />
      <WebFaqCtaSection />
    </>
  );
}
