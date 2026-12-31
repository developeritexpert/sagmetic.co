import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { GraphicsPageSections } from "@/features/company/graphics-page-sections";

export const metadata: Metadata = {
  title: "Brand Graphics & Design Tokens | Sagmetic.co",
  description:
    "Sagmetic.co brand wordmark, color tokens, and typographic guidelines.",
};

export default function GraphicsPage() {
  return (
    <SitePageShell>
      <GraphicsPageSections />
    </SitePageShell>
  );
}

