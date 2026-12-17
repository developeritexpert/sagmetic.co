import Image from "next/image";
import Link from "next/link";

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
      <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-[1.02fr_.98fr] items-center gap-10 py-14 max-[960px]:grid-cols-1 max-[960px]:py-10 max-[560px]:w-[calc(100%-32px)]">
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

        {/* Visual Editorial Photo Frame */}
        <div className="relative min-w-0">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 rounded-3xl bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,color-mix(in_srgb,var(--accent)_11%,transparent),transparent_75%)] blur-xl"
          />

          <div className="relative overflow-hidden rounded-2xl border border-[var(--border-light)] bg-[var(--surface-hero)] shadow-sm dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <Image
                src="/staffing/team-collaboration.jpg"
                alt="Senior software engineers collaborating at dual monitors on production architecture"
                fill
                priority
                sizes="(max-width: 960px) 100vw, 540px"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15"
              />

              {/* Top-left live status pill */}
              <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/55 px-3 py-1.5 backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span className="font-mono text-[10px] font-semibold tracking-[.08em] text-white uppercase">
                  US-Hours Overlap · Active
                </span>
              </div>

              {/* Bottom caption strip */}
              <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/20 bg-black/55 px-4 py-3 text-white backdrop-blur-md">
                <div>
                  <div className="font-sans text-[13px] font-semibold">
                    Embedded into your Slack, repos &amp; sprints
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] text-white/75">
                    Senior Full-Stack · Backend · Mobile · DevOps · QA
                  </div>
                </div>
                <span className="rounded-full bg-[var(--accent)] px-3 py-1 font-mono text-[10px] font-semibold text-white">
                  5–10 days to 1st PR
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
