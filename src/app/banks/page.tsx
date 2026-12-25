import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { REGULATED_INDUSTRIES } from "@/features/industries/regulated-industry-data";
import { RegulatedIndustryTemplate } from "@/features/industries/regulated-industry-template";

export const metadata: Metadata = {
  title: "Banking & Core Treasury Software | Sagmetic Infotech",
  description:
    "PCI-DSS 4.0 digital banking channels, ISO 20022 payment rails, and real-time AML/KYC compliance consoles engineered for core ledger parity.",
};

export default function BanksPage() {
  return (
    <SitePageShell>
      <RegulatedIndustryTemplate config={REGULATED_INDUSTRIES.banks} />
    </SitePageShell>
  );
}
