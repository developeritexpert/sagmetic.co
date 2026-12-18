import Link from "next/link";
import { SprintCadenceVisual } from "./sprint-cadence-visual";

const hero = {
  badge: "Technical Project Management",
  titleDark: "Delivery you can audit,",
  titleAccent: "without status-report theater.",
  description:
    "Software projects rarely fail from bad code alone — they fail in the gap between vague tickets, shifting priorities, and optimistic green status reports. Our technical PMs keep scope, dependencies, and working builds aligned every two weeks.",
  primaryCta: { label: "Talk about delivery", href: "/contact?offer=project-management" },
  secondaryCta: { label: "See our cadence", href: "#cadence" },
  checks: [
    "Technical PMs who read PRs",
    "Working staging URL every sprint",
    "Written scope & risk logs",
  ],
};

export function ProjectManagementHeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--border-light)] bg-white bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line)_1px,transparent_1px)] bg-[length:64px_64px] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
      <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-[1.02fr_.98fr] items-center gap-10 py-14 max-[960px]:grid-cols-1 max-[960px]:py-10 max-[560px]:w-[calc(100%-32px)]">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-light)] bg-white px-3 py-1 font-mono text-[10px] font-medium tracking-[.04em] text-[var(--text-muted)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-muted-light)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
            <span>{hero.badge}</span>
          </div>

          <h1 className="mt-6 mb-5 font-sans text-[clamp(38px,4.5vw,56px)] font-semibold leading-[1.06] tracking-[-.04em] text-[var(--text-hero)] dark:text-[var(--text-light-hero)]">
            <span>{hero.titleDark}</span>
            <br />
            <span className="text-[var(--accent)]">{hero.titleAccent}</span>
          </h1>

          <p className="m-0 max-w-[540px] text-[15px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-light-muted)]">
            {hero.description}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              className="inline-flex min-h-10 items-center justify-center gap-2 rounded-[5px] border border-[var(--accent)] bg-[var(--accent)] px-5 text-[12px] font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
              href={hero.primaryCta.href}
            >
              <span>{hero.primaryCta.label}</span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link
              className="inline-flex min-h-10 items-center justify-center rounded-[5px] border border-[var(--border-light)] bg-white px-5 text-[12px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-light)] dark:hover:bg-[var(--surface-hover-dark)]"
              href={hero.secondaryCta.href}
            >
              {hero.secondaryCta.label}
            </Link>
          </div>

          <ul className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 p-0 text-[11px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
            {hero.checks.map((item) => (
              <li className="flex items-center gap-1.5" key={item}>
                <span className="text-[var(--accent)]" aria-hidden="true">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <SprintCadenceVisual />
      </div>
    </section>
  );
}
