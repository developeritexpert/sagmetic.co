"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import { StatCounter } from "@/components/stat-counter";
import type { FaqItem } from "@/components/services/service-page.types";

const clientLogos = [
  { name: "Groupon", src: "/clients/groupon.svg" },
  { name: "Staples", src: "/clients/staples.svg" },
  { name: "PepsiCo", src: "/clients/pepsi.svg" },
  { name: "Salesforce", src: "/clients/salesforce.svg" },
  { name: "Oracle", src: "/clients/oracle.png" },
  { name: "Monumetric", src: "/clients/monumetric.svg" },
];

const donutMetrics = [
  {
    pct: 94,
    label: "94%",
    title: "Multi-year client retention across production builds",
    detail:
      "Teams stay with us beyond v1 because the architecture is clean, documented, and dependable.",
  },
  {
    pct: 100,
    label: "100%",
    title: "Source code, cloud & IP ownership from commit one",
    detail:
      "Every repository, migration, and Terraform module lives directly inside your organization.",
  },
];

const engagementCards = [
  {
    eyebrow: "01 / NEW PRODUCT",
    title: "Scope a New Build",
    description:
      "Fixed-scope MVPs, SaaS platforms, and custom AI systems engineered in two-week milestones.",
    tags: ["Fixed Scope", "6–10 Weeks"],
    href: "/contact?topic=mvp",
    tint: "bg-[#FAF6EE] dark:bg-[var(--surface-raised-dark)]",
  },
  {
    eyebrow: "02 / TEAM EXTENSION",
    title: "Embed Senior Engineers",
    description:
      "Vetted full-stack, AI, and DevOps specialists working in your Slack, Linear, and GitHub repo.",
    tags: ["US Overlap", "In-House"],
    href: "/staffing",
    tint: "bg-[#FAF9F7] dark:bg-[var(--surface-raised-dark)]",
  },
  {
    eyebrow: "03 / MODERNIZATION",
    title: "Audit & Re-Platform",
    description:
      "Incremental strangler-fig migrations, security hardening, and codebase cleanup without downtime.",
    tags: ["Zero Downtime", "SOC 2 Ready"],
    href: "/software-modernization",
    tint: "bg-white dark:bg-[var(--surface-raised-dark)]",
  },
];

const fourPillars = [
  {
    title: "Direct engineer access",
    description:
      "The principal engineer who scopes your architecture is the same lead guiding your sprint commits.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-6 w-6">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: "Fixed-scope milestones",
    description:
      "Clear two-week deliverables with working staging previews—no vague retainers or surprise invoices.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-6 w-6">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18M9 16l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Production from commit one",
    description:
      "CI/CD pipelines, automated E2E tests, observability, and RBAC security ship inside v1.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-6 w-6">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Built to be owned",
    description:
      "Clean module boundaries, schema migrations, and runbooks so your team can take over anytime.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-6 w-6">
        <path d="M12 3 3 8l9 5 9-5-9-5Z" />
        <path d="M3 16l9 5 9-5" />
        <path d="M3 12l9 5 9-5" />
      </svg>
    ),
  },
];

const lifecycleItems = [
  {
    title: "Architecture & Scoping First",
    badge: "Week 1",
    description:
      "We map domain constraints, database schemas, API contracts, and the single highest-value workflow before writing production code.",
    deliverables: ["System Blueprint & ERD", "Fixed Milestone Plan", "Risk & Integration Audit"],
  },
  {
    title: "Two-Week Production Sprints",
    badge: "Core Build",
    description:
      "Senior in-house engineers ship reviewed PRs directly into your GitHub repo with live staging demos every other Friday.",
    deliverables: ["Your GitHub Repository", "Automated Test Coverage", "Live Staging Previews"],
  },
  {
    title: "Full Cloud & IP Handoff",
    badge: "Launch",
    description:
      "Everything deploys into your AWS, GCP, Azure, or Vercel account with monitoring, alerts, and zero vendor lock-in.",
    deliverables: ["Your Cloud Account", "Runbooks & ADRs", "Zero Licensing Lock-In"],
  },
  {
    title: "Seamless Internal Alignment",
    badge: "Ongoing",
    description:
      "Collaborate with your internal product and engineering leads in Slack and Linear—transition smoothly or retain a pod.",
    deliverables: ["4–6+ Hrs US Overlap", "Shared Linear / Jira", "Flexible Ramp-Off"],
  },
];

const faqs: FaqItem[] = [
  {
    question: "How is Sagmetic.co different from a traditional dev agency?",
    paragraphs: [
      "Traditional agencies pitch with senior partners and staff with junior contractors. At Sagmetic.co, senior in-house engineers scope the architecture, write the core code, and stay accountable through production launch.",
    ],
  },
  {
    question: "Do we own the source code, infrastructure, and IP?",
    paragraphs: [
      "Yes—100% from the first commit. All code lives in your GitHub/GitLab organization and deploys to your AWS, GCP, Azure, or Vercel account under your full administrative control.",
    ],
  },
  {
    question: "Can you work alongside our existing internal engineering team?",
    paragraphs: [
      "Yes. Many clients bring us in to accelerate a new AI, SaaS, or modernization track while collaborating directly in their Slack, Linear/Jira, and pull-request workflow.",
    ],
  },
];

const comparisonRows = [
  {
    dimension: "Who scopes & leads",
    traditional: "Sales reps & non-technical PMs",
    sagmetic: "Principal engineers who write the core code",
  },
  {
    dimension: "Team seniority",
    traditional: "Senior pitch, junior offshore staffing",
    sagmetic: "100% vetted in-house senior engineers",
  },
  {
    dimension: "Code & cloud ownership",
    traditional: "Locked in agency repos until final invoice",
    sagmetic: "Your GitHub & cloud account from commit one",
  },
  {
    dimension: "Delivery visibility",
    traditional: "Monthly status PDFs & surprise delays",
    sagmetic: "Two-week staging demos & live PR reviews",
  },
  {
    dimension: "Post-launch handoff",
    traditional: "Requires ongoing retainer to understand",
    sagmetic: "Clean modules, ADRs & runbooks for your team",
  },
];

const showcaseStories = [
  {
    tag: "ENTERPRISE ANALYTICS",
    title: "Real-Time Telemetry & Executive BI Platform",
    metric: "60x faster",
    metricLabel: "query & report turnaround",
    summary:
      "Replaced fragmented legacy spreadsheets and manual exports with a multi-tenant analytics engine serving 12,000+ daily active users.",
    image: "/projects/analytics.webp",
    href: "/portfolio",
  },
  {
    tag: "PROPTECH & MARKETPLACES",
    title: "High-Volume Property & Workflow Portal",
    metric: "99.98%",
    metricLabel: "production uptime SLA",
    summary:
      "Architected a full-stack marketplace, automated document verification, and CRM sync pipeline shipped in focused 2-week sprints.",
    image: "/projects/real-estate.webp",
    href: "/portfolio",
  },
  {
    tag: "REALTIME COLLABORATION",
    title: "Low-Latency Video & AI Workspace",
    metric: "< 120ms",
    metricLabel: "global media & AI response",
    summary:
      "Engineered WebRTC conferencing, live transcription, and automated action-item extraction with strict SOC 2 access controls.",
    image: "/projects/video-meet.webp",
    href: "/portfolio",
  },
];

const engineeringDisciplines = [
  {
    id: "fullstack",
    label: "Full-Stack & SaaS",
    lead: "Multi-tenant web products, billing, and internal operations platforms.",
    stack: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Stripe"],
    standards: [
      "Row-level tenant isolation & RBAC authorization",
      "End-to-end Playwright coverage wired into CI",
      "Sub-second page loads & accessible UI primitives",
    ],
  },
  {
    id: "ai",
    label: "AI & LLM Systems",
    lead: "Production agents, RAG pipelines, MCP integrations, and private LLM deployments.",
    stack: ["Python", "OpenAI", "Anthropic Claude", "pgvector", "MCP", "Eval CI"],
    standards: [
      "Strict structured JSON outputs & idempotent tool calling",
      "Automated eval regression gates before prompt releases",
      "Zero-retention VPC & private cloud model hosting",
    ],
  },
  {
    id: "cloud",
    label: "Cloud & Security",
    lead: "Terraform infrastructure, Kubernetes orchestration, and SOC 2 readiness.",
    stack: ["AWS", "GCP", "Azure", "Terraform", "Kubernetes", "Datadog"],
    standards: [
      "Reproducible IaC across staging & production",
      "Automated zero-downtime blue/green deployments",
      "Immutable audit logging & encrypted secrets management",
    ],
  },
  {
    id: "mobile",
    label: "Mobile & Design",
    lead: "Native iOS/Android, React Native, and high-clarity B2B design systems.",
    stack: ["React Native", "Swift", "Kotlin", "Flutter", "Figma", "Tailwind"],
    standards: [
      "Offline-first local sync for field & mobile workflows",
      "App Store & Play Store compliance handled end-to-end",
      "Interactive prototypes validated before engineering build",
    ],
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
      <span className="absolute font-sans text-2xl font-extrabold tracking-tight text-[var(--text-primary)] dark:text-white">
        {label}
      </span>
    </div>
  );
}

export function AboutPageSections() {
  const [activeStep, setActiveStep] = useState(0);
  const [activeDisciplineIdx, setActiveDisciplineIdx] = useState(0);
  const [heroMode, setHeroMode] = useState<"inhouse" | "ownership">("inhouse");
  const currentStep = lifecycleItems[activeStep] ?? lifecycleItems[0];
  const currentDiscipline =
    engineeringDisciplines[activeDisciplineIdx] ?? engineeringDisciplines[0];
  const isOwnershipMode = heroMode === "ownership";

  return (
    <div className="bg-white text-[var(--text-primary)] dark:bg-[var(--surface-dark)] dark:text-[var(--text-light)]">
      {/* 1. HOPE-RISE-INSPIRED EDITORIAL HERO WITH INLINE PILL PHOTO + JUMP BAR */}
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
              <span>ABOUT SAGMETIC.CO</span>
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.02] tracking-tight text-[var(--text-hero)] dark:text-[var(--text-light-hero)] sm:text-6xl lg:text-[72px]">
              <span className="inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
                <span>Built By</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={isOwnershipMode}
                  aria-label="Toggle between In-House and 100% IP Ownership highlight"
                  onClick={() =>
                    setHeroMode((prev) =>
                      prev === "inhouse" ? "ownership" : "inhouse",
                    )
                  }
                  className={`group relative inline-flex h-11 w-24 shrink-0 cursor-pointer items-center rounded-full border p-1.5 align-middle shadow-inner transition-colors duration-200 sm:h-14 sm:w-28 ${
                    isOwnershipMode
                      ? "border-[var(--accent)] bg-[var(--accent)]"
                      : "border-zinc-800 bg-[#0B0F12] dark:border-zinc-700"
                  }`}
                >
                  <span
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[10px] font-bold text-[#0B0F12] shadow-md transition-transform duration-200 sm:h-11 sm:w-11 ${
                      isOwnershipMode
                        ? "translate-x-12 sm:translate-x-[54px]"
                        : "translate-x-0"
                    }`}
                  >
                    {isOwnershipMode ? "IP" : "</>"}
                  </span>
                  <span
                    className={`pointer-events-none absolute font-mono text-[9px] font-bold tracking-wider text-white uppercase transition-opacity sm:text-[10px] ${
                      isOwnershipMode ? "left-3 opacity-100" : "right-3 opacity-90"
                    }`}
                  >
                    {isOwnershipMode ? "100%" : "TEAM"}
                  </span>
                </button>
                <span>Senior</span>
              </span>
              <span className="mt-1 block text-[var(--accent)]">
                {isOwnershipMode
                  ? "Builders. Zero Lock-In."
                  : "Engineers. Owned By You."}
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)] sm:text-lg">
              We are a software engineering company built around direct technical leadership, fixed-scope delivery, and production systems your team can own from commit one.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/contact"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--accent)] px-7 text-xs font-semibold uppercase tracking-wider text-white shadow-sm transition-colors hover:bg-[var(--accent-hover)]"
              >
                Talk to a technical lead &rarr;
              </Link>
              <Link
                href="/portfolio"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[var(--border-light)] bg-white px-7 text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:bg-[#F3F3F1] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-white"
              >
                View work portfolio
              </Link>
            </div>
          </div>

          {/* Client Trust Strip (from Hope Rise) */}
          <div className="mt-14 border-t border-[#E4E4E2]/90 py-6 dark:border-[var(--border-dark)]">
            <div className="flex flex-wrap items-center justify-between gap-6">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                Trusted by teams at
              </span>
              <div className="flex flex-wrap items-center gap-8 sm:gap-10">
                {clientLogos.map((logo) => (
                  <div key={logo.name} className="relative h-6 w-20 opacity-70 grayscale transition-opacity hover:opacity-100 dark:invert">
                    <Image
                      src={logo.src}
                      alt={logo.name}
                      fill
                      sizes="80px"
                      className="object-contain"
                    />
                  </div>
                ))}
              </div>
              <a
                href="#challenge"
                className="hidden font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--text-muted)] transition-colors hover:text-[var(--accent)] lg:inline-flex"
              >
                Scroll down &darr;
              </a>
            </div>
          </div>
        </div>

        {/* Sticky-Feel Section Jump Bar (from Quantexa test2.mp4) */}
        <div className="border-t border-[#E4E4E2] bg-white/95 backdrop-blur-sm dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
          <div className="mx-auto flex w-[min(1280px,calc(100%-48px))] flex-wrap items-center justify-between gap-4 py-3.5 max-[560px]:w-[calc(100%-32px)]">
            <nav aria-label="About page sections" className="flex flex-wrap items-center gap-6">
              {[
                { label: "Challenge", href: "#challenge" },
                { label: "How We Help", href: "#engage" },
                { label: "Impact", href: "#impact" },
                { label: "Builds", href: "#stories" },
                { label: "Compare", href: "#compare" },
                { label: "Disciplines", href: "#disciplines" },
                { label: "Delivery", href: "#delivery" },
                { label: "FAQ", href: "#faq" },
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
              Request a call &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* 2. CHALLENGE + CIRCULAR DONUT STAT CARDS (from Quantexa test2.mp4) */}
      <section
        id="challenge"
        className="border-b border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:py-24"
      >
        <div className="mx-auto grid w-[min(1280px,calc(100%-48px))] items-center gap-10 max-[560px]:w-[calc(100%-32px)] lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--accent)]">
              THE CHALLENGE
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-heading)] dark:text-white sm:text-4xl">
              Why most outsourced software stalls before v1.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)] sm:text-base">
              Traditional agencies separate the people who sell the project from the people who build it. Requirements get lost in translation, junior staffing slows velocity, and clients end up with brittle code they cannot maintain.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)] sm:text-base">
              Sagmetic.co fixes that at the structure level: senior in-house engineers scope, architect, and ship directly into your repository.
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

      {/* 3. 3-CARD ENGAGEMENT ROW (from Hope Rise test.mov) */}
      <section
        id="engage"
        className="border-b border-[var(--border-light)] bg-[#FAF9F7] py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:py-24"
      >
        <div className="mx-auto w-[min(1280px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 text-center">
            <div className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--accent)]">
              HOW WE PARTNER
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-heading)] dark:text-white sm:text-4xl">
              Providing clarity through every stage of build.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {engagementCards.map((card) => (
              <div
                key={card.title}
                className={`group flex flex-col justify-between rounded-2xl border border-[#E4E4E2] p-7 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[var(--accent)]/60 hover:shadow-md dark:border-[var(--border-dark)] ${card.tint}`}
              >
                <div>
                  <div className="mb-4 font-mono text-[10px] font-bold uppercase tracking-widest text-[var(--accent)]">
                    {card.eyebrow}
                  </div>
                  <h3 className="text-2xl font-extrabold tracking-tight text-[var(--text-primary)] dark:text-white">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                    {card.description}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-[#E4E4E2] pt-4 dark:border-[var(--border-dark)]">
                  <div className="flex flex-wrap gap-1.5">
                    {card.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#E4E4E2] bg-white px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--text-muted)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] dark:text-[var(--text-muted-light)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={card.href}
                    aria-label={card.title}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent)] text-sm font-bold text-white transition-transform group-hover:translate-x-0.5"
                  >
                    &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. DARK IMPACT BANNER + 4-COLUMN PRINCIPLES ROW (from Quantexa + Hope Rise counters) */}
      <section
        id="impact"
        className="border-b border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:py-24"
      >
        <div className="mx-auto w-[min(1280px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          {/* Dark Crimson-Glow Impact Card */}
          <div className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-[#0B0F12] p-8 text-white shadow-xl sm:p-12 lg:p-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[var(--accent)]/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[var(--accent)]/15 blur-3xl"
            />

            <div className="relative z-10">
              <div className="max-w-3xl">
                <div className="mb-3 font-mono text-[10.5px] font-semibold uppercase tracking-widest text-[#ff8a84]">
                  THE IMPACT
                </div>
                <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                  Built for speed, reliability, and long-term ownership.
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                  Numbers from real client engagements—measured in production launches, senior engineer tenure, and zero sales handoff layers.
                </p>
              </div>

              <div className="mt-10 grid gap-5 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xs sm:p-7">
                  <div className="text-4xl font-extrabold tracking-tight text-[#ff8a84] sm:text-5xl">
                    <StatCounter target={315} duration={1100} suffix="+" finalValue="315+" />
                  </div>
                  <div className="mt-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-200">
                    Products Shipped
                  </div>
                  <p className="mt-1.5 text-sm text-zinc-400">
                    Web, mobile, AI &amp; cloud systems
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xs sm:p-7">
                  <div className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                    <StatCounter target={10} duration={900} suffix="+ yrs" finalValue="10+ yrs" />
                  </div>
                  <div className="mt-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-200">
                    Lead Tenure
                  </div>
                  <p className="mt-1.5 text-sm text-zinc-400">
                    Senior in-house architects
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xs sm:p-7">
                  <div className="text-4xl font-extrabold tracking-tight text-emerald-400 sm:text-5xl">
                    0
                  </div>
                  <div className="mt-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-200">
                    Sales Handoffs
                  </div>
                  <p className="mt-1.5 text-sm text-zinc-400">
                    Direct builder accountability
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Feature Row */}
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

      {/* 5. SELECTED CLIENT BUILDS SHOWCASE (from Hope Rise stories) */}
      <section
        id="stories"
        className="border-b border-[var(--border-light)] bg-[#FAF9F7] py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:py-24"
      >
        <div className="mx-auto w-[min(1280px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--accent)]">
                PROOF IN PRODUCTION
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-heading)] dark:text-white sm:text-4xl">
                Recent systems we have architected and shipped.
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex w-fit items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)] hover:underline"
            >
              <span>View full portfolio</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {showcaseStories.map((story) => (
              <div
                key={story.title}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E4E4E2] bg-white shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[var(--accent)]/60 hover:shadow-md dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]"
              >
                <div>
                  <div className="relative h-52 w-full overflow-hidden border-b border-[#E4E4E2] bg-[#FAF9F7] dark:border-[var(--border-dark)]">
                    <Image
                      src={story.image}
                      alt={story.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-3 left-3 rounded-full border border-white/25 bg-black/70 px-3 py-1 font-mono text-[9.5px] font-bold uppercase tracking-wider text-white backdrop-blur-xs">
                      {story.tag}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-extrabold text-[var(--accent)]">
                        {story.metric}
                      </span>
                      <span className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                        {story.metricLabel}
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-lg font-extrabold tracking-tight text-[var(--text-primary)] dark:text-white">
                      {story.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                      {story.summary}
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#E4E4E2] px-6 py-3.5 dark:border-[var(--border-dark)]">
                  <Link
                    href={story.href}
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)] dark:text-white"
                  >
                    <span>Explore case studies</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. SAGMETIC.CO VS TRADITIONAL AGENCY COMPARISON */}
      <section
        id="compare"
        className="border-b border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:py-24"
      >
        <div className="mx-auto w-[min(1280px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 max-w-2xl">
            <div className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--accent)]">
              THE DIFFERENCE
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-heading)] dark:text-white sm:text-4xl">
              Why engineering leaders switch to Sagmetic.co.
            </h2>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#E4E4E2] bg-white shadow-xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
            <div className="grid grid-cols-1 border-b border-[#E4E4E2] bg-[#FAF9F7] px-6 py-4 font-mono text-[11px] font-bold uppercase tracking-wider dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] md:grid-cols-12">
              <div className="text-[var(--text-muted)] md:col-span-4">Dimension</div>
              <div className="mt-1 text-[var(--text-muted)] md:col-span-4 md:mt-0">
                Traditional Agency
              </div>
              <div className="mt-1 text-[var(--accent)] md:col-span-4 md:mt-0">
                Sagmetic.co
              </div>
            </div>

            <div className="divide-y divide-[#E4E4E2] dark:divide-[var(--border-dark)]">
              {comparisonRows.map((row) => (
                <div
                  key={row.dimension}
                  className="grid grid-cols-1 items-center gap-2 px-6 py-4.5 transition-colors hover:bg-[#FAF9F7]/70 dark:hover:bg-[var(--surface-hover-dark)] md:grid-cols-12 md:gap-4"
                >
                  <div className="text-sm font-bold text-[var(--text-primary)] dark:text-white md:col-span-4">
                    {row.dimension}
                  </div>
                  <div className="text-sm text-[var(--text-muted)] dark:text-[var(--text-muted-light)] md:col-span-4">
                    {row.traditional}
                  </div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)] dark:text-white md:col-span-4">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{row.sagmetic}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. INTERACTIVE ENGINEERING DISCIPLINES & STACK */}
      <section
        id="disciplines"
        className="border-b border-[var(--border-light)] bg-[#FAF9F7] py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:py-24"
      >
        <div className="mx-auto w-[min(1280px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--accent)]">
                CORE DISCIPLINES
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-heading)] dark:text-white sm:text-4xl">
                Full-stack teams across every layer of your system.
              </h2>
            </div>

            <div className="inline-flex flex-wrap gap-1.5 rounded-full border border-[#E4E4E2] bg-white p-1 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
              {engineeringDisciplines.map((disc, idx) => (
                <button
                  key={disc.id}
                  type="button"
                  onClick={() => setActiveDisciplineIdx(idx)}
                  className={`rounded-full px-4 py-2 font-mono text-xs font-semibold transition-colors ${
                    activeDisciplineIdx === idx
                      ? "bg-[var(--accent)] text-white"
                      : "text-[var(--text-body)] hover:text-[var(--text-primary)] dark:text-[var(--text-muted-light)] dark:hover:text-white"
                  }`}
                >
                  {disc.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 rounded-2xl border border-[#E4E4E2] bg-white p-6 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-[var(--accent)]">
                PRACTICE FOCUS
              </div>
              <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-[var(--text-primary)] dark:text-white sm:text-3xl">
                {currentDiscipline.label}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)] sm:text-base">
                {currentDiscipline.lead}
              </p>

              <div className="mt-6 flex flex-wrap gap-2 font-mono text-[11px]">
                {currentDiscipline.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#E4E4E2] bg-[#FAF9F7] px-3 py-1.5 font-semibold text-[var(--text-primary)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] dark:text-white"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#E4E4E2] bg-[#FAF9F7] p-6 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:col-span-6">
              <div className="mb-4 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                PRODUCTION STANDARDS WE ENFORCE
              </div>
              <ul className="space-y-3">
                {currentDiscipline.standards.map((std) => (
                  <li
                    key={std}
                    className="flex items-start gap-3 rounded-xl border border-[#E4E4E2] bg-white px-4 py-3 text-xs font-semibold text-[var(--text-primary)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-white sm:text-sm"
                  >
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{std}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 8. INTERACTIVE SPLIT DELIVERY EXPLORER (from Quantexa "Why Quantexa") */}
      <section
        id="delivery"
        className="border-b border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:py-24"
      >
        <div className="mx-auto grid w-[min(1280px,calc(100%-48px))] items-start gap-10 max-[560px]:w-[calc(100%-32px)] lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--accent)]">
              WHY SAGMETIC.CO
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-heading)] dark:text-white sm:text-4xl">
              We enable teams to ship trusted production software.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)] sm:text-base">
              Click through our four-stage delivery model to see what ships at each phase and what your team receives.
            </p>

            <div className="mt-7 rounded-2xl border border-[#E4E4E2] bg-white p-6 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
              <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-[var(--accent)]">
                INCLUDED IN {currentStep.badge.toUpperCase()}
              </div>
              <div className="mt-2 text-lg font-extrabold text-[var(--text-primary)] dark:text-white">
                {currentStep.title}
              </div>
              <ul className="mt-4 space-y-2.5">
                {currentStep.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 font-mono text-xs font-semibold text-[var(--text-primary)] dark:text-zinc-200"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-7">
            {lifecycleItems.map((item, idx) => {
              const isSelected = activeStep === idx;
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`w-full rounded-2xl border p-6 text-left transition-all ${
                    isSelected
                      ? "border-l-4 border-[#E4E4E2] border-l-[var(--accent)] bg-white shadow-md dark:border-[var(--border-dark)] dark:border-l-[var(--accent)] dark:bg-[var(--surface-raised-dark)]"
                      : "border-[#E4E4E2] bg-white/70 hover:bg-white dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]/60 dark:hover:bg-[var(--surface-raised-dark)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-bold text-[var(--accent)]">
                        0{idx + 1}
                      </span>
                      <h3 className="text-lg font-extrabold text-[var(--text-primary)] dark:text-white">
                        {item.title}
                      </h3>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase ${
                        isSelected
                          ? "bg-[var(--accent)] text-white"
                          : "border border-[#E4E4E2] bg-[#FAF9F7] text-[var(--text-muted)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] dark:text-[var(--text-muted-light)]"
                      }`}
                    >
                      {item.badge}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                    {item.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. CIRCULAR-PHOTO TEAM CALLOUT (from Hope Rise test.mov 00:19) */}
      <section className="border-b border-[var(--border-light)] bg-[#FAF6EE] py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:py-24">
        <div className="relative mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="hidden justify-center gap-4 lg:col-span-3 lg:flex lg:flex-col lg:items-end">
              <div className="relative h-28 w-28 overflow-hidden rounded-full border-4 border-white shadow-md dark:border-zinc-800">
                <Image src="/dedicated-teams/tech-lead.webp" alt="Tech Lead" fill sizes="112px" className="object-cover" />
              </div>
              <div className="relative mr-8 h-20 w-20 overflow-hidden rounded-full border-4 border-white shadow-md dark:border-zinc-800">
                <Image src="/dedicated-teams/sprint.webp" alt="Sprint Planning" fill sizes="80px" className="object-cover" />
              </div>
            </div>

            <div className="text-center lg:col-span-6">
              <span className="inline-flex items-center rounded-full border border-red-200 bg-[#FEF2F2] px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--accent)] dark:border-red-900/50 dark:bg-red-950/40">
                BUILT IN-HOUSE
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[var(--text-heading)] dark:text-white sm:text-4xl lg:text-5xl">
                Join or build with a senior engineering team.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)] sm:text-base">
                Whether you are scoping your next product or looking for your next engineering home, you will work directly with people who ship.
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
                <Link
                  href="/contact"
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-[var(--accent)] px-6 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[var(--accent-hover)]"
                >
                  Start a project
                </Link>
                <Link
                  href="/careers"
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--border-light)] bg-white px-6 text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:bg-[#F3F3F1] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-white"
                >
                  Explore careers
                </Link>
              </div>
            </div>

            <div className="hidden justify-center gap-4 lg:col-span-3 lg:flex lg:flex-col lg:items-start">
              <div className="relative ml-6 h-24 w-24 overflow-hidden rounded-full border-4 border-white shadow-md dark:border-zinc-800">
                <Image src="/dedicated-teams/fullstack.webp" alt="Fullstack Pod" fill sizes="96px" className="object-cover" />
              </div>
              <div className="relative h-28 w-28 overflow-hidden rounded-full border-4 border-white shadow-md dark:border-zinc-800">
                <Image src="/dedicated-teams/deploy.webp" alt="Production Deploy" fill sizes="112px" className="object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ */}
      <div id="faq">
        <FaqAccordionSection
          faq={{
            eyebrow: "ABOUT SAGMETIC.CO",
            heading: "Questions teams ask before we start.",
            description: "How we staff engagements, handle IP ownership, and collaborate with internal teams.",
            items: faqs,
          }}
        />
      </div>

      {/* 8. BOTTOM CTA */}
      <BottomCtaSection
        bottomCta={{
          heading: "Bring us the problem, not the spec.",
          description:
            "Schedule a technical conversation with the engineer who will scope and lead your build.",
          primaryCta: { label: "Request a call", href: "/contact?topic=callback" },
          secondaryCta: { label: "Explore services", href: "/services" },
        }}
      />
    </div>
  );
}
