import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { REGULATED_INDUSTRIES } from "@/features/industries/regulated-industry-data";
import { RegulatedIndustryTemplate } from "@/features/industries/regulated-industry-template";

export const metadata: Metadata = {
  title: "Education & EdTech Software Development | Sagmetic Infotech",
  description:
    "FERPA-aligned learning management systems, LTI 1.3 integrations, and high-concurrency assessment platforms for schools, universities, and EdTech.",
};

export default function EducationPage() {
  return (
    <SitePageShell>
      <RegulatedIndustryTemplate config={REGULATED_INDUSTRIES.education} />
    </SitePageShell>
  );
}
