import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { PrivateLlmPageSections } from "@/features/private-llm/sections/private-llm-page-sections";

export const metadata: Metadata = {
  title: "Private LLM Development | Sagmetic.co",
  description:
    "Build and deploy private LLM applications inside your cloud or on-premise environment, with controlled data access, evaluation, and operational ownership.",
};

export default function PrivateLlmDevelopmentPage() {
  return (
    <SitePageShell>
      <PrivateLlmPageSections />
    </SitePageShell>
  );
}
