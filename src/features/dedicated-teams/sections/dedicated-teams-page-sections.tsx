import {
  ComparisonTableSection,
  GridCardsSection,
  TextGridSection,
} from "@/components/services/extra-sections";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import {
  ServiceHeroSection,
  ServiceStatsBar,
} from "@/components/services/hero-and-stats";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type {
  GridCardsSectionData,
  ServicePageData,
  TableSectionData,
  TextGridSectionData,
} from "@/components/services/service-page.types";
import { pageHref } from "@/lib/navigation/site-navigation";
import { PodCadenceSection } from "./pod-cadence-section";

const hero: ServicePageData["hero"] = {
  badge: "Dedicated Dev Teams",
  titleSegments: [
    { text: "A full engineering pod,\n", tone: "default" },
    { text: "under one predictable contract.", tone: "accent" },
  ],
  description:
    "When a roadmap needs an autonomous product squad rather than individual seats, we assemble a cross-functional pod — tech lead, full-stack engineers, QA, and DevOps — working in your repo and shipping every sprint.",
  primaryCta: {
    label: "Build your pod",
    href: "/contact?offer=dedicated-team",
  },
  secondaryCta: {
    label: "How pods operate",
    href: "#cadence",
  },
  highlights: [
    "Same engineers every sprint",
    "Tech lead included",
    "Month-to-month flexibility",
  ],
  visual: {
    type: "design-teams",
    variant: "dedicated-teams",
  },
};

const stats: ServicePageData["stats"] = [
  { value: "1–2 wks", label: "Pod kickoff time", note: "From scope to sprint one" },
  { value: "3–7", label: "Typical pod size", note: "Lead, engineers, QA" },
  { value: "100%", label: "Code & infra yours", note: "In your GitHub & cloud" },
  { value: "30 days", label: "Resize or exit notice", note: "No penalty lock-in" },
];

const podComposition: GridCardsSectionData = {
  eyebrow: "WHAT A POD INCLUDES",
  heading: "Every role required to take a feature from ticket to production.",
  description:
    "Instead of stitching together separate contractors for frontend, backend, testing, and deployment, a dedicated pod carries all four disciplines inside one cohesive team.",
  footnote:
    "Pod composition adapts as your roadmap shifts — heavier on architecture and backend early, scaling into UI, mobile, or QA automation as features mature.",
  items: [
    {
      title: "Dedicated Tech Lead",
      description:
        "Owns system design, PR quality, architectural decisions, and daily technical alignment with your CTO or VP of Engineering.",
      linkLabel: "Technology architecture",
      href: pageHref("Technology Architecture"),
    },
    {
      title: "Senior Full-Stack & Mobile Engineers",
      description:
        "Two to four product engineers shipping vertical slices across React, Next.js, Node, Python, Go, or React Native.",
      linkLabel: "Web development",
      href: pageHref("Web Application Development"),
    },
    {
      title: "Embedded QA & Automation",
      description:
        "Writes Playwright, integration, and regression checks alongside feature PRs so releases don't pile up behind manual QA.",
      linkLabel: "QA & testing",
      href: pageHref("QA & Software Testing"),
    },
    {
      title: "Fractional DevOps & Cloud",
      description:
        "Maintains CI/CD pipelines, Terraform modules, staging previews, and production observability inside your cloud account.",
      linkLabel: "Cloud & DevOps",
      href: pageHref("Cloud & DevOps Engineering"),
    },
    {
      title: "Product & Sprint Coordination",
      description:
        "Structured sprint planning, demoable builds every two weeks, and clear burn-down visibility in your Linear or Jira board.",
      linkLabel: "Project management",
      href: pageHref("Project Management"),
    },
    {
      title: "UI/UX Design Support (Optional)",
      description:
        "Design-system components, user flows, and Figma specs ready for engineering handoff when your internal design team is at capacity.",
      linkLabel: "UI/UX design",
      href: pageHref("UI/UX Design"),
    },
  ],
};

const modelComparison: TableSectionData = {
  eyebrow: "CHOOSING THE RIGHT STRUCTURE",
  heading: "Dedicated pod vs. staff augmentation vs. fixed-scope build.",
  description:
    "Different stages of a product call for different engagement shapes. Here is how a standing pod compares.",
  headers: ["MODEL", "BEST FOR", "OWNERSHIP", "TEAM DYNAMICS"],
  rows: [
    [
      "Dedicated Dev Team",
      "Continuous product roadmap with evolving priorities and multi-quarter velocity",
      "You set priorities; our tech lead runs execution and code quality",
      "Cohesive squad that already knows how to work together",
    ],
    [
      "Staff Augmentation",
      "Filling specific skill gaps inside an existing, well-led internal squad",
      "Your engineering manager directs tickets and reviews daily work",
      "Individual specialists embedded directly into your team",
    ],
    [
      "Fixed-Scope Build",
      "Well-defined V1, MVP, or migration with a locked spec and launch date",
      "We manage scope, milestones, and delivery against an agreed spec",
      "Scoped delivery team driving toward a single launch milestone",
    ],
  ],
  goDeeperLinks: [
    { label: "Staff augmentation", href: pageHref("Staff Augmentation") },
    { label: "MVP development", href: pageHref("MVP Development") },
    { label: "All services", href: "/services" },
  ],
};

const operatingPrinciples: TextGridSectionData = {
  eyebrow: "OPERATING PRINCIPLES",
  heading: "Built for continuity, not churn.",
  columns: 4,
  items: [
    {
      title: "Zero silent rotation",
      description:
        "The engineers who start on your codebase stay on your codebase — building real domain context month after month.",
    },
    {
      title: "Your repos, your cloud",
      description:
        "Every commit, branch, Terraform plan, and CI run executes inside your GitHub and AWS/GCP/Azure organization.",
    },
    {
      title: "Working software bi-weekly",
      description:
        "Every two-week sprint ends with a live staging demo on a clickable URL — never slide-deck status theater.",
    },
    {
      title: "Predictable monthly rate",
      description:
        "One flat monthly pod rate with no surprise overtime, recruiting fees, or multi-year lock-in clauses.",
    },
  ],
};

const faq: ServicePageData["faq"] = {
  eyebrow: "QUESTIONS",
  heading: "Dedicated dev team questions.",
  description:
    "Answers on pod structure, sprint cadence, code ownership, and scaling flexibility.",
  defaultOpenIndex: 0,
  items: [
    {
      question: "How is a dedicated team different from staff augmentation?",
      paragraphs: [
        "With staff augmentation, you manage individual engineers inside your existing team. With a dedicated dev team, we supply a self-sufficient pod — including a tech lead and QA — that takes ownership of a product area or roadmap stream.",
      ],
    },
    {
      question: "Can we resize the pod up or down later?",
      paragraphs: [
        "Yes. You can add specialists for a heavy launch push or scale down to a maintenance cadence with 30 days' notice.",
      ],
    },
    {
      question: "Who owns the code, documentation, and cloud infrastructure?",
      paragraphs: [
        "You do, 100%. All repositories, CI pipelines, Terraform configurations, and runbooks live inside your accounts from day one.",
      ],
    },
  ],
};

const bottomCta: ServicePageData["bottomCta"] = {
  heading: "Ready to spin up a dedicated engineering pod?",
  description:
    "Share your roadmap, target stack, and desired start window — we'll propose a right-sized pod structure within 48 hours.",
  primaryCta: { label: "Scope your pod", href: "/contact?offer=dedicated-team" },
  secondaryCta: { label: "Compare staff augmentation", href: pageHref("Staff Augmentation") },
};

export function DedicatedTeamsPageSections() {
  return (
    <>
      <ServiceHeroSection hero={hero} />
      <ServiceStatsBar stats={stats} variant="cards" />
      <GridCardsSection data={podComposition} />
      <ComparisonTableSection data={modelComparison} />
      <TextGridSection data={operatingPrinciples} />
      <PodCadenceSection />
      <FaqAccordionSection faq={faq} variant="split" />
      <BottomCtaSection bottomCta={bottomCta} />
    </>
  );
}
