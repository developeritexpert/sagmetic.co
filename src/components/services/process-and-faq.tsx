import Link from "next/link";
import type { ServicePageData, TimelinePhase } from "./service-page.types";
import { EngineeringPipeline } from "./engineering-pipeline";

export const defaultTimelinePhases: TimelinePhase[] = [
  {
    week: "WK 1–2",
    title: "Discovery",
    description: "Scope, risks, architecture",
    tone: "neutral",
  },
  {
    week: "WK 2–4",
    title: "Design",
    description: "Flows, UI, data model",
    tone: "accent",
  },
  {
    week: "WK 3–10",
    title: "Build",
    description: "Two-week increments",
    tone: "accent",
  },
  {
    week: "WK 9–11",
    title: "Harden",
    description: "QA, load, security",
    tone: "amber",
  },
  {
    week: "WK 12",
    title: "Launch",
    description: "Cutover and runbook",
    tone: "emerald",
  },
  {
    week: "ONGOING",
    title: "Operate",
    description: "SLA, iteration",
    tone: "accent",
    highlighted: true,
  },
];

const phaseToneStyles: Record<
  NonNullable<TimelinePhase["tone"]>,
  {
    node: string;
    badge: string;
    bar: string;
  }
> = {
  neutral: {
    node: "border-[var(--text-muted)] text-[var(--text-primary)] bg-white dark:bg-[var(--surface-dark)] dark:text-[var(--text-light)]",
    badge:
      "border-[var(--border-light)] bg-[#f7f7f8] text-[var(--text-muted)] dark:border-[var(--border-dark)] dark:bg-white/5 dark:text-[var(--text-muted-light)]",
    bar: "bg-[var(--text-muted)]/35",
  },
  accent: {
    node: "border-[var(--accent)] text-[var(--accent)] bg-white dark:bg-[var(--surface-dark)]",
    badge:
      "border-[var(--accent)]/20 bg-[var(--accent)]/[0.06] text-[var(--accent)]",
    bar: "bg-[var(--accent)]",
  },
  amber: {
    node: "border-amber-600 text-amber-700 bg-white dark:bg-[var(--surface-dark)] dark:text-amber-400",
    badge:
      "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-400",
    bar: "bg-amber-500",
  },
  emerald: {
    node: "border-emerald-600 text-emerald-700 bg-white dark:bg-[var(--surface-dark)] dark:text-emerald-400",
    badge:
      "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
    bar: "bg-emerald-500",
  },
};

export function TimelineSection({
  timeline,
}: {
  timeline: NonNullable<ServicePageData["timeline"]>;
}) {
  return (
    <section className="border-t border-[var(--border-light)] bg-[#fafafa] py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <div className="max-w-[580px]">
          <span className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase">
            {timeline.eyebrow}
          </span>
          <h2 className="mt-2.5 mb-3 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            {timeline.heading}
          </h2>
          <p className="m-0 text-[13.5px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            {timeline.description}
          </p>
        </div>

        <div className="relative mt-14">
          {/* Continuous desktop rail connecting all phase nodes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[18px] right-8 left-8 hidden h-px bg-gradient-to-r from-[var(--border-light)] via-[var(--accent)]/40 to-[var(--accent)] min-[961px]:block dark:via-[var(--accent)]/50"
          />

          <div className="grid grid-cols-6 gap-4 max-[960px]:grid-cols-3 max-[960px]:gap-6 max-[560px]:grid-cols-1 max-[560px]:gap-5">
            {timeline.phases.map((phase, index) => {
              const tone = phase.tone ?? "neutral";
              const styles = phaseToneStyles[tone];
              return (
                <div
                  key={phase.title}
                  className="group relative flex flex-col"
                >
                  {/* Numbered node + stem */}
                  <div className="relative z-10 mb-4 flex items-center gap-3 min-[961px]:flex-col min-[961px]:items-start min-[961px]:gap-0">
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 font-mono text-[11px] font-bold tracking-[.06em] shadow-xs transition-all duration-200 group-hover:scale-110 ${styles.node} ${
                        phase.highlighted
                          ? "ring-4 ring-[var(--accent)]/15"
                          : ""
                      }`}
                    >
                      0{index + 1}
                    </div>
                    <div
                      aria-hidden="true"
                      className="hidden h-4 w-px bg-[var(--border-light)] ml-[17px] min-[961px]:block dark:bg-[var(--border-dark)]"
                    />
                  </div>

                  {/* Phase body */}
                  <div
                    className={`relative flex flex-1 flex-col justify-between overflow-hidden rounded-xl border p-4 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:shadow-sm ${
                      phase.highlighted
                        ? "border-[var(--accent)]/30 bg-white shadow-xs dark:border-[var(--accent)]/40 dark:bg-white/[0.04]"
                        : "border-[var(--border-light)] bg-white/85 hover:border-[var(--text-muted)]/40 hover:bg-white dark:border-[var(--border-dark)] dark:bg-white/[0.02] dark:hover:bg-white/[0.04]"
                    }`}
                  >
                    <div>
                      <span
                        className={`inline-flex items-center rounded-full border px-2 py-0.5 font-mono text-[9.5px] font-semibold tracking-[.1em] uppercase ${styles.badge}`}
                      >
                        {phase.week}
                      </span>

                      <h3 className="mt-3 mb-1.5 font-sans text-[16px] font-semibold tracking-[-.02em] text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)] dark:text-[var(--text-light)]">
                        {phase.title}
                      </h3>
                      <p className="m-0 text-[12.5px] leading-[1.55] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                        {phase.description}
                      </p>
                    </div>

                    <div className="mt-4 h-[2px] w-full overflow-hidden rounded-full bg-[var(--border-light)]/70 dark:bg-[var(--border-dark)]">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          phase.highlighted
                            ? "w-full"
                            : "w-1/3 group-hover:w-full"
                        } ${styles.bar}`}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function EngineeringStandardsSection({
  standards,
}: {
  standards: NonNullable<ServicePageData["standards"]>;
}) {
  return (
    <section className="border-y border-[var(--border-light)] bg-[var(--surface-hero)]/45 py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <div className="max-w-[580px]">
          <span className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase">
            {standards.eyebrow}
          </span>
          <h2 className="mt-2.5 mb-3 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            {standards.heading}
          </h2>
          <p className="m-0 text-[13.5px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            {standards.description}
          </p>
        </div>

        <EngineeringPipeline steps={standards.pipeline} />

        <div className="mt-11 grid grid-cols-4 gap-8 max-[900px]:grid-cols-2 max-[560px]:grid-cols-1">
          {standards.pillars.map((pillar, index) => (
            <div
              key={pillar.title}
              className="group relative border-t border-[var(--border-light)] pt-5 dark:border-[var(--border-dark)]"
            >
              <div
                aria-hidden="true"
                className="absolute inset-x-0 -top-px h-[2px] scale-x-0 bg-[var(--accent)] transition-transform duration-300 origin-left group-hover:scale-x-100"
              />
              <span className="font-mono text-[10px] font-semibold text-[var(--accent)]">
                0{index + 1}
              </span>
              <h3 className="mt-2.5 m-0 font-sans text-[14px] font-semibold tracking-[-.015em] text-[var(--text-primary)] dark:text-[var(--text-light)]">
                {pillar.title}
              </h3>
              <p className="mt-2 mb-0 text-[12px] leading-[1.65] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BottomCtaSection({ bottomCta }: { bottomCta: ServicePageData["bottomCta"] }) {
  return (
    <section className="border-t border-[var(--border-light)] bg-white bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line)_1px,transparent_1px)] bg-[length:48px_48px] py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
      <div className="mx-auto w-[min(920px,calc(100%-48px))] rounded-[6px] border border-[var(--border-light)] bg-white px-6 py-12 text-center shadow-[0_6px_24px_rgba(15,23,42,.03)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] max-[560px]:w-[calc(100%-32px)] max-[560px]:py-9">
        {/* <div
          className="mx-auto grid h-8 w-8 place-items-center rounded-[4px] bg-[var(--surface-logo)] font-mono text-[10px] font-bold tracking-[-.1em] text-white"
          aria-hidden="true"
        >
          &lt;/&gt;
        </div> */}
        <h2 className="mt-4 mb-2.5 font-sans text-[clamp(24px,2.8vw,30px)] font-semibold tracking-[-.03em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
          {bottomCta.heading}
        </h2>
        <p className="mx-auto mb-6 max-w-[480px] text-[12.5px] leading-[1.6] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
          {bottomCta.description}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-[5px] border border-[var(--accent)] bg-[var(--accent)] px-5 text-[11.5px] font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
            href={bottomCta.primaryCta.href}
          >
            {bottomCta.primaryCta.label} <span aria-hidden="true">→</span>
          </Link>
          <Link
            className="inline-flex min-h-10 items-center justify-center rounded-[5px] border border-[var(--border-light)] bg-white px-5 text-[11.5px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] dark:text-[var(--text-light)] dark:hover:bg-[var(--surface-hover-dark)]"
            href={bottomCta.secondaryCta.href}
          >
            {bottomCta.secondaryCta.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
