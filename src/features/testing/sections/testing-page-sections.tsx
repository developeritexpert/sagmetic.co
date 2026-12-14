import {
  ComparisonTableSection,
  GridCardsSection,
} from "@/components/services/extra-sections";
import {
  ServiceStatsBar,
  ServiceCoverageSection,
} from "@/components/services/hero-and-stats";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { BottomCtaSection, TimelineSection } from "@/components/services/process-and-faq";
import {
  CybersecurityHero,
  type CybersecurityHeroContent,
} from "@/features/cybersecurity/sections/cybersecurity-sections";
import type {
  GridCardsSectionData,
  ServicePageData,
  TableSectionData,
} from "@/components/services/service-page.types";
import { pageHref } from "@/lib/navigation/site-navigation";

const testingHero: CybersecurityHeroContent = {
  badge: "QA & Testing Services",
  title: "Tests that catch real bugs,",
  accentTitle: "not coverage theatre.",
  description:
    "Most QA engagements optimize for a coverage percentage that looks good in a report and says nothing about whether the software works. We build suites — unit, integration, end-to-end, load — sized to the risk they actually cover, wired into CI so a red build means something, and handed to your team fully owned when the engagement ends.",
  primaryCta: { label: "Get a testing strategy", href: "/contact?offer=project" },
  secondaryCta: { label: "How engagements work", href: "#engagement" },
  highlights: [
    "Suites wired into CI, not just a laptop",
    "Coverage set by risk, not a vanity number",
    "Flaky tests fixed or deleted",
  ],
};

const stats: ServicePageData["stats"] = [
  { value: "70/20/10", label: "Pyramid ratio we build to", note: "Unit, integration, E2E" },
  { value: "0", label: "Flaky tests tolerated", note: "Fixed in a sprint or deleted" },
  { value: "100%", label: "Suite yours at handover", note: "Runs in your CI, not ours" },
  { value: "390+", label: "Projects shipped", note: "Since 2013" },
];

const whatYouBuy: GridCardsSectionData = {
  eyebrow: "WHAT YOU ARE BUYING",
  heading: "Five kinds of testing sold as one line item",
  description:
    "These have different costs, maintenance burdens, and failure modes. Quoting them as a single number is how a testing budget disappears without anyone being able to say what it bought.",
  columns: 3,
  items: [
    {
      title: "Unit tests",
      description:
        "Fast, isolated checks on a single function or class. They catch logic errors early and cheaply, but a green unit suite proves nothing about whether the pieces work together.",
    },
    {
      title: "Integration tests",
      description:
        "Verify that code talks correctly to the database, queue, or third-party API. This is where many real production bugs live: components agree alone and disagree at the boundary.",
    },
    {
      title: "End-to-end tests",
      description:
        "Drive a real browser or app through a complete journey. Use a small number on the paths where failure is unacceptable — sign-up, checkout, or the workflow that makes money.",
    },
    {
      title: "Load and performance testing",
      description:
        "Establish what breaks first as traffic climbs and at what number. Tools such as k6 or Gatling replay real traffic patterns against staging before launch or a marketing push.",
    },
    {
      title: "Manual exploratory testing",
      description:
        "A skilled tester uses the product without a script, trying things a written test case would not think to try. Human judgment finds bugs automation is structurally blind to.",
    },
    {
      title: "Regression testing",
      description:
        "Re-running existing checks after a change proves what already worked still works. It pays for itself when doing the same check by hand takes longer than the change itself.",
    },
  ],
};

const pricing: TableSectionData = {
  eyebrow: "WHAT IT COSTS",
  heading: "QA and testing services pricing",
  description:
    "Real ranges. The variable that moves a quote is how much of the codebase was written with testability in mind, and how much untangling has to happen before a fake database or mock queue can be wired in.",
  headers: ["Engagement", "Commitment", "Timeline", "What's included"],
  rows: [
    [
      "Test strategy audit",
      "Fixed scope",
      "2–3 weeks",
      "Read the codebase, identify the highest-risk untested paths, and hand over a written plan and costed backlog.",
    ],
    [
      "Core suite build",
      "Fixed scope",
      "4–8 weeks",
      "Unit and integration coverage on paths that would lose money or data, wired into CI so a red build blocks a merge.",
    ],
    [
      "End-to-end suite + CI pipeline",
      "Fixed scope",
      "3–6 weeks",
      "A deliberately limited Playwright or Cypress suite on critical journeys, plus pipeline wiring for every pull request.",
    ],
    [
      "Load and performance testing",
      "Fixed scope",
      "2–5 weeks",
      "Scripted load tests against staging, a report on where the system breaks, and fixes prioritized by cost and outage risk.",
    ],
    [
      "Embedded QA engineer",
      "Ongoing retainer",
      "Ongoing",
      "A senior QA engineer inside your sprint writing tests as features ship, instead of auditing after the fact.",
    ],
  ],
  footnote:
    "Ranges assume US-based senior engineers and include CI wiring and a handover runbook. A quote well below these bands usually buys a suite that passes today and rots within two sprints.",
};

const coverage: NonNullable<ServicePageData["coverage"]> = {
  eyebrow: "COVERAGE AND FLAKINESS",
  heading: "The metrics that mislead, and the one that doesn't",
  description:
    "A number on a dashboard is easy to report and easy to get wrong. Here is what we actually watch instead.",
  items: [
    {
      title: "100% coverage is not the goal",
      description:
        "A line can execute during a test without any assertion of correctness. Chase the paths that matter to the business, not the badge.",
    },
    {
      title: "A flaky test is worse than no test",
      description:
        "It teaches engineers to re-run the build instead of reading it. A genuinely broken build gets the same shrug, and the suite stops doing its job.",
    },
    {
      title: "Fix it or delete it",
      description:
        "A flaky test gets one sprint to be fixed and is then deleted — not muted, skipped indefinitely, or left behind in a comment nobody revisits.",
    },
    {
      title: "Mutation testing tells you more",
      description:
        "Tools such as Stryker or PIT deliberately break code and check whether a test notices. They expose gaps line coverage cannot show.",
    },
  ],
};

const timeline: NonNullable<ServicePageData["timeline"]> = {
  eyebrow: "HOW AN ENGAGEMENT RUNS",
  heading: "From audit to a suite your team owns",
  description:
    "Week one is an audit: read the codebase, find the paths that would lose money or data if they broke, and rank them by risk. The weeks after add unit and integration coverage, wire the suite into CI, and layer in only the end-to-end journeys that justify their maintenance cost.",
  phases: [
    { week: "WK 1", title: "Audit", description: "Risk, testability, backlog", tone: "neutral" },
    { week: "WK 2–3", title: "Prioritize", description: "Paths, boundaries, ownership", tone: "accent" },
    { week: "WK 3–8", title: "Build", description: "Two-week increments", tone: "accent" },
    { week: "WK 7–9", title: "Harden", description: "Flakes, load, CI gates", tone: "amber" },
    { week: "WK 9–10", title: "Handover", description: "Runbook and team training", tone: "emerald" },
    { week: "ONGOING", title: "Maintain", description: "Owner and retirement rule", tone: "accent", highlighted: true },
  ],
};

const relatedServices: GridCardsSectionData = {
  eyebrow: "RELATED",
  heading: "Related services",
  description: "Testing is rarely bought on its own for long.",
  columns: 3,
  items: [
    {
      title: "DevOps consulting",
      description: "CI/CD pipelines where the tests you build here actually gate a release.",
      linkLabel: "DevOps",
      href: pageHref("Cloud & DevOps Engineering"),
    },
    {
      title: "Mobile app development",
      description: "iOS and Android builds, where device coverage and store review add their own test surface.",
      linkLabel: "Mobile",
      href: pageHref("Mobile App Development"),
    },
    {
      title: "API development",
      description: "Contract-tested APIs whose consumers find out about breaking changes before production does.",
      linkLabel: "API development",
      href: pageHref("API Development & Integration"),
    },
    {
      title: "Staff augmentation",
      description: "Senior QA engineers embedded in your own team and process.",
      linkLabel: "Staff augmentation",
      href: pageHref("Staff Augmentation"),
    },
    {
      title: "Software development",
      description: "The full catalogue of what Sagmetic builds and supports.",
      linkLabel: "All services",
      href: pageHref("Services"),
    },
  ],
};

const faq: ServicePageData["faq"] = {
  eyebrow: "QUESTIONS",
  heading: "Frequently asked questions",
  description: "What teams ask before a first call.",
  defaultOpenIndex: 0,
  items: [
    {
      question: "How much does a testing engagement cost?",
      paragraphs: [
        "A strategy audit is the smallest engagement. Core unit and integration coverage is a larger scope, with an end-to-end suite and CI pipeline in between. Load testing is quoted separately because it needs a different tool and skill.",
        "What moves the number is how much of the codebase has no seams to test against. Code without testing in mind often needs refactoring before a test can be written.",
      ],
    },
    {
      question: "Should we test everything?",
      paragraphs: [
        "No. Start with the paths that would lose money or data if they broke, add a test when a bug is fixed nearby, and let coverage grow along the seams the code actually uses.",
      ],
    },
    {
      question: "What is the right test pyramid?",
      paragraphs: [
        "Many fast unit tests at the base, fewer integration tests in the middle, and a small number of end-to-end tests covering journeys where failure is unacceptable. It is a ratio, not a rulebook.",
      ],
    },
    {
      question: "How do you handle flaky tests?",
      paragraphs: [
        "A flaky test gets one sprint to be fixed and is then deleted — it is not muted or skipped indefinitely. Ownership and a clear retirement rule keep the suite trustworthy.",
      ],
    },
    {
      question: "Do we own the test suite?",
      paragraphs: [
        "Yes. The suite, CI configuration, documentation, and handover runbook stay in your repositories and CI accounts. Your team can add tests and diagnose failures without calling us.",
      ],
    },
  ],
};

const bottomCta: ServicePageData["bottomCta"] = {
  heading: "Get a testing strategy before you get a testing bill",
  description:
    "Send us the codebase and the incident that made you look for this page. We will tell you what is actually worth testing, what to leave alone, and what a suite built for your risk would cost.",
  primaryCta: { label: "Talk to an engineer", href: "/contact?offer=project" },
  secondaryCta: { label: "All software development services", href: "/services" },
};

export function TestingPageSections() {
  return (
    <>
      <CybersecurityHero content={testingHero} />
      <ServiceStatsBar stats={stats} />
      <GridCardsSection data={whatYouBuy} />
      <ComparisonTableSection data={pricing} />
      <ServiceCoverageSection coverage={coverage} />
      <div id="engagement">
        <TimelineSection timeline={timeline} />
      </div>
      <GridCardsSection data={relatedServices} />
      <FaqAccordionSection faq={faq} />
      <BottomCtaSection bottomCta={bottomCta} />
    </>
  );
}
