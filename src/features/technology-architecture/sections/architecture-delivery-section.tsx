"use client";

import { useState } from "react";

type WeekFilter = "all" | "w1" | "w2" | "w3";

interface BlueprintStep {
  id: string;
  weekGroup: Exclude<WeekFilter, "all">;
  badge: string;
  title: string;
  description: string;
  artifact: string;
  accent: string;
}

const STEPS: BlueprintStep[] = [
  {
    id: "01",
    weekGroup: "w1",
    badge: "DAYS 1–3",
    title: "Discovery",
    description: "Stakeholder goals, SLAs, and constraints",
    artifact: "System Constraints Brief",
    accent: "#3b82f6",
  },
  {
    id: "02",
    weekGroup: "w1",
    badge: "DAYS 4–7",
    title: "Code & Data Audit",
    description: "Inspect existing repos, schemas, and bottlenecks",
    artifact: "Bottleneck & Tech-Debt Map",
    accent: "#6366f1",
  },
  {
    id: "03",
    weekGroup: "w2",
    badge: "WEEK 2",
    title: "Blueprint",
    description: "C4 diagrams, data model, API & auth design",
    artifact: "C4 + ERD + OpenAPI Spec",
    accent: "#10b981",
  },
  {
    id: "04",
    weekGroup: "w2",
    badge: "WEEK 2–3",
    title: "Risk & Costing",
    description: "Infra sizing, build sequencing, risk register",
    artifact: "Cloud TCO & Risk Register",
    accent: "#f59e0b",
  },
  {
    id: "05",
    weekGroup: "w3",
    badge: "HANDOFF",
    title: "Walkthrough",
    description: "Live review with your leadership and devs",
    artifact: "Recorded Architecture Review",
    accent: "#8b5cf6",
  },
  {
    id: "06",
    weekGroup: "w3",
    badge: "OPTIONAL",
    title: "Execution",
    description: "Build with us or hand off to your team",
    artifact: "Build-Ready ADR Repository",
    accent: "var(--accent)",
  },
];

const FILTERS: { id: WeekFilter; label: string }[] = [
  { id: "all", label: "Full 3-Week Flow" },
  { id: "w1", label: "Week 1 · Audit" },
  { id: "w2", label: "Week 2 · Blueprint" },
  { id: "w3", label: "Week 3 · Handoff" },
];

export function ArchitectureDeliverySection() {
  const [filter, setFilter] = useState<WeekFilter>("all");
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="border-t border-[var(--border-light)] bg-[var(--surface-hover)]/45 py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-14">
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[620px]">
            <div className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase">
              DELIVERY FLOW
            </div>
            <h2 className="mt-2.5 mb-3 font-sans text-[clamp(28px,3.2vw,40px)] font-semibold leading-[1.12] tracking-[-.03em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              Two to three weeks to total technical clarity.
            </h2>
            <p className="m-0 text-[15px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              A focused engagement that produces concrete engineering documents your team can
              immediately build from.
            </p>
          </div>

          {/* Week Filter Tabs */}
          <div className="inline-flex flex-wrap gap-1.5 rounded-xl border border-[var(--border-light)] bg-white p-1.5 shadow-2xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`cursor-pointer rounded-lg px-3 py-1.5 font-mono text-[10.5px] font-semibold transition-all ${
                    active
                      ? "bg-[var(--accent)] text-white shadow-xs"
                      : "text-[var(--text-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-heading)] dark:text-[var(--text-muted-light)] dark:hover:bg-[var(--surface-dark)]"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3x2 Spec-Sheet Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((step) => {
            const isHighlighted =
              filter === "all" ? hovered === step.id : filter === step.weekGroup;
            const isMutedByFilter = filter !== "all" && filter !== step.weekGroup;

            return (
              <div
                key={step.id}
                onMouseEnter={() => setHovered(step.id)}
                onMouseLeave={() => setHovered(null)}
                style={
                  isHighlighted
                    ? { borderColor: step.accent }
                    : undefined
                }
                className={`group relative flex flex-col justify-between overflow-hidden rounded-xl border bg-white p-5 transition-all duration-200 dark:bg-[var(--surface-raised-dark)] ${
                  isHighlighted
                    ? "-translate-y-0.5 shadow-[0_16px_36px_-18px_rgba(15,23,42,0.2)]"
                    : "border-[var(--border-light)] dark:border-[var(--border-dark)]"
                } ${isMutedByFilter ? "opacity-45" : "opacity-100"}`}
              >
                {/* Top accent bar */}
                <div
                  aria-hidden="true"
                  className="mb-4 h-1 w-10 rounded-full transition-all duration-300 group-hover:w-16"
                  style={{ backgroundColor: step.accent }}
                />

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                      STEP {step.id}
                    </span>
                    <span className="rounded-full border border-[var(--border-light)] bg-[var(--surface-hover)] px-2.5 py-0.5 font-mono text-[9.5px] font-semibold text-[var(--text-heading)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] dark:text-[var(--text-light)]">
                      {step.badge}
                    </span>
                  </div>

                  <h3 className="mt-3 mb-1.5 font-sans text-[18px] font-semibold tracking-[-.015em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
                    {step.title}
                  </h3>
                  <p className="m-0 text-[13.5px] leading-[1.6] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                    {step.description}
                  </p>
                </div>

                {/* Artifact Produced footer */}
                <div className="mt-5 flex items-center justify-between gap-2 border-t border-[var(--border-light)] pt-3 dark:border-[var(--border-dark)]">
                  <span className="font-mono text-[9.5px] font-semibold tracking-wider text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
                    ARTIFACT
                  </span>
                  <span className="rounded-md border border-[var(--border-light)] bg-[var(--surface-hover)] px-2 py-0.5 font-mono text-[10.5px] font-medium text-[var(--text-heading)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] dark:text-[var(--text-light)]">
                    {step.artifact}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
