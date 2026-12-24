"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { ServicePageData } from "@/components/services/service-page.types";

type RuntimeId = "eks" | "fargate" | "lambda";
type AzZone = "AZ-a" | "AZ-b";

interface CodeLine {
  num: number;
  content: ReactNode;
}

const KW = ({ children }: { children: string }) => (
  <span className="text-red-400">{children}</span>
);
const TY = ({ children }: { children: string }) => (
  <span className="text-amber-300">{children}</span>
);
const STR = ({ children }: { children: string }) => (
  <span className="text-emerald-300">{children}</span>
);
const FN = ({ children }: { children: string }) => (
  <span className="text-sky-300">{children}</span>
);
const CMT = ({ children }: { children: string }) => (
  <span className="text-zinc-500">{children}</span>
);

const RUNTIME_DATA: Record<
  RuntimeId,
  {
    label: string;
    ops: string;
    opsPct: string;
    scale: string;
    scalePct: string;
    cost: string;
    costPct: string;
    cold: string;
    coldPct: string;
    recTitle: string;
    recDesc: string;
    file: string;
    raw: string;
    lines: CodeLine[];
  }
> = {
  eks: {
    label: "EKS (Kubernetes)",
    ops: "68% (Managed Control Plane)",
    opsPct: "68%",
    scale: "92% (Karpenter Auto)",
    scalePct: "92%",
    cost: "88% (Spot + Graviton4)",
    costPct: "88%",
    cold: "82% (Warm Nodes)",
    coldPct: "82%",
    recTitle: "Amazon EKS (Managed Kubernetes)",
    recDesc:
      "Ideal for multi-service platforms, GPU inference workloads, and teams needing portable Helm charts, service mesh routing, and Spot/Graviton4 bin-packing via Karpenter.",
    file: "infra/eks_cluster.tf",
    raw: `module "eks" {
  source  = "terraform-aws-modules/eks/aws"
  version = "~> 20.0"

  cluster_name    = "sagmetic-prod-eks"
  cluster_version = "1.31"

  vpc_id     = module.vpc.vpc_id
  subnet_ids = module.vpc.private_subnets

  eks_managed_node_groups = {
    graviton = {
      ami_type       = "AL2023_ARM_64_STANDARD"
      instance_types = ["m7g.large", "c7g.xlarge"]
      min_size       = 2
      max_size       = 12
    }
  }
}`,
    lines: [
      {
        num: 1,
        content: (
          <>
            <KW>module</KW> <STR>{'"eks"'}</STR> {"{"}
          </>
        ),
      },
      {
        num: 2,
        content: (
          <>
            {"  "}source  = <STR>{'"terraform-aws-modules/eks/aws"'}</STR>
          </>
        ),
      },
      {
        num: 3,
        content: (
          <>
            {"  "}version = <STR>{'"~> 20.0"'}</STR>
          </>
        ),
      },
      { num: 4, content: "\u00A0" },
      {
        num: 5,
        content: (
          <>
            {"  "}cluster_name    = <STR>{'"sagmetic-prod-eks"'}</STR>
          </>
        ),
      },
      {
        num: 6,
        content: (
          <>
            {"  "}cluster_version = <STR>{'"1.31"'}</STR>
          </>
        ),
      },
      { num: 7, content: "\u00A0" },
      { num: 8, content: "  vpc_id     = module.vpc.vpc_id" },
      { num: 9, content: "  subnet_ids = module.vpc.private_subnets" },
      { num: 10, content: "\u00A0" },
      { num: 11, content: "  eks_managed_node_groups = {" },
      { num: 12, content: "    graviton = {" },
      {
        num: 13,
        content: (
          <>
            {"      "}ami_type       = <STR>{'"AL2023_ARM_64_STANDARD"'}</STR>
          </>
        ),
      },
      {
        num: 14,
        content: (
          <>
            {"      "}instance_types = [<STR>{'"m7g.large"'}</STR>,{" "}
            <STR>{'"c7g.xlarge"'}</STR>]
          </>
        ),
      },
      {
        num: 15,
        content: (
          <>
            {"      "}min_size       = <TY>2</TY>
          </>
        ),
      },
      {
        num: 16,
        content: (
          <>
            {"      "}max_size       = <TY>12</TY>
          </>
        ),
      },
      { num: 17, content: "    }" },
      { num: 18, content: "  }" },
      { num: 19, content: "}" },
    ],
  },
  fargate: {
    label: "ECS Fargate",
    ops: "94% (No Nodes to Patch)",
    opsPct: "94%",
    scale: "90% (Task Auto Scaling)",
    scalePct: "90%",
    cost: "84% (Per-Second Billing)",
    costPct: "84%",
    cold: "76% (10–25s Pull)",
    coldPct: "76%",
    recTitle: "Amazon ECS on AWS Fargate",
    recDesc:
      "Best for fast-moving product teams running Dockerized APIs and workers without Kubernetes overhead. Pay strictly per vCPU/GB second with Multi-AZ isolation and ARM64 support.",
    file: "infra/ecs_fargate.tf",
    raw: `resource "aws_ecs_service" "api" {
  name            = "sagmetic-api"
  cluster         = aws_ecs_cluster.main.id
  task_definition = aws_ecs_task_definition.api.arn
  launch_type     = "FARGATE"
  desired_count   = 3

  network_configuration {
    subnets          = module.vpc.private_subnets
    security_groups  = [aws_security_group.api.id]
    assign_public_ip = false
  }

  deployment_circuit_breaker {
    enable   = true
    rollback = true
  }
}`,
    lines: [
      {
        num: 1,
        content: (
          <>
            <KW>resource</KW> <STR>{'"aws_ecs_service"'}</STR>{" "}
            <FN>{'"api"'}</FN> {"{"}
          </>
        ),
      },
      {
        num: 2,
        content: (
          <>
            {"  "}name            = <STR>{'"sagmetic-api"'}</STR>
          </>
        ),
      },
      { num: 3, content: "  cluster         = aws_ecs_cluster.main.id" },
      {
        num: 4,
        content: "  task_definition = aws_ecs_task_definition.api.arn",
      },
      {
        num: 5,
        content: (
          <>
            {"  "}launch_type     = <STR>{'"FARGATE"'}</STR>
          </>
        ),
      },
      {
        num: 6,
        content: (
          <>
            {"  "}desired_count   = <TY>3</TY>
          </>
        ),
      },
      { num: 7, content: "\u00A0" },
      { num: 8, content: "  network_configuration {" },
      { num: 9, content: "    subnets          = module.vpc.private_subnets" },
      {
        num: 10,
        content: "    security_groups  = [aws_security_group.api.id]",
      },
      {
        num: 11,
        content: (
          <>
            {"    "}assign_public_ip = <TY>false</TY>
          </>
        ),
      },
      { num: 12, content: "  }" },
      { num: 13, content: "\u00A0" },
      { num: 14, content: "  deployment_circuit_breaker {" },
      {
        num: 15,
        content: (
          <>
            {"    "}enable   = <TY>true</TY>
          </>
        ),
      },
      {
        num: 16,
        content: (
          <>
            {"    "}rollback = <TY>true</TY>
          </>
        ),
      },
      { num: 17, content: "  }" },
      { num: 18, content: "}" },
    ],
  },
  lambda: {
    label: "AWS Lambda",
    ops: "99% (Zero Infrastructure)",
    opsPct: "99%",
    scale: "98% (Instant Fan-Out)",
    scalePct: "98%",
    cost: "96% (Scale to Zero)",
    costPct: "96%",
    cold: "92% (ARM64 + SnapStart)",
    coldPct: "92%",
    recTitle: "AWS Lambda (Event-Driven Serverless)",
    recDesc:
      "Optimal for bursty webhooks, async S3/EventBridge triggers, cron jobs, and low-to-medium traffic APIs where scaling to zero removes idle compute costs entirely.",
    file: "infra/lambda_function.tf",
    raw: `resource "aws_lambda_function" "webhook_processor" {
  function_name = "sagmetic-webhook-processor"
  role          = aws_iam_role.lambda_exec.arn
  runtime       = "nodejs22.x"
  handler       = "index.handler"
  architectures = ["arm64"]
  memory_size   = 512
  timeout       = 15

  filename         = "dist/function.zip"
  source_code_hash = filebase64sha256("dist/function.zip")

  tracing_config {
    mode = "Active" # AWS X-Ray
  }
}`,
    lines: [
      {
        num: 1,
        content: (
          <>
            <KW>resource</KW> <STR>{'"aws_lambda_function"'}</STR>{" "}
            <FN>{'"webhook_processor"'}</FN> {"{"}
          </>
        ),
      },
      {
        num: 2,
        content: (
          <>
            {"  "}function_name = <STR>{'"sagmetic-webhook-processor"'}</STR>
          </>
        ),
      },
      { num: 3, content: "  role          = aws_iam_role.lambda_exec.arn" },
      {
        num: 4,
        content: (
          <>
            {"  "}runtime       = <STR>{'"nodejs22.x"'}</STR>
          </>
        ),
      },
      {
        num: 5,
        content: (
          <>
            {"  "}handler       = <STR>{'"index.handler"'}</STR>
          </>
        ),
      },
      {
        num: 6,
        content: (
          <>
            {"  "}architectures = [<STR>{'"arm64"'}</STR>]
          </>
        ),
      },
      {
        num: 7,
        content: (
          <>
            {"  "}memory_size   = <TY>512</TY>
          </>
        ),
      },
      {
        num: 8,
        content: (
          <>
            {"  "}timeout       = <TY>15</TY>
          </>
        ),
      },
      { num: 9, content: "\u00A0" },
      {
        num: 10,
        content: (
          <>
            {"  "}filename         = <STR>{'"dist/function.zip"'}</STR>
          </>
        ),
      },
      {
        num: 11,
        content: (
          <>
            {"  "}source_code_hash = <FN>filebase64sha256</FN>(
            <STR>{'"dist/function.zip"'}</STR>)
          </>
        ),
      },
      { num: 12, content: "\u00A0" },
      { num: 13, content: "  tracing_config {" },
      {
        num: 14,
        content: (
          <>
            {"    "}mode = <STR>{'"Active"'}</STR> <CMT>{"# AWS X-Ray"}</CMT>
          </>
        ),
      },
      { num: 15, content: "  }" },
      { num: 16, content: "}" },
    ],
  },
};

const AWS_STATS: ServicePageData["stats"] = [
  {
    value: "Multi-AZ",
    label: "Resilience",
    note: "Active-Active & Auto Failover.",
  },
  {
    value: "IaC First",
    label: "Automation",
    note: "Terraform & AWS CDK.",
  },
  {
    value: "FinOps",
    label: "Cost Control",
    note: "Graviton4 & Savings Plans.",
  },
  {
    value: "<15ms",
    label: "Global Edge",
    note: "CloudFront & Route 53.",
  },
];

const AWS_STACK_CARDS = [
  {
    eyebrow: "EXECUTION LAYER",
    badge: "Most Deployed",
    featured: true,
    title: "Compute & Serverless",
    description:
      "Right-sized compute topologies combining ARM64 Graviton4 nodes, serverless containers, and event-driven automation.",
    tags: ["EKS", "ECS Fargate", "Lambda", "API Gateway", "EventBridge"],
    metrics: [
      { label: "Elastic Scaling", value: "98%", accent: true },
      { label: "Graviton4 Coverage", value: "92%", accent: false },
    ],
    footerLabel: "Architectures",
    footerValue: "ARM64 · Serverless",
  },
  {
    eyebrow: "PERSISTENCE & ML",
    badge: "Multi-AZ",
    featured: false,
    title: "Data, Storage & AI",
    description:
      "Durable transactional stores, single-digit millisecond NoSQL, encrypted object lakes, and private foundation-model endpoints.",
    tags: ["RDS PostgreSQL", "Aurora", "DynamoDB", "S3", "Amazon Bedrock"],
    metrics: [
      { label: "Durability & Backups", value: "99%", accent: false },
      { label: "Read Replica Throughput", value: "95%", accent: true },
    ],
    footerLabel: "Encryption",
    footerValue: "KMS AES-256 at Rest",
  },
  {
    eyebrow: "CONTROL PLANE",
    badge: "Zero-Trust",
    featured: false,
    title: "Networking, Security & IaC",
    description:
      "Isolated private subnets, multi-account landing zones, least-privilege IAM, and reproducible Terraform/CDK stacks.",
    tags: ["VPC", "Transit Gateway", "IAM", "KMS", "Terraform / AWS CDK"],
    metrics: [
      { label: "Policy Enforcement", value: "97%", accent: true },
      { label: "Drift Prevention", value: "96%", accent: false },
    ],
    footerLabel: "Governance",
    footerValue: "AWS Organizations + SCP",
  },
];

const SCALE_ITEMS = [
  {
    num: "01",
    badge: "-25–40% Bill",
    highlight: true,
    title: "FinOps & Cost Optimization",
    description:
      "Cut wasted cloud spend with Savings Plans, ARM64 Graviton4 migrations, automated S3 Intelligent-Tiering lifecycle rules, and continuous EC2/RDS rightsizing.",
  },
  {
    num: "02",
    badge: "SOC 2 / HIPAA",
    highlight: false,
    title: "Zero-Trust Security & Compliance",
    description:
      "IAM least-privilege roles, GuardDuty threat detection, AWS WAF edge rules, KMS envelope encryption, and audit-ready SOC 2 / HIPAA landing-zone guardrails.",
  },
  {
    num: "03",
    badge: "GitOps",
    highlight: false,
    title: "CI/CD & GitOps Pipelines",
    description:
      "Keyless GitHub Actions OIDC authentication, ArgoCD progressive delivery, CodePipeline orchestration, and automated blue/green rollouts with instant rollback.",
  },
  {
    num: "04",
    badge: "DR Ready",
    highlight: false,
    title: "Observability & Disaster Recovery",
    description:
      "Unified CloudWatch dashboards, OpenTelemetry distributed tracing, AWS X-Ray latency maps, and automated cross-region RDS/S3 backup verification drills.",
  },
];

const AWS_FAQ: ServicePageData["faq"] = {
  eyebrow: "05 / FAQ",
  heading: "Common AWS engineering questions",
  description:
    "Terraform vs CDK, zero-downtime migrations, Graviton4 FinOps savings, and full AWS account ownership.",
  defaultOpenIndex: 0,
  items: [
    {
      question:
        "Should we standardize on Terraform or AWS CDK for Infrastructure as Code?",
      paragraphs: [
        "We recommend Terraform (HCL) for multi-cloud flexibility, mature remote-state governance, and platform teams managing shared VPC/IAM modules. AWS CDK excels when TypeScript or Python application engineers own serverless stacks directly inside their service repos.",
      ],
    },
    {
      question:
        "How do you migrate production workloads to AWS without downtime?",
      paragraphs: [
        "We use blue/green environments, Route 53 weighted DNS cutovers, and continuous database replication (AWS DMS / logical replication). Every service is shadow-tested in staging and shifted in controlled increments with instant rollback triggers.",
      ],
    },
    {
      question:
        "How much can we realistically save with Graviton4 and FinOps tuning?",
      paragraphs: [
        "Most teams see 25–40% lower compute and storage bills within 60 days by migrating stateless workloads and RDS instances to ARM64 Graviton4, cleaning up idle NAT/EBS resources, enabling S3 Intelligent-Tiering, and layering Compute Savings Plans.",
      ],
    },
    {
      question:
        "Do we retain full AWS account ownership and repository handoff?",
      paragraphs: [
        "Always. Every Terraform module, GitHub Actions OIDC workflow, Helm chart, and runbook lives inside your Git repositories and runs strictly inside your own AWS Organizations accounts—zero lock-in and clean knowledge transfer.",
      ],
    },
  ],
};

const AWS_BOTTOM_CTA: ServicePageData["bottomCta"] = {
  heading: "Ready to architect your AWS environment?",
  description:
    "Speak directly with our senior AWS cloud architects to scope your Multi-AZ landing zone, EKS/Fargate migration, or FinOps cost-reduction sprint.",
  primaryCta: { label: "Start a Cloud Audit", href: "/contact?topic=aws" },
  secondaryCta: { label: "View Engineering Services", href: "/services" },
};

export function AwsPageSections() {
  const [activeStage, setActiveStage] = useState<number | null>(null);
  const [activeZone, setActiveZone] = useState<AzZone>("AZ-a");
  const [failoverBadge, setFailoverBadge] = useState(
    "Healthy · AZ-a Primary",
  );
  const [telAvail, setTelAvail] = useState("~99.99%");
  const [telLatency, setTelLatency] = useState("~14ms");
  const [telFailover, setTelFailover] = useState("<1.2s");
  const [rdsState, setRdsState] = useState("SYNC OK");
  const [logs, setLogs] = useState<{ text: string; accent: boolean }[]>([
    {
      text: '// Click "Simulate AZ Failover" to test live traffic shifting...',
      accent: false,
    },
  ]);
  const [isSimulating, setIsSimulating] = useState(false);
  const timersRef = useRef<number[]>([]);

  const [runtime, setRuntime] = useState<RuntimeId>("eks");
  const [copied, setCopied] = useState(false);

  const currentRuntime = RUNTIME_DATA[runtime];

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handleSimulateFailover = () => {
    if (isSimulating) return;
    setIsSimulating(true);
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];

    const nextZone: AzZone = activeZone === "AZ-a" ? "AZ-b" : "AZ-a";
    const nextLatency = nextZone === "AZ-b" ? "~18ms" : "~14ms";
    const fromLong = activeZone === "AZ-a" ? "us-east-1a" : "us-east-1b";
    const toLong = nextZone === "AZ-a" ? "us-east-1a" : "us-east-1b";

    setLogs([
      {
        text: `> Initiating Multi-AZ failover drill: ${fromLong} → ${toLong}`,
        accent: true,
      },
    ]);

    const steps = [
      {
        stage: 1,
        badge: "Checking Edge DNS",
        log: `[route53] Health check timeout detected on ${fromLong} • TTL=10s`,
      },
      {
        stage: 2,
        badge: "Shifting ALB Targets",
        log: `[alb] Draining connections from ${fromLong} • weighting 100% → ${toLong}`,
      },
      {
        stage: 3,
        badge: `Routing → ${nextZone}`,
        log: `[compute] Auto-scaling target group promoted in ${toLong}`,
      },
      {
        stage: 4,
        badge: "Promoting RDS Standby",
        log: `[rds] Standby replica in ${toLong} promoted synchronously (RPO=0)`,
      },
    ];

    steps.forEach((step, idx) => {
      const t = window.setTimeout(() => {
        setActiveStage(step.stage);
        setFailoverBadge(step.badge);
        setLogs((prev) => [...prev, { text: step.log, accent: false }]);

        if (idx === 2) {
          setActiveZone(nextZone);
          setTelLatency(nextLatency);
        }
        if (idx === 3) {
          setRdsState("FAILOVER OK");
          setTelAvail("~99.99%");
          setTelFailover("<1.2s");

          const doneTimer = window.setTimeout(() => {
            setLogs((prev) => [
              ...prev,
              {
                text: `> Failover complete in 0.94s • Active Zone: ${nextZone} • Availability: ~99.99%`,
                accent: true,
              },
            ]);
            setFailoverBadge(`Healthy • ${nextZone} Primary`);
            setRdsState("SYNC OK");
            setIsSimulating(false);
          }, 340);
          timersRef.current.push(doneTimer);
        }
      }, idx * 400);
      timersRef.current.push(t);
    });
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentRuntime.raw);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const stageClass = (num: number) =>
    activeStage === num
      ? "-translate-y-0.5 border-[var(--accent)] bg-[var(--accent-soft)] shadow-[0_0_0_3px_rgba(220,38,38,0.14)]"
      : "border-[#E4E4E2] bg-white";

  const dotClass = (num: number) =>
    activeStage === num
      ? "bg-[var(--accent)] shadow-[0_0_8px_rgba(220,38,38,0.65)]"
      : "bg-zinc-300";

  return (
    <>
      {/* SECTION 01 — SPLIT LEFT CONTENT + FULL-BLEED RIGHT VISUAL (#overview) */}
      <section
        id="overview"
        className="relative overflow-hidden border-b border-[#E4E4E2] bg-white"
      >
        {/* Right Half Full-Bleed Visual with Smooth Shade Fade */}
        <div className="relative h-[340px] w-full overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[48%]">
          <img
            src="/cloud/aws.webp"
            alt="Amazon Web Services scalable, secure, and reliable global cloud infrastructure"
            className="h-full w-full select-none object-cover object-center"
          />
          {/* Subtle narrow edge blend into white */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent lg:inset-y-0 lg:right-auto lg:left-0 lg:h-full lg:w-16 lg:bg-gradient-to-r lg:from-white lg:to-transparent"
          />
        </div>

        <div className="relative z-10 mx-auto flex w-[min(1160px,calc(100%-48px))] items-center py-10 max-[560px]:w-[calc(100%-32px)] lg:min-h-[540px] lg:justify-start lg:py-16">
          <div className="w-full lg:w-[52%] lg:pr-8">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border-light)] bg-white px-3 py-1 font-mono text-[10px] font-medium tracking-[.04em] text-[var(--text-muted)]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                aria-hidden="true"
              />
              <span>AWS · Terraform, Multi-AZ &amp; Cloud FinOps</span>
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.04] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[52px]">
              Production AWS infrastructure built for{" "}
              <span className="text-[var(--accent)]">zero guesswork</span>.
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-[var(--text-secondary)]">
              Sagmetic Infotech designs, automates, and hardens AWS
              environments with Terraform and CDK Infrastructure as Code,
              Multi-AZ resilience, FinOps cost control, and serverless or
              container-native workloads.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                href="/contact?topic=aws"
                className="inline-flex min-h-10 items-center justify-center rounded-[6px] bg-[var(--accent)] px-5 text-[12.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
              >
                Start a Cloud Audit &rarr;
              </Link>
              <a
                href="#compute"
                className="inline-flex min-h-10 items-center justify-center rounded-[6px] border border-[var(--border-light)] bg-white px-5 text-[12.5px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)]"
              >
                Explore Compute
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <ServiceStatsBar stats={AWS_STATS} />

      {/* SECTION 02 — INTERACTIVE COMPUTE TARGET SWITCHER (#compute) */}
      <section
        id="compute"
        className="border-b border-[#E4E4E2] bg-[#F8F8F7] py-16 lg:py-24"
        style={{
          backgroundImage:
            "radial-gradient(rgba(9, 9, 11, 0.08) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      >
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                02 / Compute Architecture
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Match every workload to the right AWS runtime.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Switch between managed Kubernetes, serverless containers, and
                event-driven functions to compare operational simplicity, burst
                scalability, cost efficiency, and Terraform HCL configs.
              </p>
            </div>

            <div
              className="inline-flex shrink-0 flex-wrap gap-1 rounded-full border border-[#E4E4E2] bg-white p-1"
              role="group"
              aria-label="AWS Compute Runtime Switcher"
            >
              {(Object.keys(RUNTIME_DATA) as RuntimeId[]).map((key) => {
                const active = runtime === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setRuntime(key)}
                    className={`rounded-full px-3.5 py-2 font-mono text-xs transition-colors ${
                      active
                        ? "bg-[var(--accent)] font-semibold text-white"
                        : "font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {RUNTIME_DATA[key].label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E4E4E2] bg-white p-6 shadow-xs sm:p-10">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-6">
                <div className="space-y-5 font-mono text-xs">
                  <div>
                    <div className="mb-1.5 flex justify-between">
                      <span className="uppercase tracking-wider text-[var(--text-secondary)]">
                        Operational Simplicity
                      </span>
                      <span className="font-bold text-[var(--text-primary)]">
                        {currentRuntime.ops}
                      </span>
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                      <div
                        className="h-full rounded-full bg-[#09090B] transition-all duration-500 ease-out"
                        style={{ width: currentRuntime.opsPct }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="mb-1.5 flex justify-between">
                      <span className="uppercase tracking-wider text-[var(--text-secondary)]">
                        Burst Scalability
                      </span>
                      <span className="font-bold text-[var(--accent)]">
                        {currentRuntime.scale}
                      </span>
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                      <div
                        className="h-full rounded-full bg-[var(--accent)] transition-all duration-500 ease-out"
                        style={{ width: currentRuntime.scalePct }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="mb-1.5 flex justify-between">
                      <span className="uppercase tracking-wider text-[var(--text-secondary)]">
                        Cost Efficiency
                      </span>
                      <span className="font-bold text-[var(--accent)]">
                        {currentRuntime.cost}
                      </span>
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                      <div
                        className="h-full rounded-full bg-[var(--accent)] transition-all duration-500 ease-out"
                        style={{ width: currentRuntime.costPct }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="mb-1.5 flex justify-between">
                      <span className="uppercase tracking-wider text-[var(--text-secondary)]">
                        Cold-Start Performance
                      </span>
                      <span className="font-bold text-[var(--text-primary)]">
                        {currentRuntime.cold}
                      </span>
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                      <div
                        className="h-full rounded-full bg-[#09090B] transition-all duration-500 ease-out"
                        style={{ width: currentRuntime.coldPct }}
                      />
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-[#E4E4E2] bg-[#F8F8F7] p-5">
                  <div className="mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--accent)]">
                    When to choose this runtime
                  </div>
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">
                    {currentRuntime.recTitle}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {currentRuntime.recDesc}
                  </p>
                </div>
              </div>

              <div className="overflow-hidden rounded-xl border border-zinc-800 bg-[#09090B] lg:col-span-6">
                <div className="flex items-center justify-between border-b border-zinc-800 bg-[#141416] px-4 py-3">
                  <span className="font-mono text-[11px] text-zinc-400">
                    {currentRuntime.file}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 rounded bg-zinc-800 px-2.5 py-1.5 font-mono text-[11px] text-zinc-300 transition-colors hover:bg-[var(--accent)] hover:text-white"
                  >
                    {copied ? "Copied!" : "Copy Code"}
                  </button>
                </div>
                <div className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-zinc-200 sm:text-[13px]">
                  <div key={runtime} className="space-y-0.5">
                    {currentRuntime.lines.map((line) => (
                      <div key={line.num} className="flex">
                        <span className="w-7 shrink-0 select-none text-zinc-600">
                          {line.num}
                        </span>
                        <span className="whitespace-pre">{line.content}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03 — 3-COLUMN AWS ECOSYSTEM MATRIX (#stack) */}
      <section id="stack" className="border-b border-[#E4E4E2] bg-white py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              03 / Core Stack
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Battle-tested AWS building blocks.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Opinionated, Well-Architected modules across compute, managed
              databases, AI inference, zero-trust networking, and Infrastructure
              as Code.
            </p>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#E4E4E2] overflow-hidden rounded-2xl border border-[#E4E4E2] bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
            {AWS_STACK_CARDS.map((card) => (
              <div
                key={card.title}
                className={`flex flex-col justify-between p-7 ${
                  card.featured
                    ? "border-t-4 border-t-[var(--accent)] bg-[#F8F8F7]"
                    : "bg-white"
                }`}
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span
                      className={`font-mono text-[11px] font-semibold uppercase tracking-wider ${
                        card.featured
                          ? "text-[var(--accent)]"
                          : "text-[var(--text-secondary)]"
                      }`}
                    >
                      {card.eyebrow}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                        card.featured
                          ? "bg-[var(--accent)] uppercase text-white"
                          : "border border-[#E4E4E2] bg-[#F3F3F1] text-[var(--text-primary)]"
                      }`}
                    >
                      {card.badge}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-[var(--text-primary)]">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {card.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5 font-mono text-[10px]">
                    {card.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded border border-[#E4E4E2] px-2 py-1 text-[var(--text-primary)] ${
                          card.featured ? "bg-white" : "bg-[#F8F8F7]"
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 space-y-3 font-mono text-[11px]">
                    {card.metrics.map((metric) => (
                      <div key={metric.label}>
                        <div className="mb-1 flex justify-between text-[var(--text-secondary)]">
                          <span>{metric.label}</span>
                          <span
                            className={`font-semibold ${
                              metric.accent
                                ? "text-[var(--accent)]"
                                : "text-[var(--text-primary)]"
                            }`}
                          >
                            {metric.value}
                          </span>
                        </div>
                        <div
                          className={`h-2 w-full overflow-hidden rounded-full border border-[#E4E4E2] ${
                            card.featured ? "bg-white" : "bg-[#F8F8F7]"
                          }`}
                        >
                          <div
                            className={`h-full rounded-full ${
                              metric.accent ? "bg-[var(--accent)]" : "bg-[#09090B]"
                            }`}
                            style={{ width: metric.value }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex justify-between border-t border-[#E4E4E2] pt-4 font-mono text-xs text-[var(--text-secondary)]">
                  <span>{card.footerLabel}</span>
                  <span className="font-semibold text-[var(--text-primary)]">
                    {card.footerValue}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 04 — 2x2 SCALE, SECURITY & FINOPS GRID (#scale) */}
      <section id="scale" className="border-b border-[#E4E4E2] bg-[#F8F8F7] py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              04 / Scale &amp; Governance
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Engineered for security, speed, and predictable cloud bills.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Every environment ships with automated cost guardrails,
              least-privilege controls, GitOps pipelines, and end-to-end
              observability.
            </p>
          </div>

          <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#E4E4E2] bg-white md:grid-cols-2">
            {SCALE_ITEMS.map((item, idx) => (
              <div
                key={item.num}
                className={`p-7 transition-colors hover:bg-[#F8F8F7]/60 sm:p-9 ${
                  idx < 2 ? "border-b border-[#E4E4E2]" : ""
                } ${idx === 2 ? "border-b border-[#E4E4E2] md:border-b-0" : ""} ${
                  idx % 2 === 0 ? "md:border-r md:border-[#E4E4E2]" : ""
                }`}
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[var(--accent)]">
                    {item.num}
                  </span>
                  <span
                    className={`rounded px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                      item.highlight
                        ? "border border-red-200 bg-[var(--accent-soft)] font-semibold text-[var(--accent)]"
                        : "border border-[#E4E4E2] bg-[#F3F3F1] text-[var(--text-secondary)]"
                    }`}
                  >
                    {item.badge}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 05 — FAQ (#faq) + BOTTOM CTA */}
      <div id="faq">
        <FaqAccordionSection faq={AWS_FAQ} variant="split" />
      </div>
      <BottomCtaSection bottomCta={AWS_BOTTOM_CTA} />
    </>
  );
}
