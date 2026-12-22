import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { DocumentIntelligencePageSections } from "@/features/ai-document-intelligence/sections/doc-intel-page-sections";

export const metadata: Metadata = {
  title: "Document Intelligence & AI Extraction | Sagmetic.co",
  description:
    "Extract structured, validated data from PDFs, invoices, contracts, and scanned forms with layout-aware vision models and human-in-the-loop review.",
};

export default function DocumentIntelligencePage() {
  return (
    <SitePageShell>
      <DocumentIntelligencePageSections />
    </SitePageShell>
  );
}
