import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { LocationsPageSections } from "@/features/company/locations-page-sections";

export const metadata: Metadata = {
  title: "Locations & Global Delivery Hubs | Sagmetic.co",
  description:
    "Explore Sagmetic.co's US client leadership and global engineering hubs delivering 4–6+ hours of daily overlap, US-aligned IP protection, and 24/7 SRE coverage.",
};

export default function LocationsPage() {
  return (
    <SitePageShell>
      <LocationsPageSections />
    </SitePageShell>
  );
}

