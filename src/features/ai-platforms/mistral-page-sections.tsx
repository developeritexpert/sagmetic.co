"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { ServicePageData } from "@/components/services/service-page.types";

type TaskKey = "code" | "rag" | "edge" | "vision";
type PriorityKey = "speed" | "balanced" | "quality";

const MISTRAL_STATS: ServicePageData["stats"] = [
  { value: "180ms", label: "Latency Target", note: "TTFT on Ministral 8B" },
  { value: "128K", label: "Context Capacity", note: "Native long context" },
  { value: "EU+", label: "Data Residency", note: "GDPR & sovereign VPC" },
  { value: "80+", label: "Languages", note: "Native multilingual fluency" },
];

const ROUTER_MATRIX: Record<
  TaskKey,
  Record<
    PriorityKey,
    {
      model: string;
      license: string;
      context: string;
      speed: string;
      stack: string;
      desc: string;
    }
  >
> = {
  code: {
    speed: {
      model: "Codestral Mamba / 7B",
      license: "Apache 2.0",
      context: "256K tokens",
      speed: "~210 tok/s",
      stack: "vLLM Local / IDE",
      desc: "Ultra-low-latency linear-time completion engine ideal for real-time inline autocomplete and private dev sandboxes.",
    },
    balanced: {
      model: "Codestral 25.01",
      license: "Commercial / API",
      context: "256K tokens",
      speed: "~145 tok/s",
      stack: "La Plateforme / vLLM",
      desc: "Purpose-built for fill-in-the-middle (FIM), repository refactoring, and low-latency IDE autocomplete across 80+ languages.",
    },
    quality: {
      model: "Mistral Large 2",
      license: "Commercial / VPC",
      context: "128K tokens",
      speed: "~78 tok/s",
      stack: "Azure / AWS / VPC",
      desc: "Frontier code reasoning for multi-file architecture audits, complex debugging, and automated PR reviews.",
    },
  },
  rag: {
    speed: {
      model: "Mistral Small 3",
      license: "Apache 2.0",
      context: "32K tokens",
      speed: "~165 tok/s",
      stack: "vLLM / EU Region",
      desc: "Fast multilingual retrieval synthesis delivering crisp grounded answers with minimal compute footprint.",
    },
    balanced: {
      model: "Mistral Small 3 (24B)",
      license: "Apache 2.0",
      context: "128K tokens",
      speed: "~120 tok/s",
      stack: "La Plateforme / VPC",
      desc: "Best-in-class European multilingual RAG model balancing citation accuracy, cost efficiency, and permissive weights.",
    },
    quality: {
      model: "Mistral Large 2",
      license: "Commercial / VPC",
      context: "128K tokens",
      speed: "~78 tok/s",
      stack: "Sovereign EU Cluster",
      desc: "Deep synthesis across complex legal, financial, and regulatory corpora with deterministic function calling.",
    },
  },
  edge: {
    speed: {
      model: "Ministral 3B",
      license: "Commercial Edge",
      context: "128K tokens",
      speed: "~260 tok/s",
      stack: "ONNX / CoreML",
      desc: "Compact edge model tuned for on-device routing, mobile assistants, and offline industrial environments.",
    },
    balanced: {
      model: "Ministral 8B",
      license: "Commercial Edge",
      context: "128K tokens",
      speed: "~190 tok/s",
      stack: "Ollama / T4 GPU",
      desc: "High-efficiency small model built for privacy-first local inference, triage, and lightweight agent steps.",
    },
    quality: {
      model: "Mistral Nemo 12B",
      license: "Apache 2.0",
      context: "128K tokens",
      speed: "~140 tok/s",
      stack: "1× A10G / L4",
      desc: "Strongest Apache 2.0 compact model for single-GPU on-premise RAG and multilingual customer operations.",
    },
  },
  vision: {
    speed: {
      model: "Pixtral 12B",
      license: "Apache 2.0",
      context: "128K tokens",
      speed: "~130 tok/s",
      stack: "vLLM Multimodal",
      desc: "Fast open-weight vision model for invoice OCR, form extraction, and high-throughput document classification.",
    },
    balanced: {
      model: "Pixtral 12B (Tuned)",
      license: "Apache 2.0",
      context: "128K tokens",
      speed: "~118 tok/s",
      stack: "La Plateforme / VPC",
      desc: "Domain-adapted vision-language pipeline combining visual parsing with strict JSON schema outputs.",
    },
    quality: {
      model: "Pixtral Large",
      license: "Commercial / VPC",
      context: "128K tokens",
      speed: "~64 tok/s",
      stack: "Dedicated H100s",
      desc: "Frontier multimodal reasoning over dense charts, engineering blueprints, and multi-page financial reports.",
    },
  },
};

const WORKLOAD_TABS: { id: TaskKey; tag: string; title: string }[] = [
  { id: "code", tag: "01 / Dev", title: "Code Generation" },
  { id: "rag", tag: "02 / Search", title: "Multilingual RAG" },
  { id: "edge", tag: "03 / Local", title: "Edge & On-Device" },
  { id: "vision", tag: "04 / Media", title: "Document Vision" },
];

const MISTRAL_PILLARS = [
  {
    num: "01",
    title: "Apache 2.0 Portability",
    description:
      "Deploy Mistral Small, Nemo, and Ministral with permissive licensing—moving freely between cloud APIs, Kubernetes GPU clusters, and on-premise hardware.",
    accent: true,
  },
  {
    num: "02",
    title: "EU-First Compliance",
    description:
      "Built for strict GDPR and AI Act obligations with regional hosting, zero-data-retention endpoints, and full audit trail logging for regulated teams.",
    accent: false,
  },
  {
    num: "03",
    title: "Multilingual Precision",
    description:
      "Native fluency across French, German, Spanish, Italian, and global enterprise languages—reducing translation drift in European support and legal RAG.",
    accent: false,
  },
  {
    num: "04",
    title: "Pixtral Vision Pipelines",
    description:
      "End-to-end multimodal extraction combining chart interpretation, invoice OCR, and structured JSON validation in a single low-latency pass.",
    accent: true,
  },
];

const READINESS_GATES = [
  {
    id: "evals",
    title: "Evaluation Dataset",
    detail: "Golden Q&A pairs covering edge cases and tone.",
    initial: true,
  },
  {
    id: "residency",
    title: "Data Residency Policy",
    detail: "EU/US region pinning and zero-retention signoff.",
    initial: true,
  },
  {
    id: "schemas",
    title: "Structured JSON Schemas",
    detail: "Deterministic function calling and tool validation.",
    initial: true,
  },
  {
    id: "guardrails",
    title: "Guardrail Filtering",
    detail: "Input PII redaction and prompt injection checks.",
    initial: false,
  },
  {
    id: "autoscaling",
    title: "Autoscaling GPU Nodes",
    detail: "vLLM PagedAttention with failover replicas.",
    initial: false,
  },
  {
    id: "telemetry",
    title: "Live Cost Telemetry",
    detail: "Per-tenant token budgets and p95 latency alerts.",
    initial: false,
  },
];

const MISTRAL_FAQS = [
  {
    question: "Should we use La Plateforme API or self-host open weights?",
    answer:
      "Start with La Plateforme to validate accuracy and latency quickly. Move to self-hosted vLLM on your VPC once you require strict air-gapped sovereignty, custom LoRA adapters, or sustained high-volume unit economics.",
  },
  {
    question: "Can you fine-tune Mistral models on European domain data?",
    answer:
      "Yes. We run supervised fine-tuning (SFT) and DPO pipelines directly inside EU-resident infrastructure so sensitive legal, banking, or healthcare corpora never leave your jurisdiction.",
  },
  {
    question: "How does Codestral compare for enterprise software teams?",
    answer:
      "Codestral is specifically optimized for low-latency fill-in-the-middle completion, unit test synthesis, and multi-file refactoring across 80+ languages—making it ideal for private IDE assistants.",
  },
];

const MISTRAL_BOTTOM_CTA: ServicePageData["bottomCta"] = {
  heading: "Deploy lean, sovereign Mistral AI.",
  description:
    "Talk to our engineers to benchmark Mistral models against your current LLM stack and design a zero-lock-in rollout.",
  primaryCta: { label: "Scope a Mistral build", href: "/contact?topic=mistral" },
  secondaryCta: { label: "Explore Private LLMs", href: "/ai/private-llm" },
};

export function MistralPageSections() {
  const [selectedTask, setSelectedTask] = useState<TaskKey>("code");
  const [selectedPriority, setSelectedPriority] = useState<PriorityKey>("balanced");
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(READINESS_GATES.map((g) => [g.id, g.initial]))
  );
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const rec = ROUTER_MATRIX[selectedTask][selectedPriority];
  const checkedCount = Object.values(checkedIds).filter(Boolean).length;
  const readinessPct = Math.round((checkedCount / READINESS_GATES.length) * 100);

  const toggleGate = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      {/* HERO SECTION */}
      <section
        aria-labelledby="mistral-heading"
        className="relative isolate overflow-hidden border-b border-[var(--border-light)] bg-white dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-[46%] max-w-[560px] pb-8 max-[960px]:w-full max-[960px]:max-w-none max-[960px]:opacity-25"
        >
          <div className="absolute -inset-12 bg-[radial-gradient(circle_at_62%_48%,rgba(249,115,22,0.28),rgba(220,38,38,0.16)_45%,transparent_76%)] blur-2xl" />
          <Image
            src="/mistral/Mistral.webp"
            alt=""
            fill
            priority
            sizes="(max-width: 960px) 100vw, 46vw"
            className="object-contain object-right mix-blend-multiply [mask-image:linear-gradient(to_left,black_76%,transparent_100%)] dark:mix-blend-normal"
          />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white/75 to-transparent dark:from-[var(--surface-dark)]" />
        </div>

        {/* Left Ambient Text Aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-[62%] bg-[radial-gradient(ellipse_75%_65%_at_28%_48%,rgba(249,115,22,0.075),rgba(220,38,38,0.055)_48%,transparent_76%)] blur-2xl"
        />

        <div className="relative mx-auto flex min-h-[540px] w-[min(1160px,calc(100%-48px))] items-center py-20 max-[960px]:min-h-[480px] max-[560px]:w-[calc(100%-32px)] max-[560px]:py-14">
          <div className="w-[min(640px,100%)]">
            <div className="mb-4 flex items-center gap-3">
              <span className="font-mono text-[10.5px] font-semibold tracking-[.16em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
                MISTRAL AI ENGINEERING
              </span>
              <span className="h-[2px] w-8 bg-[var(--accent)]" aria-hidden="true" />
            </div>

            <h1
              id="mistral-heading"
              className="m-0 font-sans text-[clamp(36px,4.5vw,56px)] font-bold leading-[1.03] tracking-[-.045em] text-[var(--text-hero)] dark:text-[var(--text-light-hero)]"
            >
              <span className="block md:whitespace-nowrap">Precision AI.</span>
              <span className="mt-1 block text-[var(--accent)] md:whitespace-nowrap">
                Zero vendor drag.
              </span>
            </h1>

            <p className="mt-5 mb-0 max-w-[540px] text-[15px] leading-[1.68] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              Sagmetic Infotech builds lean, high-throughput Mistral AI
              deployments—from Apache 2.0 self-hosted Ministral edge models to
              EU-compliant La Plateforme and private VPC clusters.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#router"
                className="inline-flex min-h-10 items-center justify-center rounded-[6px] bg-[var(--accent)] px-5 text-[12.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
              >
                Launch Model Router →
              </a>
              <a
                href="#architecture"
                className="inline-flex min-h-10 items-center justify-center rounded-[6px] border border-[var(--border-light)] bg-white px-5 text-[12.5px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-light)]"
              >
                Explore Stack
              </a>
            </div>
          </div>
        </div>
      </section>

      <ServiceStatsBar stats={MISTRAL_STATS} />

      {/* SECTION 2 — INTERACTIVE TASK-TO-MODEL ROUTING MATRIX */}
      <section
        id="router"
        className="border-b border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-14"
      >
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-[660px]">
            <div className="mb-2 font-mono text-[10px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
              02 / LIVE DECISION MATRIX
            </div>
            <h2 className="m-0 font-sans text-[clamp(28px,3.6vw,40px)] font-bold tracking-[-0.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              Interactive Mistral Router
            </h2>
            <p className="mt-3 mb-0 text-[14.5px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              Select your primary workload and optimization priority to match the
              exact Mistral model tier, license profile, and serving stack.
            </p>
          </div>

          <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[var(--border-light)] bg-white shadow-xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] lg:grid-cols-12">
            {/* Left Controls */}
            <div className="space-y-8 border-b border-[var(--border-light)] bg-[#fafafa] p-6 dark:border-[var(--border-dark)] dark:bg-white/[0.02] sm:p-8 lg:col-span-6 lg:border-r lg:border-b-0">
              <div>
                <span className="mb-3 block font-mono text-[11px] tracking-widest text-[var(--text-muted)] uppercase">
                  1. Select Primary Workload
                </span>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {WORKLOAD_TABS.map((tab) => {
                    const active = selectedTask === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setSelectedTask(tab.id)}
                        className={`cursor-pointer rounded-xl border p-4 text-left transition-all ${
                          active
                            ? "border-[var(--accent)] bg-white shadow-2xs dark:bg-[var(--surface-dark)]"
                            : "border-[var(--border-light)] bg-white/80 hover:border-zinc-300 hover:bg-white dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]/60"
                        }`}
                      >
                        <div
                          className={`font-mono text-[10px] uppercase ${
                            active
                              ? "font-semibold text-[var(--accent)]"
                              : "text-[var(--text-muted)]"
                          }`}
                        >
                          {tab.tag}
                        </div>
                        <div className="mt-1 font-sans text-sm font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                          {tab.title}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="mb-3 block font-mono text-[11px] tracking-widest text-[var(--text-muted)] uppercase">
                  2. Optimization Priority
                </span>
                <div className="grid grid-cols-3 divide-x divide-[var(--border-light)] overflow-hidden rounded-xl border border-[var(--border-light)] bg-white dark:divide-[var(--border-dark)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
                  {(["speed", "balanced", "quality"] as const).map((p) => {
                    const active = selectedPriority === p;
                    return (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setSelectedPriority(p)}
                        className={`cursor-pointer px-2 py-3 font-mono text-xs tracking-wider uppercase transition-colors ${
                          active
                            ? "bg-[var(--accent)] font-semibold text-white"
                            : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                        }`}
                      >
                        {p}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Dynamic Recommendation */}
            <div className="flex flex-col justify-between bg-white p-6 dark:bg-[var(--surface-dark)] sm:p-8 lg:col-span-6">
              <div>
                <div className="flex items-center justify-between gap-3 border-b border-[var(--border-light)] pb-5 dark:border-[var(--border-dark)]">
                  <span className="font-mono text-[11px] tracking-widest text-[var(--text-muted)] uppercase">
                    Recommended Model
                  </span>
                  <span className="rounded-full border border-red-200 bg-[#fef2f2] px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-[var(--accent)] uppercase dark:border-red-900/50 dark:bg-[var(--accent)]/15">
                    {rec.license}
                  </span>
                </div>

                <h3 className="mt-6 mb-0 font-sans text-3xl font-bold text-[var(--text-heading)] dark:text-[var(--text-light)] sm:text-4xl">
                  {rec.model}
                </h3>
                <p className="mt-3 mb-0 text-[14.5px] leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                  {rec.desc}
                </p>

                <div className="mt-7 divide-y divide-[var(--border-light)] border-y border-[var(--border-light)] font-mono text-xs dark:divide-[var(--border-dark)] dark:border-[var(--border-dark)]">
                  <div className="flex justify-between py-3">
                    <span className="text-[var(--text-muted)]">Context Window</span>
                    <span className="font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                      {rec.context}
                    </span>
                  </div>
                  <div className="flex justify-between py-3">
                    <span className="text-[var(--text-muted)]">Target Throughput</span>
                    <span className="font-semibold text-[var(--accent)]">
                      {rec.speed}
                    </span>
                  </div>
                  <div className="flex justify-between py-3">
                    <span className="text-[var(--text-muted)]">Deployment Stack</span>
                    <span className="font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                      {rec.stack}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex items-center justify-between font-mono text-[11px] text-[var(--text-muted)]">
                <span>Routing rule active</span>
                <Link
                  href="/contact?topic=mistral"
                  className="font-semibold text-[var(--accent)] hover:underline"
                >
                  Benchmark on your data →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — FOUR PILLARS OF MISTRAL DELIVERY */}
      <section
        id="architecture"
        className="border-b border-[var(--border-light)] bg-[#fafafa] py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] max-[560px]:py-14"
      >
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="mb-2 font-mono text-[10px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
                03 / SOVEREIGN ENGINEERING
              </div>
              <h2 className="m-0 font-sans text-[clamp(28px,3.6vw,40px)] font-bold tracking-[-0.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
                Four Pillars of Mistral Delivery
              </h2>
            </div>
            <p className="m-0 max-w-md text-sm text-[var(--text-muted)]">
              Clean separation between open-weight portability, cloud governance,
              and application orchestration.
            </p>
          </div>

          <div className="divide-y divide-[var(--border-light)] overflow-hidden rounded-2xl border border-[var(--border-light)] bg-white dark:divide-[var(--border-dark)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
            {MISTRAL_PILLARS.map((pillar) => (
              <div
                key={pillar.num}
                className="grid grid-cols-1 items-center gap-4 p-7 transition-colors hover:bg-[#fafafa] dark:hover:bg-white/[0.02] sm:p-8 md:grid-cols-12"
              >
                <div
                  className={`font-mono text-3xl font-bold md:col-span-2 ${
                    pillar.accent
                      ? "text-[var(--accent)]"
                      : "text-[var(--text-heading)] dark:text-[var(--text-light)]"
                  }`}
                >
                  {pillar.num}
                </div>
                <div className="font-sans text-xl font-bold text-[var(--text-heading)] dark:text-[var(--text-light)] md:col-span-4">
                  {pillar.title}
                </div>
                <div className="text-sm leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)] md:col-span-6">
                  {pillar.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — INTERACTIVE DEPLOYMENT READINESS CHECKLIST */}
      <section
        id="readiness"
        className="border-b border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-14"
      >
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="mb-2 font-mono text-[10px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
                04 / READINESS AUDIT
              </div>
              <h2 className="m-0 font-sans text-[clamp(28px,3.6vw,40px)] font-bold tracking-[-0.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
                Production launch checklist
              </h2>
              <p className="mt-3 mb-0 text-[14.5px] leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                Toggle the engineering controls your team already has in place to
                preview your Mistral deployment readiness score.
              </p>

              <div className="mt-8 rounded-2xl border border-[var(--border-light)] bg-[#fafafa] p-6 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
                <div className="mb-3 flex items-end justify-between">
                  <span className="font-mono text-xs tracking-widest text-[var(--text-muted)] uppercase">
                    Readiness Score
                  </span>
                  <span className="font-sans text-4xl font-extrabold text-[var(--accent)]">
                    {readinessPct}%
                  </span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full border border-[var(--border-light)] bg-white dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
                  <div
                    className="h-full rounded-full bg-[var(--accent)] transition-all duration-300"
                    style={{ width: `${readinessPct}%` }}
                  />
                </div>
                <p className="mt-3 mb-0 font-mono text-xs text-[var(--text-muted)]">
                  {checkedCount} of {READINESS_GATES.length} production gates verified.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-7">
              {READINESS_GATES.map((gate) => {
                const isChecked = !!checkedIds[gate.id];
                return (
                  <label
                    key={gate.id}
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border p-5 transition-colors ${
                      isChecked
                        ? "border-[var(--accent)] bg-[#fef2f2]/45 dark:bg-[var(--accent)]/10"
                        : "border-[var(--border-light)] bg-white hover:border-zinc-300 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleGate(gate.id)}
                      className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[var(--accent)]"
                    />
                    <div>
                      <div className="font-sans text-sm font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                        {gate.title}
                      </div>
                      <div className="mt-1 text-xs text-[var(--text-muted)]">
                        {gate.detail}
                      </div>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 — SPLIT FAQ + STANDARD WAVE CTA */}
      <section
        id="faq"
        className="border-b border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-14"
      >
        <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-1 gap-12 lg:grid-cols-12 max-[560px]:w-[calc(100%-32px)]">
          <div className="lg:col-span-5">
            <p className="mb-2.5 font-mono text-[10px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
              05 / QUESTIONS
            </p>
            <h2 className="m-0 font-sans text-[clamp(28px,3.6vw,40px)] font-bold leading-[1.1] tracking-[-.04em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              Mistral AI questions.
            </h2>
            <p className="mt-3 mb-0 max-w-[380px] text-[14px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              Answers on La Plateforme vs. self-hosting, EU fine-tuning, and
              Codestral.
            </p>
          </div>

          <div className="divide-y divide-[var(--border-light)] border-y border-[var(--border-light)] dark:divide-[var(--border-dark)] dark:border-[var(--border-dark)] lg:col-span-7">
            {MISTRAL_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="group flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="font-sans text-[16px] font-medium text-[var(--text-heading)] transition-colors group-hover:text-[var(--accent)] dark:text-[var(--text-light)] sm:text-[18px]">
                      {item.question}
                    </span>
                    <span className="shrink-0 font-mono text-[22px] leading-none text-[var(--accent)]">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-0 mb-0 pb-5 text-[14px] leading-[1.68] text-[var(--text-body)] dark:text-[var(--text-muted-light)] sm:text-[15px]">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <BottomCtaSection bottomCta={MISTRAL_BOTTOM_CTA} />
    </>
  );
}