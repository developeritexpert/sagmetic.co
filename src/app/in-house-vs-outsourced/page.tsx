import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { ComparePageSections } from "@/features/company/compare-page-sections";
import { COMPARE_PAGES } from "@/features/company/compare-pages-data";

const config = COMPARE_PAGES["in-house-vs-outsourced"];

export const metadata: Metadata = {
  title: config.metaTitle,
  description: config.metaDescription,
};

export default function InHouseVsOutsourcedPage() {
  return (
    <SitePageShell>
      <ComparePageSections config={config} />
    </SitePageShell>
  );
}

