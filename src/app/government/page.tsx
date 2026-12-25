import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { REGULATED_INDUSTRIES } from "@/features/industries/regulated-industry-data";
import { RegulatedIndustryTemplate } from "@/features/industries/regulated-industry-template";

export const metadata: Metadata = {
  title: "Government & Public Sector Software | Sagmetic Infotech",
  description:
    "WCAG 2.1 AA citizen portals, legacy system modernization, and zero-trust public sector platforms built for sovereign cloud and agency ownership.",
};

export default function GovernmentPage() {
  return (
    <SitePageShell>
      <RegulatedIndustryTemplate config={REGULATED_INDUSTRIES.government} />
    </SitePageShell>
  );
}
