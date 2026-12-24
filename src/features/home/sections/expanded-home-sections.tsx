"use client";

import { useState } from "react";
import Link from "next/link";
import { BottomCtaSection } from "@/components/services/process-and-faq";

const WEEKLY_TIMELINE = [
  {
    phase: "Discovery & Scope",
    weeks: "Week 1",
    barLeft: "0%",
    barWidth: "18%",
    detail: "Domain modeling, risk audit, and milestone plan locked.",
  },
  {
    phase: "Architecture & Contracts",
    weeks: "Week 2",
    barLeft: "14%",
    barWidth: "20%",
    detail: "Postgres schemas, typed API contracts, and CI/CD repo setup.",
  },
  {
    phase: "Core Vertical Slices",
    weeks: "Weeks 3–5",
    barLeft: "30%",
    barWidth: "36%",
    detail: "Working features shipped to live staging URLs every week.",
  },
  {
    phase: "Integrations & AI Pipelines",
    weeks: "Weeks 5–7",
    barLeft: "56%",
    barWidth: "24%",
    detail: "Payments, ERP/CRM webhooks, RAG/eval harnesses, and queues.",
  },
  {
    phase: "Hardening & Evals",
    weeks: "Week 7–8",
    barLeft: "72%",
    barWidth: "16%",
    detail: "Load testing, RBAC penetration checks, and Playwright suites.",
  },
  {
    phase: "Launch & Handover",
    weeks: "Week 8+",
    barLeft: "85%",
    barWidth: "15%",
    detail: "Zero-downtime deploy, OpenTelemetry alerts, and full Git IP.",
  },
];

const RELEASE_GATES = [
  { step: "01", name: "Typecheck", desc: "Strict TypeScript & schema validation" },
  { step: "02", name: "Lint & Format", desc: "Zero warnings policy on every PR" },
  { step: "03", name: "Unit Suite", desc: "Domain logic & edge-case coverage" },
  { step: "04", name: "Integration", desc: "Real Postgres & API contract tests" },
  { step: "05", name: "Security Scan", desc: "SAST, dependency & secret checks" },
  { step: "06", name: "Preview URL", desc: "Isolated staging per pull request" },
  { step: "07", name: "Canary", desc: "Progressive rollout & health probes" },
  { step: "08", name: "Telemetry", desc: "OpenTelemetry traces & error budgets" },
];

const HIRING_MODELS = [
  {
    tag: "FIXED MILESTONE",
    title: "Scoped Product Build",
    desc: "Best for MVPs, v1 platforms, and well-defined integrations with a clear launch window and fixed milestone pricing.",
    bullets: [
      "48-hour architecture & milestone blueprint",
      "Weekly staging demos with senior lead",
      "30-day post-launch warranty included",
    ],
    featured: false,
    cta: "Scope a Fixed Build",
    href: "/contact?model=fixed",
  },
  {
    tag: "MOST POPULAR",
    title: "Dedicated Engineering Pod",
    desc: "Embed a senior full-stack, AI, and DevOps pod directly into your Slack, Linear, and GitHub—shipping production PRs from week one.",
    bullets: [
      "Senior engineers only — zero junior handoffs",
      "Predictable monthly cadence, scale up or down",
      "100% Git, cloud, and IP ownership",
    ],
    featured: true,
    cta: "Build Your Pod",
    href: "/contact?model=pod",
  },
  {
    tag: "FRACTIONAL & AUDIT",
    title: "AI & Architecture Advisory",
    desc: "Unblock performance bottlenecks, rescue stalled codebases, or establish AI evals and cloud guardrails for your internal team.",
    bullets: [
      "Deep codebase, DB & security audit",
      "Hands-on refactoring & PR pairing",
      "LLM evals, FinOps & SOC 2 readiness",
    ],
    featured: false,
    cta: "Book an Audit",
    href: "/contact?model=advisory",
  },
];

const HARD_DOMAINS = [
  {
    domain: "FinTech & Algorithmic Trading",
    constraint: "Sub-10ms order routing, immutable ledger audits, and idempotent settlement.",
  },
  {
    domain: "Healthcare & HIPAA Platforms",
    constraint: "Encrypted PHI pipelines, role-scoped access, and EHR/HL7 interoperability.",
  },
  {
    domain: "Enterprise Commerce & ERP",
    constraint: "High-concurrency inventory sync, multi-warehouse routing, and Shopify Plus.",
  },
  {
    domain: "AdTech & High-Throughput Data",
    constraint: "Billions of monthly events queried in sub-second ClickHouse & BigQuery pipelines.",
  },
  {
    domain: "LegalTech & Virtual Data Rooms",
    constraint: "Citation-grounded RAG, tenant isolation, and redlining audit trails.",
  },
  {
    domain: "PropTech & IoT Hardware Cloud",
    constraint: "Live MQTT fleet telemetry, automated scheduling, and landlord-tenant workflows.",
  },
];

const COMPARISON_ROWS = [
  {
    criteria: "Time to First Production PR",
    sagmetic: "3–5 Business Days",
    offshore: "3–6 Weeks",
    inhouse: "3–5 Months (Hiring)",
  },
  {
    criteria: "Engineer Seniority",
    sagmetic: "Senior & Staff Leads Only",
    offshore: "Mixed / Rotating Juniors",
    inhouse: "Depends on Recruiting",
  },
  {
    criteria: "Architecture & Code Quality",
    sagmetic: "Typed, Tested, Audited",
    offshore: "Often Rushed / Brittle",
    inhouse: "High (If Staffed Right)",
  },
  {
    criteria: "IP & Repository Ownership",
    sagmetic: "100% Yours Day One",
    offshore: "Varies by Contract",
    inhouse: "100% Yours",
  },
  {
    criteria: "Cost Predictability",
    sagmetic: "Transparent Fixed / Pod",
    offshore: "Hidden Rework Costs",
    inhouse: "High Fixed Overhead",
  },
];

const HOME_FAQS = [
  {
    q: "How fast can Sagmetic start on a new build?",
    a: "We typically kick off discovery within 48 hours of scoping and merge the first production-ready PRs within the first week.",
  },
  {
    q: "Who owns the source code, cloud accounts, and IP?",
    a: "You do, 100% from day one. All code is committed directly into your GitHub/GitLab repositories and deployed to your cloud accounts.",
  },
  {
    q: "Can you work alongside our internal engineering team?",
    a: "Yes. Most of our engagements pair directly with internal CTOs, VPs of Engineering, and product teams via shared Slack, Linear, and PR reviews.",
  },
  {
    q: "How do you prevent AI-generated or rushed code debt?",
    a: "Every pull request goes through strict TypeScript/schema checks, automated integration tests, security scanning, and mandatory senior engineer sign-off.",
  },
  {
    q: "Do you handle post-launch support and handover?",
    a: "Yes—every build includes runbooks, OpenTelemetry observability, and either a clean internal handover or ongoing SLA maintenance.",
  },
];

export function ExpandedHomeSections() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* 1. BUILT AROUND YOUR PROCESS, NOT A TEMPLATE */}
      <section className="border-t border-[#E4E4E2] bg-white py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                ENGINEERING WORKFLOW
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Built around your process, not a rigid agency template
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Instead of forcing your team into black-box status meetings, we
                work inside your repositories, issue tracker, and CI/CD
                pipelines—shipping small, verifiable slices every week.
              </p>

              <ul className="mt-7 space-y-3 text-sm text-[var(--text-primary)]">
                {[
                  "Direct Slack & Linear collaboration with the engineers writing code",
                  "Schema-first API contracts before frontend & backend diverge",
                  "Every feature backed by automated integration & regression tests",
                  "Clean documentation so your internal team can take over anytime",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-[#09090B] text-zinc-200 shadow-lg">
                <div className="flex items-center justify-between border-b border-zinc-800 bg-[#141417] px-4 py-3 font-mono text-[11px] text-zinc-400">
                  <span>ci/release-contract.ts</span>
                  <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-400">
                    ALL GATES PASSING
                  </span>
                </div>
                <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-zinc-300">
                  <code>{`export const productionGate = definePipeline({
  repo: "client/core-platform",
  checks: ["typecheck", "vitest", "playwright", "sast"],
  reviewersRequired: 2,
  previewDeploy: "per-pull-request",
  telemetry: {
    provider: "opentelemetry",
    p99LatencyBudgetMs: 120,
  },
  ownership: "100% client-owned-git",
});`}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WEEKLY AUDITABLE TIMELINE */}
      <section className="border-t border-[#E4E4E2] bg-[#FAF9F7] py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              PREDICTABLE CADENCE
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              A software development process you can audit week by week
            </h2>
            <p className="mt-3 text-sm text-[var(--text-secondary)] sm:text-base">
              Clear weekly milestones from initial domain blueprint to
              production launch—no vague &ldquo;90% done&rdquo; updates.
            </p>
          </div>

          <div className="divide-y divide-[#E4E4E2] overflow-hidden rounded-2xl border border-[#E4E4E2] bg-white">
            {WEEKLY_TIMELINE.map((row) => (
              <div
                key={row.phase}
                className="grid grid-cols-1 items-center gap-4 px-6 py-4 transition-colors hover:bg-[#FAF9F7] lg:grid-cols-12"
              >
                <div className="lg:col-span-3">
                  <div className="text-sm font-bold text-[var(--text-primary)]">
                    {row.phase}
                  </div>
                  <div className="font-mono text-[11px] font-semibold text-[var(--accent)]">
                    {row.weeks}
                  </div>
                </div>
                <div className="lg:col-span-5">
                  <div className="relative h-3 w-full overflow-hidden rounded-full bg-[#F3F3F1]">
                    <div
                      className="absolute inset-y-0 rounded-full bg-[var(--accent)]"
                      style={{ left: row.barLeft, width: row.barWidth }}
                    />
                  </div>
                </div>
                <div className="text-xs text-[var(--text-secondary)] lg:col-span-4">
                  {row.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. EIGHT GATES BETWEEN WRITTEN AND DEPLOYED */}
      <section className="border-t border-[#E4E4E2] bg-white py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              RELEASE DISCIPLINE
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Eight automated gates between written and deployed
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {RELEASE_GATES.map((gate) => (
              <div
                key={gate.step}
                className="group rounded-xl border border-[#E4E4E2] bg-[#FAF9F7] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-white hover:shadow-sm"
              >
                <div className="font-mono text-[10px] font-bold text-[var(--accent)]">
                  GATE {gate.step}
                </div>
                <div className="mt-1.5 text-sm font-extrabold text-[var(--text-primary)]">
                  {gate.name}
                </div>
                <p className="mt-1 text-[11px] leading-snug text-[var(--text-secondary)]">
                  {gate.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. THREE WAYS TO HIRE SAGMETIC */}
      <section className="border-t border-[#E4E4E2] bg-[#F8F8F7] py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              ENGAGEMENT MODELS
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Three ways to work with our engineering team
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {HIRING_MODELS.map((model) => (
              <div
                key={model.title}
                className={`flex flex-col justify-between rounded-2xl border p-7 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
                  model.featured
                    ? "border-[var(--accent)] bg-white ring-1 ring-[var(--accent)]/20"
                    : "border-[#E4E4E2] bg-white"
                }`}
              >
                <div>
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${
                      model.featured
                        ? "bg-[var(--accent)] text-white"
                        : "bg-[#F3F3F1] text-[var(--text-muted)]"
                    }`}
                  >
                    {model.tag}
                  </span>
                  <h3 className="mt-4 text-xl font-extrabold text-[var(--text-primary)]">
                    {model.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {model.desc}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-[#E4E4E2] pt-5 text-xs font-medium text-[var(--text-primary)]">
                    {model.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={model.href}
                  className={`mt-7 inline-flex min-h-10 items-center justify-center rounded-[6px] px-4 text-xs font-semibold transition-colors ${
                    model.featured
                      ? "bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)]"
                      : "border border-[#E4E4E2] bg-[#FAF9F7] text-[var(--text-primary)] hover:bg-[#F3F3F1]"
                  }`}
                >
                  {model.cta} &rarr;
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. DOMAINS WHERE CONSTRAINTS ARE THE HARD PART */}
      <section className="border-t border-[#E4E4E2] bg-white py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              DOMAIN DEPTH
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Domains where the constraints are the hard part
            </h2>
          </div>

          <div className="divide-y divide-[#E4E4E2] overflow-hidden rounded-2xl border border-[#E4E4E2]">
            {HARD_DOMAINS.map((d) => (
              <div
                key={d.domain}
                className="grid grid-cols-1 gap-2 bg-white px-6 py-4 transition-colors hover:bg-[#FAF9F7] sm:grid-cols-12 sm:items-center"
              >
                <div className="text-sm font-extrabold text-[var(--text-primary)] sm:col-span-5">
                  {d.domain}
                </div>
                <div className="text-xs leading-relaxed text-[var(--text-secondary)] sm:col-span-7 sm:text-sm">
                  {d.constraint}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. COMPARISON TABLE */}
      <section className="border-t border-[#E4E4E2] bg-[#FAF9F7] py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              HONEST COMPARISON
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Sagmetic vs. typical offshore shops vs. hiring in-house
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#E4E4E2] bg-white">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E4E4E2] bg-[#F8F8F7] font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  <th className="px-6 py-4 font-semibold">Criteria</th>
                  <th className="px-6 py-4 font-bold text-[var(--accent)]">
                    Sagmetic Infotech
                  </th>
                  <th className="px-6 py-4 font-semibold">Offshore Shop</th>
                  <th className="px-6 py-4 font-semibold">In-House Hiring</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4E4E2] text-xs sm:text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.criteria} className="hover:bg-[#FAF9F7]">
                    <td className="px-6 py-4 font-bold text-[var(--text-primary)]">
                      {row.criteria}
                    </td>
                    <td className="px-6 py-4 font-semibold text-[var(--accent)]">
                      {row.sagmetic}
                    </td>
                    <td className="px-6 py-4 text-[var(--text-secondary)]">
                      {row.offshore}
                    </td>
                    <td className="px-6 py-4 text-[var(--text-secondary)]">
                      {row.inhouse}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 7. FAQ ACCORDION */}
      <section className="border-t border-[#E4E4E2] bg-white py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              COMMON QUESTIONS
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Hiring a software development partner
            </h2>
          </div>

          <div className="divide-y divide-[#E4E4E2] rounded-2xl border border-[#E4E4E2] bg-white">
            {HOME_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="px-6 py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm font-bold text-[var(--text-primary)] sm:text-base">
                      {item.q}
                    </span>
                    <span className="font-mono text-lg font-bold text-[var(--accent)]">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-3 max-w-3xl text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. LEGACY BOTTOM CTA */}
      <BottomCtaSection
        bottomCta={{
          heading: "Bring us the problem, not the spec.",
          description:
            "Share your constraints, timeline, or existing codebase. A senior architect replies within one business day.",
          primaryCta: { label: "Start a Conversation", href: "/contact" },
          secondaryCta: { label: "View Case Studies", href: "/portfolio" },
        }}
      />
    </>
  );
}
