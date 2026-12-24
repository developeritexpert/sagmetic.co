"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import {
  BottomCtaSection,
} from "@/components/services/process-and-faq";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import type { FaqItem, ServicePageData } from "@/components/services/service-page.types";

interface CanvasNode {
  id: string;
  role: string;
  tech: string;
  latency: string;
  x: number;
  y: number;
  accent: string;
}

const INITIAL_CANVAS_NODES: CanvasNode[] = [
  {
    id: "client",
    role: "Trigger / Client",
    tech: "Next.js",
    latency: "12ms",
    x: 40,
    y: 155,
    accent: "#0284C7",
  },
  {
    id: "gateway",
    role: "Edge & Auth",
    tech: "API Gateway",
    latency: "4ms",
    x: 280,
    y: 155,
    accent: "#7C3AED",
  },
  {
    id: "api",
    role: "Core Services",
    tech: "Node.js + Go",
    latency: "9ms",
    x: 530,
    y: 78,
    accent: "#D97706",
  },
  {
    id: "ai",
    role: "AI Orchestration",
    tech: "Claude + MCP",
    latency: "140ms",
    x: 530,
    y: 234,
    accent: "#DC2626",
  },
  {
    id: "data",
    role: "Primary + RAG",
    tech: "PostgreSQL",
    latency: "6ms",
    x: 785,
    y: 155,
    accent: "#059669",
  },
  {
    id: "cloud",
    role: "Multi-AZ Runtime",
    tech: "Kubernetes",
    latency: "99.99%",
    x: 1035,
    y: 155,
    accent: "#0F172A",
  },
];

const CANVAS_EDGES: [string, string][] = [
  ["client", "gateway"],
  ["gateway", "api"],
  ["gateway", "ai"],
  ["api", "data"],
  ["ai", "data"],
  ["data", "cloud"],
];

const TECH_STATS: ServicePageData["stats"] = [
  { value: "31+", label: "Production stacks", note: "AI, web, mobile & cloud" },
  { value: "7", label: "AI model platforms", note: "OpenAI to private LLMs" },
  { value: "4", label: "Cloud & data cores", note: "AWS, Azure, GCP, K8s" },
  { value: "100%", label: "Typed & audited", note: "CI/CD & IaC automated" },
];

const STACK_BLUEPRINTS = [
  {
    id: "ai-agent",
    label: "AI Agent Platform",
    layers: [
      { role: "Frontend & Streaming", tech: "Next.js + React + Vercel AI SDK" },
      { role: "Orchestration & Evals", tech: "Python FastAPI + Claude / OpenAI / MCP" },
      { role: "Memory & Retrieval", tech: "PostgreSQL + pgvector + Redis" },
      { role: "Cloud & Observability", tech: "AWS EKS / Cloud Run + OpenTelemetry" },
    ],
  },
  {
    id: "enterprise-saas",
    label: "Enterprise B2B SaaS",
    layers: [
      { role: "Web Application", tech: "Next.js / Angular + TypeScript" },
      { role: "Core APIs", tech: "Node.js / .NET / Go Microservices" },
      { role: "Multi-Tenant Data", tech: "PostgreSQL + RLS + S3 Storage" },
      { role: "Security & CI/CD", tech: "Azure / AWS + SSO / RBAC + Terraform" },
    ],
  },
  {
    id: "data-ml",
    label: "High-Throughput Data",
    layers: [
      { role: "Ingestion & Streams", tech: "Go + Kafka / Pub/Sub" },
      { role: "Lakehouse & Training", tech: "Databricks + PyTorch / TensorFlow" },
      { role: "Analytical Store", tech: "BigQuery / ClickHouse / TimescaleDB" },
      { role: "Orchestration", tech: "Kubernetes + ArgoCD + FinOps" },
    ],
  },
];

const TECH_FAQS: FaqItem[] = [
  {
    question: "How do you choose the right stack for a new build?",
    paragraphs: [
      "We select languages, databases, and cloud runtimes around your latency targets, compliance requirements, and the hiring profile of your internal team.",
    ],
  },
  {
    question: "Can you work inside our existing tech stack and cloud?",
    paragraphs: [
      "Yes. Whether you run AWS, Azure, Google Cloud, or a hybrid Kubernetes setup with .NET, Python, Java, PHP, or Node.js, we integrate directly into your repos.",
    ],
  },
  {
    question: "Do you handle private AI model hosting and vector databases?",
    paragraphs: [
      "Yes—we deploy OpenAI, Anthropic, Gemini, and self-hosted Llama, Mistral, Qwen, or DeepSeek clusters paired with pgvector, Redis, or Databricks.",
    ],
  },
  {
    question: "Is everything delivered with Infrastructure as Code and CI/CD?",
    paragraphs: [
      "Every engagement ships with Terraform/OpenTofu modules, automated test gates, OpenTelemetry monitoring, and 100% client-owned Git repositories.",
    ],
  },
];

export function TechnologiesPageSections() {
  const [nodes, setNodes] = useState<CanvasNode[]>(INITIAL_CANVAS_NODES);
  const [runningStep, setRunningStep] = useState<number>(-1);
  const [dragState, setDragState] = useState<{
    id: string;
    offsetX: number;
    offsetY: number;
  } | null>(null);

  const canvasRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (runningStep < 0) return;
    if (runningStep >= nodes.length) {
      const doneTimer = window.setTimeout(() => setRunningStep(-1), 900);
      return () => window.clearTimeout(doneTimer);
    }
    const stepTimer = window.setTimeout(() => setRunningStep((s) => s + 1), 420);
    return () => window.clearTimeout(stepTimer);
  }, [runningStep, nodes.length]);

  const handleNodePointerDown = (
    e: React.PointerEvent<HTMLDivElement>,
    node: CanvasNode,
  ) => {
    e.stopPropagation();
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragState({
      id: node.id,
      offsetX: e.clientX - rect.left - node.x,
      offsetY: e.clientY - rect.top - node.y,
    });
  };

  const handleCanvasPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState) return;
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nextX = Math.min(Math.max(12, e.clientX - rect.left - dragState.offsetX), rect.width - 178);
    const nextY = Math.min(Math.max(52, e.clientY - rect.top - dragState.offsetY), rect.height - 92);
    setNodes((prev) =>
      prev.map((n) => (n.id === dragState.id ? { ...n, x: nextX, y: nextY } : n)),
    );
  };

  const handleCanvasPointerUp = () => {
    setDragState(null);
  };

  return (
    <>
      {/* SECTION 01 — HERO WITH TECHNOLOGIES WORKFLOW BACKGROUND */}
      <section className="relative overflow-hidden border-b border-[#E4E4E2] bg-[#FAF9F7]">
        <img
          src="/technologies/hero-bg.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right opacity-90"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#FAF9F7]/95 via-[#FAF9F7]/65 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-white/70 to-transparent"
        />

        <div className="relative z-10 mx-auto w-[min(1160px,calc(100%-48px))] pt-16 pb-16 max-[560px]:w-[calc(100%-32px)] lg:pt-24 lg:pb-20">
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E4E4E2] bg-white px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--text-muted)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              <span>Technologies &amp; Capabilities · 31+ Production Stacks</span>
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.04] tracking-tight text-[var(--text-primary)] sm:text-6xl">
              Stacks chosen for{" "}
              <span className="text-[var(--accent)]">your constraints</span>,
              not our comfort.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              Every language, AI model, cloud runtime, and database we use in
              production—wired together into observable, maintainable systems.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#pillars"
                className="inline-flex min-h-10 items-center justify-center rounded-[6px] bg-[var(--accent)] px-5 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
              >
                Explore Stack Pillars &rarr;
              </a>
              <Link
                href="/contact?topic=technologies"
                className="inline-flex min-h-10 items-center justify-center rounded-[6px] border border-[#E4E4E2] bg-white px-5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[#FAF9F7]"
              >
                Discuss Your Stack
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* LEGACY 4-COLUMN STATS BAR */}
      <ServiceStatsBar stats={TECH_STATS} />

      {/* INTERACTIVE N8N-STYLE STACK WORKFLOW BUILDER (FULL PAGE WIDTH + LIGHT BG + HEADER ON TOP) */}
      <section className="border-b border-[#E4E4E2] bg-white py-16 lg:py-24">
        <div className="w-full px-4 sm:px-6 lg:px-10">
          {/* Header on Top */}
          <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                INTERACTIVE STACK CANVAS
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Pick up a node and wire your stack
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
              Every technology we ship connects as a clear, observable
              pipeline. Drag any node on the canvas, click to swap its runtime,
              or run a live trace across the wires.
            </p>
          </div>

          <div className="w-full">
            <div
              ref={canvasRef}
              onPointerMove={handleCanvasPointerMove}
              onPointerUp={handleCanvasPointerUp}
              onPointerLeave={handleCanvasPointerUp}
              className="relative h-[410px] w-full select-none overflow-hidden rounded-2xl border border-slate-300 bg-[#EEF2F7] shadow-inner touch-none"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(15, 23, 42, 0.16) 1.25px, transparent 1.25px)",
                backgroundSize: "20px 20px",
              }}
            >
              {/* Canvas Top Bar */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-slate-300/90 bg-white px-4 py-2.5 font-mono text-[11px] text-slate-600">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                  <span className="font-semibold text-[#0F172A]">sagmetic-stack.flow</span>
                  <span className="hidden text-slate-400 sm:inline">&bull; Drag any of the 6 nodes</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setRunningStep(0)}
                    className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent)] px-3 py-1 font-mono text-[11px] font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
                  >
                    <span>&#9654;</span>
                    <span>{runningStep >= 0 ? "Executing..." : "Run Pipeline"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setNodes(INITIAL_CANVAS_NODES);
                      setRunningStep(-1);
                    }}
                    className="inline-flex items-center rounded-md border border-slate-300 bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-[#0F172A] transition-colors hover:bg-slate-100"
                  >
                    Reset
                  </button>
                </div>
              </div>

              {/* Dynamic SVG Bezier Wires */}
              <svg
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                {CANVAS_EDGES.map(([fromId, toId]) => {
                  const from = nodes.find((n) => n.id === fromId);
                  const to = nodes.find((n) => n.id === toId);
                  if (!from || !to) return null;
                  const x1 = from.x + 174;
                  const y1 = from.y + 38;
                  const x2 = to.x;
                  const y2 = to.y + 38;
                  const dx = Math.max(36, Math.abs(x2 - x1) * 0.5);
                  const d = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
                  const activeWire = runningStep >= 0;

                  return (
                    <path
                      key={`${fromId}-${toId}`}
                      d={d}
                      fill="none"
                      stroke={activeWire ? "#16A34A" : "#64748B"}
                      strokeWidth={activeWire ? "2.75" : "2.25"}
                      strokeDasharray={activeWire ? "6 6" : undefined}
                    />
                  );
                })}
              </svg>

              {/* Draggable High-Contrast Nodes */}
              {nodes.map((node, idx) => {
                const isExecuted = runningStep > idx;
                const isRunningNow = runningStep === idx;

                return (
                  <div
                    key={node.id}
                    onPointerDown={(e) => handleNodePointerDown(e, node)}
                    style={{
                      left: node.x,
                      top: node.y,
                      borderLeftColor: isRunningNow || isExecuted ? "#10B981" : node.accent,
                    }}
                    className={`absolute z-20 w-[174px] cursor-grab rounded-xl border border-l-4 bg-white p-3.5 text-[#0F172A] shadow-[0_10px_24px_rgba(15,23,42,0.09)] transition-shadow active:cursor-grabbing ${
                      isRunningNow || isExecuted
                        ? "border-emerald-500 ring-2 ring-emerald-500/25 shadow-lg"
                        : "border-slate-300 hover:border-slate-400 hover:shadow-[0_14px_30px_rgba(15,23,42,0.14)]"
                    }`}
                  >
                    {/* Input & Output Port Dots */}
                    <span
                      aria-hidden="true"
                      className="absolute -left-1.5 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full border-2 border-white bg-slate-500"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute -right-1.5 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full border-2 border-white bg-slate-500"
                    />

                    <div className="flex items-center justify-between gap-1.5">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: node.accent }}
                      />
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-slate-700">
                        {isRunningNow
                          ? "RUNNING"
                          : isExecuted
                            ? "200 OK"
                            : node.latency}
                      </span>
                    </div>
                    <div className="mt-2 truncate text-xs font-extrabold text-[#0F172A]">
                      {node.tech}
                    </div>
                    <div className="mt-0.5 truncate font-mono text-[9.5px] text-slate-500">
                      {node.role}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3-COLUMN SIDE-BY-SIDE REFERENCE STACKS */}
      <section className="border-b border-[#E4E4E2] bg-[#F8F8F7] py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                HOW IT CONNECTS
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Reference stacks wired for production
              </h2>
            </div>
            <p className="max-w-md text-sm text-[var(--text-secondary)]">
              Three proven four-layer blueprints—each layer connected end to end
              with full observability.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {STACK_BLUEPRINTS.map((bp, bpIdx) => {
              const accents = [
                {
                  topBorder: "border-t-[var(--accent)]",
                  badge: "border-red-200 bg-[#FEF2F2] text-[var(--accent)]",
                  dot: "bg-[var(--accent)]",
                  tag: "RAG & AGENTS",
                },
                {
                  topBorder: "border-t-sky-600",
                  badge: "border-sky-200 bg-sky-50 text-sky-700",
                  dot: "bg-sky-600",
                  tag: "MULTI-TENANT B2B",
                },
                {
                  topBorder: "border-t-[#09090B]",
                  badge: "border-zinc-300 bg-zinc-100 text-[#09090B]",
                  dot: "bg-[#09090B]",
                  tag: "STREAMING & ML",
                },
              ][bpIdx] ?? {
                topBorder: "border-t-[var(--accent)]",
                badge: "border-red-200 bg-[#FEF2F2] text-[var(--accent)]",
                dot: "bg-[var(--accent)]",
                tag: "PRODUCTION",
              };

              return (
                <div
                  key={bp.id}
                  className={`flex flex-col justify-between rounded-2xl border border-[#E4E4E2] border-t-4 bg-white p-7 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${accents.topBorder}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${accents.badge}`}
                      >
                        {accents.tag}
                      </span>
                      <span className="font-mono text-[10px] text-[var(--text-muted)]">
                        4 Layers
                      </span>
                    </div>

                    <h3 className="mt-4 text-xl font-extrabold tracking-tight text-[var(--text-primary)]">
                      {bp.label}
                    </h3>

                    <div className="relative mt-7 space-y-5 border-l-2 border-[#E4E4E2] pl-5">
                      {bp.layers.map((layer, idx) => (
                        <div key={layer.role} className="relative">
                          <span
                            aria-hidden="true"
                            className={`absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full ring-4 ring-white ${accents.dot}`}
                          />
                          <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                            0{idx + 1} &bull; {layer.role}
                          </div>
                          <div className="mt-1 text-sm font-bold text-[var(--text-primary)]">
                            {layer.tech}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 border-t border-[#E4E4E2] pt-4">
                    <Link
                      href={`/contact?topic=${bp.id}`}
                      className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]"
                    >
                      Scope this stack <span aria-hidden="true">&rarr;</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* LEGACY FAQ */}
      <FaqAccordionSection
        faq={{
          eyebrow: "TECHNOLOGY FAQ",
          heading: "Common questions about our stacks",
          description:
            "Answers on stack selection, cloud hosting, private LLMs, and repository ownership.",
          items: TECH_FAQS,
        }}
      />

      {/* LEGACY BOTTOM CTA */}
      <BottomCtaSection
        bottomCta={{
          heading: "Need help choosing the right stack?",
          description:
            "Share your latency, compliance, and team constraints. A senior architect will recommend a clean, pragmatic stack within one business day.",
          primaryCta: { label: "Scope Your Architecture", href: "/contact?topic=technologies" },
          secondaryCta: { label: "Explore Case Studies", href: "/portfolio" },
        }}
      />
    </>
  );
}
