import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { AiPageSections } from "@/features/ai-development/sections/ai-page-sections";

export const metadata: Metadata = {
  title: "AI Development Services | Sagmetic.co",
  description:
    "Production AI applications, private LLMs, permission-aware RAG pipelines, and multi-step agents engineered with automated evals and full IP ownership.",
};

export default function AiDevelopmentPage() {
  return (
    <SitePageShell>
      <AiPageSections />
    </SitePageShell>
  );
}
