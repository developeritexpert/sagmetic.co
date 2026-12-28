"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type {
  RegulatedIndustryConfig,
  RegulatedPillar,
} from "./regulated-industry-data";

function PillarIcon({ iconKey }: { iconKey: RegulatedPillar["iconKey"] }) {
  switch (iconKey) {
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
  }
}

export function RegulatedIndustryTemplate({
  config,
}: {
  config: RegulatedIndustryConfig;
}) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);
  const [activeCadenceIdx, setActiveCadenceIdx] = useState<number>(0);

  return (
    <div className="bg-white text-[var(--text-primary)] dark:bg-[var(--surface-dark)] dark:text-[var(--text-light)]">
      {/* 1. ASYMMETRIC SPLIT HERO WITH LARGE FULL-BLEED HERO IMAGE */}
      <section className="relative overflow-hidden border-b border-[var(--border-light)] bg-[#FAF9F7] py-12 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 70% 60% at 80% 10%, rgba(220, 38, 38, 0.08), transparent 70%), radial-gradient(rgba(9, 9, 11, 0.065) 1px, transparent 1px)",
            backgroundSize: "100% 100%, 24px 24px",
          }}
        />

        <div className="relative z-10 w-full px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy */}
            <div className="lg:col-span-4">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-200 bg-[#FEF2F2] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--accent)] dark:border-red-900/50 dark:bg-red-950/40">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                <span>{config.navLabel}</span>
              </div>

              <h1 className="text-4xl font-extrabold leading-[1.03] tracking-tight text-[var(--text-hero)] dark:text-[var(--text-light-hero)] sm:text-5xl lg:text-[56px]">
                {config.heroTitle}{" "}
                <span className="text-[var(--accent)]">{config.heroAccent}</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)] sm:text-lg">
                {config.overviewStatement}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href={config.pillarsCtaHref}
                  className="inline-flex min-h-11 items-center justify-center rounded-[6px] bg-[var(--accent)] px-6 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
                >
                  {config.pillarsCtaLabel} &rarr;
                </Link>
                <a
                  href="#modules"
                  className="inline-flex min-h-11 items-center justify-center rounded-[6px] border border-[var(--border-light)] bg-white px-6 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-light)]"
                >
                  Explore modules
                </a>
              </div>

              {/* Jump Pills */}
              <nav
                aria-label="Page sections"
                className="mt-7 flex flex-wrap items-center gap-2"
              >
                {[
                  { label: "Capabilities", href: "#capabilities" },
                  { label: "Compliance", href: "#compliance" },
                  { label: "Modules", href: "#modules" },
                  { label: "FAQ", href: "#faq" },
                  { label: "Consult", href: "#consult" },
                ].map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="rounded-full border border-[var(--border-light)] bg-white px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-muted-light)]"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>

            {/* Right Large Full-Bleed Hero Image + Floating Compliance Strip */}
            <div className="lg:col-span-8">
              <div className="relative h-[420px] w-full overflow-hidden rounded-2xl border border-[#E4E4E2] bg-[#09090B] shadow-lg dark:border-[var(--border-dark)] sm:h-[520px] lg:h-[620px]">
                {config.heroImageSrc ? (
                  <Image
                    src={config.heroImageSrc}
                    alt={config.heroImageLabel}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[#FAF9F7] px-6 text-center dark:bg-[var(--surface-raised-dark)]">
                    <span className="font-mono text-xs font-semibold tracking-[0.22em] text-[var(--text-muted)] uppercase">
                      {config.navLabel}
                    </span>
                    <span className="mt-1.5 text-xs text-[var(--text-muted)]">
                      {config.heroImageLabel}
                    </span>
                  </div>
                )}

                {/* Subtle top-left badge */}
                <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2 rounded-full border border-white/25 bg-black/65 px-3.5 py-1.5 backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                    {config.overviewBadge}
                  </span>
                </div>

                {/* Bottom gradient + floating 3-column compliance cadence bar */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
                <div className="absolute inset-x-3 bottom-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {config.cadences.map((item, idx) => {
                    const isSelected = activeCadenceIdx === idx;
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => setActiveCadenceIdx(idx)}
                        className={`rounded-xl border px-3.5 py-2.5 text-left backdrop-blur-md transition-all ${
                          isSelected
                            ? "border-[var(--accent)] bg-black/80 text-white shadow-md"
                            : "border-white/20 bg-black/55 text-white/90 hover:border-white/40 hover:bg-black/75"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`font-mono text-[9.5px] font-bold uppercase tracking-wider ${
                              isSelected ? "text-[#ff8a84]" : "text-zinc-300"
                            }`}
                          >
                            {item.label}
                          </span>
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              isSelected ? "bg-[var(--accent)]" : "bg-white/40"
                            }`}
                          />
                        </div>
                        <div className="mt-1 font-mono text-[11px] font-semibold text-white">
                          {item.detail}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS BAR */}
      <ServiceStatsBar
        stats={config.stats.map((stat) => ({
          value: stat.value,
          label: stat.label,
          note: stat.sub,
        }))}
      />

      {/* 3. CORE CAPABILITIES + COMPLIANCE CADENCE */}
      <section
        id="capabilities"
        className="border-b border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:py-24"
      >
        <div className="w-full px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                {config.overviewBadge}
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-heading)] dark:text-white sm:text-4xl">
                {config.pillarsHeading}
              </h2>
            </div>
            <Link
              href={config.pillarsCtaHref}
              className="inline-flex w-fit items-center gap-2 rounded-[6px] border border-[var(--border-light)] bg-[#FAF9F7] px-4 py-2 font-mono text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-white"
            >
              <span>{config.pillarsCtaLabel}</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 divide-y divide-[#E4E4E2] overflow-hidden rounded-2xl border border-[#E4E4E2] bg-white dark:divide-[var(--border-dark)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] md:grid-cols-3 md:divide-x md:divide-y-0">
            {config.pillars.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="flex flex-col justify-between p-7 transition-colors hover:bg-[#FAF9F7] dark:hover:bg-[var(--surface-hover-dark)]"
              >
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-red-200/80 bg-[#FEF2F2] text-[var(--accent)] dark:border-red-900/50 dark:bg-red-950/40">
                      <PillarIcon iconKey={pillar.iconKey} />
                    </div>
                    <span className="font-mono text-xs font-bold text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="text-xl font-extrabold tracking-tight text-[var(--text-primary)] dark:text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Compliance & Delivery Pillars */}
          <div id="compliance" className="mt-14">
            <div className="mb-5 flex items-center justify-between gap-4">
              <h3 className="text-xl font-extrabold tracking-tight text-[var(--text-heading)] dark:text-white sm:text-2xl">
                {config.cadenceHeading}
              </h3>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                Built-In Controls
              </span>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {config.cadences.map((item) => (
                <div
                  key={item.label}
                  className={`rounded-xl border px-5 py-4 transition-colors ${
                    item.accent === "primary"
                      ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                      : "border-[#E4E4E2] bg-[#FAF9F7] text-[var(--text-primary)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-white"
                  }`}
                >
                  <p
                    className={`text-base font-bold ${
                      item.accent === "primary"
                        ? "text-white"
                        : "text-[var(--text-primary)] dark:text-white"
                    }`}
                  >
                    {item.label}
                  </p>
                  <p
                    className={`mt-1 font-mono text-xs ${
                      item.accent === "primary"
                        ? "text-red-100"
                        : "text-[var(--text-muted)] dark:text-[var(--text-muted-light)]"
                    }`}
                  >
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. ARCHITECTURAL MODULES GRID (6 MODULES) */}
      <section
        id="modules"
        className="border-b border-[var(--border-light)] bg-[#FAF9F7] py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:py-24"
      >
        <div className="w-full px-4 sm:px-8 lg:px-12">
          <div className="mb-10 max-w-2xl">
            <div className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
              PRODUCTION MODULES
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-heading)] dark:text-white sm:text-4xl">
              {config.modulesHeading}
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {config.modules.map((mod, idx) => (
              <div
                key={mod.title}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E4E4E2] bg-white p-4 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]/60 hover:shadow-md dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]"
              >
                <div>
                  {config.heroImageSrc ? (
                    <div className="relative mb-4 h-48 w-full overflow-hidden rounded-xl border border-[#E4E4E2] bg-[#FAF9F7] dark:border-[var(--border-dark)]">
                      <Image
                        src={config.heroImageSrc}
                        alt={mod.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                      <span className="absolute top-3 left-3 rounded-md bg-white/90 px-2 py-0.5 font-mono text-[10px] font-bold text-[var(--accent)] backdrop-blur-xs dark:bg-zinc-900/90">
                        0{idx + 1}
                      </span>
                    </div>
                  ) : (
                    <div className="mb-4 flex h-48 w-full flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border-light)] bg-[#FAF9F7] px-4 text-center dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
                      <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[var(--text-muted)] uppercase">
                        0{idx + 1}
                      </span>
                      <span className="mt-1 text-[11px] text-[var(--text-muted)]">
                        {mod.imageLabel}
                      </span>
                    </div>
                  )}

                  <div className="px-1">
                    <h3 className="text-lg font-extrabold tracking-tight text-[var(--text-primary)] dark:text-white">
                      {mod.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)] sm:text-sm">
                      {mod.subtitle}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {mod.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded border border-[#E4E4E2] bg-[#FAF9F7] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--text-primary)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] dark:text-[var(--text-light)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-5 border-t border-[#E4E4E2] px-1 pt-3.5 dark:border-[var(--border-dark)]">
                  <Link
                    href={mod.ctaHref}
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)] dark:text-[var(--text-light)]"
                  >
                    <span>{mod.ctaLabel}</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE FAQ ACCORDION */}
      <section
        id="faq"
        className="border-b border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:py-20"
      >
        <div className="grid w-full gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-4">
            <div className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
              GOVERNANCE &amp; COMPLIANCE
            </div>
            <h2 className="text-2xl font-extrabold tracking-tight text-[var(--text-heading)] dark:text-white sm:text-3xl">
              {config.faqHeading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              Architecture, security controls, and delivery expectations for{" "}
              {config.navLabel.toLowerCase()} environments.
            </p>
          </div>

          <div className="space-y-3 lg:col-span-8">
            {config.faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={`${faq.questionPrefix}-${index}`}
                  className="overflow-hidden rounded-xl border border-[#E4E4E2] bg-[#FAF9F7] transition-colors dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-white dark:text-white dark:hover:bg-[var(--surface-hover-dark)] sm:text-[15px]"
                  >
                    <span className="leading-snug">
                      {faq.questionPrefix}
                      {faq.tag && (
                        <span className="mx-1 inline-block rounded border border-red-200 bg-[#FEF2F2] px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wide text-[var(--accent)] uppercase dark:border-red-900/50 dark:bg-red-950/40">
                          {faq.tag}
                        </span>
                      )}
                      {faq.questionSuffix}
                    </span>
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs transition-transform duration-200 ${
                        isOpen
                          ? "rotate-180 bg-red-50 text-[var(--accent)] dark:bg-red-950/50"
                          : "text-[var(--text-muted)]"
                      }`}
                    >
                      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-4 w-4">
                        <path d="M5 7.5l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </button>

                  {isOpen && (
                    <div className="border-t border-[#E4E4E2] bg-white px-5 py-4 text-sm leading-relaxed text-[var(--text-body)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] dark:text-[var(--text-muted-light)]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. SPLIT CONSULTATION SHOWCASE */}
      <section
        id="consult"
        className="border-b border-[var(--border-light)] bg-[#FAF9F7] py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:py-20"
      >
        <div className="w-full px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-2xl border border-[#E4E4E2] bg-white p-6 shadow-xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                TECHNICAL ARCHITECTURE REVIEW
              </div>
              <h2 className="text-2xl font-extrabold tracking-tight text-[var(--text-heading)] dark:text-white sm:text-3xl">
                {config.consultHeading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)] sm:text-base">
                {config.consultSubheading}
              </p>
              <div className="mt-6">
                <Link
                  href={config.consultCtaHref}
                  className="inline-flex min-h-11 items-center justify-center rounded-[6px] bg-[var(--accent)] px-6 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
                >
                  {config.consultCtaLabel} &rarr;
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              {config.heroImageSrc ? (
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#E4E4E2] bg-[#FAF9F7] dark:border-[var(--border-dark)]">
                  <Image
                    src={config.heroImageSrc}
                    alt={config.showcaseImageLabel}
                    fill
                    sizes="(max-width: 1024px) 100vw, 520px"
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="flex aspect-[16/10] w-full flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border-light)] bg-[#FAF9F7] px-6 text-center dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
                  <span className="font-mono text-xs font-semibold tracking-[0.22em] text-[var(--text-muted)] uppercase">
                    {config.navLabel}
                  </span>
                  <span className="mt-1.5 text-xs text-[var(--text-muted)]">
                    {config.showcaseImageLabel}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 7. BOTTOM CTA */}
      <BottomCtaSection
        bottomCta={{
          heading: config.bottomCta.heading,
          description: config.bottomCta.description,
          primaryCta: {
            label: config.bottomCta.primaryLabel,
            href: config.bottomCta.primaryHref,
          },
          secondaryCta: {
            label: config.bottomCta.secondaryLabel,
            href: config.bottomCta.secondaryHref,
          },
        }}
      />
    </div>
  );
}
