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
    <section className="border-t border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <div className="max-w-[560px]">
          <div className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            <span>{architecture.eyebrow}</span>
          </div>
          <h2 className="mt-2.5 mb-0 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            {architecture.heading}
          </h2>
          <p className="mt-3 mb-0 text-[13.5px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            {architecture.description}
          </p>
        </div>

        <div className="mt-9 rounded-2xl border border-[var(--border-light)] bg-[var(--surface-hero)] p-6 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] max-[560px]:p-4">
          <div className="space-y-2">
            {architecture.layers.map((layer, index) => (
              <div key={layer.number}>
                <div className="rounded-xl border border-[var(--border-light)] bg-white px-5 py-4 shadow-2xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <span className="font-mono text-[10.5px] font-semibold text-[var(--accent)]">
                      {layer.number}
                    </span>
                    <span className="font-sans text-[13.5px] font-semibold text-[var(--text-primary)] dark:text-[var(--text-light)]">
                      {layer.title}
                    </span>
                    <span className="text-[11.5px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                      {layer.description}
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    {layer.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[var(--border-light)] bg-[var(--surface-hero)] px-3 py-1 font-sans text-[11px] font-medium text-[var(--text-primary)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-light)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                {index < architecture.layers.length - 1 ? (
                  <div
                    aria-hidden="true"
                    className="flex justify-center gap-12 py-1.5 font-mono text-[11px] text-[var(--accent)]/60"
                  >
                    <span>⌄</span>
                    <span>⌄</span>
                    <span>⌄</span>
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
