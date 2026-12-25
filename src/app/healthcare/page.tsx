import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { REGULATED_INDUSTRIES } from "@/features/industries/regulated-industry-data";
import { RegulatedIndustryTemplate } from "@/features/industries/regulated-industry-template";

export const metadata: Metadata = {
  title: "Healthcare & HIPAA Software Development | Sagmetic Infotech",
  description:
    "HIPAA-compliant patient portals, telehealth platforms, and HL7 FHIR EHR integrations engineered with strict PHI encryption and audit trails.",
};

export default function HealthcarePage() {
  return (
    <SitePageShell>
      <RegulatedIndustryTemplate config={REGULATED_INDUSTRIES.healthcare} />
    </SitePageShell>
  );
}
