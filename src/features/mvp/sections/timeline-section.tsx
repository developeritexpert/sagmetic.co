import { TimelineSection } from "@/components/services/process-and-faq";
import { defaultTimelinePhases } from "@/components/services/process-and-faq";
import type { ServicePageData } from "@/components/services/service-page.types";

const timeline: NonNullable<ServicePageData["timeline"]> = {
  eyebrow: "How the build runs",
  heading: "Ten weeks you can audit",
  description:
    "Weekly demos on a staging URL from week three onward, with every pull request reviewed in your repository.",
  phases: defaultTimelinePhases,
};

export function MvpTimelineSection() {
  return <TimelineSection timeline={timeline} />;
}
