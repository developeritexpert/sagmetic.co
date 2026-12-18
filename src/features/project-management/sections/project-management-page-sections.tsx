import {
  ComparisonTableSection,
  GridCardsSection,
  TextGridSection,
} from "@/components/services/extra-sections";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import { ProjectManagementHeroSection } from "./project-management-hero";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type {
  GridCardsSectionData,
  ServicePageData,
  TableSectionData,
  TextGridSectionData,
} from "@/components/services/service-page.types";
import { pageHref } from "@/lib/navigation/site-navigation";
import { PmSprintTrackSection } from "./pm-sprint-track-section";

const stats: ServicePageData["stats"] = [
  { value: "2 wks", label: "Demoable build cadence", note: "Clickable staging URL" },
  { value: "100%", label: "Ticket & decision traceability", note: "In your Linear or Jira" },
  { value: "0", label: "Hidden scope creep", note: "Explicit trade-offs upfront" },
  { value: "390+", label: "Projects delivered", note: "Since 2013" },
];

const pmCapabilities: GridCardsSectionData = {
  eyebrow: "WHAT TECHNICAL PM COVERS",
  heading: "Project management grounded in how software actually ships.",
  description:
    "Our delivery leads have technical backgrounds — they understand migrations, API blockers, QA bottlenecks, and release checklists rather than just moving cards across a board.",
  items: [
    {
      title: "Scope Breakdown & Acceptance Criteria",
      description:
        "Turn high-level product goals into crisp, testable tickets with edge cases, dependencies, and clear definition-of-done.",
    },
    {
      title: "Sprint Cadence & Unblocking",
      description:
        "Run tight standups, triage blockers early, and keep engineering focused on shipping rather than sitting in alignment meetings.",
    },
    {
      title: "Dependency & Vendor Coordination",
      description:
        "Track third-party API approvals, App Store reviews, security questionnaires, and internal IT sign-offs before they stall a launch.",
    },
    {
      title: "Risk Register & Honest Reporting",
      description:
        "Surface schedule risks the week they appear — with concrete options to cut scope, parallelize, or adjust dates.",
    },
    {
      title: "Release & Cutover Runbooks",
      description:
        "Coordinate staging verification, database migrations, rollback plans, and launch-day checklists across engineering and stakeholders.",
    },
    {
      title: "Cross-Team Stakeholder Demos",
      description:
        "Bi-weekly walkthroughs on live staging environments so founders, ops, and product leads react to real software, not mockups.",
    },
  ],
};

const comparisonTable: TableSectionData = {
  eyebrow: "THE DIFFERENCE",
  heading: "Technical delivery management vs. generic project coordination.",
  description:
    "Why technical literacy at the project-management layer changes velocity and predictability.",
  headers: ["DIMENSION", "GENERIC COORDINATION", "SAGMETIC TECHNICAL PM"],
  rows: [
    [
      "Ticket quality",
      "One-line summaries that engineers have to re-clarify in Slack",
      "Clear acceptance criteria, API/UI edge cases, and linked specs",
    ],
    [
      "Status reporting",
      "Green until week 10, then sudden launch delay",
      "Weekly risk & velocity truth tied directly to merged PRs",
    ],
    [
      "Scope changes",
      "Silently absorbed until quality or deadlines break",
      "Explicit trade-off options: swap, defer, or extend transparently",
    ],
    [
      "Tooling",
      "Separate spreadsheets outside engineering",
      "Runs natively in your Linear, Jira, GitHub Projects, and Slack",
    ],
  ],
  goDeeperLinks: [
    { label: "Dedicated dev teams", href: pageHref("Dedicated Dev Teams") },
    { label: "Prototyping & discovery", href: pageHref("Prototyping & Discovery") },
    { label: "All services", href: "/services" },
  ],
};

const habits: TextGridSectionData = {
  eyebrow: "DELIVERY HABITS",
  heading: "Simple rituals that keep teams shipping calmly.",
  columns: 4,
  items: [
    {
      title: "Written decisions",
      description:
        "Every scope change and architectural trade-off is written down where anyone on the team can find it later.",
    },
    {
      title: "Small, shippable slices",
      description:
        "Work is sliced vertically so frontend, backend, and tests land together instead of sitting half-built for weeks.",
    },
    {
      title: "Protected focus time",
      description:
        "Short, purposeful check-ins replace sprawling status calls so senior engineers get uninterrupted build blocks.",
    },
    {
      title: "Clean handoff trail",
      description:
        "By launch day, runbooks, release notes, and backlog hygiene are already done — not a post-launch scramble.",
    },
  ],
};

const faq: ServicePageData["faq"] = {
  eyebrow: "QUESTIONS",
  heading: "Project management questions.",
  description:
    "Answers on embedded technical PMs, sprint rituals, tooling, and launch coordination.",
  defaultOpenIndex: 0,
  items: [
    {
      question: "Is technical project management included with your build teams?",
      paragraphs: [
        "Yes. Every fixed-scope build and dedicated pod includes structured delivery management, sprint demos, and transparent scope tracking.",
      ],
    },
    {
      question: "Can we bring in a fractional technical PM for our existing internal team?",
      paragraphs: [
        "Yes. If you already have engineers in-house or across contractors and need structured sprint execution, backlog hygiene, and launch coordination, we can embed a delivery lead directly into your tools.",
      ],
    },
    {
      question: "Which project tools do you work in?",
      paragraphs: [
        "Linear, Jira, GitHub Projects, Asana, Notion, and Slack — we adapt to whatever your organization already uses.",
      ],
    },
  ],
};

const bottomCta: ServicePageData["bottomCta"] = {
  heading: "Want calmer, more predictable software delivery?",
  description:
    "Tell us where your current roadmap is slipping or what you are preparing to launch, and we'll map a delivery plan.",
  primaryCta: { label: "Talk about delivery", href: "/contact?offer=project-management" },
  secondaryCta: { label: "Explore all services", href: "/services" },
};

export function ProjectManagementPageSections() {
  return (
    <>
      <ProjectManagementHeroSection />
      <ServiceStatsBar stats={stats} variant="minimal" />
      <GridCardsSection data={pmCapabilities} />
      <ComparisonTableSection data={comparisonTable} />
      <TextGridSection data={habits} />
      <PmSprintTrackSection />
      <FaqAccordionSection faq={faq} variant="numbered" />
      <BottomCtaSection bottomCta={bottomCta} />
    </>
  );
}
