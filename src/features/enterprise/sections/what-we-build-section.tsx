import type { EnterpriseIconCard } from "@/components/services/service-page.types";
import { EnterpriseCardIcon } from "@/components/services/enterprise-card-icon";

const whatWeBuild: {
  heading: string;
  description: string;
  items: EnterpriseIconCard[];
} = {
  heading: "What our enterprise developers build.",
  description:
    "Core operational platforms, integration backbones, and customer-facing portals built for long-term reliability.",
  items: [
    {
      eyebrow: "Operations",
      title: "Internal line-of-business platforms",
      description:
        "Custom operational hubs that unify approvals, fulfillment, quoting, and compliance across business units.",
      icon: "operations",
    },
    {
      eyebrow: "Experience",
      title: "Partner & customer portals",
      description:
        "Role-aware self-service portals for enterprise clients, distributors, and vendors with SSO and SLA tracking.",
      icon: "experience",
    },
    {
      eyebrow: "Connectivity",
      title: "Middleware & API integration hubs",
      description:
        "Fault-tolerant sync services connecting ERPs, CRMs, billing engines, and on-prem legacy databases.",
      icon: "connectivity",
    },
    {
      eyebrow: "Insight",
      title: "Operational analytics & reporting",
      description:
        "Auditable reporting pipelines and executive dashboards backed by governed, reconciled warehouse data.",
      icon: "insight",
    },
    {
      eyebrow: "Trust",
      title: "Identity, governance & compliance tools",
      description:
        "Centralized RBAC, SAML/OIDC federation, approval workflows, and immutable audit logging.",
      icon: "trust",
    },
    {
      eyebrow: "Continuity",
      title: "Legacy system modernization",
      description:
        "Incremental migration off aging monoliths and mainframes without halting day-to-day operations.",
      icon: "continuity",
    },
  ],
};

export function EnterpriseWhatWeBuildSection() {
  return (
    <section className="border-t border-[var(--border-light)] bg-[var(--surface-hero)] py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <div className="max-w-[540px]">
          <h2 className="m-0 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            {whatWeBuild.heading}
          </h2>
          <p className="mt-3 mb-0 text-[13.5px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            {whatWeBuild.description}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-3 gap-5 max-[960px]:grid-cols-2 max-[600px]:grid-cols-1">
          {whatWeBuild.items.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-[var(--border-light)] bg-white p-6 shadow-xs transition hover:border-[var(--accent)]/45 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]"
            >
              <EnterpriseCardIcon icon={item.icon} />
              <div className="mt-4 font-mono text-[9.5px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase">
                {item.eyebrow}
              </div>
              <h3 className="mt-1.5 mb-0 font-sans text-[15px] font-semibold text-[var(--text-primary)] dark:text-[var(--text-light)]">
                {item.title}
              </h3>
              <p className="mt-2 mb-0 text-[12.5px] leading-[1.6] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
