"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import type { ServicePageData } from "@/components/services/service-page.types";

const LLM_STATS: ServicePageData["stats"] = [
  { value: "98.4%", label: "Retrieval Relevance", note: "Hybrid search + ACL pruning" },
  { value: "<120ms", label: "Streaming Overhead", note: "First-token edge SSE" },
  { value: "84%", label: "Efficiency Gain", note: "Automated workflow resolution" },
  { value: "100%", label: "IP & Prompt Ownership", note: "In your GitHub & VPC" },
];

const PRODUCTION_PILLARS = [
  {
    title: "Vector DB & Chunking",
    bullets: ["Hierarchical document chunking", "Semantic + BM25 hybrid index", "Metadata & ACL pruning"],
  },
  {
    title: "Fine-Tuning & Prompt Ops",
    bullets: ["Versioned prompt registry", "Structured JSON output locks", "Automated eval loops"],
  },
  {
    title: "Real-Time Guardrails",
    bullets: ["Input & output moderation", "Automatic PII redaction", "Prompt-injection defense"],
  },
  {
    title: "Monitoring & Tracing",
    bullets: ["OpenTelemetry token tracing", "Tenant cost attribution", "Latency & error alerting"],
  },
  {
    title: "Context & Memory Routing",
    bullets: ["Persistent session state", "Cross-turn memory compaction", "User-scoped history"],
  },
  {
    title: "Multi-Modal & Scale",
    bullets: ["Concurrent request routing", "Automatic model failover", "Streaming SSE responses"],
  },
];

const ENGAGEMENTS = [
  {
    title: "Discovery & Roadmap",
    bullets: ["Scope & data audit", "RAG & guardrail blueprint", "Eval benchmark design"],
    cta: { label: "View Roadmap", href: "/contact?topic=custom-llm" },
    featured: false,
  },
  {
    title: "Prototype Build",
    bullets: ["MVP custom assistant", "Permission-aware retrieval", "4–6 week timeline"],
    cta: { label: "Start Prototype", href: "/contact?topic=custom-llm" },
    featured: true,
  },
  {
    title: "Ongoing Retainer & Ops",
    bullets: ["Continuous model tuning", "Live eval monitoring", "SLA engineering support"],
    cta: { label: "Meet the Team", href: "/dedicated-teams" },
    featured: false,
  },
];

export function CustomLlmSections() {
  const [selectedUiTab, setSelectedUiTab] = useState<"streaming" | "tokens" | "hitl">("streaming");

  return (
    <>
      <ServiceStatsBar stats={LLM_STATS} />

      {/* Editorial Narrative */}
      <section className="bg-white py-20 dark:bg-[var(--surface-dark)] max-[560px]:py-14">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <h2 className="m-0 max-w-[760px] font-sans text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.12] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            The demo took a weekend. Production takes engineering.
          </h2>
          <p className="mt-5 mb-0 max-w-[680px] text-[16px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-light-muted)]">
            Anyone can wire a chat box to an LLM API. The gap between that demo and an assistant
            your customers or employees rely on is where most projects stall.
          </p>
          <p className="mt-4 mb-0 max-w-[680px] text-[14.5px] leading-[1.7] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
            Production LLM apps need grounding so they don&apos;t make things up, guardrails so
            they stay on-topic and safe, streaming and latency work so they feel fast, cost
            controls so a viral day doesn&apos;t break your budget, and an eval harness so you can
            improve prompts without silently breaking quality.
          </p>
        </div>
      </section>

      {/* What a production LLM app actually includes */}
      <section className="border-t border-[var(--border-light)] bg-[var(--surface-hover)]/35 py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-14">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="max-w-[620px]">
            <h2 className="m-0 font-sans text-[clamp(28px,3.2vw,38px)] font-semibold leading-[1.12] tracking-[-.03em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              What a production LLM app actually includes.
            </h2>
            <p className="mt-2.5 mb-0 text-[14px] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              The technical infrastructure required to move beyond a toy wrapper.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTION_PILLARS.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-[var(--border-light)] bg-white p-5 shadow-2xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]"
              >
                <h3 className="m-0 font-sans text-[15.5px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                  {item.title}
                </h3>
                <ul className="mt-3 mb-0 list-none space-y-1.5 p-0 text-[12.5px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                  {item.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-[var(--accent)]" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ways to engage */}
      <section className="border-t border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-14">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="max-w-[600px]">
            <h2 className="m-0 font-sans text-[clamp(28px,3.2vw,38px)] font-semibold leading-[1.12] tracking-[-.03em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              Ways to engage.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {ENGAGEMENTS.map((item) => (
              <div
                key={item.title}
                className={`flex flex-col justify-between rounded-2xl border bg-white p-6 dark:bg-[var(--surface-raised-dark)] ${
                  item.featured
                    ? "border-[var(--accent)] shadow-[0_20px_45px_-24px_rgba(220,38,38,0.28)]"
                    : "border-[var(--border-light)] dark:border-[var(--border-dark)]"
                }`}
              >
                <div>
                  <h3 className="m-0 font-sans text-[18px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                    {item.title}
                  </h3>
                  <ul className="mt-4 mb-0 list-none space-y-2 p-0 text-[13px] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                    {item.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2">
                        <span className="text-[var(--accent)]">•</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={item.cta.href}
                  className={`mt-6 inline-flex min-h-10 items-center justify-center rounded-md px-4 text-[12.5px] font-semibold transition-colors ${
                    item.featured
                      ? "bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)]"
                      : "border border-[var(--border-light)] bg-[var(--surface-hover)] text-[var(--text-heading)] hover:border-[var(--accent)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] dark:text-[var(--text-light)]"
                  }`}
                >
                  {item.cta.label}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Generative & Streaming UI Components */}
      <section className="border-t border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-14">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mx-auto max-w-[600px] text-center">
            <div className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase">
              ADAPTIVE INTERFACES
            </div>
            <h2 className="mt-2.5 mb-2 font-sans text-[clamp(28px,3.2vw,40px)] font-semibold leading-[1.12] tracking-[-.03em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              Generative &amp; Streaming UI Components
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="relative">
              <Image
                src="/ai-devlopment/adaptive-ui.webp"
                alt="Generative & Adaptive UI Application Editor"
                width={1100}
                height={760}
                className="h-auto w-full object-contain mix-blend-multiply drop-shadow-[0_22px_44px_rgba(15,23,42,0.12)] dark:mix-blend-normal"
              />
            </div>

            <div className="space-y-3">
              {[
                {
                  id: "streaming" as const,
                  title: "Streaming & Optimistic UX",
                  desc: "Sub-second first-token rendering with progressive tool-status indicators instead of blank loading spinners.",
                },
                {
                  id: "tokens" as const,
                  title: "Design-System Native",
                  desc: "AI outputs render inside your existing React / Next.js components and design tokens — never a bolted-on chat box.",
                },
                {
                  id: "hitl" as const,
                  title: "Human-in-the-Loop Controls",
                  desc: "Users inspect, edit, and approve high-impact AI actions before anything writes to your database or external APIs.",
                },
              ].map((item) => {
                const active = selectedUiTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedUiTab(item.id)}
                    className={`w-full cursor-pointer rounded-xl border p-4 text-left transition-all ${
                      active
                        ? "border-[var(--accent)] bg-[color-mix(in_srgb,var(--accent)_4%,white)] shadow-xs dark:bg-[var(--surface-raised-dark)]"
                        : "border-[var(--border-light)] bg-white hover:border-slate-300 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]/60"
                    }`}
                  >
                    <div className="text-[14px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                      {item.title}
                    </div>
                    <p className="mt-1 mb-0 text-[12.5px] leading-[1.55] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                      {item.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Streaming, tools, and guardrails — wired in */}
      <section className="border-t border-[var(--border-light)] bg-[var(--surface-hover)]/35 py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-14">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <h2 className="m-0 font-sans text-[clamp(26px,3vw,36px)] font-semibold leading-[1.15] tracking-[-.03em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            Streaming, tools, and guardrails — wired in.
          </h2>

          <div className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-5 shadow-lg">
              <div className="mb-3 flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <pre className="m-0 overflow-x-auto font-mono text-[11.5px] leading-[1.7] text-slate-200">
{`const response = await assistant.stream({
  tenantId: session.orgId,
  retrieval: { acl: session.roles, topK: 6 },
  tools: [lookupInvoice, createTicket],
  guardrails: { piiRedact: true, citeSources: true },
});

for await (const chunk of response.textStream) {
  sse.send(chunk); // Sub-120ms first token
}`}
              </pre>
            </div>

            <div className="space-y-4">
              <p className="m-0 text-[14.5px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                Every assistant streams tokens progressively while executing typed backend tools and
                enforcing tenant permissions before context ever reaches the model.
              </p>
              <ul className="m-0 list-none space-y-2.5 p-0 text-[13px] font-medium text-[var(--text-heading)] dark:text-[var(--text-light)]">
                <li className="flex items-center gap-2">
                  <span className="text-[var(--accent)]">✓</span>
                  Tool calls validated with strict Zod / JSON schemas
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[var(--accent)]">✓</span>
                  Row-level ACL filtering on every vector lookup
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[var(--accent)]">✓</span>
                  Automatic multi-provider fallback on rate limits
                </li>
              </ul>
            </div>
          </div>

          {/* Eval Harness Callout */}
          <div className="mt-14">
            <h3 className="m-0 font-sans text-[clamp(22px,2.6vw,30px)] font-semibold tracking-[-.025em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              An eval harness so you can change things safely.
            </h3>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[var(--border-light)] bg-white px-5 py-4 shadow-2xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
              <div className="font-mono text-[12px] text-[var(--text-heading)] dark:text-[var(--text-light)]">
                <span className="font-bold">Regression Test Suite</span> ·{" "}
                <span className="text-emerald-600 dark:text-emerald-400">99.2% Accuracy</span> · 0%
                Hallucination Drift · Validated
              </div>
              <Link
                href="/contact?topic=custom-llm"
                className="inline-flex min-h-9 items-center justify-center rounded-md bg-[var(--accent)] px-4 font-mono text-[11px] font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
              >
                Review Eval Pipeline
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
