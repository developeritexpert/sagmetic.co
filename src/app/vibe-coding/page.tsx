import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { VibeCodingPageSections } from "@/features/ai-ml/vibe-coding-page-sections";

export const metadata: Metadata = {
  title: "Vibe Coding & AI-Assisted Builds | Sagmetic Infotech",
  description:
    "Ship working software 2–3x faster with AI coding velocity and senior engineers in the loop—clean TypeScript, audited security, and 100% IP ownership.",
};

export default function VibeCodingPage() {
  return (
    <SitePageShell>
      <VibeCodingPageSections />
    </SitePageShell>
  );
}
