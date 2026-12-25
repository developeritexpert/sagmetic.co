import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { FinancePageSections } from "@/features/industries/finance-page-sections";

export const metadata: Metadata = {
  title: "Financial Services & FinTech Software Engineering | Sagmetic Infotech",
  description:
    "Audit-grade payment ledgers, sub-10ms trading & execution routers, AI underwriting, and SOC 2 / PCI compliant FinTech software.",
};

export default function FinancePage() {
  return (
    <SitePageShell>
      <FinancePageSections />
    </SitePageShell>
  );
}
