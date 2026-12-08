import Link from "next/link";

const hero = {
  badge: "Enterprise Software Development",
  title: "Software built for how the enterprise actually runs.",
  description:
    "Most enterprise software fails because it asks the organization to change how it works. We engineer custom platforms around your security controls, data boundaries, and existing systems — without ripping out what already runs the business.",
  primaryCta: { label: "Plan Your Enterprise Build", href: "/contact" },
  secondaryCta: { label: "Talk to an Engineer", href: "/contact" },
  meta: [
    "Senior in-house teams",
    "SSO / RBAC",
    "SOC 2-ready",
    "ERP & legacy integration",
    "Built to scale",
  ],
};

const stats = [
  { value: "15–50", label: "Typical tools integrated per enterprise stack" },
  { value: "10+ yrs", label: "Average experience of assigned lead engineers" },
  { value: "100%", label: "Source code, IP, and infrastructure ownership" },
  { value: "SOC 2", label: "Security, RBAC, and audit-trail readiness" },
];

export function EnterpriseHeroStatsSection() {
  return (
    <>
      <section className="relative overflow-hidden bg-white pt-20 pb-16 dark:bg-[var(--surface-dark)] max-[560px]:pt-14 max-[560px]:pb-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[360px]"
          style={{
            background:
              "radial-gradient(ellipse 65% 55% at 50% 0%, rgba(37, 99, 235, 0.09), transparent 72%)",
          }}
        />
        <div className="relative mx-auto w-[min(1160px,calc(100%-48px))] text-center max-[560px]:w-[calc(100%-32px)]">
          <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50/80 px-3 py-1 font-mono text-[9.5px] font-semibold tracking-[.14em] text-blue-700 uppercase dark:border-blue-500/30 dark:bg-blue-950/40 dark:text-blue-300">
            {hero.badge}
          </span>
          <h1 className="mx-auto mt-6 mb-0 max-w-[680px] font-sans text-[clamp(34px,4.4vw,52px)] font-semibold leading-[1.08] tracking-[-.04em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            {hero.title}
          </h1>
          <p className="mx-auto mt-5 mb-0 max-w-[540px] text-[14px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            {hero.description}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={hero.primaryCta.href}
              className="inline-flex min-h-10 items-center gap-2 rounded-[6px] bg-[var(--text-primary)] px-5 text-[12px] font-semibold text-white transition hover:opacity-90 dark:bg-white dark:text-[var(--surface-dark)]"
            >
              {hero.primaryCta.label}
            </Link>
            <Link
              href={hero.secondaryCta.href}
              className="inline-flex min-h-10 items-center gap-2 rounded-[6px] border border-[var(--border-light)] bg-white px-5 text-[12px] font-semibold text-[var(--text-primary)] transition hover:bg-[var(--surface-hover)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-light)]"
            >
              {hero.secondaryCta.label}
            </Link>
          </div>
          <p className="mt-6 mb-0 font-mono text-[10.5px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
            {hero.meta.join(" · ")}
          </p>
        </div>
      </section>

      <section className="border-t border-[var(--border-light)] bg-white py-10 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
        <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-4 gap-6 text-center max-[760px]:grid-cols-2 max-[560px]:w-[calc(100%-32px)]">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="font-sans text-[clamp(24px,2.8vw,32px)] font-semibold tracking-[-.03em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
                {stat.value}
              </div>
              <div className="mt-1 text-[11px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
