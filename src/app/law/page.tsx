import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { REGULATED_INDUSTRIES } from "@/features/industries/regulated-industry-data";
import { RegulatedIndustryTemplate } from "@/features/industries/regulated-industry-template";

export const metadata: Metadata = {
  title: "Legal Software & Matter Management | Sagmetic Infotech",
  description:
    "Ethical-wall compliant matter management, contract lifecycle intelligence, and encrypted client deal rooms for law firms and corporate legal teams.",
};

export default function LawPage() {
  return (
    <SitePageShell>
      <RegulatedIndustryTemplate config={REGULATED_INDUSTRIES.law} />
    </SitePageShell>
  );
}
