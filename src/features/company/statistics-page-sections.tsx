"use client";

import { useState } from "react";
import Link from "next/link";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import { StatCounter } from "@/components/stat-counter";

type BenchmarkCategory = "All" | "Delivery" | "Reliability" | "AI & Data" | "Retention";

const heroTiles = [
  { num: "315+", title: "Builds Shipped", sub: "Web, mobile, AI & cloud", tilt: "-rotate-2" },
  { num: "99.98%", title: "Prod Uptime", sub: "Managed SLA systems", tilt: "rotate-1" },
  { num: "94%", title: "Client Retention", sub: "Multi-year partnerships", tilt: "-rotate-1" },
  { num: "10+ yrs", title: "Lead Tenure", sub: "Senior in-house architects", tilt: "rotate-2" },
];

const donutBenchmarks = [
  {
    pct: 94,
    label: "94%",
    title: "Multi-year client retention after v1 launch",
    detail: "Clients stay for v2 and v3 because the codebase is modular, tested, and documented.",
  },
  {
    pct: 100,
    label: "100%",
    title: "Client IP, GitHub repo & cloud account ownership",
    detail: "Every commit and Terraform module lands directly in your organization from day one.",
  },
  {
    pct: 99,
    label: "99.98%",
    title: "Production availability across SLA-managed platforms",
    detail: "Automated CI/CD, blue-green rollouts, and < 15 min on-call incident response.",
  },
];

const benchmarkRows: {
  category: Exclude<BenchmarkCategory, "All">;
  metric: string;
  sagmetic: string;
  industryAvg: string;
  pct: string;
  note: string;
}[] = [
  {
    category: "Delivery",
    metric: "Time to first production MVP",
    sagmetic: "6–10 weeks",
    industryAvg: "4–7 months",
    pct: "88%",
    note: "Single core workflow shipped end-to-end with CI/CD",
  },
  {
    category: "Delivery",
    metric: "Pod ramp-up to first merged PR",
    sagmetic: "5–10 days",
    industryAvg: "12–18 weeks",
    pct: "92%",
    note: "Pre-vetted in-house pods working in your repo",
  },
  {
    category: "Reliability",
    metric: "Production SLA uptime",
    sagmetic: "99.98%",
    industryAvg: "99.2%",
    pct: "98%",
    note: "Staged rollouts, automated rollbacks & observability",
  },
  {
    category: "Reliability",
    metric: "On-call incident response",
    sagmetic: "< 15 min",
    industryAvg: "2–4 hours",
    pct: "95%",
    note: "24/7 SRE coverage across US & global hubs",
  },
  {
    category: "AI & Data",
    metric: "Structured LLM output accuracy",
    sagmetic: "99%+",
    industryAvg: "~78%",
    pct: "96%",
    note: "Enforced Zod/JSON schemas + golden eval gates in CI",
  },
  {
    category: "Retention",
    metric: "Multi-year client retention",
    sagmetic: "94%",
    industryAvg: "62%",
    pct: "94%",
    note: "Direct access to technical leads without sales handoffs",
  },
];

const categories: BenchmarkCategory[] = [
  "All",
  "Delivery",
  "Reliability",
  "AI & Data",
  "Retention",
];

function DonutRing({ pct, label }: { pct: number; label: string }) {
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (pct / 100) * circumference;

  return (
    <div className="relative flex h-32 w-32 items-center justify-center">
      <svg className="h-32 w-32 -rotate-90" viewBox="0 0 120 120" aria-hidden="true">
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="9"
          className="text-zinc-200 dark:text-zinc-800"
        />
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <span className="absolute font-sans text-xl font-extrabold tracking-tight text-[var(--text-primary)] dark:text-white">
        {label}
      </span>
    </div>
  );
}

export function StatisticsPageSections() {
  const [selectedCat, setSelectedCat] = useState<BenchmarkCategory>("All");

  const filteredRows =
    selectedCat === "All"
      ? benchmarkRows
      : benchmarkRows.filter((row) => row.category === selectedCat);

  return (
    <div className="bg-white text-[var(--text-primary)] dark:bg-[var(--surface-dark)] dark:text-[var(--text-light)]">
      {/* 1. HERO */}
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
              <span>TOOLS &amp; READING &bull; ENGINEERING STATISTICS</span>
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.03] tracking-tight text-[var(--text-hero)] dark:text-[var(--text-light-hero)] sm:text-6xl lg:text-[68px]">
              Delivery Benchmarks.{" "}
              <span className="mt-2 inline-block rounded-xl bg-[var(--accent)] px-4 py-1 text-white shadow-sm">
                Measured in Prod.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)] sm:text-lg">
              Operational metrics across 315+ custom software, AI, and cloud engagements—covering launch timelines, uptime SLAs, and client retention.
            </p>
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {heroTiles.map((tile) => (
              <div
                key={tile.title}
                className={`rounded-2xl border border-[#E4E4E2] bg-white p-6 shadow-sm transition-transform hover:rotate-0 hover:-translate-y-1 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] ${tile.tilt}`}
              >
                <div className="text-3xl font-extrabold tracking-tight text-[var(--accent)]">
                  {tile.num}
                </div>
                <div className="mt-2 text-base font-extrabold text-[var(--text-primary)] dark:text-white">
                  {tile.title}
                </div>
                <div className="mt-1 font-mono text-[11px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                  {tile.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. DARK IMPACT COUNTERS */}
      <section className="border-b border-[var(--border-light)] bg-[#0B0F12] py-14 text-white dark:border-[var(--border-dark)]">
        <div className="mx-auto w-[min(1280px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="grid gap-5 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-7">
              <div className="text-4xl font-extrabold text-[#ff8a84] sm:text-5xl">
                <StatCounter target={315} duration={1100} suffix="+" finalValue="315+" />
              </div>
              <div className="mt-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-200">
                Production Builds
              </div>
              <p className="mt-1 text-sm text-zinc-400">Across web, mobile, AI &amp; cloud</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-7">
              <div className="text-4xl font-extrabold text-white sm:text-5xl">
                <StatCounter target={171} duration={1000} finalValue="171" />
              </div>
              <div className="mt-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-200">
                Client Partners
              </div>
              <p className="mt-1 text-sm text-zinc-400">Startups, SMBs &amp; Fortune 500</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-7">
              <div className="text-4xl font-extrabold text-emerald-400 sm:text-5xl">
                <StatCounter target={42} duration={900} finalValue="42" />
              </div>
              <div className="mt-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-200">
                Industry Verticals
              </div>
              <p className="mt-1 text-sm text-zinc-400">Commercial &amp; regulated domains</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DONUT BENCHMARKS */}
      <section className="border-b border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:py-24">
        <div className="mx-auto w-[min(1280px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              CORE METRICS
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-heading)] dark:text-white sm:text-4xl">
              Retention, ownership, and production uptime.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {donutBenchmarks.map((item) => (
              <div
                key={item.title}
                className="flex flex-col items-center rounded-2xl border border-[#E4E4E2] bg-[#FAF9F7] p-7 text-center shadow-xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]"
              >
                <DonutRing pct={item.pct} label={item.label} />
                <h3 className="mt-5 text-base font-extrabold text-[var(--text-primary)] dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)] sm:text-sm">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FILTERABLE BENCHMARK COMPARISON TABLE */}
      <section className="border-b border-[var(--border-light)] bg-[#FAF9F7] py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:py-24">
        <div className="mx-auto w-[min(1280px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                SAGMETIC VS. INDUSTRY BASELINE
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-heading)] dark:text-white sm:text-4xl">
                How our delivery compares.
              </h2>
            </div>

            <div className="inline-flex flex-wrap gap-1.5 rounded-full border border-[#E4E4E2] bg-white p-1 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCat(cat)}
                  className={`rounded-full px-3.5 py-2 font-mono text-xs font-semibold transition-colors ${
                    selectedCat === cat
                      ? "bg-[var(--accent)] text-white"
                      : "text-[var(--text-body)] hover:text-[var(--text-primary)] dark:text-[var(--text-muted-light)] dark:hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {filteredRows.map((row) => (
              <div
                key={row.metric}
                className="rounded-2xl border border-[#E4E4E2] bg-white p-6 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]"
              >
                <div className="mb-2 flex items-center justify-between gap-2 font-mono text-[10.5px]">
                  <span className="rounded-full border border-red-200 bg-[#FEF2F2] px-2.5 py-0.5 font-semibold uppercase text-[var(--accent)] dark:border-red-900/50 dark:bg-red-950/40">
                    {row.category}
                  </span>
                  <span className="text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                    Industry avg: {row.industryAvg}
                  </span>
                </div>

                <div className="mt-3 flex items-baseline justify-between gap-3">
                  <h3 className="text-base font-extrabold text-[var(--text-primary)] dark:text-white">
                    {row.metric}
                  </h3>
                  <span className="font-mono text-lg font-extrabold text-[var(--accent)]">
                    {row.sagmetic}
                  </span>
                </div>

                <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#FAF9F7] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
                  <div
                    className="h-full rounded-full bg-[var(--accent)]"
                    style={{ width: row.pct }}
                  />
                </div>

                <p className="mt-3 text-xs text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                  {row.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BottomCtaSection
        bottomCta={{
          heading: "Want to model your own build timeline?",
          description:
            "Use our interactive Software Cost Calculator or Project Scope Template to plan your next release.",
          primaryCta: { label: "Open cost calculator", href: "/calculator" },
          secondaryCta: { label: "Talk to an engineer", href: "/contact" },
        }}
      />
    </div>
  );
}

