"use client";

import { useState } from "react";
import { ComparisonTableSection } from "@/components/services/extra-sections";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type {
  ServicePageData,
  TableSectionData,
} from "@/components/services/service-page.types";
import { VectorHeroSection } from "./vector-hero-section";

const stats: ServicePageData["stats"] = [
  { value: "<35ms", label: "P95 Query Latency", note: "HNSW + metadata pre-filtering" },
  { value: "99.1%", label: "Recall@10 Accuracy", note: "Hybrid semantic + BM25 + rerank" },
  { value: "Row-Level", label: "Tenant ACL Isolation", note: "Filtered before vector scoring" },
  { value: "0 Downtime", label: "Live Re-Indexing", note: "Blue/green embedding swaps" },
];

const SEARCH_MODES = [
  {
    id: "hybrid",
    label: "Hybrid + Rerank",
    latency: "31ms",
    results: [
      { doc: "enterprise_soc2_controls.pdf", chunk: "§4.2 Row-Level Encryption", score: "0.96", acl: "org:acme" },
      { doc: "api_rate_limits_v3.md", chunk: "§1.4 Burst Quotas & Retry", score: "0.92", acl: "org:acme" },
      { doc: "msa_2026_addendum.pdf", chunk: "§8.1 Data Residency Terms", score: "0.89", acl: "org:acme" },
    ],
  },
  {
    id: "dense",
    label: "Dense HNSW",
    latency: "19ms",
    results: [
      { doc: "enterprise_soc2_controls.pdf", chunk: "§4.2 Row-Level Encryption", score: "0.91", acl: "org:acme" },
      { doc: "security_whitepaper.pdf", chunk: "§2.1 KMS Key Rotation", score: "0.86", acl: "org:acme" },
      { doc: "msa_2026_addendum.pdf", chunk: "§8.1 Data Residency Terms", score: "0.83", acl: "org:acme" },
    ],
  },
  {
    id: "bm25",
    label: "BM25 Exact",
    latency: "11ms",
    results: [
      { doc: "api_rate_limits_v3.md", chunk: "§1.4 HTTP 429 Headers", score: "0.94", acl: "org:acme" },
      { doc: "enterprise_soc2_controls.pdf", chunk: "§4.2 AES-256-GCM", score: "0.84", acl: "org:acme" },
      { doc: "runbook_failover.md", chunk: "§3.0 Multi-Region DNS", score: "0.79", acl: "org:acme" },
    ],
  },
];

const ENGINEERING_PILLARS = [
  {
    num: "01",
    tag: "PARENT-CHILD CHUNKS",
    title: "Structure-Aware Chunking",
    description:
      "Preserve markdown headings, PDF tables, and code blocks with parent-child chunk hierarchies instead of arbitrary token splits.",
  },
  {
    num: "02",
    tag: "DENSE + BM25",
    title: "Hybrid Search + Cross-Encoder Reranking",
    description:
      "Combine dense embeddings with BM25 lexical matching and cross-encoder reranking so both semantic concepts and exact IDs rank first.",
  },
  {
    num: "03",
    tag: "CDC & WEBHOOKS",
    title: "Incremental Sync & Webhooks",
    description:
      "Watch Notion, Drive, S3, or Postgres CDC streams to upsert changed chunks and delete stale records automatically.",
  },
  {
    num: "04",
    tag: "PRE-FILTERED ACLS",
    title: "Permission-Aware Namespaces",
    description:
      "Enforce user, role, and organization filters directly inside the database query before chunks ever enter an LLM prompt.",
  },
];

const engineMatrix: TableSectionData = {
  eyebrow: "DATABASE SELECTION",
  heading: "Choosing the right vector engine for your stack.",
  description:
    "We deploy inside your existing Postgres cluster when possible, or stand up dedicated vector engines when scale demands it.",
  headers: ["Engine", "Best Fit", "Strength", "Hosting Model"],
  rows: [
    ["Postgres + pgvector", "Teams already on Postgres (<50M vectors)", "ACID joins + row-level security", "RDS, Cloud SQL, Supabase"],
    ["Qdrant", "High-throughput filtered hybrid search", "Fast payload filtering + sparse vectors", "Self-hosted VPC or Qdrant Cloud"],
    ["Pinecone", "Serverless zero-ops scaling", "Managed namespaces & autoscaling", "Managed SaaS / AWS PrivateLink"],
    ["Weaviate", "Built-in multi-modal & hybrid modules", "GraphQL + native BM25 fusion", "Self-hosted K8s or Weaviate Cloud"],
  ],
};

const faq: ServicePageData["faq"] = {
  eyebrow: "QUESTIONS",
  heading: "Vector database questions.",
  description: "Answers on pgvector vs. dedicated vector DBs, chunking, and re-indexing.",
  defaultOpenIndex: 0,
  items: [
    {
      question: "Should we use pgvector or a dedicated vector database?",
      paragraphs: [
        "If you are already running PostgreSQL and have under 20–50M vectors, pgvector with HNSW indexes is usually the best choice because it keeps permissions, transactional data, and embeddings in one database.",
      ],
    },
    {
      question: "How do we switch embedding models without breaking production search?",
      paragraphs: [
        "We build versioned embedding tables/collections with dual-write or blue/green index swaps so you can backfill and evaluate a new embedding model before cutting over traffic.",
      ],
    },
    {
      question: "How do you measure if retrieval quality is actually improving?",
      paragraphs: [
        "We create a golden query-to-document evaluation set and track Recall@K, MRR, and NDCG in CI whenever chunking rules, weights, or embedding models change.",
      ],
    },
  ],
};

const bottomCta: ServicePageData["bottomCta"] = {
  heading: "Ready to build a retrieval layer your AI can trust?",
  description:
    "Tell us about your document volume, update frequency, and permission model — we will design the vector indexing and search stack.",
  primaryCta: { label: "Scope your vector setup", href: "/contact?topic=vector-database" },
  secondaryCta: { label: "Explore RAG Systems", href: "/ai/rag" },
};

function VectorSimulatorSection() {
  const [mode, setMode] = useState(SEARCH_MODES[0].id);
  const current = SEARCH_MODES.find((m) => m.id === mode) ?? SEARCH_MODES[0];

  return (
    <section className="border-b border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
      <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-[0.9fr_1.1fr] items-center gap-12 max-[960px]:grid-cols-1 max-[960px]:gap-8 max-[560px]:w-[calc(100%-32px)]">
        <div>
          <p className="mb-3 font-mono text-[9.5px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
            Live index comparison
          </p>
          <h2 className="m-0 font-sans text-[clamp(30px,4vw,44px)] font-semibold leading-[1.06] tracking-[-.045em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            Tune recall, latency, and tenant isolation together.
          </h2>
          <p className="mt-4 mb-0 text-[14.5px] leading-[1.7] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            Pure dense similarity misses exact SKUs and error codes. Switch search
            modes to see how hybrid retrieval + cross-encoder reranking surfaces
            the right chunks inside strict tenant boundaries.
          </p>
        </div>

        {/* Interactive Hybrid Retrieval Simulator */}
        <div className="overflow-hidden rounded-2xl border border-[var(--border-light)] bg-white shadow-[0_24px_60px_-24px_rgba(15,23,42,0.16)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-light)] bg-[#fafafb] px-4 py-3 dark:border-[var(--border-dark)] dark:bg-[#141720]">
            <span className="font-mono text-[10px] font-bold tracking-[.12em] text-[var(--text-heading)] uppercase dark:text-[var(--text-light)]">
              RETRIEVAL INDEX SIMULATOR
            </span>
            <div className="flex items-center gap-1">
              {SEARCH_MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id)}
                  className={`cursor-pointer rounded-md px-2.5 py-1 font-mono text-[10px] font-semibold transition-colors ${
                    mode === m.id
                      ? "bg-[var(--accent)] text-white"
                      : "text-[var(--text-muted)] hover:bg-black/5 dark:hover:bg-white/10"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5 p-5">
            <div className="flex items-center justify-between font-mono text-[10.5px] text-[var(--text-muted)]">
              <span>FILTER: tenant = &quot;org:acme&quot;</span>
              <span className="font-semibold text-[var(--accent)]">
                p95 {current.latency}
              </span>
            </div>
            {current.results.map((r, i) => (
              <div
                key={r.chunk}
                className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-light)] bg-[#fcfcfd] px-3.5 py-2.5 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] font-bold text-[var(--accent)]">
                      #0{i + 1}
                    </span>
                    <span className="truncate font-mono text-[11px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                      {r.doc}
                    </span>
                  </div>
                  <div className="mt-0.5 pl-6 text-[11px] text-[var(--text-muted)]">
                    {r.chunk}
                  </div>
                </div>
                <span className="shrink-0 rounded bg-[#f4f4f5] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--text-primary)] dark:bg-white/10 dark:text-[var(--text-light)]">
                  {r.score}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function VectorEngineeringSection() {
  return (
    <section className="border-b border-[var(--border-light)] bg-[#fff7f7] py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] max-[560px]:py-14">
      <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-[0.85fr_1.15fr] items-start gap-12 max-[900px]:grid-cols-1 max-[900px]:gap-8 max-[560px]:w-[calc(100%-32px)]">
        <div className="lg:sticky lg:top-24">
          <p className="mb-2.5 font-mono text-[10px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
            RETRIEVAL ENGINEERING
          </p>
          <h2 className="m-0 font-sans text-[clamp(28px,3.6vw,42px)] font-bold leading-[1.08] tracking-[-.04em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            Built for accuracy, not just cosine similarity.
          </h2>
          <p className="mt-4 mb-0 text-[14px] leading-[1.7] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            Default vector setups fail on exact part numbers, stale docs, and
            multi-tenant permissions. We engineer the full retrieval pipeline.
          </p>
          <div className="mt-8 inline-flex items-center gap-4 rounded-xl border border-[var(--border-light)] bg-white px-5 py-4 shadow-2xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
            <span className="font-sans text-[32px] font-bold tracking-tight text-[var(--accent)]">
              99.1%
            </span>
            <div className="text-[12px] leading-[1.4] text-[var(--text-muted)]">
              <div className="font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                Recall@10 Benchmark
              </div>
              <div>Hybrid + Cross-Encoder</div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {ENGINEERING_PILLARS.map((item) => (
            <div
              key={item.num}
              className="rounded-2xl border border-[var(--border-light)] border-l-[3px] border-l-[var(--accent)] bg-white p-6 shadow-2xs dark:border-[var(--border-dark)] dark:border-l-[var(--accent)] dark:bg-[var(--surface-dark)]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10.5px] font-bold text-[var(--accent)]">
                  {item.num} · {item.tag}
                </span>
              </div>
              <h3 className="mt-2.5 mb-2 font-sans text-[18px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                {item.title}
              </h3>
              <p className="m-0 text-[13.5px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function VectorDatabasePageSections() {
  return (
    <>
      <VectorHeroSection />
      <ServiceStatsBar stats={stats} />
      <VectorSimulatorSection />
      <VectorEngineeringSection />
      <ComparisonTableSection data={engineMatrix} />
      <FaqAccordionSection faq={faq} variant="cards" />
      <BottomCtaSection bottomCta={bottomCta} />
    </>
  );
}
