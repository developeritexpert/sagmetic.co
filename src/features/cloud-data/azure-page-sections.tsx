"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { ServicePageData } from "@/components/services/service-page.types";

type RuntimeId = "aks" | "aca" | "functions";
type RegionName = "East US 2" | "Central India";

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
  aks: {
    label: "AKS (Kubernetes)",
    ops: "70% (Free Control Plane)",
    opsPct: "70%",
    scale: "94% (NAP / Karpenter)",
    scalePct: "94%",
    cost: "89% (Spot + Reservations)",
    costPct: "89%",
    cold: "85% (Pre-Warmed Pools)",
    coldPct: "85%",
    recTitle: "Azure Kubernetes Service (AKS)",
    recDesc:
      "Best for multi-team enterprise platforms, GPU/AI Foundry inference pods, Cilium networking, and regulated workloads requiring custom cluster policies and Zone Redundant node pools.",
    file: "infra/aks_cluster.bicep",
    raw: `resource aks 'Microsoft.ContainerService/managedClusters@2024-09-01' = {
  name: 'sagmetic-aks-prod'
  location: 'eastus2'
  identity: { type: 'SystemAssigned' }
  properties: {
    dnsPrefix: 'sagmetic-prod'
    enableRBAC: true
    agentPoolProfiles: [
      {
        name: 'systempool'
        count: 3
        vmSize: 'Standard_D4as_v5'
        availabilityZones: ['1', '2', '3']
        mode: 'System'
      }
    ]
  }
}`,
    lines: [
      {
        num: 1,
        content: (
          <>
            <KW>resource</KW> aks{" "}
            <STR>
              {"'Microsoft.ContainerService/managedClusters@2024-09-01'"}
            </STR>{" "}
            = {"{"}
          </>
        ),
      },
      {
        num: 2,
        content: (
          <>
            {"  "}name: <STR>{"'sagmetic-aks-prod'"}</STR>
          </>
        ),
      },
      {
        num: 3,
        content: (
          <>
            {"  "}location: <STR>{"'eastus2'"}</STR>
          </>
        ),
      },
      {
        num: 4,
        content: (
          <>
            {"  "}identity: {"{ type: "}
            <STR>{"'SystemAssigned'"}</STR>
            {" }"}
          </>
        ),
      },
      { num: 5, content: "  properties: {" },
      {
        num: 6,
        content: (
          <>
            {"    "}dnsPrefix: <STR>{"'sagmetic-prod'"}</STR>
          </>
        ),
      },
      {
        num: 7,
        content: (
          <>
            {"    "}enableRBAC: <TY>true</TY>
          </>
        ),
      },
      { num: 8, content: "    agentPoolProfiles: [" },
      { num: 9, content: "      {" },
      {
        num: 10,
        content: (
          <>
            {"        "}name: <STR>{"'systempool'"}</STR>
          </>
        ),
      },
      {
        num: 11,
        content: (
          <>
            {"        "}count: <TY>3</TY>
          </>
        ),
      },
      {
        num: 12,
        content: (
          <>
            {"        "}vmSize: <STR>{"'Standard_D4as_v5'"}</STR>
          </>
        ),
      },
      {
        num: 13,
        content: (
          <>
            {"        "}availabilityZones: [<STR>{"'1'"}</STR>,{" "}
            <STR>{"'2'"}</STR>, <STR>{"'3'"}</STR>]
          </>
        ),
      },
      {
        num: 14,
        content: (
          <>
            {"        "}mode: <STR>{"'System'"}</STR>
          </>
        ),
      },
      { num: 15, content: "      }" },
      { num: 16, content: "    ]" },
      { num: 17, content: "  }" },
      { num: 18, content: "}" },
    ],
  },
  aca: {
    label: "Container Apps",
    ops: "93% (Managed KEDA + Envoy)",
    opsPct: "93%",
    scale: "92% (HTTP & Queue Scale)",
    scalePct: "92%",
    cost: "87% (Scale-to-Zero Replicas)",
    costPct: "87%",
    cold: "80% (Revision Warmup)",
    coldPct: "80%",
    recTitle: "Azure Container Apps",
    recDesc:
      "Ideal for containerized microservices, internal APIs, and Service Bus consumers that need KEDA autoscaling, traffic splitting revisions, and VNet integration without managing cluster nodes.",
    file: "infra/container_app.bicep",
    raw: `resource apiApp 'Microsoft.App/containerApps@2024-03-01' = {
  name: 'sagmetic-api-aca'
  location: 'eastus2'
  properties: {
    managedEnvironmentId: acaEnv.id
    configuration: {
      ingress: { external: true, targetPort: 8080 }
    }
    template: {
      scale: { minReplicas: 2, maxReplicas: 25 }
    }
  }
}`,
    lines: [
      {
        num: 1,
        content: (
          <>
            <KW>resource</KW> apiApp{" "}
            <STR>{"'Microsoft.App/containerApps@2024-03-01'"}</STR> = {"{"}
          </>
        ),
      },
      {
        num: 2,
        content: (
          <>
            {"  "}name: <STR>{"'sagmetic-api-aca'"}</STR>
          </>
        ),
      },
      {
        num: 3,
        content: (
          <>
            {"  "}location: <STR>{"'eastus2'"}</STR>
          </>
        ),
      },
      { num: 4, content: "  properties: {" },
      { num: 5, content: "    managedEnvironmentId: acaEnv.id" },
      { num: 6, content: "    configuration: {" },
      {
        num: 7,
        content: (
          <>
            {"      "}ingress: {"{ external: "}
            <TY>true</TY>
            {", targetPort: "}
            <TY>8080</TY>
            {" }"}
          </>
        ),
      },
      { num: 8, content: "    }" },
      { num: 9, content: "    template: {" },
      {
        num: 10,
        content: (
          <>
            {"      "}scale: {"{ minReplicas: "}
            <TY>2</TY>
            {", maxReplicas: "}
            <TY>25</TY>
            {" }"}
          </>
        ),
      },
      { num: 11, content: "    }" },
      { num: 12, content: "  }" },
      { num: 13, content: "}" },
    ],
  },
  functions: {
    label: "Azure Functions",
    ops: "98% (Serverless Flex)",
    opsPct: "98%",
    scale: "99% (Instant Event Fan-Out)",
    scalePct: "99%",
    cost: "95% (Pay-Per-Execution)",
    costPct: "95%",
    cold: "91% (Flex Consumption)",
    coldPct: "91%",
    recTitle: "Azure Functions (Flex Consumption)",
    recDesc:
      "Optimal for Event Grid triggers, webhook ingestion, scheduled reconciliations, and bursty APIs where VNet-integrated serverless execution eliminates idle compute costs.",
    file: "infra/functions_flex.tf",
    raw: `resource "azurerm_function_app_flex_consumption" "webhooks" {
  name                = "sagmetic-webhooks-fn"
  location            = azurerm_resource_group.core.location
  resource_group_name = azurerm_resource_group.core.name
  service_plan_id     = azurerm_service_plan.flex.id
  runtime_name        = "node"
  runtime_version     = "22"
  instance_memory_in_mb = 2048
}`,
    lines: [
      {
        num: 1,
        content: (
          <>
            <KW>resource</KW>{" "}
            <STR>{'"azurerm_function_app_flex_consumption"'}</STR>{" "}
            <FN>{'"webhooks"'}</FN> {"{"}
          </>
        ),
      },
      {
        num: 2,
        content: (
          <>
            {"  "}name                  = <STR>{'"sagmetic-webhooks-fn"'}</STR>
          </>
        ),
      },
      {
        num: 3,
        content: "  location              = azurerm_resource_group.core.location",
      },
      {
        num: 4,
        content: "  resource_group_name   = azurerm_resource_group.core.name",
      },
      {
        num: 5,
        content: "  service_plan_id       = azurerm_service_plan.flex.id",
      },
      {
        num: 6,
        content: (
          <>
            {"  "}runtime_name          = <STR>{'"node"'}</STR>
          </>
        ),
      },
      {
        num: 7,
        content: (
          <>
            {"  "}runtime_version       = <STR>{'"22"'}</STR>
          </>
        ),
      },
      {
        num: 8,
        content: (
          <>
            {"  "}instance_memory_in_mb = <TY>2048</TY>
          </>
        ),
      },
      { num: 9, content: "}" },
    ],
  },
};

const AZURE_STATS: ServicePageData["stats"] = [
  {
    value: "Geo-Paired",
    label: "Topology",
    note: "Front Door & Zone Redundancy.",
  },
  {
    value: "Bicep / TF",
    label: "Automation",
    note: "Declarative Landing Zones.",
  },
  {
    value: "AHB + RI",
    label: "Cost Discipline",
    note: "Hybrid Benefit & Spot Pools.",
  },
  {
    value: "Entra ID",
    label: "Identity",
    note: "Workload Identity & PIM.",
  },
];

const AZURE_STACK_CARDS = [
  {
    eyebrow: "RUNTIME LAYER",
    badge: "Most Deployed",
    featured: true,
    title: "Compute & Containers",
    description:
      "Zone-redundant Kubernetes clusters, event-driven KEDA container apps, and consumption-based functions behind private ingress.",
    tags: ["AKS", "Container Apps", "Functions", "APIM", "Service Bus"],
    metrics: [
      { label: "Zone Redundancy", value: "98%", accent: true },
      { label: "Event-Driven Scaling", value: "94%", accent: false },
    ],
    footerLabel: "Autoscaling",
    footerValue: "KEDA · HPA / NAP",
  },
  {
    eyebrow: "DATA & INTELLIGENCE",
    badge: "Geo-Paired",
    featured: false,
    title: "Data, Fabric & AI Foundry",
    description:
      "Transactional SQL with auto-failover groups, unified lakehouse analytics, vector search, and governed enterprise LLM deployments.",
    tags: [
      "Azure SQL",
      "Cosmos DB",
      "Microsoft Fabric",
      "AI Foundry",
      "AI Search",
    ],
    metrics: [
      { label: "Geo-Replication RPO", value: "99%", accent: false },
      { label: "Private AI Grounding", value: "96%", accent: true },
    ],
    footerLabel: "Data Residency",
    footerValue: "CMK + Private Link",
  },
  {
    eyebrow: "ZERO-TRUST CORE",
    badge: "Audited",
    featured: false,
    title: "Networking, Entra ID & IaC",
    description:
      "Hub-and-spoke virtual WANs, passwordless workload identities, Key Vault HSMs, and versioned Bicep/Terraform blueprints.",
    tags: [
      "Virtual WAN",
      "Private Link",
      "Entra ID",
      "Key Vault",
      "Bicep / Terraform",
    ],
    metrics: [
      { label: "Policy Compliance", value: "98%", accent: true },
      { label: "Secretless Auth", value: "97%", accent: false },
    ],
    footerLabel: "Identity",
    footerValue: "OIDC + Managed ID",
  },
];

const SCALE_ITEMS = [
  {
    num: "01",
    badge: "CAF Aligned",
    highlight: true,
    title: "Landing Zones & Policy",
    description:
      "Management group hierarchies, Azure Policy deny/deploy-if-not-exists guardrails, Defender for Cloud posture checks, and automated subscription vending.",
  },
  {
    num: "02",
    badge: "-30–55% Spend",
    highlight: false,
    title: "FinOps & Reservations",
    description:
      "Combine Azure Hybrid Benefit (AHB) for Windows/SQL licenses, 1- or 3-year Reserved Instances, Savings Plans, and Spot AKS pools with budget anomaly alerts.",
  },
  {
    num: "03",
    badge: "Hybrid",
    highlight: false,
    title: "Hybrid & Arc Operations",
    description:
      "Extend Azure Policy, GitOps deployments, and Monitor telemetry across on-premises VMware, bare-metal clusters, and multi-cloud Kubernetes via Azure Arc.",
  },
  {
    num: "04",
    badge: "RPO <5m",
    highlight: false,
    title: "Zero-Downtime DevOps & DR",
    description:
      "Azure DevOps and GitHub Actions federated pipelines, canary/blue-green slots, Azure Site Recovery runbooks, and automated geo-failover drills.",
  },
];

const AZURE_FAQ: ServicePageData["faq"] = {
  eyebrow: "05 / FAQ",
  heading: "Common Azure engineering questions",
  description:
    "Bicep vs Terraform Landing Zones, zero-downtime DMS migrations, private AI Foundry VNets, and tenant ownership.",
  defaultOpenIndex: 0,
  items: [
    {
      question:
        "Should we use Bicep or Terraform for our Azure Landing Zone?",
      paragraphs: [
        "Use Terraform when you need cross-cloud parity (AWS + Azure + GCP) or a unified HCL module registry. Choose Bicep when your platform team is 100% Azure-native and wants day-zero ARM/RP schema support with minimal boilerplate.",
      ],
    },
    {
      question:
        "How do you achieve near-zero downtime during SQL Server and VM migrations?",
      paragraphs: [
        "We combine Azure Database Migration Service (DMS) continuous sync, Front Door weighted origin shifting, and shadow traffic validation—cutting over production tenants in controlled windows with instant rollback readiness.",
      ],
    },
    {
      question:
        "Can we run private Azure AI Foundry models inside our VNet?",
      paragraphs: [
        "Yes. We deploy models behind Private Endpoints, Customer-Managed Keys (CMK), Entra ID RBAC, and APIM semantic caching/guardrails so prompts and embeddings never traverse public internet routes.",
      ],
    },
    {
      question: "Do we keep full tenant ownership and CI/CD handoff?",
      paragraphs: [
        "Always. Every Bicep/Terraform module, GitHub Actions OIDC or Azure DevOps pipeline, Helm release, and runbook lives inside your repositories and runs inside your Entra ID tenant with full handoff documentation.",
      ],
    },
  ],
};

const AZURE_BOTTOM_CTA: ServicePageData["bottomCta"] = {
  heading: "Ready to harden your Azure estate?",
  description:
    "Speak directly with our senior Azure architects to scope your Landing Zone, AKS/Container Apps migration, FinOps reservation plan, or DR failover drill.",
  primaryCta: { label: "Start an Azure Audit", href: "/contact?topic=azure" },
  secondaryCta: { label: "View Engineering Services", href: "/services" },
};

export function AzurePageSections() {
  const [activeStage, setActiveStage] = useState<number | null>(null);
  const [activeRegion, setActiveRegion] = useState<RegionName>("East US 2");
  const [failoverBadge, setFailoverBadge] = useState(
    "Healthy · East US 2 Primary",
  );
  const [telSla, setTelSla] = useState("99.99%");
  const [telRtt, setTelRtt] = useState("16 ms");
  const [telRto, setTelRto] = useState("<1.4s");
  const [sqlState, setSqlState] = useState("GEO-SYNC");
  const [logs, setLogs] = useState<{ text: string; accent: boolean }[]>([
    {
      text: '// Click "Simulate Failover" to test Front Door regional shifting...',
      accent: false,
    },
  ]);
  const [isSimulating, setIsSimulating] = useState(false);
  const timersRef = useRef<number[]>([]);

  const [runtime, setRuntime] = useState<RuntimeId>("aks");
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
      activeRegion === "East US 2" ? "Central India" : "East US 2";
    const nextRtt = nextRegion === "Central India" ? "24 ms" : "16 ms";

    setLogs([
      {
        text: `> Initiating Front Door failover drill: ${activeRegion} → ${nextRegion}`,
        accent: true,
      },
    ]);

    const steps = [
      {
        stage: 1,
        badge: "Probing Edge Health",
        log: `[frontdoor] Health probe degraded on ${activeRegion} • switching origin group`,
      },
      {
        stage: 2,
        badge: "Updating APIM Policy",
        log: `[apim] Preserving Entra ID token cache • routing traffic → ${nextRegion}`,
      },
      {
        stage: 3,
        badge: `Shifting → ${nextRegion}`,
        log: `[compute] AKS/ACA warm pool active in ${nextRegion} • 0 dropped requests`,
      },
      {
        stage: 4,
        badge: "Promoting SQL Replica",
        log: `[sql] Active geo-secondary promoted in ${nextRegion} • Blob RA-GRS verified`,
      },
    ];

    steps.forEach((step, idx) => {
      const t = window.setTimeout(() => {
        setActiveStage(step.stage);
        setFailoverBadge(step.badge);
        setLogs((prev) => [...prev, { text: step.log, accent: false }]);

        if (idx === 2) {
          setActiveRegion(nextRegion);
          setTelRtt(nextRtt);
        }
        if (idx === 3) {
          setSqlState("PROMOTED");
          setTelSla("99.99%");
          setTelRto("<1.4s");

          const doneTimer = window.setTimeout(() => {
            setLogs((prev) => [
              ...prev,
              {
                text: `> Failover complete in 1.12s • Active Region: ${nextRegion} • SLA: 99.99%`,
                accent: true,
              },
            ]);
            setFailoverBadge(`Healthy • ${nextRegion} Primary`);
            setSqlState("GEO-SYNC");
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
            src="/cloud/azure.webp"
            alt="Microsoft Azure secure, hybrid, and intelligent global cloud platform"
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
              <span>Azure · Landing Zones, Bicep &amp; Hybrid Arc</span>
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.04] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[52px]">
              Production Azure platforms built for{" "}
              <span className="text-[var(--accent)]">resilient scale</span>.
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-[var(--text-secondary)]">
              Sagmetic Infotech architects, governs, and modernizes Microsoft
              Azure estates with Landing Zones, Bicep and Terraform IaC, Entra
              ID zero-trust security, hybrid Arc operations, and Azure AI
              Foundry pipelines.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                href="/contact?topic=azure"
                className="inline-flex min-h-10 items-center justify-center rounded-[6px] bg-[var(--accent)] px-5 text-[12.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
              >
                Start an Azure Audit &rarr;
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
      <ServiceStatsBar stats={AZURE_STATS} />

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
                Match every workload to the right Azure compute tier.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Toggle between AKS, Container Apps, and Azure Functions to
                inspect operational overhead, autoscaling responsiveness, cost
                efficiency, and Bicep/Terraform provisioning code.
              </p>
            </div>

            <div
              className="inline-flex shrink-0 flex-wrap gap-1 rounded-full border border-[#E4E4E2] bg-white p-1"
              role="group"
              aria-label="Azure Compute Switcher"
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
                        Burst &amp; KEDA Scaling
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

      {/* SECTION 03 — 3-COLUMN AZURE ECOSYSTEM MATRIX (#stack) */}
      <section id="stack" className="border-b border-[#E4E4E2] bg-white py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              03 / Ecosystem Matrix
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Opinionated Azure services wired for production.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Modular blueprints spanning containers, analytics lakes, private
              AI endpoints, Entra ID governance, and declarative IaC.
            </p>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#E4E4E2] overflow-hidden rounded-2xl border border-[#E4E4E2] bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
            {AZURE_STACK_CARDS.map((card) => (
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
              Engineered for enterprise guardrails, hybrid estates, and DR.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Every Azure rollout includes automated policy enforcement,
              licensing optimization, sovereign/on-prem extensions, and verified
              disaster recovery.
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
        <FaqAccordionSection faq={AZURE_FAQ} variant="split" />
      </div>
      <BottomCtaSection bottomCta={AZURE_BOTTOM_CTA} />
    </>
  );
}
