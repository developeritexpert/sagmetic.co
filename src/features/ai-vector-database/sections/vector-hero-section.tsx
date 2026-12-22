import { LlmSystemsHero } from "@/components/services/llm-systems-hero";

export function VectorHeroSection() {
  return (
    <LlmSystemsHero
      headingId="vector-heading"
      badge="Vector Database Setup"
      title={{
        first: "High-recall retrieval,",
        second: "scoped to every tenant.",
      }}
      description="We design and deploy production vector search and hybrid indexing pipelines using pgvector, Qdrant, Pinecone, or Weaviate — with document-level ACLs, incremental sync, and measurable Recall@K benchmarks."
      primaryCta={{ label: "Plan your retrieval stack", href: "/contact?topic=vector-database" }}
      secondaryCta={{ label: "Explore RAG systems", href: "/ai/rag" }}
      highlights={[
        "Hybrid semantic + BM25 search",
        "Row-level tenant ACLs",
        "Benchmarked Recall@K",
      ]}
    />
  );
}
