import { GridCardsSection } from "@/components/services/extra-sections";
import { TimelineSection } from "@/components/services/process-and-faq";
import { defaultTimelinePhases } from "@/components/services/process-and-faq";
import type {
  GridCardsSectionData,
  ServicePageData,
} from "@/components/services/service-page.types";
import { pageHref } from "@/lib/navigation/site-navigation";

const timeline: NonNullable<ServicePageData["timeline"]> = {
  eyebrow: "How an engagement runs",
  heading: "From a workflow on paper to a shipped application",
  description:
    "Transparent weekly milestones from initial scoping to production rollout and team handoff.",
  phases: defaultTimelinePhases,
};

const relatedGrid: GridCardsSectionData = {
  eyebrow: "Related",
  heading: "Related services",
  columns: 4,
  fillerVariant: "grid",
  items: [
    {
      title: "Every software development service we offer",
      description:
        "See our full engineering capabilities, engagement models, and delivery standards.",
      linkLabel: "Software development services",
      href: pageHref("Custom Software Development"),
    },
    {
      title: "Web application development",
      description:
        "Browser-based products, SaaS dashboards, and portals engineered for speed and longevity.",
      linkLabel: "Web development",
      href: pageHref("Web Application Development"),
    },
    {
      title: "Native and cross-platform mobile apps",
      description:
        "iOS and Android applications built for offline reliability, hardware access, and App Store release.",
      linkLabel: "Mobile app development",
      href: pageHref("Mobile App Development"),
    },
    {
      title: "Multi-tenant SaaS product engineering",
      description:
        "Subscription billing, usage metering, tenant isolation, and role-based access control.",
      linkLabel: "SaaS development",
      href: pageHref("SaaS Product Development"),
    },
    {
      title: "MVP development for a first release",
      description:
        "Narrow-scope production releases shipped in 6–10 weeks to validate real customer demand.",
      linkLabel: "MVP development",
      href: pageHref("MVP Development"),
    },
  ],
};

export function AppsTimelineRelatedSection() {
  return (
    <>
      <TimelineSection timeline={timeline} />
      <GridCardsSection data={relatedGrid} />
    </>
  );
}
