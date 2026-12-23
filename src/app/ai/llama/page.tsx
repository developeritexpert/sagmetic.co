import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { AI_PLATFORMS } from "@/features/ai-platforms/ai-platform-data";
import { AiPlatformPageSections } from "@/features/ai-platforms/ai-platform-page";

const config = AI_PLATFORMS.llama;

export const metadata: Metadata = {
  title: config.metaTitle,
  description: config.metaDescription,
};

export default function LlamaPage() {
  return (
    <SitePageShell>
      <AiPlatformPageSections config={config} />
    </SitePageShell>
  );
}
