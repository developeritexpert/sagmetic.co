import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { CommercialIndustryPage } from "@/features/industries/commercial-industry-page";
import { SMALL_BUSINESS_CONFIG } from "@/features/small-business/small-business-data";

export const metadata: Metadata = {
  title: "Small Business Software Development | Sagmetic.co",
  description:
    "Custom client portals, internal operations apps, and QuickBooks/CRM automations for small businesses—fixed scope, 4–8 week delivery, and full code ownership.",
};

export default function SmallBusinessPage() {
  return (
    <SitePageShell>
      <CommercialIndustryPage config={SMALL_BUSINESS_CONFIG} />
    </SitePageShell>
  );
}

