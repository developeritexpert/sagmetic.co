"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import { StatCounter } from "@/components/stat-counter";

type Department = "All" | "Engineering" | "AI & Data" | "Cloud & QA" | "Design";

interface OpenRole {
  id: string;
  title: string;
  department: Exclude<Department, "All">;
  location: string;
  type: string;
  summary: string;
  stack: string[];
}

const donutMetrics = [
  {
    pct: 100,
    label: "100%",
    title: "Peer-reviewed pull requests & clean architecture",
    detail:
      "Every commit is reviewed by senior peers who care about readability, type safety, and maintainability.",
  },
  {
    pct: 85,
    label: "85%",
    title: "Protected maker time with minimal recurring meetings",
    detail:
      "Async updates and focused two-week sprints keep your calendar clear for deep engineering work.",
  },
];

const fourPillars = [
  {
    title: "Protected deep-work blocks",
    description:
      "Short async check-ins instead of status-meeting bloat—giving you uninterrupted hours to build.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-6 w-6">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Real technical autonomy",
    description:
      "Own architecture decisions, schema design, and testing strategy without micromanagement.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-6 w-6">
        <path d="M12 3 3 8l9 5 9-5-9-5Z" />
        <path d="M3 16l9 5 9-5" />
        <path d="M3 12l9 5 9-5" />
      </svg>
    ),
  },
  {
    title: "Modern production stack",
    description:
      "Ship daily with TypeScript, Next.js, Go, Python, Terraform, and frontier AI platforms.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-6 w-6">
        <path d="m8 9-4 3 4 3M16 9l4 3-4 3M13 6l-2 12" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Principal mentorship",
    description:
      "Pair directly with 10+ year architects and grow on a clear engineering track with zero politics.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-6 w-6">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
];

const openRoles: OpenRole[] = [
  {
    id: "senior-fullstack",
    title: "Senior Full-Stack Engineer (Next.js / Node.js)",
    department: "Engineering",
    location: "Remote · India / US Overlap",
    type: "Full-Time",
    summary:
      "Own end-to-end SaaS and enterprise web products from Postgres schema design to responsive React interfaces.",
    stack: ["TypeScript", "Next.js", "PostgreSQL", "Node.js"],
  },
  {
    id: "ai-systems-engineer",
    title: "AI Systems & Agent Engineer",
    department: "AI & Data",
    location: "Remote · India / US Overlap",
    type: "Full-Time",
    summary:
      "Build production RAG pipelines, MCP tool integrations, eval harnesses, and structured LLM workflows.",
    stack: ["Python", "TypeScript", "OpenAI / Anthropic", "pgvector"],
  },
  {
    id: "backend-architect",
    title: "Senior Backend Engineer (Go / Python)",
    department: "Engineering",
    location: "Remote · India / US Overlap",
    type: "Full-Time",
    summary:
      "Design resilient APIs, high-throughput event pipelines, and ERP/billing integrations for enterprise clients.",
    stack: ["Go", "Python", "Kafka / Redis", "REST / GraphQL"],
  },
  {
    id: "devops-sre",
    title: "Cloud & DevOps Engineer (AWS / Terraform)",
    department: "Cloud & QA",
    location: "Remote · India / US Overlap",
    type: "Full-Time",
    summary:
      "Automate multi-environment infrastructure, Kubernetes clusters, SOC 2 security controls, and CI/CD pipelines.",
    stack: ["Terraform", "AWS / GCP", "Kubernetes", "GitHub Actions"],
  },
  {
    id: "qa-automation",
    title: "Senior QA Automation Engineer",
    department: "Cloud & QA",
    location: "Remote · India / US Overlap",
    type: "Full-Time",
    summary:
      "Architect Playwright E2E suites, API contract tests, and load-testing gates wired directly into CI.",
    stack: ["Playwright", "TypeScript", "k6", "CI/CD"],
  },
  {
    id: "product-designer",
    title: "Senior Product Designer (UI/UX)",
    department: "Design",
    location: "Remote · India / US Overlap",
    type: "Full-Time",
    summary:
      "Design complex B2B workflows, design systems, and interactive prototypes alongside engineers.",
    stack: ["Figma", "Design Systems", "Prototyping", "B2B UX"],
  },
];

const hiringSteps = [
  {
    eyebrow: "STEP 01",
    badge: "30 Min",
    title: "Technical Conversation",
    description:
      "Talk directly with an engineering lead about systems you have shipped—no whiteboard trivia or trick puzzles.",
  },
  {
    eyebrow: "STEP 02",
    badge: "60 Min",
    featured: true,
    title: "Practical Architecture & Pairing",
    description:
      "Walk through a real-world system design or code-review problem mirroring the exact work we do with clients.",
  },
  {
    eyebrow: "STEP 03",
    badge: "48 Hrs",
    title: "Team Alignment & Offer",
    description:
      "Meet your future pod peers, align on compensation and start date, and receive a clear, fast decision.",
  },
];

const departments: Department[] = [
  "All",
  "Engineering",
  "AI & Data",
  "Cloud & QA",
  "Design",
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

export function CareersPageSections() {
  const [selectedDept, setSelectedDept] = useState<Department>("All");
  const [workMode, setWorkMode] = useState<"remote" | "async">("remote");
  const isAsync = workMode === "async";

  const filteredRoles =
    selectedDept === "All"
      ? openRoles
      : openRoles.filter((role) => role.department === selectedDept);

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
              <span>CAREERS AT SAGMETIC.CO</span>
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.02] tracking-tight text-[var(--text-hero)] dark:text-[var(--text-light-hero)] sm:text-6xl lg:text-[72px]">
              <span className="inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
                <span>Build With</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={isAsync}
                  aria-label="Toggle between Remote-First and Async-First highlight"
                  onClick={() =>
                    setWorkMode((prev) =>
                      prev === "remote" ? "async" : "remote",
                    )
                  }
                  className={`group relative inline-flex h-11 w-24 shrink-0 cursor-pointer items-center rounded-full border p-1.5 align-middle shadow-inner transition-colors duration-200 sm:h-14 sm:w-28 ${
                    isAsync
                      ? "border-[var(--accent)] bg-[var(--accent)]"
                      : "border-zinc-800 bg-[#0B0F12] dark:border-zinc-700"
                  }`}
                >
                  <span
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[10px] font-bold text-[#0B0F12] shadow-md transition-transform duration-200 sm:h-11 sm:w-11 ${
                      isAsync
                        ? "translate-x-12 sm:translate-x-[54px]"
                        : "translate-x-0"
                    }`}
                  >
                    {isAsync ? "4h+" : "REM"}
                  </span>
                  <span
                    className={`pointer-events-none absolute font-mono text-[9px] font-bold tracking-wider text-white uppercase transition-opacity sm:text-[10px] ${
                      isAsync ? "left-3 opacity-100" : "right-2.5 opacity-90"
                    }`}
                  >
                    {isAsync ? "ASYNC" : "REMOTE"}
                  </span>
                </button>
                <span>Senior</span>
              </span>
              <span className="mt-1 block text-[var(--accent)]">
                {isAsync
                  ? "Peers. Zero Busywork."
                  : "Peers. Ship Real Systems."}
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)] sm:text-lg">
              We hire engineers, AI builders, and designers who care about clean architecture, fast feedback loops, and shipping software that actually works in production.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href="#open-roles"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--accent)] px-7 text-xs font-semibold uppercase tracking-wider text-white shadow-sm transition-colors hover:bg-[var(--accent-hover)]"
              >
                View open roles &rarr;
              </a>
              <Link
                href="/contact?topic=careers"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[var(--border-light)] bg-white px-7 text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:bg-[#F3F3F1] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-white"
              >
                Send general application
              </Link>
            </div>
          </div>

          <div className="mt-14 border-t border-[#E4E4E2]/90 py-5 dark:border-[var(--border-dark)]">
            <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
              <span>2-Week Sprints &bull; TypeScript / Go / Python / AI</span>
              <a href="#open-roles" className="text-[var(--accent)] hover:underline">
                6 open roles &darr;
              </a>
            </div>
          </div>
        </div>

        {/* Sticky-Feel Jump Bar */}
        <div className="border-t border-[#E4E4E2] bg-white/95 backdrop-blur-sm dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
          <div className="mx-auto flex w-[min(1280px,calc(100%-48px))] flex-wrap items-center justify-between gap-4 py-3.5 max-[560px]:w-[calc(100%-32px)]">
            <nav aria-label="Careers sections" className="flex flex-wrap items-center gap-6">
              {[
                { label: "Culture", href: "#culture" },
                { label: "Impact", href: "#impact" },
                { label: "Open Roles", href: "#open-roles" },
                { label: "Hiring Loop", href: "#hiring" },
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
              href="/contact?topic=careers"
              className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)] hover:underline"
            >
              Introduce yourself &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* 2. CULTURE + DONUT METRICS */}
      <section
        id="culture"
        className="border-b border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:py-24"
      >
        <div className="mx-auto grid w-[min(1280px,calc(100%-48px))] items-center gap-10 max-[560px]:w-[calc(100%-32px)] lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--accent)]">
              ENGINEERING ENVIRONMENT
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-heading)] dark:text-white sm:text-4xl">
              High trust, clear ownership, zero busywork.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)] sm:text-base">
              We don&apos;t measure output by hours in Slack or endless status calls. You work with senior peers in small pods, ship clean PRs into real client systems, and keep your calendar open for deep work.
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

      {/* 3. DARK IMPACT CARD + 4-COLUMN PILLARS */}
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
                  HOW WE WORK
                </div>
                <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                  Built for builders who want their work to matter.
                </h2>
              </div>

              <div className="mt-10 grid gap-5 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xs sm:p-7">
                  <div className="text-4xl font-extrabold tracking-tight text-[#ff8a84] sm:text-5xl">
                    <StatCounter target={2} duration={700} suffix=" wks" finalValue="2 wks" />
                  </div>
                  <div className="mt-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-200">
                    Sprint Cadence
                  </div>
                  <p className="mt-1.5 text-sm text-zinc-400">
                    Predictable shipping rhythm
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xs sm:p-7">
                  <div className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                    <StatCounter target={6} duration={900} suffix=" hrs" finalValue="6 hrs" />
                  </div>
                  <div className="mt-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-200">
                    US Overlap
                  </div>
                  <p className="mt-1.5 text-sm text-zinc-400">
                    Async-first outside overlap
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xs sm:p-7">
                  <div className="text-4xl font-extrabold tracking-tight text-emerald-400 sm:text-5xl">
                    0
                  </div>
                  <div className="mt-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-200">
                    Bureaucracy
                  </div>
                  <p className="mt-1.5 text-sm text-zinc-400">
                    Direct access to principals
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

      {/* 4. INTERACTIVE OPEN ROLES */}
      <section
        id="open-roles"
        className="border-b border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:py-24"
      >
        <div className="mx-auto w-[min(1280px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                OPEN POSITIONS
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-heading)] dark:text-white sm:text-4xl">
                Roles we are actively hiring for.
              </h2>
            </div>

            <div className="inline-flex flex-wrap gap-1.5 rounded-full border border-[#E4E4E2] bg-[#FAF9F7] p-1 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
              {departments.map((dept) => (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setSelectedDept(dept)}
                  className={`rounded-full px-3.5 py-2 font-mono text-xs font-semibold transition-colors ${
                    selectedDept === dept
                      ? "bg-[var(--accent)] text-white"
                      : "text-[var(--text-body)] hover:text-[var(--text-primary)] dark:text-[var(--text-muted-light)] dark:hover:text-white"
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {filteredRoles.map((role) => (
              <div
                key={role.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E4E4E2] bg-[#FAF9F7] p-6 transition-all hover:border-[var(--accent)]/60 hover:bg-white dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]"
              >
                <div>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-red-200 bg-[#FEF2F2] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent)] dark:border-red-900/50 dark:bg-red-950/40">
                      {role.department}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                      {role.location} &bull; {role.type}
                    </span>
                  </div>

                  <h3 className="text-xl font-extrabold tracking-tight text-[var(--text-primary)] dark:text-white">
                    {role.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                    {role.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5 font-mono text-[10px]">
                    {role.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[#E4E4E2] bg-white px-2.5 py-1 text-[var(--text-primary)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] dark:text-white"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-[#E4E4E2] pt-4 dark:border-[var(--border-dark)]">
                  <Link
                    href={`/contact?topic=careers&role=${encodeURIComponent(role.title)}`}
                    className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)] hover:underline"
                  >
                    <span>Apply for this role</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. 3-STEP HIRING LOOP + CIRCULAR TEAM CALLOUT */}
      <section
        id="hiring"
        className="border-b border-[var(--border-light)] bg-[#FAF6EE] py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:py-24"
      >
        <div className="mx-auto w-[min(1280px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              HIRING PROCESS
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-heading)] dark:text-white sm:text-4xl">
              Fast, practical, and respectful of your time.
            </h2>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#E4E4E2] overflow-hidden rounded-2xl border border-[#E4E4E2] bg-white dark:divide-[var(--border-dark)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] md:grid-cols-3 md:divide-x md:divide-y-0">
            {hiringSteps.map((step) => (
              <div
                key={step.title}
                className={`p-7 ${
                  step.featured
                    ? "border-t-4 border-t-[var(--accent)] bg-[#FAF9F7] dark:bg-[var(--surface-dark)]"
                    : "bg-white dark:bg-[var(--surface-raised-dark)]"
                }`}
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                    {step.eyebrow}
                  </span>
                  <span className="rounded-full border border-[#E4E4E2] bg-white px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-[var(--text-primary)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] dark:text-white">
                    {step.badge}
                  </span>
                </div>
                <h3 className="text-xl font-extrabold text-[var(--text-primary)] dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          {/* Circular Photo Strip */}
          <div className="mt-14 flex flex-wrap items-center justify-center gap-6">
            <div className="relative h-20 w-20 overflow-hidden rounded-full border-4 border-white shadow-md dark:border-zinc-800">
              <Image src="/dedicated-teams/tech-lead.webp" alt="Tech Lead" fill sizes="80px" className="object-cover" />
            </div>
            <div className="relative h-24 w-24 overflow-hidden rounded-full border-4 border-white shadow-md dark:border-zinc-800">
              <Image src="/dedicated-teams/fullstack.webp" alt="Fullstack Pod" fill sizes="96px" className="object-cover" />
            </div>
            <div className="relative h-20 w-20 overflow-hidden rounded-full border-4 border-white shadow-md dark:border-zinc-800">
              <Image src="/dedicated-teams/deploy.webp" alt="Production Deploy" fill sizes="80px" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* 6. BOTTOM CTA */}
      <BottomCtaSection
        bottomCta={{
          heading: "Don't see your exact role?",
          description:
            "Send us your GitHub, portfolio, or a short note on systems you have built. We always make room for strong engineers.",
          primaryCta: { label: "Introduce yourself", href: "/contact?topic=careers" },
          secondaryCta: { label: "About Sagmetic.co", href: "/about" },
        }}
      />
    </div>
  );
}
