import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { AiWorkflowAutomationPageSections } from "@/features/ai-workflow-automation/sections/workflow-page-sections";

export const metadata: Metadata = {
  title: "Workflow Automation | Sagmetic.co",
  description:
    "Build and deploy production-ready agentic workflow automation with human-in-the-loop approvals, clear unit economics, and private cloud support.",
};

export default function WorkflowAutomationPage() {
  return (
    <SitePageShell>
      <AiWorkflowAutomationPageSections />
    </SitePageShell>
  );
}
