"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export interface PipelineTelemetryCell {
  label: string;
  value: string;
  accent?: boolean;
}

export interface PipelineFlowNode {
  title: string;
  subtitle: string;
  badge: string;
}

export interface InteractivePipelineHeroConfig {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  highlights?: string[];
  heroImage?: { src: string; alt: string };
  heroVariant?: "split" | "cinematic" | "editorial" | "bento";
  visualizerTitle: string;
  visualizerStatus: string;
  blueprintTag: string;
  simulateLabel: string;
  telemetry: PipelineTelemetryCell[];
  flowNodes: PipelineFlowNode[];
  consoleIdle: string;
  consoleActive: string[];
}

export function InteractivePipelineHero({
  config,
}: {
  config: InteractivePipelineHeroConfig;
}) {
  const [activeStage, setActiveStage] = useState<number>(-1);
  const [isSimulating, setIsSimulating] = useState(false);
  const [hasSimulated, setHasSimulated] = useState(false);
  const [consoleLines, setConsoleLines] = useState<string[]>([
    config.consoleIdle,
  ]);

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

  if (config.heroImage && config.heroVariant === "editorial") {
    return (
      <section className="relative overflow-hidden border-b border-[var(--border-light)] bg-[#FAF9F7] pt-14 pb-12 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:pt-20 lg:pb-16">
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
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/[0.035] to-transparent dark:from-black/25"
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
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-200 bg-[#FEF2F2] px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--accent)] dark:border-red-900/50 dark:bg-red-950/40">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              <span>{config.eyebrow}</span>
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.03] tracking-tight text-[var(--text-primary)] dark:text-[var(--text-light-hero)] sm:text-5xl lg:text-[62px]">
              {config.titlePrefix}
              <span className="text-[var(--accent)]">{config.titleHighlight}</span>.
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)] sm:text-lg">
              {config.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href={config.primaryCta.href}
                className="inline-flex min-h-11 items-center justify-center rounded-[6px] bg-[var(--accent)] px-6 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
              >
                {config.primaryCta.label} &rarr;
              </Link>
              <Link
                href={config.secondaryCta.href}
                className="inline-flex min-h-11 items-center justify-center rounded-[6px] border border-[var(--border-light)] bg-white px-6 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[#F3F3F1] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-light)] dark:hover:bg-[var(--surface-hover-dark)]"
              >
                {config.secondaryCta.label}
              </Link>
            </div>

            {config.highlights && config.highlights.length > 0 && (
              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
                {config.highlights.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-2 font-mono text-[11px] font-medium text-[var(--text-muted)] dark:text-[var(--text-muted-light)]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                    {item}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Full-Width Showcase Image Below */}
          <div className="mt-10 overflow-hidden rounded-2xl border border-[#E4E4E2] bg-white shadow-md dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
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
                  {config.blueprintTag} &bull; {isSimulating ? "Tracing..." : config.visualizerStatus}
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

            <div className="grid grid-cols-2 divide-x divide-y divide-[#E4E4E2] border-t border-[#E4E4E2] bg-white font-mono dark:divide-[var(--border-dark)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] sm:grid-cols-4 sm:divide-y-0">
              {config.telemetry.map((t) => (
                <div key={t.label} className="px-5 py-4">
                  <div className="text-[10px] uppercase tracking-wider text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                    {t.label}
                  </div>
                  <div
                    className={`mt-0.5 text-sm font-bold ${
                      t.accent ? "text-[var(--accent)]" : "text-[var(--text-primary)] dark:text-white"
                    }`}
                  >
                    {t.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (config.heroImage && config.heroVariant === "cinematic") {
    return (
      <section className="relative isolate flex min-h-[580px] items-end overflow-hidden border-b border-[var(--border-dark)] bg-[#09090B] py-14 lg:min-h-[680px] lg:py-20">
        <Image
          src={config.heroImage.src}
          alt={config.heroImage.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-black/90 to-transparent"
        />

        <div className="relative z-10 w-full px-4 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/55 px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#ff8a84] backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                <span>{config.eyebrow}</span>
              </div>

              <h1 className="text-4xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-[64px]">
                {config.titlePrefix}
                <span className="text-[#ff6b63]">{config.titleHighlight}</span>.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-200 sm:text-lg">
                {config.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href={config.primaryCta.href}
                  className="inline-flex min-h-11 items-center justify-center rounded-[6px] bg-[var(--accent)] px-6 text-xs font-semibold text-white shadow-md transition-colors hover:bg-[var(--accent-hover)]"
                >
                  {config.primaryCta.label} &rarr;
                </Link>
                <Link
                  href={config.secondaryCta.href}
                  className="inline-flex min-h-11 items-center justify-center rounded-[6px] border border-white/30 bg-black/45 px-6 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-black/70"
                >
                  {config.secondaryCta.label}
                </Link>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-5">
              <div className="flex items-center justify-between gap-2 rounded-xl border border-white/20 bg-black/60 px-4 py-2.5 backdrop-blur-md">
                <span className="font-mono text-[11px] font-semibold text-zinc-200">
                  {config.blueprintTag} &bull; {isSimulating ? "Tracing..." : config.visualizerStatus}
                </span>
                <button
                  type="button"
                  disabled={isSimulating}
                  onClick={() => setIsSimulating(true)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-3.5 py-1 font-mono text-[10.5px] font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60"
                >
                  <span>&#9654;</span>
                  <span>{isSimulating ? "Running..." : config.simulateLabel}</span>
                </button>
              </div>

              {hasSimulated && (
                <div className="max-h-24 overflow-y-auto rounded-xl border border-white/15 bg-black/80 p-3 font-mono text-[11px] leading-relaxed text-zinc-200 backdrop-blur-md">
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

              <div className="grid grid-cols-2 gap-2.5">
                {config.telemetry.map((t) => (
                  <div
                    key={t.label}
                    className="rounded-xl border border-white/20 bg-black/60 px-4 py-3 font-mono backdrop-blur-md"
                  >
                    <div className="text-[10px] uppercase tracking-wider text-zinc-300">
                      {t.label}
                    </div>
                    <div className={`mt-0.5 text-sm font-bold ${t.accent ? "text-[#ff8a84]" : "text-white"}`}>
                      {t.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (config.heroImage && config.heroVariant === "bento") {
    return (
      <section className="relative overflow-hidden border-b border-[var(--border-light)] bg-[#FAF9F7] py-12 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 70% 60% at 80% 10%, rgba(220, 38, 38, 0.09), transparent 70%), radial-gradient(rgba(9, 9, 11, 0.065) 1px, transparent 1px)",
            backgroundSize: "100% 100%, 24px 24px",
          }}
        />

        <div className="relative z-10 w-full px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Tile 1: Left Copy Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#E4E4E2] bg-white p-7 shadow-xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] sm:p-9 lg:col-span-4">
              <div>
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-200 bg-[#FEF2F2] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--accent)] dark:border-red-900/50 dark:bg-red-950/40">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                  <span>{config.eyebrow}</span>
                </div>

                <h1 className="text-3xl font-extrabold leading-[1.04] tracking-tight text-[var(--text-primary)] dark:text-[var(--text-light-hero)] sm:text-4xl xl:text-[46px]">
                  {config.titlePrefix}
                  <span className="text-[var(--accent)]">{config.titleHighlight}</span>.
                </h1>

                <p className="mt-4 text-sm leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)] sm:text-base">
                  {config.description}
                </p>
              </div>

              <div className="mt-8 space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href={config.primaryCta.href}
                    className="inline-flex min-h-11 items-center justify-center rounded-[6px] bg-[var(--accent)] px-5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
                  >
                    {config.primaryCta.label} &rarr;
                  </Link>
                  <Link
                    href={config.secondaryCta.href}
                    className="inline-flex min-h-11 items-center justify-center rounded-[6px] border border-[var(--border-light)] bg-[#FAF9F7] px-5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[#F3F3F1] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] dark:text-[var(--text-light)]"
                  >
                    {config.secondaryCta.label}
                  </Link>
                </div>

                {config.highlights && config.highlights.length > 0 && (
                  <div className="flex flex-wrap gap-2 border-t border-[#E4E4E2] pt-4 dark:border-[var(--border-dark)]">
                    {config.highlights.map((item) => (
                      <span
                        key={item}
                        className="rounded border border-[#E4E4E2] bg-[#FAF9F7] px-2.5 py-1 font-mono text-[10px] font-medium text-[var(--text-muted)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] dark:text-[var(--text-muted-light)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Tile 2: Center Tall Hero Image */}
            <div className="relative min-h-[380px] overflow-hidden rounded-2xl border border-[#E4E4E2] bg-[#09090B] shadow-md dark:border-[var(--border-dark)] sm:min-h-[480px] lg:col-span-5 lg:min-h-[580px]">
              <Image
                src={config.heroImage.src}
                alt={config.heroImage.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/75 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                <span className="rounded-full border border-white/25 bg-black/65 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                  {config.blueprintTag}
                </span>
                <span className="rounded-full border border-white/25 bg-black/65 px-3 py-1 font-mono text-[10px] font-semibold text-emerald-400 backdrop-blur-md">
                  {isSimulating ? "Tracing..." : config.visualizerStatus}
                </span>
              </div>
            </div>

            {/* Tile 3: Right Bento Telemetry + Live Console */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-3">
              <div className="grid grid-cols-2 gap-3">
                {config.telemetry.map((t) => (
                  <div
                    key={t.label}
                    className="rounded-2xl border border-[#E4E4E2] bg-white p-4 font-mono shadow-xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]"
                  >
                    <div className="text-[9.5px] uppercase tracking-wider text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                      {t.label}
                    </div>
                    <div
                      className={`mt-1 text-base font-bold ${
                        t.accent ? "text-[var(--accent)]" : "text-[var(--text-primary)] dark:text-white"
                      }`}
                    >
                      {t.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-1 flex-col justify-between rounded-2xl border border-zinc-800 bg-[#09090B] p-4 text-zinc-200 shadow-xs">
                <div>
                  <div className="mb-3 flex items-center justify-between border-b border-zinc-800 pb-2.5 font-mono text-[10.5px] text-zinc-400">
                    <span>{config.visualizerTitle}</span>
                    <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                  </div>
                  <div className="space-y-1.5 font-mono text-[11px] leading-relaxed">
                    {consoleLines.map((line, i) => (
                      <div
                        key={`${line}-${i}`}
                        className={line.startsWith("//") ? "text-zinc-500" : "text-emerald-400"}
                      >
                        {line}
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  disabled={isSimulating}
                  onClick={() => setIsSimulating(true)}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 font-mono text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60"
                >
                  <span>&#9654;</span>
                  <span>{isSimulating ? "Running..." : config.simulateLabel}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (config.heroImage) {
    return (
      <section className="relative overflow-hidden border-b border-[var(--border-light)] bg-[#FAF9F7] py-12 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 70% 60% at 80% 10%, rgba(220, 38, 38, 0.09), transparent 70%), radial-gradient(rgba(9, 9, 11, 0.065) 1px, transparent 1px)",
            backgroundSize: "100% 100%, 24px 24px",
          }}
        />

        <div className="relative z-10 w-full px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy */}
            <div className="lg:col-span-4">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-200 bg-[#FEF2F2] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--accent)] dark:border-red-900/50 dark:bg-red-950/40">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                <span>{config.eyebrow}</span>
              </div>

              <h1 className="text-4xl font-extrabold leading-[1.03] tracking-tight text-[var(--text-primary)] dark:text-[var(--text-light-hero)] sm:text-5xl lg:text-[54px]">
                {config.titlePrefix}
                <span className="text-[var(--accent)]">
                  {config.titleHighlight}
                </span>
                .
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)] sm:text-lg">
                {config.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href={config.primaryCta.href}
                  className="inline-flex min-h-11 items-center justify-center rounded-[6px] bg-[var(--accent)] px-6 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
                >
                  {config.primaryCta.label} &rarr;
                </Link>
                <Link
                  href={config.secondaryCta.href}
                  className="inline-flex min-h-11 items-center justify-center rounded-[6px] border border-[var(--border-light)] bg-white px-6 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[#F3F3F1] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-light)] dark:hover:bg-[var(--surface-hover-dark)]"
                >
                  {config.secondaryCta.label}
                </Link>
              </div>

              {config.highlights && config.highlights.length > 0 && (
                <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2">
                  {config.highlights.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-2 font-mono text-[11px] font-medium text-[var(--text-muted)] dark:text-[var(--text-muted-light)]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                      {item}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Right Full-Bleed Hero Image + Floating Telemetry & Trace */}
            <div className="lg:col-span-8">
              <div className="relative h-[420px] w-full overflow-hidden rounded-2xl border border-[#E4E4E2] bg-[#09090B] shadow-lg dark:border-[var(--border-dark)] sm:h-[520px] lg:h-[620px]">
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
                      {config.blueprintTag} &bull; {isSimulating ? "Tracing..." : config.visualizerStatus}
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
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden border-b border-[var(--border-light)] bg-[#FAF9F7] py-14 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 70% 60% at 80% 10%, rgba(220, 38, 38, 0.09), transparent 70%), radial-gradient(rgba(9, 9, 11, 0.07) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 24px 24px",
        }}
      />

      <div className="relative z-10 mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-6">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-200 bg-[#FEF2F2] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--accent)] dark:border-red-900/50 dark:bg-red-950/40">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              <span>{config.eyebrow}</span>
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.03] tracking-tight text-[var(--text-primary)] dark:text-[var(--text-light-hero)] sm:text-5xl lg:text-[54px]">
              {config.titlePrefix}
              <span className="text-[var(--accent)]">
                {config.titleHighlight}
              </span>
              .
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)] sm:text-lg">
              {config.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href={config.primaryCta.href}
                className="inline-flex min-h-11 items-center justify-center rounded-[6px] bg-[var(--accent)] px-6 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
              >
                {config.primaryCta.label} &rarr;
              </Link>
              <Link
                href={config.secondaryCta.href}
                className="inline-flex min-h-11 items-center justify-center rounded-[6px] border border-[var(--border-light)] bg-white px-6 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[#F3F3F1] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-light)] dark:hover:bg-[var(--surface-hover-dark)]"
              >
                {config.secondaryCta.label}
              </Link>
            </div>

            {config.highlights && config.highlights.length > 0 && (
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2">
                {config.highlights.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-2 font-mono text-[11px] font-medium text-[var(--text-muted)] dark:text-[var(--text-muted-light)]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                    {item}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Right Interactive Pipeline Visualizer */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#E4E4E2] bg-white shadow-sm dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4E4E2] px-5 py-3.5 dark:border-[var(--border-dark)]">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                  <span className="font-mono text-xs font-bold text-[#09090B] dark:text-white">
                    {config.visualizerTitle}
                  </span>
                </div>
                <span className="rounded bg-[#FAF9F7] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)] ring-1 ring-[#E4E4E2] dark:bg-[var(--surface-dark)] dark:text-[var(--text-muted-light)] dark:ring-[var(--border-dark)]">
                  {isSimulating ? "Tracing Flow..." : config.visualizerStatus}
                </span>
              </div>

              {/* 4 Telemetry Cells */}
              <div className="grid grid-cols-2 divide-x divide-y divide-[#E4E4E2] border-b border-[#E4E4E2] font-mono dark:divide-[var(--border-dark)] dark:border-[var(--border-dark)] sm:grid-cols-4 sm:divide-y-0">
                {config.telemetry.map((t) => (
                  <div key={t.label} className="p-3.5">
                    <div className="text-[10px] uppercase tracking-wider text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                      {t.label}
                    </div>
                    <div
                      className={`mt-0.5 text-sm font-bold ${
                        t.accent
                          ? "text-[var(--accent)]"
                          : "text-[var(--text-primary)] dark:text-white"
                      }`}
                    >
                      {t.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* 4 Sequential Nodes */}
              <div className="space-y-2.5 bg-[#FAF9F7] p-5 dark:bg-[var(--surface-dark)]">
                {config.flowNodes.map((node, idx) => {
                  const isActive = activeStage === idx;
                  const isPassed = activeStage > idx;
                  return (
                    <div
                      key={node.title}
                      className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 transition-all duration-200 ${
                        isActive
                          ? "-translate-y-0.5 border-[var(--accent)] bg-[#FEF2F2] shadow-[0_0_0_3px_rgba(220,38,38,0.12)] dark:bg-red-950/30"
                          : isPassed
                            ? "border-emerald-300 bg-white dark:border-emerald-700/60 dark:bg-[var(--surface-raised-dark)]"
                            : "border-[#E4E4E2] bg-white dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`h-2.5 w-2.5 shrink-0 rounded-full transition-colors ${
                            isActive
                              ? "bg-[var(--accent)]"
                              : isPassed
                                ? "bg-emerald-500"
                                : "bg-zinc-300 dark:bg-zinc-600"
                          }`}
                        />
                        <div>
                          <div className="text-xs font-bold text-[#09090B] dark:text-white sm:text-sm">
                            {node.title}
                          </div>
                          <div className="font-mono text-[10px] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                            {node.subtitle}
                          </div>
                        </div>
                      </div>
                      <span className="hidden rounded border border-[#E4E4E2] bg-[#FAF9F7] px-2 py-0.5 font-mono text-[9.5px] font-semibold text-[var(--text-muted)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] dark:text-[var(--text-muted-light)] sm:inline">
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
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E4E4E2] bg-white px-5 py-3.5 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
                <span className="font-mono text-[11px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                  {config.blueprintTag} &bull; Production Blueprint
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
        </div>
      </div>
    </section>
  );
}
