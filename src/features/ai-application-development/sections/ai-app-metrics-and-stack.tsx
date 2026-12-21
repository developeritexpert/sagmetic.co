"use client";

import Image from "next/image";
import { useState } from "react";
import { BottomCtaSection } from "@/components/services/process-and-faq";

const FAQS = [
  {
    q: "What makes a production AI application different from a ChatGPT wrapper?",
    a: "Production AI apps require permission-aware retrieval (RAG), structured schema validation, automated evaluation suites in CI, fallback model routing, cost caps, and full OpenTelemetry tracing — not just a prompt sent to an API.",
  },
  {
    q: "How do you keep AI responses accurate and prevent hallucinations?",
    a: "We ground answers in your verified data via hybrid semantic + keyword search, enforce strict JSON output contracts, attach inline source citations, and run automated faithfulness evals on every pull request.",
  },
  {
    q: "Can we deploy the AI application inside our own AWS, GCP, or Azure VPC?",
    a: "Yes. Every application we build can run inside your cloud account using Bedrock, Azure OpenAI, Vertex AI, or self-hosted open-weight models via vLLM with zero external data retention.",
  },
  {
    q: "How long does it take to ship the first production version?",
    a: "Most focused AI applications reach production in 6–10 weeks, starting with a working vertical slice and golden eval dataset in the first two weeks.",
  },
  {
    q: "Do we own all code, prompts, evals, and fine-tuned weights?",
    a: "100%. All repositories, prompt templates, evaluation suites, Terraform infrastructure, and data pipelines live in your GitHub and cloud accounts from day one.",
  },
];

export function AiAppMetricsAndStack() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* 04 / PERFORMANCE BENCHMARKS */}
      <section className="border-t border-[var(--border-light)] bg-[var(--surface-hover)]/35 py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-14">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mx-auto max-w-[620px] text-center">
            <div className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase">
              04 / PERFORMANCE BENCHMARKS
            </div>
            <h2 className="mt-2.5 mb-2 font-sans text-[clamp(28px,3.2vw,40px)] font-semibold leading-[1.12] tracking-[-.03em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              Faster, Predictable Execution
            </h2>
            <p className="m-0 text-[14.5px] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              Semantic caching, streaming SSE, and smart model routing keep UX snappy and unit
              economics predictable.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {/* Benchmark 1: Bar Chart */}
            <div className="rounded-2xl border border-[var(--border-light)] bg-white p-6 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
              <div className="font-sans text-[28px] font-bold tracking-tight text-[var(--text-heading)] dark:text-[var(--text-light)]">
                3.4x
              </div>
              <div className="text-[12px] text-[var(--text-muted)]">
                Faster Time-to-First-Token
              </div>
              <div className="mt-5 flex h-24 items-end gap-2">
                {[32, 42, 54, 48, 66, 78, 92, 100].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t-md bg-[var(--accent)]"
                    style={{ height: `${h}%`, opacity: 0.4 + i * 0.08 }}
                  />
                ))}
              </div>
            </div>

            {/* Benchmark 2: Ring Gauge */}
            <div className="rounded-2xl border border-[var(--border-light)] bg-white p-6 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
              <div className="font-sans text-[28px] font-bold tracking-tight text-[var(--text-heading)] dark:text-[var(--text-light)]">
                99.2%
              </div>
              <div className="text-[12px] text-[var(--text-muted)]">
                Schema &amp; Eval Pass Rate
              </div>
              <div className="mt-5 flex items-center gap-5">
                <svg viewBox="0 0 64 64" className="h-20 w-20 -rotate-90">
                  <circle
                    cx="32"
                    cy="32"
                    r="26"
                    fill="none"
                    stroke="var(--border-light)"
                    strokeWidth="7"
                  />
                  <circle
                    cx="32"
                    cy="32"
                    r="26"
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="7"
                    strokeDasharray="158 164"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="space-y-1.5 font-mono text-[10.5px]">
                  <div className="flex items-center gap-2 text-[var(--text-heading)] dark:text-[var(--text-light)]">
                    <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                    Typed Outputs
                  </div>
                  <div className="flex items-center gap-2 text-[var(--text-muted)]">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    Zero-Retry Fallback
                  </div>
                </div>
              </div>
            </div>

            {/* Benchmark 3: Latency Bars */}
            <div className="rounded-2xl border border-[var(--border-light)] bg-white p-6 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
              <div className="font-sans text-[28px] font-bold tracking-tight text-[var(--text-heading)] dark:text-[var(--text-light)]">
                320ms
              </div>
              <div className="text-[12px] text-[var(--text-muted)]">
                Median Retrieval &amp; Routing
              </div>
              <div className="mt-6 space-y-3">
                <div>
                  <div className="flex justify-between font-mono text-[10px]">
                    <span className="text-[var(--text-heading)] dark:text-[var(--text-light)]">
                      Hybrid RAG Query
                    </span>
                    <span className="text-[var(--text-muted)]">85ms</span>
                  </div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-[var(--surface-hover)] dark:bg-[var(--surface-dark)]">
                    <div className="h-full w-[72%] rounded-full bg-emerald-500" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between font-mono text-[10px]">
                    <span className="text-[var(--text-heading)] dark:text-[var(--text-light)]">
                      Guardrail + Auth Gate
                    </span>
                    <span className="text-[var(--text-muted)]">18ms</span>
                  </div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-[var(--surface-hover)] dark:bg-[var(--surface-dark)]">
                    <div className="h-full w-[88%] rounded-full bg-[var(--accent)]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05 / ENTERPRISE ANALYTICS — Deep Observability */}
      <section className="border-t border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-14">
        <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] max-[560px]:w-[calc(100%-32px)]">
          {/* Left Analytics Card */}
          <div className="overflow-hidden rounded-2xl border border-[var(--border-light)] bg-white p-5 shadow-[0_22px_50px_-24px_rgba(15,23,42,0.16)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
            <div className="flex items-center justify-between border-b border-[var(--border-light)] pb-3 dark:border-[var(--border-dark)]">
              <span className="font-mono text-[11px] font-bold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                LIVE TELEMETRY &amp; COST
              </span>
              <span className="rounded-md bg-[var(--accent)] px-2 py-0.5 font-mono text-[9.5px] font-semibold text-white">
                OpenTelemetry
              </span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              {[
                { label: "Cache Hit Rate", val: "42.8%" },
                { label: "Avg Cost / Req", val: "$0.0018" },
                { label: "Eval Pass Rate", val: "99.4%" },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-xl border border-[var(--border-light)] bg-[var(--surface-hover)]/45 p-3 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]"
                >
                  <div className="font-mono text-[9.5px] text-[var(--text-muted)]">{kpi.label}</div>
                  <div className="mt-1 font-sans text-[17px] font-bold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                    {kpi.val}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-xl border border-[var(--border-light)] bg-[var(--surface-hover)]/45 p-4 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
              <div className="mb-3 flex items-center justify-between font-mono text-[10px] text-[var(--text-muted)]">
                <span>REQUEST THROUGHPUT (24H)</span>
                <span className="text-emerald-600">● Healthy</span>
              </div>
              <div className="flex h-20 items-end gap-1.5">
                {[40, 58, 45, 72, 65, 88, 76, 94, 82, 96, 85, 92].map((v, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t bg-[var(--accent)]"
                    style={{ height: `${v}%`, opacity: 0.55 + (i % 3) * 0.15 }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Description */}
          <div>
            <div className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase">
              05 / ENTERPRISE ANALYTICS
            </div>
            <h2 className="mt-2.5 mb-3 font-sans text-[clamp(28px,3.2vw,40px)] font-semibold leading-[1.12] tracking-[-.03em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              Deep Observability
            </h2>
            <p className="m-0 text-[14.5px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              Every prompt, retrieved chunk, tool invocation, and token cost is logged and traced so
              your team can debug regressions in minutes.
            </p>

            <div className="mt-6 space-y-4">
              {[
                {
                  title: "Live Trace Analytics",
                  desc: "Inspect end-to-end spans across retrieval, model inference, and tool calls.",
                },
                {
                  title: "Token & Cost Attribution",
                  desc: "Track spend per tenant, feature, and model tier with automated budget alerts.",
                },
                {
                  title: "Regression Alerts",
                  desc: "Catch prompt drift or latency spikes before customers notice.",
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]" />
                  <div>
                    <div className="text-[13.5px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                      {item.title}
                    </div>
                    <div className="text-[12.5px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                      {item.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 06 / DEPLOYMENT TIERS — Seamless Dev Stack */}
      <section className="border-t border-[var(--border-light)] bg-[var(--surface-hover)]/35 py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-14">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mx-auto max-w-[600px] text-center">
            <div className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase">
              06 / DEPLOYMENT TIERS
            </div>
            <h2 className="mt-2.5 mb-2 font-sans text-[clamp(28px,3.2vw,40px)] font-semibold leading-[1.12] tracking-[-.03em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              Right-Sized AI Architecture
            </h2>
          </div>

          <div className="mt-10 overflow-x-auto rounded-2xl border border-[var(--border-light)] bg-white dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
            <table className="w-full min-w-[620px] border-collapse text-left text-[13px]">
              <thead>
                <tr className="border-b border-[var(--border-light)] dark:border-[var(--border-dark)]">
                  <th className="px-5 py-4 font-mono text-[11px] font-semibold text-[var(--text-muted)] uppercase">
                    Capability
                  </th>
                  <th className="bg-[color-mix(in_srgb,var(--accent)_5%,transparent)] px-5 py-4 text-center font-semibold text-[var(--accent)]">
                    MVP AI App
                  </th>
                  <th className="px-5 py-4 text-center font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                    Growth SaaS
                  </th>
                  <th className="px-5 py-4 text-center font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                    Enterprise VPC
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-light)] dark:divide-[var(--border-dark)]">
                {[
                  ["Streaming UX & Structured Outputs", true, true, true],
                  ["Permission-Aware Hybrid RAG", true, true, true],
                  ["Automated CI Eval Suite", false, true, true],
                  ["Multi-Model Fallback Routing", false, true, true],
                  ["SOC 2 / HIPAA VPC Isolation", false, false, true],
                  ["Self-Hosted Open-Weight Models", false, false, true],
                ].map(([label, a, b, c]) => (
                  <tr key={label as string}>
                    <td className="px-5 py-3.5 font-medium text-[var(--text-heading)] dark:text-[var(--text-light)]">
                      {label}
                    </td>
                    {[a, b, c].map((enabled, idx) => (
                      <td
                        key={idx}
                        className={`px-5 py-3.5 text-center font-mono ${
                          idx === 0 ? "bg-[color-mix(in_srgb,var(--accent)_5%,transparent)]" : ""
                        }`}
                      >
                        {enabled ? (
                          <span className="font-bold text-emerald-600">✓</span>
                        ) : (
                          <span className="text-[var(--text-muted)]/50">—</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 07 / SECURITY & COMPLIANCE */}
      <section className="border-t border-[var(--border-light)] bg-[var(--surface-hover)]/35 py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-14">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mx-auto max-w-[600px] text-center">
            <div className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase">
              08 / SECURITY &amp; COMPLIANCE
            </div>
            <h2 className="mt-2.5 mb-2 font-sans text-[clamp(28px,3.2vw,40px)] font-semibold leading-[1.12] tracking-[-.03em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              Zero-Trust AI Architecture
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "SOC 2 Type II Ready", desc: "Audit trails, key rotation, and least-privilege IAM" },
              { title: "GDPR & HIPAA Controls", desc: "PII scrubbing & zero-retention inference endpoints" },
              { title: "End-to-End Encryption", desc: "TLS 1.3 in transit and KMS-managed keys at rest" },
              { title: "Role-Based Retrieval", desc: "Row-level ACLs enforced before prompt assembly" },
              { title: "Tamper-Proof Audit Logs", desc: "Every prompt, tool call, and approval recorded" },
              { title: "Private VPC Deployment", desc: "Run inside your AWS, GCP, Azure, or on-prem cluster" },
            ].map((sec) => (
              <div
                key={sec.title}
                className="flex items-start gap-3.5 rounded-xl border border-[var(--border-light)] bg-white p-5 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-light)] bg-[var(--surface-hover)] text-[var(--accent)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
                  ✓
                </span>
                <div>
                  <div className="text-[13.5px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                    {sec.title}
                  </div>
                  <div className="mt-0.5 text-[12px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                    {sec.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 09 / COLLABORATIVE CANVAS — Built for Teams */}
      <section className="border-t border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-14">
        <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-1 items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] max-[560px]:w-[calc(100%-32px)]">
          <div>
            <div className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase">
              09 / COLLABORATIVE WORKFLOWS
            </div>
            <h2 className="mt-2.5 mb-3 font-sans text-[clamp(28px,3.2vw,40px)] font-semibold leading-[1.12] tracking-[-.03em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              Built for Teams
            </h2>
            <p className="m-0 text-[14.5px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              Product, engineering, and domain experts collaborate on prompts, eval cases, and
              workflow approvals inside a single version-controlled workspace.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-4">
              {[
                { title: "Shared Eval Suites", desc: "Review prompt behavior & edge cases together." },
                { title: "Interactive Feedback", desc: "Inline comments and human-in-the-loop sign-off." },
                { title: "Version Control", desc: "Git-backed prompts, schemas, and rollback." },
                { title: "Role Permissions", desc: "Granular access for devs, PMs, and reviewers." },
              ].map((item) => (
                <div key={item.title}>
                  <div className="text-[13px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                    {item.title}
                  </div>
                  <div className="mt-0.5 text-[12px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                    {item.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <Image
              src="/ai-devlopment/team-sandbox.webp"
              alt="Collaborative AI Team Sandbox"
              width={1100}
              height={760}
              className="h-auto w-full object-contain mix-blend-multiply drop-shadow-[0_22px_44px_rgba(15,23,42,0.1)] dark:mix-blend-normal"
            />
          </div>
        </div>
      </section>

      {/* 09 / CAPABILITIES & FAQ */}
      <section className="border-t border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-14">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mx-auto max-w-[600px] text-center">
            <div className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase">
              09 / CAPABILITIES &amp; FAQ
            </div>
            <h2 className="mt-2.5 mb-2 font-sans text-[clamp(28px,3.2vw,40px)] font-semibold leading-[1.12] tracking-[-.03em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              Common Questions
            </h2>
          </div>

          <div className="mx-auto mt-10 max-w-[780px] space-y-2.5">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-xl border border-[var(--border-light)] bg-white dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[11px] font-bold text-[var(--accent)]">
                        0{idx + 1}.
                      </span>
                      <span className="text-[13.5px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                        {item.q}
                      </span>
                    </div>
                    <span className="font-mono text-sm text-[var(--text-muted)]">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen ? (
                    <div className="border-t border-[var(--border-light)] px-5 py-3.5 pl-12 text-[13px] leading-[1.65] text-[var(--text-body)] dark:border-[var(--border-dark)] dark:text-[var(--text-muted-light)]">
                      {item.a}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

        </div>
      </section>

      <BottomCtaSection
        bottomCta={{
          heading: "Build AI Applications People Actually Trust.",
          description:
            "Share your workflow, compliance requirements, and target launch window — we will map the architecture and eval plan.",
          primaryCta: { label: "Scope your AI app", href: "/contact?topic=ai-apps" },
          secondaryCta: { label: "Explore all AI services", href: "/ai" },
        }}
      />
    </>
  );
}
