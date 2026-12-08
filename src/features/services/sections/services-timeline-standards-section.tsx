import type { ServicePageData } from "@/components/services/service-page.types";
import {
  defaultTimelinePhases,
  EngineeringStandardsSection,
  TimelineSection,
} from "@/components/services/process-and-faq";

const timeline: NonNullable<ServicePageData["timeline"]> = {
  eyebrow: "HOW AN ENGAGEMENT RUNS",
  heading: "Twelve weeks you can audit",
  description:
    "Software projects fail quietly, in the gap between a status report and reality. Every two weeks there is a working build on a URL you can click, which is what keeps that gap from opening.",
  phases: defaultTimelinePhases,
};

const standards: NonNullable<ServicePageData["standards"]> = {
  eyebrow: "ENGINEERING STANDARDS",
  heading: "What every service has in common",
  description:
    "Whichever discipline you buy, the path to production is the same. AI writes a great deal of the code we ship — that is a speed advantage, and it is also exactly why nothing merges on confidence alone.",
  pipeline: [
    { label: "Lint + types", tone: "teal" },
    { label: "Unit tests", tone: "teal" },
    { label: "Integration", tone: "accent" },
    { label: "E2E", tone: "accent" },
    { label: "Security scan", tone: "amber" },
    { label: "Preview env", tone: "teal" },
    { label: "Human review", tone: "emerald" },
    { label: "Deploy", tone: "accent", highlighted: true },
  ],
  pillars: [
    {
      title: "Typed end to end",
      description:
        "Typed contracts at every service boundary. A schema change that breaks a caller fails in CI, not in support.",
    },
    {
      title: "Reviewed by a person",
      description:
        "Every pull request has a human reviewer who can reject it. Automated checks gate the merge; they do not replace judgment.",
    },
    {
      title: "Observable on day one",
      description:
        "Structured logs, traces and alerts ship with the first release, so the first production incident is diagnosable.",
    },
    {
      title: "Handed over, not held",
      description:
        "Repository, infrastructure and documentation transfer to you at launch. Nothing is locked behind a proprietary framework.",
    },
  ],
};

export function ServicesTimelineStandardsSection() {
  return (
    <>
      <TimelineSection timeline={timeline} />
      <EngineeringStandardsSection standards={standards} />
    </>
  );
}
