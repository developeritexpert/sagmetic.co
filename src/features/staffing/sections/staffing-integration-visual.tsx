"use client";

import Image from "next/image";
import { useState } from "react";

type SpecialistId = "fullstack" | "backend" | "mobile" | "qa";

interface SpecialistNode {
  id: SpecialistId;
  title: string;
  src: string;
  width: number;
  height: number;
  color: string;
  positionClass: string;
  hubPath: string;
}

const SPECIALISTS: SpecialistNode[] = [
  {
    id: "fullstack",
    title: "01 Full-Stack — React • Node • Architecture",
    src: "/staffing/01-fullstack.webp",
    width: 1981,
    height: 1115,
    color: "#3b82f6",
    positionClass: "sm:justify-self-start sm:self-start",
    hubPath: "M 155 112 Q 205 172 285 186",
  },
  {
    id: "backend",
    title: "02 Backend API — Services • Databases • Scale",
    src: "/staffing/02-backend.webp",
    width: 1871,
    height: 1015,
    color: "#10b981",
    positionClass: "sm:justify-self-end sm:self-start",
    hubPath: "M 485 112 Q 435 172 355 186",
  },
  {
    id: "mobile",
    title: "03 React & Mobile — Web • iOS • Android",
    src: "/staffing/03-mobile.webp",
    width: 2099,
    height: 1201,
    color: "#8b5cf6",
    positionClass: "sm:justify-self-start sm:self-end",
    hubPath: "M 155 274 Q 205 214 285 200",
  },
  {
    id: "qa",
    title: "04 QA & CI/CD — Automated Testing • DevOps",
    src: "/staffing/04-qa.webp",
    width: 1794,
    height: 948,
    color: "#f59e0b",
    positionClass: "sm:justify-self-end sm:self-end",
    hubPath: "M 485 274 Q 435 214 355 200",
  },
];

export function StaffingIntegrationVisual() {
  const [hovered, setHovered] = useState<SpecialistId | null>(null);
  const activeSpecialist = SPECIALISTS.find((s) => s.id === hovered) ?? null;

  return (
    <div className="relative mx-auto w-full max-w-[660px] lg:justify-self-end">
      {/* Subtle CAD corner marks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 -left-2 h-4 w-4 border-t border-l border-[var(--border-light)] dark:border-[var(--border-dark)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-2 -bottom-2 h-4 w-4 border-r border-b border-[var(--border-light)] dark:border-[var(--border-dark)]"
      />

      <div className="relative overflow-hidden rounded-xl border border-[var(--border-light)] bg-white shadow-[0_20px_50px_-24px_rgba(15,23,42,0.18)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
        {/* Header bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-light)] px-5 py-3 dark:border-[var(--border-dark)]">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.08em] text-[var(--text-heading)] uppercase dark:text-[var(--text-light)]">
              <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
              EMBEDDED TEAM STACK
            </div>
            <div className="mt-0.5 font-mono text-[10px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
              Direct Repo &amp; Sprint Integration — US Overlap
            </div>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/90 px-3 py-1 dark:border-emerald-500/30 dark:bg-emerald-500/10">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            <div className="leading-tight">
              <div className="font-mono text-[9.5px] font-bold tracking-wider text-emerald-800 uppercase dark:text-emerald-300">
                US-HOURS OVERLAP
              </div>
              <div className="font-mono text-[8.5px] text-emerald-700/80 dark:text-emerald-300/80">
                9:00 AM – 5:00 PM EST
              </div>
            </div>
          </div>
        </div>

        {/* 4-Corner + Center Hub Stage */}
        <div
          className="relative overflow-hidden px-4 py-5 sm:px-6 sm:py-6"
          onMouseLeave={() => setHovered(null)}
        >
          {/* Subtle dot grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-45"
            style={{
              backgroundImage:
                "radial-gradient(circle, var(--border-light) 1px, transparent 1px)",
              backgroundSize: "18px 18px",
            }}
          />

          {/* Animated dashed SVG connectors (sm+) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 640 380"
            fill="none"
            className="pointer-events-none absolute inset-0 hidden h-full w-full sm:block"
            preserveAspectRatio="none"
          >
            {/* Outer perimeter subtle dashed links */}
            <path
              d="M 215 62 H 425"
              stroke="#94a3b8"
              strokeOpacity="0.45"
              strokeWidth="1.25"
              strokeDasharray="4 4"
              className="animate-flow-dash"
            />
            <path
              d="M 215 318 H 425"
              stroke="#94a3b8"
              strokeOpacity="0.45"
              strokeWidth="1.25"
              strokeDasharray="4 4"
              className="animate-flow-dash"
            />

            {/* 4 Corner Cards -> Center Hub curved paths */}
            {SPECIALISTS.map((item) => {
              const isActive = hovered === item.id;
              return (
                <path
                  key={item.id}
                  d={item.hubPath}
                  stroke={isActive ? item.color : "#94a3b8"}
                  strokeOpacity={isActive ? 0.95 : 0.55}
                  strokeWidth={isActive ? 2.2 : 1.35}
                  strokeDasharray="4 4"
                  strokeLinecap="round"
                  className="animate-flow-dash transition-all duration-300"
                />
              );
            })}
          </svg>

          {/* Desktop 4-corner + center overlay; mobile 2x2 + hub */}
          <div className="relative z-10 flex flex-col gap-4 sm:block sm:h-[346px]">
            {/* 4 Corner Cards */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:grid-rows-2 sm:h-full sm:gap-y-12 sm:gap-x-10">
              {SPECIALISTS.map((item) => {
                const isActive = hovered === item.id;
                const isOther = hovered !== null && !isActive;

                return (
                  <div
                    key={item.id}
                    onMouseEnter={() => setHovered(item.id)}
                    className={`relative cursor-pointer transition-all duration-300 ease-out ${item.positionClass} ${
                      isActive
                        ? "z-30 -translate-y-1 scale-[1.05]"
                        : isOther
                          ? "scale-[0.97] saturate-[0.85]"
                          : "hover:-translate-y-0.5 hover:scale-[1.02]"
                    }`}
                  >
                    <Image
                      src={item.src}
                      alt={item.title}
                      width={item.width}
                      height={item.height}
                      style={
                        isActive
                          ? {
                              filter: `drop-shadow(0 14px 24px ${item.color}30)`,
                            }
                          : undefined
                      }
                      className="h-auto w-full max-w-[205px] object-contain mix-blend-multiply drop-shadow-[0_8px_16px_rgba(15,23,42,0.07)] dark:mix-blend-normal"
                      priority
                    />
                  </div>
                );
              })}
            </div>

            {/* Center Hub ("Your Repo & Slack") */}
            <div className="flex justify-center sm:pointer-events-none sm:absolute sm:inset-0 sm:z-20 sm:items-center">
              <div
                style={
                  activeSpecialist
                    ? {
                        filter: `drop-shadow(0 18px 30px ${activeSpecialist.color}35)`,
                      }
                    : undefined
                }
                className="animate-float-slow w-[165px] transition-all duration-300 sm:w-[178px]"
              >
                <Image
                  src="/staffing/hub.webp"
                  alt="Your Repo & Slack — Direct Sync · PR Webhooks"
                  width={1149}
                  height={956}
                  className="h-auto w-full object-contain mix-blend-multiply drop-shadow-[0_14px_26px_rgba(15,23,42,0.12)] dark:mix-blend-normal"
                  priority
                />
              </div>
            </div>
          </div>
        </div>

        {/* Footer bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-light)] px-5 py-2.5 font-mono text-[10px] text-[var(--text-muted)] dark:border-[var(--border-dark)] dark:text-[var(--text-muted-light)]">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            4 Senior Specialists · 1 Unified Team · Zero Agency Middle-Layer
          </span>
          {activeSpecialist && (
            <span
              className="font-semibold"
              style={{ color: activeSpecialist.color }}
            >
              {activeSpecialist.title.split(" — ")[0]}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
