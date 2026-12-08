import { GridCardsSection } from "@/components/services/extra-sections";
import { TimelineSection } from "@/components/services/process-and-faq";
import { defaultTimelinePhases } from "@/components/services/process-and-faq";
import type {
  GridCardsSectionData,
  ServicePageData,
} from "@/components/services/service-page.types";
import { pageHref } from "@/lib/navigation/site-navigation";

const timeline: NonNullable<ServicePageData["timeline"]> = {
  eyebrow: "HOW AN ENGAGEMENT RUNS",
  heading: "From framework decision to a build in both stores",
  description:
    "The framework decision happens before anything is estimated, because it changes both the cost and the timeline above. After that, delivery follows the same two-week cadence as any other build here: a working app on a device you can hold, every increment, rather than a status update describing one — and the app you hold in week four is on the same architecture that ships to the store, not a throwaway prototype rebuilt later.",
  phases: defaultTimelinePhases,
};

const relatedGrid: GridCardsSectionData = {
  eyebrow: "RELATED",
  heading: "Related services",
  description: "What mobile projects usually need alongside the app itself.",
  columns: 3,
  items: [
    {
      title: "mobile work for agencies and their clients",
      description:
        "Apps built for your client, shipped under your brand, with the account relationship left where it belongs.",
      href: pageHref("White-Label Development"),
    },
    {
      title: "API development and integration",
      description:
        "An app is a client for something; that something is usually the larger job.",
      href: pageHref("API Development & Integration"),
    },
    {
      title: "QA and software testing services",
      description: "Store review is a poor place to discover a regression.",
      href: pageHref("QA & Software Testing"),
    },
  ],
};

export function MobileTimelineRelatedSection() {
  return (
    <>
      <TimelineSection timeline={timeline} />
      <GridCardsSection data={relatedGrid} />
    </>
  );
}
