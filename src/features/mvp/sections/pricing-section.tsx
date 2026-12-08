import { ComparisonTableSection } from "@/components/services/extra-sections";
import type { TableSectionData } from "@/components/services/service-page.types";

const data: TableSectionData = {
  eyebrow: "What it costs",
  heading: "MVP development cost, without a discovery call first",
  description:
    "Most MVPs fall into one of four shapes depending on how much of the workflow and infrastructure needs to be real on day one.",
  headers: ["Engagement", "Typical range", "Timeline", "What it buys"],
  rows: [
    [
      "Discovery only",
      "Scoped per engagement",
      "2 – 4 weeks",
      "Written architecture, clickable flow validation, data model, and a fixed-price build proposal you can take anywhere.",
    ],
    [
      "Lean MVP",
      "Scoped per engagement",
      "6 – 8 weeks",
      "One core workflow in production with auth, billing or gating, monitoring, and automated deploys.",
    ],
    [
      "Funded MVP",
      "Scoped per engagement",
      "8 – 10 weeks",
      "Core product plus external integrations, role permissions, onboarding polish, and analytics instrumentation.",
    ],
    [
      "MVP to v1",
      "Scoped per engagement",
      "3 – 6 months",
      "Post-launch iteration, hardening, customer-requested workflows, and handoff to your growing team.",
    ],
  ],
  footnote:
    "Exact pricing depends on integrations, compliance requirements, and how much design system work is already complete.",
};

export function MvpPricingSection() {
  return <ComparisonTableSection data={data} />;
}
