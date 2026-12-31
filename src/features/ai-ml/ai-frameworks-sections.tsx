"use client";

import { useState } from "react";
import Link from "next/link";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { FaqItem } from "@/components/services/service-page.types";

const frameworkTracks = [
  {
    id: "training",
    label: "Training & Fine-Tuning",
    badge: "PyTorch · LoRA · DeepSpeed",
    title: "Custom Model Training & Domain Fine-Tuning",
    summary:
      "Fine-tune open-weight models on your proprietary domain data with reproducible PyTorch pipelines, quantization, and automated eval benchmarks.",
    items: [
      { name: "PyTorch", href: "/ai/pytorch", note: "Custom architectures, LoRA/QLoRA & distributed DDP" },
      { name: "TensorFlow", href: "/ai/tensorflow", note: "Production pipelines, TFX & edge TFLite deployment" },
      { name: "Databricks", href: "/databricks", note: "Lakehouse feature stores & MLflow experiment tracking" },
    ],
  },
  {
    id: "inference",
    label: "Inference & Serving",
    badge: "vLLM · FastAPI · Triton",
    title: "Low-Latency GPU Inference & Private Hosting",
    summary:
      "Serve Llama, Mistral, Qwen, or DeepSeek inside your own VPC with continuous batching, token streaming, and predictable GPU cost.",
    items: [
      { name: "Private LLM", href: "/ai/private-llm", note: "Air-gapped & VPC-isolated model endpoints" },
      { name: "Vector Databases", href: "/ai/vector-database", note: "pgvector, Qdrant & Pinecone hybrid retrieval" },
      { name: "Kubernetes", href: "/kubernetes", note: "Autoscaling GPU node pools & canary rollouts" },
    ],
  },
  {
    id: "agents",
    label: "Agent & Tool Frameworks",
    badge: "MCP · Structured Outputs",
    title: "Deterministic Tool Calling & Agent Orchestration",
    summary:
      "Connect frontier models to your databases, internal APIs, and approval queues using typed schemas and Model Context Protocol (MCP).",
    items: [
      { name: "MCP & WebMCP", href: "/ai/mcp", note: "Standardized tool & context servers" },
      { name: "AI Agents", href: "/ai/agent-development", note: "Multi-step autonomous & human-in-loop flows" },
      { name: "RAG Systems", href: "/ai/rag", note: "Cited retrieval grounded in your documents" },
    ],
  },
];

const faqs: FaqItem[] = [
  {
    question: "How do you choose between PyTorch, TensorFlow, and managed LLM APIs?",
    paragraphs: [
      "We start with the problem: if frontier APIs (OpenAI, Anthropic, Gemini) meet accuracy and compliance needs, we ship faster with structured tool calling and evals. When you need custom embeddings, vision models, or full VPC privacy, we build with PyTorch, TensorFlow, and vLLM.",
    ],
  },
  {
    question: "Can you deploy open-weight models in our own AWS, GCP, or Azure account?",
    paragraphs: [
      "Yes. All training scripts, Terraform GPU definitions, and inference containers deploy inside your cloud account with zero third-party data retention.",
    ],
  },
];

export function AiFrameworksSections() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = frameworkTracks[activeIdx] ?? frameworkTracks[0];

  return (
    <div className="bg-white text-[var(--text-primary)] dark:bg-[var(--surface-dark)] dark:text-[var(--text-light)]">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-[var(--border-light)] bg-[#FAF9F7] pt-16 pb-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:pt-24 lg:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 65% 50% at 50% 0%, rgba(220, 46, 39, 0.1), transparent 70%), linear-gradient(to right, rgba(9,9,11,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(9,9,11,0.04) 1px, transparent 1px)",
            backgroundSize: "100% 100%, 48px 48px, 48px 48px",
          }}
        />
        <div className="relative z-10 mx-auto w-[min(1280px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-200 bg-[#FEF2F2] px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--accent)] dark:border-red-900/50 dark:bg-red-950/40">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              <span>TECHNOLOGIES &bull; AI FRAMEWORKS</span>
            </div>
            <h1 className="text-4xl font-extrabold leading-[1.03] tracking-tight text-[var(--text-hero)] dark:text-[var(--text-light-hero)] sm:text-6xl lg:text-[66px]">
              AI Frameworks Built for{" "}
              <span className="text-[var(--accent)]">Production Scale</span>.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)] sm:text-lg">
              From PyTorch and TensorFlow training pipelines to vLLM inference clusters and MCP tool orchestration—we engineer AI systems you own end-to-end.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/contact?topic=ai"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-[var(--accent)] px-7 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[var(--accent-hover)]"
              >
                Scope an AI build &rarr;
              </Link>
              <Link
                href="/ai"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--border-light)] bg-white px-7 text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:bg-[#F3F3F1] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-white"
              >
                Explore AI services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE FRAMEWORK STACK EXPLORER */}
      <section className="border-b border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:py-24">
        <div className="mx-auto w-[min(1280px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                FRAMEWORK STACKS
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-heading)] dark:text-white sm:text-4xl">
                Select a layer of the AI stack.
              </h2>
            </div>

            <div className="inline-flex flex-wrap gap-1.5 rounded-full border border-[#E4E4E2] bg-[#FAF9F7] p-1 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
              {frameworkTracks.map((t, idx) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`rounded-full px-4 py-2 font-mono text-xs font-semibold transition-colors ${
                    activeIdx === idx
                      ? "bg-[var(--accent)] text-white"
                      : "text-[var(--text-body)] hover:text-[var(--text-primary)] dark:text-[var(--text-muted-light)] dark:hover:text-white"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-8 rounded-2xl border border-[#E4E4E2] bg-[#FAF9F7] p-6 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-flex rounded-full border border-red-200 bg-[#FEF2F2] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--accent)] dark:border-red-900/50 dark:bg-red-950/40">
                {current.badge}
              </span>
              <h3 className="mt-4 text-2xl font-extrabold text-[var(--text-primary)] dark:text-white sm:text-3xl">
                {current.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)] sm:text-base">
                {current.summary}
              </p>
            </div>

            <div className="grid gap-4 lg:col-span-7">
              {current.items.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="group flex items-center justify-between gap-4 rounded-xl border border-[#E4E4E2] bg-white p-5 transition-all hover:border-[var(--accent)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]"
                >
                  <div>
                    <div className="text-base font-extrabold text-[var(--text-primary)] group-hover:text-[var(--accent)] dark:text-white">
                      {item.name}
                    </div>
                    <div className="mt-1 text-xs text-[var(--text-body)] dark:text-[var(--text-muted-light)] sm:text-sm">
                      {item.note}
                    </div>
                  </div>
                  <span className="font-mono text-sm font-bold text-[var(--accent)]">&rarr;</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FaqAccordionSection
        faq={{
          eyebrow: "AI FRAMEWORKS FAQ",
          heading: "Common framework questions.",
          description: "Choosing the right ML framework, hosting model, and evaluation pipeline.",
          items: faqs,
        }}
      />

      <BottomCtaSection
        bottomCta={{
          heading: "Ready to pick the right AI stack?",
          description:
            "Talk with an AI systems architect about latency, privacy, and cost tradeoffs.",
          primaryCta: { label: "Talk to an AI architect", href: "/contact?topic=ai" },
          secondaryCta: { label: "Explore PyTorch", href: "/ai/pytorch" },
        }}
      />
    </div>
  );
}

