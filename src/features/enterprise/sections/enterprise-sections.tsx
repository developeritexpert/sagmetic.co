import { EnterpriseArchitectureSection } from "./architecture-section";
import { EnterpriseBenefitsSection } from "./benefits-section";
import { EnterpriseCharacteristicsSection } from "./characteristics-section";
import { EnterpriseFaqCtaSection } from "./faq-cta-section";
import { EnterpriseHeroStatsSection } from "./hero-stats-section";
import { EnterpriseIntegrationFirstSection } from "./integration-first-section";
import { EnterpriseOutsourcingSecuritySection } from "./outsourcing-security-section";
import { EnterpriseProcessComparisonSection } from "./process-comparison-section";
import { EnterpriseRbacShowcaseSection } from "./rbac-showcase-section";
import { EnterpriseWhatWeBuildSection } from "./what-we-build-section";
import { EnterpriseWhatYouGetEngageSection } from "./what-you-get-engage-section";

export function EnterprisePageSections() {
  return (
    <>
      <EnterpriseHeroStatsSection />
      <EnterpriseRbacShowcaseSection />

      <EnterpriseCharacteristicsSection />
      <EnterpriseWhatWeBuildSection />
      <EnterpriseArchitectureSection />
      <EnterpriseBenefitsSection />
      <EnterpriseIntegrationFirstSection />
      <EnterpriseProcessComparisonSection />
      <EnterpriseOutsourcingSecuritySection />
      <EnterpriseWhatYouGetEngageSection />
      <EnterpriseFaqCtaSection />
    </>
  );
}
