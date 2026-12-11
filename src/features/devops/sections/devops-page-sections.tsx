import {
  ComparisonTableSection,
  GridCardsSection,
} from "@/components/services/extra-sections";
import {
  ServiceHeroSection,
  ServiceStatsBar,
} from "@/components/services/hero-and-stats";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { BottomCtaSection, TimelineSection } from "@/components/services/process-and-faq";
import type {
  GridCardsSectionData,
  ServicePageData,
  TableSectionData,
} from "@/components/services/service-page.types";
import { pageHref } from "@/lib/navigation/site-navigation";

const hero: ServicePageData["hero"] = {
  badge: "Infrastructure as code, not tribal knowledge",
  titleSegments: [
    { text: "DevOps done as a practice,\n", tone: "default" },
    { text: "not a team you bolt on", tone: "muted" },
  ],
  description:
    "Terraform for every environment, CI/CD with staged rollouts, observability wired to alerts a person actually reads, and cost work that pays for itself in the first month. Built to be owned by your engineers, not left as a black box only we understand.",
  primaryCta: { label: "Scope your infrastructure", href: "/contact?offer=architecture" },
  secondaryCta: { label: "How engagements work", href: "#engagement" },
  highlights: [
    "Every environment defined in Terraform",
    "Staged rollouts, not big-bang deploys",
    "On-call that pages a person, not a channel",
  ],
  visual: {
    type: "tech-grid",
    tiles: [
      { label: "Terraform", short: "TF", accent: "#7b42bc", iconSrc: "/icons-svg/terraform.svg" },
      { label: "AWS", short: "AWS", accent: "#ff9900", iconSrc: "/icons-svg/aws.svg" },
      { label: "Azure", short: "AZ", accent: "#0078d4", iconSrc: "/icons-svg/azure.svg" },
      { label: "Google Cloud", short: "GCP", accent: "#4285f4", iconSrc: "/icons-svg/google-cloud.svg" },
      { label: "Docker", short: "DOC", accent: "#2496ed", iconSrc: "/icons-svg/docker.svg" },
      { label: "GitHub Actions", short: "CI", accent: "#2088ff", iconSrc: "/icons-svg/githubactions.svg" },
      { label: "Python", short: "PY", accent: "#3776ab", iconSrc: "/icons-svg/python.svg" },
      { label: "Node.js", short: "JS", accent: "#339933", iconSrc: "/icons-svg/nodejs.svg" },
      { label: "PostgreSQL", short: "SQL", accent: "#4169e1", iconSrc: "/icons-svg/postgresql.svg" },
      { label: "TypeScript", short: "TS", accent: "#3178c6", iconSrc: "/icons-svg/typescript.svg" },
      { label: "Go", short: "GO", accent: "#00add8", iconSrc: "/icons-svg/golang.svg" },
      { label: "C#", short: "C#", accent: "#68217a", iconSrc: "/icons-svg/csharp.svg" },
    ],
  },
};

const stats: ServicePageData["stats"] = [
  { value: "99.95%", label: "Uptime target we design to", note: "With alerting that proves it" },
  { value: "30–40%", label: "Typical cloud cost reduction", note: "Found in the first audit" },
  { value: "<15 min", label: "Deploy to rollback", note: "When a staged rollout catches a bad build" },
  { value: "100%", label: "Infrastructure as code", note: "In your cloud account, in Terraform" },
];

const pricing: TableSectionData = {
  eyebrow: "WHAT IT COSTS",
  heading: "DevOps consulting pricing",
  description:
    "Real ranges for the engagements we're actually asked to run. The variable that moves a quote is not headcount or server count — it's how much of the environment is undocumented click-ops nobody can explain.",
  headers: ["Engagement", "Commitment", "Timeline", "What's included"],
  rows: [
    [
      "Infrastructure audit",
      "Fixed scope",
      "1–3 weeks",
      "Cost breakdown, security review, single points of failure, and a prioritized fix list. Yours to act on with or without us.",
    ],
    [
      "Terraform migration",
      "Fixed scope",
      "4–10 weeks",
      "Existing click-ops infrastructure rebuilt as versioned, reviewable Terraform, with remote state, a real plan/apply workflow, and modules your team can extend.",
    ],
    [
      "CI/CD and staged rollouts",
      "Fixed scope",
      "3–8 weeks",
      "Automated pipelines, canary or staged deploys, and a rollback that works in minutes rather than becoming an incident-review action item.",
    ],
    [
      "Observability build-out",
      "Fixed scope",
      "4–8 weeks",
      "Metrics, logs, traces and actionable alerts, plus dashboards built around the questions you ask mid-incident and a documented alerting philosophy.",
    ],
    [
      "Ongoing DevOps practice",
      "Ongoing retainer",
      "Ongoing",
      "Standing ownership of infrastructure, deploys and on-call, sized to your environment rather than sold as a fixed headcount.",
    ],
  ],
  footnote:
    "Ranges assume US-based senior engineers and include the security review and documentation a cheaper quote usually strips out. A number well under these bands often means the audit was skipped and provisioning started before anyone agreed what “done” means.",
};

const incidentResponse: GridCardsSectionData = {
  eyebrow: "INCIDENT RESPONSE",
  heading: "On-call that works at 3am, not just in the runbook",
  description:
    "Most incident-response failures aren't technical. They're a page nobody saw, a runbook nobody trusts, or a postmortem that punished the wrong thing. The fix is process decided calmly in advance, not tooling bought during the next fire.",
  items: [
    {
      title: "Pages need to reach a person",
      description:
        "A Slack message nobody is required to read is not alerting — it's a record for the postmortem. PagerDuty or Opsgenie, with an escalation policy that actually escalates, is the baseline; test that chain with a real page.",
    },
    {
      title: "Runbooks are written before the incident",
      description:
        "The five minutes spent finding the right runbook during an outage is five minutes a written, tested runbook would have saved. If nobody has read it since it was written, assume it's wrong and schedule a game day.",
    },
    {
      title: "Rollback has to be faster than root-causing",
      description:
        "The first response to most incidents should be reverting to the last known-good state, not debugging in production. A deploy pipeline that can't roll back in minutes is a design gap, not an edge case to accept.",
    },
    {
      title: "Blameless postmortems improve systems",
      description:
        "A postmortem that assigns fault teaches people to hide problems. The output that matters is the list of system changes, each with an owner and a date, not just a shared document nobody revisits.",
    },
    {
      title: "On-call load is a staffing signal",
      description:
        "A rotation that pages the same two engineers every week isn't a personality problem. It's understaffing, or unfixed root causes, dressed up as a schedule.",
    },
    {
      title: "Recurring incidents are a process failure",
      description:
        "If postmortem action items keep getting deprioritized, the same root cause will page someone again. Tracking whether those actions actually ship is a small job with high leverage.",
    },
  ],
};

const timeline: NonNullable<ServicePageData["timeline"]> = {
  eyebrow: "HOW AN ENGAGEMENT RUNS",
  heading: "From audit to a system your team owns",
  description:
    "Infrastructure work fails when it ships as a black box. The sequence below is built so ownership transfers before we leave, not after something breaks and nobody remembers why it was built that way. Each stage produces something your engineers can read and question.",
  phases: [
    {
      week: "WK 1–2",
      title: "Discovery",
      description: "Scope, risks, architecture",
      tone: "neutral",
    },
    {
      week: "WK 2–4",
      title: "Design",
      description: "Flows, infrastructure and data model",
      tone: "accent",
    },
    {
      week: "WK 3–10",
      title: "Build",
      description: "Two-week increments",
      tone: "accent",
    },
    {
      week: "WK 9–11",
      title: "Harden",
      description: "QA, load and security",
      tone: "amber",
    },
    {
      week: "WK 12",
      title: "Launch",
      description: "Cutover and runbook",
      tone: "emerald",
    },
    {
      week: "ONGOING",
      title: "Operate",
      description: "SLA and iteration",
      tone: "accent",
      highlighted: true,
    },
  ],
};

const relatedServices: GridCardsSectionData = {
  eyebrow: "RELATED",
  heading: "Related services",
  description:
    "DevOps work usually sits next to the platform you're deploying, the tests gating it, or the architecture behind it.",
  columns: 3,
  items: [
    {
      title: "QA and test automation",
      description:
        "The test suites that make staged rollouts safe to automate, built into the same pipeline.",
      linkLabel: "QA and testing",
      href: pageHref("QA & Software Testing"),
    },
    {
      title: "Observability engineering",
      description:
        "Logs, metrics, traces and alerts wired so an incident is diagnosable, not just visible.",
      linkLabel: "Observability",
      href: "/observability",
    },
    {
      title: "Technology architecture",
      description:
        "When the deployment problem is really an architecture problem upstream of the pipeline.",
      linkLabel: "Technology architecture",
      href: pageHref("Technology Architecture"),
    },
    {
      title: "SaaS product development",
      description:
        "Multi-tenant products where infrastructure decisions shape the unit economics.",
      linkLabel: "SaaS development",
      href: pageHref("SaaS Product Development"),
    },
    {
      title: "Software development services",
      description:
        "Every service DEV.co delivers, from custom software to support.",
      linkLabel: "All services",
      href: pageHref("Services"),
    },
  ],
};

const faq: ServicePageData["faq"] = {
  eyebrow: "QUESTIONS",
  heading: "Common questions about DevOps consulting",
  description: "What teams ask before a first call.",
  items: [
    {
      question: "How should we start a DevOps engagement?",
      paragraphs: [
        "An infrastructure audit is the smallest engagement, and most clients start there rather than committing to a larger scope up front. It identifies cost, security and reliability risks before anyone quotes the next step.",
      ],
    },
    {
      question: "What affects the cost of a DevOps project?",
      paragraphs: [
        "The biggest variable is how much of the current environment was built by hand in a console and has to be reverse-engineered before it can be described in code. The audit answers that before we scope the rest.",
      ],
    },
    {
      question: "Will our engineers be able to maintain the infrastructure?",
      paragraphs: [
        "Yes. Infrastructure is documented and transferred in your cloud account and repositories. Each stage produces something your engineers can read, question and extend without relying on a consultant's private knowledge.",
      ],
    },
    {
      question: "Can you work with our existing cloud and deployment setup?",
      paragraphs: [
        "Yes. We start by auditing the environment and current delivery process, then agree on a scoped plan that works with your existing team and cloud account.",
      ],
    },
    {
      question: "How long do DevOps engagements take?",
      paragraphs: [
        "An infrastructure audit usually takes 1–3 weeks. Terraform migrations take 4–10 weeks, CI/CD and staged rollout work 3–8 weeks, and observability build-outs 4–8 weeks. Ongoing support is scoped to the environment.",
      ],
    },
  ],
};

const bottomCta: ServicePageData["bottomCta"] = {
  heading: "Ready to see what your infrastructure should actually cost?",
  description:
    "Send us your cloud bill and your last incident review. We'll tell you honestly whether the fix is Terraform, tighter delivery, or just turning things off — even when the honest answer is a smaller engagement than the one you called about.",
  primaryCta: { label: "Scope your infrastructure", href: "/contact?offer=architecture" },
  secondaryCta: { label: "All software development services", href: "/services" },
};

export function DevopsPageSections() {
  return (
    <>
      <ServiceHeroSection hero={hero} />
      <ServiceStatsBar stats={stats} />
      <div id="pricing">
        <ComparisonTableSection data={pricing} />
      </div>
      <GridCardsSection data={incidentResponse} />
      <div id="engagement">
        <TimelineSection timeline={timeline} />
      </div>
      <GridCardsSection data={relatedServices} />
      <FaqAccordionSection faq={faq} />
      <BottomCtaSection bottomCta={bottomCta} />
    </>
  );
}
