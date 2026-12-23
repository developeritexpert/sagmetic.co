"use client";

import Image from "next/image";
import { useState } from "react";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { ServicePageData } from "@/components/services/service-page.types";

type QwenKey = "max" | "coder" | "vl" | "qwq";
type TopoKey = "api" | "vpc" | "onprem";

const QWEN_STATS: ServicePageData["stats"] = [
  { value: "1M+", label: "Max Context", note: "Long-context Turbo" },
  { value: "29+", label: "Multilingual", note: "Native global languages" },
  { value: "32B", label: "Coding Tier", note: "Qwen2.5-Coder flagship" },
  { value: "VPC / API", label: "Hosting", note: "Zero vendor lock-in" },
];

const QWEN_MODELS: Record<
  QwenKey,
  {
    tag: string;
    subTag: string;
    title: string;
    tabDesc: string;
    subtitle: string;
    badge: string;
    mmlu: number;
    code: number;
    multi: number;
    math: number;
    infra: string;
    context: string;
    license: string;
  }
> = {
  max: {
    tag: "Flagship MoE",
    subTag: "API / VPC",
    title: "Qwen 2.5 Max",
    tabDesc: "Enterprise reasoning & multi-agent orchestration.",
    subtitle:
      "Large-scale Mixture-of-Experts flagship for complex enterprise workflows.",
    badge: "MoE Architecture",
    mmlu: 76,
    code: 88,
    multi: 92,
    math: 85,
    infra: "Model Studio / VPC",
    context: "128K tokens",
    license: "Commercial API",
  },
  coder: {
    tag: "Apache 2.0",
    subTag: "32B Params",
    title: "Qwen 2.5 Coder 32B",
    tabDesc: "Repository-scale code synthesis & refactoring.",
    subtitle:
      "Open-weight coding powerhouse for repo-wide refactoring and IDE agents.",
    badge: "Apache 2.0",
    mmlu: 68,
    code: 94,
    multi: 84,
    math: 79,
    infra: "1× A100 / 2× H100",
    context: "128K tokens",
    license: "Apache 2.0",
  },
  vl: {
    tag: "Multimodal",
    subTag: "72B / 7B",
    title: "Qwen 2.5 VL",
    tabDesc: "Dynamic-resolution document, chart & UI parsing.",
    subtitle:
      "Dynamic-resolution vision-language model for invoices, charts, and UI.",
    badge: "Multimodal",
    mmlu: 72,
    code: 74,
    multi: 89,
    math: 82,
    infra: "vLLM Multimodal",
    context: "128K tokens",
    license: "Apache 2.0 (7B)",
  },
  qwq: {
    tag: "Reasoning",
    subTag: "32B Params",
    title: "QwQ-32B",
    tabDesc: "Step-by-step chain-of-thought math & logic solver.",
    subtitle:
      "Dedicated chain-of-thought reasoning model for math, logic, and planning.",
    badge: "Reasoning",
    mmlu: 75,
    code: 86,
    multi: 83,
    math: 95,
    infra: "2× A100 / vLLM",
    context: "128K tokens",
    license: "Apache 2.0",
  },
};

const CAPABILITY_CARDS = [
  {
    num: "01",
    title: "Qwen-Coder IDE Agents",
    description:
      "Self-hosted coding assistants with fill-in-the-middle completion, unit test generation, and secure air-gapped repository indexing.",
    accent: true,
  },
  {
    num: "02",
    title: "Qwen-VL Document AI",
    description:
      "Extract structured JSON from dense invoices, engineering drawings, screenshots, and multilingual PDFs with dynamic resolution parsing.",
    accent: false,
  },
  {
    num: "03",
    title: "Multilingual Enterprise RAG",
    description:
      "Cross-lingual semantic search and grounded synthesis across English, Chinese, European, and APAC languages with citation guardrails.",
    accent: true,
  },
];

const TOPO_DATA: Record<
  TopoKey,
  {
    label: string;
    tag: string;
    title: string;
    desc: string;
    time: string;
    control: string;
    stack: string;
  }
> = {
  api: {
    label: "Cloud API",
    tag: "Option A // Managed API",
    title: "Alibaba Cloud Model Studio & DashScope",
    desc: "Launch in days with OpenAI-compatible endpoints, automatic horizontal scaling, and pay-as-you-go token pricing for Qwen 2.5 Max, Plus, and Turbo.",
    time: "1–3 Days",
    control: "Regional API",
    stack: "DashScope SDK • OpenAI-Compatible Proxy",
  },
  vpc: {
    label: "Private VPC",
    tag: "Option B // Self-Hosted Cloud",
    title: "Dedicated vLLM / SGLang on Your VPC",
    desc: "Deploy Apache 2.0 Qwen weights on AWS, GCP, or Azure GPU nodes with PagedAttention, FP8 quantization, and autoscaling replicas inside your private network.",
    time: "1–2 Weeks",
    control: "Full VPC Isolation",
    stack: "Kubernetes • vLLM / SGLang • Terraform",
  },
  onprem: {
    label: "Air-Gapped",
    tag: "Option C // Sovereign Hardware",
    title: "Air-Gapped On-Premise Clusters",
    desc: "Offline Helm charts and quantized model bundles built for regulated finance, healthcare, and industrial teams with zero external internet egress.",
    time: "2–4 Weeks",
    control: "Zero Egress",
    stack: "Local H100/A100 • TensorRT-LLM • Helm",
  },
};

const QWEN_FAQS = [
  {
    question: "Are Qwen 2.5 open-weight models safe for commercial products?",
    answer:
      "Yes. Most sizes (including 7B, 14B, 32B, and Qwen2.5-Coder) are released under the permissive Apache 2.0 license, giving you full commercial rights and portability inside your own cloud or on-premise servers.",
  },
  {
    question: "Can you self-host Qwen on AWS, GCP, or Azure instead of Alibaba Cloud?",
    answer:
      "Yes. We deploy Qwen weights via vLLM, SGLang, or TensorRT-LLM inside any cloud VPC (AWS, GCP, Azure) or private bare-metal H100/A100 cluster with zero external API egress.",
  },
  {
    question: "How well does Qwen-VL handle scanned invoices and complex tables?",
    answer:
      "Qwen2.5-VL uses dynamic resolution vision encoding, making it highly accurate on dense multi-column invoices, handwritten notes, charts, and non-English business documents.",
  },
];

const QWEN_BOTTOM_CTA: ServicePageData["bottomCta"] = {
  heading: "Ship faster with Qwen 2.5.",
  description:
    "Talk to our engineers to benchmark Qwen-Coder, Qwen-VL, or QwQ-32B against your production workloads and size your ideal cluster.",
  primaryCta: { label: "Scope a Qwen build", href: "/contact?topic=qwen" },
  secondaryCta: { label: "Explore Private LLMs", href: "/ai/private-llm" },
};

export function QwenPageSections() {
  const [selectedModel, setSelectedModel] = useState<QwenKey>("max");
  const [selectedTopo, setSelectedTopo] = useState<TopoKey>("api");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const m = QWEN_MODELS[selectedModel];
  const topo = TOPO_DATA[selectedTopo];

  const benchmarkRows = [
    { label: "MMLU-Pro (Knowledge)", value: m.mmlu, red: true },
    { label: "Code Synthesis & Repair", value: m.code, red: false },
    { label: "Multilingual Accuracy", value: m.multi, red: true },
    { label: "Math & Reasoning Depth", value: m.math, red: false },
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section
        aria-labelledby="qwen-heading"
        className="relative isolate overflow-hidden border-b border-[var(--border-light)] bg-white dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-[46%] max-w-[560px] pb-8 max-[960px]:w-full max-[960px]:max-w-none max-[960px]:opacity-25"
        >
          <div className="absolute -inset-12 bg-[radial-gradient(circle_at_62%_48%,rgba(107,85,217,0.28),rgba(139,92,246,0.16)_42%,rgba(220,38,38,0.10)_64%,transparent_78%)] blur-2xl" />
          <Image
            src="/qwen/qwen.png"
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
          className="pointer-events-none absolute inset-y-0 left-0 w-[62%] bg-[radial-gradient(ellipse_75%_65%_at_28%_48%,rgba(107,85,217,0.075),rgba(220,38,38,0.055)_48%,transparent_76%)] blur-2xl"
        />

        <div className="relative mx-auto flex min-h-[540px] w-[min(1160px,calc(100%-48px))] items-center py-20 max-[960px]:min-h-[480px] max-[560px]:w-[calc(100%-32px)] max-[560px]:py-14">
          <div className="w-[min(640px,100%)]">
            <div className="mb-4 flex items-center gap-3">
              <span className="font-mono text-[10.5px] font-semibold tracking-[.16em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
                QWEN AI ENGINEERING
              </span>
              <span className="h-[2px] w-8 bg-[var(--accent)]" aria-hidden="true" />
            </div>

            <h1
              id="qwen-heading"
              className="m-0 font-sans text-[clamp(36px,4.5vw,56px)] font-bold leading-[1.03] tracking-[-.045em] text-[var(--text-hero)] dark:text-[var(--text-light-hero)]"
            >
              <span className="block md:whitespace-nowrap">Frontier open AI.</span>
              <span className="mt-1 block text-[var(--accent)] md:whitespace-nowrap">
                Engineered for global scale.
              </span>
            </h1>

            <p className="mt-5 mb-0 max-w-[540px] text-[15px] leading-[1.68] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              Sagmetic Infotech designs, fine-tunes, and deploys production Qwen
              pipelines—from Qwen2.5-Coder assistants and Qwen-VL document
              intelligence to multilingual QwQ reasoning agents inside your VPC.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#benchmarks"
                className="inline-flex min-h-10 items-center justify-center rounded-[6px] bg-[var(--accent)] px-5 text-[12.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
              >
                Explore Benchmarks →
              </a>
              <a
                href="#topology"
                className="inline-flex min-h-10 items-center justify-center rounded-[6px] border border-[var(--border-light)] bg-white px-5 text-[12.5px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-light)]"
              >
                View Deployment Stack
              </a>
            </div>
          </div>
        </div>
      </section>

      <ServiceStatsBar stats={QWEN_STATS} />

      {/* SECTION 2 — INTERACTIVE MODEL BENCHMARK EXPLORER */}
      <section
        id="benchmarks"
        className="border-b border-[var(--border-light)] bg-[#fafafa] py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] max-[560px]:py-14"
      >
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="mb-2 font-mono text-[10px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
                02 / PERFORMANCE EXPLORER
              </div>
              <h2 className="m-0 font-sans text-[clamp(28px,3.6vw,40px)] font-bold tracking-[-0.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
                Select a Qwen model profile
              </h2>
            </div>
            <p className="m-0 max-w-md text-sm text-[var(--text-muted)]">
              Compare reasoning, coding, multilingual fluency, and recommended
              serving footprints across the Qwen family.
            </p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
            <div className="flex flex-col gap-3 lg:col-span-4">
              {(Object.keys(QWEN_MODELS) as QwenKey[]).map((key) => {
                const item = QWEN_MODELS[key];
                const active = selectedModel === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSelectedModel(key)}
                    className={`cursor-pointer rounded-xl border p-5 text-left transition-all ${
                      active
                        ? "border-[var(--accent)] bg-white shadow-sm dark:bg-[var(--surface-dark)]"
                        : "border-[var(--border-light)] bg-white/85 hover:border-zinc-300 hover:bg-white dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]/60"
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[10px] tracking-wider uppercase">
                      <span
                        className={
                          active
                            ? "font-semibold text-[var(--accent)]"
                            : "font-semibold text-[var(--text-muted)]"
                        }
                      >
                        {item.tag}
                      </span>
                      <span className="text-[var(--text-muted)]">{item.subTag}</span>
                    </div>
                    <div className="mt-1 font-sans text-lg font-bold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                      {item.title}
                    </div>
                    <div className="mt-1 text-xs text-[var(--text-muted)]">
                      {item.tabDesc}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-light)] bg-white p-7 shadow-2xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] sm:p-9 lg:col-span-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-light)] pb-5 dark:border-[var(--border-dark)]">
                  <div>
                    <h3 className="m-0 font-sans text-2xl font-bold text-[var(--text-heading)] dark:text-[var(--text-light)] sm:text-3xl">
                      {m.title}
                    </h3>
                    <p className="mt-1 mb-0 text-sm text-[var(--text-muted)]">
                      {m.subtitle}
                    </p>
                  </div>
                  <span className="rounded-full border border-red-200 bg-[#fef2f2] px-3 py-1 font-mono text-xs font-semibold tracking-wider text-[var(--accent)] uppercase dark:border-red-900/50 dark:bg-[var(--accent)]/15">
                    {m.badge}
                  </span>
                </div>

                <div className="mt-7 space-y-5 font-mono text-xs">
                  {benchmarkRows.map((row) => (
                    <div key={row.label}>
                      <div className="mb-1.5 flex justify-between">
                        <span className="tracking-wider text-[var(--text-muted)] uppercase">
                          {row.label}
                        </span>
                        <span className="font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                          {row.value}%
                        </span>
                      </div>
                      <div className="h-3 w-full overflow-hidden rounded-full border border-[var(--border-light)] bg-[#fafafa] dark:border-[var(--border-dark)] dark:bg-white/5">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ease-out ${
                            row.red
                              ? "bg-[var(--accent)]"
                              : "bg-[#111827] dark:bg-slate-200"
                          }`}
                          style={{ width: `${row.value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[var(--border-light)] pt-5 font-mono text-xs dark:border-[var(--border-dark)] sm:grid-cols-3">
                <div>
                  <div className="text-[10px] text-[var(--text-muted)] uppercase">
                    Recommended Infra
                  </div>
                  <div className="mt-0.5 font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                    {m.infra}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-[var(--text-muted)] uppercase">
                    Context Limit
                  </div>
                  <div className="mt-0.5 font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                    {m.context}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-[var(--text-muted)] uppercase">
                    License
                  </div>
                  <div className="mt-0.5 font-semibold text-[var(--accent)]">
                    {m.license}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — CORE CAPABILITIES */}
      <section
        id="capabilities"
        className="border-b border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-14"
      >
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-2 font-mono text-[10px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
              03 / ENGINEERING SCOPE
            </div>
            <h2 className="m-0 font-sans text-[clamp(28px,3.6vw,40px)] font-bold tracking-[-0.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              Built for demanding workloads
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {CAPABILITY_CARDS.map((card) => (
              <div
                key={card.num}
                className="rounded-2xl border border-[var(--border-light)] bg-white p-7 transition-colors hover:border-[var(--accent)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]"
              >
                <div
                  className={`mb-5 flex h-10 w-10 items-center justify-center rounded-lg border font-mono text-sm font-bold ${
                    card.accent
                      ? "border-red-200 bg-[#fef2f2] text-[var(--accent)] dark:border-red-900/50 dark:bg-[var(--accent)]/15"
                      : "border-[var(--border-light)] bg-[#fafafa] text-[var(--text-heading)] dark:border-[var(--border-dark)] dark:bg-white/10 dark:text-[var(--text-light)]"
                  }`}
                >
                  {card.num}
                </div>
                <h3 className="m-0 font-sans text-xl font-bold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                  {card.title}
                </h3>
                <p className="mt-2.5 mb-0 text-sm leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — INTERACTIVE DEPLOYMENT TOPOLOGY SWITCHER */}
      <section
        id="topology"
        className="border-b border-[var(--border-light)] bg-[#fafafa] py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] max-[560px]:py-14"
      >
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="mb-2 font-mono text-[10px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
                04 / DEPLOYMENT TOPOLOGY
              </div>
              <h2 className="m-0 font-sans text-[clamp(28px,3.6vw,40px)] font-bold tracking-[-0.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
                Run Qwen where your data lives
              </h2>
            </div>

            <div className="inline-flex gap-1 rounded-xl border border-[var(--border-light)] bg-white p-1 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
              {(Object.keys(TOPO_DATA) as TopoKey[]).map((key) => {
                const active = selectedTopo === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSelectedTopo(key)}
                    className={`cursor-pointer rounded-lg px-4 py-2 font-mono text-xs transition-colors ${
                      active
                        ? "bg-[var(--accent)] font-semibold text-white"
                        : "font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {TOPO_DATA[key].label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-[var(--border-light)] bg-white p-7 shadow-2xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-2 font-mono text-[11px] font-semibold tracking-widest text-[var(--accent)] uppercase">
                {topo.tag}
              </div>
              <h3 className="m-0 font-sans text-2xl font-bold text-[var(--text-heading)] dark:text-[var(--text-light)] sm:text-3xl">
                {topo.title}
              </h3>
              <p className="mt-3 mb-0 text-[14.5px] leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                {topo.desc}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 font-mono text-xs lg:col-span-5">
              <div className="rounded-xl border border-[var(--border-light)] bg-[#fafafa] p-4 dark:border-[var(--border-dark)] dark:bg-white/5">
                <div className="text-[10px] text-[var(--text-muted)] uppercase">
                  Time to Launch
                </div>
                <div className="mt-1 text-lg font-bold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                  {topo.time}
                </div>
              </div>
              <div className="rounded-xl border border-[var(--border-light)] bg-[#fafafa] p-4 dark:border-[var(--border-dark)] dark:bg-white/5">
                <div className="text-[10px] text-[var(--text-muted)] uppercase">
                  Data Control
                </div>
                <div className="mt-1 text-lg font-bold text-[var(--accent)]">
                  {topo.control}
                </div>
              </div>
              <div className="col-span-2 rounded-xl border border-[var(--border-light)] bg-[#fafafa] p-4 dark:border-[var(--border-dark)] dark:bg-white/5">
                <div className="text-[10px] text-[var(--text-muted)] uppercase">
                  Primary Stack
                </div>
                <div className="mt-1 font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                  {topo.stack}
                </div>
              </div>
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
              Qwen development questions.
            </h2>
            <p className="mt-3 mb-0 max-w-[380px] text-[14px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              Answers on Apache 2.0 licensing, self-hosting on AWS/GCP/Azure, and
              Qwen-VL document parsing.
            </p>
          </div>

          <div className="divide-y divide-[var(--border-light)] border-y border-[var(--border-light)] dark:divide-[var(--border-dark)] dark:border-[var(--border-dark)] lg:col-span-7">
            {QWEN_FAQS.map((item, idx) => {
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

      <BottomCtaSection bottomCta={QWEN_BOTTOM_CTA} />
    </>
  );
}
