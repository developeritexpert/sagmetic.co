import Link from "next/link";

const integrationFirst = {
  eyebrow: "Integration First",
  heading: "Your stack already has 15–50 tools. We make them work as one.",
  description:
    "We design around your existing ERP, identity provider, warehouse, and third-party APIs — using idempotent sync workers, dead-letter queues, and typed contracts so a downstream outage never corrupts your core records.",
  ctaLabel: "Map Your Integrations",
  ctaHref: "/contact",
  diagramNodes: ["Identity / SSO", "ERP & Finance", "Core Platform"],
};

export function EnterpriseIntegrationFirstSection() {
  return (
    <section className="border-t border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
      <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-[1.05fr_0.95fr] items-center gap-12 max-[900px]:grid-cols-1 max-[560px]:w-[calc(100%-32px)]">
        <div>
          <span className="font-mono text-[10px] font-semibold tracking-[.14em] text-blue-600 uppercase dark:text-blue-400">
            {integrationFirst.eyebrow}
          </span>
          <h2 className="mt-2.5 mb-0 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            {integrationFirst.heading}
          </h2>
          <p className="mt-4 mb-0 max-w-[480px] text-[13px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            {integrationFirst.description}
          </p>
          <Link
            href={integrationFirst.ctaHref}
            className="mt-6 inline-flex min-h-10 items-center rounded-[6px] border border-[var(--border-light)] bg-white px-5 text-[12px] font-semibold text-[var(--text-primary)] transition hover:bg-[var(--surface-hover)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-light)]"
          >
            {integrationFirst.ctaLabel}
          </Link>
        </div>

        <div className="rounded-[8px] border border-[var(--border-light)] bg-[var(--surface-hero)]/55 p-8 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
          <svg
            viewBox="0 0 360 210"
            className="mx-auto h-auto w-full max-w-[360px]"
            aria-hidden="true"
          >
            <line
              x1="180"
              y1="42"
              x2="78"
              y2="162"
              stroke="currentColor"
              strokeOpacity="0.22"
              strokeWidth="1.5"
            />
            <line
              x1="180"
              y1="42"
              x2="282"
              y2="162"
              stroke="currentColor"
              strokeOpacity="0.22"
              strokeWidth="1.5"
            />
            <line
              x1="78"
              y1="162"
              x2="282"
              y2="162"
              stroke="currentColor"
              strokeOpacity="0.22"
              strokeWidth="1.5"
            />
            <circle
              cx="180"
              cy="42"
              r="24"
              fill="#2563eb"
              fillOpacity="0.12"
              stroke="#2563eb"
              strokeWidth="1.5"
            />
            <circle
              cx="78"
              cy="162"
              r="24"
              fill="#2563eb"
              fillOpacity="0.12"
              stroke="#2563eb"
              strokeWidth="1.5"
            />
            <circle
              cx="282"
              cy="162"
              r="24"
              fill="#2563eb"
              fillOpacity="0.12"
              stroke="#2563eb"
              strokeWidth="1.5"
            />
          </svg>
          <div className="mt-2 flex flex-wrap justify-between gap-2 text-center font-mono text-[10px] font-semibold tracking-[.06em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
            {integrationFirst.diagramNodes.map((node) => (
              <span key={node}>{node}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
