import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { COMMERCIAL_SHOWCASE_DATA } from "@/features/industries/commercial-showcase-data";
import { CommercialShowcaseTemplate } from "@/features/industries/commercial-showcase-template";

export const metadata: Metadata = {
  title: "Real Estate & PropTech Software Engineering | Sagmetic Infotech",
  description:
    "MLS/IDX property search portals, PostGIS map discovery, landlord-tenant workflow automation, and AI lease intelligence.",
};

export default function RealEstatePage() {
  return (
    <SitePageShell>
      <CommercialShowcaseTemplate config={COMMERCIAL_SHOWCASE_DATA["real-estate"]} />
    </SitePageShell>
  );
}
