import { GridCardsSection } from "@/components/services/extra-sections";
import { TimelineSection } from "@/components/services/process-and-faq";
import { defaultTimelinePhases } from "@/components/services/process-and-faq";
import type {
  GridCardsSectionData,
  ServicePageData,
} from "@/components/services/service-page.types";
import { pageHref } from "@/lib/navigation/site-navigation";

const timeline: NonNullable<ServicePageData["timeline"]> = {
  eyebrow: "How we run it",
  heading: "From architecture decision to first invoiced customer",
  description:
    "Weekly staging releases with working tenancy, billing webhooks, and automated tests at every milestone.",
  phases: defaultTimelinePhases,
};

const relatedGrid: GridCardsSectionData = {
  eyebrow: "Related",
  heading: "Related services",
  columns: 3,
  items: [
    {
      title: "Embed senior SaaS engineers",
      description:
        "Add multi-tenant, billing, and full-stack specialists directly into your existing engineering team.",
      linkLabel: "Staff augmentation",
      href: pageHref("Staff Augmentation"),
    },
    {
      title: "API development and integration",
      description:
        "Public REST/GraphQL APIs, webhook delivery systems, and resilient third-party integrations.",
      linkLabel: "API development",
      href: pageHref("API Development & Integration"),
    },
    {
      title: "Technology architecture consulting",
      description:
        "Pre-build architecture reviews, tenancy strategy, and cloud cost/scaling blueprints.",
      linkLabel: "Technology architecture",
      href: pageHref("Technology Architecture"),
    },
  ],
};

export function SaasTimelineRelatedSection() {
  return (
    <>
      <TimelineSection timeline={timeline} />
      <GridCardsSection data={relatedGrid} />
    </>
  );
}
