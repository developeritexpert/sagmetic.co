import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { BlogPageSections } from "@/features/company/blog-page-sections";

export const metadata: Metadata = {
  title: "Engineering Blog | Sagmetic.co",
  description:
    "Architecture notes, AI evaluation patterns, legacy migration strategies, and production engineering lessons from Sagmetic.co.",
};

export default function BlogPage() {
  return (
    <SitePageShell>
      <BlogPageSections />
    </SitePageShell>
  );
}

