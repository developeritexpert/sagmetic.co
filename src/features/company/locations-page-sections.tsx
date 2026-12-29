"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import { StatCounter } from "@/components/stat-counter";

const donutMetrics = [
  {
    pct: 100,
    label: "100%",
    title: "US-contracted IP protection & NDA governance",
    detail:
      "Every engagement runs under clean US-aligned MSA/SOW terms with SOC 2-ready repository and cloud controls.",
  },
  {
    pct: 99,
    label: "99.98%",
    title: "Production reliability across distributed pods",
    detail:
      "Follow-the-sun monitoring, automated CI/CD, and multi-region failover keep critical systems online.",
  },
];

const fourPillars = [
  {
    title: "US-aligned IP & contracts",
    description:
      "Clean legal agreements, strict NDA coverage, and 100% client ownership of code and infrastructure.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-6 w-6">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Daily live overlap",
    description:
      "4–6+ hours of guaranteed synchronous overlap with your US ET/PT product and engineering leads.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-6 w-6">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Follow-the-sun velocity",
    description:
      "Review PRs and staging builds in your morning while your pod executes tests and features across timezones.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-6 w-6">
        <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "On-site discovery",
    description:
      "Principal architects travel on-site for complex enterprise kickoffs and stakeholder alignment.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-6 w-6">
        <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10Z" />
        <circle cx="12" cy="11" r="2.5" />
      </svg>
    ),
  },
];

const hubs = [
  {
    id: "us",
    label: "United States",
    region: "Client Leadership & Architecture",
    timezone: "ET / CT / PT",
    overlap: "Full US Business Hours",
    summary:
      "Technical directors, client engagement leads, and enterprise architects aligned directly to US business hours for discovery, sprint reviews, and executive stakeholders.",
    capabilities: [
      "US legal entity contracting, MSA/SOW & NDA compliance",
      "Executive architecture reviews & on-site discovery workshops",
      "Regulated industry governance (HIPAA, SOC 2, FinTech)",
      "Direct phone, Slack & Zoom alignment during US hours",
    ],
    tags: ["Client Leads", "US Contracts", "On-Site Discovery", "Enterprise"],
  },
  {
    id: "india",
    label: "India Engineering Hub",
    region: "Core Product & AI Delivery",
    timezone: "IST (UTC+5:30)",
    overlap: "4–6 hrs US ET Overlap",
    summary:
      "Our primary full-stack, mobile, AI/ML, QA, and cloud engineering center—staffed by senior in-house builders working together in dedicated cross-functional pods.",
    capabilities: [
      "Senior full-stack, backend, mobile & AI engineering pods",
      "Dedicated QA automation & DevOps/SRE specialists",
      "Daily standups and live sprint demos overlapping US mornings",
      "Follow-the-sun overnight build & test execution",
    ],
    tags: ["Full-Stack Pods", "AI & Data", "QA & DevOps", "2-Week Sprints"],
  },
  {
    id: "distributed",
    label: "Distributed Specialist Pods",
    region: "24/7 Support & Domain Experts",
    timezone: "Americas & EMEA",
    overlap: "Follow-the-Sun",
    summary:
      "Distributed principal engineers and SREs covering specialized infrastructure, security hardening, and 24/7 production incident response across timezones.",
    capabilities: [
      "24/7 PagerDuty / Opsgenie production incident escalation",
      "Specialized security auditing & penetration testing",
      "Embedded staff augmentation in your exact timezone",
      "Multi-region cloud failover & database operations",
    ],
    tags: ["24/7 SRE", "Staff Aug", "Security", "Multi-Region"],
  },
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

export function LocationsPageSections() {
  const [activeHubIdx, setActiveHubIdx] = useState(0);
  const [coverageMode, setCoverageMode] = useState<"overlap" | "sla">("overlap");
  const isSla = coverageMode === "sla";
  const activeHub = hubs[activeHubIdx] ?? hubs[0];

  return (
    <div className="bg-white text-[var(--text-primary)] dark:bg-[var(--surface-dark)] dark:text-[var(--text-light)]">
      {/* 1. WARM-STONE HERO WITH INTERACTIVE TOGGLE PILL + JUMP BAR */}
      <section className="relative overflow-hidden border-b border-[var(--border-light)] bg-[#FAF6EE] pt-16 pb-0 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:pt-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(220, 46, 39, 0.09), transparent 70%), linear-gradient(to right, rgba(9,9,11,0.035) 1px, transparent 1px)",
            backgroundSize: "100% 100%, 64px 100%",
          }}
        />

        <div className="relative z-10 mx-auto w-[min(1280px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mx-auto max-w-5xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-red-200 bg-[#FEF2F2] px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--accent)] dark:border-red-900/50 dark:bg-red-950/40">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              <span>GLOBAL LOCATIONS &amp; DELIVERY</span>
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.02] tracking-tight text-[var(--text-hero)] dark:text-[var(--text-light-hero)] sm:text-6xl lg:text-[72px]">
              <span className="inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
                <span>Delivery Across</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={isSla}
                  aria-label="Toggle between US Overlap and 24/7 SLA Coverage"
                  onClick={() =>
                    setCoverageMode((prev) =>
                      prev === "overlap" ? "sla" : "overlap",
                    )
                  }
                  className={`group relative inline-flex h-11 w-24 shrink-0 cursor-pointer items-center rounded-full border p-1.5 align-middle shadow-inner transition-colors duration-200 sm:h-14 sm:w-28 ${
                    isSla
                      ? "border-[var(--accent)] bg-[var(--accent)]"
                      : "border-zinc-800 bg-[#0B0F12] dark:border-zinc-700"
                  }`}
                >
                  <span
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[10px] font-bold text-[#0B0F12] shadow-md transition-transform duration-200 sm:h-11 sm:w-11 ${
                      isSla
                        ? "translate-x-12 sm:translate-x-[54px]"
                        : "translate-x-0"
                    }`}
                  >
                    {isSla ? "24/7" : "US"}
                  </span>
                  <span
                    className={`pointer-events-none absolute font-mono text-[9px] font-bold tracking-wider text-white uppercase transition-opacity sm:text-[10px] ${
                      isSla ? "left-3 opacity-100" : "right-2.5 opacity-90"
                    }`}
                  >
                    {isSla ? "SLA" : "HUBS"}
                  </span>
                </button>
                <span>Global</span>
              </span>
              <span className="mt-1 block text-[var(--accent)]">
                {isSla
                  ? "Coverage. < 15 Min Response."
                  : "Hubs. US-Aligned Overlap."}
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)] sm:text-lg">
              US client leadership paired with dedicated in-house engineering hubs—giving you real-time daily overlap, clean IP protection, and follow-the-sun velocity.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/contact?topic=callback"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--accent)] px-7 text-xs font-semibold uppercase tracking-wider text-white shadow-sm transition-colors hover:bg-[var(--accent-hover)]"
              >
                Schedule a call &rarr;
              </Link>
              <Link
                href="/careers"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[var(--border-light)] bg-white px-7 text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:bg-[#F3F3F1] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-white"
              >
                View open roles
              </Link>
            </div>
          </div>

          <div className="mt-14 border-t border-[#E4E4E2]/90 py-5 dark:border-[var(--border-dark)]">
            <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
              <span>United States (ET / PT) &bull; India (IST) &bull; Distributed Pods</span>
              <a href="#hubs" className="text-[var(--accent)] hover:underline">
                Explore regional hubs &darr;
              </a>
            </div>
          </div>
        </div>

        {/* Sticky-Feel Jump Bar */}
        <div className="border-t border-[#E4E4E2] bg-white/95 backdrop-blur-sm dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
          <div className="mx-auto flex w-[min(1280px,calc(100%-48px))] flex-wrap items-center justify-between gap-4 py-3.5 max-[560px]:w-[calc(100%-32px)]">
            <nav aria-label="Locations sections" className="flex flex-wrap items-center gap-6">
              {[
                { label: "Governance", href: "#governance" },
                { label: "Impact", href: "#impact" },
                { label: "Regional Hubs", href: "#hubs" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-body)] transition-colors hover:text-[var(--accent)] dark:text-[var(--text-muted-light)]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <Link
              href="/contact?topic=callback"
              className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)] hover:underline"
            >
              Connect with a lead &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* 2. GOVERNANCE + DONUT METRICS */}
      <section
        id="governance"
        className="border-b border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:py-24"
      >
        <div className="mx-auto grid w-[min(1280px,calc(100%-48px))] items-center gap-10 max-[560px]:w-[calc(100%-32px)] lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--accent)]">
              CONTINUITY &amp; IP
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-heading)] dark:text-white sm:text-4xl">
              One unified engineering team, regardless of timezone.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)] sm:text-base">
              You never deal with fragmented handoffs between regional vendors. Every pod shares the same coding standards, security controls, and US-aligned legal governance.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {donutMetrics.map((metric) => (
              <div
                key={metric.label}
                className="flex flex-col items-center rounded-2xl border border-[#E4E4E2] bg-[#FAF9F7] p-7 text-center shadow-xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]"
              >
                <DonutRing pct={metric.pct} label={metric.label} />
                <h3 className="mt-5 text-base font-extrabold text-[var(--text-primary)] dark:text-white">
                  {metric.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)] sm:text-sm">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. DARK IMPACT CARD + 4-COLUMN STANDARDS */}
      <section
        id="impact"
        className="border-b border-[var(--border-light)] bg-[#FAF9F7] py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:py-24"
      >
        <div className="mx-auto w-[min(1280px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-[#0B0F12] p-8 text-white shadow-xl sm:p-12 lg:p-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[var(--accent)]/25 blur-3xl"
            />
            <div className="relative z-10">
              <div className="max-w-3xl">
                <div className="mb-3 font-mono text-[10.5px] font-semibold uppercase tracking-widest text-[#ff8a84]">
                  TIMEZONE ADVANTAGE
                </div>
                <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                  Built for real-time overlap and 24/7 reliability.
                </h2>
              </div>

              <div className="mt-10 grid gap-5 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xs sm:p-7">
                  <div className="text-4xl font-extrabold tracking-tight text-[#ff8a84] sm:text-5xl">
                    <StatCounter target={3} duration={700} finalValue="3" />
                  </div>
                  <div className="mt-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-200">
                    Core Hubs
                  </div>
                  <p className="mt-1.5 text-sm text-zinc-400">
                    US, India &amp; distributed pods
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xs sm:p-7">
                  <div className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                    <StatCounter target={6} duration={900} suffix="+ hrs" finalValue="6+ hrs" />
                  </div>
                  <div className="mt-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-200">
                    Daily Overlap
                  </div>
                  <p className="mt-1.5 text-sm text-zinc-400">
                    With US ET &amp; PT teams
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xs sm:p-7">
                  <div className="text-4xl font-extrabold tracking-tight text-emerald-400 sm:text-5xl">
                    &lt; 15m
                  </div>
                  <div className="mt-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-200">
                    On-Call SLA
                  </div>
                  <p className="mt-1.5 text-sm text-zinc-400">
                    Production incident response
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {fourPillars.map((pillar) => (
              <div key={pillar.title} className="border-t border-[#E4E4E2] pt-6 dark:border-[var(--border-dark)]">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-red-200/80 bg-[#FEF2F2] text-[var(--accent)] dark:border-red-900/50 dark:bg-red-950/40">
                  {pillar.icon}
                </div>
                <h3 className="text-base font-extrabold text-[var(--text-primary)] dark:text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE HUB & TIMEZONE EXPLORER */}
      <section
        id="hubs"
        className="border-b border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:py-24"
      >
        <div className="mx-auto w-[min(1280px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                REGIONAL HUBS
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-heading)] dark:text-white sm:text-4xl">
                How our teams operate across timezones.
              </h2>
            </div>

            <div className="inline-flex flex-wrap gap-1.5 rounded-full border border-[#E4E4E2] bg-[#FAF9F7] p-1 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
              {hubs.map((hub, idx) => (
                <button
                  key={hub.id}
                  type="button"
                  onClick={() => setActiveHubIdx(idx)}
                  className={`rounded-full px-4 py-2 font-mono text-xs font-semibold transition-colors ${
                    activeHubIdx === idx
                      ? "bg-[var(--accent)] text-white"
                      : "text-[var(--text-body)] hover:text-[var(--text-primary)] dark:text-[var(--text-muted-light)] dark:hover:text-white"
                  }`}
                >
                  {hub.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 rounded-2xl border border-[#E4E4E2] bg-[#FAF9F7] p-6 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="mb-3 flex flex-wrap items-center gap-2 font-mono text-[10.5px] font-semibold uppercase tracking-wider">
                <span className="rounded-full border border-red-200 bg-[#FEF2F2] px-3 py-1 text-[var(--accent)] dark:border-red-900/50 dark:bg-red-950/40">
                  {activeHub.timezone}
                </span>
                <span className="rounded-full border border-[#E4E4E2] bg-white px-3 py-1 text-[var(--text-muted)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] dark:text-[var(--text-muted-light)]">
                  {activeHub.overlap}
                </span>
              </div>

              <h3 className="text-2xl font-extrabold tracking-tight text-[var(--text-primary)] dark:text-white sm:text-3xl">
                {activeHub.label}
              </h3>
              <p className="mt-1 font-mono text-xs font-semibold text-[var(--accent)]">
                {activeHub.region}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)] sm:text-base">
                {activeHub.summary}
              </p>

              <div className="mt-6 flex flex-wrap gap-1.5 font-mono text-[10px]">
                {activeHub.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-[#E4E4E2] bg-white px-2.5 py-1 text-[var(--text-primary)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] dark:text-white"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#E4E4E2] bg-white p-6 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:col-span-6">
              <div className="mb-4 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                CAPABILITIES AT THIS HUB
              </div>
              <ul className="space-y-3">
                {activeHub.capabilities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-xl border border-[#E4E4E2] bg-[#FAF9F7] px-4 py-3 text-xs font-semibold text-[var(--text-primary)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-white sm:text-sm"
                  >
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 overflow-hidden rounded-2xl border border-[#E4E4E2] bg-[#FAF9F7] dark:border-[var(--border-dark)]">
            <div className="relative h-64 w-full sm:h-80">
              <Image
                src="/staffing/hub.webp"
                alt="Sagmetic.co global engineering hubs"
                fill
                sizes="100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. BOTTOM CTA */}
      <BottomCtaSection
        bottomCta={{
          heading: "Ready to connect with a regional lead?",
          description:
            "Tell us your timezone and project goals. We will match you with the right technical lead for your region.",
          primaryCta: { label: "Start a conversation", href: "/contact" },
          secondaryCta: { label: "Explore dedicated teams", href: "/dedicated-teams" },
        }}
      />
    </div>
  );
}
