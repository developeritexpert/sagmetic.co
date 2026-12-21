import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { CustomLlmPageSections } from "@/features/custom-llm-apps/sections/custom-llm-page-sections";

export const metadata: Metadata = {
  title: "Custom LLM Apps & Branded AI Assistants | Sagmetic.co",
  description:
    "Build branded enterprise AI assistants grounded in your documentation and workflows — with streaming UX, real-time guardrails, and automated evals.",
};

export default function CustomLlmAppsPage() {
  return (
    <SitePageShell>
      <CustomLlmPageSections />
    </SitePageShell>
  );
}
