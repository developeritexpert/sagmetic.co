"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { ServicePageData } from "@/components/services/service-page.types";

type DiffTabId = "api" | "auth" | "tests";

interface CodeLine {
  num: number;
  type?: "add" | "del" | "ctx";
  content: ReactNode;
}

const VIBE_STATS: ServicePageData["stats"] = [
  { value: "2–3x", label: "Sprint velocity", note: "AI generation + senior review" },
  { value: "1 wk", label: "Working build", note: "Live staging preview" },
  { value: "100%", label: "Engineer sign-off", note: "Zero unreviewed AI code" },
  { value: "30 days", label: "Warranty", note: "Post-launch bug-fix SLA" },
];

const DIFF_TABS: Record<
  DiffTabId,
  {
    label: string;
    file: string;
    status: string;
    checks: string[];
    lines: CodeLine[];
  }
> = {
  api: {
    label: "API Validation",
    file: "src/app/api/orders/route.ts",
    status: "Verified · Zod + Tenant Isolation",
    checks: [
      "Strict Zod schema validation on all inputs",
      "Enforced server-side org_id tenant scoping",
      "Idempotency key & structured error responses",
    ],
    lines: [
      { num: 1, type: "ctx", content: "import { z } from 'zod';" },
      { num: 2, type: "del", content: "- const body = await req.json();" },
      { num: 3, type: "add", content: "+ const parsed = OrderSchema.safeParse(await req.json());" },
      { num: 4, type: "add", content: "+ if (!parsed.success) return NextResponse.json({ error: 'Invalid' }, { status: 400 });" },
      { num: 5, type: "ctx", content: "  const session = await requireAuth(req);" },
      { num: 6, type: "del", content: "- return db.orders.create({ data: body });" },
      { num: 7, type: "add", content: "+ return db.orders.create({ data: { ...parsed.data, orgId: session.orgId } });" },
    ],
  },
  auth: {
    label: "Security & RLS",
    file: "src/lib/auth/guard.ts",
    status: "Verified · Zero Secret Leaks",
    checks: [
      "Removed client-exposed service role keys",
      "Added rate limiting on public endpoints",
      "Parameterized SQL queries & CSRF protection",
    ],
    lines: [
      { num: 1, type: "ctx", content: "export async function requireRole(req: Request, role: Role) {" },
      { num: 2, type: "del", content: "- const userId = req.headers.get('x-user-id');" },
      { num: 3, type: "add", content: "+ const token = await verifySignedSession(req);" },
      { num: 4, type: "add", content: "+ if (!token || !hasRole(token, role)) throw new ForbiddenError();" },
      { num: 5, type: "ctx", content: "  return token;" },
      { num: 6, type: "ctx", content: "}" },
    ],
  },
  tests: {
    label: "CI Test Suite",
    file: "tests/checkout.spec.ts",
    status: "14 / 14 Passing · Typecheck Clean",
    checks: [
      "End-to-end Playwright happy & failure paths",
      "Zero TypeScript `any` or ignored errors",
      "Automated GitHub Actions gate before merge",
    ],
    lines: [
      { num: 1, type: "ctx", content: "test('rejects cross-tenant order access', async ({ request }) => {" },
      { num: 2, type: "add", content: "+ const res = await request.get('/api/orders/org-b-123', { headers: orgA });" },
      { num: 3, type: "add", content: "+ expect(res.status()).toBe(403);" },
      { num: 4, type: "ctx", content: "});" },
      { num: 5, type: "add", content: "+ // CI Gate: tsc --noEmit && eslint && playwright test" },
    ],
  },
};

const DIFFERENTIATORS = [
  {
    num: "01",
    title: "AI speed, human judgment",
    desc: "We use frontier coding agents to scaffold boilerplate, tests, and UI in hours—then senior engineers refactor boundaries, state, and edge cases.",
  },
  {
    num: "02",
    title: "Zero spaghetti debt",
    desc: "Every generated module is organized into clean TypeScript contracts, shared design tokens, and modular services your future team can actually maintain.",
  },
  {
    num: "03",
    title: "Full IP & repo ownership",
    desc: "Everything lives in your GitHub organization from day one—CI/CD pipelines, Terraform/Vercel configs, and clean documentation included.",
  },
];

const WHAT_WE_BUILD = [
  {
    tag: "MVP",
    title: "AI-Assisted MVPs",
    desc: "Launch investor-ready SaaS products and customer portals in weeks instead of quarters without sacrificing architecture.",
  },
  {
    tag: "INTERNAL",
    title: "Ops & Admin Dashboards",
    desc: "Custom CRMs, approval queues, billing consoles, and data tools tailored to your exact internal workflows.",
  },
  {
    tag: "PROTOTYPE",
    title: "Interactive Prototypes",
    desc: "Working, clickable full-stack prototypes wired to real APIs so you can test with users before scaling.",
  },
  {
    tag: "RESCUE",
    title: "AI Code Cleanup & Rescue",
    desc: "Turn fragile Cursor, Lovable, or Replit prototypes into secure, typed, production-grade codebases.",
  },
  {
    tag: "SPRINTS",
    title: "Feature Velocity Sprints",
    desc: "Ship stalled roadmap epics, integrations, and customer-requested modules alongside your core team.",
  },
  {
    tag: "AI APPS",
    title: "Workflow & Agent Tools",
    desc: "LLM-powered copilots, document processors, and MCP integrations built with strict evals and guardrails.",
  },
];

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Scope & Guardrails",
    desc: "Define core user flows, data model, auth boundaries, and acceptance criteria in a 48-hour blueprint.",
  },
  {
    num: "02",
    title: "Design & Architecture",
    desc: "Lock component tokens, API contracts, and database schemas so AI generation stays structurally consistent.",
  },
  {
    num: "03",
    title: "AI-Accelerated Build",
    desc: "Rapidly generate UI, endpoints, and migrations in focused daily PRs with live staging previews.",
  },
  {
    num: "04",
    title: "Senior Audit & Hardening",
    desc: "Principal engineers review every diff for security, performance, N+1 queries, and edge-case handling.",
  },
  {
    num: "05",
    title: "Launch & Handover",
    desc: "Deploy to your cloud with monitoring, automated tests, and 30 days of post-launch warranty.",
  },
];

const AUDIENCE_BLOCKS = [
  {
    eyebrow: "FOR FOUNDERS",
    title: "Get to market before the runway runs out.",
    desc: "Validate your product with paying customers in weeks. We ship real, extensible software—not disposable mockups you'll have to throw away after seed.",
    cta: "Scope Your MVP →",
    href: "/contact?topic=vibe-coding-mvp",
    visual: (
      <div className="w-full max-w-[340px] rounded-2xl border border-[#E4E4E2] bg-white p-5 shadow-xs">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 00-2.91-.09z" />
                <path d="M12 15l-3-3a22 22 0 012-3.95A12.88 12.88 0 0122 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 01-4 2z" />
              </svg>
            </span>
            <span className="font-mono text-xs font-bold text-[var(--text-primary)]">
              MVP Launch Sprint
            </span>
          </div>
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-700">
            14 Days
          </span>
        </div>
        <div className="space-y-2.5 font-mono text-[11px]">
          {[
            { label: "Auth + Multi-Tenant DB", state: "Done" },
            { label: "Stripe Billing & Webhooks", state: "Done" },
            { label: "Production Launch & CI", state: "Live" },
          ].map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between rounded-lg border border-[#E4E4E2] bg-[#F8F8F7] px-3 py-2"
            >
              <span className="text-[var(--text-primary)]">{row.label}</span>
              <span className="font-semibold text-[var(--accent)]">{row.state}</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    eyebrow: "FOR AGENCIES",
    title: "White-label overflow capacity that actually ships.",
    desc: "Take on ambitious client builds without expanding fixed payroll. We integrate into your Slack and GitHub and deliver clean PRs under your standards.",
    cta: "Partner With Us →",
    href: "/contact?topic=vibe-coding-agency",
    visual: (
      <div className="w-full max-w-[340px] rounded-2xl border border-[#E4E4E2] bg-white p-5 shadow-xs">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </span>
            <span className="font-mono text-xs font-bold text-[var(--text-primary)]">
              White-Label Delivery
            </span>
          </div>
          <span className="rounded-full bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent)]">
            PR Ready
          </span>
        </div>
        <div className="space-y-2.5 font-mono text-[11px]">
          {[
            { label: "Slack + Linear Sync", state: "Active" },
            { label: "Clean Typed PRs", state: "Reviewed" },
            { label: "Zero Fixed Payroll", state: "On-Demand" },
          ].map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between rounded-lg border border-[#E4E4E2] bg-[#F8F8F7] px-3 py-2"
            >
              <span className="text-[var(--text-primary)]">{row.label}</span>
              <span className="font-semibold text-emerald-700">{row.state}</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    eyebrow: "FOR PRODUCT TEAMS",
    title: "Clear the backlog without adding headcount.",
    desc: "Offload internal tools, integrations, and secondary customer portals to an AI-accelerated pod while your core engineers stay focused on the moat.",
    cta: "Unblock Your Roadmap →",
    href: "/contact?topic=vibe-coding-team",
    visual: (
      <div className="w-full max-w-[340px] rounded-2xl border border-[#E4E4E2] bg-white p-5 shadow-xs">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="5" r="2.5" />
                <circle cx="5" cy="19" r="2.5" />
                <circle cx="19" cy="19" r="2.5" />
                <path d="M12 7.5V12m0 0l-5.5 4.5M12 12l5.5 4.5" />
              </svg>
            </span>
            <span className="font-mono text-xs font-bold text-[var(--text-primary)]">
              Roadmap Throughput
            </span>
          </div>
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-700">
            2.8x Speed
          </span>
        </div>
        <div className="space-y-2.5 font-mono text-[11px]">
          {[
            { label: "Admin & Ops Consoles", state: "Shipped" },
            { label: "CRM & Webhook Sync", state: "Shipped" },
            { label: "Customer Portal v2", state: "In QA" },
          ].map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between rounded-lg border border-[#E4E4E2] bg-[#F8F8F7] px-3 py-2"
            >
              <span className="text-[var(--text-primary)]">{row.label}</span>
              <span className="font-semibold text-[var(--accent)]">{row.state}</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    eyebrow: "FOR OPERATORS",
    title: "A technical partner who's on your side.",
    desc: "Already started building with Cursor, Lovable, or v0? We step in as your senior engineering partner to stabilize auth, billing, databases, and deployment.",
    cta: "Audit My Prototype →",
    href: "/contact?topic=code-review-cleanup",
    visual: (
      <div className="w-full max-w-[340px] rounded-2xl border border-[#E4E4E2] bg-white p-5 shadow-xs">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </span>
            <span className="font-mono text-xs font-bold text-[var(--text-primary)]">
              Prototype Hardening
            </span>
          </div>
          <span className="rounded-full bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent)]">
            48h Audit
          </span>
        </div>
        <div className="space-y-2.5 font-mono text-[11px]">
          {[
            { label: "Auth & RLS Policies", state: "Secured" },
            { label: "Query & Index Tuning", state: "4.2x Faster" },
            { label: "CI / Automated Tests", state: "Passing" },
          ].map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between rounded-lg border border-[#E4E4E2] bg-[#F8F8F7] px-3 py-2"
            >
              <span className="text-[var(--text-primary)]">{row.label}</span>
              <span className="font-semibold text-emerald-700">{row.state}</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
];

const COMPARISON_ROWS = [
  { metric: "Time to working build", sagmetic: "1–2 weeks", diy: "Days (fragile)", traditional: "8–16 weeks" },
  { metric: "Senior architecture & review", sagmetic: "100% included", diy: "None", traditional: "Included" },
  { metric: "Security & tenant isolation", sagmetic: "Audited & tested", diy: "High risk", traditional: "Audited" },
  { metric: "Maintainable codebase", sagmetic: "Clean modular TS", diy: "Prompt spaghetti", traditional: "Clean" },
  { metric: "Cost predictability", sagmetic: "Fixed sprint scope", diy: "Hidden rework cost", traditional: "High retainer" },
  { metric: "Full Git & IP ownership", sagmetic: "100% yours", diy: "Platform lock-in risk", traditional: "100% yours" },
];

const VIBE_FAQS = [
  {
    question: "How is this different from just using Cursor, Lovable, or v0 myself?",
    paragraphs: [
      "AI tools generate code fast, but they routinely introduce silent security bugs, broken auth boundaries, N+1 database queries, and tangled state. With Sagmetic, senior engineers direct the architecture, verify every diff, and wire production CI/CD, testing, and databases.",
    ],
  },
  {
    question: "Can you take over an app I already started in Cursor, Replit, or Bolt?",
    paragraphs: [
      "Yes. A large share of our builds start by auditing an existing AI-generated prototype, fixing schema/auth gaps, refactoring brittle components, and shipping it safely to production.",
    ],
  },
  {
    question: "Do we own 100% of the source code and infrastructure?",
    paragraphs: [
      "Always. Every commit lands directly in your GitHub repository and deploys to your cloud accounts (Vercel, AWS, GCP, Supabase) with zero proprietary lock-in.",
    ],
  },
  {
    question: "What happens after the first launch?",
    paragraphs: [
      "You get a 30-day post-launch warranty, full documentation, and the option to continue with fixed-scope feature sprints or hand the clean codebase over to your in-house team.",
    ],
  },
];

export function VibeCodingPageSections() {
  const [diffTab, setDiffTab] = useState<DiffTabId>("api");
  const currentDiff = DIFF_TABS[diffTab];

  return (
    <>
      {/* SECTION 01 — CENTERED HERO (#overview) */}
      <section
        id="overview"
        className="relative overflow-hidden border-b border-[#E4E4E2] bg-[#FAF9F7]"
      >
        {/* Subtle Architectural Grid + Soft Brand Radial Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 75% 55% at 50% -10%, rgba(220, 38, 38, 0.14), transparent 70%), radial-gradient(circle at 12% 85%, rgba(220, 38, 38, 0.06), transparent 45%), radial-gradient(circle at 88% 80%, rgba(9, 9, 11, 0.04), transparent 45%), linear-gradient(to right, rgba(228, 228, 226, 0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(228, 228, 226, 0.5) 1px, transparent 1px)",
            backgroundSize: "100% 100%, 100% 100%, 100% 100%, 36px 36px, 36px 36px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent"
        />

        <div className="relative z-10 mx-auto w-[min(1160px,calc(100%-48px))] pt-14 pb-16 text-center max-[560px]:w-[calc(100%-32px)] lg:pt-20 lg:pb-20">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border-light)] bg-white px-3 py-1 font-mono text-[10px] font-medium tracking-[.04em] text-[var(--text-muted)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
            <span>AI-Assisted Engineering · Human-Verified Delivery</span>
          </div>

          <h1 className="mx-auto max-w-3xl text-4xl font-extrabold leading-[1.04] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[58px]">
            Vibe coding, with{" "}
            <span className="text-[var(--accent)]">engineers in the loop</span>.
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            Ship working software in days, not months—combining frontier AI
            coding velocity with principal engineers who own architecture,
            security, and production reliability.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/contact?topic=vibe-coding"
              className="inline-flex min-h-10 items-center justify-center rounded-[6px] bg-[var(--accent)] px-5 text-[12.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
            >
              Start a Vibe Coding Build &rarr;
            </Link>
            <a
              href="#how-it-works"
              className="inline-flex min-h-10 items-center justify-center rounded-[6px] border border-[var(--border-light)] bg-white px-5 text-[12.5px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)]"
            >
              See How It Works
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-[11px] text-[var(--text-muted)]">
            <span>Senior engineer sign-off</span>
            <span>&middot;</span>
            <span>100% IP &amp; GitHub ownership</span>
            <span>&middot;</span>
            <span>Production CI/CD &amp; tests</span>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <ServiceStatsBar stats={VIBE_STATS} />

      {/* SECTION 02 — PHILOSOPHY */}
      <section className="border-b border-[#E4E4E2] bg-white py-16 lg:py-20">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="max-w-3xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              01 / THE MODEL
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Vibe coding &ne; no-code. Vibe coding &ne; throwaway prompts.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
              Prompt-only prototypes look great in a demo and break the moment
              real users, payments, or multi-tenant permissions hit them. We
              harness AI for raw implementation speed while senior engineers
              enforce system boundaries, type safety, and clean architecture.
            </p>
          </div>

          <div className="mt-8 rounded-2xl border border-red-200/80 bg-[var(--accent-soft)] p-6 sm:p-8">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--accent)]">
              THE DIFFERENCE IN PRODUCTION
            </div>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--text-primary)] sm:text-base">
              AI generates 80% of the repetitive scaffolding in hours; our
              engineers spend their time on the 20% that decides whether your
              product scales—auth, database modeling, error recovery, and tests.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 03 — AI WRITES FAST, SENIOR ENGINEER SIGNS OFF (#how-it-works) */}
      <section
        id="how-it-works"
        className="border-b border-[#E4E4E2] bg-[#F8F8F7] py-16 lg:py-24"
        style={{
          backgroundImage:
            "radial-gradient(rgba(9, 9, 11, 0.08) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      >
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                02 / ENGINEER-IN-THE-LOOP
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                AI writes fast. A senior engineer signs off.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Every AI-generated pull request passes strict human review,
                schema validation, and automated test gates before merging.
              </p>
            </div>

            <div className="inline-flex shrink-0 flex-wrap gap-1 rounded-full border border-[#E4E4E2] bg-white p-1">
              {(Object.keys(DIFF_TABS) as DiffTabId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setDiffTab(id)}
                  className={`rounded-full px-4 py-2 font-mono text-xs transition-colors ${
                    diffTab === id
                      ? "bg-[var(--accent)] font-semibold text-white"
                      : "font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {DIFF_TABS[id].label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
            {/* Code Diff Terminal */}
            <div className="min-w-0 overflow-hidden rounded-2xl border border-zinc-800 bg-[#09090B] shadow-lg lg:col-span-8">
              <div className="flex items-center justify-between border-b border-zinc-800 bg-[#141416] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
                  <span className="ml-2 font-mono text-[11px] text-zinc-400">
                    {currentDiff.file}
                  </span>
                </div>
                <span className="font-mono text-[10.5px] text-emerald-400">
                  {currentDiff.status}
                </span>
              </div>

              <div className="overflow-x-auto p-5 font-mono text-xs leading-6 text-zinc-200">
                <div key={diffTab} className="w-max min-w-full space-y-0.5">
                  {currentDiff.lines.map((line) => (
                    <div
                      key={line.num}
                      className={`flex rounded px-2 ${
                        line.type === "add"
                          ? "bg-emerald-500/10 text-emerald-300"
                          : line.type === "del"
                            ? "bg-red-500/10 text-red-300"
                            : "text-zinc-300"
                      }`}
                    >
                      <span className="w-6 shrink-0 select-none text-zinc-600">
                        {line.num}
                      </span>
                      <span className="whitespace-pre">{line.content}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sign-off Checklist */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#E4E4E2] bg-white p-6 lg:col-span-4">
              <div>
                <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--accent)]">
                  SENIOR SIGN-OFF GATES
                </div>
                <h3 className="mt-2 text-lg font-bold text-[var(--text-primary)]">
                  What we verify on every PR
                </h3>
                <ul className="mt-4 space-y-3 text-sm text-[var(--text-secondary)]">
                  {currentDiff.checks.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 rounded-xl border border-[#E4E4E2] bg-[#F8F8F7] p-3.5 font-mono text-[11px] text-[var(--text-muted)]">
                Zero blind merges · Every commit tested &amp; reviewed
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04 — DIFFERENTIATORS & WHAT WE BUILD */}
      <section className="border-b border-[#E4E4E2] bg-white py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              03 / WHY SAGMETIC
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              What makes our vibe coding different.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {DIFFERENTIATORS.map((d) => (
              <div
                key={d.num}
                className="rounded-2xl border border-[#E4E4E2] bg-[#F8F8F7] p-6"
              >
                <div className="mb-2 font-mono text-xs font-bold text-[var(--accent)]">
                  {d.num}
                </div>
                <h3 className="text-lg font-bold text-[var(--text-primary)]">
                  {d.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {d.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 mb-8 max-w-2xl">
            <h3 className="text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              What we build.
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {WHAT_WE_BUILD.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E4E4E2] bg-white p-6 transition-colors hover:border-zinc-300"
              >
                <div className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--accent)]">
                  {item.tag}
                </div>
                <h4 className="text-base font-bold text-[var(--text-primary)]">
                  {item.title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 05 — 5-STEP PROCESS */}
      <section className="border-b border-[#E4E4E2] bg-[#F8F8F7] py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              04 / DELIVERY PROCESS
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              From idea to running software in five steps.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.num}
                className="rounded-2xl border border-[#E4E4E2] bg-white p-6"
              >
                <div className="mb-3 font-mono text-xs font-bold text-[var(--accent)]">
                  STEP {step.num}
                </div>
                <h3 className="text-lg font-bold text-[var(--text-primary)]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 06 — WHO WE BUILD FOR */}
      <section className="border-b border-[#E4E4E2] bg-white py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              05 / WHO WE BUILD FOR
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Built for teams that can&apos;t afford slow cycles.
            </h2>
          </div>

          <div className="space-y-12">
            {AUDIENCE_BLOCKS.map((block, idx) => (
              <div
                key={block.eyebrow}
                className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-[#E4E4E2] bg-[#F8F8F7] p-6 sm:p-10 lg:grid-cols-12"
              >
                <div
                  className={`lg:col-span-7 ${
                    idx % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <div className="mb-2 font-mono text-[10.5px] font-semibold uppercase tracking-widest text-[var(--accent)]">
                    {block.eyebrow}
                  </div>
                  <h3 className="text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                    {block.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    {block.desc}
                  </p>
                  <div className="mt-6">
                    <Link
                      href={block.href}
                      className="inline-flex min-h-9 items-center justify-center rounded-[6px] bg-[var(--accent)] px-4 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
                    >
                      {block.cta}
                    </Link>
                  </div>
                </div>

                <div
                  className={`flex items-center justify-center lg:col-span-5 ${
                    idx % 2 === 1 ? "lg:order-1" : ""
                  }`}
                >
                  {block.visual}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 07 — COMPARISON TABLE */}
      <section className="border-b border-[#E4E4E2] bg-[#F8F8F7] py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              06 / COMPARISON
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Vibe coding vs. the alternatives.
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#E4E4E2] bg-white shadow-xs">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="border-b border-[#E4E4E2] bg-[#F8F8F7] font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                <tr>
                  <th className="px-6 py-4">Dimension</th>
                  <th className="px-6 py-4 text-[var(--accent)]">Sagmetic Vibe Coding</th>
                  <th className="px-6 py-4">DIY Prompt / No-Code</th>
                  <th className="px-6 py-4">Traditional Agency</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4E4E2]">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.metric}>
                    <td className="px-6 py-4 font-semibold text-[var(--text-primary)]">
                      {row.metric}
                    </td>
                    <td className="px-6 py-4 font-semibold text-[var(--accent)]">
                      {row.sagmetic}
                    </td>
                    <td className="px-6 py-4 text-[var(--text-secondary)]">
                      {row.diy}
                    </td>
                    <td className="px-6 py-4 text-[var(--text-secondary)]">
                      {row.traditional}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SECTION 08 — FAQ */}
      <FaqAccordionSection
        faq={{
          eyebrow: "07 / FAQ",
          heading: "Common questions.",
          description:
            "Everything you need to know about our engineer-in-the-loop AI-assisted builds.",
          items: VIBE_FAQS,
        }}
      />

      {/* SECTION 09 — BOTTOM CTA */}
      <BottomCtaSection
        bottomCta={{
          heading: "Let's build it this week.",
          description:
            "Share your product idea, prototype, or stalled backlog—we will respond within 24 hours with a fixed-scope sprint plan.",
          primaryCta: { label: "Start a Vibe Coding Build", href: "/contact?topic=vibe-coding" },
          secondaryCta: { label: "View AI Services", href: "/ai" },
        }}
      />
    </>
  );
}
