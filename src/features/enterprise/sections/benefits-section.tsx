import type { EnterpriseIconCard } from "@/components/services/service-page.types";
import { EnterpriseCardIcon } from "@/components/services/enterprise-card-icon";

const benefits: {
  heading: string;
  description: string;
  items: EnterpriseIconCard[];
} = {
  heading: "What custom enterprise software gets you.",
  description:
    "Measurable operational leverage when the software fits your organization instead of the other way around.",
  items: [
    {
      eyebrow: "Usability",
      title: "Adoption without heavy training",
      description:
        "Interfaces mirror how your teams already work, cutting onboarding time and manual workarounds.",
      icon: "usability",
    },
    {
      eyebrow: "Performance",
      title: "Predictable speed at scale",
      description:
        "Indexed queries, background job queues, and intentional caching keep heavy workloads responsive.",
      icon: "performance",
    },
    {
      eyebrow: "Scalability",
      title: "Grows across teams and regions",
      description:
        "Modular boundaries and infrastructure-as-code support new acquisitions, regions, and traffic spikes.",
      icon: "scalability",
    },
    {
      eyebrow: "Integration",
      title: "One source of operational truth",
      description:
        "Eliminate duplicate data entry between CRM, ERP, billing, and warehouse systems.",
      icon: "integration",
    },
    {
      eyebrow: "ROI",
      title: "No perpetual seat-tax escalation",
      description:
        "Own the platform outright instead of paying escalating enterprise SaaS multipliers every renewal.",
      icon: "roi",
    },
    {
      eyebrow: "Governance",
      title: "Audit-ready by design",
      description:
        "Every permission check, data export, and state change is logged and reviewable.",
      icon: "governance",
    },
  ],
};

export function EnterpriseBenefitsSection() {
  return (
    <section className="border-t border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <div className="max-w-[540px]">
          <h2 className="m-0 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            {benefits.heading}
          </h2>
          <p className="mt-3 mb-0 text-[13px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            {benefits.description}
          </p>
        </div>
        <div className="mt-10 grid grid-cols-3 gap-x-10 gap-y-9 max-[900px]:grid-cols-2 max-[560px]:grid-cols-1">
          {benefits.items.map((item) => (
            <div
              key={item.title}
              className="border-t border-[var(--border-light)] pt-5 dark:border-[var(--border-dark)]"
            >
              <div className="flex items-center gap-2.5">
                <EnterpriseCardIcon icon={item.icon} />
                <span className="font-mono text-[9px] font-semibold tracking-[.14em] text-blue-600 uppercase dark:text-blue-400">
                  {item.eyebrow}
                </span>
              </div>
              <h3 className="mt-3.5 mb-0 font-sans text-[14.5px] font-semibold text-[var(--text-primary)] dark:text-[var(--text-light)]">
                {item.title}
              </h3>
              <p className="mt-2 mb-0 text-[12px] leading-[1.65] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
