import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { ProjectScopeSections } from "@/features/company/project-scope-sections";

export const metadata: Metadata = {
  title: "Project Scope Template & Interactive Spec Builder | Sagmetic.co",
  description:
    "Use Sagmetic.co's free interactive Project Scope Template to define your v1 workflow, integrations, cut list, and delivery timeline in Markdown.",
};

export default function ProjectScopeTemplatePage() {
  return (
    <SitePageShell>
      <ProjectScopeSections />
    </SitePageShell>
  );
}

