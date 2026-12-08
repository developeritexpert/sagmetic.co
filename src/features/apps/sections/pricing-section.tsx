import { ComparisonTableSection } from "@/components/services/extra-sections";
import type { TableSectionData } from "@/components/services/service-page.types";

const data: TableSectionData = {
  eyebrow: "What it costs",
  heading: "Application development engagements",
  description:
    "Every engagement is scoped against concrete workflows, integration count, and compliance requirements before build work begins.",
  headers: ["Engagement", "Commitment", "Timeline", "What's included"],
  rows: [
    [
      "Discovery and scoping sprint",
      "Scoped per engagement",
      "2 – 4 weeks",
      "Workflow mapping, data model, integration plan, UI architecture, and fixed-scope build estimate.",
    ],
    [
      "New web application build",
      "Scoped per engagement",
      "8 – 16 weeks",
      "End-to-end design, engineering, automated tests, staging pipeline, and production launch.",
    ],
    [
      "Internal tool or admin panel",
      "Scoped per engagement",
      "6 – 10 weeks",
      "Role-based workflows, bulk operations, reporting views, and direct database or API integrations.",
    ],
    [
      "Modernization or re-platform",
      "Scoped per engagement",
      "3 – 6 months",
      "Incremental strangler-fig migration off legacy systems with zero operational downtime.",
    ],
    [
      "Ongoing support and feature work",
      "Monthly retainer",
      "Ongoing",
      "Dedicated senior engineering capacity for roadmap features, upgrades, and SLA maintenance.",
    ],
  ],
  footnote:
    "You keep full repository, documentation, and cloud ownership regardless of engagement length.",
};

export function AppsPricingSection() {
  return <ComparisonTableSection data={data} />;
}
