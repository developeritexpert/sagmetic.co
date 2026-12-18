import Link from "next/link";
import { StaffingIntegrationVisual } from "./staffing-integration-visual";

const heroContent = {
  badge: "Staff Augmentation",
  title: "Senior engineers inside your team,",
  accentTitle: "shipping from week one.",
  description:
    "Add vetted senior engineers directly into your Slack, repositories, and sprint rituals — without six months of recruiting or agency middle-management. Full US-hours overlap, your engineering process, and clean ramp-off when the milestone ships.",
  primaryCta: {
    label: "Request engineers",
    href: "/contact?offer=staffing",
  },
  secondaryCta: {
    label: "How onboarding works",
    href: "#onboarding",
  },
  highlights: [
    "Individually interviewed",
    "US-hours overlap",
    "Your repo, your tools",
  ],
};

export function StaffingHeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--border-light)] bg-white bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line)_1px,transparent_1px)] bg-[length:64px_64px] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
      <div className="mx-auto grid w-[min(1280px,calc(100%-48px))] grid-cols-[0.82fr_1.18fr] items-center gap-8 py-8 lg:gap-12 lg:py-10 max-[960px]:grid-cols-1 max-[960px]:py-8 max-[560px]:w-[calc(100%-32px)]">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-light)] bg-white px-3 py-1 font-mono text-[10px] font-medium tracking-[.04em] text-[var(--text-muted)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-muted-light)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
            <span>{heroContent.badge}</span>
          </div>

          <h1 className="mt-6 mb-5 font-sans text-[clamp(38px,4.5vw,56px)] font-semibold leading-[1.06] tracking-[-.04em] text-[var(--text-hero)] dark:text-[var(--text-light-hero)]">
            <span>{heroContent.title}</span>
            <br />
            <span className="text-[var(--accent)]">{heroContent.accentTitle}</span>
          </h1>

          <p className="m-0 max-w-[540px] text-[15px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-light-muted)]">
            {heroContent.description}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              className="inline-flex min-h-10 items-center justify-center gap-2 rounded-[5px] border border-[var(--accent)] bg-[var(--accent)] px-5 text-[12px] font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
              href={heroContent.primaryCta.href}
            >
              <span>{heroContent.primaryCta.label}</span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link
              className="inline-flex min-h-10 items-center justify-center rounded-[5px] border border-[var(--border-light)] bg-white px-5 text-[12px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-light)] dark:hover:bg-[var(--surface-hover-dark)]"
              href={heroContent.secondaryCta.href}
            >
              {heroContent.secondaryCta.label}
            </Link>
          </div>

          <ul className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 p-0 text-[11px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
            {heroContent.highlights.map((item) => (
              <li className="flex items-center gap-1.5" key={item}>
                <span className="text-[var(--accent)]" aria-hidden="true">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Animated Embedded Engineer Flow */}
        <div className="relative min-w-0">
          <StaffingIntegrationVisual />
        </div>
      </div>
    </section>
  );
}
