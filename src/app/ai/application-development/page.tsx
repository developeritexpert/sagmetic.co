import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { AiApplicationDevelopmentPageSections } from "@/features/ai-application-development/sections/ai-app-page-sections";

export const metadata: Metadata = {
  title: "AI Application Development | Sagmetic.co",
  description:
    "Design, orchestrate, and deploy production-grade AI applications with deterministic workflows, streaming UI, permission-aware RAG, and automated evals.",
};

export default function AiApplicationDevelopmentPage() {
  return (
    <SitePageShell>
      <AiApplicationDevelopmentPageSections />
    </SitePageShell>
  );
}
