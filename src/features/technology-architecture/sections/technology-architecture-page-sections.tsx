import {
  ComparisonTableSection,
  GridCardsSection,
  TextGridSection,
} from "@/components/services/extra-sections";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import { ArchitectureHeroSection } from "./technology-architecture-hero";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type {
  GridCardsSectionData,
  ServicePageData,
  TableSectionData,
  TextGridSectionData,
} from "@/components/services/service-page.types";
import { pageHref } from "@/lib/navigation/site-navigation";
import { ArchitectureDeliverySection } from "./architecture-delivery-section";

const stats: ServicePageData["stats"] = [
  { value: "2–3 wks", label: "Typical blueprint timeline", note: "Before heavy code spend" },
  { value: "100%", label: "Actionable artifacts", note: "ADRs, schemas, IaC" },
  { value: "10+ yrs", label: "Principal architect tenure", note: "Production-tested" },
  { value: "0", label: "Tied-to-us requirement", note: "Take it to any team" },
];

const architectureDomains: GridCardsSectionData = {
  eyebrow: "WHAT WE ARCHITECT",
  heading: "The structural choices that determine speed and cost two years later.",
  description:
    "Most expensive rewrites trace back to three early shortcuts: blurred service boundaries, naive data isolation, or brittle third-party coupling. We design those cleanly upfront.",
  items: [
    {
      title: "System Boundaries & Modularity",
      description:
        "Deciding where a well-structured modular monolith beats microservices — and where async queues or separate services actually pay off.",
    },
    {
      title: "Data Modeling & Multi-Tenancy",
      description:
        "PostgreSQL schemas, row-level security, indexing strategies, and audit trails designed for real query patterns and compliance.",
      linkLabel: "SaaS architecture",
      href: pageHref("SaaS Product Development"),
    },
    {
      title: "Identity, SSO & RBAC",
      description:
        "SAML/OIDC federation, capability-based permissions, and tenant boundaries enforced consistently at the API layer.",
      linkLabel: "Enterprise software",
      href: pageHref("Enterprise Software"),
    },
    {
      title: "API & Integration Contracts",
      description:
        "OpenAPI specs, webhook idempotency, dead-letter queues, and anti-corruption layers around legacy ERPs and payment providers.",
      linkLabel: "API integration",
      href: pageHref("API Development & Integration"),
    },
    {
      title: "Cloud Topology & FinOps",
      description:
        "Right-sized AWS, GCP, or Azure environments with Terraform, network isolation, disaster recovery targets, and predictable unit costs.",
      linkLabel: "Cloud & DevOps",
      href: pageHref("Cloud & DevOps Engineering"),
    },
    {
      title: "AI & Retrieval Architecture",
      description:
        "Model routing, vector indexing, guardrails, latency budgets, and evaluation pipelines grounded in your proprietary data.",
      linkLabel: "RAG & Private LLM",
      href: pageHref("RAG Development"),
    },
  ],
};

const deliverablesTable: TableSectionData = {
  eyebrow: "ENGAGEMENT OPTIONS",
  heading: "Architecture engagements sized to your stage.",
  description:
    "Whether you are validating an existing codebase before scaling or designing a greenfield platform from scratch.",
  headers: ["ENGAGEMENT", "BEST FOR", "TIMELINE", "KEY DELIVERABLES"],
  rows: [
    [
      "Architecture Health Audit",
      "Existing products hitting slowdowns, reliability bugs, or scaling walls",
      "1–2 weeks",
      "Bottleneck report, security & data risks, prioritized remediation plan",
    ],
    [
      "Greenfield System Blueprint",
      "New platforms or major rewrites before engineering kickoff",
      "2–3 weeks",
      "C4 diagrams, DB schema, ADRs, cloud topology, costed build phases",
    ],
    [
      "Fractional Principal Architect",
      "Ongoing design reviews, RFC sign-offs, and technical governance",
      "Monthly",
      "Weekly architecture office hours, PR/RFC reviews, vendor evaluations",
    ],
  ],
  goDeeperLinks: [
    { label: "Prototyping & discovery", href: pageHref("Prototyping & Discovery") },
    { label: "Legacy modernization", href: pageHref("Legacy Modernization") },
    { label: "All services", href: "/services" },
  ],
};

const principles: TextGridSectionData = {
  eyebrow: "HOW WE THINK",
  heading: "Boring, proven, and easy for your next hire to understand.",
  columns: 4,
  items: [
    {
      title: "Complexity has a tax",
      description:
        "We never recommend Kubernetes, event meshes, or multi-region active-active when a simpler stack hits your SLA at a tenth of the cost.",
    },
    {
      title: "Written ADRs",
      description:
        "Every major choice is documented in an Architecture Decision Record explaining the context, trade-offs, and alternatives rejected.",
    },
    {
      title: "Failure-first design",
      description:
        "We trace what happens when a third-party webhook drops, a job retries twice, or a database read replica lags.",
    },
    {
      title: "Portable & team-ready",
      description:
        "Blueprints use mainstream open-source tooling your internal engineers can hire for, operate, and extend without us.",
    },
  ],
};

const faq: ServicePageData["faq"] = {
  eyebrow: "QUESTIONS",
  heading: "Technology architecture questions.",
  description:
    "Answers on deliverables, due diligence reviews, and handing off to your internal team.",
  defaultOpenIndex: 0,
  items: [
    {
      question: "Can we take the architecture blueprint and build it with our own team?",
      paragraphs: [
        "Yes. Every diagram, ADR, schema draft, and roadmap belongs to you. Many clients hire us purely for the blueprint or audit and execute internally.",
      ],
    },
    {
      question: "Do you review existing architectures before a Series A/B or enterprise deal?",
      paragraphs: [
        "Yes. We regularly run 1–2 week technical due diligence and security/scalability readiness reviews ahead of major enterprise customer audits or fundraising milestones.",
      ],
    },
    {
      question: "If we hire you to build after the blueprint, is the fee credited?",
      paragraphs: [
        "Yes — when you proceed into a fixed-scope build or dedicated pod with us, the discovery and architecture phase flows directly into sprint one with zero wasted ramp-up.",
      ],
    },
  ],
};

const bottomCta: ServicePageData["bottomCta"] = {
  heading: "Have an architecture decision you only want to make once?",
  description:
    "Walk us through what you are building or scaling and we'll outline a focused architecture review.",
  primaryCta: { label: "Book an architecture review", href: "/contact?offer=architecture" },
  secondaryCta: { label: "Explore prototyping", href: pageHref("Prototyping & Discovery") },
};

export function TechnologyArchitecturePageSections() {
  return (
    <>
      <ArchitectureHeroSection />
      <ServiceStatsBar stats={stats} variant="dark-band" />
      <GridCardsSection data={architectureDomains} />
      <div id="deliverables">
        <ComparisonTableSection data={deliverablesTable} />
      </div>
      <TextGridSection data={principles} />
      <ArchitectureDeliverySection />
      <FaqAccordionSection faq={faq} variant="cards" />
      <BottomCtaSection bottomCta={bottomCta} />
    </>
  );
}
