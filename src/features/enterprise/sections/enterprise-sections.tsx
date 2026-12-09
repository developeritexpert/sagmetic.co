"use client";

import dynamic from "next/dynamic";
import { ViewportDeferredSection, withSectionLoaded } from "@/components/viewport-deferred-section";
import { EnterpriseHeroStatsSection } from "./hero-stats-section";

const EnterpriseCharacteristicsSection = dynamic<{ onLoaded: () => void }>(
  () => import("./characteristics-section").then(({ EnterpriseCharacteristicsSection }) => withSectionLoaded(EnterpriseCharacteristicsSection)),
  { ssr: false },
);
const EnterpriseWhatWeBuildSection = dynamic<{ onLoaded: () => void }>(
  () => import("./what-we-build-section").then(({ EnterpriseWhatWeBuildSection }) => withSectionLoaded(EnterpriseWhatWeBuildSection)),
  { ssr: false },
);
const EnterpriseArchitectureSectionDeferred = dynamic<{ onLoaded: () => void }>(
  () => import("./architecture-section").then(({ EnterpriseArchitectureSection }) => withSectionLoaded(EnterpriseArchitectureSection)),
  { ssr: false },
);
const EnterpriseBenefitsSection = dynamic<{ onLoaded: () => void }>(
  () => import("./benefits-section").then(({ EnterpriseBenefitsSection }) => withSectionLoaded(EnterpriseBenefitsSection)),
  { ssr: false },
);
const EnterpriseIntegrationFirstSection = dynamic<{ onLoaded: () => void }>(
  () => import("./integration-first-section").then(({ EnterpriseIntegrationFirstSection }) => withSectionLoaded(EnterpriseIntegrationFirstSection)),
  { ssr: false },
);
const EnterpriseRbacShowcaseSection = dynamic<{ onLoaded: () => void }>(
  () => import("./rbac-showcase-section").then(({ EnterpriseRbacShowcaseSection }) => withSectionLoaded(EnterpriseRbacShowcaseSection)),
  { ssr: false },
);
const EnterpriseProcessComparisonSection = dynamic<{ onLoaded: () => void }>(
  () => import("./process-comparison-section").then(({ EnterpriseProcessComparisonSection }) => withSectionLoaded(EnterpriseProcessComparisonSection)),
  { ssr: false },
);
const EnterpriseOutsourcingSecuritySection = dynamic<{ onLoaded: () => void }>(
  () => import("./outsourcing-security-section").then(({ EnterpriseOutsourcingSecuritySection }) => withSectionLoaded(EnterpriseOutsourcingSecuritySection)),
  { ssr: false },
);
const EnterpriseWhatYouGetEngageSection = dynamic<{ onLoaded: () => void }>(
  () => import("./what-you-get-engage-section").then(({ EnterpriseWhatYouGetEngageSection }) => withSectionLoaded(EnterpriseWhatYouGetEngageSection)),
  { ssr: false },
);
const EnterpriseFaqCtaSection = dynamic<{ onLoaded: () => void }>(
  () => import("./faq-cta-section").then(({ EnterpriseFaqCtaSection }) => withSectionLoaded(EnterpriseFaqCtaSection)),
  { ssr: false },
);

export function EnterprisePageSections() {
  return (
    <>
      <EnterpriseHeroStatsSection />
      <ViewportDeferredSection Section={EnterpriseCharacteristicsSection} estimatedHeight={{ wide: 503, narrow: 861 }} />
      <ViewportDeferredSection Section={EnterpriseWhatWeBuildSection} estimatedHeight={{ wide: 674, narrow: 1223 }} />
      <ViewportDeferredSection Section={EnterpriseArchitectureSectionDeferred} estimatedHeight={{ wide: 730, narrow: 1058 }} />
      <ViewportDeferredSection Section={EnterpriseBenefitsSection} estimatedHeight={{ wide: 611, narrow: 1250 }} />
      <ViewportDeferredSection Section={EnterpriseIntegrationFirstSection} estimatedHeight={{ wide: 428, narrow: 729 }} />
      <ViewportDeferredSection Section={EnterpriseRbacShowcaseSection} estimatedHeight={{ wide: 641, narrow: 889 }} />
      <ViewportDeferredSection Section={EnterpriseProcessComparisonSection} estimatedHeight={{ wide: 964, narrow: 1601 }} />
      <ViewportDeferredSection Section={EnterpriseOutsourcingSecuritySection} estimatedHeight={{ wide: 945, narrow: 1213 }} />
      <ViewportDeferredSection Section={EnterpriseWhatYouGetEngageSection} estimatedHeight={{ wide: 1141, narrow: 2241 }} />
      <ViewportDeferredSection Section={EnterpriseFaqCtaSection} estimatedHeight={{ wide: 1018, narrow: 1133 }} />
    </>
  );
}
