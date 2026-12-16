import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { PrototypingPageSections } from "@/features/prototyping/sections/prototyping-page-sections";

export const metadata: Metadata = {
  title: "Product Prototyping Services | Sagmetic.co",
  description:
    "Turn an early product idea into a testable experience with UX flows, interactive prototypes, and practical user validation.",
};

export default function PrototypingPage() {
  return (
    <SitePageShell>
      <PrototypingPageSections />
    </SitePageShell>
  );
}
