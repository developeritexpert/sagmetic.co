import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { AboutPageSections } from "@/features/company/about-page-sections";

export const metadata: Metadata = {
  title: "About Sagmetic.co | Senior Software Engineering Agency",
  description:
    "Learn how Sagmetic.co delivers custom software, AI platforms, and cloud systems with senior in-house engineers, fixed scope, and 100% client IP ownership.",
};

export default function AboutPage() {
  return (
    <SitePageShell>
      <AboutPageSections />
    </SitePageShell>
  );
}

