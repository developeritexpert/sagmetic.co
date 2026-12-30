import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { OpenSourceSections } from "@/features/company/open-source-sections";

export const metadata: Metadata = {
  title: "Open Source Toolkits & Modules | Sagmetic.co",
  description:
    "Explore Sagmetic.co's open-source TypeScript packages, MCP guardrails, Terraform SOC 2 baselines, and Playwright CI testing kits.",
};

export default function OpenSourcePage() {
  return (
    <SitePageShell>
      <OpenSourceSections />
    </SitePageShell>
  );
}

