import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { CalculatorPageSections } from "@/features/company/calculator-page-sections";

export const metadata: Metadata = {
  title: "Software Cost Calculator | Sagmetic.co",
  description:
    "Estimate custom software, SaaS, AI, and enterprise portal budgets and delivery timelines with Sagmetic.co's interactive Software Cost Calculator.",
};

export default function CalculatorPage() {
  return (
    <SitePageShell>
      <CalculatorPageSections />
    </SitePageShell>
  );
}

