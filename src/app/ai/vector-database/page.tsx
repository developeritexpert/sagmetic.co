import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { VectorDatabasePageSections } from "@/features/ai-vector-database/sections/vector-page-sections";

export const metadata: Metadata = {
  title: "Vector Database Setup & Hybrid Search | Sagmetic.co",
  description:
    "Design and deploy production vector databases with pgvector, Qdrant, or Pinecone — featuring hybrid search, structure-aware chunking, and row-level ACLs.",
};

export default function VectorDatabasePage() {
  return (
    <SitePageShell>
      <VectorDatabasePageSections />
    </SitePageShell>
  );
}
