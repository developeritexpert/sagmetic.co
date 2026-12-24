import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { PortfolioPageSections } from "@/features/work/portfolio-page-sections";

export const metadata: Metadata = {
  title: "Work Portfolio & Case Studies | Sagmetic Infotech",
  description:
    "Explore 315+ custom software, AI, cloud, and mobile engineering builds delivered for Groupon, Staples, PepsiCo, emoov, Monumetric, and high-growth startups.",
};

export default function PortfolioPage() {
  return (
    <SitePageShell>
      <PortfolioPageSections />
    </SitePageShell>
  );
}
