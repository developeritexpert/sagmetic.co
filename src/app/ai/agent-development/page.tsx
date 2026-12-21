import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { AiAgentDevelopmentPageSections } from "@/features/ai-agent-development/sections/agent-page-sections";

export const metadata: Metadata = {
  title: "AI Agent Development | Sagmetic.co",
  description:
    "Design, evaluate, and scale autonomous AI agents with deterministic reasoning, multi-tool orchestration, and self-healing memory.",
};

export default function AiAgentDevelopmentPage() {
  return (
    <SitePageShell>
      <AiAgentDevelopmentPageSections />
    </SitePageShell>
  );
}
