import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { AiSaasPageSections } from "@/features/ai-saas/sections/ai-saas-page-sections";

export const metadata: Metadata = {
  title: "AI SaaS Development | Sagmetic.co",
  description:
    "Build AI-native SaaS products with multi-tenant context isolation, predictable token unit economics, enterprise zero-retention security, and automated evals.",
};

export default function AiSaasPage() {
  return (
    <SitePageShell>
      <AiSaasPageSections />
    </SitePageShell>
  );
}
