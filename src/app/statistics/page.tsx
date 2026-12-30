import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { StatisticsPageSections } from "@/features/company/statistics-page-sections";

export const metadata: Metadata = {
  title: "Engineering Statistics & Delivery Benchmarks | Sagmetic.co",
  description:
    "Explore Sagmetic.co's engineering statistics across 315+ builds: 6–10 week MVPs, 99.98% production uptime, 94% multi-year retention, and 100% IP ownership.",
};

export default function StatisticsPage() {
  return (
    <SitePageShell>
      <StatisticsPageSections />
    </SitePageShell>
  );
}

