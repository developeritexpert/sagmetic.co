"use client";

import { useState } from "react";
import Link from "next/link";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { FaqItem } from "@/components/services/service-page.types";

type ProductType = "MVP / v1" | "SaaS Platform" | "AI Product" | "Enterprise Portal";
type ComplexityTier = "Focused" | "Standard" | "Multi-Workflow";

const basePricing: Record<ProductType, { minK: number; maxK: number; weeks: number; pod: string }> = {
  "MVP / v1": { minK: 22, maxK: 35, weeks: 6, pod: "Tech Lead + 2 Full-Stack + QA" },
  "SaaS Platform": { minK: 38, maxK: 58, weeks: 9, pod: "Tech Lead + 2 Full-Stack + DevOps/QA" },
  "AI Product": { minK: 32, maxK: 50, weeks: 8, pod: "AI Architect + Full-Stack + Eval QA" },
  "Enterprise Portal": { minK: 55, maxK: 85, weeks: 12, pod: "Principal + 3 Senior + QA + DevOps" },
};

const complexityMultiplier: Record<ComplexityTier, number> = {
  Focused: 1,
  Standard: 1.25,
  "Multi-Workflow": 1.55,
};

const addOnModules = [
  { id: "auth", label: "SSO / SAML & Role-Based Access", addK: 4, addWeeks: 1 },
  { id: "billing", label: "Stripe Billing & Usage Metering", addK: 5, addWeeks: 1 },
  { id: "ai", label: "RAG / Document AI Pipeline", addK: 8, addWeeks: 2 },
  { id: "mobile", label: "iOS / Android Companion App", addK: 14, addWeeks: 3 },
  { id: "erp", label: "ERP / Accounting Webhook Sync", addK: 7, addWeeks: 2 },
  { id: "soc2", label: "SOC 2 Audit Trail & Hardening", addK: 6, addWeeks: 1 },
];

const costDrivers = [
  {
    num: "01",
    title: "Workflow Count",
    desc: "One complete end-to-end user loop costs 60% less than five partially built dashboards.",
    tilt: "-rotate-2",
  },
  {
    num: "02",
    title: "Legacy Integrations",
    desc: "Clean REST/GraphQL APIs take days; undocumented ERPs or custom EDI pipelines add buffer.",
    tilt: "rotate-1",
  },
  {
    num: "03",
    title: "Compliance Scope",
    desc: "HIPAA, SOC 2, and immutable audit logs require dedicated policy and encryption testing.",
    tilt: "-rotate-1",
  },
  {
    num: "04",
    title: "Platform Targets",
    desc: "Responsive web ships fastest; adding native iOS/Android or offline sync adds parallel tracks.",
    tilt: "rotate-2",
  },
];

const faqs: FaqItem[] = [
  {
    question: "How accurate is this software cost calculator?",
    paragraphs: [
      "It reflects real fixed-scope milestone ranges from 315+ builds we have shipped. After a 30-minute technical call and scope review, we lock a concrete milestone price.",
    ],
  },
  {
    question: "Do you work on fixed scope or hourly retainers?",
    paragraphs: [
      "Both. Focused v1 builds and MVPs run on fixed-scope milestones, while ongoing product roadmaps or embedded teams run on predictable monthly pod contracts.",
    ],
  },
  {
    question: "Is cloud hosting or third-party API usage included?",
    paragraphs: [
      "All infrastructure deploys directly into your own AWS, GCP, Azure, or Vercel account, so you pay cloud and LLM providers at cost with zero agency markup.",
    ],
  },
];

export function CalculatorPageSections() {
  const [productType, setProductType] = useState<ProductType>("SaaS Platform");
  const [complexity, setComplexity] = useState<ComplexityTier>("Focused");
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>(["auth", "billing"]);

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const base = basePricing[productType];
  const mult = complexityMultiplier[complexity];
  const addOnCost = addOnModules
    .filter((m) => selectedAddOns.includes(m.id))
    .reduce((sum, m) => sum + m.addK, 0);
  const addOnWeeks = addOnModules
    .filter((m) => selectedAddOns.includes(m.id))
    .reduce((sum, m) => sum + m.addWeeks, 0);

  const minEstimate = Math.round(base.minK * mult + addOnCost);
  const maxEstimate = Math.round(base.maxK * mult + addOnCost * 1.15);
  const totalWeeks = Math.round(base.weeks * (mult > 1.2 ? 1.25 : 1) + addOnWeeks);

  return (
    <div className="bg-white text-[var(--text-primary)] dark:bg-[var(--surface-dark)] dark:text-[var(--text-light)]">
      {/* 1. HERO */}
      <section className="relative overflow-hidden border-b border-[var(--border-light)] bg-[#FAF9F7] pt-16 pb-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:pt-24 lg:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 65% 50% at 50% 0%, rgba(220, 46, 39, 0.1), transparent 70%), linear-gradient(to right, rgba(9,9,11,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(9,9,11,0.04) 1px, transparent 1px)",
            backgroundSize: "100% 100%, 48px 48px, 48px 48px",
          }}
        />

        <div className="relative z-10 mx-auto w-[min(1280px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-200 bg-[#FEF2F2] px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--accent)] dark:border-red-900/50 dark:bg-red-950/40">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              <span>TOOLS &amp; READING &bull; SOFTWARE COST CALCULATOR</span>
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.03] tracking-tight text-[var(--text-hero)] dark:text-[var(--text-light-hero)] sm:text-6xl lg:text-[68px]">
              Transparent Scope.{" "}
              <span className="mt-2 inline-block rounded-xl bg-[var(--accent)] px-4 py-1 text-white shadow-sm">
                Clear Estimate.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)] sm:text-lg">
              Model your software budget and delivery timeline in seconds. Pick your product type, workflow complexity, and core modules—zero email gate required.
            </p>
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {costDrivers.map((d) => (
              <div
                key={d.num}
                className={`rounded-2xl border border-[#E4E4E2] bg-white p-5 shadow-sm transition-transform hover:rotate-0 hover:-translate-y-1 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] ${d.tilt}`}
              >
                <span className="font-mono text-xs font-bold text-[var(--accent)]">{d.num}</span>
                <div className="mt-2 text-base font-extrabold text-[var(--text-primary)] dark:text-white">
                  {d.title}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                  {d.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. DARK INTERACTIVE COST CALCULATOR */}
      <section className="border-b border-[var(--border-light)] bg-[#0B0F12] py-16 text-white dark:border-[var(--border-dark)] lg:py-24">
        <div className="mx-auto w-[min(1280px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="grid gap-8 rounded-3xl border border-zinc-800 bg-[#111719] p-6 sm:p-10 lg:grid-cols-12">
            <div className="space-y-7 lg:col-span-7">
              <div>
                <div className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  1. What are you building?
                </div>
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(basePricing) as ProductType[]).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setProductType(type)}
                      className={`rounded-full px-4 py-2 font-mono text-xs font-semibold transition-colors ${
                        productType === type
                          ? "bg-[var(--accent)] text-white"
                          : "border border-zinc-700 bg-zinc-900 text-zinc-300 hover:border-zinc-500"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  2. Workflow Complexity
                </div>
                <div className="grid grid-cols-3 gap-2.5">
                  {(Object.keys(complexityMultiplier) as ComplexityTier[]).map((tier) => (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => setComplexity(tier)}
                      className={`rounded-xl border px-3 py-3 text-center font-mono text-xs font-semibold transition-colors ${
                        complexity === tier
                          ? "border-[var(--accent)] bg-[#DC2E27]/20 text-white"
                          : "border-zinc-800 bg-zinc-900 text-zinc-400 hover:border-zinc-700"
                      }`}
                    >
                      {tier}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  3. Optional Modules &amp; Integrations
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {addOnModules.map((mod) => {
                    const active = selectedAddOns.includes(mod.id);
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => toggleAddOn(mod.id)}
                        className={`flex items-center justify-between gap-2 rounded-xl border px-4 py-3 text-left text-xs font-semibold transition-colors ${
                          active
                            ? "border-[var(--accent)] bg-[#DC2E27]/15 text-white"
                            : "border-zinc-800 bg-zinc-900/70 text-zinc-400 hover:border-zinc-700"
                        }`}
                      >
                        <span>{mod.label}</span>
                        <span className="font-mono text-[10px] text-[#ff8a84]">
                          +${mod.addK}k
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-[#09090B] p-6 sm:p-8 lg:col-span-5">
              <div>
                <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-zinc-400">
                  ESTIMATED INVESTMENT RANGE
                </div>
                <div className="mt-2 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                  ${minEstimate}k – ${maxEstimate}k
                </div>
                <div className="mt-2 font-mono text-xs font-semibold text-[#ff8a84]">
                  ~{totalWeeks} weeks delivery &bull; Fixed-scope milestones
                </div>

                <div className="mt-6 space-y-3 border-t border-zinc-800 pt-5 font-mono text-xs text-zinc-300">
                  <div className="flex justify-between gap-2">
                    <span className="text-zinc-500">Recommended Pod</span>
                    <span className="text-right font-semibold text-white">{base.pod}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-zinc-500">Code &amp; IP Ownership</span>
                    <span className="font-semibold text-emerald-400">100% Client Owned</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-zinc-500">Selected Add-Ons</span>
                    <span className="font-semibold text-white">{selectedAddOns.length} modules</span>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-3 border-t border-zinc-800 pt-5">
                <Link
                  href={`/contact?topic=calculator&estimate=${minEstimate}k-${maxEstimate}k`}
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--accent)] px-6 font-mono text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
                >
                  Lock a Fixed-Scope Quote &rarr;
                </Link>
                <Link
                  href="/project-scope-template"
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900 px-6 font-mono text-xs font-semibold text-zinc-200 transition-colors hover:border-zinc-500"
                >
                  Open Project Scope Template
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FAQ & CTA */}
      <FaqAccordionSection
        faq={{
          eyebrow: "CALCULATOR FAQ",
          heading: "Questions about software pricing.",
          description: "How fixed-scope estimates work and what is included in every build.",
          items: faqs,
        }}
      />

      <BottomCtaSection
        bottomCta={{
          heading: "Want a concrete milestone breakdown?",
          description:
            "Share your estimate with a senior technical lead. We will map out exact deliverables and timelines.",
          primaryCta: { label: "Request a scope review", href: "/contact?topic=calculator" },
          secondaryCta: { label: "Explore services", href: "/services" },
        }}
      />
    </div>
  );
}

