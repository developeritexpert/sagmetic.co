import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { AiFrameworksSections } from "@/features/ai-ml/ai-frameworks-sections";

export const metadata: Metadata = {
  title: "AI Frameworks & ML Engineering | Sagmetic.co",
  description:
    "Production PyTorch, TensorFlow, vLLM, vector database, and MCP agent frameworks engineered by Sagmetic.co.",
};

export default function AiFrameworksPage() {
  return (
    <SitePageShell>
      <AiFrameworksSections />
    </SitePageShell>
  );
}

