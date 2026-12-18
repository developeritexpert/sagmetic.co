"use client";

import { useEffect, useState } from "react";

interface CadenceStage {
  id: string;
  window: string;
  title: string;
  summary: string;
  deliverables: string[];
  ritual: string;
  outcome: string;
}

const STAGES: CadenceStage[] = [
  {
    id: "01",
    window: "WEEK 1",
    title: "Align & Staff",
    summary:
      "We audit your codebase, lock the initial backlog, and assemble a senior pod with direct access to your Slack, Linear/Jira, and GitHub.",
    deliverables: [
      "Codebase & architecture audit",
      "Dedicated pod roster & tech lead assigned",
      "Repo, CI, & staging environment access",
    ],
    ritual: "Kickoff workshop + daily async standups",
    outcome: "Pod onboarded & first tickets scoped",
  },
  {
    id: "02",
    window: "WEEK 2",
    title: "Foundation",
    summary:
      "Your pod establishes CI/CD guardrails, automated test harnesses, and ships the first end-to-end vertical slice into staging.",
    deliverables: [
      "CI/CD & preview deploy pipeline",
      "Core domain contracts & schema PRs",
      "First working vertical slice in staging",
    ],
    ritual: "PR reviews in your GitHub + mid-sprint sync",
    outcome: "Production-grade delivery rails live",
  },
  {
    id: "03",
    window: "SPRINT 2+",
    title: "Ship & Demo",
    summary:
      "Steady two-week production increments with recorded sprint demos, predictable velocity, and zero agency middle-layer.",
    deliverables: [
      "Bi-weekly production releases",
      "Sprint demo & release notes",
      "Automated E2E & regression coverage",
    ],
    ritual: "Bi-weekly demo + sprint planning",
    outcome: "Predictable, inspectable feature throughput",
  },
  {
    id: "04",
    window: "QUARTERLY",
    title: "Rebalance",
    summary:
      "As roadmap priorities evolve, we flex the pod mix — swapping in mobile, data, or security specialists with 30 days' notice.",
    deliverables: [
      "Quarterly roadmap & capacity review",
      "Skill-mix adjustment (FE / BE / QA / DevOps)",
      "Tech-debt & performance budget check",
    ],
    ritual: "Quarterly architecture & staffing review",
    outcome: "Pod skills always match current priorities",
  },
  {
    id: "05",
    window: "ONGOING",
    title: "Harden",
    summary:
      "Continuous load testing, observability dashboards, and security hardening baked into every sprint rather than deferred to the end.",
    deliverables: [
      "OpenTelemetry traces & SLO alerts",
      "Load & penetration test remediation",
      "Runbooks & incident playbooks",
    ],
    ritual: "Automated weekly reliability checks",
    outcome: "99.9%+ production stability at scale",
  },
  {
    id: "06",
    window: "HANDOFF",
    title: "Transition",
    summary:
      "Whenever you are ready to bring ownership fully in-house, we pair with your internal hires for a clean, documented handoff.",
    deliverables: [
      "100% IP, repo, & infra ownership",
      "Architecture decision records (ADRs)",
      "Shadowing & onboarding for internal team",
    ],
    ritual: "Structured knowledge-transfer sessions",
    outcome: "Zero vendor lock-in, clean internal ramp",
  },
];

export function PodCadenceSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % STAGES.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [paused]);

  const stage = STAGES[active];

  return (
    <section
      id="cadence"
      className="border-t border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-14"
    >
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <div className="max-w-[660px]">
          <div className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase">
            POD CADENCE
          </div>
          <h2 className="mt-2.5 mb-3 font-sans text-[clamp(28px,3.2vw,40px)] font-semibold leading-[1.12] tracking-[-.03em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            How a dedicated team ramps and ships.
          </h2>
          <p className="m-0 text-[15px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            From initial alignment to steady two-week production releases, structured so you can
            inspect progress every sprint.
          </p>
        </div>

        <div
          className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[1.05fr_1fr] lg:items-stretch"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Left: Interactive 6-Stage Step Rail */}
          <div className="relative flex flex-col justify-between gap-2.5">
            {STAGES.map((item, idx) => {
              const isActive = idx === active;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActive(idx)}
                  className={`group relative flex w-full cursor-pointer items-center justify-between gap-4 rounded-xl border px-4 py-3.5 text-left transition-all duration-200 focus:outline-none ${
                    isActive
                      ? "border-[var(--accent)] bg-[color-mix(in_srgb,var(--accent)_5%,white)] shadow-[0_10px_28px_-14px_rgba(15,23,42,0.18)] dark:bg-[var(--surface-raised-dark)]"
                      : "border-[var(--border-light)] bg-white hover:border-slate-300 hover:bg-[var(--surface-hover)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]/60 dark:hover:bg-[var(--surface-raised-dark)]"
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-[11px] font-bold transition-colors ${
                        isActive
                          ? "bg-[var(--accent)] text-white"
                          : "border border-[var(--border-light)] bg-[var(--surface-hover)] text-[var(--text-muted)] dark:border-[var(--border-dark)] dark:bg-transparent dark:text-[var(--text-muted-light)]"
                      }`}
                    >
                      {item.id}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-sans text-[14.5px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                          {item.title}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-[12px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                        {item.outcome}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[9.5px] font-semibold tracking-wider uppercase ${
                      isActive
                        ? "border-[color-mix(in_srgb,var(--accent)_35%,transparent)] bg-[color-mix(in_srgb,var(--accent)_10%,transparent)] text-[var(--accent)]"
                        : "border-[var(--border-light)] bg-white text-[var(--text-muted)] dark:border-[var(--border-dark)] dark:bg-transparent dark:text-[var(--text-muted-light)]"
                    }`}
                  >
                    {item.window}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Live Deliverable & Cadence Inspector Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-light)] bg-[var(--surface-hover)]/50 p-6 shadow-[0_18px_45px_-24px_rgba(15,23,42,0.16)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] sm:p-7">
            <div>
              {/* Top bar */}
              <div className="flex items-center justify-between gap-3 border-b border-[var(--border-light)] pb-4 dark:border-[var(--border-dark)]">
                <div className="flex items-center gap-2.5">
                  <span className="rounded-md bg-[var(--accent)] px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                    PHASE {stage.id}
                  </span>
                  <span className="font-mono text-[10.5px] font-semibold tracking-wider text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
                    {stage.window}
                  </span>
                </div>

                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  {paused ? "Paused" : `${active + 1} / ${STAGES.length}`}
                </span>
              </div>

              {/* Title + Summary */}
              <h3 className="mt-5 mb-2 font-sans text-[24px] font-semibold tracking-[-.02em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
                {stage.title}
              </h3>
              <p className="m-0 text-[14.5px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                {stage.summary}
              </p>

              {/* Deliverables list */}
              <div className="mt-6">
                <div className="font-mono text-[10px] font-semibold tracking-[.12em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
                  WHAT YOU INSPECT
                </div>
                <ul className="mt-3 mb-0 flex list-none flex-col gap-2.5 p-0">
                  {stage.deliverables.map((d) => (
                    <li
                      key={d}
                      className="flex items-center gap-2.5 rounded-lg border border-[var(--border-light)] bg-white px-3.5 py-2.5 text-[13px] font-medium text-[var(--text-heading)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] dark:text-[var(--text-light)]"
                    >
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4 shrink-0 text-[var(--accent)]"
                      >
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom ritual & outcome strip */}
            <div className="mt-6 grid grid-cols-1 gap-3 border-t border-[var(--border-light)] pt-4 sm:grid-cols-2 dark:border-[var(--border-dark)]">
              <div className="rounded-lg border border-[var(--border-light)] bg-white px-3.5 py-2.5 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
                <div className="font-mono text-[9.5px] font-semibold tracking-wider text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
                  SPRINT RITUAL
                </div>
                <div className="mt-1 text-[12.5px] font-medium text-[var(--text-heading)] dark:text-[var(--text-light)]">
                  {stage.ritual}
                </div>
              </div>
              <div className="rounded-lg border border-[var(--border-light)] bg-white px-3.5 py-2.5 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
                <div className="font-mono text-[9.5px] font-semibold tracking-wider text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
                  MILESTONE OUTCOME
                </div>
                <div className="mt-1 text-[12.5px] font-medium text-[var(--accent)]">
                  {stage.outcome}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
