"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { CommercialIndustryConfig } from "./commercial-industry-data";

export function CommercialIndustryPage({
  config,
}: {
  config: CommercialIndustryConfig;
}) {
  const [activeStage, setActiveStage] = useState<number>(-1);
  const [isSimulating, setIsSimulating] = useState(false);
  const [hasSimulated, setHasSimulated] = useState(false);
  const [consoleLines, setConsoleLines] = useState<string[]>([
    config.consoleIdle,
  ]);
  const [activeModeIdx, setActiveModeIdx] = useState(0);

  const activeMode = config.modes[activeModeIdx] ?? config.modes[0];

  useEffect(() => {
    if (!isSimulating) return;

    const timers: number[] = [];
    const resetTimer = window.setTimeout(() => {
      setConsoleLines([]);
      setActiveStage(0);
      setHasSimulated(true);
    }, 0);
    timers.push(resetTimer);

    config.consoleActive.forEach((line, idx) => {
      const t = window.setTimeout(() => {
        setActiveStage(idx);
        setConsoleLines((prev) => [...prev, line]);
        if (idx === config.consoleActive.length - 1) {
          const endTimer = window.setTimeout(() => {
            setIsSimulating(false);
          }, 900);
          timers.push(endTimer);
        }
      }, idx * 520);
      timers.push(t);
    });

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [isSimulating, config.consoleActive]);

  return (
    <>
      {/* 1. HERO SECTION */}
      {config.heroImage && config.heroVariant === "editorial" ? (
        <section className="relative overflow-hidden border-b border-[var(--border-light)] bg-[#FAF9F7] pt-14 pb-12 lg:pt-20 lg:pb-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 75% 55% at 50% 0%, rgba(220, 46, 39, 0.12), transparent 72%), radial-gradient(ellipse 45% 45% at 15% 25%, rgba(220, 46, 39, 0.06), transparent 70%), radial-gradient(ellipse 45% 45% at 85% 20%, rgba(15, 23, 42, 0.05), transparent 70%), linear-gradient(to right, rgba(9,9,11,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(9,9,11,0.045) 1px, transparent 1px)",
              backgroundSize: "100% 100%, 100% 100%, 100% 100%, 48px 48px, 48px 48px",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 left-1/2 h-80 w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(220,46,39,0.14),rgba(220,46,39,0.04)_55%,transparent_75%)] blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/[0.035] to-transparent"
          />

          {/* Full-Width Sweeping Architectural Waves */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 420"
            preserveAspectRatio="none"
            fill="none"
            className="pointer-events-none absolute inset-x-0 top-6 h-[380px] w-full"
          >
            <path
              d="M -40 290 C 240 160, 460 95, 720 175 C 980 255, 1210 140, 1480 65"
              stroke="#DC2E27"
              strokeOpacity="0.22"
              strokeWidth="1.5"
            />
            <path
              d="M -40 360 C 260 270, 520 380, 820 285 C 1090 200, 1280 140, 1480 105"
              stroke="#DC2E27"
              strokeOpacity="0.14"
              strokeWidth="1.35"
            />
            <circle cx="180" cy="212" r="4" fill="#DC2E27" fillOpacity="0.35" />
            <circle cx="340" cy="155" r="3.5" fill="#DC2E27" fillOpacity="0.28" />
            <circle cx="1110" cy="186" r="4" fill="#DC2E27" fillOpacity="0.35" />
            <circle cx="1290" cy="118" r="3.5" fill="#DC2E27" fillOpacity="0.28" />
          </svg>

          <div className="relative z-10 w-full px-4 sm:px-8 lg:px-12">
            {/* Centered Editorial Header */}
            <div className="mx-auto max-w-4xl text-center">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-200 bg-[#FEF2F2] px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--accent)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                <span>{config.eyebrow}</span>
              </div>

              <h1 className="text-4xl font-extrabold leading-[1.03] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[62px]">
                {config.titlePrefix}
                <span className="text-[var(--accent)]">{config.titleHighlight}</span>.
              </h1>

              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                {config.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <Link
                  href={`/contact?topic=${config.topic}`}
                  className="inline-flex min-h-11 items-center justify-center rounded-[6px] bg-[var(--accent)] px-6 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
                >
                  {config.primaryCta} &rarr;
                </Link>
                <a
                  href="#workloads"
                  className="inline-flex min-h-11 items-center justify-center rounded-[6px] border border-[var(--border-light)] bg-white px-6 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[#F3F3F1]"
                >
                  {config.secondaryCta}
                </a>
              </div>
            </div>

            {/* Full-Width Showcase Image Below */}
            <div className="mt-10 overflow-hidden rounded-2xl border border-[#E4E4E2] bg-white shadow-md">
              <div className="relative h-[340px] w-full sm:h-[440px] lg:h-[520px]">
                <Image
                  src={config.heroImage.src}
                  alt={config.heroImage.alt}
                  fill
                  priority
                  sizes="100vw"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
                <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-full border border-white/25 bg-black/65 px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                    {config.badge} &bull; {isSimulating ? "Tracing..." : config.visualizerStatus}
                  </span>
                  <button
                    type="button"
                    disabled={isSimulating}
                    onClick={() => setIsSimulating(true)}
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-1.5 font-mono text-[11px] font-semibold text-white shadow-md transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60"
                  >
                    <span>&#9654;</span>
                    <span>{isSimulating ? "Running..." : config.simulateLabel}</span>
                  </button>
                </div>
              </div>

              {hasSimulated && (
                <div className="border-t border-zinc-800 bg-[#09090B] px-5 py-3 font-mono text-[11px] leading-relaxed text-zinc-200">
                  {consoleLines.map((line, i) => (
                    <div
                      key={`${line}-${i}`}
                      className={line.startsWith("//") ? "text-zinc-400" : "text-emerald-400"}
                    >
                      {line}
                    </div>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-2 divide-x divide-y divide-[#E4E4E2] border-t border-[#E4E4E2] bg-white font-mono sm:grid-cols-4 sm:divide-y-0">
                {config.telemetry.map((t) => (
                  <div key={t.label} className="px-5 py-4">
                    <div className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      {t.label}
                    </div>
                    <div className={`mt-0.5 text-sm font-bold ${t.accent ? "text-[var(--accent)]" : "text-[var(--text-primary)]"}`}>
                      {t.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="relative overflow-hidden border-b border-[var(--border-light)] bg-[#FAF9F7] py-12 lg:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 70% 60% at 80% 10%, rgba(220, 38, 38, 0.09), transparent 70%), radial-gradient(rgba(9, 9, 11, 0.07) 1px, transparent 1px)",
            backgroundSize: "100% 100%, 24px 24px",
          }}
        />

        <div
          className={`relative z-10 ${
            config.heroImage
              ? "w-full px-4 sm:px-8 lg:px-12"
              : "mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]"
          }`}
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy */}
            <div className={config.heroImage ? "lg:col-span-4" : "lg:col-span-6"}>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-200 bg-[#FEF2F2] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--accent)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                <span>{config.eyebrow}</span>
              </div>

              <h1 className="text-4xl font-extrabold leading-[1.03] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[54px]">
                {config.titlePrefix}
                <span className="text-[var(--accent)]">
                  {config.titleHighlight}
                </span>
                .
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                {config.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href={`/contact?topic=${config.topic}`}
                  className="inline-flex min-h-11 items-center justify-center rounded-[6px] bg-[var(--accent)] px-6 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
                >
                  {config.primaryCta} &rarr;
                </Link>
                <a
                  href="#workloads"
                  className="inline-flex min-h-11 items-center justify-center rounded-[6px] border border-[var(--border-light)] bg-white px-6 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[#F3F3F1]"
                >
                  {config.secondaryCta}
                </a>
              </div>
            </div>

            {/* Right Interactive Pipeline Visualizer or Full-Bleed Hero Image */}
            {config.heroImage ? (
              <div className="lg:col-span-8">
                <div className="relative h-[420px] w-full overflow-hidden rounded-2xl border border-[#E4E4E2] bg-[#09090B] shadow-lg sm:h-[520px] lg:h-[620px]">
                  <Image
                    src={config.heroImage.src}
                    alt={config.heroImage.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className="object-cover"
                  />

                  {/* Top Floating Bar */}
                  <div className="absolute inset-x-4 top-4 flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/65 px-3.5 py-1.5 backdrop-blur-md">
                      <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                        {config.badge} &bull; {isSimulating ? "Tracing..." : config.visualizerStatus}
                      </span>
                    </div>

                    <button
                      type="button"
                      disabled={isSimulating}
                      onClick={() => setIsSimulating(true)}
                      className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[var(--accent)] px-4 py-1.5 font-mono text-[11px] font-semibold text-white shadow-md transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60"
                    >
                      <span>&#9654;</span>
                      <span>
                        {isSimulating ? "Running..." : config.simulateLabel}
                      </span>
                    </button>
                  </div>

                  {/* Bottom Gradient Scrim + Telemetry + Optional Live Trace */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-black/85 via-black/45 to-transparent" />

                  <div className="absolute inset-x-3 bottom-3 space-y-2.5">
                    {hasSimulated && (
                      <div className="max-h-24 overflow-y-auto rounded-xl border border-white/15 bg-black/80 p-3 font-mono text-[11px] leading-relaxed text-zinc-200 backdrop-blur-md">
                        {consoleLines.map((line, i) => (
                          <div
                            key={`${line}-${i}`}
                            className={
                              line.startsWith("//")
                                ? "text-zinc-400"
                                : "text-emerald-400"
                            }
                          >
                            {line}
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {config.telemetry.map((t) => (
                        <div
                          key={t.label}
                          className="rounded-xl border border-white/20 bg-black/60 px-3.5 py-2.5 font-mono backdrop-blur-md"
                        >
                          <div className="text-[9.5px] uppercase tracking-wider text-zinc-300">
                            {t.label}
                          </div>
                          <div
                            className={`mt-0.5 text-sm font-bold ${
                              t.accent ? "text-[#ff8a84]" : "text-white"
                            }`}
                          >
                            {t.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-2xl border border-[#E4E4E2] bg-white shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4E4E2] px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                      <span className="font-mono text-xs font-bold text-[#09090B]">
                        {config.visualizerTitle}
                      </span>
                    </div>
                    <span className="rounded bg-[#FAF9F7] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)] ring-1 ring-[#E4E4E2]">
                      {isSimulating ? "Tracing Flow..." : config.visualizerStatus}
                    </span>
                  </div>

                  {/* 4 Telemetry Cells */}
                  <div className="grid grid-cols-2 divide-x divide-y divide-[#E4E4E2] border-b border-[#E4E4E2] font-mono sm:grid-cols-4 sm:divide-y-0">
                    {config.telemetry.map((t) => (
                      <div key={t.label} className="p-3.5">
                        <div className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                          {t.label}
                        </div>
                        <div
                          className={`mt-0.5 text-sm font-bold ${
                            t.accent
                              ? "text-[var(--accent)]"
                              : "text-[var(--text-primary)]"
                          }`}
                        >
                          {t.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* 4 Sequential Nodes */}
                  <div className="space-y-2.5 bg-[#FAF9F7] p-5">
                    {config.flowNodes.map((node, idx) => {
                      const isActive = activeStage === idx;
                      const isPassed = activeStage > idx;
                      return (
                        <div
                          key={node.title}
                          className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 transition-all duration-200 ${
                            isActive
                              ? "-translate-y-0.5 border-[var(--accent)] bg-[#FEF2F2] shadow-[0_0_0_3px_rgba(220,38,38,0.12)]"
                              : isPassed
                                ? "border-emerald-300 bg-white"
                                : "border-[#E4E4E2] bg-white"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span
                              className={`h-2.5 w-2.5 shrink-0 rounded-full transition-colors ${
                                isActive
                                  ? "bg-[var(--accent)]"
                                  : isPassed
                                    ? "bg-emerald-500"
                                    : "bg-zinc-300"
                              }`}
                            />
                            <div>
                              <div className="text-xs font-bold text-[#09090B] sm:text-sm">
                                {node.title}
                              </div>
                              <div className="font-mono text-[10px] text-[var(--text-secondary)]">
                                {node.subtitle}
                              </div>
                            </div>
                          </div>
                          <span className="hidden rounded border border-[#E4E4E2] bg-[#FAF9F7] px-2 py-0.5 font-mono text-[9.5px] font-semibold text-[var(--text-muted)] sm:inline">
                            {node.badge}
                          </span>
                        </div>
                      );
                    })}

                    {/* Dark Console */}
                    <div className="mt-3 h-24 overflow-y-auto rounded-xl border border-zinc-800 bg-[#09090B] p-3 font-mono text-[11px] leading-relaxed text-zinc-300">
                      {consoleLines.map((line, i) => (
                        <div
                          key={`${line}-${i}`}
                          className={
                            line.startsWith("//")
                              ? "text-zinc-500"
                              : "text-emerald-400"
                          }
                        >
                          {line}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E4E4E2] bg-white px-5 py-3.5">
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      {config.badge} &bull; Production Blueprint
                    </span>
                    <button
                      type="button"
                      disabled={isSimulating}
                      onClick={() => setIsSimulating(true)}
                      className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 font-mono text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60"
                    >
                      <span>&#9654;</span>
                      <span>
                        {isSimulating ? "Running..." : config.simulateLabel}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
      )}

      {/* 2. LEGACY 4-COLUMN STATS BAR */}
      <ServiceStatsBar stats={config.stats} />

      {/* 3. INTERACTIVE WORKLOAD & CODE SWITCHER */}
      <section
        id="workloads"
        className="border-b border-[#E4E4E2] bg-[#F8F8F7] py-16 lg:py-24"
      >
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                {config.modesEyebrow}
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                {config.modesHeading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {config.modesDesc}
              </p>
            </div>

            <div className="inline-flex flex-wrap gap-1 rounded-full border border-[#E4E4E2] bg-white p-1">
              {config.modes.map((mode, idx) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setActiveModeIdx(idx)}
                  className={`rounded-full px-3.5 py-2 font-mono text-xs font-semibold transition-colors ${
                    activeModeIdx === idx
                      ? "bg-[var(--accent)] text-white"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E4E4E2] bg-white p-6 shadow-2xs sm:p-10">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              {/* Left: 4 Animated Bars + Recommendation */}
              <div className="space-y-6 lg:col-span-6">
                <div className="space-y-4 font-mono text-xs">
                  {activeMode.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="mb-1.5 flex justify-between gap-2">
                        <span className="uppercase tracking-wider text-[var(--text-muted)]">
                          {m.label}
                        </span>
                        <span
                          className={`font-bold ${
                            m.accent
                              ? "text-[var(--accent)]"
                              : "text-[var(--text-primary)]"
                          }`}
                        >
                          {m.value}
                        </span>
                      </div>
                      <div className="h-3 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            m.accent ? "bg-[var(--accent)]" : "bg-[#09090B]"
                          }`}
                          style={{ width: m.pct }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-[#E4E4E2] bg-[#FAF9F7] p-5">
                  <div className="mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--accent)]">
                    WHEN TO CHOOSE THIS ARCHITECTURE
                  </div>
                  <h3 className="text-lg font-extrabold text-[var(--text-primary)]">
                    {activeMode.recTitle}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {activeMode.recDesc}
                  </p>
                </div>
              </div>

              {/* Right: Solution Blueprint & Deliverables (No Code) */}
              <div className="flex flex-col justify-between rounded-xl border border-[#E4E4E2] bg-[#FAF9F7] p-6 lg:col-span-6 sm:p-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4E4E2] pb-4">
                    <span className="rounded-full border border-red-200 bg-[#FEF2F2] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--accent)]">
                      {activeMode.outcomeBadge}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-[var(--text-muted)]">
                      {activeMode.timeline}
                    </span>
                  </div>

                  <div className="mt-5 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--text-muted)]">
                    KEY DELIVERABLES INCLUDED
                  </div>

                  <ul className="mt-3.5 space-y-3">
                    {activeMode.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 rounded-xl border border-[#E4E4E2] bg-white px-4 py-3 text-xs font-semibold text-[var(--text-primary)] sm:text-sm"
                      >
                        <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E4E4E2] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {activeMode.stackTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-[#E4E4E2] bg-white px-2.5 py-1 font-mono text-[10px] font-semibold text-[var(--text-secondary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/contact?topic=${config.topic}`}
                    className="font-mono text-xs font-semibold text-[var(--accent)] hover:underline"
                  >
                    Scope this track &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 3-COLUMN CAPABILITY MATRIX */}
      <section className="border-b border-[#E4E4E2] bg-white py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              {config.matrixEyebrow}
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              {config.matrixHeading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {config.matrixDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#E4E4E2] overflow-hidden rounded-2xl border border-[#E4E4E2] bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
            {config.matrixColumns.map((col) => (
              <div
                key={col.title}
                className={`flex flex-col justify-between p-7 ${
                  col.featured
                    ? "border-t-4 border-t-[var(--accent)] bg-[#FAF9F7]"
                    : "bg-white"
                }`}
              >
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[11px] font-semibold uppercase tracking-wider ${
                        col.featured
                          ? "text-[var(--accent)]"
                          : "text-[var(--text-muted)]"
                      }`}
                    >
                      {col.eyebrow}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase ${
                        col.featured
                          ? "bg-[var(--accent)] text-white"
                          : "border border-[#E4E4E2] bg-[#F3F3F1] text-[var(--text-primary)]"
                      }`}
                    >
                      {col.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-extrabold tracking-tight text-[var(--text-primary)]">
                    {col.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {col.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5 font-mono text-[10px]">
                    {col.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-[#E4E4E2] bg-white px-2 py-1 text-[var(--text-primary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 space-y-3 font-mono text-[11px]">
                    {col.bars.map((b) => (
                      <div key={b.label}>
                        <div className="mb-1 flex justify-between text-[var(--text-muted)]">
                          <span>{b.label}</span>
                          <span
                            className={`font-semibold ${
                              b.accent
                                ? "text-[var(--accent)]"
                                : "text-[var(--text-primary)]"
                            }`}
                          >
                            {b.pct}
                          </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F8F8F7]">
                          <div
                            className={`h-full rounded-full ${
                              b.accent ? "bg-[var(--accent)]" : "bg-[#09090B]"
                            }`}
                            style={{ width: b.pct }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex justify-between border-t border-[#E4E4E2] pt-4 font-mono text-xs text-[var(--text-muted)]">
                  <span>{col.footerLabel}</span>
                  <span className="font-semibold text-[var(--text-primary)]">
                    {col.footerValue}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. 2x2 SCALE & GOVERNANCE GRID */}
      <section className="border-b border-[#E4E4E2] bg-[#FAF9F7] py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              {config.scaleEyebrow}
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              {config.scaleHeading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {config.scaleDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#E4E4E2] bg-white md:grid-cols-2">
            {config.scaleCards.map((card, idx) => (
              <div
                key={card.num}
                className={`p-7 transition-colors hover:bg-[#FAF9F7]/70 sm:p-9 ${
                  idx < 2 ? "border-b border-[#E4E4E2]" : ""
                } ${idx === 2 ? "border-b border-[#E4E4E2] md:border-b-0" : ""} ${
                  idx % 2 === 0 ? "md:border-r md:border-[#E4E4E2]" : ""
                }`}
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[var(--accent)]">
                    {card.num}
                  </span>
                  <span
                    className={`rounded px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                      card.highlight
                        ? "border border-red-200 bg-[#FEF2F2] text-[var(--accent)]"
                        : "border border-[#E4E4E2] bg-[#F3F3F1] text-[var(--text-muted)]"
                    }`}
                  >
                    {card.badge}
                  </span>
                </div>
                <h3 className="text-xl font-extrabold text-[var(--text-primary)]">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. LEGACY FAQ */}
      <FaqAccordionSection
        faq={{
          eyebrow: config.faqEyebrow,
          heading: config.faqHeading,
          description: config.faqDesc,
          items: config.faqs,
        }}
      />

      {/* 7. LEGACY BOTTOM CTA */}
      <BottomCtaSection bottomCta={config.bottomCta} />
    </>
  );
}
