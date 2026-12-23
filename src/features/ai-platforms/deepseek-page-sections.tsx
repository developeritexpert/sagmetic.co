"use client";

import Image from "next/image";
import { useState } from "react";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { ServicePageData } from "@/components/services/service-page.types";

type TraceKey = "arch" | "sql" | "audit";

const DEEPSEEK_STATS: ServicePageData["stats"] = [
  { value: "671B", label: "Total Params", note: "Sparse MoE backbone" },
  { value: "37B", label: "Active / Token", note: "Only 5.5% activated" },
  { value: "MIT", label: "Open License", note: "Distill & self-host freely" },
  { value: "128K", label: "Context Window", note: "Multi-Head Latent Attention" },
];

const REASONING_TRACES: Record<
  TraceKey,
  {
    label: string;
    prompt: string;
    think: string;
    answer: string;
    meta: string;
  }
> = {
  arch: {
    label: "System Architecture",
    prompt:
      "How should we eliminate thundering-herd spikes on our payment webhook worker?",
    think:
      "1. Identify failure mode: simultaneous retry bursts after a brief downstream timeout.\n2. Standard fixed-interval retries synchronize all workers.\n3. Solution: decouple ingestion via an idempotent durable queue + apply exponential backoff with full jitter.\n4. Add a circuit breaker to protect the primary ledger DB.",
    answer:
      "Place an idempotent webhook ingestion API in front of a durable queue (SQS/Kafka), deduplicate events by webhook_id, process workers with exponential backoff + full jitter, and wrap DB writes in a circuit breaker with a dead-letter queue for inspection.",
    meta: "Model: DeepSeek-R1 • Self-hosted vLLM • 4 reasoning steps",
  },
  sql: {
    label: "SQL Optimization",
    prompt:
      "Why is our 40M-row orders query doing a sequential scan despite an index on created_at?",
    think:
      "1. Check predicate pattern: likely wrapping created_at in a function like DATE(created_at).\n2. Functional wrapping invalidates standard B-tree index sargability.\n3. Check selectivity: if returning >15% of rows, Postgres prefers seq scan.\n4. Rewrite as a half-open range condition and add a covering index if needed.",
    answer:
      "Replace DATE(created_at) = $1 with a sargable range filter (created_at >= $1 AND created_at < $1 + INTERVAL '1 day') so Postgres uses the B-tree index. If filtering frequently by status as well, create a composite index on (status, created_at).",
    meta: "Model: DeepSeek-R1-Distill-32B • Query Plan Verified",
  },
  audit: {
    label: "Risk & Margin Audit",
    prompt:
      "Summarize the key risk if API token costs scale linearly while enterprise seats are flat-priced.",
    think:
      "1. Revenue per seat is fixed (R).\n2. Cost per seat = avg_tokens * unit_cost (C).\n3. Power users drive C > R, creating negative gross margin.\n4. Mitigations: prompt caching, tiered model routing (V3 vs R1), and hard per-tenant budgets.",
    answer:
      "Flat-rate pricing paired with linear per-token costs creates unbounded gross-margin erosion from power users. Mitigate this with tiered model routing (simple queries to V3/distilled 32B, hard tasks to R1), prefix caching, and soft/hard per-tenant token caps.",
    meta: "Model: DeepSeek-R1 • Unit Economics Audit",
  },
};

const DISTILLATION_TIERS = [
  {
    eyebrow: "FLAGSHIP CHAT",
    title: "DeepSeek-V3",
    description:
      "General-purpose MoE model for high-speed code generation, enterprise RAG, and structured API workflows.",
    footerLabel: "License",
    footerValue: "MIT Open Weights",
    highlighted: false,
  },
  {
    eyebrow: "MOST POPULAR",
    badge: "Single Node",
    title: "R1-Distill-32B",
    description:
      "Full chain-of-thought reasoning distilled into a dense 32B footprint—ideal for private AWS/GCP VPC deployments.",
    footerLabel: "Hardware",
    footerValue: "2× A100 / H100",
    highlighted: true,
  },
  {
    eyebrow: "MAX REASONING",
    title: "DeepSeek-R1",
    description:
      "Frontier reinforcement-learning reasoning engine for scientific research, complex code audits, and multi-step planning.",
    footerLabel: "Hardware",
    footerValue: "8× H200 / Managed",
    highlighted: false,
  },
];

const DEEPSEEK_FAQS = [
  {
    question: "Does any data leave our cloud when we self-host DeepSeek?",
    answer:
      "No. Because DeepSeek-R1 and V3 are MIT-licensed open-weight models, we download the verified weights directly into your AWS, GCP, Azure, or on-premise VPC with zero external API calls.",
  },
  {
    question:
      "Can we hide the <think> trace from end users while logging it internally?",
    answer:
      "Yes. Our streaming proxy strips the internal <think> block before sending the clean answer to your frontend while archiving the full trace for auditing and evaluation.",
  },
  {
    question: "Can you distill DeepSeek-R1 onto our own private dataset?",
    answer:
      "Yes. The MIT license explicitly permits distillation. We generate verified synthetic reasoning traces using R1 and fine-tune compact 7B/14B/32B student models for ultra-low-latency production inference.",
  },
];

const DEEPSEEK_BOTTOM_CTA: ServicePageData["bottomCta"] = {
  heading: "Private reasoning. Open weights.",
  description:
    "Schedule a technical session with our engineers to benchmark DeepSeek-R1-Distill or DeepSeek-V3 inside your own cloud VPC.",
  primaryCta: { label: "Scope a DeepSeek build", href: "/contact?topic=deepseek" },
  secondaryCta: { label: "Explore Private LLMs", href: "/ai/private-llm" },
};

const INITIAL_EXPERTS = [3, 19, 36, 53];

export function DeepSeekPageSections() {
  const [activeTrace, setActiveTrace] = useState<TraceKey>("arch");
  const [showThink, setShowThink] = useState(true);
  const [activeExperts, setActiveExperts] = useState<number[]>(INITIAL_EXPERTS);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const trace = REASONING_TRACES[activeTrace];

  const rerouteExperts = () => {
    const next = new Set<number>();
    while (next.size < 4) {
      next.add(Math.floor(Math.random() * 64));
    }
    setActiveExperts(Array.from(next));
  };

  return (
    <>
      {/* HERO SECTION */}
      <section
        aria-labelledby="deepseek-heading"
        className="relative isolate overflow-hidden border-b border-[var(--border-light)] bg-white dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-[46%] max-w-[560px] pb-8 max-[960px]:w-full max-[960px]:max-w-none max-[960px]:opacity-25"
        >
          <div className="absolute -inset-12 bg-[radial-gradient(circle_at_62%_48%,rgba(59,130,246,0.28),rgba(99,102,241,0.16)_42%,rgba(220,38,38,0.10)_64%,transparent_78%)] blur-2xl" />
          <Image
            src="/deepseek/deepseek-color.jpg"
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
          className="pointer-events-none absolute inset-y-0 left-0 w-[62%] bg-[radial-gradient(ellipse_75%_65%_at_28%_48%,rgba(59,130,246,0.075),rgba(220,38,38,0.055)_48%,transparent_76%)] blur-2xl"
        />

        <div className="relative mx-auto flex min-h-[540px] w-[min(1160px,calc(100%-48px))] items-center py-20 max-[960px]:min-h-[480px] max-[560px]:w-[calc(100%-32px)] max-[560px]:py-14">
          <div className="w-[min(640px,100%)]">
            <div className="mb-4 flex items-center gap-3">
              <span className="font-mono text-[10.5px] font-semibold tracking-[.16em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
                DEEPSEEK AI ENGINEERING
              </span>
              <span className="h-[2px] w-8 bg-[var(--accent)]" aria-hidden="true" />
            </div>

            <h1
              id="deepseek-heading"
              className="m-0 font-sans text-[clamp(36px,4.5vw,56px)] font-bold leading-[1.03] tracking-[-.045em] text-[var(--text-hero)] dark:text-[var(--text-light-hero)]"
            >
              <span className="block md:whitespace-nowrap">Deep reasoning at a</span>
              <span className="mt-1 block text-[var(--accent)] md:whitespace-nowrap">
                fraction of the compute.
              </span>
            </h1>

            <p className="mt-5 mb-0 max-w-[540px] text-[15px] leading-[1.68] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              Sagmetic Infotech engineers private, MIT-licensed DeepSeek-R1 and
              V3 pipelines—combining transparent chain-of-thought reasoning,
              sparse Mixture-of-Experts efficiency, and zero-egress hosting.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#reasoning"
                className="inline-flex min-h-10 items-center justify-center rounded-[6px] bg-[var(--accent)] px-5 text-[12.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
              >
                Inspect &lt;think&gt; Lab →
              </a>
              <a
                href="#moe"
                className="inline-flex min-h-10 items-center justify-center rounded-[6px] border border-[var(--border-light)] bg-white px-5 text-[12.5px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-light)]"
              >
                View MoE Spec
              </a>
            </div>
          </div>
        </div>
      </section>

      <ServiceStatsBar stats={DEEPSEEK_STATS} />

      {/* SECTION 2 — INTERACTIVE <think> REASONING TRACE LAB */}
      <section
        id="reasoning"
        className="border-b border-[var(--border-light)] bg-[#fafafa] py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] max-[560px]:py-14"
      >
        <div className="mx-auto w-[min(1040px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="mb-2 font-mono text-[10px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
                02 / REASONING LAB
              </div>
              <h2 className="m-0 font-sans text-[clamp(28px,3.6vw,40px)] font-bold tracking-[-0.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
                Inspect verifiable chain-of-thought
              </h2>
            </div>
            <p className="m-0 max-w-sm text-sm text-[var(--text-muted)]">
              DeepSeek-R1 exposes its step-by-step verification trace inside{" "}
              <code className="font-mono text-xs text-[var(--accent)]">
                &lt;think&gt;
              </code>{" "}
              tags before answering.
            </p>
          </div>

          <div className="mb-5 flex flex-wrap gap-2">
            {(Object.keys(REASONING_TRACES) as TraceKey[]).map((key) => {
              const active = activeTrace === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveTrace(key)}
                  className={`cursor-pointer rounded-md border px-4 py-2 font-mono text-xs transition-colors ${
                    active
                      ? "border-[var(--accent)] bg-white font-semibold text-[var(--accent)] dark:bg-[var(--surface-dark)]"
                      : "border-[var(--border-light)] bg-white/80 text-[var(--text-muted)] hover:text-[var(--text-primary)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]/60"
                  }`}
                >
                  {REASONING_TRACES[key].label}
                </button>
              );
            })}
          </div>

          <div className="overflow-hidden rounded-2xl border border-[var(--border-light)] bg-white shadow-2xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-light)] bg-white px-6 py-4 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
              <div>
                <div className="font-mono text-[10px] tracking-widest text-[var(--text-muted)] uppercase">
                  User Prompt
                </div>
                <div className="mt-0.5 text-sm font-medium text-[var(--text-heading)] dark:text-[var(--text-light)] sm:text-base">
                  {trace.prompt}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowThink((prev) => !prev)}
                className="cursor-pointer rounded-md border border-[var(--border-light)] bg-[#fafafa] px-3 py-1.5 font-mono text-xs text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] dark:border-[var(--border-dark)] dark:bg-white/5 dark:text-[var(--text-light)]"
              >
                {showThink ? "Hide <think> Trace" : "Show <think> Trace"}
              </button>
            </div>

            {showThink && (
              <div className="border-b border-[var(--border-light)] bg-[#fafaf9] px-6 py-5 font-mono text-xs leading-relaxed text-[var(--text-muted)] dark:border-[var(--border-dark)] dark:bg-[#141720]">
                <div className="mb-2.5 flex items-center gap-2 text-[10px] font-semibold tracking-widest text-[var(--accent)] uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                  &lt;think&gt; Internal Verification Trace
                </div>
                <p className="m-0 whitespace-pre-line">{trace.think}</p>
                <div className="mt-3 text-[10px] tracking-widest text-[var(--text-muted)] uppercase">
                  &lt;/think&gt;
                </div>
              </div>
            )}

            <div className="bg-white px-6 py-6 dark:bg-[var(--surface-dark)]">
              <div className="mb-2 font-mono text-[10px] tracking-widest text-[var(--text-muted)] uppercase">
                Final Production Output
              </div>
              <p className="m-0 text-sm leading-relaxed text-[var(--text-heading)] dark:text-[var(--text-light)] sm:text-base">
                {trace.answer}
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-light)] pt-4 font-mono text-[11px] text-[var(--text-muted)] dark:border-[var(--border-dark)]">
                <span>{trace.meta}</span>
                <span className="font-semibold text-[var(--accent)]">
                  Trace Verified
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — SPARSE MoE ARCHITECTURE VISUALIZER */}
      <section
        id="moe"
        className="border-b border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-14"
      >
        <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-1 items-center gap-12 lg:grid-cols-12 max-[560px]:w-[calc(100%-32px)]">
          <div className="lg:col-span-5">
            <div className="mb-2 font-mono text-[10px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
              03 / SPARSE EFFICIENCY
            </div>
            <h2 className="m-0 font-sans text-[clamp(28px,3.6vw,40px)] font-bold leading-[1.08] tracking-[-0.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              671B knowledge. 37B active compute.
            </h2>
            <p className="mt-4 mb-0 text-[14.5px] leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              DeepSeek’s Mixture-of-Experts router selects only a tiny subset of
              specialized neural experts for each token—giving frontier-level
              synthesis without dense 671B FLOPs on every request.
            </p>
            <button
              type="button"
              onClick={rerouteExperts}
              className="mt-7 cursor-pointer rounded-md border border-[var(--text-heading)] bg-white px-5 py-3 font-mono text-xs tracking-wider uppercase transition-colors hover:bg-[var(--text-heading)] hover:text-white dark:border-white/30 dark:bg-transparent dark:text-white dark:hover:bg-white dark:hover:text-black"
            >
              Simulate Token Routing ↻
            </button>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[var(--border-light)] bg-[#fafafa] p-6 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] sm:p-8">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[var(--text-muted)]">
                <span>EXPERT ROUTER MATRIX (64 SAMPLED)</span>
                <span className="font-semibold text-[var(--accent)]">
                  {activeExperts.length} ACTIVE EXPERTS / TOKEN
                </span>
              </div>
              <div className="grid grid-cols-8 gap-2">
                {Array.from({ length: 64 }, (_, i) => {
                  const isActive = activeExperts.includes(i);
                  return (
                    <div
                      key={i}
                      className={`h-7 cursor-pointer rounded transition-colors duration-75 sm:h-9 ${
                        isActive
                          ? "animate-pulse border border-[var(--accent)] bg-[var(--accent)] hover:animate-none hover:border-[var(--border-light)] hover:bg-white dark:hover:border-[var(--border-dark)] dark:hover:bg-[var(--surface-dark)]"
                          : "border border-[var(--border-light)] bg-white hover:border-[var(--accent)] hover:bg-[var(--accent)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] dark:hover:border-[var(--accent)] dark:hover:bg-[var(--accent)]"
                      }`}
                    />
                  );
                })}
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-light)] pt-4 font-mono text-[11px] text-[var(--text-muted)] dark:border-[var(--border-dark)]">
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-2.5 w-2.5 rounded-sm bg-[var(--accent)]" />{" "}
                    Activated
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-2.5 w-2.5 rounded-sm border border-[var(--border-light)] bg-white dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]" />{" "}
                    Idle (0 FLOPs)
                  </span>
                </div>
                <span>MLA KV-Cache Active</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — DISTILLATION & DEPLOYMENT TIERS */}
      <section
        id="models"
        className="border-b border-[var(--border-light)] bg-[#fafafa] py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] max-[560px]:py-14"
      >
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-2 font-mono text-[10px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
              04 / DISTILLATION STACK
            </div>
            <h2 className="m-0 font-sans text-[clamp(28px,3.6vw,40px)] font-bold tracking-[-0.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              Right-size DeepSeek for your VPC
            </h2>
            <p className="mt-3 mb-0 text-[14.5px] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              Choose between the full reasoning flagship or compact distilled
              checkpoints that run on a single enterprise GPU node.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {DISTILLATION_TIERS.map((tier) => (
              <div
                key={tier.title}
                className={`flex flex-col justify-between rounded-2xl border bg-white p-7 shadow-2xs dark:bg-[var(--surface-dark)] ${
                  tier.highlighted
                    ? "border-[var(--accent)]"
                    : "border-[var(--border-light)] dark:border-[var(--border-dark)]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[11px] tracking-wider uppercase ${
                        tier.highlighted
                          ? "font-semibold text-[var(--accent)]"
                          : "text-[var(--text-muted)]"
                      }`}
                    >
                      {tier.eyebrow}
                    </span>
                    {tier.badge && (
                      <span className="rounded bg-[var(--accent)] px-2 py-0.5 font-mono text-[10px] text-white uppercase">
                        {tier.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 mb-0 font-sans text-2xl font-bold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                    {tier.title}
                  </h3>
                  <p className="mt-2.5 mb-0 text-sm leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                    {tier.description}
                  </p>
                </div>
                <div className="mt-6 flex justify-between border-t border-[var(--border-light)] pt-4 font-mono text-xs dark:border-[var(--border-dark)]">
                  <span className="text-[var(--text-muted)]">
                    {tier.footerLabel}
                  </span>
                  <span
                    className={`font-semibold ${
                      tier.highlighted
                        ? "text-[var(--accent)]"
                        : "text-[var(--text-heading)] dark:text-[var(--text-light)]"
                    }`}
                  >
                    {tier.footerValue}
                  </span>
                </div>
              </div>
            ))}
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
              Security &amp; deployment questions
            </h2>
            <p className="mt-3 mb-0 max-w-[380px] text-[14px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              Answers on MIT self-hosting, stripping internal &lt;think&gt;
              traces, and private distillation.
            </p>
          </div>

          <div className="divide-y divide-[var(--border-light)] border-y border-[var(--border-light)] dark:divide-[var(--border-dark)] dark:border-[var(--border-dark)] lg:col-span-7">
            {DEEPSEEK_FAQS.map((item, idx) => {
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

      <BottomCtaSection bottomCta={DEEPSEEK_BOTTOM_CTA} />
    </>
  );
}
