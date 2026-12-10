import Link from "next/link";
import { StatCounter } from "@/components/stat-counter";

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
  {
    value: "15–50",
    startValue: 15,
    target: 50,
    prefix: "15–",
    label: "Typical tools integrated per enterprise stack",
  },
  {
    value: "10+ yrs",
    target: 10,
    suffix: "+ yrs",
    label: "Average experience of assigned lead engineers",
  },
  {
    value: "100%",
    target: 100,
    suffix: "%",
    label: "Source code, IP, and infrastructure ownership",
  },
  {
    value: "SOC 2",
    target: 2,
    prefix: "SOC ",
    label: "Security, RBAC, and audit-trail readiness",
  },
];

export function EnterpriseHeroStatsSection() {
  return (
    <>
      <section className="relative overflow-hidden bg-white pt-20 pb-16 dark:bg-[var(--surface-dark)] max-[560px]:pt-14 max-[560px]:pb-12">
        {/* Architectural grid + subtle theme accent radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.5) 75%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.5) 75%, transparent 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 80% at 12% 15%, color-mix(in srgb, var(--accent) 9%, transparent), transparent 62%), radial-gradient(ellipse 50% 60% at 88% 35%, color-mix(in srgb, var(--accent) 7%, transparent), transparent 65%)",
          }}
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 440"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-55 dark:opacity-30"
        >
          <g className="enterprise-network-rotation">
            <path
              d="M780 65L940 135L1105 80M940 135L875 265L1045 335M875 265L740 315M940 135L1070 215"
              stroke="var(--accent)"
              strokeOpacity="0.24"
              strokeWidth="1.25"
              pathLength="1"
              className="enterprise-network-path"
            />
            <rect
              x="892"
              y="108"
              width="96"
              height="54"
              rx="8"
              fill="var(--surface-hero)"
              fillOpacity="0.7"
              stroke="var(--border-light)"
            />
            <circle
              cx="780"
              cy="65"
              r="4.5"
              fill="var(--accent)"
              fillOpacity="0.45"
              className="enterprise-network-node enterprise-network-node--1"
            />
            <circle
              cx="940"
              cy="135"
              r="5"
              fill="var(--accent)"
              fillOpacity="0.75"
              className="enterprise-network-node enterprise-network-node--center"
            />
            <circle
              cx="1105"
              cy="80"
              r="4"
              fill="var(--accent)"
              fillOpacity="0.45"
              className="enterprise-network-node enterprise-network-node--2"
            />
            <circle
              cx="875"
              cy="265"
              r="4.5"
              fill="var(--accent)"
              fillOpacity="0.55"
              className="enterprise-network-node enterprise-network-node--3"
            />
            <circle
              cx="1045"
              cy="335"
              r="4"
              fill="var(--accent)"
              fillOpacity="0.4"
              className="enterprise-network-node enterprise-network-node--4"
            />
            <circle
              cx="1070"
              cy="215"
              r="3.5"
              fill="var(--accent)"
              fillOpacity="0.4"
              className="enterprise-network-node enterprise-network-node--5"
            />
          </g>
        </svg>

        <div className="relative mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="max-w-[660px]">
            <div className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              <span>{hero.badge}</span>
            </div>
            <h1 className="mt-4 mb-0 font-sans text-[clamp(34px,4.4vw,52px)] font-semibold leading-[1.08] tracking-[-.04em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              {hero.title}
            </h1>
            <p className="mt-5 mb-0 max-w-[560px] text-[14.5px] leading-[1.68] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              {hero.description}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href={hero.primaryCta.href}
                className="inline-flex min-h-10 items-center gap-2 rounded-[6px] bg-[var(--accent)] px-5 text-[12.5px] font-semibold text-white shadow-xs transition hover:bg-[var(--accent-hover)]"
              >
                {hero.primaryCta.label}
              </Link>
              <Link
                href={hero.secondaryCta.href}
                className="inline-flex min-h-10 items-center gap-2 rounded-[6px] border border-[var(--border-light)] bg-white px-5 text-[12.5px] font-semibold text-[var(--text-primary)] transition hover:bg-[var(--surface-hover)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-light)]"
              >
                {hero.secondaryCta.label}
              </Link>
            </div>
            <p className="mt-6 mb-0 font-mono text-[10.5px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
              {hero.meta.join(" · ")}
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--border-light)] bg-white py-11 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
        <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-4 gap-6 text-center max-[760px]:grid-cols-2 max-[560px]:w-[calc(100%-32px)]">
          {stats.map((stat) => (
            <div key={stat.label}>
              <StatCounter
                target={stat.target}
                startValue={stat.startValue}
                duration={950}
                prefix={stat.prefix}
                suffix={stat.suffix}
                finalValue={stat.value}
                className="block font-sans text-[clamp(26px,3vw,36px)] font-semibold tracking-[-.035em] text-black dark:text-[var(--text-light)]"
              />
              <div className="mt-1.5 text-[11px] leading-[1.45] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
