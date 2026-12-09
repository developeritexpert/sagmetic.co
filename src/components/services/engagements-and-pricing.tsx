import Link from "next/link";
import type { ServicePageData } from "./service-page.types";

export function EngagementModelsSection({
  engagements,
}: {
  engagements: NonNullable<ServicePageData["engagements"]>;
}) {
  return (
    <section className="border-y border-[var(--border-light)] bg-[var(--surface-hero)]/55 bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line)_1px,transparent_1px)] bg-[length:64px_64px] py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <div className="max-w-[580px]">
          <span className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
            {engagements.eyebrow}
          </span>
          <h2 className="mt-2.5 mb-3 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            {engagements.heading}
          </h2>
          <p className="m-0 text-[13px] leading-[1.6] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            {engagements.description}
          </p>
        </div>

        <div className="mt-9 grid grid-cols-3 gap-0 overflow-hidden rounded-[6px] border border-[var(--border-light)] bg-white dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] max-[900px]:grid-cols-1">
          {engagements.models.map((model, index) => (
            <div
              className={`relative flex flex-col p-7 ${
                index > 0 ? "border-l border-[var(--border-light)] dark:border-[var(--border-dark)] max-[900px]:border-t max-[900px]:border-l-0" : ""
              } ${
                model.featured
                  ? "ring-1 ring-inset ring-[var(--accent)]"
                  : ""
              }`}
              key={model.title}
            >
              {model.badge ? (
                <span className="absolute top-3 right-3 rounded-[3px] bg-[var(--accent)] px-2 py-0.5 font-mono text-[8px] font-semibold tracking-[.1em] text-white uppercase">
                  {model.badge}
                </span>
              ) : null}

              <div className="grid h-8 w-8 place-items-center rounded-[6px] border border-[var(--border-light)] bg-[var(--surface-hero)] text-[var(--accent)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] dark:text-[var(--accent-soft)]">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M12 3v18M3 12h18" strokeLinecap="round" />
                </svg>
              </div>

              <h3 className="mt-5 mb-0.5 font-sans text-[15px] font-semibold tracking-[-.02em] text-[var(--text-primary)] dark:text-[var(--text-light)]">
                {model.title}
              </h3>
              <div className="font-sans text-[14px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light-muted)]">
                {model.subtitle}
              </div>
              <div className="mt-2 font-mono text-[9px] font-semibold tracking-[.1em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
                {model.eyebrow}
              </div>

              <p className="mt-3.5 mb-0 text-[11.5px] leading-[1.6] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                {model.description}
              </p>

              <ul className="mt-5 mb-6 space-y-2 border-t border-[var(--border-light)] pt-4 p-0 text-[11px] text-[var(--text-body)] dark:border-[var(--border-dark)] dark:text-[var(--text-light-muted)]">
                {model.bullets.map((bullet) => (
                  <li className="flex items-center gap-2" key={bullet}>
                    <span className="text-[var(--accent)]" aria-hidden="true">✓</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <Link
                className={`mt-auto inline-flex min-h-9 w-full items-center justify-center gap-2 rounded-[4px] border text-[11px] font-semibold transition-colors ${
                  model.featured
                    ? "border-[var(--accent)] bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)]"
                    : "border-[var(--border-light)] bg-[var(--surface-hero)] text-[var(--text-primary)] hover:bg-[var(--surface-hover)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] dark:text-[var(--text-light)] dark:hover:bg-[var(--surface-hover-dark)]"
                }`}
                href={model.ctaHref}
              >
                {model.ctaLabel} <span aria-hidden="true">→</span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PricingTableSection({
  pricing,
}: {
  pricing: NonNullable<ServicePageData["pricing"]>;
}) {
  return (
    <section className="border-t border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[560px]">
            <span className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase">
              {pricing.eyebrow}
            </span>
            <h2 className="mt-2.5 mb-3 font-sans text-[clamp(28px,3.2vw,36px)] font-semibold leading-[1.12] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              {pricing.heading}
            </h2>
            <p className="m-0 text-[13.5px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              {pricing.description}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-light)] bg-[var(--surface-hero)]/70 px-3.5 py-1.5 font-mono text-[10px] font-semibold tracking-[.08em] text-[var(--text-muted)] uppercase dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-muted-light)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
            <span>Includes QA · DevOps · PM</span>
          </div>
        </div>

        {/* Column headers */}
        <div className="mt-10 hidden grid-cols-[1.2fr_0.85fr_0.75fr_1.9fr] gap-6 border-b border-[var(--border-light)] pb-3 font-mono text-[9.5px] font-semibold tracking-[.14em] text-[var(--text-muted)] uppercase dark:border-[var(--border-dark)] dark:text-[var(--text-muted-light)] min-[860px]:grid">
          <span>Engagement</span>
          <span>Pricing</span>
          <span>Timeline</span>
          <span>What it buys</span>
        </div>

        {/* Editorial rows */}
        <div className="divide-y divide-[var(--border-light)] border-b border-[var(--border-light)] dark:divide-[var(--border-dark)] dark:border-[var(--border-dark)]">
          {pricing.rows.map((row, index) => (
            <div
              key={row.engagement}
              className="group relative grid grid-cols-[1.2fr_0.85fr_0.75fr_1.9fr] items-center gap-6 py-5 transition-colors hover:bg-[var(--surface-hero)]/55 dark:hover:bg-[var(--surface-raised-dark)]/50 max-[859px]:grid-cols-1 max-[859px]:gap-2.5"
            >
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-[2px] scale-y-0 bg-[var(--accent)] transition-transform duration-200 group-hover:scale-y-100"
              />

              <div className="flex items-center gap-3 pl-2">
                <span className="font-mono text-[10px] font-semibold text-[var(--accent)]">
                  0{index + 1}
                </span>
                <span className="font-sans text-[15px] font-semibold tracking-[-.015em] text-[var(--text-primary)] dark:text-[var(--text-light)]">
                  {row.engagement}
                </span>
              </div>

              <div className="font-mono text-[11px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)] max-[859px]:pl-7">
                {row.range}
              </div>

              <div className="max-[859px]:pl-7">
                <span className="inline-flex items-center rounded-full border border-[var(--border-light)] bg-[var(--surface-hero)]/80 px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-[var(--text-primary)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-light)]">
                  {row.timeline}
                </span>
              </div>

              <div className="flex items-center justify-between gap-4 pr-2 max-[859px]:pl-7">
                <p className="m-0 text-[12.5px] leading-[1.6] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                  {row.whatItBuys}
                </p>
                <Link
                  href="/contact"
                  className="shrink-0 font-mono text-[10.5px] font-semibold text-[var(--accent)] opacity-0 transition-opacity group-hover:opacity-100 max-[859px]:hidden"
                >
                  Scope →
                </Link>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-7 mb-0 max-w-[700px] border-l-2 border-[var(--accent)]/40 pl-4 text-[11.5px] leading-[1.65] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
          {pricing.footnote}
        </p>
      </div>
    </section>
  );
}

export function PartnerEvaluationSection({
  evaluation,
}: {
  evaluation: NonNullable<ServicePageData["evaluation"]>;
}) {
  return (
    <section className="border-t border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <div className="max-w-[540px]">
          <span className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
            {evaluation.eyebrow}
          </span>
          <h2 className="mt-2.5 mb-3 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            {evaluation.heading}
          </h2>
          <p className="m-0 text-[13px] leading-[1.6] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            {evaluation.description}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-3 gap-x-8 gap-y-9 max-[900px]:grid-cols-2 max-[560px]:grid-cols-1">
          {evaluation.questions.map((item) => (
            <div key={item.question}>
              <h3 className="m-0 font-sans text-[13px] font-semibold tracking-[-.015em] text-[var(--text-primary)] dark:text-[var(--text-light)]">
                {item.question}
              </h3>
              <p className="mt-2 mb-0 text-[11.5px] leading-[1.65] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                {item.answer}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-10 mb-0 text-[11px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
          {evaluation.guideNotePrefix}{" "}
          <Link
            className="underline decoration-[var(--border-light)] underline-offset-4 hover:text-[var(--accent)]"
            href={evaluation.guideLinkHref}
          >
            {evaluation.guideLinkLabel}
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
