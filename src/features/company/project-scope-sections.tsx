"use client";

import { useState } from "react";
import Link from "next/link";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { FaqItem } from "@/components/services/service-page.types";

type ProjectTrack = "MVP / v1" | "SaaS Platform" | "AI Workflow" | "Internal Portal";

const heroTiles = [
  { num: "01", title: "Problem & Metric", sub: "Target outcome", tilt: "-rotate-3" },
  { num: "02", title: "Core User Loop", sub: "End-to-end flow", tilt: "rotate-2" },
  { num: "03", title: "Data & APIs", sub: "Schema & sync", tilt: "-rotate-1" },
  { num: "04", title: "Cut List", sub: "Deferred to v2", tilt: "rotate-3" },
  { num: "05", title: "Acceptance", sub: "Done criteria", tilt: "-rotate-2" },
];

const howItWorksSteps = [
  {
    id: "loop",
    step: "01",
    title: "Lock the single core user loop",
    description:
      "Write down the one journey a real user must finish without help—from sign-in to completed action—before listing secondary screens.",
    badge: "Must-Have v1",
    previewTitle: "Core Workflow Spec",
    previewItems: [
      "Actor: Operations Manager signs in via SSO / magic link",
      "Trigger: Uploads CSV or submits structured intake form",
      "Action: System validates, calculates pricing & generates PDF",
      "Outcome: Confirmation sent & record synced to QuickBooks",
    ],
  },
  {
    id: "data",
    step: "02",
    title: "Define data entities & external APIs",
    description:
      "List every database table, third-party webhook, and auth boundary upfront so engineers never guess integration edge cases mid-sprint.",
    badge: "Architecture",
    previewTitle: "Data & Integration Contract",
    previewItems: [
      "Primary Entities: Organization, User, Project, Invoice, AuditLog",
      "Auth & Roles: Owner, Approver, Viewer (row-level tenant isolation)",
      "External APIs: Stripe Billing webhooks, Resend email, QuickBooks sync",
      "SLA Target: Idempotent retries + dead-letter alert queue",
    ],
  },
  {
    id: "cut",
    step: "03",
    title: "Document what is explicitly out of scope",
    description:
      "A scope document without a 'Not in v1' list invites scope creep. Defer admin analytics, custom themes, and edge-case imports to v2.",
    badge: "Scope Guard",
    previewTitle: "Explicit v1 Cut List (Deferred to v2)",
    previewItems: [
      "Deferred: Multi-language i18n localization (English only in v1)",
      "Deferred: Native mobile app (responsive mobile web in v1)",
      "Deferred: Custom drag-and-drop report builder (fixed CSV export in v1)",
      "Deferred: Bulk legacy historical migration beyond 12 months",
    ],
  },
];

const scopeTreeTopNodes = [
  { title: "Problem & Success Metric", sub: "Measurable v1 outcome" },
  { title: "Single End-to-End Flow", sub: "Zero half-built screens" },
  { title: "API & Data Contracts", sub: "Schemas, auth & webhooks" },
  { title: "Milestone Cut List", sub: "Explicit v2 deferrals" },
];

const scopeTreeSubNodes = [
  { title: "Acceptance Criteria", sub: "Testable definition of done" },
  { title: "Risk & Dependency Log", sub: "Third-party keys & compliance" },
];

const trackConfig: Record<
  ProjectTrack,
  { baseWeeks: number; pod: string; focus: string }
> = {
  "MVP / v1": {
    baseWeeks: 5,
    pod: "1 Tech Lead + 2 Full-Stack + QA",
    focus: "One end-to-end production workflow with clean v2 boundaries.",
  },
  "SaaS Platform": {
    baseWeeks: 7,
    pod: "1 Tech Lead + 2 Full-Stack + DevOps/QA",
    focus: "Multi-tenant isolation, RBAC, Stripe billing & usage metering.",
  },
  "AI Workflow": {
    baseWeeks: 6,
    pod: "1 AI Architect + 1 Full-Stack + Eval QA",
    focus: "Structured LLM outputs, RAG/MCP tooling & eval regression gates.",
  },
  "Internal Portal": {
    baseWeeks: 4,
    pod: "1 Tech Lead + 1 Full-Stack + QA",
    focus: "Spreadsheet replacement, role views & ERP/accounting webhooks.",
  },
};

const faqs: FaqItem[] = [
  {
    question: "How detailed should a project scope be before talking to engineers?",
    paragraphs: [
      "One to two pages is ideal. Focus on the user problem, the single core workflow you want live first, any systems you must integrate with, and your target launch date—we help you refine the technical schema.",
    ],
  },
  {
    question: "Why include an 'Out of Scope' section in v1?",
    paragraphs: [
      "Writing down what you are intentionally deferring to v2 prevents mid-sprint feature creep and keeps your v1 timeline and budget fixed.",
    ],
  },
  {
    question: "Can Sagmetic.co turn this scope into a fixed-price milestone plan?",
    paragraphs: [
      "Yes. Copy or share your generated scope brief in our contact form, and a senior technical lead will review it and send back a concrete two-week milestone breakdown.",
    ],
  },
];

export function ProjectScopeSections() {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [track, setTrack] = useState<ProjectTrack>("MVP / v1");
  const [integrationsCount, setIntegrationsCount] = useState(2);
  const [includeAuth, setIncludeAuth] = useState(true);
  const [includeBilling, setIncludeBilling] = useState(true);
  const [includeAdmin, setIncludeAdmin] = useState(false);
  const [includeAudit, setIncludeAudit] = useState(false);
  const [copied, setCopied] = useState(false);

  const activeStep = howItWorksSteps[activeStepIdx] ?? howItWorksSteps[0];
  const cfg = trackConfig[track];

  const extraWeeks =
    Math.ceil(integrationsCount * 0.6) +
    (includeBilling ? 1 : 0) +
    (includeAdmin ? 1 : 0) +
    (includeAudit ? 1 : 0);
  const totalWeeks = cfg.baseWeeks + extraWeeks;
  const sprints = Math.ceil(totalWeeks / 2);

  const selectedModules = [
    includeAuth && "SSO / Role-Based Auth",
    includeBilling && "Stripe Billing & Webhooks",
    includeAdmin && "Operations Admin Console",
    includeAudit && "Immutable Audit Logging",
    `${integrationsCount} External API Integration${integrationsCount === 1 ? "" : "s"}`,
  ].filter(Boolean) as string[];

  const markdownTemplate = `# Project Scope Brief — ${track}

## 1. Objective & Success Metric
- **Track**: ${track}
- **Focus**: ${cfg.focus}
- **Estimated Delivery**: ~${totalWeeks} weeks (${sprints} two-week sprints)
- **Recommended Pod**: ${cfg.pod}

## 2. Core v1 Scope (In-Scope)
${selectedModules.map((m) => `- [x] ${m}`).join("\n")}

## 3. Out of Scope (Deferred to v2)
- [ ] Multi-region localization
- [ ] Custom drag-and-drop report builder
- [ ] Non-essential secondary user roles

## 4. Acceptance Criteria
- Automated CI/CD deploys to client cloud account
- Core workflow covered by E2E tests
- Full source code & documentation owned by client`;

  const handleCopyScope = async () => {
    try {
      await navigator.clipboard.writeText(markdownTemplate);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-white text-[var(--text-primary)] dark:bg-[var(--surface-dark)] dark:text-[var(--text-light)]">
      {/* 1. SPARKLINE-INSPIRED HERO + FLOATING MODULE TILES */}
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
              <span>TOOLS &amp; READING &bull; PROJECT SCOPE TEMPLATE</span>
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.03] tracking-tight text-[var(--text-hero)] dark:text-[var(--text-light-hero)] sm:text-6xl lg:text-[68px]">
              Your Scope. Your Spec.{" "}
              <span className="mt-2 inline-block rounded-xl bg-[var(--accent)] px-4 py-1 text-white shadow-sm">
                Ready to Build.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)] sm:text-lg">
              A practical, engineer-ready project scope template. Lock your core workflow, data boundaries, and v1 cut list in 15 minutes—then copy the Markdown brief or send it straight to a technical lead.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href="#scope-builder"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--accent)] px-7 text-xs font-semibold uppercase tracking-wider text-white shadow-sm transition-colors hover:bg-[var(--accent-hover)]"
              >
                Build your scope brief &rarr;
              </a>
              <button
                type="button"
                onClick={handleCopyScope}
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[var(--border-light)] bg-white px-7 text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:bg-[#F3F3F1] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-white"
              >
                {copied ? "Copied Markdown!" : "Copy Markdown template"}
              </button>
            </div>
          </div>

          {/* 5 Floating Module Tiles (Sparkline new3.mp4 style) */}
          <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {heroTiles.map((tile) => (
              <div
                key={tile.num}
                className={`rounded-2xl border border-[#E4E4E2] bg-white p-5 shadow-sm transition-transform duration-200 hover:rotate-0 hover:-translate-y-1 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] ${tile.tilt}`}
              >
                <span className="font-mono text-xs font-bold text-[var(--accent)]">
                  {tile.num}
                </span>
                <div className="mt-2 text-sm font-extrabold text-[var(--text-primary)] dark:text-white">
                  {tile.title}
                </div>
                <div className="mt-0.5 font-mono text-[10.5px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                  {tile.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. SNAP-INSPIRED INTERACTIVE STEP SHOWCASE ("HOW SCOPING WORKS") */}
      <section className="border-b border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:py-24">
        <div className="mx-auto w-[min(1280px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 max-w-2xl">
            <div className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--accent)]">
              THREE-STEP METHOD
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-heading)] dark:text-white sm:text-4xl">
              How great software scopes get written.
            </h2>
          </div>

          <div className="grid items-stretch gap-8 lg:grid-cols-12">
            {/* Left Step Selectors */}
            <div className="space-y-3 lg:col-span-5">
              {howItWorksSteps.map((item, idx) => {
                const isSelected = activeStepIdx === idx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveStepIdx(idx)}
                    className={`w-full rounded-2xl border p-5 text-left transition-all ${
                      isSelected
                        ? "border-[var(--accent)] bg-[#FEF2F2]/60 shadow-xs dark:bg-red-950/25"
                        : "border-[#E4E4E2] bg-[#FAF9F7] hover:bg-white dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-[var(--accent)]">
                        STEP {item.step}
                      </span>
                      <span className="rounded-full border border-[#E4E4E2] bg-white px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--text-muted)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] dark:text-[var(--text-muted-light)]">
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="mt-2 text-lg font-extrabold text-[var(--text-primary)] dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                      {item.description}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Right Interactive Preview Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#E4E4E2] bg-[#FAF9F7] p-6 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] sm:p-8 lg:col-span-7">
              <div>
                <div className="flex items-center justify-between border-b border-[#E4E4E2] pb-4 dark:border-[var(--border-dark)]">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                    {activeStep.previewTitle}
                  </span>
                  <span className="rounded bg-white px-2.5 py-1 font-mono text-[10px] font-semibold uppercase text-[var(--text-muted)] ring-1 ring-[#E4E4E2] dark:bg-[var(--surface-dark)] dark:text-[var(--text-muted-light)] dark:ring-[var(--border-dark)]">
                    Step {activeStep.step} Output
                  </span>
                </div>

                <ul className="mt-6 space-y-3">
                  {activeStep.previewItems.map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-3 rounded-xl border border-[#E4E4E2] bg-white px-4 py-3.5 text-xs font-semibold text-[var(--text-primary)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] dark:text-white sm:text-sm"
                    >
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#E4E4E2] pt-4 font-mono text-xs text-[var(--text-muted)] dark:border-[var(--border-dark)] dark:text-[var(--text-muted-light)]">
                <span>Included in our free scope template</span>
                <a href="#scope-builder" className="font-semibold text-[var(--accent)] hover:underline">
                  Try interactive builder &darr;
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SPARKLINE-INSPIRED CONNECTED ARCHITECTURE TREE */}
      <section className="border-b border-[var(--border-light)] bg-[#FAF9F7] py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:py-24">
        <div className="mx-auto w-[min(1280px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--accent)]">
              ANATOMY OF A CLEAN SPEC
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-heading)] dark:text-white sm:text-4xl">
              Every section that keeps a build on budget.
            </h2>
          </div>

          {/* Root Node */}
          <div className="mt-12 flex flex-col items-center">
            <div className="rounded-xl bg-[var(--accent)] px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider text-white shadow-md">
              Project Scope Blueprint
            </div>
            <div className="h-8 w-px bg-[#D7DADA] dark:bg-[var(--border-dark)]" />
            <div className="hidden h-px w-3/4 bg-[#D7DADA] dark:bg-[var(--border-dark)] md:block" />
          </div>

          {/* 4 Top-Level Branches */}
          <div className="grid gap-4 md:grid-cols-4">
            {scopeTreeTopNodes.map((node) => (
              <div key={node.title} className="flex flex-col items-center">
                <div className="hidden h-6 w-px bg-[#D7DADA] dark:bg-[var(--border-dark)] md:block" />
                <div className="w-full rounded-2xl border border-[#E4E4E2] bg-white p-5 shadow-xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                    <span className="text-sm font-extrabold text-[var(--text-primary)] dark:text-white">
                      {node.title}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                    {node.sub}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* 2 Sub-Branches */}
          <div className="mx-auto mt-6 grid max-w-2xl gap-4 sm:grid-cols-2">
            {scopeTreeSubNodes.map((node) => (
              <div
                key={node.title}
                className="rounded-2xl border border-[#E4E4E2] bg-white p-5 shadow-xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]"
              >
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span className="text-sm font-extrabold text-[var(--text-primary)] dark:text-white">
                    {node.title}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                  {node.sub}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SNAP-INSPIRED DARK INTERACTIVE SCOPE & TIMELINE BUILDER */}
      <section
        id="scope-builder"
        className="border-b border-[var(--border-light)] bg-[#0B0F12] py-16 text-white dark:border-[var(--border-dark)] lg:py-24"
      >
        <div className="mx-auto w-[min(1280px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 max-w-2xl">
            <div className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#ff8a84]">
              INTERACTIVE SCOPE BUILDER
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Configure your v1 scope and copy the Markdown spec.
            </h2>
          </div>

          <div className="grid gap-8 rounded-3xl border border-zinc-800 bg-[#111719] p-6 sm:p-10 lg:grid-cols-12">
            {/* Left Controls */}
            <div className="space-y-6 lg:col-span-7">
              <div>
                <div className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  1. Select Product Track
                </div>
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(trackConfig) as ProjectTrack[]).map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setTrack(item)}
                      className={`rounded-full px-4 py-2 font-mono text-xs font-semibold transition-colors ${
                        track === item
                          ? "bg-[var(--accent)] text-white"
                          : "border border-zinc-700 bg-zinc-900 text-zinc-300 hover:border-zinc-500"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  <span>2. External API / Webhook Integrations</span>
                  <span className="text-white">{integrationsCount}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={6}
                  value={integrationsCount}
                  onChange={(e) => setIntegrationsCount(Number(e.target.value))}
                  aria-label="Number of external API integrations"
                  className="h-2 w-full cursor-pointer accent-[#DC2E27]"
                />
              </div>

              <div>
                <div className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  3. Core Modules Included in v1
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    { label: "SSO / Role-Based Auth", state: includeAuth, set: setIncludeAuth },
                    { label: "Stripe Billing & Webhooks", state: includeBilling, set: setIncludeBilling },
                    { label: "Operations Admin Console", state: includeAdmin, set: setIncludeAdmin },
                    { label: "Immutable Audit Logging", state: includeAudit, set: setIncludeAudit },
                  ].map((toggle) => (
                    <button
                      key={toggle.label}
                      type="button"
                      onClick={() => toggle.set(!toggle.state)}
                      className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-xs font-semibold transition-colors ${
                        toggle.state
                          ? "border-[var(--accent)] bg-[#DC2E27]/15 text-white"
                          : "border-zinc-800 bg-zinc-900/70 text-zinc-400 hover:border-zinc-700"
                      }`}
                    >
                      <span>{toggle.label}</span>
                      <span
                        className={`h-2.5 w-2.5 rounded-full ${
                          toggle.state ? "bg-[var(--accent)]" : "bg-zinc-700"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Live Output */}
            <div className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-[#09090B] p-6 lg:col-span-5">
              <div>
                <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-zinc-400">
                  ESTIMATED DELIVERY WINDOW
                </div>
                <div className="mt-2 flex items-baseline gap-3">
                  <span className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                    {totalWeeks} wks
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#ff8a84]">
                    ({sprints} two-week sprints)
                  </span>
                </div>
                <p className="mt-2 font-mono text-xs text-zinc-400">
                  Pod: {cfg.pod}
                </p>

                <div className="mt-5 border-t border-zinc-800 pt-4">
                  <div className="mb-2.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-zinc-400">
                    GENERATED SCOPE CHECKLIST
                  </div>
                  <ul className="space-y-2 font-mono text-xs text-zinc-200">
                    {selectedModules.map((m) => (
                      <li key={m} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-zinc-800 pt-5">
                <button
                  type="button"
                  onClick={handleCopyScope}
                  className="inline-flex flex-1 items-center justify-center rounded-full bg-[var(--accent)] px-5 py-3 font-mono text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
                >
                  {copied ? "Copied Markdown!" : "Copy Scope Markdown"}
                </button>
                <Link
                  href="/contact?topic=scope"
                  className="inline-flex items-center justify-center rounded-full border border-zinc-700 bg-zinc-900 px-5 py-3 font-mono text-xs font-semibold text-white transition-colors hover:border-zinc-500"
                >
                  Review with Lead &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. STAKEHOLDER BENTO GRID (CoreShift new2.mp4 style) */}
      <section className="border-b border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:py-24">
        <div className="mx-auto w-[min(1280px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <div className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--accent)]">
              BUILT FOR EVERY STAKEHOLDER
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-heading)] dark:text-white sm:text-4xl">
              One scope document that aligns product, engineering, and budget.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="flex flex-col justify-between rounded-2xl border border-[#E4E4E2] bg-[#FAF9F7] p-6 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
              <div className="mb-5 rounded-xl border border-[#E4E4E2] bg-white p-4 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
                <div className="flex items-center justify-between font-mono text-[10px] text-[var(--text-muted)]">
                  <span>CORE LOOP</span>
                  <span className="rounded bg-[#FEF2F2] px-2 py-0.5 font-bold text-[var(--accent)]">v1 Locked</span>
                </div>
                <div className="mt-3 space-y-2">
                  <div className="h-2.5 w-4/5 rounded-full bg-zinc-200 dark:bg-zinc-700" />
                  <div className="h-2.5 w-3/5 rounded-full bg-[var(--accent)]/40" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-[var(--text-primary)] dark:text-white">
                  For Founders &amp; Product Leads
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                  Validate the core user journey early and keep non-essential ideas cleanly parked in a v2 backlog.
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[#E4E4E2] bg-[#FAF9F7] p-6 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
              <div className="mb-5 rounded-xl border border-[#E4E4E2] bg-white p-4 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
                <div className="flex items-center justify-between font-mono text-[10px] text-[var(--text-muted)]">
                  <span>API CONTRACTS</span>
                  <span className="rounded bg-emerald-50 px-2 py-0.5 font-bold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400">Schema Ready</span>
                </div>
                <div className="mt-3 flex gap-2 font-mono text-[10px]">
                  <span className="rounded border border-[#E4E4E2] px-2 py-1 dark:border-[var(--border-dark)]">Postgres</span>
                  <span className="rounded border border-[#E4E4E2] px-2 py-1 dark:border-[var(--border-dark)]">RBAC</span>
                  <span className="rounded border border-[#E4E4E2] px-2 py-1 dark:border-[var(--border-dark)]">Webhooks</span>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-[var(--text-primary)] dark:text-white">
                  For CTOs &amp; Architects
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                  Lock database boundaries, auth models, and third-party APIs before a single sprint begins.
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[#E4E4E2] bg-[#FAF9F7] p-6 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
              <div className="mb-5 rounded-xl border border-[#E4E4E2] bg-white p-4 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
                <div className="flex items-center justify-between font-mono text-[10px] text-[var(--text-muted)]">
                  <span>MILESTONES</span>
                  <span className="rounded bg-zinc-100 px-2 py-0.5 font-bold text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">Fixed Scope</span>
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <span className="h-2.5 flex-1 rounded-full bg-[var(--accent)]" />
                  <span className="h-2.5 flex-1 rounded-full bg-[var(--accent)]" />
                  <span className="h-2.5 flex-1 rounded-full bg-zinc-200 dark:bg-zinc-700" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-[var(--text-primary)] dark:text-white">
                  For Finance &amp; Delivery
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                  Tie every dollar to concrete two-week staging deliverables with clear acceptance criteria.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TOOLS SYNC + ENGAGEMENT PATHS (Sparkline new3.mp4 dark tiers) */}
      <section className="border-b border-[var(--border-light)] bg-[#FAF9F7] py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:py-24">
        <div className="mx-auto w-[min(1280px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 text-center">
            <div className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--accent)]">
              FROM SPEC TO PRODUCTION
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-heading)] dark:text-white sm:text-4xl">
              Syncs with your workflow. Turns into a build.
            </h2>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {["GitHub", "Linear", "Figma", "Jira", "Notion"].map((tool) => (
                <span
                  key={tool}
                  className="rounded-xl border border-[#E4E4E2] bg-white px-4 py-2 font-mono text-xs font-semibold text-[var(--text-primary)] shadow-2xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-white"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                tier: "Discovery Sprint",
                time: "1–2 Weeks",
                desc: "Architecture blueprint, clickable prototype, ERD schema, and fixed-price build plan.",
                bullets: ["System architecture & ERD", "API & integration audit", "Fixed-scope milestone plan"],
                featured: false,
              },
              {
                tier: "Fixed-Scope MVP",
                time: "6–10 Weeks",
                desc: "One complete production workflow shipped into your GitHub and cloud account.",
                bullets: ["Senior full-stack & QA pod", "CI/CD & staging every 2 weeks", "100% source code ownership"],
                featured: true,
              },
              {
                tier: "Dedicated Pod",
                time: "Monthly",
                desc: "Cross-functional engineering pod scaling your product roadmap alongside your team.",
                bullets: ["Tech lead + senior engineers", "4–6+ hrs daily US overlap", "Flexible ramp-up & handoff"],
                featured: false,
              },
            ].map((plan) => (
              <div
                key={plan.tier}
                className={`flex flex-col justify-between rounded-2xl border p-7 ${
                  plan.featured
                    ? "border-[var(--accent)] bg-[#0B0F12] text-white shadow-xl"
                    : "border-[#E4E4E2] bg-white text-[var(--text-primary)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-white"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`font-mono text-xs font-bold uppercase tracking-wider ${plan.featured ? "text-[#ff8a84]" : "text-[var(--accent)]"}`}>
                      {plan.tier}
                    </span>
                    <span className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${plan.featured ? "bg-white/10 text-white" : "bg-[#FAF9F7] text-[var(--text-muted)] dark:bg-[var(--surface-dark)] dark:text-[var(--text-muted-light)]"}`}>
                      {plan.time}
                    </span>
                  </div>
                  <p className={`mt-4 text-sm leading-relaxed ${plan.featured ? "text-zinc-300" : "text-[var(--text-body)] dark:text-[var(--text-muted-light)]"}`}>
                    {plan.desc}
                  </p>
                  <ul className="mt-5 space-y-2.5 font-mono text-xs">
                    {plan.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/contact?topic=scope"
                  className={`mt-7 inline-flex min-h-11 items-center justify-center rounded-full px-5 font-mono text-xs font-semibold transition-colors ${
                    plan.featured
                      ? "bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)]"
                      : "border border-[#E4E4E2] bg-[#FAF9F7] text-[var(--text-primary)] hover:border-[var(--accent)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] dark:text-white"
                  }`}
                >
                  Get started &rarr;
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ */}
      <FaqAccordionSection
        faq={{
          eyebrow: "SCOPING FAQ",
          heading: "Questions about writing a project scope.",
          description: "How much detail to include, how we handle v2 items, and how a scope becomes a fixed-price build.",
          items: faqs,
        }}
      />

      {/* 6. BOTTOM CTA */}
      <BottomCtaSection
        bottomCta={{
          heading: "Have a rough scope ready?",
          description:
            "Send us your draft or talk through it with a senior engineer. We will return a clear milestone plan.",
          primaryCta: { label: "Share your scope", href: "/contact?topic=scope" },
          secondaryCta: { label: "Open cost calculator", href: "/calculator" },
        }}
      />
    </div>
  );
}

