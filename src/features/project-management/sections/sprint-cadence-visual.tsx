"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const MILESTONES = [
  {
    id: "01",
    label: "01 Scope Lock",
    status: "PR #465 Merged · Scope & Acceptance Locked",
    url: "linear.app/sprint-14",
    color: "#3b82f6",
    image: "/project-management/step-01.webp",
    width: 2042,
    height: 1474,
  },
  {
    id: "02",
    label: "02 Backend & API",
    status: "PR #474 Merged · 14/14 API Tests Passing",
    url: "api-staging.client.app",
    color: "#10b981",
    image: "/project-management/step-02.webp",
    width: 1883,
    height: 1237,
  },
  {
    id: "03",
    label: "03 Staging Demo",
    status: "PR #482 Merged · 6/6 CI Passing",
    url: "staging-s14.client.app",
    color: "#8b5cf6",
    image: "/project-management/step-03.webp",
    width: 1952,
    height: 1549,
  },
  {
    id: "04",
    label: "04 Cutover & QA",
    status: "Runbook Verified · Zero-Downtime Ready",
    url: "prod.client.app",
    color: "#f59e0b",
    image: "/project-management/step-04.webp",
    width: 1911,
    height: 1477,
  },
];

export function SprintCadenceVisual() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);

  useEffect(() => {
    if (hovered !== null) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % MILESTONES.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [hovered]);

  const currentIdx = hovered ?? active;
  const current = MILESTONES[currentIdx];

  return (
    <div className="relative w-full max-w-[600px] justify-self-end max-[1000px]:justify-self-center">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 border-b border-[var(--border-light)] pb-3 dark:border-[var(--border-dark)]">
        <div>
          <div className="font-mono text-[11px] font-bold tracking-[.12em] text-[var(--text-heading)] uppercase dark:text-[var(--text-light)]">
            AUDITABLE SPRINT CADENCE
          </div>
          <div className="mt-0.5 font-mono text-[10px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
            Linear · GitHub · Bi-Weekly Iterations
          </div>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[9.5px] font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
          ON TRACK
        </span>
      </div>

      {/* 2x2 Isometric Blocks Grid with Z-Flow Connectors */}
      <div className="relative py-4">
        {/* Top Row: 01 -> 02 */}
        <svg
          aria-hidden="true"
          viewBox="0 0 44 12"
          className="pointer-events-none absolute top-[26%] left-1/2 z-10 h-3 w-11 -translate-x-1/2 max-[480px]:hidden"
        >
          <line
            x1="0"
            y1="6"
            x2="38"
            y2="6"
            stroke="#94a3b8"
            strokeOpacity="0.65"
            strokeWidth="1.5"
            strokeDasharray="3 3"
            className="animate-flow-dash"
          />
          <path
            d="M35 2.5L40 6l-5 3.5"
            fill="none"
            stroke="#94a3b8"
            strokeOpacity="0.8"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* Diagonal/Center Z-connector: 02 -> 03 */}
        <svg
          aria-hidden="true"
          viewBox="0 0 120 36"
          className="pointer-events-none absolute top-1/2 left-1/2 z-10 h-9 w-28 -translate-x-1/2 -translate-y-1/2 max-[480px]:hidden"
        >
          <path
            d="M 104 4 C 82 22, 38 14, 16 32"
            fill="none"
            stroke="#94a3b8"
            strokeOpacity="0.6"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            className="animate-flow-dash"
          />
          <path
            d="M 21 32 L 15 33 L 17 27"
            fill="none"
            stroke="#94a3b8"
            strokeOpacity="0.8"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* Bottom Row: 03 -> 04 */}
        <svg
          aria-hidden="true"
          viewBox="0 0 44 12"
          className="pointer-events-none absolute bottom-[25%] left-1/2 z-10 h-3 w-11 -translate-x-1/2 max-[480px]:hidden"
        >
          <line
            x1="0"
            y1="6"
            x2="38"
            y2="6"
            stroke="#94a3b8"
            strokeOpacity="0.65"
            strokeWidth="1.5"
            strokeDasharray="3 3"
            className="animate-flow-dash"
          />
          <path
            d="M35 2.5L40 6l-5 3.5"
            fill="none"
            stroke="#94a3b8"
            strokeOpacity="0.8"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <div className="relative grid grid-cols-2 items-center gap-x-8 gap-y-5 max-[480px]:gap-x-3 max-[480px]:gap-y-4">
          {MILESTONES.map((m, idx) => {
            const isActive = idx === currentIdx;
            const isOther = hovered !== null && hovered !== idx;

            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setActive(idx)}
                onMouseEnter={() => setHovered(idx)}
                onMouseLeave={() => setHovered(null)}
                className={`group relative flex cursor-pointer items-center justify-center transition-all duration-300 ease-out focus:outline-none ${
                  isActive
                    ? "z-20 -translate-y-1.5 scale-[1.04]"
                    : isOther
                      ? "scale-[0.96] saturate-[0.8]"
                      : "hover:-translate-y-1"
                }`}
              >
                <Image
                  src={m.image}
                  alt={m.label}
                  width={m.width}
                  height={m.height}
                  style={
                    isActive
                      ? {
                          filter: `drop-shadow(0 14px 24px ${m.color}2e)`,
                        }
                      : undefined
                  }
                  className="h-auto w-full max-w-[260px] object-contain mix-blend-multiply drop-shadow-[0_8px_16px_rgba(15,23,42,0.08)] dark:mix-blend-normal"
                  priority
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer readout */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-light)] pt-3 dark:border-[var(--border-dark)]">
        <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[10.5px] font-semibold text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
          <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-emerald-500 text-white">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              className="h-2.5 w-2.5"
            >
              <path d="M5 13l4 4L19 7" />
            </svg>
          </span>
          Deployment Successful
        </span>

        <div className="flex items-center gap-3 font-mono text-[10px]">
          <span className="font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
            {current.status}
          </span>
          <span className="hidden text-[var(--text-muted)] sm:inline dark:text-[var(--text-muted-light)]">
            {current.url}
          </span>
        </div>
      </div>
    </div>
  );
}
