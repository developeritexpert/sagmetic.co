import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { CareersPageSections } from "@/features/company/careers-page-sections";

export const metadata: Metadata = {
  title: "Careers at Sagmetic.co | Engineering, AI & Design Roles",
  description:
    "Join Sagmetic.co's remote-first engineering team. Explore open roles in full-stack engineering, AI systems, cloud/DevOps, QA automation, and product design.",
};

export default function CareersPage() {
  return (
    <SitePageShell>
      <CareersPageSections />
    </SitePageShell>
  );
}

