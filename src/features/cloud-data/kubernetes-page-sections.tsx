"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { ServicePageData } from "@/components/services/service-page.types";

type K8sTabId = "eks" | "keda" | "argocd";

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
  <span className="text-emerald-400">{children}</span>
);
const CMT = ({ children }: { children: string }) => (
  <span className="text-zinc-500">{children}</span>
);

const K8S_STATS: ServicePageData["stats"] = [
  { value: "99.99%", label: "Cluster uptime", note: "Multi-AZ control plane" },
  { value: "<15s", label: "Node scale-out", note: "Karpenter & KEDA" },
  { value: "38%", label: "Compute savings", note: "Spot & Graviton nodes" },
  { value: "100%", label: "GitOps state", note: "Argo CD reconciled" },
];

const K8S_MODES: Record<
  K8sTabId,
  {
    label: string;
    file: string;
    resilience: string;
    resiliencePct: string;
    elasticity: string;
    elasticityPct: string;
    security: string;
    securityPct: string;
    velocity: string;
    velocityPct: string;
    recTitle: string;
    recDesc: string;
    raw: string;
    lines: CodeLine[];
  }
> = {
  eks: {
    label: "Hardened Workload",
    file: "k8s/api-deployment.yaml",
    resilience: "99% (PodDisruptionBudget)",
    resiliencePct: "99%",
    elasticity: "95% (Topology Spread)",
    elasticityPct: "95%",
    security: "100% (Non-Root + ReadOnly)",
    securityPct: "100%",
    velocity: "93% (Zero-Downtime Rollout)",
    velocityPct: "93%",
    recTitle: "Production-Hardened Microservices",
    recDesc:
      "Every Deployment ships with strict resource requests/limits, non-root security contexts, PodDisruptionBudgets, and Multi-AZ topology spread constraints.",
    raw: `# k8s/api-deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: core-api
  namespace: prod
spec:
  replicas: 4
  template:
    spec:
      topologySpreadConstraints:
        - maxSkew: 1
          topologyKey: topology.kubernetes.io/zone
          whenUnsatisfiable: DoNotSchedule
      containers:
        - name: api
          image: ghcr.io/sagmetic/core-api:v2.4.1
          securityContext:
            runAsNonRoot: true
            readOnlyRootFilesystem: true
          resources:
            requests: { cpu: "250m", memory: "512Mi" }
            limits: { memory: "1Gi" }`,
    lines: [
      { num: 1, content: <CMT># k8s/api-deployment.yaml</CMT> },
      { num: 2, content: <><KW>apiVersion:</KW> <STR>apps/v1</STR></> },
      { num: 3, content: <><KW>kind:</KW> <TY>Deployment</TY></> },
      { num: 4, content: <KW>metadata:</KW> },
      { num: 5, content: <>{"  "}<KW>name:</KW> <STR>core-api</STR></> },
      { num: 6, content: <>{"  "}<KW>namespace:</KW> <STR>prod</STR></> },
      { num: 7, content: <KW>spec:</KW> },
      { num: 8, content: <>{"  "}<KW>replicas:</KW> <TY>4</TY></> },
      { num: 9, content: <>{"  "}<KW>template:</KW></> },
      { num: 10, content: <>{"    "}<KW>spec:</KW></> },
      { num: 11, content: <>{"      "}<KW>topologySpreadConstraints:</KW></> },
      { num: 12, content: <>{"        "}- <KW>maxSkew:</KW> <TY>1</TY></> },
      { num: 13, content: <>{"          "}<KW>topologyKey:</KW> <STR>topology.kubernetes.io/zone</STR></> },
      { num: 14, content: <>{"          "}<KW>whenUnsatisfiable:</KW> <TY>DoNotSchedule</TY></> },
      { num: 15, content: <>{"      "}<KW>containers:</KW></> },
      { num: 16, content: <>{"        "}- <KW>name:</KW> <STR>api</STR></> },
      { num: 17, content: <>{"          "}<KW>securityContext:</KW></> },
      { num: 18, content: <>{"            "}<KW>runAsNonRoot:</KW> <TY>true</TY></> },
      { num: 19, content: <>{"            "}<KW>readOnlyRootFilesystem:</KW> <TY>true</TY></> },
    ],
  },
  keda: {
    label: "KEDA Autoscaling",
    file: "k8s/worker-scaledobject.yaml",
    resilience: "97% (Queue Drain Safety)",
    resiliencePct: "97%",
    elasticity: "100% (Event-Driven 0→N)",
    elasticityPct: "100%",
    security: "96% (IRSA / Workload ID)",
    securityPct: "96%",
    velocity: "95% (Sub-15s Scale-Out)",
    velocityPct: "95%",
    recTitle: "Event-Driven Queue & GPU Scaling",
    recDesc:
      "Scale worker pods and GPU inference replicas directly from Kafka lag, SQS queue depth, or Prometheus RPS—including scale-to-zero for batch workloads.",
    raw: `# k8s/worker-scaledobject.yaml
apiVersion: keda.sh/v1alpha1
kind: ScaledObject
metadata:
  name: kafka-worker-scaler
spec:
  scaleTargetRef:
    name: ingest-worker
  minReplicaCount: 2
  maxReplicaCount: 64
  triggers:
    - type: kafka
      metadata:
        bootstrapServers: kafka.prod.svc:9092
        consumerGroup: billing-events
        topic: transactions
        lagThreshold: "500"`,
    lines: [
      { num: 1, content: <CMT># k8s/worker-scaledobject.yaml</CMT> },
      { num: 2, content: <><KW>apiVersion:</KW> <STR>keda.sh/v1alpha1</STR></> },
      { num: 3, content: <><KW>kind:</KW> <TY>ScaledObject</TY></> },
      { num: 4, content: <KW>metadata:</KW> },
      { num: 5, content: <>{"  "}<KW>name:</KW> <STR>kafka-worker-scaler</STR></> },
      { num: 6, content: <KW>spec:</KW> },
      { num: 7, content: <>{"  "}<KW>scaleTargetRef:</KW></> },
      { num: 8, content: <>{"    "}<KW>name:</KW> <STR>ingest-worker</STR></> },
      { num: 9, content: <>{"  "}<KW>minReplicaCount:</KW> <TY>2</TY></> },
      { num: 10, content: <>{"  "}<KW>maxReplicaCount:</KW> <TY>64</TY></> },
      { num: 11, content: <>{"  "}<KW>triggers:</KW></> },
      { num: 12, content: <>{"    "}- <KW>type:</KW> <STR>kafka</STR></> },
      { num: 13, content: <>{"      "}<KW>metadata:</KW></> },
      { num: 14, content: <>{"        "}<KW>consumerGroup:</KW> <STR>billing-events</STR></> },
      { num: 15, content: <>{"        "}<KW>topic:</KW> <STR>transactions</STR></> },
      { num: 16, content: <>{"        "}<KW>lagThreshold:</KW> <STR>&quot;500&quot;</STR></> },
    ],
  },
  argocd: {
    label: "GitOps (Argo CD)",
    file: "gitops/prod-appset.yaml",
    resilience: "99% (Self-Heal Drift)",
    resiliencePct: "99%",
    elasticity: "94% (Multi-Cluster Sync)",
    elasticityPct: "94%",
    security: "98% (Signed Helm Charts)",
    securityPct: "98%",
    velocity: "100% (Automated Rollbacks)",
    velocityPct: "100%",
    recTitle: "Declarative Multi-Cluster GitOps",
    recDesc:
      "Eliminate manual kubectl apply drift with Argo CD ApplicationSets, progressive Canary rollouts, and automated health-checked promotion across environments.",
    raw: `# gitops/prod-appset.yaml
apiVersion: argoproj.io/v1alpha1
kind: Application
metadata:
  name: sagmetic-platform-prod
  namespace: argocd
spec:
  project: production
  source:
    repoURL: https://github.com/sagmetic/k8s-gitops
    targetRevision: main
    path: clusters/prod-us-east
  syncPolicy:
    automated:
      prune: true
      selfHeal: true`,
    lines: [
      { num: 1, content: <CMT># gitops/prod-appset.yaml</CMT> },
      { num: 2, content: <><KW>apiVersion:</KW> <STR>argoproj.io/v1alpha1</STR></> },
      { num: 3, content: <><KW>kind:</KW> <TY>Application</TY></> },
      { num: 4, content: <KW>metadata:</KW> },
      { num: 5, content: <>{"  "}<KW>name:</KW> <STR>sagmetic-platform-prod</STR></> },
      { num: 6, content: <>{"  "}<KW>namespace:</KW> <STR>argocd</STR></> },
      { num: 7, content: <KW>spec:</KW> },
      { num: 8, content: <>{"  "}<KW>project:</KW> <STR>production</STR></> },
      { num: 9, content: <>{"  "}<KW>source:</KW></> },
      { num: 10, content: <>{"    "}<KW>repoURL:</KW> <STR>https://github.com/sagmetic/k8s-gitops</STR></> },
      { num: 11, content: <>{"    "}<KW>targetRevision:</KW> <STR>main</STR></> },
      { num: 12, content: <>{"    "}<KW>path:</KW> <STR>clusters/prod-us-east</STR></> },
      { num: 13, content: <>{"  "}<KW>syncPolicy:</KW></> },
      { num: 14, content: <>{"    "}<KW>automated:</KW></> },
      { num: 15, content: <>{"      "}<KW>prune:</KW> <TY>true</TY></> },
      { num: 16, content: <>{"      "}<KW>selfHeal:</KW> <TY>true</TY></> },
    ],
  },
};

const CAPABILITIES = [
  {
    num: "01",
    title: "EKS, GKE & AKS Foundations",
    desc: "Provision production Kubernetes clusters in Terraform with private VPC networking, KMS secret encryption, and Multi-AZ node groups.",
    tags: ["EKS / GKE / AKS", "Terraform"],
  },
  {
    num: "02",
    title: "Karpenter & KEDA Autoscaling",
    desc: "Right-size nodes on demand with Karpenter Spot/Graviton consolidation and scale pods from Kafka, SQS, or HTTP latency.",
    tags: ["Karpenter", "KEDA"],
  },
  {
    num: "03",
    title: "GitOps with Argo CD & Helm",
    desc: "Deliver repeatable deployments with Helm, Kustomize, Argo CD drift remediation, and progressive Canary rollouts.",
    tags: ["Argo CD", "Helm"],
  },
  {
    num: "04",
    title: "Service Mesh & Zero Trust",
    desc: "Enforce mTLS service-to-service identity, NetworkPolicies, and Kyverno/OPA admission guardrails across namespaces.",
    tags: ["Cilium / Istio", "Kyverno"],
  },
  {
    num: "05",
    title: "Observability & OpenTelemetry",
    desc: "Full-stack Prometheus, Grafana, Loki, and OpenTelemetry tracing with SLO burn-rate alerts before users notice.",
    tags: ["OpenTelemetry", "Grafana"],
  },
  {
    num: "06",
    title: "GPU & AI Inference Clusters",
    desc: "Run vLLM, Triton, and PyTorch workloads on MIG-sliced NVIDIA nodes with fast model-weight caching and autoscaling.",
    tags: ["GPU Operator", "vLLM"],
  },
];

const K8S_FAQS = [
  {
    question: "Should we use managed Kubernetes (EKS/GKE/AKS) or serverless containers?",
    paragraphs: [
      "We help you choose honestly: if you run steady microservices, StatefulSets, custom networking, or GPU workloads, managed Kubernetes gives unmatched control and lower unit cost; for simple stateless APIs, we may recommend Cloud Run or ECS Fargate instead.",
    ],
  },
  {
    question: "How do you prevent Kubernetes cluster sprawl and runaway cloud bills?",
    paragraphs: [
      "We use Karpenter for bin-packing onto right-sized Spot and Graviton instances, enforce Namespace ResourceQuotas, and configure VPA/Goldilocks recommendations—typically cutting cluster compute costs by 30–45%.",
    ],
  },
  {
    question: "Can you upgrade our outdated Kubernetes clusters with zero downtime?",
    paragraphs: [
      "Yes. We audit deprecated APIs, validate add-on compatibility (CoreDNS, CNI, Ingress, CSI), and execute blue/green node-group rotations or control-plane upgrades with zero dropped requests.",
    ],
  },
  {
    question: "Do our engineers get full ownership of the manifests and Terraform?",
    paragraphs: [
      "Always. All Terraform modules, Helm charts, Argo CD ApplicationSets, and runbooks live inside your Git repositories with clear documentation and handover training.",
    ],
  },
];

export function KubernetesPageSections() {
  const [tab, setTab] = useState<K8sTabId>("eks");
  const [copied, setCopied] = useState(false);

  const current = K8S_MODES[tab];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(current.raw);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      {/* SECTION 01 — SPLIT LEFT CONTENT + FULL-BLEED RIGHT VISUAL (#overview) */}
      <section
        id="overview"
        className="relative overflow-hidden border-b border-[#E4E4E2] bg-white"
      >
        {/* Right Half Full-Bleed Visual with Narrow Edge Fade */}
        <div className="relative h-[340px] w-full overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[48%]">
          <img
            src="/cloud/kubernetes.webp"
            alt="Kubernetes Deployment, ReplicaSet, and zero-downtime rolling update architecture"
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
              <span>Kubernetes · EKS, GKE, Argo CD &amp; Karpenter</span>
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.04] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[52px]">
              Resilient Kubernetes clusters built for{" "}
              <span className="text-[var(--accent)]">zero-downtime scale</span>.
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-[var(--text-secondary)]">
              Sagmetic Infotech designs, hardens, and automates production
              Kubernetes platforms across AWS EKS, GCP GKE, and Azure
              AKS—with GitOps delivery, KEDA autoscaling, and FinOps node
              consolidation.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                href="/contact?topic=kubernetes"
                className="inline-flex min-h-10 items-center justify-center rounded-[6px] bg-[var(--accent)] px-5 text-[12.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
              >
                Scope a Cluster Build &rarr;
              </Link>
              <a
                href="#clusters"
                className="inline-flex min-h-10 items-center justify-center rounded-[6px] border border-[var(--border-light)] bg-white px-5 text-[12.5px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)]"
              >
                Explore Patterns
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <ServiceStatsBar stats={K8S_STATS} />

      {/* SECTION 02 — INTERACTIVE ARCHITECTURE SWITCHER (#clusters) */}
      <section
        id="clusters"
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
                02 / CLUSTER PATTERNS
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Hardened manifests &amp; automated delivery.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Inspect how we structure workload security, KEDA event-driven
                scaling, and Argo CD GitOps reconciliation.
              </p>
            </div>

            <div className="inline-flex shrink-0 flex-wrap gap-1 rounded-full border border-[#E4E4E2] bg-white p-1">
              {(Object.keys(K8S_MODES) as K8sTabId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={`rounded-full px-4 py-2 font-mono text-xs transition-colors ${
                    tab === id
                      ? "bg-[var(--accent)] font-semibold text-white"
                      : "font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {K8S_MODES[id].label}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E4E4E2] bg-white p-6 shadow-xs sm:p-10">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-6">
                <div className="space-y-5 font-mono text-xs">
                  {[
                    { label: "Availability & PDBs", val: current.resilience, pct: current.resiliencePct, red: true },
                    { label: "Autoscaling Elasticity", val: current.elasticity, pct: current.elasticityPct, red: false },
                    { label: "Security Posture", val: current.security, pct: current.securityPct, red: true },
                    { label: "Delivery Velocity", val: current.velocity, pct: current.velocityPct, red: false },
                  ].map((m) => (
                    <div key={m.label}>
                      <div className="mb-1.5 flex justify-between">
                        <span className="uppercase tracking-wider text-[var(--text-secondary)]">
                          {m.label}
                        </span>
                        <span
                          className={`font-bold ${
                            m.red ? "text-[var(--accent)]" : "text-[var(--text-primary)]"
                          }`}
                        >
                          {m.val}
                        </span>
                      </div>
                      <div className="h-3 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ease-out ${
                            m.red ? "bg-[var(--accent)]" : "bg-[#09090B]"
                          }`}
                          style={{ width: m.pct }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-[#E4E4E2] bg-[#F8F8F7] p-5">
                  <div className="mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--accent)]">
                    When to use this pattern
                  </div>
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">
                    {current.recTitle}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {current.recDesc}
                  </p>
                </div>
              </div>

              <div className="min-w-0 overflow-hidden rounded-xl border border-zinc-800 bg-[#09090B] lg:col-span-6">
                <div className="flex items-center justify-between border-b border-zinc-800 bg-[#141416] px-4 py-3">
                  <span className="font-mono text-[11px] text-zinc-400">
                    {current.file}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 rounded bg-zinc-800 px-2.5 py-1.5 font-mono text-[11px] text-zinc-300 transition-colors hover:bg-[var(--accent)] hover:text-white"
                  >
                    {copied ? "Copied!" : "Copy Code"}
                  </button>
                </div>
                <div className="max-h-[380px] overflow-auto p-5 font-mono text-xs leading-relaxed text-zinc-200 [scrollbar-color:rgba(161,161,170,0.45)_transparent] [scrollbar-width:thin] sm:text-[13px] [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-zinc-600/60 [&::-webkit-scrollbar-track]:bg-transparent">
                  <div key={tab} className="w-max min-w-full space-y-0.5">
                    {current.lines.map((line) => (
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

      {/* SECTION 03 — CAPABILITIES GRID */}
      <section className="border-b border-[#E4E4E2] bg-white py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              03 / CORE CAPABILITIES
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Full-lifecycle Kubernetes engineering.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.num}
                className="flex flex-col justify-between rounded-2xl border border-[#E4E4E2] bg-[#F8F8F7] p-6 transition-colors hover:border-zinc-300"
              >
                <div>
                  <div className="mb-3 font-mono text-xs font-bold text-[var(--accent)]">
                    {cap.num}
                  </div>
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {cap.desc}
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {cap.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-[#E4E4E2] bg-white px-2.5 py-1 font-mono text-[10px] font-semibold text-[var(--text-secondary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 04 — FAQ */}
      <FaqAccordionSection
        faq={{
          eyebrow: "04 / FAQ",
          heading: "Common Kubernetes questions",
          description:
            "Answers on managed clusters, Karpenter FinOps, zero-downtime upgrades, and GitOps handover.",
          items: K8S_FAQS,
        }}
      />

      {/* SECTION 05 — BOTTOM CTA */}
      <BottomCtaSection
        bottomCta={{
          heading: "Ready to harden and scale your clusters?",
          description:
            "Share your current cluster setup, scaling bottlenecks, or cloud bill—we will respond within 24 hours with a concrete Kubernetes architecture plan.",
          primaryCta: { label: "Scope a Cluster Build", href: "/contact?topic=kubernetes" },
          secondaryCta: { label: "View Engineering Services", href: "/services" },
        }}
      />
    </>
  );
}
