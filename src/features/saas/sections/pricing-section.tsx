import { ComparisonTableSection } from "@/components/services/extra-sections";
import type { TableSectionData } from "@/components/services/service-page.types";

const data: TableSectionData = {
  eyebrow: "What it costs",
  heading: "SaaS development pricing",
  description:
    "Scoped around tenancy model, billing complexity, and whether you are launching v1 or modernizing an existing platform.",
  headers: ["Engagement", "Commitment", "Timeline", "What's included"],
  rows: [
    [
      "Discovery & architecture",
      "Scoped per engagement",
      "2 – 4 weeks",
      "Tenancy model, RLS schema design, Stripe plan mapping, and fixed-scope build roadmap.",
    ],
    [
      "SaaS MVP",
      "Scoped per engagement",
      "8 – 14 weeks",
      "Core product workflow, multi-tenant auth, Stripe subscriptions, RBAC, and production launch.",
    ],
    [
      "Full platform build",
      "Scoped per engagement",
      "3 – 6 months",
      "Usage metering, SSO/SAML, audit logs, public APIs, admin tooling, and automated test coverage.",
    ],
    [
      "Metering & billing retrofit",
      "Scoped per engagement",
      "4 – 8 weeks",
      "Replace brittle billing scripts with idempotent Stripe Billing, webhooks, and usage reconciliation.",
    ],
    [
      "Single-tenant to multi-tenant migration",
      "Scoped per engagement",
      "6 – 12 weeks",
      "Consolidate per-client forks into one multi-tenant codebase with zero customer downtime.",
    ],
  ],
  footnote:
    "All engagements run inside your repositories and cloud accounts with full documentation.",
};

export function SaasPricingSection() {
  return <ComparisonTableSection data={data} />;
}
