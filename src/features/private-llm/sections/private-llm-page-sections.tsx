"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ServiceCoverageSection,
  ServiceStatsBar,
} from "@/components/services/hero-and-stats";
import { LlmSystemsHero } from "@/components/services/llm-systems-hero";
import { EngineeringPipeline } from "@/components/services/engineering-pipeline";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import {
  GridCardsSection,
  NumberedStandardsSection,
  ProcessCardsSection,
} from "@/components/services/extra-sections";
import type {
  GridCardsSectionData,
  NumberedStandardsSectionData,
  PipelineStep,
  ProcessCardsSectionData,
  ServicePageData,
} from "@/components/services/service-page.types";

const hero = {
  badge: "Private LLM Development",
  title: {
    first: "Private AI, built around",
    second: "your environment.",
  },
  description:
    "Bring language-model workflows to your own cloud, private network, or datacenter. We connect a carefully selected model to your applications and data—with clear controls for access, evaluation, and ongoing operation.",
  primaryCta: { label: "Plan a private AI build", href: "/contact?topic=ai" },
  secondaryCta: { label: "See the architecture", href: "#private-architecture" },
  highlights: [
    "Your infrastructure and controls",
    "Open-weight model options",
    "Code and operations you own",
  ],
};

const stats: ServicePageData["stats"] = [
  { value: "Your cloud", label: "DEPLOYMENT", note: "Or on-premise infrastructure" },
  { value: "Open models", label: "MODEL CHOICE", note: "Selected against your use case" },
  { value: "Your rules", label: "DATA ACCESS", note: "Identity and permissions included" },
  { value: "Your repo", label: "OWNERSHIP", note: "Code, infrastructure, and runbooks" },
];

const coverage: NonNullable<ServicePageData["coverage"]> = {
  eyebrow: "Deployment options",
  heading: "Run close to the data.",
  description:
    "Choose a deployment boundary that fits your security policy, infrastructure, and team’s operating model.",
  items: [
    {
      title: "AWS",
      description:
        "Deploy into your AWS account and connect to your existing network and identity controls.",
    },
    {
      title: "Microsoft Azure",
      description:
        "Use your Azure environment, private networking, and enterprise identity setup.",
    },
    {
      title: "Google Cloud",
      description:
        "Run model services beside the data and platform services your team already operates.",
    },
    {
      title: "On-premise",
      description:
        "Plan for self-managed infrastructure when connectivity or policy requires it.",
    },
  ],
};

const pipeline: PipelineStep[] = [
  { label: "Your application", tone: "default" },
  { label: "Policy gateway", tone: "teal" },
  { label: "Private model runtime", tone: "accent", highlighted: true },
  { label: "Approved knowledge", tone: "emerald" },
];

const safeguards: NumberedStandardsSectionData = {
  eyebrow: "Privacy by architecture",
  heading: "A private model is only one part of the system.",
  description:
    "We design the surrounding workflow so your data boundary, user permissions, and quality bar remain explicit from request to response.",
  items: [
    {
      number: "01",
      title: "Keep data flows visible",
      description:
        "Map prompts, retrieved content, model requests, logs, and backups before choosing a hosting pattern.",
      bullets: [
        "Document which services process or retain data",
        "Choose prompt and telemetry retention deliberately",
      ],
    },
    {
      number: "02",
      title: "Apply access rules before retrieval",
      description:
        "Connect your identity layer and preserve source permissions when a model searches internal knowledge.",
      bullets: [
        "Use existing roles and identity providers",
        "Return only content the requesting user may access",
      ],
    },
    {
      number: "03",
      title: "Evaluate against real work",
      description:
        "Benchmark candidate models with representative tasks so quality, latency, and cost are measured together.",
      bullets: [
        "Keep a repeatable, reviewable evaluation set",
        "Define fallback and human-review paths",
      ],
    },
    {
      number: "04",
      title: "Make operations transferable",
      description:
        "Treat serving, updates, monitoring, and rollback as part of delivery—not a handoff afterthought.",
      bullets: [
        "Infrastructure definitions and deployment guidance",
        "Runbooks your engineering team can maintain",
      ],
    },
  ],
};

const capabilities: GridCardsSectionData = {
  eyebrow: "What we build",
  heading: "From model selection to a working product.",
  description:
    "A production-ready private LLM engagement connects the model to the workflows and safeguards your team needs.",
  items: [
    {
      title: "Model selection and serving",
      description:
        "Compare model options and inference runtimes against your quality requirements, hardware, throughput, and license constraints.",
    },
    {
      title: "Private retrieval",
      description:
        "Connect approved documents and data sources with permission-aware retrieval and traceable answers.",
    },
    {
      title: "Application guardrails",
      description:
        "Add input validation, usage limits, safe fallbacks, and human approval where decisions need review.",
    },
    {
      title: "Evaluation and observability",
      description:
        "Measure response quality, latency, and cost while collecting only the operational signals your policy allows.",
    },
  ],
};

const DEPLOYMENT_TIERS = {
  cloud: [
    {
      name: "Single-VPC Pilot",
      subtitle: "For focused internal workflows",
      metric: "4–6 wks",
      metricNote: "to production",
      highlighted: false,
      cta: "Scope a VPC pilot",
      features: [
        "Private model endpoint in your cloud",
        "SSO & role-based access control",
        "Single approved knowledge source",
        "Baseline latency & accuracy evals",
        "Terraform + deployment runbook",
      ],
    },
    {
      name: "Enterprise Private Cluster",
      subtitle: "Full multi-workflow private AI platform",
      metric: "6–10 wks",
      metricNote: "end-to-end",
      highlighted: true,
      cta: "Plan enterprise build",
      features: [
        "Multi-model vLLM routing & fallback",
        "Row-level ACLs across RAG indexes",
        "Automated PII redaction & guardrails",
        "CI/CD regression eval harness",
        "OpenTelemetry audit & cost dashboards",
        "Dedicated team handoff & training",
      ],
    },
    {
      name: "Dedicated Multi-Region",
      subtitle: "For high-throughput global teams",
      metric: "Custom",
      metricNote: "SLA & scale",
      highlighted: false,
      cta: "Discuss architecture",
      features: [
        "Active-active regional GPU inference",
        "Custom fine-tuned or quantized weights",
        "Strict data residency per region",
        "Zero-downtime model weight rollouts",
        "24/7 observability & alerting hooks",
      ],
    },
  ],
  onprem: [
    {
      name: "Departmental Node",
      subtitle: "Single-server local inference",
      metric: "3–5 wks",
      metricNote: "setup & test",
      highlighted: false,
      cta: "Scope local setup",
      features: [
        "Quantized open-weight model serving",
        "Local vector index & document sync",
        "Active Directory / LDAP auth",
        "Zero external internet egress",
        "Docker Compose & ops docs",
      ],
    },
    {
      name: "Air-Gapped Datacenter",
      subtitle: "Sovereign & regulated environments",
      metric: "8–12 wks",
      metricNote: "full delivery",
      highlighted: true,
      cta: "Plan air-gapped build",
      features: [
        "Offline Kubernetes / bare-metal vLLM",
        "Signed container & weight artifacts",
        "Row-level ACLs & immutable audit logs",
        "Offline eval suite & safety checks",
        "Hardware sizing & GPU utilization tuning",
        "On-site / remote engineer handoff",
      ],
    },
    {
      name: "Hybrid Edge + Core",
      subtitle: "Sensitive local + burst cloud",
      metric: "Custom",
      metricNote: "policy routed",
      highlighted: false,
      cta: "Discuss hybrid routing",
      features: [
        "Policy gateway classifies sensitivity",
        "Restricted prompts stay on-premise",
        "Non-sensitive workloads burst to VPC",
        "Unified audit trail across boundaries",
        "Full infrastructure-as-code delivery",
      ],
    },
  ],
};

const process: ProcessCardsSectionData = {
  eyebrow: "How we work",
  heading: "Prove the fit, then build for operations.",
  steps: [
    {
      number: "01",
      title: "Define the boundary",
      timing: "DISCOVERY",
      description:
        "Clarify data sensitivity, user access, deployment constraints, and the workflow the model should improve.",
    },
    {
      number: "02",
      title: "Evaluate options",
      timing: "MODEL TEST",
      description:
        "Benchmark suitable models and serving approaches against your own tasks and infrastructure.",
    },
    {
      number: "03",
      title: "Build the system",
      timing: "IMPLEMENTATION",
      description:
        "Integrate inference, retrieval, access control, and monitoring inside the agreed environment.",
    },
    {
      number: "04",
      title: "Prepare handoff",
      timing: "OPERATIONS",
      description:
        "Deliver source, deployment definitions, evaluation assets, and runbooks to your team.",
    },
  ],
};

const faq: ServicePageData["faq"] = {
  eyebrow: "Private LLM questions",
  heading: "A few things teams ask first.",
  description:
    "The right implementation starts with your data boundary and use case—not a predetermined model.",
  defaultOpenIndex: null,
  items: [
    {
      question: "Does private deployment mean our data never leaves our environment?",
      paragraphs: [
        "It can, when inference, retrieval, and the surrounding services are deployed within your approved boundary. We map service and telemetry flows first because the exact answer depends on the cloud services and controls you choose.",
      ],
    },
    {
      question: "Do we need to train a model from scratch?",
      paragraphs: [
        "Usually not. We begin by testing existing models and retrieval options against your work. Fine-tuning or custom training is considered only when an evaluation shows a clear need.",
      ],
    },
    {
      question: "Can a private LLM use our internal documents?",
      paragraphs: [
        "Yes. Retrieval can bring approved information into a model response, with access checks tied to the requesting user and citations back to source material.",
      ],
    },
    {
      question: "Can it run in our own cloud account?",
      paragraphs: [
        "Yes. We can design around your AWS, Azure, Google Cloud, or on-premise environment and coordinate with your internal security and platform teams.",
      ],
    },
    {
      question: "What does our team receive at handoff?",
      paragraphs: [
        "Your team receives the application code, infrastructure definitions, evaluation assets, and operational documentation in the accounts and repositories you control.",
      ],
    },
  ],
};

function IconCheck({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

function DeploymentTiersSection() {
  const [mode, setMode] = useState<"cloud" | "onprem">("cloud");
  const tiers = DEPLOYMENT_TIERS[mode];

  return (
    <section
      id="deployment-tiers"
      className="border-b border-[var(--border-light)] bg-[#fafafa] py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-14"
    >
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <div className="mx-auto max-w-[620px] text-center">
          <p className="mb-2 font-mono text-[10px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
            Engagement models
          </p>
          <h2 className="m-0 font-sans text-[clamp(28px,3.6vw,42px)] font-bold leading-[1.1] tracking-[-.04em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            Choose the boundary that fits your team
          </h2>
          <p className="mt-3 mb-0 text-[14px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            Start with a focused VPC pilot or roll out a multi-model cluster with full
            enterprise governance.
          </p>

          <div className="mt-6 inline-flex rounded-lg border border-[var(--border-light)] bg-white p-1 shadow-2xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
            <button
              type="button"
              onClick={() => setMode("cloud")}
              className={`cursor-pointer rounded-md px-4 py-1.5 text-[12px] font-semibold transition-colors ${
                mode === "cloud"
                  ? "bg-[var(--accent)] text-white"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              Cloud VPC
            </button>
            <button
              type="button"
              onClick={() => setMode("onprem")}
              className={`cursor-pointer rounded-md px-4 py-1.5 text-[12px] font-semibold transition-colors ${
                mode === "onprem"
                  ? "bg-[var(--accent)] text-white"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              On-Premise
            </button>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-3 items-stretch gap-6 max-[900px]:grid-cols-1">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`flex flex-col rounded-2xl p-7 transition-transform ${
                tier.highlighted
                  ? "bg-[var(--accent)] text-white shadow-[0_24px_60px_-16px_rgba(220,38,38,0.45)] md:-translate-y-2"
                  : "border border-[var(--border-light)] bg-white text-[var(--text-primary)] shadow-xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-light)]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3
                  className={`m-0 font-sans text-[19px] font-bold ${
                    tier.highlighted ? "text-white" : "text-[var(--text-heading)] dark:text-[var(--text-light)]"
                  }`}
                >
                  {tier.name}
                </h3>
                {tier.highlighted && (
                  <span className="rounded-full bg-white/20 px-2.5 py-0.5 font-mono text-[9.5px] font-semibold tracking-wider text-white uppercase">
                    Most Common
                  </span>
                )}
              </div>
              <p
                className={`mt-1 mb-0 text-[12.5px] ${
                  tier.highlighted ? "text-white/85" : "text-[var(--text-muted)]"
                }`}
              >
                {tier.subtitle}
              </p>

              <div className="my-6 flex items-baseline gap-2">
                <span className="font-sans text-[34px] font-bold tracking-tight">
                  {tier.metric}
                </span>
                <span
                  className={`font-mono text-[11px] ${
                    tier.highlighted ? "text-white/80" : "text-[var(--text-muted)]"
                  }`}
                >
                  {tier.metricNote}
                </span>
              </div>

              <Link
                href="/contact?topic=ai"
                className={`inline-flex min-h-10 items-center justify-center rounded-lg px-4 text-[12.5px] font-semibold transition-colors ${
                  tier.highlighted
                    ? "bg-[#0f1117] text-white hover:bg-black"
                    : "bg-[#141720] text-white hover:bg-[var(--accent)]"
                }`}
              >
                {tier.cta}
              </Link>

              <ul className="mt-6 mb-0 space-y-2.5 p-0 text-[13px]">
                {tier.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <IconCheck
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        tier.highlighted ? "text-white" : "text-[var(--accent)]"
                      }`}
                    />
                    <span className={tier.highlighted ? "text-white/95" : "text-[var(--text-body)] dark:text-[var(--text-muted-light)]"}>
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PrivateArchitectureSection() {
  return (
    <section
      className="border-y border-[var(--border-light)] bg-[var(--surface-hero)]/45 py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] max-[560px]:py-12"
      id="private-architecture"
    >
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <div className="max-w-[620px]">
          <p className="mb-2 font-mono text-[9px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
            A practical architecture
          </p>
          <h2 className="m-0 font-sans text-[clamp(27px,3.2vw,38px)] font-semibold leading-[1.12] tracking-[-.04em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            Put a clear policy layer between your users and the model.
          </h2>
          <p className="mt-3 mb-0 text-[13px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            Route requests through your application and access rules, then connect
            private inference to only the knowledge sources that user is allowed
            to see.
          </p>
        </div>
        <EngineeringPipeline steps={pipeline} />
      </div>
    </section>
  );
}

function ProjectCtaSection() {
  return (
    <section className="border-t border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
      <div className="mx-auto flex w-[min(1160px,calc(100%-48px))] items-center justify-between gap-8 rounded-xl border border-[var(--border-light)] bg-[var(--surface-hero)]/55 p-8 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] max-[700px]:flex-col max-[700px]:items-start max-[560px]:w-[calc(100%-32px)] max-[560px]:p-5">
        <div className="max-w-[650px]">
          <p className="mb-2 font-mono text-[9px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
            Start with your requirements
          </p>
          <h2 className="m-0 font-sans text-[clamp(26px,3vw,36px)] font-semibold leading-[1.12] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            Find the right boundary for your private AI system.
          </h2>
          <p className="mt-3 mb-0 text-[12px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            Bring your use case, data constraints, and deployment preferences.
            We&apos;ll help scope a sensible first step.
          </p>
        </div>
        <Link
          className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-[5px] bg-[var(--accent)] px-5 text-[12px] font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
          href="/contact?topic=ai"
        >
          Talk to an AI engineer <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}

export function PrivateLlmPageSections() {
  return (
    <>
      <LlmSystemsHero headingId="private-llm-heading" tone="red" {...hero} />
      <ServiceStatsBar stats={stats} />
      <ServiceCoverageSection coverage={coverage} />
      <PrivateArchitectureSection />
      <GridCardsSection data={capabilities} />
      <DeploymentTiersSection />
      <NumberedStandardsSection data={safeguards} />
      <ProcessCardsSection data={process} />
      <FaqAccordionSection faq={faq} />
      <ProjectCtaSection />
    </>
  );
}
