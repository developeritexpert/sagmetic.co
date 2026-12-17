import {
  ComparisonTableSection,
  GridCardsSection,
  TextGridSection,
} from "@/components/services/extra-sections";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import { StaffingHeroSection } from "./staffing-hero";
import { BottomCtaSection, TimelineSection } from "@/components/services/process-and-faq";
import type {
  GridCardsSectionData,
  ServicePageData,
  TableSectionData,
  TextGridSectionData,
  TimelinePhase,
} from "@/components/services/service-page.types";
import { pageHref } from "@/lib/navigation/site-navigation";

const stats: ServicePageData["stats"] = [
  {
    value: "5–10 days",
    label: "Time to first commit",
    note: "From brief to active PRs",
  },
  {
    value: "10+ yrs",
    label: "Average engineer tenure",
    note: "No junior hand-offs",
  },
  {
    value: "100%",
    label: "Code & IP in your org",
    note: "Your GitHub, your CI",
  },
  {
    value: "2 wks",
    label: "Flexible ramp-off notice",
    note: "Scale up or down cleanly",
  },
];

const rolesWeEmbed: GridCardsSectionData = {
  eyebrow: "ROLES WE EMBED",
  heading: "Specialists who slot into an active codebase without hand-holding.",
  description:
    "Every engineer is an employee on our bench or senior network who has shipped production systems in your stack — ready to pick up tickets, review PRs, and pair with your leads.",
  footnote:
    "You interview every candidate before they join your Slack or touch your codebase. If a fit isn't right in the first two weeks, we replace them at no cost.",
  items: [
    {
      title: "Frontend & Full-Stack Engineers",
      description:
        "React, Next.js, TypeScript, and modern design systems. Ideal for clearing feature backlogs, performance tuning, and complex interactive workflows.",
      linkLabel: "Web development",
      href: pageHref("Web Application Development"),
    },
    {
      title: "Backend & API Engineers",
      description:
        "Node.js, Python, Go, C#/.NET, and PostgreSQL. Built for high-throughput APIs, billing integrations, background workers, and schema migrations.",
      linkLabel: "API engineering",
      href: pageHref("API Development & Integration"),
    },
    {
      title: "Mobile Engineers (iOS, Android, RN)",
      description:
        "Native Swift/Kotlin and React Native specialists who understand store releases, offline sync, push pipelines, and frame-rate profiling.",
      linkLabel: "Mobile development",
      href: pageHref("Mobile App Development"),
    },
    {
      title: "Cloud, DevOps & SRE",
      description:
        "AWS, GCP, Azure, Terraform, Kubernetes, and GitHub Actions. Untangle flaky CI, tighten IAM boundaries, and cut cloud waste without stalling product teams.",
      linkLabel: "DevOps & cloud",
      href: pageHref("Cloud & DevOps Engineering"),
    },
    {
      title: "QA & Test Automation Engineers",
      description:
        "Playwright, Cypress, k6 load testing, and CI quality gates. Turn brittle manual regressions into reliable automated suites wired into every PR.",
      linkLabel: "QA & testing",
      href: pageHref("QA & Software Testing"),
    },
    {
      title: "AI & Data Engineers",
      description:
        "LLM application architecture, RAG pipelines, evaluation harnesses, and warehouse ETL built with strict guardrails and observability.",
      linkLabel: "AI engineering",
      href: pageHref("AI Application Development"),
    },
  ],
};

const hiringComparison: TableSectionData = {
  eyebrow: "COMPARING OPTIONS",
  heading: "Staff augmentation vs. full-time hiring vs. a standing pod.",
  description:
    "Each model solves a different bottleneck. We will tell you honestly when augmenting your team is the right call — and when a dedicated pod or full-time hire makes more sense.",
  headers: [
    "MODEL",
    "BEST FOR",
    "RAMP TIME",
    "MANAGEMENT & OWNERSHIP",
  ],
  rows: [
    [
      "Staff Augmentation",
      "Adding 1–4 senior specialists into an existing engineering team and roadmap",
      "5–10 business days",
      "Your EM / tech lead directs sprint priorities; we handle HR, payroll, and retention",
    ],
    [
      "Dedicated Pod",
      "Shipping a new product stream or platform with a self-contained squad",
      "1–2 weeks",
      "Joint roadmap alignment with a dedicated tech lead, engineers, and QA",
    ],
    [
      "Full-Time In-House Hire",
      "Permanent core leadership and long-horizon institutional roles",
      "3–6 months",
      "Yes — full recruiting, benefits, onboarding, and ongoing payroll overhead",
    ],
  ],
  goDeeperLinks: [
    { label: "Dedicated dev teams", href: pageHref("Dedicated Dev Teams") },
    { label: "All services", href: "/services" },
    { label: "Enterprise software", href: pageHref("Enterprise Software") },
  ],
};

const operatingStandards: TextGridSectionData = {
  eyebrow: "OPERATING STANDARDS",
  heading: "No bench-warmers, no shadow layers.",
  description:
    "Most staff augmentation fails when agencies treat engineers like interchangeable seats behind an account manager. We run the opposite model.",
  columns: 4,
  items: [
    {
      title: "Direct Slack & repo access",
      description:
        "Engineers communicate directly with your product and tech leads every day — zero telephone through project coordinators.",
    },
    {
      title: "Your workflow, not ours",
      description:
        "We adopt your Linear/Jira conventions, PR templates, code-review standards, and deployment cadence from day one.",
    },
    {
      title: "US-hours overlap",
      description:
        "Guaranteed overlap with your core working hours for standups, pairing sessions, architecture reviews, and incident response.",
    },
    {
      title: "Clean ramp-off anytime",
      description:
        "Month-to-month flexibility with a two-week notice window. Documentation and knowledge transfer happen continuously, not at the exit.",
    },
  ],
};

const onboardingPhases: TimelinePhase[] = [
  {
    week: "DAY 1–2",
    title: "Calibrate",
    description: "Stack, seniority, timezone, and codebase context",
    tone: "neutral",
  },
  {
    week: "DAY 3–4",
    title: "Interview",
    description: "You interview shortlisted senior engineers directly",
    tone: "accent",
  },
  {
    week: "DAY 5",
    title: "Provision",
    description: "Repo, CI, Slack, and security access setup",
    tone: "accent",
  },
  {
    week: "WEEK 2",
    title: "First PRs",
    description: "Real tickets picked up, reviewed, and merged",
    tone: "amber",
  },
  {
    week: "ONGOING",
    title: "Sprint Cadence",
    description: "Daily standups, pairing, and steady velocity",
    tone: "emerald",
  },
  {
    week: "HANDOFF",
    title: "Ramp-Off",
    description: "Clean docs and transition when goals are met",
    tone: "accent",
    highlighted: true,
  },
];

const timeline: NonNullable<ServicePageData["timeline"]> = {
  eyebrow: "HOW ONBOARDING RUNS",
  heading: "From brief to merged PR in under two weeks.",
  description:
    "Speed matters when a roadmap is blocked. Our onboarding flow gets vetted engineers productive inside your environment without turning your leads into full-time recruiters.",
  phases: onboardingPhases,
};

const faq: ServicePageData["faq"] = {
  eyebrow: "QUESTIONS",
  heading: "Staff augmentation questions.",
  description:
    "Straight answers on vetting, timezones, contracts, and working alongside your internal engineers.",
  defaultOpenIndex: 0,
  items: [
    {
      question: "How quickly can an augmented engineer start?",
      paragraphs: [
        "We typically present 2–3 calibrated senior profiles within 48–72 hours of your technical brief. Once you interview and select an engineer, onboarding into your repo and Slack takes 1–3 business days — putting first commits in week one or two.",
      ],
    },
    {
      question: "Do our engineering leads get to interview candidates first?",
      paragraphs: [
        "Yes, always. You run whatever technical, system design, or pairing interview your team normally uses. Nobody joins your team without your lead signing off.",
      ],
    },
    {
      question: "What timezone overlap do you provide?",
      paragraphs: [
        "Every engineer maintains at least 4–6 hours of daily overlap with US business hours (EST/PST) so they attend standups, review PRs synchronously, and pair with your team without overnight delays.",
      ],
    },
    {
      question: "What happens if an engineer isn't the right fit?",
      paragraphs: [
        "If an engineer isn't clicking with your codebase or team within the first two weeks, let us know and we will transition them out and replace them at no additional cost.",
      ],
    },
    {
      question: "Are there long-term lock-in contracts or buyout fees?",
      paragraphs: [
        "No long-term lock-in. Engagements run month-to-month and you can scale down or wrap up with two weeks' notice once your milestone ships.",
      ],
    },
  ],
};

const bottomCta: ServicePageData["bottomCta"] = {
  heading: "Tell us who you need on the team.",
  description:
    "Share your stack, the bottlenecks in your backlog, and your target start date. We'll send calibrated senior profiles within 72 hours.",
  primaryCta: {
    label: "Request engineers →",
    href: "/contact?offer=staffing",
  },
  secondaryCta: {
    label: "Explore all services",
    href: "/services",
  },
};

export function StaffingPageSections() {
  return (
    <>
      <StaffingHeroSection />
      <ServiceStatsBar stats={stats} />
      <GridCardsSection data={rolesWeEmbed} />
      <ComparisonTableSection data={hiringComparison} />
      <TextGridSection data={operatingStandards} />
      <div id="onboarding">
        <TimelineSection timeline={timeline} />
      </div>
      <FaqAccordionSection faq={faq} />
      <BottomCtaSection bottomCta={bottomCta} />
    </>
  );
}
