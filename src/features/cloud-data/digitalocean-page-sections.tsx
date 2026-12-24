"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { ServicePageData } from "@/components/services/service-page.types";

type RuntimeId = "doks" | "appplatform" | "gpu";
type RegionName = "BLR1" | "NYC3";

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
    ctrl: string;
    ctrlPct: string;
    recTitle: string;
    recDesc: string;
    file: string;
    raw: string;
    lines: CodeLine[];
  }
> = {
  doks: {
    label: "DOKS (Managed Kubernetes)",
    ops: "84% (Free Control Plane)",
    opsPct: "84%",
    scale: "93% (Node Pool Surge)",
    scalePct: "93%",
    cost: "95% (Flat Node Pricing)",
    costPct: "95%",
    ctrl: "96% (Helm + Ingress)",
    ctrlPct: "96%",
    recTitle: "DOKS (DigitalOcean Kubernetes)",
    recDesc:
      "Best for multi-service SaaS backends, custom Helm/ArgoCD controllers, private VPC database peering, and teams wanting Kubernetes portability with a free control plane.",
    file: "infra/doks_cluster.tf",
    raw: `resource "digitalocean_kubernetes_cluster" "prod" {
  name    = "sagmetic-doks-blr1"
  region  = "blr1"
  version = "1.31.1-do.5"
  vpc_uuid = digitalocean_vpc.core.id

  node_pool {
    name       = "worker-pool"
    size       = "s-4vcpu-8gb"
    auto_scale = true
    min_nodes  = 2
    max_nodes  = 8
  }
}`,
    lines: [
      {
        num: 1,
        content: (
          <>
            <KW>resource</KW>{" "}
            <STR>{'"digitalocean_kubernetes_cluster"'}</STR>{" "}
            <FN>{'"prod"'}</FN> {"{"}
          </>
        ),
      },
      {
        num: 2,
        content: (
          <>
            {"  "}name     = <STR>{'"sagmetic-doks-blr1"'}</STR>
          </>
        ),
      },
      {
        num: 3,
        content: (
          <>
            {"  "}region   = <STR>{'"blr1"'}</STR>
          </>
        ),
      },
      {
        num: 4,
        content: (
          <>
            {"  "}version  = <STR>{'"1.31.1-do.5"'}</STR>
          </>
        ),
      },
      {
        num: 5,
        content: "  vpc_uuid = digitalocean_vpc.core.id",
      },
      { num: 6, content: "\u00A0" },
      { num: 7, content: "  node_pool {" },
      {
        num: 8,
        content: (
          <>
            {"    "}name       = <STR>{'"worker-pool"'}</STR>
          </>
        ),
      },
      {
        num: 9,
        content: (
          <>
            {"    "}size       = <STR>{'"s-4vcpu-8gb"'}</STR>
          </>
        ),
      },
      {
        num: 10,
        content: (
          <>
            {"    "}auto_scale = <TY>true</TY>
          </>
        ),
      },
      {
        num: 11,
        content: (
          <>
            {"    "}min_nodes  = <TY>2</TY>
          </>
        ),
      },
      {
        num: 12,
        content: (
          <>
            {"    "}max_nodes  = <TY>8</TY>
          </>
        ),
      },
      { num: 13, content: "  }" },
      { num: 14, content: "}" },
    ],
  },
  appplatform: {
    label: "App Platform",
    ops: "98% (Git-Push Managed)",
    opsPct: "98%",
    scale: "90% (Component Auto-Scale)",
    scalePct: "90%",
    cost: "92% (Transparent Tiers)",
    costPct: "92%",
    ctrl: "74% (Opinionated PaaS)",
    ctrlPct: "74%",
    recTitle: "App Platform (Managed PaaS)",
    recDesc:
      "Ideal for full-stack web apps, APIs, static sites, and background workers where zero cluster maintenance, automatic TLS, and pull-request previews maximize velocity.",
    file: "infra/app_platform.tf",
    raw: `resource "digitalocean_app" "web" {
  spec {
    name   = "sagmetic-web-prod"
    region = "blr1"

    service {
      name               = "api"
      instance_count     = 2
      instance_size_slug = "apps-s-1vcpu-2gb"
      http_port          = 8080
    }
  }
}`,
    lines: [
      {
        num: 1,
        content: (
          <>
            <KW>resource</KW> <STR>{'"digitalocean_app"'}</STR>{" "}
            <FN>{'"web"'}</FN> {"{"}
          </>
        ),
      },
      { num: 2, content: "  spec {" },
      {
        num: 3,
        content: (
          <>
            {"    "}name   = <STR>{'"sagmetic-web-prod"'}</STR>
          </>
        ),
      },
      {
        num: 4,
        content: (
          <>
            {"    "}region = <STR>{'"blr1"'}</STR>
          </>
        ),
      },
      { num: 5, content: "\u00A0" },
      { num: 6, content: "    service {" },
      {
        num: 7,
        content: (
          <>
            {"      "}name               = <STR>{'"api"'}</STR>
          </>
        ),
      },
      {
        num: 8,
        content: (
          <>
            {"      "}instance_count     = <TY>2</TY>
          </>
        ),
      },
      {
        num: 9,
        content: (
          <>
            {"      "}instance_size_slug = <STR>{'"apps-s-1vcpu-2gb"'}</STR>
          </>
        ),
      },
      {
        num: 10,
        content: (
          <>
            {"      "}http_port          = <TY>8080</TY>
          </>
        ),
      },
      { num: 11, content: "    }" },
      { num: 12, content: "  }" },
      { num: 13, content: "}" },
    ],
  },
  gpu: {
    label: "GPU Droplets",
    ops: "78% (Dedicated GPU Nodes)",
    opsPct: "78%",
    scale: "85% (Multi-Node Clusters)",
    scalePct: "85%",
    cost: "94% (Hourly / Reserved GPU)",
    costPct: "94%",
    ctrl: "97% (Root + CUDA Control)",
    ctrlPct: "97%",
    recTitle: "GPU Droplets (AI Training & Inference)",
    recDesc:
      "Best for fine-tuning open-weight models, vLLM/Triton serving, diffusion pipelines, and vector workloads requiring predictable hourly GPU pricing without hyperscaler lock-in.",
    file: "infra/gpu_droplet.tf",
    raw: `resource "digitalocean_droplet" "gpu_node" {
  name     = "sagmetic-h100-worker-01"
  region   = "nyc3"
  size     = "gpu-h100x1-80gb"
  image    = "ubuntu-24-04-x64"
  vpc_uuid = digitalocean_vpc.ai_net.id
  backups  = false
}`,
    lines: [
      {
        num: 1,
        content: (
          <>
            <KW>resource</KW> <STR>{'"digitalocean_droplet"'}</STR>{" "}
            <FN>{'"gpu_node"'}</FN> {"{"}
          </>
        ),
      },
      {
        num: 2,
        content: (
          <>
            {"  "}name     = <STR>{'"sagmetic-h100-worker-01"'}</STR>
          </>
        ),
      },
      {
        num: 3,
        content: (
          <>
            {"  "}region   = <STR>{'"nyc3"'}</STR>
          </>
        ),
      },
      {
        num: 4,
        content: (
          <>
            {"  "}size     = <STR>{'"gpu-h100x1-80gb"'}</STR>
          </>
        ),
      },
      {
        num: 5,
        content: (
          <>
            {"  "}image    = <STR>{'"ubuntu-24-04-x64"'}</STR>
          </>
        ),
      },
      { num: 6, content: "  vpc_uuid = digitalocean_vpc.ai_net.id" },
      {
        num: 7,
        content: (
          <>
            {"  "}backups  = <TY>false</TY>
          </>
        ),
      },
      { num: 8, content: "}" },
    ],
  },
};

const DO_STATS: ServicePageData["stats"] = [
  {
    value: "DOKS + HA",
    label: "Control Plane",
    note: "Managed K8s & Auto-Scale.",
  },
  {
    value: "OpenTofu",
    label: "Automation",
    note: "Terraform & CI/CD Pipelines.",
  },
  {
    value: "Flat Tiers",
    label: "Billing Model",
    note: "Predictable Bandwidth Caps.",
  },
  {
    value: "<15ms",
    label: "Edge Delivery",
    note: "Spaces CDN Global Cache.",
  },
];

const DO_STACK_CARDS = [
  {
    eyebrow: "COMPUTE LAYER",
    badge: "Most Deployed",
    featured: true,
    title: "Droplets, DOKS & App Platform",
    description:
      "High-frequency CPU Droplets, managed Kubernetes clusters, and Git-push App Platform containers behind resilient load balancers.",
    tags: [
      "Droplets",
      "DOKS",
      "App Platform",
      "Load Balancers",
      "GPU Droplets",
    ],
    metrics: [
      { label: "Price-to-Performance", value: "98%", accent: true },
      { label: "Cluster Portability", value: "95%", accent: false },
    ],
    footerLabel: "Scaling",
    footerValue: "HPA · Surge Pools",
  },
  {
    eyebrow: "DATA & AI",
    badge: "Managed HA",
    featured: false,
    title: "Managed Databases, Spaces & Gradient AI",
    description:
      "Automated failover PostgreSQL/MySQL/Valkey clusters, S3-compatible Spaces object storage with CDN, and GPU/agent AI workflows.",
    tags: [
      "PostgreSQL",
      "Valkey / Redis",
      "Spaces CDN",
      "Gradient AI",
      "Block Storage",
    ],
    metrics: [
      { label: "Automated Failover", value: "98%", accent: false },
      { label: "CDN Offload Ratio", value: "96%", accent: true },
    ],
    footerLabel: "Storage API",
    footerValue: "S3-Compatible + PITR",
  },
  {
    eyebrow: "SECURITY & IAC",
    badge: "Zero-Trust",
    featured: false,
    title: "VPC, Cloud Firewalls & OpenTofu",
    description:
      "Isolated private networks, stateful edge firewalls, VPC peering, and reproducible OpenTofu/Terraform modules with drift protection.",
    tags: [
      "VPC",
      "Cloud Firewalls",
      "VPC Peering",
      "OpenTofu",
      "Terraform",
    ],
    metrics: [
      { label: "Perimeter Isolation", value: "97%", accent: true },
      { label: "IaC Reproducibility", value: "98%", accent: false },
    ],
    footerLabel: "Governance",
    footerValue: "Remote State + RBAC",
  },
];

const SCALE_ITEMS = [
  {
    num: "01",
    badge: "-30–50% Bill",
    highlight: true,
    title: "Predictable Billing & Bandwidth FinOps",
    description:
      "Eliminate surprise egress invoices with Spaces CDN caching rules, reserved droplet pricing, right-sized Managed DB nodes, and automated budget alerts.",
  },
  {
    num: "02",
    badge: "CI/CD",
    highlight: false,
    title: "Zero-Downtime Blue/Green & CI/CD",
    description:
      "GitHub Actions and GitLab CI pipelines pushing signed images to Container Registry, executing canary DOKS rollouts, and running safe database migrations.",
  },
  {
    num: "03",
    badge: "24/7 SLO",
    highlight: false,
    title: "Observability & Uptime Alerting",
    description:
      "Multi-region Uptime Checks, Prometheus/Grafana metrics, OpenTelemetry trace collection, and Slack/PagerDuty burn-rate escalation before users notice.",
  },
  {
    num: "04",
    badge: "PITR Ready",
    highlight: false,
    title: "Hardened VPC Security & Backups",
    description:
      "Strict Cloud Firewall rules, private-only database endpoints, automated Droplet snapshots, daily off-region Spaces backups, and tested restore drills.",
  },
];

const DO_FAQ: ServicePageData["faq"] = {
  eyebrow: "05 / FAQ",
  heading: "Common DigitalOcean questions",
  description:
    "DOKS vs App Platform, zero-downtime migrations, bandwidth FinOps, and OpenTofu handoff.",
  defaultOpenIndex: 0,
  items: [
    {
      question: "When should we choose DOKS over App Platform?",
      paragraphs: [
        "Choose App Platform for straightforward web apps, APIs, and static frontends where Git-push simplicity matters most. Choose DOKS when you need custom Helm/ArgoCD controllers, complex network policies, GPU/worker node pools, or multi-service Kubernetes portability.",
      ],
    },
    {
      question:
        "How do you migrate from AWS or bare-metal servers to DigitalOcean with zero downtime?",
      paragraphs: [
        "We provision your VPC, DOKS/Droplet pool, and Managed PostgreSQL cluster via OpenTofu, replicate data continuously using logical replication or object sync, verify under load, and cut over DNS with instant rollback.",
      ],
    },
    {
      question:
        "How do you prevent unexpected bandwidth and egress charges?",
      paragraphs: [
        "We route static assets and media through Spaces CDN with aggressive cache headers, keep intra-region DB/cache traffic inside private VPCs, use regional load balancers appropriately, and configure automated billing alerts.",
      ],
    },
    {
      question:
        "Do we retain full account ownership and OpenTofu/Terraform handoff?",
      paragraphs: [
        "Always. Every OpenTofu/Terraform module, CI/CD workflow, Kubernetes manifest, firewall policy, and runbook is delivered inside your Git repositories and deployed directly inside your DigitalOcean team account.",
      ],
    },
  ],
};

const DO_BOTTOM_CTA: ServicePageData["bottomCta"] = {
  heading: "Ready to scale on DigitalOcean?",
  description:
    "Speak directly with our senior cloud engineers to scope your DOKS cluster, App Platform rollout, GPU Droplet pipeline, or bandwidth FinOps audit.",
  primaryCta: { label: "Scope a DO Build", href: "/contact?topic=digitalocean" },
  secondaryCta: { label: "View Engineering Services", href: "/services" },
};

export function DigitalOceanPageSections() {
  const [activeStage, setActiveStage] = useState<number | null>(null);
  const [activeRegion, setActiveRegion] = useState<RegionName>("BLR1");
  const [failoverBadge, setFailoverBadge] = useState("Healthy · BLR1 Primary");
  const [telAvail, setTelAvail] = useState("99.99%");
  const [telLatency, setTelLatency] = useState("13 ms");
  const [telFailover, setTelFailover] = useState("<1.1s");
  const [dbState, setDbState] = useState("HA-SYNC");
  const [logs, setLogs] = useState<{ text: string; accent: boolean }[]>([
    {
      text: '// Click "Simulate Failover" to test BLR1 ↔ NYC3 traffic shifting...',
      accent: false,
    },
  ]);
  const [isSimulating, setIsSimulating] = useState(false);
  const timersRef = useRef<number[]>([]);

  const [runtime, setRuntime] = useState<RuntimeId>("doks");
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

    const nextRegion: RegionName = activeRegion === "BLR1" ? "NYC3" : "BLR1";
    const nextLatency = nextRegion === "NYC3" ? "18 ms" : "13 ms";

    setLogs([
      {
        text: `> Initiating DO failover drill: ${activeRegion} → ${nextRegion}`,
        accent: true,
      },
    ]);

    const steps = [
      {
        stage: 1,
        badge: "Checking Edge FW",
        log: `[edge-fw] Probe latency spike on ${activeRegion} • preserving VPC allowlists`,
      },
      {
        stage: 2,
        badge: "Draining LB Pool",
        log: `[lb] Draining active sockets on ${activeRegion} • shifting target pool → ${nextRegion}`,
      },
      {
        stage: 3,
        badge: `Shifting → ${nextRegion}`,
        log: `[doks] Surge node pool active in ${nextRegion} • 0 dropped requests`,
      },
      {
        stage: 4,
        badge: "Promoting HA DB",
        log: `[pg-ha] Standby replica promoted in ${nextRegion} • Spaces CDN warm`,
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
          setDbState("PROMOTED");
          setTelAvail("99.99%");
          setTelFailover("<1.1s");

          const doneTimer = window.setTimeout(() => {
            setLogs((prev) => [
              ...prev,
              {
                text: `> Failover complete in 0.92s • Active Region: ${nextRegion} • SLA: 99.99%`,
                accent: true,
              },
            ]);
            setFailoverBadge(`Healthy • ${nextRegion} Primary`);
            setDbState("HA-SYNC");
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
      {/* SECTION 01 — SPLIT HERO (#overview) */}
      <section id="overview" className="border-b border-[#E4E4E2] bg-white">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] pt-14 pb-16 max-[560px]:w-[calc(100%-32px)] lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Column */}
            <div className="lg:col-span-6">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-red-200 bg-[var(--accent-soft)] px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--accent)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                01 / Managed Cloud Infrastructure
              </div>

              <h1 className="text-4xl font-extrabold leading-[1.04] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
                Production DigitalOcean stacks built for{" "}
                <span className="text-[var(--accent)]">
                  predictable scale
                </span>
                .
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                Sagmetic Infotech engineers, hardens, and automates DigitalOcean
                estates with DOKS Kubernetes, App Platform, GPU Droplets,
                Managed PostgreSQL, Spaces CDN, and OpenTofu/Terraform IaC.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact?topic=digitalocean"
                  className="inline-flex min-h-10 items-center justify-center rounded-[6px] bg-[var(--accent)] px-5 text-[12.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
                >
                  Scope a DO Build &rarr;
                </Link>
                <a
                  href="#compute"
                  className="inline-flex min-h-10 items-center justify-center rounded-[6px] border border-[var(--border-light)] bg-white px-5 text-[12.5px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)]"
                >
                  Explore Compute
                </a>
              </div>
            </div>

            {/* Right Column: Interactive Multi-Region DO Traffic & Failover Visualizer */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#E4E4E2] bg-[#F8F8F7] shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4E4E2] bg-white px-5 py-3.5">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                    <span className="font-mono text-xs font-semibold text-[var(--text-primary)]">
                      Multi-Region DO Traffic &amp; Failover Visualizer
                    </span>
                  </div>
                  <span className="rounded border border-[#E4E4E2] bg-[#F8F8F7] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                    {failoverBadge}
                  </span>
                </div>

                {/* 4 Live Telemetry Readouts */}
                <div className="grid grid-cols-2 divide-x divide-y divide-[#E4E4E2] border-b border-[#E4E4E2] bg-white font-mono text-xs sm:grid-cols-4 sm:divide-y-0">
                  <div className="p-3.5">
                    <div className="text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                      Availability
                    </div>
                    <div className="mt-0.5 text-sm font-bold text-[var(--text-primary)] sm:text-base">
                      {telAvail}
                    </div>
                  </div>
                  <div className="p-3.5">
                    <div className="text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                      Edge Latency
                    </div>
                    <div className="mt-0.5 text-sm font-bold text-[var(--text-primary)] sm:text-base">
                      {telLatency}
                    </div>
                  </div>
                  <div className="p-3.5">
                    <div className="text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                      Active Region
                    </div>
                    <div className="mt-0.5 text-sm font-bold text-[var(--accent)] sm:text-base">
                      {activeRegion}
                    </div>
                  </div>
                  <div className="p-3.5">
                    <div className="text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                      Failover Time
                    </div>
                    <div className="mt-0.5 text-sm font-bold text-[var(--text-primary)] sm:text-base">
                      {telFailover}
                    </div>
                  </div>
                </div>

                {/* 4 Sequential Routing Stages */}
                <div
                  className="p-5 sm:p-6"
                  style={{
                    backgroundImage:
                      "radial-gradient(rgba(9, 9, 11, 0.08) 1px, transparent 1px)",
                    backgroundSize: "24px 24px",
                  }}
                >
                  <div className="space-y-2.5">
                    <div
                      className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 transition-all duration-200 ${stageClass(1)}`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`h-2.5 w-2.5 shrink-0 rounded-full transition-all ${dotClass(1)}`}
                        />
                        <div>
                          <div className="text-xs font-bold text-[var(--text-primary)] sm:text-sm">
                            1. DO Global Edge / Cloud Firewall
                          </div>
                          <div className="font-mono text-[10px] text-[var(--text-secondary)]">
                            Anycast DNS &bull; DDoS Mitigation &bull; VPC
                            Allowlists
                          </div>
                        </div>
                      </div>
                      <span className="hidden font-mono text-[10px] text-[var(--text-secondary)] sm:inline">
                        Edge FW
                      </span>
                    </div>

                    <div
                      className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 transition-all duration-200 ${stageClass(2)}`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`h-2.5 w-2.5 shrink-0 rounded-full transition-all ${dotClass(2)}`}
                        />
                        <div>
                          <div className="text-xs font-bold text-[var(--text-primary)] sm:text-sm">
                            2. Load Balancer
                          </div>
                          <div className="font-mono text-[10px] text-[var(--text-secondary)]">
                            PROXY protocol &bull; TLS termination &bull; health
                            probes
                          </div>
                        </div>
                      </div>
                      <span className="hidden font-mono text-[10px] text-[var(--text-secondary)] sm:inline">
                        HTTP/2
                      </span>
                    </div>

                    <div
                      className={`rounded-xl border px-4 py-3 transition-all duration-200 ${stageClass(3)}`}
                    >
                      <div className="mb-2.5 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span
                            className={`h-2.5 w-2.5 shrink-0 rounded-full transition-all ${dotClass(3)}`}
                          />
                          <div>
                            <div className="text-xs font-bold text-[var(--text-primary)] sm:text-sm">
                              3. Compute Pool (Multi-Region)
                            </div>
                            <div className="font-mono text-[10px] text-[var(--text-secondary)]">
                              DOKS node pools &amp; App Platform replicas
                            </div>
                          </div>
                        </div>
                        <span className="font-mono text-[10px] font-semibold text-[var(--accent)]">
                          100% &rarr; {activeRegion}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 font-mono text-[10px]">
                        <div
                          className={`flex items-center justify-between rounded-lg border px-3 py-1.5 transition-all ${
                            activeRegion === "BLR1"
                              ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                              : "border-[#E4E4E2] bg-[#F8F8F7]"
                          }`}
                        >
                          <span
                            className={
                              activeRegion === "BLR1"
                                ? "font-semibold text-[var(--text-primary)]"
                                : "font-semibold text-[var(--text-secondary)]"
                            }
                          >
                            BLR1
                          </span>
                          <span
                            className={
                              activeRegion === "BLR1"
                                ? "font-semibold text-[var(--accent)]"
                                : "font-medium text-[var(--text-secondary)]"
                            }
                          >
                            {activeRegion === "BLR1" ? "PRIMARY" : "STANDBY"}
                          </span>
                        </div>

                        <div
                          className={`flex items-center justify-between rounded-lg border px-3 py-1.5 transition-all ${
                            activeRegion === "NYC3"
                              ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                              : "border-[#E4E4E2] bg-[#F8F8F7]"
                          }`}
                        >
                          <span
                            className={
                              activeRegion === "NYC3"
                                ? "font-semibold text-[var(--text-primary)]"
                                : "font-semibold text-[var(--text-secondary)]"
                            }
                          >
                            NYC3
                          </span>
                          <span
                            className={
                              activeRegion === "NYC3"
                                ? "font-semibold text-[var(--accent)]"
                                : "font-medium text-[var(--text-secondary)]"
                            }
                          >
                            {activeRegion === "NYC3" ? "PRIMARY" : "STANDBY"}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div
                      className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 transition-all duration-200 ${stageClass(4)}`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`h-2.5 w-2.5 shrink-0 rounded-full transition-all ${dotClass(4)}`}
                        />
                        <div>
                          <div className="text-xs font-bold text-[var(--text-primary)] sm:text-sm">
                            4. Managed PostgreSQL + Spaces CDN
                          </div>
                          <div className="font-mono text-[10px] text-[var(--text-secondary)]">
                            HA standby replica &bull; S3-compatible edge assets
                          </div>
                        </div>
                      </div>
                      <span className="hidden font-mono text-[10px] font-semibold text-[var(--accent)] sm:inline">
                        {dbState}
                      </span>
                    </div>
                  </div>

                  {/* Compact Dark Console */}
                  <div className="mt-4 h-28 overflow-y-auto rounded-xl border border-zinc-800 bg-[#09090B] p-3.5 font-mono text-[11px] leading-relaxed text-zinc-300">
                    {logs.map((entry, idx) => (
                      <div
                        key={idx}
                        className={
                          entry.accent
                            ? "text-red-400"
                            : entry.text.startsWith("//")
                              ? "text-zinc-500"
                              : "text-zinc-300"
                        }
                      >
                        {entry.text}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E4E4E2] bg-white px-5 py-4">
                  <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                    BLR1 &harr; NYC3 &bull; OpenTofu / TF
                  </span>
                  <button
                    type="button"
                    disabled={isSimulating}
                    onClick={handleSimulateFailover}
                    className={`inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 font-mono text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] ${
                      isSimulating ? "opacity-70" : ""
                    }`}
                  >
                    <span>&#9654;</span> Simulate Failover
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <ServiceStatsBar stats={DO_STATS} />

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
                02 / Compute Targets
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Match every workload to the right DigitalOcean tier.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Toggle between DOKS, App Platform, and GPU Droplets to compare
                operational simplicity, autoscaling flexibility, cost
                efficiency, and OpenTofu/Terraform HCL code.
              </p>
            </div>

            <div
              className="inline-flex shrink-0 flex-wrap gap-1 rounded-full border border-[#E4E4E2] bg-white p-1"
              role="group"
              aria-label="DigitalOcean Compute Switcher"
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
                        Cost Predictability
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
                        Deployment Control
                      </span>
                      <span className="font-bold text-[var(--text-primary)]">
                        {currentRuntime.ctrl}
                      </span>
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                      <div
                        className="h-full rounded-full bg-[#09090B] transition-all duration-500 ease-out"
                        style={{ width: currentRuntime.ctrlPct }}
                      />
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-[#E4E4E2] bg-[#F8F8F7] p-5">
                  <div className="mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--accent)]">
                    When to choose this tier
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

      {/* SECTION 03 — 3-COLUMN DIGITALOCEAN ECOSYSTEM MATRIX (#stack) */}
      <section id="stack" className="border-b border-[#E4E4E2] bg-white py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              03 / Ecosystem Matrix
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Opinionated DigitalOcean services wired for production.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Clean, cost-transparent building blocks across compute, managed
              databases, AI inference, private networking, and declarative IaC.
            </p>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#E4E4E2] overflow-hidden rounded-2xl border border-[#E4E4E2] bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
            {DO_STACK_CARDS.map((card) => (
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

      {/* SECTION 04 — 2x2 SCALE & RELIABILITY GRID (#scale) */}
      <section id="scale" className="border-b border-[#E4E4E2] bg-[#F8F8F7] py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              04 / Scale &amp; Reliability
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Engineered for cost clarity, zero-downtime releases, and recovery.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Every DigitalOcean build includes bandwidth FinOps, automated
              CI/CD rollouts, real-time alerting, and hardened backup
              verification.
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
        <FaqAccordionSection faq={DO_FAQ} variant="split" />
      </div>
      <BottomCtaSection bottomCta={DO_BOTTOM_CTA} />
    </>
  );
}
