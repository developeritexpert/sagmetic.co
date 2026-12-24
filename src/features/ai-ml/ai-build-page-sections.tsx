"use client";

import { useState } from "react";
import Link from "next/link";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { FaqItem, StatItem } from "@/components/services/service-page.types";

export interface AiBuildPageConfig {
  badge: string;
  titleBefore: string;
  titleAccent: string;
  titleAfter?: string;
  subtitle: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  trustItems: string[];
  stats: StatItem[];
  philosophy: {
    eyebrow: string;
    heading: string;
    body: string;
    calloutTitle: string;
    calloutBody: string;
  };
  inspector: {
    eyebrow: string;
    heading: string;
    description: string;
    tabs: {
      id: string;
      label: string;
      file: string;
      status: string;
      checks: string[];
      lines: string[];
    }[];
  };
  deliverablesHeading: string;
  deliverables: { tag: string; title: string; desc: string }[];
  steps: { num: string; title: string; desc: string }[];
  faqs: FaqItem[];
  bottomCta: {
    heading: string;
    description: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
  };
}

export function AiBuildPageSections({ config }: { config: AiBuildPageConfig }) {
  const [activeTabId, setActiveTabId] = useState(config.inspector.tabs[0]?.id ?? "");
  const currentTab =
    config.inspector.tabs.find((t) => t.id === activeTabId) ??
    config.inspector.tabs[0];

  return (
    <>
      {/* SECTION 01 — CENTERED HERO (#overview) */}
      <section
        id="overview"
        className="relative overflow-hidden border-b border-[#E4E4E2] bg-[#FAF9F7]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 75% 55% at 50% -10%, rgba(220, 38, 38, 0.14), transparent 70%), radial-gradient(circle at 12% 85%, rgba(220, 38, 38, 0.06), transparent 45%), radial-gradient(circle at 88% 80%, rgba(9, 9, 11, 0.04), transparent 45%), linear-gradient(to right, rgba(228, 228, 226, 0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(228, 228, 226, 0.5) 1px, transparent 1px)",
            backgroundSize: "100% 100%, 100% 100%, 100% 100%, 36px 36px, 36px 36px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent"
        />

        <div className="relative z-10 mx-auto w-[min(1160px,calc(100%-48px))] pt-14 pb-16 text-center max-[560px]:w-[calc(100%-32px)] lg:pt-20 lg:pb-20">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border-light)] bg-white px-3 py-1 font-mono text-[10px] font-medium tracking-[.04em] text-[var(--text-muted)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
            <span>{config.badge}</span>
          </div>

          <h1 className="mx-auto max-w-3xl text-4xl font-extrabold leading-[1.04] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[58px]">
            {config.titleBefore}{" "}
            <span className="text-[var(--accent)]">{config.titleAccent}</span>
            {config.titleAfter ?? ""}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {config.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href={config.primaryCta.href}
              className="inline-flex min-h-10 items-center justify-center rounded-[6px] bg-[var(--accent)] px-5 text-[12.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
            >
              {config.primaryCta.label}
            </Link>
            <a
              href={config.secondaryCta.href}
              className="inline-flex min-h-10 items-center justify-center rounded-[6px] border border-[var(--border-light)] bg-white px-5 text-[12.5px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)]"
            >
              {config.secondaryCta.label}
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-[11px] text-[var(--text-muted)]">
            {config.trustItems.map((item, idx) => (
              <span key={item} className="inline-flex items-center gap-6">
                {idx > 0 && <span>&middot;</span>}
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <ServiceStatsBar stats={config.stats} />

      {/* SECTION 02 — PHILOSOPHY */}
      <section className="border-b border-[#E4E4E2] bg-white py-16 lg:py-20">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="max-w-3xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              {config.philosophy.eyebrow}
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              {config.philosophy.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
              {config.philosophy.body}
            </p>
          </div>

          <div className="mt-8 rounded-2xl border border-red-200/80 bg-[var(--accent-soft)] p-6 sm:p-8">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--accent)]">
              {config.philosophy.calloutTitle}
            </div>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--text-primary)] sm:text-base">
              {config.philosophy.calloutBody}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 03 — INTERACTIVE INSPECTOR (#how-it-works) */}
      <section
        id="how-it-works"
        className="border-b border-[#E4E4E2] bg-[#F8F8F7] py-16 lg:py-24"
        style={{
          backgroundImage:
            "radial-gradient(rgba(9, 9, 11, 0.08) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      >
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                {config.inspector.eyebrow}
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                {config.inspector.heading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {config.inspector.description}
              </p>
            </div>

            <div className="inline-flex shrink-0 flex-wrap gap-1 rounded-full border border-[#E4E4E2] bg-white p-1">
              {config.inspector.tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTabId(tab.id)}
                  className={`rounded-full px-4 py-2 font-mono text-xs transition-colors ${
                    currentTab?.id === tab.id
                      ? "bg-[var(--accent)] font-semibold text-white"
                      : "font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {currentTab && (
            <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
              <div className="min-w-0 overflow-hidden rounded-2xl border border-zinc-800 bg-[#09090B] shadow-lg lg:col-span-8">
                <div className="flex items-center justify-between border-b border-zinc-800 bg-[#141416] px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
                    <span className="ml-2 font-mono text-[11px] text-zinc-400">
                      {currentTab.file}
                    </span>
                  </div>
                  <span className="font-mono text-[10.5px] text-emerald-400">
                    {currentTab.status}
                  </span>
                </div>

                <div className="overflow-x-auto p-5 font-mono text-xs leading-6 text-zinc-200">
                  <div key={currentTab.id} className="w-max min-w-full space-y-0.5">
                    {currentTab.lines.map((line, i) => (
                      <div
                        key={i}
                        className={`flex rounded px-2 ${
                          line.startsWith("+")
                            ? "bg-emerald-500/10 text-emerald-300"
                            : line.startsWith("-")
                              ? "bg-red-500/10 text-red-300"
                              : "text-zinc-300"
                        }`}
                      >
                        <span className="w-6 shrink-0 select-none text-zinc-600">
                          {i + 1}
                        </span>
                        <span className="whitespace-pre">{line}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-[#E4E4E2] bg-white p-6 lg:col-span-4">
                <div>
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--accent)]">
                    ENGINEERING GATES
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-[var(--text-primary)]">
                    Verified before delivery
                  </h3>
                  <ul className="mt-4 space-y-3 text-sm text-[var(--text-secondary)]">
                    {currentTab.checks.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 rounded-xl border border-[#E4E4E2] bg-[#F8F8F7] p-3.5 font-mono text-[11px] text-[var(--text-muted)]">
                  Senior engineer sign-off &middot; Full Git ownership
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 04 — DELIVERABLES */}
      <section className="border-b border-[#E4E4E2] bg-white py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              03 / WHAT WE DELIVER
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              {config.deliverablesHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {config.deliverables.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E4E4E2] bg-[#F8F8F7] p-6 transition-colors hover:border-zinc-300"
              >
                <div className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--accent)]">
                  {item.tag}
                </div>
                <h3 className="text-base font-bold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 05 — PROCESS */}
      <section className="border-b border-[#E4E4E2] bg-[#F8F8F7] py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              04 / EXECUTION CADENCE
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              How we take you from kickoff to production.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {config.steps.map((step) => (
              <div
                key={step.num}
                className="rounded-2xl border border-[#E4E4E2] bg-white p-6"
              >
                <div className="mb-3 font-mono text-xs font-bold text-[var(--accent)]">
                  STEP {step.num}
                </div>
                <h3 className="text-lg font-bold text-[var(--text-primary)]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 06 — FAQ */}
      <FaqAccordionSection
        faq={{
          eyebrow: "05 / FAQ",
          heading: "Common questions.",
          description: "Key details on timelines, ownership, and engineering standards.",
          items: config.faqs,
        }}
      />

      {/* SECTION 07 — BOTTOM CTA */}
      <BottomCtaSection bottomCta={config.bottomCta} />
    </>
  );
}
