import type { Metadata } from "next";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { TechnologiesPageSections } from "@/features/technologies/technologies-page-sections";

export const metadata: Metadata = {
  title: "Technologies & Engineering Stack | Sagmetic Infotech",
  description:
    "Explore the AI platforms, backend languages, frontend frameworks, mobile runtimes, cloud providers, and databases Sagmetic Infotech ships in production.",
};

export default function TechnologiesPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <TechnologiesPageSections />
      </main>
      <SiteFooter />
    </>
  );
}
