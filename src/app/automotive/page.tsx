import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { COMMERCIAL_SHOWCASE_DATA } from "@/features/industries/commercial-showcase-data";
import { CommercialShowcaseTemplate } from "@/features/industries/commercial-showcase-template";

export const metadata: Metadata = {
  title: "Automotive & Mobility Software Engineering | Sagmetic Infotech",
  description:
    "Connected-vehicle MQTT telemetry, digital retailing & VIN configurators, DMS/service-bay integrations, and fleet analytics.",
};

export default function AutomotivePage() {
  return (
    <SitePageShell>
      <CommercialShowcaseTemplate config={COMMERCIAL_SHOWCASE_DATA.automotive} />
    </SitePageShell>
  );
}
