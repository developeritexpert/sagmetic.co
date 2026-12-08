import { GridCardsSection } from "@/components/services/extra-sections";
import type { GridCardsSectionData } from "@/components/services/service-page.types";

const data: GridCardsSectionData = {
  eyebrow: "Architecture",
  heading: "Tenancy decisions that are expensive to reverse",
  description:
    "How customer data is separated, keyed, and queried shapes every migration, background job, and enterprise security review.",
  columns: 4,
  fillerVariant: "grid",
  items: [
    {
      title: "Pooled multi-tenancy is the default",
      description:
        "Shared application compute and Postgres with Row-Level Security keeps operations simple, margins healthy, and schema migrations atomic across every customer.",
    },
    {
      title: "Single-tenant earns its cost in specific cases",
      description:
        "Regulated healthcare, sovereign data contracts, or massive noisy-neighbor workloads justify isolated databases — and we automate provisioning via Terraform.",
    },
    {
      title: "Hybrid gets you both without maintaining two products",
      description:
        "Keep 95% of accounts on a pooled tier while routing enterprise contracts to dedicated schemas or shards behind the same application codebase.",
    },
    {
      title: "Isolation is a database decision, not a UI decision",
      description:
        "Filtering queries in frontend or controller code eventually leaks. Tenant context belongs in the database connection and policy layer.",
    },
    {
      title: "Data residency layers on top, it doesn't replace the model",
      description:
        "EU or US regional storage is straightforward when tenant routing is explicit at login and background workers respect region affinity.",
    },
    {
      title: "Tenant identification is a small decision worth getting right once",
      description:
        "Subdomains, path prefixes, or workspace switchers affect SSO callbacks, cookies, and API keys — pick the model that fits how users belong to orgs.",
    },
  ],
};

export function SaasTenancyArchitectureSection() {
  return <GridCardsSection data={data} />;
}
