"use client";

import { useState } from "react";
import Link from "next/link";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { ComparePageConfig } from "./compare-pages-data";

const pillarIcons = [
  <svg key="0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-6 w-6">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="m9 12 2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
  <svg key="1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-6 w-6">
    <path d="M12 3 3 8l9 5 9-5-9-5Z" />
    <path d="M3 16l9 5 9-5" />
    <path d="M3 12l9 5 9-5" />
  </svg>,
  <svg key="2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-6 w-6">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
  <svg key="3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-6 w-6">
    <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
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

export function ComparePageSections({ config }: { config: ComparePageConfig }) {
  const [toggleOn, setToggleOn] = useState(false);
  const [activeScenarioIdx, setActiveScenarioIdx] = useState(0);
  const activeScenario = config.scenarios[activeScenarioIdx] ?? config.scenarios[0];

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
              <span>{config.eyebrow}</span>
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.02] tracking-tight text-[var(--text-hero)] dark:text-[var(--text-light-hero)] sm:text-6xl lg:text-[72px]">
              <span className="inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
                <span>{config.titlePrefix}</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={toggleOn}
                  aria-label="Toggle comparison perspective"
                  onClick={() => setToggleOn((prev) => !prev)}
                  className={`group relative inline-flex h-11 w-24 shrink-0 cursor-pointer items-center rounded-full border p-1.5 align-middle shadow-inner transition-colors duration-200 sm:h-14 sm:w-28 ${
                    toggleOn
                      ? "border-[var(--accent)] bg-[var(--accent)]"
                      : "border-zinc-800 bg-[#0B0F12] dark:border-zinc-700"
                  }`}
                >
                  <span
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[10px] font-bold text-[#0B0F12] shadow-md transition-transform duration-200 sm:h-11 sm:w-11 ${
                      toggleOn
                        ? "translate-x-12 sm:translate-x-[54px]"
                        : "translate-x-0"
                    }`}
                  >
                    {toggleOn ? config.toggleRightShort : config.toggleLeftShort}
                  </span>
                  <span
                    className={`pointer-events-none absolute font-mono text-[9px] font-bold tracking-wider text-white uppercase transition-opacity sm:text-[10px] ${
                      toggleOn ? "left-3 opacity-100" : "right-2.5 opacity-90"
                    }`}
                  >
                    {toggleOn ? config.toggleRightLabel : config.toggleLeftLabel}
                  </span>
                </button>
                <span>{config.titleSuffix}</span>
              </span>
              <span className="mt-1 block text-[var(--accent)]">
                {toggleOn ? config.accentRight : config.accentLeft}
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)] sm:text-lg">
              {config.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href={config.primaryCta.href}
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--accent)] px-7 text-xs font-semibold uppercase tracking-wider text-white shadow-sm transition-colors hover:bg-[var(--accent-hover)]"
              >
                {config.primaryCta.label} &rarr;
              </Link>
              <a
                href={config.secondaryCta.href}
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[var(--border-light)] bg-white px-7 text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:bg-[#F3F3F1] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-white"
              >
                {config.secondaryCta.label}
              </a>
            </div>
          </div>

          <div className="mt-14 border-t border-[#E4E4E2]/90 py-5 dark:border-[var(--border-dark)]">
            <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
              <span>{config.trustStripText}</span>
              <a href="#compare-matrix" className="text-[var(--accent)] hover:underline">
                View comparison &darr;
              </a>
            </div>
          </div>
        </div>

        {/* Jump Bar */}
        <div className="border-t border-[#E4E4E2] bg-white/95 backdrop-blur-sm dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
          <div className="mx-auto flex w-[min(1280px,calc(100%-48px))] flex-wrap items-center justify-between gap-4 py-3.5 max-[560px]:w-[calc(100%-32px)]">
            <nav aria-label="Comparison sections" className="flex flex-wrap items-center gap-6">
              {[
                { label: "Tradeoffs", href: "#tradeoffs" },
                { label: "Impact", href: "#impact" },
                { label: "Comparison", href: "#compare-matrix" },
                { label: "Decision", href: "#when-to-choose" },
                { label: "FAQ", href: "#faq" },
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
              href="/contact"
              className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)] hover:underline"
            >
              Talk to an engineer &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* 2. TRADEOFFS + DONUT STAT CARDS */}
      <section
        id="tradeoffs"
        className="border-b border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:py-24"
      >
        <div className="mx-auto grid w-[min(1280px,calc(100%-48px))] items-center gap-10 max-[560px]:w-[calc(100%-32px)] lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--accent)]">
              THE TRADEOFF
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-heading)] dark:text-white sm:text-4xl">
              {config.challengeHeading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)] sm:text-base">
              {config.challengeBody}
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {config.donutMetrics.map((metric) => (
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
                  {config.impactEyebrow}
                </div>
                <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                  {config.impactHeading}
                </h2>
              </div>

              <div className="mt-10 grid gap-5 sm:grid-cols-3">
                {config.impactCards.map((card, idx) => (
                  <div
                    key={card.label}
                    className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xs sm:p-7"
                  >
                    <div
                      className={`text-4xl font-extrabold tracking-tight sm:text-5xl ${
                        idx === 0
                          ? "text-[#ff8a84]"
                          : idx === 2
                            ? "text-emerald-400"
                            : "text-white"
                      }`}
                    >
                      {card.value}
                    </div>
                    <div className="mt-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-200">
                      {card.label}
                    </div>
                    <p className="mt-1.5 text-sm text-zinc-400">{card.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {config.fourPillars.map((pillar, idx) => (
              <div key={pillar.title} className="border-t border-[#E4E4E2] pt-6 dark:border-[var(--border-dark)]">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-red-200/80 bg-[#FEF2F2] text-[var(--accent)] dark:border-red-900/50 dark:bg-red-950/40">
                  {pillarIcons[idx]}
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

      {/* 4. SIDE-BY-SIDE COMPARISON MATRIX */}
      <section
        id="compare-matrix"
        className="border-b border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:py-24"
      >
        <div className="mx-auto w-[min(1280px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 max-w-2xl">
            <div className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--accent)]">
              {config.tableEyebrow}
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-heading)] dark:text-white sm:text-4xl">
              {config.tableHeading}
            </h2>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#E4E4E2] bg-white shadow-xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
            <div className="grid grid-cols-1 border-b border-[#E4E4E2] bg-[#FAF9F7] px-6 py-4 font-mono text-[11px] font-bold uppercase tracking-wider dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] md:grid-cols-12">
              <div className="text-[var(--text-muted)] md:col-span-4">Dimension</div>
              <div className="mt-1 text-[var(--text-muted)] md:col-span-4 md:mt-0">
                {config.leftColHeader}
              </div>
              <div className="mt-1 text-[var(--accent)] md:col-span-4 md:mt-0">
                {config.rightColHeader}
              </div>
            </div>

            <div className="divide-y divide-[#E4E4E2] dark:divide-[var(--border-dark)]">
              {config.rows.map((row) => (
                <div
                  key={row.dimension}
                  className="grid grid-cols-1 items-center gap-2 px-6 py-4.5 transition-colors hover:bg-[#FAF9F7]/70 dark:hover:bg-[var(--surface-hover-dark)] md:grid-cols-12 md:gap-4"
                >
                  <div className="text-sm font-bold text-[var(--text-primary)] dark:text-white md:col-span-4">
                    {row.dimension}
                  </div>
                  <div className="text-sm text-[var(--text-muted)] dark:text-[var(--text-muted-light)] md:col-span-4">
                    {row.left}
                  </div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)] dark:text-white md:col-span-4">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{row.right}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE DECISION SCENARIO SWITCHER */}
      <section
        id="when-to-choose"
        className="border-b border-[var(--border-light)] bg-[#FAF6EE] py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:py-24"
      >
        <div className="mx-auto w-[min(1280px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--accent)]">
                {config.decisionEyebrow}
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-heading)] dark:text-white sm:text-4xl">
                {config.decisionHeading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)] sm:text-base">
                {config.decisionDesc}
              </p>
            </div>

            <div className="inline-flex flex-wrap gap-1.5 rounded-full border border-[#E4E4E2] bg-white p-1 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
              {config.scenarios.map((sc, idx) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => setActiveScenarioIdx(idx)}
                  className={`rounded-full px-4 py-2 font-mono text-xs font-semibold transition-colors ${
                    activeScenarioIdx === idx
                      ? "bg-[var(--accent)] text-white"
                      : "text-[var(--text-body)] hover:text-[var(--text-primary)] dark:text-[var(--text-muted-light)] dark:hover:text-white"
                  }`}
                >
                  {sc.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 rounded-2xl border border-[#E4E4E2] bg-white p-6 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex rounded-full border border-red-200 bg-[#FEF2F2] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--accent)] dark:border-red-900/50 dark:bg-red-950/40">
                {activeScenario.badge}
              </span>
              <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-[var(--text-primary)] dark:text-white sm:text-3xl">
                {activeScenario.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)] sm:text-base">
                {activeScenario.summary}
              </p>
            </div>

            <div className="rounded-xl border border-[#E4E4E2] bg-[#FAF9F7] p-6 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:col-span-6">
              <div className="mb-4 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                CLEAR SIGNALS THIS IS YOUR PATH
              </div>
              <ul className="space-y-3">
                {activeScenario.signals.map((sig) => (
                  <li
                    key={sig}
                    className="flex items-start gap-3 rounded-xl border border-[#E4E4E2] bg-white px-4 py-3 text-xs font-semibold text-[var(--text-primary)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-white sm:text-sm"
                  >
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{sig}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQ */}
      <div id="faq">
        <FaqAccordionSection
          faq={{
            eyebrow: "COMPARISON FAQ",
            heading: "Common questions.",
            description: "Practical answers to help you pick the right engineering approach.",
            items: config.faqs,
          }}
        />
      </div>

      {/* 7. BOTTOM CTA */}
      <BottomCtaSection bottomCta={config.bottomCta} />
    </div>
  );
}

