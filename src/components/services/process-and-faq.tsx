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

const phaseTopColor: Record<NonNullable<TimelinePhase["tone"]>, string> = {
  neutral: "border-t-[var(--text-muted)]",
  accent: "border-t-[var(--accent)]",
  amber: "border-t-amber-600",
  emerald: "border-t-emerald-600",
};

const phaseDotColor: Record<NonNullable<TimelinePhase["tone"]>, string> = {
  neutral: "border-[var(--text-muted)]",
  accent: "border-[var(--accent)]",
  amber: "border-amber-600",
  emerald: "border-emerald-600",
};

export function TimelineSection({
  timeline,
}: {
  timeline: NonNullable<ServicePageData["timeline"]>;
}) {
  return (
    <section className="border-t border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <div className="max-w-[540px]">
          <span className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
            {timeline.eyebrow}
          </span>
          <h2 className="mt-2.5 mb-3 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            {timeline.heading}
          </h2>
          <p className="m-0 text-[13px] leading-[1.6] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            {timeline.description}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-6 gap-3 max-[960px]:grid-cols-3 max-[560px]:grid-cols-2">
          {timeline.phases.map((phase) => {
            const tone = phase.tone ?? "neutral";
            return (
              <div className="relative" key={phase.title}>
                <div className="mb-3 font-mono text-[9px] font-semibold tracking-[.1em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
                  {phase.week}
                </div>
                <div className="relative mb-3 flex items-center">
                  <span
                    className={`h-2.5 w-2.5 rounded-full border-2 bg-white dark:bg-[var(--surface-dark)] ${phaseDotColor[tone]}`}
                    aria-hidden="true"
                  />
                  <div className="h-px flex-1 bg-[var(--border-light)] dark:bg-[var(--border-dark)]" />
                </div>
                <div
                  className={`min-h-[104px] rounded-[4px] border border-t-2 border-[var(--border-light)] p-3.5 dark:border-[var(--border-dark)] ${phaseTopColor[tone]} ${
                    phase.highlighted
                      ? "bg-[var(--accent)]/5 dark:bg-[var(--accent)]/12"
                      : "bg-white dark:bg-[var(--surface-raised-dark)]"
                  }`}
                >
                  <h3 className="m-0 font-sans text-[13px] font-semibold text-[var(--text-primary)] dark:text-[var(--text-light)]">
                    {phase.title}
                  </h3>
                  <p className="mt-1.5 mb-0 text-[11px] leading-[1.5] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                    {phase.description}
                  </p>
                </div>
              </div>
            );
          })}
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
    <section className="border-y border-[var(--border-light)] bg-[var(--surface-hero)]/45 py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <div className="max-w-[580px]">
          <span className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
            {standards.eyebrow}
          </span>
          <h2 className="mt-2.5 mb-3 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            {standards.heading}
          </h2>
          <p className="m-0 text-[13px] leading-[1.6] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            {standards.description}
          </p>
        </div>

        <EngineeringPipeline steps={standards.pipeline} />

        <div className="mt-9 grid grid-cols-4 gap-8 max-[900px]:grid-cols-2 max-[560px]:grid-cols-1">
          {standards.pillars.map((pillar) => (
            <div key={pillar.title}>
              <h3 className="m-0 font-sans text-[12.5px] font-semibold text-[var(--text-primary)] dark:text-[var(--text-light)]">
                {pillar.title}
              </h3>
              <p className="mt-2 mb-0 text-[11.5px] leading-[1.6] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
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
        <div
          className="mx-auto grid h-8 w-8 place-items-center rounded-[4px] bg-[var(--surface-logo)] font-mono text-[10px] font-bold tracking-[-.1em] text-white"
          aria-hidden="true"
        >
          &lt;/&gt;
        </div>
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
