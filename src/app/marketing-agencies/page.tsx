import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { COMMERCIAL_SHOWCASE_DATA } from "@/features/industries/commercial-showcase-data";
import { CommercialShowcaseTemplate } from "@/features/industries/commercial-showcase-template";

export const metadata: Metadata = {
  title: "Marketing Agencies & MarTech Engineering | Sagmetic Infotech",
  description:
    "White-label web platforms, multi-client ad attribution dashboards, headless CMS builds, and AI lead-ops workflows for agencies.",
};

export default function MarketingAgenciesPage() {
  return (
    <SitePageShell>
      <CommercialShowcaseTemplate config={COMMERCIAL_SHOWCASE_DATA["marketing-agencies"]} />
    </SitePageShell>
  );
}
