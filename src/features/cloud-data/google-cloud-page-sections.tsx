"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { ServicePageData } from "@/components/services/service-page.types";

type RuntimeId = "gke" | "cloudrun" | "vertex";
type RegionName = "asia-south1" | "us-central1";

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
  gke: {
    label: "GKE Autopilot",
    ops: "86% (Node-less K8s)",
    opsPct: "86%",
    scale: "94% (Pod-Level SLA)",
    scalePct: "94%",
    cost: "88% (Pay-Per-Pod)",
    costPct: "88%",
    cold: "84% (Pre-Provisioned)",
    coldPct: "84%",
    recTitle: "GKE Autopilot (Managed Kubernetes)",
    recDesc:
      "Best for production Kubernetes workloads, multi-tenant microservices, and GPU/TPU pods where Google manages node provisioning, security patching, and per-pod billing.",
    file: "infra/gke_autopilot.tf",
    raw: `resource "google_container_cluster" "primary" {
  name     = "sagmetic-gke-autopilot"
  location = "asia-south1"

  enable_autopilot = true
  deletion_protection = true

  private_cluster_config {
    enable_private_endpoint = true
    enable_private_nodes    = true
    master_ipv4_cidr_block  = "172.16.0.0/28"
  }
}`,
    lines: [
      {
        num: 1,
        content: (
          <>
            <KW>resource</KW> <STR>{'"google_container_cluster"'}</STR>{" "}
            <FN>{'"primary"'}</FN> {"{"}
          </>
        ),
      },
      {
        num: 2,
        content: (
          <>
            {"  "}name     = <STR>{'"sagmetic-gke-autopilot"'}</STR>
          </>
        ),
      },
      {
        num: 3,
        content: (
          <>
            {"  "}location = <STR>{'"asia-south1"'}</STR>
          </>
        ),
      },
      { num: 4, content: "\u00A0" },
      {
        num: 5,
        content: (
          <>
            {"  "}enable_autopilot    = <TY>true</TY>
          </>
        ),
      },
      {
        num: 6,
        content: (
          <>
            {"  "}deletion_protection = <TY>true</TY>
          </>
        ),
      },
      { num: 7, content: "\u00A0" },
      { num: 8, content: "  private_cluster_config {" },
      {
        num: 9,
        content: (
          <>
            {"    "}enable_private_endpoint = <TY>true</TY>
          </>
        ),
      },
      {
        num: 10,
        content: (
          <>
            {"    "}enable_private_nodes    = <TY>true</TY>
          </>
        ),
      },
      {
        num: 11,
        content: (
          <>
            {"    "}master_ipv4_cidr_block  = <STR>{'"172.16.0.0/28"'}</STR>
          </>
        ),
      },
      { num: 12, content: "  }" },
      { num: 13, content: "}" },
    ],
  },
  cloudrun: {
    label: "Cloud Run",
    ops: "98% (Zero Cluster Ops)",
    opsPct: "98%",
    scale: "96% (Scale-to-Zero)",
    scalePct: "96%",
    cost: "93% (Per-Request Billing)",
    costPct: "93%",
    cold: "89% (CPU Boost + Min)",
    coldPct: "89%",
    recTitle: "Cloud Run (Serverless Containers)",
    recDesc:
      "Ideal for stateless REST/gRPC APIs, webhooks, and bursty microservices needing instant concurrency scaling, VPC connectors, and revision traffic splitting with zero cluster management.",
    file: "infra/cloud_run_service.tf",
    raw: `resource "google_cloud_run_v2_service" "api" {
  name     = "sagmetic-api"
  location = "asia-south1"
  ingress  = "INGRESS_TRAFFIC_INTERNAL_LOAD_BALANCER"

  template {
    scaling {
      min_instance_count = 2
      max_instance_count = 50
    }
    containers {
      image = "asia-south1-docker.pkg.dev/sagmetic/core/api:latest"
    }
  }
}`,
    lines: [
      {
        num: 1,
        content: (
          <>
            <KW>resource</KW> <STR>{'"google_cloud_run_v2_service"'}</STR>{" "}
            <FN>{'"api"'}</FN> {"{"}
          </>
        ),
      },
      {
        num: 2,
        content: (
          <>
            {"  "}name     = <STR>{'"sagmetic-api"'}</STR>
          </>
        ),
      },
      {
        num: 3,
        content: (
          <>
            {"  "}location = <STR>{'"asia-south1"'}</STR>
          </>
        ),
      },
      {
        num: 4,
        content: (
          <>
            {"  "}ingress  ={" "}
            <STR>{'"INGRESS_TRAFFIC_INTERNAL_LOAD_BALANCER"'}</STR>
          </>
        ),
      },
      { num: 5, content: "\u00A0" },
      { num: 6, content: "  template {" },
      { num: 7, content: "    scaling {" },
      {
        num: 8,
        content: (
          <>
            {"      "}min_instance_count = <TY>2</TY>
          </>
        ),
      },
      {
        num: 9,
        content: (
          <>
            {"      "}max_instance_count = <TY>50</TY>
          </>
        ),
      },
      { num: 10, content: "    }" },
      { num: 11, content: "    containers {" },
      {
        num: 12,
        content: (
          <>
            {"      "}image ={" "}
            <STR>
              {'"asia-south1-docker.pkg.dev/sagmetic/core/api:latest"'}
            </STR>
          </>
        ),
      },
      { num: 13, content: "    }" },
      { num: 14, content: "  }" },
      { num: 15, content: "}" },
    ],
  },
  vertex: {
    label: "Vertex AI Pipelines",
    ops: "82% (Managed DAGs)",
    opsPct: "82%",
    scale: "95% (TPU / GPU Pools)",
    scalePct: "95%",
    cost: "81% (Artifact Cached)",
    costPct: "81%",
    cold: "72% (Model Warmup)",
    coldPct: "72%",
    recTitle: "Vertex AI Pipelines (ML & RAG Ops)",
    recDesc:
      "Best for reproducible Kubeflow/KFP training DAGs, embedding generation, batch evaluation, and Gemini/custom model endpoints wired to BigQuery and Feature Store.",
    file: "infra/vertex_pipeline.tf",
    raw: `resource "google_vertex_ai_tensorboard" "ml_runs" {
  display_name = "sagmetic-training-tb"
  region       = "us-central1"
}

resource "google_storage_bucket" "pipeline_root" {
  name                        = "sagmetic-vertex-pipelines-prod"
  location                    = "US"
  uniform_bucket_level_access = true
}`,
    lines: [
      {
        num: 1,
        content: (
          <>
            <KW>resource</KW> <STR>{'"google_vertex_ai_tensorboard"'}</STR>{" "}
            <FN>{'"ml_runs"'}</FN> {"{"}
          </>
        ),
      },
      {
        num: 2,
        content: (
          <>
            {"  "}display_name = <STR>{'"sagmetic-training-tb"'}</STR>
          </>
        ),
      },
      {
        num: 3,
        content: (
          <>
            {"  "}region       = <STR>{'"us-central1"'}</STR>
          </>
        ),
      },
      { num: 4, content: "}" },
      { num: 5, content: "\u00A0" },
      {
        num: 6,
        content: (
          <>
            <KW>resource</KW> <STR>{'"google_storage_bucket"'}</STR>{" "}
            <FN>{'"pipeline_root"'}</FN> {"{"}
          </>
        ),
      },
      {
        num: 7,
        content: (
          <>
            {"  "}name                        ={" "}
            <STR>{'"sagmetic-vertex-pipelines-prod"'}</STR>
          </>
        ),
      },
      {
        num: 8,
        content: (
          <>
            {"  "}location                    = <STR>{'"US"'}</STR>
          </>
        ),
      },
      {
        num: 9,
        content: (
          <>
            {"  "}uniform_bucket_level_access = <TY>true</TY>
          </>
        ),
      },
      { num: 10, content: "}" },
    ],
  },
};

const GCP_STATS: ServicePageData["stats"] = [
  {
    value: "Multi-Region",
    label: "Topology",
    note: "Global LB & Spanner Sync.",
  },
  {
    value: "TF / Config",
    label: "Automation",
    note: "Policy Controller & IaC.",
  },
  {
    value: "CUD + Spot",
    label: "Cost Discipline",
    note: "Committed Use Discounts.",
  },
  {
    value: "<12ms",
    label: "Backbone",
    note: "Private Fiber Edge RTT.",
  },
];

const GCP_STACK_CARDS = [
  {
    eyebrow: "RUNTIME LAYER",
    badge: "Most Deployed",
    featured: true,
    title: "Compute & Serverless",
    description:
      "Node-less Kubernetes clusters, scale-to-zero HTTP containers, event-driven functions, and global Anycast load balancing.",
    tags: [
      "GKE Autopilot",
      "Cloud Run",
      "Cloud Functions",
      "Pub/Sub",
      "Cloud CDN",
    ],
    metrics: [
      { label: "Global Routing", value: "98%", accent: true },
      { label: "Scale-to-Zero Efficiency", value: "95%", accent: false },
    ],
    footerLabel: "Autoscaling",
    footerValue: "HPA · KEDA · Concurrency",
  },
  {
    eyebrow: "DATA & AI CORE",
    badge: "Petabyte Scale",
    featured: false,
    title: "BigQuery, Spanner & Vertex AI",
    description:
      "Serverless data warehousing, globally consistent distributed SQL, vector grounding, and Gemini/TPU model orchestration.",
    tags: ["BigQuery", "Cloud Spanner", "Vertex AI", "Dataflow", "Cloud Storage"],
    metrics: [
      { label: "External Consistency", value: "99%", accent: false },
      { label: "RAG & Pipeline Speed", value: "96%", accent: true },
    ],
    footerLabel: "Consistency",
    footerValue: "TrueTime + Vector Index",
  },
  {
    eyebrow: "CONTROL PLANE",
    badge: "Zero-Trust",
    featured: false,
    title: "VPC, IAM & Terraform",
    description:
      "Shared VPC perimeters, workload identity federation, CMEK encryption, and modular Terraform blueprints with drift guardrails.",
    tags: ["Shared VPC", "IAM & WIF", "VPC SC", "Cloud KMS", "Terraform"],
    metrics: [
      { label: "Perimeter Isolation", value: "98%", accent: true },
      { label: "Secretless Federation", value: "97%", accent: false },
    ],
    footerLabel: "Governance",
    footerValue: "Org Policy + CMEK",
  },
];

const SCALE_ITEMS = [
  {
    num: "01",
    badge: "-25–45% Bill",
    highlight: true,
    title: "FinOps & Committed Use Discounts",
    description:
      "Layer 1- or 3-year Compute CUDs, GKE Autopilot right-sizing, Spot/Preemptible batch pools, BigQuery slots optimization, and GCS Autoclass storage tiers.",
  },
  {
    num: "02",
    badge: "Zero-Trust",
    highlight: false,
    title: "Zero-Trust IAM & VPC Service Controls",
    description:
      "Prevent data exfiltration with VPC Service Controls perimeters, Workload Identity Federation, Security Command Center posture checks, and CMEK keys.",
  },
  {
    num: "03",
    badge: "GitOps",
    highlight: false,
    title: "GitOps & Cloud Build CI/CD",
    description:
      "Automated Cloud Build and GitHub Actions pipelines, Cloud Deploy canary/blue-green rollouts, Artifact Registry signing, and Config Sync drift remediation.",
  },
  {
    num: "04",
    badge: "OTel Native",
    highlight: false,
    title: "Cloud Monitoring & OpenTelemetry",
    description:
      "Unified Cloud Logging sinks, Cloud Trace flamegraphs, SLO burn-rate alerting, and OpenTelemetry collectors exported to Grafana or Managed Prometheus.",
  },
];

const GCP_FAQ: ServicePageData["faq"] = {
  eyebrow: "05 / FAQ",
  heading: "Common GCP engineering questions",
  description:
    "GKE Autopilot vs Cloud Run, BigQuery & Spanner scale, zero-downtime migrations, and org ownership.",
  defaultOpenIndex: 0,
  items: [
    {
      question: "When should we choose GKE Autopilot over Cloud Run?",
      paragraphs: [
        "Choose Cloud Run for stateless HTTP APIs, webhooks, and event-driven microservices that benefit from scale-to-zero and minimal ops. Choose GKE Autopilot when you need complex Kubernetes controllers, GPU/TPU node selectors, service-mesh policies, or multi-container sidecars.",
      ],
    },
    {
      question:
        "How do you structure BigQuery and Cloud Spanner for enterprise scale?",
      paragraphs: [
        "We partition and cluster BigQuery tables by ingestion date and tenant keys with BI Engine/slot reservations, while using Cloud Spanner with interleaved schemas and regional/multi-region topologies for globally consistent transactional workloads.",
      ],
    },
    {
      question:
        "Can you migrate our AWS or on-prem estate to GCP with zero downtime?",
      paragraphs: [
        "Yes. We establish a Shared VPC landing zone, run Database Migration Service continuous replication, mirror traffic to GKE/Cloud Run for validation, and shift Global Load Balancer weights incrementally with instant rollback.",
      ],
    },
    {
      question:
        "Do we retain full organization ownership and Terraform handoff?",
      paragraphs: [
        "Always. Every Terraform module, Cloud Build/GitHub Actions WIF pipeline, Helm/Kustomize manifest, and incident runbook lives inside your Git repositories and deploys strictly into your GCP Organization.",
      ],
    },
  ],
};

const GCP_BOTTOM_CTA: ServicePageData["bottomCta"] = {
  heading: "Ready to scale your GCP estate?",
  description:
    "Speak directly with our senior Google Cloud architects to scope your GKE Autopilot cluster, Cloud Run APIs, BigQuery/Vertex AI pipelines, or CUD FinOps audit.",
  primaryCta: { label: "Start a GCP Audit", href: "/contact?topic=google-cloud" },
  secondaryCta: { label: "View Engineering Services", href: "/services" },
};

export function GoogleCloudPageSections() {
  const [activeStage, setActiveStage] = useState<number | null>(null);
  const [activeRegion, setActiveRegion] = useState<RegionName>("asia-south1");
  const [failoverBadge, setFailoverBadge] = useState(
    "Healthy · asia-south1 Primary",
  );
  const [telAvail, setTelAvail] = useState("99.99%");
  const [telLatency, setTelLatency] = useState("12 ms");
  const [telFailover, setTelFailover] = useState("<1.1s");
  const [dbState, setDbState] = useState("SYNCED");
  const [logs, setLogs] = useState<{ text: string; accent: boolean }[]>([
    {
      text: '// Click "Simulate Failover" to test Global LB traffic shifting...',
      accent: false,
    },
  ]);
  const [isSimulating, setIsSimulating] = useState(false);
  const timersRef = useRef<number[]>([]);

  const [runtime, setRuntime] = useState<RuntimeId>("gke");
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

    const nextRegion: RegionName =
      activeRegion === "asia-south1" ? "us-central1" : "asia-south1";
    const nextLatency = nextRegion === "us-central1" ? "19 ms" : "12 ms";

    setLogs([
      {
        text: `> Initiating Global LB failover drill: ${activeRegion} → ${nextRegion}`,
        accent: true,
      },
    ]);

    const steps = [
      {
        stage: 1,
        badge: "Probing Anycast LB",
        log: `[glb] Health check degraded on ${activeRegion} • draining NEG weights`,
      },
      {
        stage: 2,
        badge: "Enforcing Armor WAF",
        log: `[armor] Retaining IAP/OIDC session state • rerouting → ${nextRegion}`,
      },
      {
        stage: 3,
        badge: `Shifting → ${nextRegion}`,
        log: `[gke] Autopilot warm pods active in ${nextRegion} • 0 dropped requests`,
      },
      {
        stage: 4,
        badge: "Verifying Spanner/SQL",
        log: `[spanner] TrueTime quorum verified in ${nextRegion} • GCS multi-region OK`,
      },
    ];

    steps.forEach((step, idx) => {
      const t = window.setTimeout(() => {
        setActiveStage(step.stage);
        setFailoverBadge(step.badge);
        setLogs((prev) => [...prev, { text: step.log, accent: false }]);

        if (idx === 2) {
          setActiveRegion(nextRegion);
          setTelLatency(nextLatency);
        }
        if (idx === 3) {
          setDbState("FAILOVER OK");
          setTelAvail("99.99%");
          setTelFailover("<1.1s");

          const doneTimer = window.setTimeout(() => {
            setLogs((prev) => [
              ...prev,
              {
                text: `> Failover complete in 0.88s • Active Region: ${nextRegion} • SLA: 99.99%`,
                accent: true,
              },
            ]);
            setFailoverBadge(`Healthy • ${nextRegion} Primary`);
            setDbState("SYNCED");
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
            src="/cloud/google.webp"
            alt="Google Cloud modern, scalable, and AI-ready global cloud platform"
            className="h-full w-full select-none object-cover object-center"
          />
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
              <span>Google Cloud · GKE Autopilot, BigQuery &amp; Vertex AI</span>
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.04] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[52px]">
              Production GCP estates built for{" "}
              <span className="text-[var(--accent)]">global resilience</span>.
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-[var(--text-secondary)]">
              Sagmetic Infotech designs, automates, and operates Google Cloud
              platforms with GKE Autopilot, Cloud Run, Vertex AI Pipelines,
              BigQuery, Cloud Spanner, and Terraform Infrastructure as Code.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                href="/contact?topic=google-cloud"
                className="inline-flex min-h-10 items-center justify-center rounded-[6px] bg-[var(--accent)] px-5 text-[12.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
              >
                Start a GCP Audit &rarr;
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
      <ServiceStatsBar stats={GCP_STATS} />

      {/* SECTION 02 — INTERACTIVE COMPUTE SWITCHER (#compute) */}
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
                02 / Compute &amp; AI Targets
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Match every workload to the right GCP runtime.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Toggle between GKE Autopilot, Cloud Run, and Vertex AI Pipelines
                to compare operational overhead, elasticity, cost efficiency,
                and Terraform HCL configurations.
              </p>
            </div>

            <div
              className="inline-flex shrink-0 flex-wrap gap-1 rounded-full border border-[#E4E4E2] bg-white p-1"
              role="group"
              aria-label="GCP Compute Switcher"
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
                        Autoscaling Elasticity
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
                        Cold-Start Speed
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
                    When to choose this compute tier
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

      {/* SECTION 03 — 3-COLUMN GCP ECOSYSTEM MATRIX (#stack) */}
      <section id="stack" className="border-b border-[#E4E4E2] bg-white py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              03 / Ecosystem Matrix
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Opinionated GCP services wired for production.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Modular blueprints spanning serverless and Kubernetes compute,
              petabyte analytics, Vertex AI, and zero-trust Terraform IaC.
            </p>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#E4E4E2] overflow-hidden rounded-2xl border border-[#E4E4E2] bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
            {GCP_STACK_CARDS.map((card) => (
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

      {/* SECTION 04 — 2x2 SCALE & GOVERNANCE GRID (#scale) */}
      <section id="scale" className="border-b border-[#E4E4E2] bg-[#F8F8F7] py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              04 / Scale &amp; Governance
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Engineered for cost discipline, security perimeters, and DR.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Every GCP deployment ships with committed-use optimization,
              perimeter controls, GitOps release pipelines, and full telemetry.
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
        <FaqAccordionSection faq={GCP_FAQ} variant="split" />
      </div>
      <BottomCtaSection bottomCta={GCP_BOTTOM_CTA} />
    </>
  );
}
