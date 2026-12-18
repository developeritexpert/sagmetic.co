"use client";

import { useState } from "react";

interface MilestoneItem {
  id: string;
  window: string;
  title: string;
  description: string;
  signal: string;
}

interface Swimlane {
  id: string;
  stage: string;
  subtitle: string;
  dotColor: string;
  items: MilestoneItem[];
}

const SWIMLANES: Swimlane[] = [
  {
    id: "setup",
    stage: "01 · Alignment & Setup",
    subtitle: "Weeks 1–2",
    dotColor: "#3b82f6",
    items: [
      {
        id: "01",
        window: "WEEK 1",
        title: "Audit & Align",
        description: "Backlog triage, milestones, tool setup",
        signal: "Linear / Jira Board Ready",
      },
      {
        id: "02",
        window: "WEEK 2",
        title: "Sprint 1",
        description: "Scoped tickets, velocity baseline, first demo",
        signal: "Velocity Baseline Set",
      },
    ],
  },
  {
    id: "execution",
    stage: "02 · Build & Demo Rhythm",
    subtitle: "Ongoing Cadence",
    dotColor: "#10b981",
    items: [
      {
        id: "03",
        window: "BI-WEEKLY",
        title: "Live Demos",
        description: "Working staging builds and priority review",
        signal: "Clickable Staging URL",
      },
      {
        id: "04",
        window: "PRE-LAUNCH",
        title: "Hardening",
        description: "QA sign-off, load checks, cutover plan",
        signal: "Automated QA Sign-off",
      },
    ],
  },
  {
    id: "release",
    stage: "03 · Release & Transition",
    subtitle: "Launch & Beyond",
    dotColor: "var(--accent)",
    items: [
      {
        id: "05",
        window: "LAUNCH",
        title: "Cutover",
        description: "Controlled release and live monitoring",
        signal: "Zero-Downtime Deploy",
      },
      {
        id: "06",
        window: "POST-LAUNCH",
        title: "Iterate",
        description: "Retrospective, roadmap v2, clean handoff",
        signal: "Runbooks & Handover",
      },
    ],
  },
];

export function PmSprintTrackSection() {
  const [selectedId, setSelectedId] = useState<string>("03");

  return (
    <section
      id="cadence"
      className="border-t border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-14"
    >
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <div className="max-w-[660px]">
          <div className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase">
            DELIVERY RHYTHM
          </div>
          <h2 className="mt-2.5 mb-3 font-sans text-[clamp(28px,3.2vw,40px)] font-semibold leading-[1.12] tracking-[-.03em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            A sprint cadence built for visibility.
          </h2>
          <p className="m-0 text-[15px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            Whether included inside a dedicated pod or embedded as fractional delivery leadership for
            your internal team.
          </p>
        </div>

        {/* 3-Column Delivery Swimlane Board */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {SWIMLANES.map((lane) => (
            <div
              key={lane.id}
              className="flex flex-col rounded-2xl border border-[var(--border-light)] bg-[var(--surface-hover)]/50 p-4 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]/70"
            >
              {/* Swimlane Header */}
              <div className="mb-3.5 flex items-center justify-between gap-2 px-1">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: lane.dotColor }}
                  />
                  <span className="font-mono text-[11px] font-bold tracking-[.06em] text-[var(--text-heading)] uppercase dark:text-[var(--text-light)]">
                    {lane.stage}
                  </span>
                </div>
                <span className="font-mono text-[10px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                  {lane.subtitle}
                </span>
              </div>

              {/* Milestone Cards inside Swimlane */}
              <div className="flex flex-1 flex-col gap-3">
                {lane.items.map((item) => {
                  const isSelected = selectedId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      onMouseEnter={() => setSelectedId(item.id)}
                      className={`group flex flex-1 cursor-pointer flex-col justify-between rounded-xl border bg-white p-4 text-left transition-all duration-200 focus:outline-none dark:bg-[var(--surface-dark)] ${
                        isSelected
                          ? "border-[var(--accent)] shadow-[0_12px_28px_-14px_rgba(15,23,42,0.18)]"
                          : "border-[var(--border-light)] hover:border-slate-300 dark:border-[var(--border-dark)]"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-md border border-[var(--border-light)] bg-[var(--surface-hover)] px-2 py-0.5 font-mono text-[9.5px] font-semibold tracking-wider text-[var(--text-heading)] uppercase dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-light)]">
                            {item.window}
                          </span>
                          <span
                            className={`font-mono text-[10.5px] font-bold ${
                              isSelected
                                ? "text-[var(--accent)]"
                                : "text-[var(--text-muted)] dark:text-[var(--text-muted-light)]"
                            }`}
                          >
                            {item.id}
                          </span>
                        </div>

                        <h3 className="mt-3 mb-1 font-sans text-[17px] font-semibold tracking-[-.015em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
                          {item.title}
                        </h3>
                        <p className="m-0 text-[13px] leading-[1.55] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                          {item.description}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center gap-1.5 border-t border-[var(--border-light)] pt-2.5 font-mono text-[10px] font-medium text-emerald-700 dark:border-[var(--border-dark)] dark:text-emerald-300">
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          className="h-3.5 w-3.5 shrink-0"
                        >
                          <path d="M5 13l4 4L19 7" />
                        </svg>
                        {item.signal}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
