"use client";

import { useState } from "react";
import Link from "next/link";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { ServicePageData } from "@/components/services/service-page.types";

const FINANCE_STATS: ServicePageData["stats"] = [
  { value: "<10ms", label: "Order routing", note: "Low-latency execution" },
  { value: "99.99%", label: "Ledger uptime", note: "Multi-AZ failover" },
  { value: "100%", label: "Reconciled", note: "Double-entry ACID" },
  { value: "SOC 2", label: "Audit ready", note: "Immutable event logs" },
];

const HERO_CARDS = [
  {
    id: "ledger",
    tab: "LEDGER CORE",
    title: "Double-Entry Ledger",
    subtitle: "Serializable ACID • Multi-Currency",
    tag: "T+0 Settlement",
    summary:
      "Append-only journal postings with strict idempotency locks and automated daily bank reconciliation.",
    metrics: [
      { label: "Throughput", value: "25k tx/s" },
      { label: "Integrity", value: "100% ACID" },
      { label: "Settlement", value: "Real-Time" },
    ],
  },
  {
    id: "trading",
    tab: "EXECUTION ROUTER",
    title: "Low-Latency Execution",
    subtitle: "Pre-Trade Risk • FIX / WebSocket",
    tag: "<10ms p99",
    summary:
      "Deterministic order routing, live market-data streaming, and active-active multi-region failover.",
    metrics: [
      { label: "Hop Latency", value: "<10ms" },
      { label: "Uptime SLA", value: "99.99%" },
      { label: "Failover", value: "Active-Active" },
    ],
  },
  {
    id: "underwriting",
    tab: "AI UNDERWRITING",
    title: "Automated Risk & KYC",
    subtitle: "Document AI • Reason Codes",
    tag: "<1.8s Decision",
    summary:
      "Automated KYB/KYC verification, bank-statement extraction, and explainable policy scoring.",
    metrics: [
      { label: "Decisioning", value: "<1.8s" },
      { label: "OCR Precision", value: "97.4%" },
      { label: "Audit Trail", value: "Immutable" },
    ],
  },
];

const BUILDING_BLOCKS = [
  {
    title: "Composable",
    desc: "Modular ledger, KYC, and payment-rail adapters wired cleanly so you can swap providers without rewriting core logic.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8">
        <circle cx="12" cy="16" r="7" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="20" cy="16" r="7" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="16" cy="16" r="2.2" fill="#DC2626" />
      </svg>
    ),
  },
  {
    title: "Audit-Ready",
    desc: "Every balance change, approval, and API call is cryptographically logged with immutable timestamps for SOC 2 & FINRA reviews.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8">
        <path
          d="M16 4l9 3.5v7.5c0 5.8-3.8 10.7-9 12.5-5.2-1.8-9-6.7-9-12.5V7.5L16 4z"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M12.2 16l2.6 2.6 5.2-5.2"
          stroke="#DC2626"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Resilient",
    desc: "Serializable database isolation, idempotent retries, and multi-AZ standbys protect every transaction under peak load.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8">
        <rect x="6" y="6" width="20" height="20" rx="4" stroke="currentColor" strokeWidth="1.6" />
        <path d="M16 6v20M6 16h20" stroke="currentColor" strokeWidth="1.4" strokeDasharray="2 2" />
        <circle cx="16" cy="16" r="3.5" fill="#DC2626" />
      </svg>
    ),
  },
];

const WORKFLOW_TRACKS = [
  {
    id: "settle",
    label: "Settle",
    heading: "Settle",
    desc: "Build multi-currency wallets, escrow accounts, and automated payout pipelines with zero double-spend risk and instant reconciliation.",
    cta: "Scope Payment Core",
    steps: [
      {
        num: "1.",
        title: "Verify Identity & Mandate",
        desc: "Run automated KYC/KYB, sanctions screening, and bank-account ownership checks before funds move.",
      },
      {
        num: "2.",
        title: "Lock Idempotency Key",
        desc: "Every transfer request acquires an atomic lock so network retries never create duplicate charges.",
      },
      {
        num: "3.",
        title: "Post Double-Entry Journal",
        desc: "Commit balanced debit and credit entries inside serializable database transactions.",
      },
      {
        num: "4.",
        title: "Reconcile T+0 Automatically",
        desc: "Match bank statements, ACH/FedNow webhooks, and Stripe payouts with zero manual spreadsheets.",
      },
    ],
  },
  {
    id: "execute",
    label: "Execute",
    heading: "Execute",
    desc: "Stream live market feeds and route orders with deterministic pre-trade risk checks, sub-10ms internal latency, and full auditability.",
    cta: "Scope Trading Stack",
    steps: [
      {
        num: "1.",
        title: "Ingest Live Market Feeds",
        desc: "Normalize WebSocket and FIX price ticks into low-latency in-memory order books.",
      },
      {
        num: "2.",
        title: "Enforce Pre-Trade Limits",
        desc: "Validate account exposure, margin thresholds, and velocity caps in microseconds.",
      },
      {
        num: "3.",
        title: "Route Across Venues",
        desc: "Dispatch orders to primary and backup liquidity venues with automatic circuit breakers.",
      },
      {
        num: "4.",
        title: "Record Immutable Fills",
        desc: "Persist execution reports, tax-lot updates, and compliance snapshots in real time.",
      },
    ],
  },
  {
    id: "underwrite",
    label: "Underwrite",
    heading: "Underwrite",
    desc: "Accelerate credit and onboarding decisions by combining bank-statement OCR, bureau APIs, and explainable policy rules.",
    cta: "Scope Risk Pipeline",
    steps: [
      {
        num: "1.",
        title: "Ingest Financial Docs",
        desc: "Extract structured cashflow lines from PDFs, tax returns, and live Plaid connections.",
      },
      {
        num: "2.",
        title: "Score With Reason Codes",
        desc: "Evaluate risk models alongside transparent, auditable policy rules and thresholds.",
      },
      {
        num: "3.",
        title: "Escalate Edge Cases",
        desc: "Route borderline applications directly to an underwriter review console with full context.",
      },
      {
        num: "4.",
        title: "Monitor Portfolio Drift",
        desc: "Track repayment health, covenant triggers, and early-warning anomalies continuously.",
      },
    ],
  },
];

const ADVANTAGE_ITEMS = [
  {
    title: "Audit-grade ledger integrity",
    desc: "A serializable double-entry core eliminates balance drift, race conditions, and costly month-end reconciliation gaps.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-5 w-5">
        <path d="M12 3v18M5 8h14M5 16h14" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "End-to-end transparency",
    desc: "Every state change, approval, and external rail webhook is traced with OpenTelemetry and immutable audit logs.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-5 w-5">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Built for enterprise security",
    desc: "Deployed inside your cloud VPC with KMS envelope encryption, least-privilege RBAC, and zero third-party data retention.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-5 w-5">
        <path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z" />
      </svg>
    ),
  },
  {
    title: "100% IP & repository ownership",
    desc: "Every line of source code, Terraform module, and runbook lives in your organization's GitHub from day one.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-5 w-5">
        <rect x="4" y="4" width="16" height="16" rx="3" />
        <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export function FinancePageSections() {
  const [trackIdx, setTrackIdx] = useState(0);
  const [openAdv, setOpenAdv] = useState<number>(0);

  const activeTrack = WORKFLOW_TRACKS[trackIdx] ?? WORKFLOW_TRACKS[0];

  return (
    <>
      <style>{`
        @keyframes contourDrift {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-8px) scale(1.015); }
        }
        @keyframes hubSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .finance-contour-wave {
          animation: contourDrift 12s ease-in-out infinite;
        }
        .finance-hub-spin {
          animation: hubSpin 26s linear infinite;
        }
      `}</style>

      {/* 1. GRID + 2 RED WAVE LINES + RED AURA HERO + CENTER-SCREEN HEADLINE + LOWER WIDE IMAGE */}
      <section className="relative overflow-hidden border-b border-[#E4E4E2] bg-[#FAF9F7] pb-16 lg:pb-20">
        {/* Subtle Precision Grid Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(9,9,11,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(9,9,11,0.045)_1px,transparent_1px)] bg-[size:48px_48px]"
        />

        {/* 2 Smooth Red Wave Lines with Nodes */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 520"
          preserveAspectRatio="none"
          fill="none"
          className="pointer-events-none absolute inset-x-0 top-12 h-[420px] w-full"
        >
          <path
            d="M -40 330 C 260 220, 480 130, 760 220 C 1030 305, 1240 160, 1480 70"
            stroke="#DC2626"
            strokeOpacity="0.18"
            strokeWidth="1.5"
          />
          <path
            d="M -40 420 C 280 310, 560 460, 860 350 C 1110 260, 1290 190, 1480 135"
            stroke="#DC2626"
            strokeOpacity="0.14"
            strokeWidth="1.35"
          />
          <circle cx="290" cy="240" r="4" fill="#DC2626" fillOpacity="0.28" />
          <circle cx="725" cy="208" r="4.5" fill="#DC2626" fillOpacity="0.32" />
          <circle cx="1150" cy="246" r="4" fill="#DC2626" fillOpacity="0.28" />
        </svg>

        {/* Corner & Center Ambient Red Aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#DC2626]/12 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-24 h-96 w-96 rounded-full bg-rose-500/12 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/2 h-80 w-[680px] -translate-x-1/2 rounded-full bg-[#DC2626]/10 blur-3xl"
        />

        <div className="relative z-10 mx-auto w-[min(1240px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          {/* Centered Editorial Headline in Middle of First Screen */}
          <div className="relative mx-auto flex min-h-[calc(100vh-140px)] max-w-3xl flex-col items-center justify-center py-12 text-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-8 top-1/2 h-64 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#DC2626]/12 via-rose-500/15 to-[#B91C1C]/12 blur-3xl"
            />
            <div className="relative mb-5 inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              <span className="h-2 w-2 rounded-full bg-[var(--accent)]" aria-hidden="true" />
              <span>Financial Systems &amp; Engineering</span>
            </div>
            <h1 className="relative text-4xl font-extrabold leading-[1.04] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[60px]">
              Financial software built for{" "}
              <span className="text-[var(--accent)]">audit-grade precision</span>.
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              We architect payment ledgers, low-latency trading routers, and
              automated underwriting platforms engineered to pass enterprise
              security and compliance audits from day one.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                href="/contact?topic=finance"
                className="inline-flex min-h-11 items-center justify-center rounded-[6px] bg-[var(--accent)] px-6 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
              >
                Scope a FinTech Build &rarr;
              </Link>
              <a
                href="#building-blocks"
                className="inline-flex min-h-11 items-center justify-center rounded-[6px] border border-[#E4E4E2] bg-white px-6 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[#F3F3F1]"
              >
                Explore Architecture
              </a>
            </div>
          </div>

          {/* Wide Hero Showcase Image Placeholder Pulled Lower */}
          <div className="relative mx-auto mt-6 max-w-[1120px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-r from-[#DC2626]/20 via-[#DC2626]/10 to-[#B91C1C]/20 blur-2xl"
            />
            <div className="relative h-[320px] w-full overflow-hidden rounded-2xl border border-red-200/80 bg-white shadow-[0_20px_60px_rgba(220,38,38,0.12)] sm:h-[420px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/industries/finance.avif"
                alt="FinTech platform showcase"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* LEGACY 4-COLUMN STATS BAR */}
      <ServiceStatsBar stats={FINANCE_STATS} />

      {/* 2. BUILDING BLOCKS OF MODERN FINANCE (CENTERED PANEL + 3 EMBLEM CARDS) */}
      <section
        id="building-blocks"
        className="border-b border-[#E4E4E2] bg-white py-16 lg:py-24"
      >
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 text-center">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              CORE INFRASTRUCTURE
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Building blocks of reliable finance
            </h2>
          </div>

          <div className="rounded-3xl border border-[#E4E4E2] bg-[#FAF9F7] p-7 sm:p-11">
            {/* Top Split: Intro + 3 Telemetry Stats */}
            <div className="grid grid-cols-1 items-center gap-8 border-b border-[#E4E4E2] pb-9 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <h3 className="text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                  An audit-grade core for every financial flow
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  From neo-bank wallets and B2B treasury to sub-10ms execution
                  desks, every transaction is isolated, balanced, and traceable.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/contact?topic=finance"
                    className="inline-flex min-h-10 items-center rounded-[6px] bg-[var(--accent)] px-5 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
                  >
                    Talk to an Architect
                  </Link>
                  <Link
                    href="/portfolio"
                    className="inline-flex min-h-10 items-center rounded-[6px] border border-[#E4E4E2] bg-white px-5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[#F3F3F1]"
                  >
                    View Case Studies
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 lg:col-span-6">
                {[
                  { label: "Routing Latency", value: "<10ms" },
                  { label: "Ledger Uptime", value: "99.99%" },
                  { label: "Reconciled", value: "100%" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-[#E4E4E2] bg-white p-5"
                  >
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      {stat.label}
                    </div>
                    <div className="mt-2 font-mono text-2xl font-extrabold text-[var(--text-primary)] sm:text-3xl">
                      {stat.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom 3 Emblem / Image Cards */}
            <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3">
              {BUILDING_BLOCKS.map((block) => (
                <div
                  key={block.title}
                  className="group rounded-2xl border border-[#E4E4E2] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-md"
                >
                  <div className="mb-5 h-16 w-16 overflow-hidden rounded-xl border border-[#E4E4E2] bg-[#FAF9F7]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/industries/finance.avif"
                      alt={block.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <h4 className="text-lg font-extrabold text-[var(--text-primary)]">
                    {block.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                    {block.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. STICKY FEATURE CARD + 4-STEP NUMBERED WORKFLOWS (SETTLE / EXECUTE / UNDERWRITE) */}
      <section className="border-b border-[#E4E4E2] bg-[#FAF9F7] py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          {/* Track Switcher */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="mb-1 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                LIFECYCLE TRACKS
              </div>
              <h2 className="text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                How every financial workflow runs
              </h2>
            </div>

            <div className="inline-flex rounded-full border border-[#E4E4E2] bg-white p-1">
              {WORKFLOW_TRACKS.map((tr, idx) => (
                <button
                  key={tr.id}
                  type="button"
                  onClick={() => setTrackIdx(idx)}
                  className={`rounded-full px-4 py-1.5 font-mono text-xs font-semibold transition-colors ${
                    trackIdx === idx
                      ? "bg-[var(--accent)] text-white"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {tr.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12">
            {/* Left Highlight Card */}
            <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E4E4E2] border-t-4 border-t-[var(--accent)] bg-white p-7 shadow-[0_18px_48px_rgba(9,9,11,0.06)] sm:p-8 lg:col-span-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 h-44 w-44 rounded-full bg-[#DC2626]/8 blur-2xl"
              />
              <div className="relative">
                <span className="inline-flex rounded-full border border-red-200 bg-[#FEF2F2] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--accent)]">
                  {activeTrack.label} Track
                </span>
                <h3 className="mt-4 text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
                  {activeTrack.heading}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {activeTrack.desc}
                </p>

                <div className="my-7 h-44 w-full overflow-hidden rounded-2xl border border-red-200/80 bg-[#FAF9F7]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/industries/finance.avif"
                    alt={`${activeTrack.label} showcase`}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <Link
                href={`/contact?topic=finance-${activeTrack.id}`}
                className="relative inline-flex min-h-11 w-full items-center justify-center rounded-[8px] bg-[#09090B] px-5 font-mono text-xs font-semibold text-white transition-colors hover:bg-[var(--accent)]"
              >
                {activeTrack.cta} &rarr;
              </Link>
            </div>

            {/* Right 2x2 Numbered Step Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {activeTrack.steps.map((step, idx) => (
                <div
                  key={step.num}
                  className="group flex flex-col justify-between rounded-2xl border border-[#E4E4E2] bg-white p-6 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-red-200 hover:shadow-md"
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-red-200 bg-[#FEF2F2] font-mono text-xs font-extrabold text-[var(--accent)] transition-colors group-hover:bg-[var(--accent)] group-hover:text-white">
                        0{idx + 1}
                      </span>
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                        Step {idx + 1}
                      </span>
                    </div>
                    <h4 className="text-base font-extrabold tracking-tight text-[var(--text-primary)] sm:text-lg">
                      {step.title}
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. CIRCULAR ARCHITECTURE HUB ("WHERE ARCHITECTURE CREATES VALUE") */}
      <section className="border-b border-[#E4E4E2] bg-white py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 text-center">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              SYSTEM TOPOLOGY
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Where Architecture Creates Value
            </h2>
          </div>

          <div className="relative mx-auto max-w-4xl rounded-3xl border border-[#E4E4E2] bg-[#FAF9F7] p-6 sm:p-12">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              {/* Left 2 Nodes */}
              <div className="space-y-6 lg:col-span-4">
                <div className="rounded-2xl border border-[#E4E4E2] bg-white p-5 shadow-2xs transition-all hover:border-[var(--accent)]">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-[var(--accent)]">
                    01 &bull; CLIENT / TRADER
                  </div>
                  <div className="mt-1.5 text-base font-extrabold text-[var(--text-primary)]">
                    Authenticated Requests
                  </div>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    FAPI / OAuth2 tokens, idempotency keys, and signed payloads.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#E4E4E2] bg-white p-5 shadow-2xs transition-all hover:border-[var(--accent)]">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-[var(--accent)]">
                    02 &bull; RISK &amp; KYC
                  </div>
                  <div className="mt-1.5 text-base font-extrabold text-[var(--text-primary)]">
                    Pre-Trade &amp; AML Guardrails
                  </div>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    Velocity rules, exposure caps, and sanctions checks.
                  </p>
                </div>
              </div>

              {/* Center Rotating Core Ring */}
              <div className="flex flex-col items-center justify-center py-4 lg:col-span-4">
                <div className="relative flex h-48 w-48 items-center justify-center">
                  <div className="finance-hub-spin absolute inset-0 rounded-full border-2 border-dashed border-[var(--accent)]/40" />
                  <div className="absolute inset-3 rounded-full border border-[#E4E4E2] bg-white shadow-md" />
                  <div className="relative z-10 text-center px-4">
                    <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-[var(--accent)]">
                      ACID CORE
                    </div>
                    <div className="mt-1 text-lg font-extrabold tracking-tight text-[var(--text-primary)]">
                      Ledger &amp; Risk Engine
                    </div>
                  </div>
                </div>
              </div>

              {/* Right 2 Nodes */}
              <div className="space-y-6 lg:col-span-4">
                <div className="rounded-2xl border border-[#E4E4E2] bg-white p-5 shadow-2xs transition-all hover:border-[var(--accent)]">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-[var(--accent)]">
                    03 &bull; PAYMENT RAILS
                  </div>
                  <div className="mt-1.5 text-base font-extrabold text-[var(--text-primary)]">
                    Multi-Rail Settlement
                  </div>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    ACH, FedNow, SEPA, Stripe Connect, and FIX venues.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#E4E4E2] bg-white p-5 shadow-2xs transition-all hover:border-[var(--accent)]">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-[var(--accent)]">
                    04 &bull; COMPLIANCE
                  </div>
                  <div className="mt-1.5 text-base font-extrabold text-[var(--text-primary)]">
                    Immutable Audit Trail
                  </div>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    T+0 reconciliation, SIEM telemetry, and SOC 2 evidence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SPLIT ADVANTAGE ACCORDION ("CHOOSE PRECISION") */}
      <section className="border-b border-[#E4E4E2] bg-[#FAF9F7] py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                OUR ADVANTAGE
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Choose Precision
              </h2>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
                Financial reliability built for enterprise scale, compliance
                audits, and real-world traffic.
              </p>
            </div>

            <div className="space-y-3 lg:col-span-7">
              {ADVANTAGE_ITEMS.map((item, idx) => {
                const isOpen = openAdv === idx;
                return (
                  <div
                    key={item.title}
                    className={`rounded-2xl border transition-colors ${
                      isOpen
                        ? "border-[var(--accent)]/40 bg-white shadow-xs"
                        : "border-[#E4E4E2] bg-white/80 hover:bg-white"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenAdv(idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <div className="flex items-center gap-4">
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                            isOpen
                              ? "border-red-200 bg-[#FEF2F2] text-[var(--accent)]"
                              : "border-[#E4E4E2] bg-[#FAF9F7] text-[var(--text-primary)]"
                          }`}
                        >
                          {item.icon}
                        </span>
                        <span className="text-base font-extrabold text-[var(--text-primary)] sm:text-lg">
                          {item.title}
                        </span>
                      </div>
                      <span className="font-mono text-lg font-bold text-[var(--accent)]">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#E4E4E2] px-6 py-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {item.desc}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. LEGACY BOTTOM CTA */}
      <BottomCtaSection
        bottomCta={{
          heading: "Ready to build your financial platform?",
          description:
            "Share your product scope, payment rails, and compliance requirements. A senior architect replies within one business day.",
          primaryCta: { label: "Scope a FinTech Build", href: "/contact?topic=finance" },
          secondaryCta: { label: "View Case Studies", href: "/portfolio" },
        }}
      />
    </>
  );
}
