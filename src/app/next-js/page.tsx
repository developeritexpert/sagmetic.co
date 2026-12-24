import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { NextJsPageSections } from "@/features/frontend-frameworks/nextjs-page-sections";

export const metadata: Metadata = {
  title: "Next.js 15 & Edge Engineering | Sagmetic Infotech",
  description:
    "Full-stack Next.js 15 platforms with App Router, Partial Prerendering, Server Actions, Edge Middleware, and portable AWS/Docker deployments.",
};

export default function NextJsPage() {
  return (
    <SitePageShell>
      <NextJsPageSections />
    </SitePageShell>
  );
}
