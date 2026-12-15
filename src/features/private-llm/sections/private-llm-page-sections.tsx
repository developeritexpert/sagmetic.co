import Link from "next/link";
import {
  siMeta,
  siMistralai,
  siOllama,
  siQwen,
  siVllm,
} from "simple-icons";
import {
  ServiceCoverageSection,
  ServiceHeroSection,
  ServiceStatsBar,
} from "@/components/services/hero-and-stats";
import { EngineeringPipeline } from "@/components/services/engineering-pipeline";
import {
  FaqAccordionSection,
} from "@/components/services/faq-accordion";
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

const hero: ServicePageData["hero"] = {
  badge: "Private LLM Development",
  titleSegments: [
    { text: "Private AI, built around\n", tone: "default" },
    { text: "your environment.", tone: "accent" },
  ],
  description:
    "Bring language-model workflows to your own cloud, private network, or datacenter. We connect a carefully selected model to your applications and data—with clear controls for access, evaluation, and ongoing operation.",
  primaryCta: { label: "Plan a private AI build", href: "/contact?topic=ai" },
  secondaryCta: { label: "See the architecture", href: "#private-architecture" },
  highlights: [
    "Your infrastructure and controls",
    "Open-weight model options",
    "Code and operations you own",
  ],
  visual: {
    type: "tech-grid",
    tiles: [
      { label: "Llama", short: "L", accent: "#6658b4", brandIcon: siMeta },
      { label: "Mistral", short: "Mi", accent: "#f28c28", brandIcon: siMistralai },
      { label: "Qwen", short: "Q", accent: "#6b55d9", brandIcon: siQwen },
      { label: "vLLM", short: "v", accent: "#2876bd", brandIcon: siVllm },
      { label: "Ollama", short: "O", accent: "#202020", brandIcon: siOllama },
      { label: "Python", short: "Py", iconSrc: "/icons-svg/python.svg" },
      { label: "Docker", short: "D", iconSrc: "/icons-svg/docker.svg" },
      { label: "Kubernetes", short: "K8s", iconSrc: "/icons-svg/kubernetes.svg" },
      { label: "AWS", short: "AWS", iconSrc: "/icons-svg/aws.svg" },
      { label: "Azure", short: "Az", iconSrc: "/icons-svg/azure.svg" },
      { label: "Google Cloud", short: "GCP", iconSrc: "/icons-svg/google-cloud.svg" },
      { label: "PostgreSQL", short: "PG", iconSrc: "/icons-svg/postgresql.svg" },
    ],
  },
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
      description: "Deploy into your AWS account and connect to your existing network and identity controls.",
    },
    {
      title: "Microsoft Azure",
      description: "Use your Azure environment, private networking, and enterprise identity setup.",
    },
    {
      title: "Google Cloud",
      description: "Run model services beside the data and platform services your team already operates.",
    },
    {
      title: "On-premise",
      description: "Plan for self-managed infrastructure when connectivity or policy requires it.",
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
      <ServiceHeroSection hero={hero} />
      <ServiceStatsBar stats={stats} />
      <ServiceCoverageSection coverage={coverage} />
      <PrivateArchitectureSection />
      <GridCardsSection data={capabilities} />
      <NumberedStandardsSection data={safeguards} />
      <ProcessCardsSection data={process} />
      <FaqAccordionSection faq={faq} />
      <ProjectCtaSection />
    </>
  );
}
