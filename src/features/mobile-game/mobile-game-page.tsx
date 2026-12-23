import Link from "next/link";
import { GridCardsSection, ComparisonTableSection } from "@/components/services/extra-sections";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { MobileGameConfig } from "./mobile-game-data";

export function MobileGamePageSections({ config }: { config: MobileGameConfig }) {
  return (
    <>
      {/* Hero Section matching AI Platform layout (left content + right emblem aura) */}
      <section
        aria-labelledby={`${config.slug}-heading`}
        className="relative isolate overflow-hidden border-b border-[var(--border-light)] bg-white dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]"
      >
        {/* Right Ambient Platform Emblem */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 flex w-[46%] max-w-[540px] items-center justify-center pb-8 max-[960px]:w-full max-[960px]:max-w-none max-[960px]:opacity-15"
        >
          <div
            className="absolute -inset-12 blur-2xl"
            style={{
              background: `radial-gradient(circle at 55% 48%, ${config.auraColor}, rgba(220,38,38,0.10) 58%, transparent 78%)`,
            }}
          />
          <svg
            viewBox="0 0 24 24"
            className="relative h-64 w-64 opacity-85 [mask-image:linear-gradient(to_left,black_75%,transparent_100%)] sm:h-72 sm:w-72"
            fill={`#${config.icon.hex}`}
          >
            <path d={config.icon.path} />
          </svg>
        </div>

        {/* Left Ambient Text Aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-[62%] bg-[radial-gradient(ellipse_75%_65%_at_28%_48%,rgba(220,38,38,0.06),transparent_76%)] blur-2xl"
        />

        {/* Left Content Column */}
        <div className="relative mx-auto flex min-h-[520px] w-[min(1160px,calc(100%-48px))] items-center py-20 max-[960px]:min-h-[460px] max-[560px]:w-[calc(100%-32px)] max-[560px]:py-14">
          <div className="w-[min(640px,100%)]">
            <div className="mb-4 flex items-center gap-3">
              <span className="font-mono text-[10.5px] font-semibold tracking-[.16em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
                {config.eyebrow}
              </span>
              <span className="h-[2px] w-8 bg-[var(--accent)]" aria-hidden="true" />
            </div>

            <h1
              id={`${config.slug}-heading`}
              className="m-0 font-sans text-[clamp(36px,4.5vw,56px)] font-bold leading-[1.03] tracking-[-.045em] text-[var(--text-hero)] dark:text-[var(--text-light-hero)]"
            >
              <span className="block md:whitespace-nowrap">{config.titleLine1}</span>
              <span className="mt-1 block text-[var(--accent)] md:whitespace-nowrap">
                {config.titleLine2}
              </span>
            </h1>

            <p className="mt-5 mb-0 max-w-[540px] text-[15px] leading-[1.68] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              {config.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href={config.primaryCta.href}
                className="inline-flex min-h-10 items-center justify-center rounded-[6px] bg-[var(--accent)] px-5 text-[12.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
              >
                {config.primaryCta.label} →
              </Link>
              <Link
                href={config.secondaryCta.href}
                className="inline-flex min-h-10 items-center justify-center rounded-[6px] border border-[var(--border-light)] bg-white px-5 text-[12.5px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-light)]"
              >
                {config.secondaryCta.label}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ServiceStatsBar stats={config.stats} />
      <GridCardsSection data={config.capabilities} />
      <ComparisonTableSection data={config.matrix} />
      <FaqAccordionSection faq={config.faq} variant="split" />
      <BottomCtaSection bottomCta={config.bottomCta} />
    </>
  );
}
