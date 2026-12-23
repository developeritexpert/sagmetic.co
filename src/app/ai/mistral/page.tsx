import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { AI_PLATFORMS } from "@/features/ai-platforms/ai-platform-data";
import { AiPlatformPageSections } from "@/features/ai-platforms/ai-platform-page";

const config = AI_PLATFORMS.mistral;

export const metadata: Metadata = {
  title: config.metaTitle,
  description: config.metaDescription,
};

export default function MistralPage() {
  return (
    <SitePageShell>
      <AiPlatformPageSections config={config} />
    </SitePageShell>
  );
}
