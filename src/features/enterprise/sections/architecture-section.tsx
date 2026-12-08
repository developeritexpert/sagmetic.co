const architecture = {
  eyebrow: "How it fits together",
  heading: "A reference enterprise architecture.",
  description:
    "Layered separation keeps user interfaces responsive, business rules testable, and external integrations isolated from failures.",
  layers: [
    {
      number: "01",
      title: "Experience",
      description: "Role-specific web portals, internal consoles, and mobile clients.",
      tags: ["Next.js", "TypeScript", "WCAG AA", "Design System"],
    },
    {
      number: "02",
      title: "Access & API Gateway",
      description:
        "SSO federation, RBAC enforcement, rate limiting, and request validation.",
      tags: ["SAML / OIDC", "RBAC", "Audit Log", "REST / GraphQL"],
    },
    {
      number: "03",
      title: "Domain & Integration Services",
      description:
        "Core workflow engines, idempotent event queues, and ERP/CRM connectors.",
      tags: ["Typed Contracts", "Retry Queues", "Webhooks", "ERP Sync"],
    },
    {
      number: "04",
      title: "Platform & Data",
      description:
        "Encrypted relational storage, warehouse replication, observability, and IaC.",
      tags: ["Postgres RLS", "Terraform", "OpenTelemetry", "SOC 2"],
    },
  ],
};

export function EnterpriseArchitectureSection() {
  return (
    <section className="border-t border-[var(--border-light)] bg-[var(--surface-hero)]/55 py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <div className="max-w-[540px]">
          <span className="font-mono text-[10px] font-semibold tracking-[.14em] text-blue-600 uppercase dark:text-blue-400">
            {architecture.eyebrow}
          </span>
          <h2 className="mt-2.5 mb-0 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            {architecture.heading}
          </h2>
          <p className="mt-3 mb-0 text-[13px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            {architecture.description}
          </p>
        </div>

        <div className="mt-9 space-y-2.5">
          {architecture.layers.map((layer, index) => (
            <div key={layer.number}>
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-[8px] border border-[var(--border-light)] bg-white px-6 py-4 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-6 min-w-7 items-center justify-center rounded-[4px] border border-blue-200 bg-blue-50 font-mono text-[10px] font-semibold text-blue-700 dark:border-blue-500/30 dark:bg-blue-950/40 dark:text-blue-300">
                    {layer.number}
                  </span>
                  <div>
                    <div className="font-sans text-[13.5px] font-semibold text-[var(--text-primary)] dark:text-[var(--text-light)]">
                      {layer.title}
                    </div>
                    <p className="mt-0.5 mb-0 text-[11.5px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                      {layer.description}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {layer.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-[4px] border border-[var(--border-light)] bg-[var(--surface-hero)] px-2.5 py-1 font-mono text-[10px] text-[var(--text-body)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] dark:text-[var(--text-muted-light)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              {index < architecture.layers.length - 1 ? (
                <div
                  aria-hidden="true"
                  className="py-1 text-center font-mono text-[11px] text-blue-500/70"
                >
                  ↓
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
