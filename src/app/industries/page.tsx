import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { AGRICULTURE_CONFIG } from "@/features/industries/agriculture-data";
import { CommercialIndustryPage } from "@/features/industries/commercial-industry-page";

export const metadata: Metadata = {
  title: "Agriculture & AgTech Software Development | Sagmetic.co",
  description:
    "Offline-first scouting apps, IoT irrigation & soil telemetry, harvest scale-ticket logistics, and FSMA 204 traceability software for agriculture.",
};

export default function IndustriesAgriculturePage() {
  return (
    <SitePageShell>
      <CommercialIndustryPage config={AGRICULTURE_CONFIG} />
    </SitePageShell>
  );
}

