"use client";

import { useState } from "react";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import { LlmSystemsHero } from "@/components/services/llm-systems-hero";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import {
  NumberedStandardsSection,
  ProcessCardsSection,
} from "@/components/services/extra-sections";
import type {
  NumberedStandardsSectionData,
  ProcessCardsSectionData,
  ServicePageData,
} from "@/components/services/service-page.types";

const hero = {
  badge: "RAG Development",
  title: {
    first: "Answers built from",
    second: "your own knowledge.",
  },
  description:
    "Connect your organization’s knowledge to language models with a retrieval system built for real content, real permissions, and answers your team can verify.",
  primaryCta: { label: "Plan a RAG system", href: "/contact?topic=ai" },
  secondaryCta: { label: "How retrieval works", href: "#rag-pipeline" },
  highlights: [
    "Relevant context from approved sources",
    "Access controls preserved",
    "Results tested against your use case",
  ],
};

const stats: ServicePageData["stats"] = [
  { value: "Hybrid + BM25", label: "RETRIEVAL", note: "Semantic + exact keyword match" },
  { value: "Row-level ACL", label: "PERMISSIONS", note: "Filtered before prompt assembly" },
  { value: "100% Cited", label: "GROUNDING", note: "Linked back to source chunks" },
  { value: "Eval-gated", label: "QUALITY BAR", note: "Faithfulness & recall checked" },
];

const RAG_DEMOS = [
  {
    id: "compliance",
    label: "Compliance",
    query: "What is our retention window for EU customer audit logs?",
    acl: "role:security · region:eu",
    answer:
      "EU customer audit logs are retained for 365 days in encrypted regional storage [1], then automatically purged unless placed under an active legal hold [2].",
    chunks: [
      {
        id: "1",
        doc: "soc2_retention_policy_v4.pdf",
        section: "§3.2 Regional Log Retention",
        score: "0.97",
      },
      {
        id: "2",
        doc: "gdpr_legal_hold_sop.md",
        section: "§1.4 Automated Purge Exceptions",
        score: "0.93",
      },
    ],
  },
  {
    id: "engineering",
    label: "Engineering",
    query: "How do we handle idempotency keys on billing webhook retries?",
    acl: "role:eng · repo:core-api",
    answer:
      "Every webhook handler checks the X-Idempotency-Key header against Redis for 24 hours [1] and returns the cached 200 payload on duplicate deliveries [2].",
    chunks: [
      {
        id: "1",
        doc: "payments_webhook_adr_019.md",
        section: "§2.1 Deduplication Window",
        score: "0.96",
      },
      {
        id: "2",
        doc: "billing_service_runbook.md",
        section: "§4.0 Retry Semantics",
        score: "0.91",
      },
    ],
  },
  {
    id: "contracts",
    label: "Contracts",
    query: "Does the Northstar MSA allow subprocessors outside the US?",
    acl: "role:legal · org:northstar",
    answer:
      "No — Addendum B restricts production data processing to US-East and US-West regions [1], requiring 30 days written notice before adding any new subprocessor [2].",
    chunks: [
      {
        id: "1",
        doc: "northstar_msa_2026_signed.pdf",
        section: "Addendum B · Data Residency",
        score: "0.98",
      },
      {
        id: "2",
        doc: "northstar_dpa_schedule_2.pdf",
        section: "§6.3 Subprocessor Notice",
        score: "0.94",
      },
    ],
  },
];

const RETRIEVAL_STACK = [
  {
    step: "01",
    stage: "INGESTION",
    title: "Document parsing",
    description:
      "Extract usable text and structure from PDFs, tables, scanned files, and internal wikis without losing layout context.",
    spec: "Layout-aware · Tables & OCR",
  },
  {
    step: "02",
    stage: "CHUNKING",
    title: "Chunking & metadata",
    description:
      "Split content around headings and meaning—not arbitrary character counts—while carrying version and ACL tags.",
    spec: "Semantic bounds · Versioned",
  },
  {
    step: "03",
    stage: "INDEXING",
    title: "Embeddings & indexes",
    description:
      "Select embedding models and vector storage tuned for your corpus size, update cadence, and existing database stack.",
    spec: "pgvector · Qdrant · Incremental",
  },
  {
    step: "04",
    stage: "SEARCH",
    title: "Hybrid retrieval",
    description:
      "Combine dense semantic vectors with BM25 lexical matching when exact SKUs, clause IDs, or names matter.",
    spec: "Dense + BM25 · ACL pre-filter",
  },
  {
    step: "05",
    stage: "RANKING",
    title: "Cross-encoder reranking",
    description:
      "Re-score candidate passages so the highest-signal evidence reaches the model context window first.",
    spec: "Top-50 → Top-6 · High precision",
  },
  {
    step: "06",
    stage: "GROUNDING",
    title: "Citations & evaluation",
    description:
      "Link every claim back to its source passage and run automated faithfulness and recall suites before every release.",
    spec: "Inline [1] cites · Golden evals",
  },
];

const PIPELINE_STAGES = [
  {
    id: "ingest",
    step: "01",
    label: "Ingest & normalize",
    timing: "Sync · Event-driven",
    summary: "Parse raw PDFs, Markdown, and SQL records into clean markdown blocks with source, section, and permission metadata.",
    input: "vendor_contract_v4.pdf (28 pages, 4 tables)",
    output: "42 structured blocks · acl: [org:acme, role:legal]",
  },
  {
    id: "embed",
    step: "02",
    label: "Split & embed",
    timing: "~42ms / doc",
    summary: "Generate dense embeddings alongside sparse BM25 tokens so both conceptual questions and exact identifiers match.",
    input: "42 structured blocks + heading hierarchy",
    output: "Dense 1536-d vectors + BM25 lexical index",
  },
  {
    id: "retrieve",
    step: "03",
    label: "Retrieve & rerank",
    timing: "31ms p95",
    summary: "Apply row-level ACL filters before vector lookup, fuse semantic + keyword hits, and rerank down to the strongest passages.",
    input: "Query + user token (org:acme, role:legal)",
    output: "Top 5 verified chunks (score ≥ 0.91)",
  },
  {
    id: "generate",
    step: "04",
    label: "Generate with evidence",
    timing: "100% cited",
    summary: "Assemble a strict grounded prompt that cites exact source IDs and refuses gracefully when evidence is missing.",
    input: "Top 5 verified chunks + citation schema",
    output: "Grounded answer with clickable [1] [2] sources",
  },
];

const standards: NumberedStandardsSectionData = {
  eyebrow: "Built for trustworthy answers",
  heading: "Make every retrieval decision explainable.",
  description:
    "We shape the retrieval pipeline around source quality, user permissions, and evidence—not just similarity scores.",
  items: [
    {
      number: "01",
      title: "Preserve the source structure",
      description:
        "Keep headings, sections, identifiers, and metadata that help retrieval return useful context rather than arbitrary text fragments.",
      bullets: [
        "Choose chunk boundaries for the document type",
        "Track source, version, and update metadata",
      ],
    },
    {
      number: "02",
      title: "Retrieve for the user's task",
      description:
        "Use the right combination of query handling, filters, semantic or lexical search, and reranking for your content.",
      bullets: [
        "Apply access filters before context reaches the model",
        "Tune relevance using real queries and expected sources",
      ],
    },
    {
      number: "03",
      title: "Ground responses in evidence",
      description:
        "Give the model focused context and a clear way to respond when the sources do not support an answer.",
      bullets: [
        "Include citations that lead back to the original source",
        "Avoid confident answers when evidence is insufficient",
      ],
    },
    {
      number: "04",
      title: "Evaluate the full pipeline",
      description:
        "Test retrieval and generation together so a change to indexing, search, or prompting can be checked against the same quality bar.",
      bullets: [
        "Measure relevance and answer faithfulness",
        "Track latency and operating cost alongside quality",
      ],
    },
  ],
};

const process: ProcessCardsSectionData = {
  eyebrow: "How we work",
  heading: "Move from sample questions to a dependable system.",
  steps: [
    {
      number: "01",
      title: "Map the knowledge",
      timing: "DISCOVERY",
      description:
        "Identify trusted sources, content owners, user groups, freshness needs, and the questions the system should answer.",
    },
    {
      number: "02",
      title: "Build a baseline",
      timing: "PROTOTYPE",
      description:
        "Prepare representative documents and queries, then test retrieval approaches against expected source material.",
    },
    {
      number: "03",
      title: "Integrate and validate",
      timing: "IMPLEMENTATION",
      description:
        "Connect permissions, citations, model responses, and evaluation into the product workflow.",
    },
    {
      number: "04",
      title: "Monitor and improve",
      timing: "OPERATIONS",
      description:
        "Use feedback and evaluation results to maintain indexes and improve the pipeline as content and needs change.",
    },
  ],
};

const faq: ServicePageData["faq"] = {
  eyebrow: "RAG questions",
  heading: "Common questions about retrieval systems.",
  description:
    "A few practical considerations when connecting an LLM to your organization’s knowledge.",
  defaultOpenIndex: null,
  items: [
    {
      question: "When should we use RAG instead of fine-tuning?",
      paragraphs: [
        "RAG is often a good fit when answers need current or source-linked information. Fine-tuning changes model behavior or style; it is not a substitute for a permission-aware, regularly updated knowledge source. The best option depends on the use case and evaluation results.",
      ],
    },
    {
      question: "Can users only retrieve information they are allowed to see?",
      paragraphs: [
        "Yes, when access controls are part of the retrieval design. We map source permissions and user identity so restricted content is filtered before it is provided to a model.",
      ],
    },
    {
      question: "How do you keep indexed content up to date?",
      paragraphs: [
        "We define ingestion and refresh behavior around the source systems—such as scheduled syncs, event-driven updates, or explicit re-indexing—and track versions so changes can be observed and corrected.",
      ],
    },
    {
      question: "Will the model always answer with a citation?",
      paragraphs: [
        "The system can provide citations tied to retrieved sources and be evaluated for evidence use. We also design for cases where the available sources are incomplete, so the system can say when it cannot support an answer.",
      ],
    },
    {
      question: "Can we use our existing model and infrastructure?",
      paragraphs: [
        "Usually. Retrieval components can be designed to work with your chosen model provider, private deployment, data platform, and application environment.",
      ],
    },
  ],
};

const bottomCta: ServicePageData["bottomCta"] = {
  heading: "Ready to ground your AI in trusted company knowledge?",
  description:
    "Share your document sources, permission requirements, and target accuracy bar — we will design a retrieval pipeline you can verify.",
  primaryCta: { label: "Plan a RAG system", href: "/contact?topic=ai" },
  secondaryCta: { label: "Explore Vector Databases", href: "/ai/vector-database" },
};

function RagProblemSection() {
  const [activeTab, setActiveTab] = useState(RAG_DEMOS[0].id);
  const current = RAG_DEMOS.find((d) => d.id === activeTab) ?? RAG_DEMOS[0];

  const challenges = [
    "Tables, scans, and complex files need structure-aware extraction.",
    "Content changes over time, so indexes need a reliable refresh path.",
    "Different users must retrieve only the sources they are allowed to see.",
  ];

  return (
    <section className="border-b border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
      <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-[0.9fr_1.1fr] items-start gap-12 max-[960px]:grid-cols-1 max-[960px]:gap-8 max-[560px]:w-[calc(100%-32px)]">
        <div>
          <p className="mb-3 font-mono text-[9.5px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
            Beyond the demo
          </p>
          <h2 className="m-0 font-sans text-[clamp(30px,4vw,46px)] font-semibold leading-[1.06] tracking-[-.045em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            Your knowledge base is messier than a demo dataset.
          </h2>
          <p className="mt-4 mb-0 text-[14.5px] leading-[1.7] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            Production retrieval has to make sense of the documents and systems
            your team actually uses. A plausible answer is not enough if it
            comes from stale context, misses a table, or exposes material to the
            wrong person.
          </p>
          <ul className="mt-6 mb-0 divide-y divide-[var(--border-light)] border-y border-[var(--border-light)] p-0 dark:divide-[var(--border-dark)] dark:border-[var(--border-dark)]">
            {challenges.map((challenge, index) => (
              <li
                key={challenge}
                className="flex items-start gap-3 py-3.5 text-[13px] leading-[1.55] text-[var(--text-body)] dark:text-[var(--text-muted-light)]"
              >
                <span className="mt-0.5 font-mono text-[10px] font-semibold text-[var(--accent)]">
                  0{index + 1}
                </span>
                <span>{challenge}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Interactive RAG Retrieval & Citation Inspector */}
        <div className="overflow-hidden rounded-2xl border border-[var(--border-light)] bg-white shadow-[0_24px_60px_-24px_rgba(15,23,42,0.16)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-light)] bg-[#fafafb] px-4 py-3 dark:border-[var(--border-dark)] dark:bg-[#141720]">
            <span className="font-mono text-[10px] font-bold tracking-[.12em] text-[var(--text-heading)] uppercase dark:text-[var(--text-light)]">
              GROUNDED RETRIEVAL PREVIEW
            </span>
            <div className="flex items-center gap-1">
              {RAG_DEMOS.map((demo) => (
                <button
                  key={demo.id}
                  type="button"
                  onClick={() => setActiveTab(demo.id)}
                  className={`cursor-pointer rounded-md px-2.5 py-1 font-mono text-[10px] font-semibold transition-colors ${
                    activeTab === demo.id
                      ? "bg-[var(--accent)] text-white"
                      : "text-[var(--text-muted)] hover:bg-black/5 dark:hover:bg-white/10"
                  }`}
                >
                  {demo.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4 p-5">
            <div className="rounded-xl border border-[var(--border-light)] bg-[#fcfcfd] p-3.5 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[9.5px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                  User Query
                </span>
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-mono text-[9.5px] font-semibold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                  ACL: {current.acl}
                </span>
              </div>
              <p className="mt-1.5 mb-0 text-[13.5px] font-medium text-[var(--text-heading)] dark:text-[var(--text-light)]">
                &ldquo;{current.query}&rdquo;
              </p>
            </div>

            <div className="rounded-xl border border-[var(--accent)]/20 bg-[#fff7f7] p-4 dark:border-[var(--accent)]/30 dark:bg-[var(--accent)]/10">
              <div className="mb-1.5 flex items-center gap-2 font-mono text-[9.5px] font-semibold tracking-wider text-[var(--accent)] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                Verified Answer
              </div>
              <p className="m-0 text-[13px] leading-[1.65] text-[var(--text-primary)] dark:text-[var(--text-light)]">
                {current.answer}
              </p>
            </div>

            <div>
              <div className="mb-2 font-mono text-[9.5px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                Retrieved &amp; Reranked Sources
              </div>
              <div className="space-y-2">
                {current.chunks.map((chunk) => (
                  <div
                    key={chunk.id}
                    className="flex items-center justify-between gap-3 rounded-lg border border-[var(--border-light)] bg-white px-3.5 py-2.5 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded bg-[var(--accent)]/10 font-mono text-[9.5px] font-bold text-[var(--accent)]">
                          {chunk.id}
                        </span>
                        <span className="truncate font-mono text-[11px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                          {chunk.doc}
                        </span>
                      </div>
                      <div className="mt-0.5 pl-6 text-[11px] text-[var(--text-muted)]">
                        {chunk.section}
                      </div>
                    </div>
                    <span className="shrink-0 rounded bg-[#f4f4f5] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--text-primary)] dark:bg-white/10 dark:text-[var(--text-light)]">
                      score {chunk.score}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function RetrievalStackSection() {
  return (
    <section className="bg-[#0f1117] py-20 text-white max-[560px]:py-14">
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[600px]">
            <p className="mb-2.5 font-mono text-[10px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
              The retrieval stack
            </p>
            <h2 className="m-0 font-sans text-[clamp(28px,3.6vw,42px)] font-bold leading-[1.08] tracking-[-.04em] text-white">
              Build the pieces your corpus actually needs.
            </h2>
          </div>
          <p className="m-0 max-w-[400px] text-[13.5px] leading-[1.65] text-white/65">
            From messy source files to ranked context, every stage affects whether
            a model can find and cite the right evidence.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-3 gap-5 max-[900px]:grid-cols-2 max-[560px]:grid-cols-1">
          {RETRIEVAL_STACK.map((item) => (
            <div
              key={item.step}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#161922] p-6 transition-colors hover:border-[var(--accent)]/50"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-[var(--accent)]/15 px-2.5 py-1 font-mono text-[9.5px] font-semibold tracking-wider text-[var(--accent)]">
                    {item.step} · {item.stage}
                  </span>
                </div>
                <h3 className="mt-4 mb-2 font-sans text-[18px] font-semibold tracking-[-.02em] text-white">
                  {item.title}
                </h3>
                <p className="m-0 text-[13.5px] leading-[1.65] text-white/65">
                  {item.description}
                </p>
              </div>
              <div className="mt-5 border-t border-white/10 pt-3 font-mono text-[10.5px] text-white/50">
                {item.spec}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function RagPipelineSection() {
  const [activeStage, setActiveStage] = useState(PIPELINE_STAGES[2].id);
  const current = PIPELINE_STAGES.find((s) => s.id === activeStage) ?? PIPELINE_STAGES[0];

  return (
    <section
      className="border-b border-[var(--border-light)] bg-[#fafafa] py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] max-[560px]:py-14"
      id="rag-pipeline"
    >
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <div className="max-w-[640px]">
          <p className="mb-2 font-mono text-[9.5px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
            Retrieval pipeline
          </p>
          <h2 className="m-0 font-sans text-[clamp(27px,3.4vw,40px)] font-semibold leading-[1.1] tracking-[-.04em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            Trace every answer from source document to citation.
          </h2>
          <p className="mt-3 mb-0 text-[14px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            Select any stage below to inspect how raw documents are parsed, filtered,
            and verified before a model writes a single token.
          </p>
        </div>

        {/* Interactive 4-stage selector */}
        <div className="mt-10 grid grid-cols-4 gap-3 max-[860px]:grid-cols-2 max-[520px]:grid-cols-1">
          {PIPELINE_STAGES.map((stage) => {
            const isActive = stage.id === activeStage;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveStage(stage.id)}
                className={`cursor-pointer rounded-xl border p-4 text-left transition-all ${
                  isActive
                    ? "border-[var(--accent)] bg-white shadow-[0_12px_30px_-14px_rgba(220,38,38,0.28)] dark:bg-[var(--surface-dark)]"
                    : "border-[var(--border-light)] bg-white/70 hover:bg-white dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]/60"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[10px] font-bold ${
                      isActive ? "text-[var(--accent)]" : "text-[var(--text-muted)]"
                    }`}
                  >
                    STEP {stage.step}
                  </span>
                  <span className="rounded bg-black/[0.04] px-2 py-0.5 font-mono text-[9.5px] text-[var(--text-muted)] dark:bg-white/10">
                    {stage.timing}
                  </span>
                </div>
                <div className="mt-2 font-sans text-[14.5px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                  {stage.label}
                </div>
              </button>
            );
          })}
        </div>

        {/* Stage Trace Detail Card */}
        <div className="mt-4 rounded-2xl border border-[var(--border-light)] bg-white p-6 shadow-xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
          <div className="grid grid-cols-[1.15fr_1fr] items-center gap-8 max-[820px]:grid-cols-1 max-[820px]:gap-5">
            <div>
              <div className="font-mono text-[10px] font-semibold tracking-[.12em] text-[var(--accent)] uppercase">
                Stage {current.step} · {current.label}
              </div>
              <p className="mt-2 mb-0 text-[14px] leading-[1.7] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                {current.summary}
              </p>
            </div>
            <div className="space-y-2.5 rounded-xl border border-[var(--border-light)] bg-[#fcfcfd] p-4 font-mono text-[11px] dark:border-[var(--border-dark)] dark:bg-[#12151e]">
              <div className="flex items-start justify-between gap-3">
                <span className="shrink-0 text-[var(--text-muted)]">INPUT</span>
                <span className="text-right font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                  {current.input}
                </span>
              </div>
              <div className="border-t border-[var(--border-light)] pt-2.5 dark:border-[var(--border-dark)]">
                <div className="flex items-start justify-between gap-3">
                  <span className="shrink-0 text-[var(--accent)]">OUTPUT</span>
                  <span className="text-right font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                    {current.output}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function RagPageSections() {
  return (
    <>
      <LlmSystemsHero headingId="rag-heading" {...hero} />
      <ServiceStatsBar stats={stats} />
      <RagProblemSection />
      <RetrievalStackSection />
      <RagPipelineSection />
      <NumberedStandardsSection data={standards} />
      <ProcessCardsSection data={process} />
      <FaqAccordionSection faq={faq} variant="split" />
      <BottomCtaSection bottomCta={bottomCta} />
    </>
  );
}
