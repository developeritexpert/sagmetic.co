import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { COMMERCIAL_SHOWCASE_DATA } from "@/features/industries/commercial-showcase-data";
import { CommercialShowcaseTemplate } from "@/features/industries/commercial-showcase-template";

export const metadata: Metadata = {
  title: "eCommerce & Retail Software Engineering | Sagmetic Infotech",
  description:
    "Headless Next.js storefronts, Shopify Plus extensions, real-time ERP/WMS inventory sync, and B2B wholesale ordering portals.",
};

export default function EcommercePage() {
  return (
    <SitePageShell>
      <CommercialShowcaseTemplate config={COMMERCIAL_SHOWCASE_DATA.ecommerce} />
    </SitePageShell>
  );
}
