"use client";

import { useState } from "react";
import Link from "next/link";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { RegulatedIndustryConfig, RegulatedPillar } from "./regulated-industry-data";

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

export function RegulatedIndustryTemplate({ config }: { config: RegulatedIndustryConfig }) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(1);

  return (
    <div className="bg-white text-zinc-900">
      {/* 1. Editorial Header + Jump Pills + Full-Width Hero Image Banner */}
      <section className="relative overflow-hidden border-b border-zinc-200/80 bg-white pt-10 pb-0">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[760px] -translate-x-1/2 rounded-full bg-red-500/[0.06] blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl px-6">
          <div className="flex flex-col gap-6 pb-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-red-600 uppercase">
                {config.navLabel}
              </p>
              <h1 className="mt-2 text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.03]">
                {config.heroTitle}{" "}
                <span className="text-red-600">{config.heroAccent}</span>
              </h1>
            </div>

            <nav aria-label="Page sections" className="flex flex-wrap gap-2">
              {[
                { label: "Capabilities", href: "#capabilities" },
                { label: "Compliance", href: "#compliance" },
                { label: "FAQ", href: "#faq" },
                { label: "Modules", href: "#modules" },
                { label: "Consult", href: "#consult" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-full border border-zinc-200 bg-[#F7F5F2] px-3.5 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-700"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* Wide Framed Hero Image */}
        <div className="mx-auto max-w-6xl px-6 pb-10">
          {config.heroImageSrc ? (
            <div className="h-64 w-full overflow-hidden rounded-2xl border border-zinc-200/90 bg-[#F7F5F2] shadow-sm sm:h-80 lg:h-[360px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={config.heroImageSrc}
                alt={config.heroImageLabel}
                className="h-full w-full object-cover"
              />
            </div>
          ) : (
            <div className="flex h-64 w-full flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-300 bg-[#F7F5F2] px-6 text-center sm:h-80 lg:h-[360px]">
              <span className="font-mono text-sm font-semibold tracking-[0.22em] text-zinc-500 uppercase">
                IMAGE
              </span>
              <span className="mt-1.5 text-xs text-zinc-400">
                {config.heroImageLabel}
              </span>
            </div>
          )}
        </div>
      </section>

      {/* 2. Warm Tonal Band: Overview Statement + 3-Card Pillars + 3-Card Compliance Cadence */}
      <section
        id="capabilities"
        className="border-b border-zinc-200/80 bg-[#F7F5F2] py-16 lg:py-20"
      >
        <div className="mx-auto max-w-6xl px-6">
          {/* Centered Badge & Editorial Statement */}
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full border border-zinc-900/15 bg-white px-4 py-1 font-mono text-[11px] font-semibold tracking-[0.16em] text-zinc-800 uppercase">
              {config.overviewBadge}
            </span>
            <p className="mt-5 text-xl leading-relaxed font-medium text-zinc-800 sm:text-2xl">
              {config.overviewStatement}
            </p>
          </div>

          {/* 3-Card Core Pillars */}
          <div className="mt-14">
            <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
              {config.pillarsHeading}
            </h2>

            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {config.pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="flex flex-col rounded-2xl border border-red-200/70 bg-white p-7 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-red-300 hover:shadow-md"
                >
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600">
                    <PillarIcon iconKey={pillar.iconKey} />
                  </div>
                  <h3 className="mt-5 text-center text-xl font-bold tracking-tight text-zinc-900">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-center text-sm leading-relaxed text-zinc-600">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex justify-center">
              <Link
                href={config.pillarsCtaHref}
                className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-6 py-2.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-red-600"
              >
                {config.pillarsCtaLabel}
              </Link>
            </div>
          </div>

          {/* 3-Card Compliance & Delivery Strip */}
          <div id="compliance" className="mt-14">
            <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
              {config.cadenceHeading}
            </h2>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {config.cadences.map((item) => (
                <div
                  key={item.label}
                  className={`rounded-xl border px-5 py-4 ${
                    item.accent === "primary"
                      ? "border-red-600 bg-red-600 text-white"
                      : "border-zinc-200 bg-white text-zinc-900"
                  }`}
                >
                  <p
                    className={`text-base font-bold ${
                      item.accent === "primary" ? "text-white" : "text-zinc-900"
                    }`}
                  >
                    {item.label}
                  </p>
                  <p
                    className={`mt-1 font-mono text-xs ${
                      item.accent === "primary" ? "text-red-100" : "text-zinc-500"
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

      {/* 3. Legacy Stats Bar */}
      <ServiceStatsBar
        stats={config.stats.map((stat) => ({
          value: stat.value,
          label: stat.label,
          note: stat.sub,
        }))}
      />

      {/* 4. Cool Neutral Band: Interactive FAQ Accordion */}
      <section
        id="faq"
        className="border-y border-zinc-200/80 bg-[#F4F5F7] py-16 lg:py-20"
      >
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            {config.faqHeading}
          </h2>

          <div className="mt-6 space-y-3">
            {config.faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={`${faq.questionPrefix}-${index}`}
                  className="overflow-hidden rounded-xl border border-zinc-200/90 bg-white transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-50 sm:text-[15px]"
                  >
                    <span className="leading-snug">
                      {faq.questionPrefix}
                      {faq.tag && (
                        <span className="mx-1 inline-block rounded-full border border-red-200 bg-red-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold tracking-wide text-red-700 uppercase">
                          {faq.tag}
                        </span>
                      )}
                      {faq.questionSuffix}
                    </span>
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs transition-transform duration-200 ${
                        isOpen ? "rotate-180 bg-red-50 text-red-600" : "text-zinc-400"
                      }`}
                    >
                      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-4 w-4">
                        <path d="M5 7.5l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </button>

                  {isOpen && (
                    <div className="border-t border-zinc-100 px-5 py-4 text-sm leading-relaxed text-zinc-600">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Soft Rose Tonal Band: 6-Card Modules Grid */}
      <section
        id="modules"
        className="border-b border-zinc-200/80 bg-[#FFF5F5] py-16 lg:py-20"
      >
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            {config.modulesHeading}
          </h2>

          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {config.modules.map((mod) => (
              <div
                key={mod.title}
                className="flex flex-col rounded-2xl border border-red-200/70 bg-white p-4 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-red-300 hover:shadow-md"
              >
                {config.heroImageSrc ? (
                  <div className="h-44 w-full overflow-hidden rounded-xl border border-zinc-200/80 bg-[#F7F5F2]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={config.heroImageSrc}
                      alt={mod.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="flex h-44 w-full flex-col items-center justify-center rounded-xl border border-dashed border-zinc-300 bg-[#F7F5F2] px-4 text-center">
                    <span className="font-mono text-xs font-semibold tracking-[0.2em] text-zinc-500 uppercase">
                      IMAGE
                    </span>
                    <span className="mt-1 text-[11px] text-zinc-400">
                      {mod.imageLabel}
                    </span>
                  </div>
                )}

                <div className="flex flex-1 flex-col px-1 pt-4 pb-1">
                  <h3 className="text-lg font-bold tracking-tight text-zinc-900">
                    {mod.title}
                  </h3>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-zinc-600 sm:text-sm">
                    {mod.subtitle}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {mod.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-red-200/80 bg-red-50/70 px-2.5 py-0.5 font-mono text-[10px] font-medium text-red-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 border-t border-zinc-100 pt-3">
                    <Link
                      href={mod.ctaHref}
                      className="inline-flex items-center rounded-full border border-zinc-300 bg-white px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-zinc-800 uppercase transition-colors hover:border-red-600 hover:bg-red-600 hover:text-white"
                    >
                      {mod.ctaLabel}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Consultation Callout + Framed Showcase Image */}
      <section id="consult" className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            {config.consultHeading}
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-zinc-600 sm:text-base">
            {config.consultSubheading}
          </p>
          <div className="mt-6">
            <Link
              href={config.consultCtaHref}
              className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-6 py-2.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-red-600"
            >
              {config.consultCtaLabel}
            </Link>
          </div>

          {config.heroImageSrc ? (
            <div className="mt-10 h-64 w-full overflow-hidden rounded-2xl border border-zinc-200/90 bg-[#F7F5F2] shadow-sm sm:h-80">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={config.heroImageSrc}
                alt={config.showcaseImageLabel}
                className="h-full w-full object-cover"
              />
            </div>
          ) : (
            <div className="mt-10 flex h-64 w-full flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-300 bg-[#F7F5F2] px-6 text-center sm:h-80">
              <span className="font-mono text-sm font-semibold tracking-[0.22em] text-zinc-500 uppercase">
                IMAGE
              </span>
              <span className="mt-1.5 text-xs text-zinc-400">
                {config.showcaseImageLabel}
              </span>
            </div>
          )}
        </div>
      </section>

      {/* 7. Legacy Bottom CTA */}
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
