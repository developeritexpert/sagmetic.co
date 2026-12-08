import { GridCardsSection } from "@/components/services/extra-sections";
import type { GridCardsSectionData } from "@/components/services/service-page.types";

const data: GridCardsSectionData = {
  eyebrow: "What we build",
  heading: "What counts as an application, and why the category matters",
  description:
    "Different application categories fail for different engineering reasons. Knowing which one you are building determines permissions, latency, and integration boundaries.",
  columns: 4,
  fillerVariant: "grid",
  items: [
    {
      title: "Customer-facing web applications",
      description:
        "Interactive products where speed, clarity, and reliability directly affect conversion and retention — built with clean state management and predictable release pipelines.",
    },
    {
      title: "Internal tools and admin panels",
      description:
        "Operational consoles that replace fragile spreadsheets, manual CSV uploads, and Slack approvals with role-aware workflows and audit trails.",
    },
    {
      title: "Customer and partner portals",
      description:
        "Self-service workspaces where clients, vendors, or franchisees submit requests, track status, download documents, and manage accounts securely.",
    },
    {
      title: "Ecommerce and transactional platforms",
      description:
        "Custom ordering, quoting, inventory, and checkout flows when standard storefronts cannot handle tiered pricing, approvals, or ERP sync.",
    },
    {
      title: "Progressive web apps",
      description:
        "Installable web applications with offline queueing and local persistence for field teams, warehouses, and low-connectivity environments.",
    },
    {
      title: "Enterprise and line-of-business systems",
      description:
        "Core operational software integrating billing, CRM, warehouse, and compliance systems into a single reliable source of truth.",
    },
  ],
};

export function AppsWhatWeBuildSection() {
  return <GridCardsSection data={data} />;
}
