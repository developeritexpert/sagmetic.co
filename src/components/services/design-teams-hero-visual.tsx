"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export type DesignTeamsVisualVariant =
  | "staffing"
  | "dedicated-teams"
  | "white-label"
  | "technology-architecture"
  | "project-management";

function StaffingVisual() {
  const [activeIndex, setActiveIndex] = useState(0);
  const candidates = [
    { role: "Senior Full-Stack", stack: "Next.js · TypeScript", pr: "PR #418 merged", day: "Day 6" },
    { role: "Staff Backend", stack: "Go · Postgres · Kafka", pr: "PR #421 approved", day: "Day 8" },
    { role: "Cloud & DevOps", stack: "AWS · Terraform", pr: "CI deploy 4m → 1m", day: "Day 5" },
  ];

  useEffect(() => {
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % candidates.length);
    }, 2400);
    return () => clearInterval(id);
  }, [candidates.length]);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[var(--border-light)] bg-white p-6 shadow-sm dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
      <div className="flex items-center justify-between border-b border-[var(--border-light)] pb-3.5 dark:border-[var(--border-dark)]">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span className="font-mono text-[10px] font-semibold tracking-[.12em] text-[var(--text-primary)] uppercase dark:text-[var(--text-light)]">
            EMBEDDED ENGINEER FLOW
          </span>
        </div>
        <span className="font-mono text-[10px] text-[var(--accent)] font-semibold">
          US OVERLAP ACTIVE
        </span>
      </div>

      {/* Animated pipeline steps */}
      <div className="my-5 flex items-center justify-between gap-2">
        {["Technical Brief", "Lead Interview", "Your Repo"].map((step, idx) => (
          <div key={step} className="flex flex-1 items-center gap-2">
            <div className="flex flex-1 items-center justify-center rounded-lg border border-[var(--border-light)] bg-[var(--surface-hero)] px-2.5 py-2 text-center font-mono text-[10px] font-semibold text-[var(--text-primary)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] dark:text-[var(--text-light)]">
              {step}
            </div>
            {idx < 2 ? (
              <svg viewBox="0 0 28 12" className="h-3 w-6 shrink-0" aria-hidden="true">
                <line
                  x1="0"
                  y1="6"
                  x2="28"
                  y2="6"
                  stroke="var(--accent)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  className="animate-flow-dash"
                />
              </svg>
            ) : null}
          </div>
        ))}
      </div>

      {/* Cycling active match cards */}
      <div className="space-y-2.5">
        {candidates.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={item.role}
              className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 transition-all duration-500 ${
                isActive
                  ? "scale-[1.01] border-[var(--accent)]/45 bg-[var(--accent-soft)]/35 shadow-xs dark:bg-[var(--accent)]/10"
                  : "border-[var(--border-light)] bg-[#fafafa] opacity-70 dark:border-[var(--border-dark)] dark:bg-white/[0.02]"
              }`}
            >
              <div>
                <div className="font-sans text-[13px] font-semibold text-[var(--text-primary)] dark:text-[var(--text-light)]">
                  {item.role}
                </div>
                <div className="mt-0.5 font-mono text-[10px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                  {item.stack} · <span className="text-[var(--accent)]">{item.pr}</span>
                </div>
              </div>
              <span
                className={`rounded-full px-2.5 py-0.5 font-mono text-[9.5px] font-semibold ${
                  isActive
                    ? "bg-[var(--accent)] text-white"
                    : "border border-[var(--border-light)] bg-white text-[var(--text-muted)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]"
                }`}
              >
                {item.day}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function DedicatedTeamsVisual() {
  const [hovered, setHovered] = useState<string | null>(null);

  const cards = [
    {
      id: "sprint",
      src: "/dedicated-teams/sprint.webp",
      alt: "Sprint Progress 72%",
      posClass: "top-0 left-[34%] w-[34%] z-20",
      aspectClass: "aspect-[1562/958]",
      beam: "M 290 68 L 290 230",
      delay: "0.2s",
    },
    {
      id: "fullstack",
      src: "/dedicated-teams/fullstack.webp",
      alt: "Full-Stack Engineers",
      posClass: "top-[12%] left-[2%] w-[27%] z-20",
      aspectClass: "aspect-[1230/1386]",
      beam: "M 110 138 L 290 230",
      delay: "0.6s",
    },
    {
      id: "devops",
      src: "/dedicated-teams/devops.webp",
      alt: "DevOps: Build, Deploy, Scale",
      posClass: "top-[15%] right-[1%] w-[29%] z-20",
      aspectClass: "aspect-[1462/1360]",
      beam: "M 480 148 L 290 230",
      delay: "1.0s",
    },
    {
      id: "qa",
      src: "/dedicated-teams/qa.webp",
      alt: "QA Automation: Test, Validate, Ensure",
      posClass: "bottom-[17%] left-[0%] w-[29%] z-30",
      aspectClass: "aspect-[1462/1438]",
      beam: "M 100 318 L 290 230",
      delay: "0.4s",
    },
    {
      id: "cloud",
      src: "/dedicated-teams/cloud.webp",
      alt: "Cloud Engineers: Scale, Optimize, Monitor",
      posClass: "bottom-[13%] right-[2%] w-[31%] z-30",
      aspectClass: "aspect-[1546/1516]",
      beam: "M 476 324 L 290 230",
      delay: "0.8s",
    },
    {
      id: "deploy",
      src: "/dedicated-teams/deploy.webp",
      alt: "Deployment Successful",
      posClass: "bottom-0 left-[14%] w-[28%] z-40",
      aspectClass: "aspect-[1280/876]",
      beam: "M 176 410 L 290 230",
      delay: "1.2s",
    },
  ];

  return (
    <div className="relative mx-auto w-full max-w-[580px]">
      <div className="relative aspect-[580/480] w-full">
        {/* Soft Center Pedestal Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent)_12%,transparent),transparent_70%)] blur-xl"
        />

        {/* Center Tech Lead Card */}
        <div
          onMouseEnter={() => setHovered("tech-lead")}
          onMouseLeave={() => setHovered(null)}
          className={`absolute top-[48%] left-1/2 z-30 w-[34%] -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-300 ${
            hovered === "tech-lead"
              ? "z-50 -translate-y-[52%] scale-[1.09]"
              : hovered !== null
                ? "scale-[0.97]"
                : ""
          }`}
        >
          <div className="relative aspect-[1634/1566] w-full">
            <Image
              src="/dedicated-teams/tech-lead.webp"
              alt="Tech Lead: Architect, Guide, Deliver"
              fill
              priority
              sizes="220px"
              className="animate-float-slow object-contain drop-shadow-[0_18px_24px_rgba(15,23,42,0.12)] mix-blend-multiply dark:mix-blend-normal"
            />
          </div>
        </div>

        {/* 6 Orbiting 3D Glass Cards */}
        {cards.map((card) => {
          const isHovered = hovered === card.id;
          const isOtherHovered = hovered !== null && !isHovered;
          return (
            <div
              key={card.id}
              onMouseEnter={() => setHovered(card.id)}
              onMouseLeave={() => setHovered(null)}
              className={`absolute cursor-pointer transition-all duration-300 ${card.posClass} ${
                isHovered
                  ? "z-50 -translate-y-2.5 scale-[1.1]"
                  : isOtherHovered
                    ? "scale-[0.95] blur-[0.5px]"
                    : ""
              }`}
            >
              <div className={`relative w-full ${card.aspectClass}`}>
                <Image
                  src={card.src}
                  alt={card.alt}
                  fill
                  sizes="190px"
                  style={{ animationDelay: card.delay }}
                  className={`animate-float-slow object-contain mix-blend-multiply transition-all duration-300 dark:mix-blend-normal ${
                    isHovered
                      ? "drop-shadow-[0_22px_30px_rgba(15,23,42,0.18)]"
                      : "drop-shadow-[0_12px_18px_rgba(15,23,42,0.1)]"
                  }`}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function WhiteLabelVisual() {
  return (
    <div className="relative">
      <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_20px_50px_-14px_rgba(15,23,42,0.12),0_4px_14px_-4px_rgba(15,23,42,0.05)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
        {/* Top Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-light)]/80 bg-white px-4 py-2.5 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
          <div className="flex items-center gap-2">
            <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5 text-[var(--text-muted)]" aria-hidden="true">
              <circle cx="3.5" cy="8" r="1.75" stroke="currentColor" strokeWidth="1.2" />
              <circle cx="12.5" cy="4" r="1.75" stroke="currentColor" strokeWidth="1.2" />
              <circle cx="12.5" cy="12" r="1.75" stroke="currentColor" strokeWidth="1.2" />
              <path d="M5.2 7.2L10.8 4.8M5.2 8.8l5.6 2.4" stroke="currentColor" strokeWidth="1.2" />
            </svg>
            <span className="font-mono text-[10px] font-semibold tracking-[.12em] text-[var(--text-heading)] uppercase dark:text-[var(--text-light)]">
              INVISIBLE PARTNER STACK
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[9px] font-semibold text-emerald-700">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
              100% UNDER NDA
            </span>
            <span className="hidden rounded-md border border-[var(--border-light)] bg-[#fafafa] px-2 py-0.5 font-sans text-[9.5px] font-medium text-[var(--text-muted)] sm:inline-flex">
              View: Expanded Stack
            </span>
          </div>
        </div>

        {/* Inner 3D Stacked Layers */}
        <div
          className="space-y-0 p-4"
          style={{
            backgroundImage: "radial-gradient(rgba(15, 23, 42, 0.05) 1px, transparent 1px)",
            backgroundSize: "16px 16px",
          }}
        >
          {/* Layer 1: Client View Browser Card */}
          <div className="relative z-30 overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-[0_12px_28px_-8px_rgba(15,23,42,0.12)]">
            {/* Browser top chrome */}
            <div className="flex items-center justify-between border-b border-slate-200/70 bg-slate-50/90 px-3.5 py-1.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ef4444]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#eab308]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#22c55e]" />
              </div>
              <div className="rounded-md border border-slate-200/80 bg-white px-4 py-0.5 font-mono text-[9.5px] text-slate-500">
                app.youragency.com
              </div>
              <div className="w-8" aria-hidden="true" />
            </div>

            {/* Browser inner content */}
            <div className="grid grid-cols-[1.25fr_0.95fr] items-center gap-3 p-3.5 max-[520px]:grid-cols-1">
              <div>
                <div className="font-mono text-[9px] font-semibold tracking-[.12em] text-[var(--accent)] uppercase">
                  CLIENT VIEW
                </div>
                <div className="mt-1 font-sans text-[14px] font-semibold text-[var(--text-heading)]">
                  Your Agency Brand &amp; Domain
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {["Your Slack", "Your PMs", "Your Proposals"].map((pill) => (
                    <span
                      key={pill}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-sans text-[9.5px] font-medium text-slate-700"
                    >
                      {pill}
                    </span>
                  ))}
                </div>
                <div className="mt-2 font-sans text-[10px] text-[var(--text-muted)]">
                  100% your brand, zero Sagmetic footprint.
                </div>
              </div>

              {/* Mini Client Portal Preview */}
              <div className="rounded-lg border border-slate-200/90 bg-slate-50/70 p-2.5 shadow-2xs">
                <div className="flex items-center justify-between gap-1">
                  <div className="flex items-center gap-1.5">
                    <span className="h-4 w-4 rounded-full bg-indigo-500" />
                    <div>
                      <div className="font-sans text-[9px] font-semibold text-slate-800">
                        Agency Client
                      </div>
                      <div className="font-mono text-[7.5px] text-slate-400">
                        Client Portal
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-1.5 py-0.5 font-mono text-[7.5px] font-semibold text-emerald-700">
                    <span className="h-1 w-1 rounded-full bg-emerald-500" />
                    Live Portal
                  </span>
                </div>
                <div className="mt-2.5 flex items-center justify-between border-t border-slate-200/70 pt-2">
                  <div className="flex -space-x-1.5">
                    <span className="h-4 w-4 rounded-full border border-white bg-sky-500" />
                    <span className="h-4 w-4 rounded-full border border-white bg-emerald-500" />
                    <span className="h-4 w-4 rounded-full border border-white bg-amber-500" />
                  </div>
                  <span className="rounded bg-blue-600 px-1.5 py-0.5 font-mono text-[7.5px] font-semibold text-white">
                    Private-label
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Connector 1 -> 2 */}
          <div className="relative z-40 -mt-1 -mb-4 flex flex-col items-center">
            <div className="relative h-5 w-px bg-emerald-400/75">
              <span className="animate-packet-flow absolute -left-[2.5px] top-0 h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </div>
            <div className="flex h-7 w-7 items-center justify-center rounded-full border border-emerald-300 bg-white text-emerald-600 shadow-[0_4px_12px_rgba(16,185,129,0.25)]">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" className="h-3.5 w-3.5" aria-hidden="true">
                <rect x="3.5" y="7" width="9" height="6" rx="1.5" />
                <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" />
              </svg>
            </div>
          </div>

          {/* Layer 2: 3D Isometric Slab — Emerald Shield Layer (Top Trapezoid Face + Front Face) */}
          <div className="relative z-20">
            {/* Top 3D sloped roof */}
            <div
              aria-hidden="true"
              className="mx-auto h-4 w-full border-x border-t border-dashed border-emerald-300/90 bg-gradient-to-b from-emerald-100/80 to-emerald-50/90"
              style={{
                clipPath: "polygon(5% 0%, 95% 0%, 100% 100%, 0% 100%)",
              }}
            />
            {/* Front vertical face */}
            <div className="rounded-b-xl border border-t-0 border-dashed border-emerald-300/90 bg-gradient-to-b from-emerald-50/95 to-emerald-50/75 px-4 pt-2 pb-3 shadow-[0_12px_24px_-10px_rgba(16,185,129,0.22)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[9px] font-semibold tracking-[.12em] text-emerald-700 uppercase">
                  SHIELD LAYER
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-white/90 px-2.5 py-0.5 font-mono text-[8.5px] font-semibold text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Legally Enforced Perimeter
                </span>
              </div>
              <div className="mt-1 font-sans text-[13.5px] font-semibold text-[var(--text-heading)]">
                Strict Mutual NDA &amp; Non-Solicit
              </div>
              <div className="mt-0.5 font-sans text-[10.5px] text-emerald-900/75">
                Zero Sagmetic attribution anywhere · Non-solicitation protection · Ironclad client privacy.
              </div>
            </div>
          </div>

          {/* Connector 2 -> 3 */}
          <div className="relative z-30 -my-3 flex flex-col items-center" aria-hidden="true">
            <div className="relative h-6 w-px bg-slate-400/75">
              <span className="animate-packet-flow absolute -left-[2.5px] top-0 h-1.5 w-1.5 rounded-full bg-white shadow-xs" />
            </div>
            <span className="h-2 w-2 rounded-full border border-slate-500 bg-slate-200" />
          </div>

          {/* Layer 3: 3D Isometric Slab — Deep Slate Delivery Engine (Top Trapezoid Face + Front Face) */}
          <div className="relative z-10">
            {/* Top 3D sloped roof */}
            <div
              aria-hidden="true"
              className="mx-auto h-4 w-full bg-gradient-to-b from-[#334155] to-[#263244]"
              style={{
                clipPath: "polygon(5% 0%, 95% 0%, 100% 100%, 0% 100%)",
              }}
            />
            {/* Front vertical face */}
            <div className="rounded-b-xl border-x border-b border-slate-800 bg-gradient-to-b from-[#172030] to-[#0f172a] px-4 pt-2.5 pb-3 text-white shadow-[0_18px_36px_-10px_rgba(15,23,42,0.5)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[9px] font-semibold tracking-[.12em] text-slate-400 uppercase">
                  DELIVERY ENGINE
                </span>
                <div className="flex flex-wrap items-center gap-1">
                  {["Next.js", "Mobile", "SaaS", "AI", "QA"].map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-slate-700 bg-slate-800/90 px-1.5 py-0.5 font-mono text-[8.5px] font-medium text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-1.5 font-sans text-[14px] font-semibold text-white">
                Senior Engineering Pod
              </div>
              <div className="mt-0.5 font-sans text-[10.5px] text-slate-300">
                Dedicated Tech Lead · Senior Full-Time Engineers · Continuous CI/CD &amp; Delivery
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TechnologyArchitectureVisual() {
  const layers = [
    {
      num: "01",
      title: "EDGE & API GATEWAY",
      badge: "Ingress & Edge Security",
      badgeClass: "border-blue-200 bg-blue-50 text-blue-700",
      numClass: "text-blue-600",
      specs: ["SAML / OIDC", "Rate Limit", "OpenAPI Router"],
    },
    {
      num: "02",
      title: "DOMAIN & EVENT CORE",
      badge: "Async Event Mesh",
      badgeClass: "border-emerald-200 bg-emerald-50 text-emerald-700",
      numClass: "text-emerald-600",
      specs: ["Typed Services", "Idempotent Queues", "Event Bus"],
    },
    {
      num: "03",
      title: "DATA & MULTI-TENANCY",
      badge: "Tenant Isolation & Persistence",
      badgeClass: "border-violet-200 bg-violet-50 text-violet-700",
      numClass: "text-violet-600",
      specs: ["Postgres RLS", "Audit Log", "Redis Cache"],
    },
    {
      num: "04",
      title: "CLOUD & OBSERVABILITY",
      badge: "IaC & Monitoring",
      badgeClass: "border-amber-200 bg-amber-50 text-amber-800",
      numClass: "text-amber-600",
      specs: ["Terraform IaC", "OpenTelemetry", "Multi-Cloud"],
    },
  ];

  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_20px_50px_-14px_rgba(15,23,42,0.12),0_4px_14px_-4px_rgba(15,23,42,0.05)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(15,23,42,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.035) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    >
      {/* Blueprint Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 bg-white/95 px-5 py-3 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
        <div>
          <div className="font-mono text-[10.5px] font-semibold tracking-[.1em] text-[var(--text-heading)] uppercase dark:text-[var(--text-light)]">
            SYSTEM BLUEPRINT LAYERS
          </div>
          <div className="mt-0.5 font-mono text-[9px] text-[var(--text-muted)]">
            Blueprint Spec v2.4 · System Topology
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[9px] font-semibold text-slate-700">
          <span className="text-[var(--accent)]">✦</span>
          ZERO VENDOR LOCK-IN
        </span>
      </div>

      {/* Isometric Blueprint Canvas + Callouts */}
      <div className="relative grid grid-cols-[1fr_1.35fr_1fr] items-center gap-2 px-4 py-4 max-[580px]:grid-cols-1">
        {/* Left Layer Labels */}
        <div className="flex h-full flex-col justify-between py-4 max-[580px]:hidden">
          {layers.map((layer) => (
            <div key={layer.num} className="flex items-center gap-1.5">
              <span className={`font-mono text-[9.5px] font-bold ${layer.numClass}`}>
                {layer.num}
              </span>
              <span className="text-slate-300">|</span>
              <span className="font-mono text-[8.5px] font-semibold tracking-[.06em] text-slate-600 uppercase">
                {layer.title}
              </span>
            </div>
          ))}
        </div>

        {/* Center Animated Isometric 3D SVG Stack */}
        <div className="relative flex items-center justify-center">
          <svg
            viewBox="0 0 260 360"
            className="h-auto w-full max-w-[260px] overflow-visible"
            aria-label="Animated 4-layer isometric technology architecture blueprint"
          >
            {/* Vertical Connecting Pipes (behind/between plates) */}
            <g strokeWidth="1.25" strokeDasharray="3 3" className="animate-flow-dash">
              <line x1="95" y1="78" x2="95" y2="300" stroke="#64748b" strokeOpacity="0.45" />
              <line x1="130" y1="95" x2="130" y2="318" stroke="#dc2626" strokeOpacity="0.55" />
              <line x1="165" y1="78" x2="165" y2="300" stroke="#64748b" strokeOpacity="0.45" />
            </g>

            {/* Layer 04: Cloud & Observability (Amber) */}
            <g className="animate-float-slow" style={{ animationDelay: "1.2s" }}>
              {/* 3D Slab Thickness */}
              <polygon points="35,286 130,334 225,286 225,294 130,342 35,294" fill="#fde68a" stroke="#d97706" strokeWidth="1" />
              {/* Top Isometric Diamond */}
              <polygon points="130,238 225,286 130,334 35,286" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.25" />
              {/* Inner Cloud & Telemetry Nodes */}
              <ellipse cx="130" cy="282" rx="22" ry="11" fill="#fef3c7" stroke="#d97706" strokeWidth="1" />
              <circle cx="92" cy="286" r="6" fill="#ffffff" stroke="#d97706" strokeWidth="1" />
              <circle cx="168" cy="286" r="6" fill="#ffffff" stroke="#d97706" strokeWidth="1" />
              <circle cx="130" cy="306" r="5" fill="#f59e0b" fillOpacity="0.3" stroke="#d97706" strokeWidth="1" />
            </g>

            {/* Layer 03: Data & Multi-Tenancy (Violet) */}
            <g className="animate-float-slow" style={{ animationDelay: "0.8s" }}>
              <polygon points="35,208 130,256 225,208 225,216 130,264 35,216" fill="#ddd6fe" stroke="#7c3aed" strokeWidth="1" />
              <polygon points="130,160 225,208 130,256 35,208" fill="#f5f3ff" stroke="#8b5cf6" strokeWidth="1.25" />
              {/* Database Cylinders */}
              <g fill="#ede9fe" stroke="#7c3aed" strokeWidth="1">
                <ellipse cx="105" cy="202" rx="9" ry="4.5" />
                <path d="M96 202v10c0 2.5 4 4.5 9 4.5s9-2 9-4.5v-10" />
                <ellipse cx="130" cy="214" rx="9" ry="4.5" />
                <path d="M121 214v10c0 2.5 4 4.5 9 4.5s9-2 9-4.5v-10" />
                <ellipse cx="155" cy="202" rx="9" ry="4.5" />
                <path d="M146 202v10c0 2.5 4 4.5 9 4.5s9-2 9-4.5v-10" />
              </g>
            </g>

            {/* Layer 02: Domain & Event Core (Emerald) */}
            <g className="animate-float-slow" style={{ animationDelay: "0.4s" }}>
              <polygon points="35,130 130,178 225,130 225,138 130,186 35,138" fill="#a7f3d0" stroke="#059669" strokeWidth="1" />
              <polygon points="130,82 225,130 130,178 35,130" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.25" />
              {/* Service Mesh & Event Bus */}
              <polygon points="130,114 152,125 130,136 108,125" fill="#d1fae5" stroke="#059669" strokeWidth="1" />
              <line x1="86" y1="130" x2="174" y2="130" stroke="#10b981" strokeWidth="1.2" strokeDasharray="3 2" className="animate-flow-dash" />
              <circle cx="86" cy="130" r="5" fill="#ffffff" stroke="#059669" strokeWidth="1" />
              <circle cx="174" cy="130" r="5" fill="#ffffff" stroke="#059669" strokeWidth="1" />
            </g>

            {/* Layer 01: Edge & API Gateway (Blue) */}
            <g className="animate-float-slow">
              <polygon points="35,52 130,100 225,52 225,60 130,108 35,60" fill="#bfdbfe" stroke="#2563eb" strokeWidth="1" />
              <polygon points="130,4 225,52 130,100 35,52" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.25" />
              {/* Edge Shield & Gateway */}
              <path d="M130 24l12 5v8c0 7-5 12-12 14-7-2-12-7-12-14v-8l12-5z" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.1" />
              <circle cx="92" cy="52" r="4.5" fill="#3b82f6" fillOpacity="0.25" stroke="#2563eb" strokeWidth="1" />
              <circle cx="168" cy="52" r="4.5" fill="#3b82f6" fillOpacity="0.25" stroke="#2563eb" strokeWidth="1" />
            </g>

            {/* Animated Signal Packets Traveling Down the Central Bus */}
            <circle r="3" fill="#dc2626">
              <animateMotion dur="2.6s" repeatCount="indefinite" path="M130 70 L130 305" />
            </circle>
            <circle r="2.5" fill="#3b82f6">
              <animateMotion dur="2.6s" begin="0.9s" repeatCount="indefinite" path="M95 70 L95 290" />
            </circle>
            <circle r="2.5" fill="#10b981">
              <animateMotion dur="2.6s" begin="1.7s" repeatCount="indefinite" path="M165 70 L165 290" />
            </circle>
          </svg>
        </div>

        {/* Right Spec Badges */}
        <div className="flex h-full flex-col justify-between gap-2 py-3">
          {layers.map((layer) => (
            <div key={layer.num} className="flex flex-col items-start">
              <span
                className={`rounded-md border px-2 py-0.5 font-sans text-[9.5px] font-semibold shadow-2xs ${layer.badgeClass}`}
              >
                {layer.badge}
              </span>
              <div className="mt-1 flex flex-wrap gap-1">
                {layer.specs.map((spec) => (
                  <span
                    key={spec}
                    className="rounded border border-slate-200/80 bg-white/95 px-1.5 py-0.5 font-mono text-[8.5px] text-slate-600"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectManagementVisual() {
  const [step, setStep] = useState(0);
  const milestones = [
    { label: "Acceptance Criteria & Scope Lock", pct: "100%", done: true },
    { label: "Backend & API Vertical Slice", pct: "100%", done: true },
    { label: "Bi-Weekly Staging URL Demo", pct: "Active", done: false },
    { label: "Cutover Runbook & QA Sign-Off", pct: "Queued", done: false },
  ];

  useEffect(() => {
    const id = setInterval(() => {
      setStep((prev) => (prev + 1) % milestones.length);
    }, 2000);
    return () => clearInterval(id);
  }, [milestones.length]);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[var(--border-light)] bg-white p-6 shadow-sm dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
      <div className="flex items-center justify-between border-b border-[var(--border-light)] pb-3.5 dark:border-[var(--border-dark)]">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
          </span>
          <span className="font-mono text-[10px] font-semibold tracking-[.12em] text-[var(--text-primary)] uppercase dark:text-[var(--text-light)]">
            AUDITABLE SPRINT CADENCE
          </span>
        </div>
        <span className="font-mono text-[10px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
          Linear · GitHub
        </span>
      </div>

      {/* Animated sprint progress bar */}
      <div className="mt-5">
        <div className="flex items-center justify-between font-mono text-[10px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
          <span>SPRINT DELIVERY HEALTH</span>
          <span className="font-semibold text-emerald-600 dark:text-emerald-400">ON TRACK</span>
        </div>
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[var(--surface-hero)] dark:bg-[var(--surface-dark)]">
          <div className="h-full w-3/4 animate-pulse rounded-full bg-[var(--accent)]" />
        </div>
      </div>

      <div className="mt-5 space-y-2.5">
        {milestones.map((item, idx) => {
          const isFocused = idx === step;
          return (
            <div
              key={item.label}
              className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 transition-all duration-300 ${
                isFocused
                  ? "border-[var(--accent)]/45 bg-[var(--accent-soft)]/35 dark:bg-[var(--accent)]/10"
                  : "border-[var(--border-light)] bg-[#fafafa] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold ${
                    item.done
                      ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                      : isFocused
                        ? "bg-[var(--accent)] text-white"
                        : "border border-[var(--border-light)] text-[var(--text-muted)] dark:border-[var(--border-dark)]"
                  }`}
                >
                  {item.done ? "✓" : idx + 1}
                </span>
                <span className="font-sans text-[12.5px] font-semibold text-[var(--text-primary)] dark:text-[var(--text-light)]">
                  {item.label}
                </span>
              </div>
              <span className="font-mono text-[10px] font-semibold text-[var(--accent)]">
                {item.pct}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function DesignTeamsHeroVisual({
  variant,
}: {
  variant: DesignTeamsVisualVariant;
}) {
  return (
    <div className="relative w-full">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-3xl bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,color-mix(in_srgb,var(--accent)_11%,transparent),transparent_75%)] blur-xl"
      />
      <div className="relative">
        {variant === "staffing" ? (
          <StaffingVisual />
        ) : variant === "dedicated-teams" ? (
          <DedicatedTeamsVisual />
        ) : variant === "white-label" ? (
          <WhiteLabelVisual />
        ) : variant === "technology-architecture" ? (
          <TechnologyArchitectureVisual />
        ) : (
          <ProjectManagementVisual />
        )}
      </div>
    </div>
  );
}
