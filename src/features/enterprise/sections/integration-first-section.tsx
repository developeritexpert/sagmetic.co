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
    <section className="border-t border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
      <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-[1.05fr_0.95fr] items-center gap-12 max-[900px]:grid-cols-1 max-[560px]:w-[calc(100%-32px)]">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            <span>{integrationFirst.eyebrow}</span>
          </div>
          <h2 className="mt-3 mb-0 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            {integrationFirst.heading}
          </h2>
          <p className="mt-4 mb-0 max-w-[480px] text-[13.5px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            {integrationFirst.description}
          </p>
          <Link
            href={integrationFirst.ctaHref}
            className="mt-6 inline-flex min-h-10 items-center rounded-[6px] bg-[var(--accent)] px-5 text-[12.5px] font-semibold text-white shadow-xs transition hover:bg-[var(--accent-hover)]"
          >
            {integrationFirst.ctaLabel}
          </Link>
        </div>

        <div className="relative flex flex-col items-center justify-center py-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 mx-auto h-56 w-56 rounded-full opacity-55 blur-2xl"
            style={{
              background: "radial-gradient(circle, color-mix(in srgb, var(--accent) 22%, transparent), transparent 70%)",
            }}
          />
          <svg
            viewBox="0 0 320 200"
            className="relative mx-auto h-auto w-full max-w-[300px]"
            aria-hidden="true"
          >
            <line
              x1="160"
              y1="40"
              x2="70"
              y2="155"
              stroke="var(--accent)"
              strokeOpacity="0.5"
              strokeWidth="1.5"
            />
            <line
              x1="160"
              y1="40"
              x2="250"
              y2="155"
              stroke="var(--accent)"
              strokeOpacity="0.5"
              strokeWidth="1.5"
            />
            <line
              x1="70"
              y1="155"
              x2="250"
              y2="155"
              stroke="var(--accent)"
              strokeOpacity="0.5"
              strokeWidth="1.5"
            />
            <circle
              cx="160"
              cy="40"
              r="20"
              fill="var(--accent-soft)"
              stroke="var(--accent)"
              strokeWidth="1.75"
            />
            <circle
              cx="70"
              cy="155"
              r="20"
              fill="var(--accent-soft)"
              stroke="var(--accent)"
              strokeWidth="1.75"
            />
            <circle
              cx="250"
              cy="155"
              r="20"
              fill="var(--accent-soft)"
              stroke="var(--accent)"
              strokeWidth="1.75"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
