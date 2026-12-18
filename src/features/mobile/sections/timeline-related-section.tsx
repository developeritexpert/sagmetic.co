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
      title: "Senior mobile engineers on your team",
      description:
        "Embed iOS, Android, and React Native specialists directly into your Slack, repos, and sprint cadence.",
      href: pageHref("Staff Augmentation"),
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
