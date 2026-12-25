"use client";

import { useState } from "react";
import Link from "next/link";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type {
  CommercialShowcaseConfig,
  ShowcaseAdvantageItem,
} from "./commercial-showcase-data";

function renderAdvantageIcon(key: ShowcaseAdvantageItem["iconKey"]) {
  switch (key) {
    case "layers":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-5 w-5">
          <path d="M12 3L3 8l9 5 9-5-9-5z" />
          <path d="M3 16l9 5 9-5" />
          <path d="M3 12l9 5 9-5" />
        </svg>
      );
    case "bolt":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-5 w-5">
          <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "shield":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-5 w-5">
          <path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z" />
        </svg>
      );
    case "check":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-5 w-5">
          <rect x="4" y="4" width="16" height="16" rx="3" />
          <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

function WaveBackground({ variant }: { variant: CommercialShowcaseConfig["waveVariant"] }) {
  if (variant === "arc") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 520"
        preserveAspectRatio="none"
        fill="none"
        className="pointer-events-none absolute inset-x-0 top-12 h-[420px] w-full"
      >
        <path
          d="M -40 360 C 320 140, 680 140, 1480 280"
          stroke="#DC2626"
          strokeOpacity="0.18"
          strokeWidth="1.5"
        />
        <path
          d="M -40 430 C 420 260, 880 340, 1480 110"
          stroke="#DC2626"
          strokeOpacity="0.13"
          strokeWidth="1.35"
        />
        <circle cx="380" cy="205" r="4" fill="#DC2626" fillOpacity="0.28" />
        <circle cx="880" cy="272" r="4.5" fill="#DC2626" fillOpacity="0.32" />
        <circle cx="1220" cy="186" r="4" fill="#DC2626" fillOpacity="0.28" />
      </svg>
    );
  }

  if (variant === "stepped") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 520"
        preserveAspectRatio="none"
        fill="none"
        className="pointer-events-none absolute inset-x-0 top-12 h-[420px] w-full"
      >
        <path
          d="M -40 310 C 220 310, 320 180, 580 180 C 840 180, 960 280, 1480 120"
          stroke="#DC2626"
          strokeOpacity="0.18"
          strokeWidth="1.5"
        />
        <path
          d="M -40 410 C 280 360, 540 270, 840 330 C 1100 380, 1260 220, 1480 180"
          stroke="#DC2626"
          strokeOpacity="0.13"
          strokeWidth="1.35"
        />
        <circle cx="580" cy="180" r="4.5" fill="#DC2626" fillOpacity="0.32" />
        <circle cx="840" cy="330" r="4" fill="#DC2626" fillOpacity="0.28" />
        <circle cx="1210" cy="195" r="4" fill="#DC2626" fillOpacity="0.28" />
      </svg>
    );
  }

  if (variant === "pulse") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 520"
        preserveAspectRatio="none"
        fill="none"
        className="pointer-events-none absolute inset-x-0 top-12 h-[420px] w-full"
      >
        <path
          d="M -40 280 C 200 180, 420 350, 720 210 C 1020 70, 1220 260, 1480 110"
          stroke="#DC2626"
          strokeOpacity="0.18"
          strokeWidth="1.5"
        />
        <path
          d="M -40 390 C 260 290, 520 430, 820 310 C 1080 210, 1280 310, 1480 190"
          stroke="#DC2626"
          strokeOpacity="0.13"
          strokeWidth="1.35"
        />
        <circle cx="340" cy="252" r="4" fill="#DC2626" fillOpacity="0.28" />
        <circle cx="720" cy="210" r="4.5" fill="#DC2626" fillOpacity="0.32" />
        <circle cx="1140" cy="242" r="4" fill="#DC2626" fillOpacity="0.28" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 520"
      preserveAspectRatio="none"
      fill="none"
      className="pointer-events-none absolute inset-x-0 top-12 h-[420px] w-full"
    >
      <path
        d="M -40 330 C 260 220, 480 130, 760 220 C 1030 305, 1240 160, 1480 70"
        stroke="#DC2626"
        strokeOpacity="0.18"
        strokeWidth="1.5"
      />
      <path
        d="M -40 420 C 280 310, 560 460, 860 350 C 1110 260, 1290 190, 1480 135"
        stroke="#DC2626"
        strokeOpacity="0.14"
        strokeWidth="1.35"
      />
      <circle cx="290" cy="240" r="4" fill="#DC2626" fillOpacity="0.28" />
      <circle cx="725" cy="208" r="4.5" fill="#DC2626" fillOpacity="0.32" />
      <circle cx="1150" cy="246" r="4" fill="#DC2626" fillOpacity="0.28" />
    </svg>
  );
}

export function CommercialShowcaseTemplate({
  config,
}: {
  config: CommercialShowcaseConfig;
}) {
  const [trackIdx, setTrackIdx] = useState(0);
  const [openAdv, setOpenAdv] = useState<number>(0);

  const activeTrack = config.tracks[trackIdx] ?? config.tracks[0];

  return (
    <>
      <style>{`
        @keyframes hubSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .commercial-hub-spin {
          animation: hubSpin 26s linear infinite;
        }
      `}</style>

      {/* 1. GRID + 2 RED WAVE LINES + RED AURA HERO + CENTER-SCREEN HEADLINE + LOWER WIDE IMAGE */}
      <section className="relative overflow-hidden border-b border-[#E4E4E2] bg-[#FAF9F7] pb-16 lg:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(to right, rgba(9,9,11,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(9,9,11,0.045) 1px, transparent 1px)`,
            backgroundSize: `${config.gridSize}px ${config.gridSize}px`,
          }}
        />

        <WaveBackground variant={config.waveVariant} />

        {/* Corner & Center Ambient Red Aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#DC2626]/12 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-24 h-96 w-96 rounded-full bg-rose-500/12 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/2 h-80 w-[680px] -translate-x-1/2 rounded-full bg-[#DC2626]/10 blur-3xl"
        />

        <div className="relative z-10 mx-auto w-[min(1240px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          {/* Centered Editorial Headline */}
          <div className="relative mx-auto flex min-h-[calc(100vh-140px)] max-w-3xl flex-col items-center justify-center py-12 text-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-8 top-1/2 h-64 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#DC2626]/12 via-rose-500/15 to-[#B91C1C]/12 blur-3xl"
            />
            <div className="relative mb-5 inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              <span className="h-2 w-2 rounded-full bg-[var(--accent)]" aria-hidden="true" />
              <span>{config.eyebrow}</span>
            </div>
            <h1 className="relative text-4xl font-extrabold leading-[1.04] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[60px]">
              {config.titlePrefix}
              <span className="text-[var(--accent)]">{config.titleHighlight}</span>.
            </h1>
            <p className="relative mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {config.subtitle}
            </p>
            <div className="relative mt-7 flex flex-wrap justify-center gap-3">
              <Link
                href={`/contact?topic=${config.topic}`}
                className="inline-flex min-h-11 items-center justify-center rounded-[6px] bg-[var(--accent)] px-6 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
              >
                {config.primaryCta} &rarr;
              </Link>
              <a
                href="#building-blocks"
                className="inline-flex min-h-11 items-center justify-center rounded-[6px] border border-[#E4E4E2] bg-white px-6 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[#F3F3F1]"
              >
                {config.secondaryCta}
              </a>
            </div>
          </div>

          {/* Wide Hero Showcase Image Placeholder */}
          <div className="relative mx-auto mt-6 max-w-[1120px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-r from-[#DC2626]/20 via-[#DC2626]/10 to-[#B91C1C]/20 blur-2xl"
            />
            {config.heroImageSrc ? (
              <div className="relative h-[320px] w-full overflow-hidden rounded-2xl border border-red-200/80 bg-white shadow-[0_20px_60px_rgba(220,38,38,0.12)] sm:h-[420px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={config.heroImageSrc}
                  alt={config.heroImageLabel}
                  className="h-full w-full object-cover"
                />
              </div>
            ) : (
              <div className="relative flex h-[320px] w-full flex-col items-center justify-center rounded-2xl border border-dashed border-red-300/80 bg-gradient-to-br from-white/90 via-[#FEF2F2]/65 to-white/90 p-6 text-center shadow-[0_20px_60px_rgba(220,38,38,0.1)] backdrop-blur-sm sm:h-[420px]">
                <span className="font-mono text-sm font-bold tracking-widest text-[var(--accent)] uppercase">
                  IMAGE
                </span>
                <span className="mt-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                  {config.heroImageLabel}
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* LEGACY 4-COLUMN STATS BAR */}
      <ServiceStatsBar stats={config.stats} />

      {/* 2. BUILDING BLOCKS PANEL */}
      <section
        id="building-blocks"
        className="border-b border-[#E4E4E2] bg-white py-16 lg:py-24"
      >
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 text-center">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              {config.blocksEyebrow}
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              {config.blocksHeading}
            </h2>
          </div>

          <div className="rounded-3xl border border-[#E4E4E2] bg-[#FAF9F7] p-7 sm:p-11">
            <div className="grid grid-cols-1 items-center gap-8 border-b border-[#E4E4E2] pb-9 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <h3 className="text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                  {config.blocksSubheading}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {config.blocksDesc}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href={`/contact?topic=${config.topic}`}
                    className="inline-flex min-h-10 items-center rounded-[6px] bg-[var(--accent)] px-5 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
                  >
                    Talk to an Architect
                  </Link>
                  <Link
                    href="/portfolio"
                    className="inline-flex min-h-10 items-center rounded-[6px] border border-[#E4E4E2] bg-white px-5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[#F3F3F1]"
                  >
                    View Case Studies
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 lg:col-span-6">
                {config.blocksStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-[#E4E4E2] bg-white p-5"
                  >
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      {stat.label}
                    </div>
                    <div className="mt-2 font-mono text-2xl font-extrabold text-[var(--text-primary)] sm:text-3xl">
                      {stat.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3">
              {config.blocks.map((block) => (
                <div
                  key={block.title}
                  className="group rounded-2xl border border-[#E4E4E2] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-md"
                >
                  {config.heroImageSrc ? (
                    <div className="mb-5 h-16 w-16 overflow-hidden rounded-xl border border-[#E4E4E2] bg-[#FAF9F7]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={config.heroImageSrc}
                        alt={block.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-xl border border-dashed border-zinc-300 bg-[#FAF9F7] font-mono text-[10px] font-bold tracking-widest text-[var(--text-muted)] uppercase">
                      IMAGE
                    </div>
                  )}
                  <h4 className="text-lg font-extrabold text-[var(--text-primary)]">
                    {block.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                    {block.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. LIFECYCLE TRACKS */}
      <section className="border-b border-[#E4E4E2] bg-[#FAF9F7] py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="mb-1 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                {config.tracksEyebrow}
              </div>
              <h2 className="text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                {config.tracksHeading}
              </h2>
            </div>

            <div className="inline-flex rounded-full border border-[#E4E4E2] bg-white p-1">
              {config.tracks.map((tr, idx) => (
                <button
                  key={tr.id}
                  type="button"
                  onClick={() => setTrackIdx(idx)}
                  className={`rounded-full px-4 py-1.5 font-mono text-xs font-semibold transition-colors ${
                    trackIdx === idx
                      ? "bg-[var(--accent)] text-white"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {tr.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12">
            <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E4E4E2] border-t-4 border-t-[var(--accent)] bg-white p-7 shadow-[0_18px_48px_rgba(9,9,11,0.06)] sm:p-8 lg:col-span-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 h-44 w-44 rounded-full bg-[#DC2626]/8 blur-2xl"
              />
              <div className="relative">
                <span className="inline-flex rounded-full border border-red-200 bg-[#FEF2F2] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--accent)]">
                  {activeTrack.label} Track
                </span>
                <h3 className="mt-4 text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
                  {activeTrack.heading}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {activeTrack.desc}
                </p>

                {config.heroImageSrc ? (
                  <div className="my-7 h-44 w-full overflow-hidden rounded-2xl border border-red-200/80 bg-[#FAF9F7]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={config.heroImageSrc}
                      alt={`${activeTrack.label} showcase`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="my-7 flex h-44 w-full flex-col items-center justify-center rounded-2xl border border-dashed border-red-200/90 bg-gradient-to-br from-[#FAF9F7] via-[#FEF2F2]/50 to-[#FAF9F7] text-center">
                    <span className="font-mono text-xs font-bold tracking-widest text-[var(--accent)] uppercase">
                      IMAGE
                    </span>
                    <span className="mt-1 font-mono text-[10px] text-[var(--text-muted)]">
                      {activeTrack.label} illustration (400&times;240)
                    </span>
                  </div>
                )}
              </div>

              <Link
                href={`/contact?topic=${config.topic}-${activeTrack.id}`}
                className="relative inline-flex min-h-11 w-full items-center justify-center rounded-[8px] bg-[#09090B] px-5 font-mono text-xs font-semibold text-white transition-colors hover:bg-[var(--accent)]"
              >
                {activeTrack.cta} &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {activeTrack.steps.map((step, idx) => (
                <div
                  key={step.num}
                  className="group flex flex-col justify-between rounded-2xl border border-[#E4E4E2] bg-white p-6 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-red-200 hover:shadow-md"
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-red-200 bg-[#FEF2F2] font-mono text-xs font-extrabold text-[var(--accent)] transition-colors group-hover:bg-[var(--accent)] group-hover:text-white">
                        0{idx + 1}
                      </span>
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                        Step {idx + 1}
                      </span>
                    </div>
                    <h4 className="text-base font-extrabold tracking-tight text-[var(--text-primary)] sm:text-lg">
                      {step.title}
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. CIRCULAR SYSTEM TOPOLOGY HUB */}
      <section className="border-b border-[#E4E4E2] bg-white py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 text-center">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              {config.topologyEyebrow}
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              {config.topologyHeading}
            </h2>
          </div>

          <div className="relative mx-auto max-w-4xl rounded-3xl border border-[#E4E4E2] bg-[#FAF9F7] p-6 sm:p-12">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-4">
                {config.topologyNodes.slice(0, 2).map((node) => (
                  <div
                    key={node.num}
                    className="rounded-2xl border border-[#E4E4E2] bg-white p-5 shadow-2xs transition-all hover:border-[var(--accent)]"
                  >
                    <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-[var(--accent)]">
                      {node.num} &bull; {node.tag}
                    </div>
                    <div className="mt-1.5 text-base font-extrabold text-[var(--text-primary)]">
                      {node.title}
                    </div>
                    <p className="mt-1 text-xs text-[var(--text-secondary)]">
                      {node.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col items-center justify-center py-4 lg:col-span-4">
                <div className="relative flex h-48 w-48 items-center justify-center">
                  <div className="commercial-hub-spin absolute inset-0 rounded-full border-2 border-dashed border-[var(--accent)]/40" />
                  <div className="absolute inset-3 rounded-full border border-[#E4E4E2] bg-white shadow-md" />
                  <div className="relative z-10 px-4 text-center">
                    <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-[var(--accent)]">
                      {config.hubEyebrow}
                    </div>
                    <div className="mt-1 text-lg font-extrabold tracking-tight text-[var(--text-primary)]">
                      {config.hubTitle}
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6 lg:col-span-4">
                {config.topologyNodes.slice(2, 4).map((node) => (
                  <div
                    key={node.num}
                    className="rounded-2xl border border-[#E4E4E2] bg-white p-5 shadow-2xs transition-all hover:border-[var(--accent)]"
                  >
                    <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-[var(--accent)]">
                      {node.num} &bull; {node.tag}
                    </div>
                    <div className="mt-1.5 text-base font-extrabold text-[var(--text-primary)]">
                      {node.title}
                    </div>
                    <p className="mt-1 text-xs text-[var(--text-secondary)]">
                      {node.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SPLIT ADVANTAGE ACCORDION */}
      <section className="border-b border-[#E4E4E2] bg-[#FAF9F7] py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                {config.advantageEyebrow}
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                {config.advantageHeading}
              </h2>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
                {config.advantageDesc}
              </p>
            </div>

            <div className="space-y-3 lg:col-span-7">
              {config.advantages.map((item, idx) => {
                const isOpen = openAdv === idx;
                return (
                  <div
                    key={item.title}
                    className={`rounded-2xl border transition-colors ${
                      isOpen
                        ? "border-[var(--accent)]/40 bg-white shadow-xs"
                        : "border-[#E4E4E2] bg-white/80 hover:bg-white"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenAdv(idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <div className="flex items-center gap-4">
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                            isOpen
                              ? "border-red-200 bg-[#FEF2F2] text-[var(--accent)]"
                              : "border-[#E4E4E2] bg-[#FAF9F7] text-[var(--text-primary)]"
                          }`}
                        >
                          {renderAdvantageIcon(item.iconKey)}
                        </span>
                        <span className="text-base font-extrabold text-[var(--text-primary)] sm:text-lg">
                          {item.title}
                        </span>
                      </div>
                      <span className="font-mono text-lg font-bold text-[var(--accent)]">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#E4E4E2] px-6 py-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {item.desc}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. LEGACY BOTTOM CTA */}
      <BottomCtaSection bottomCta={config.bottomCta} />
    </>
  );
}
