import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { RagPageSections } from "@/features/rag/sections/rag-page-sections";

export const metadata: Metadata = {
  title: "RAG Development Services | Sagmetic.co",
  description:
    "Build retrieval-augmented generation systems that connect language models to trusted company knowledge, with permission-aware search, citations, and measurable answer quality.",
};

export default function RagDevelopmentPage() {
  return (
    <SitePageShell>
      <RagPageSections />
    </SitePageShell>
  );
}
