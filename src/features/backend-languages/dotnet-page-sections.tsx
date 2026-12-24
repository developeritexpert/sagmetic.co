"use client";

import { useState, type ReactNode } from "react";
import {
  siApachekafka,
  siAvaloniaui,
  siBlazor,
  siDapr,
  siDocker,
  siDotnet,
  siElastic,
  siGraphql,
  siKubernetes,
  siLinux,
  siMongodb,
  siMonogame,
  siNuget,
  siOpentelemetry,
  siPostgresql,
  siPrometheus,
  siRabbitmq,
  siRedis,
  siRider,
  siSentry,
  siSwagger,
  siUnity,
} from "simple-icons";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { ServiceHeroSection, ServiceStatsBar } from "@/components/services/hero-and-stats";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { ServicePageData } from "@/components/services/service-page.types";

export const DOTNET_HERO: ServicePageData["hero"] = {
  badge: "C# 13 • .NET 9 • ENTERPRISE RUNTIME",
  titleSegments: [
    { text: "Production C# & .NET\n", tone: "default" },
    { text: "engineered for\n", tone: "default" },
    { text: "enterprise scale.", tone: "accent" },
  ],
  description:
    "We architect and modernize high-throughput ASP.NET Core APIs, Native AOT microservices, resilient data layers, and cloud-native platforms built on modern typed C#.",
  primaryCta: { label: "Scope a .NET Build", href: "/contact?topic=dotnet" },
  secondaryCta: { label: "Compare Runtimes", href: "#runtime" },
  highlights: [
    "Native AOT & Kestrel HTTP/3",
    "EF Core 9 + Dapper Hot Paths",
    "Linux Containers & Kubernetes",
  ],
  visual: {
    type: "tech-grid",
    tiles: [
      { label: "C#", short: "C#", iconSrc: "/icons-svg/csharp.svg" },
      { label: ".NET", short: ".NET", brandIcon: siDotnet },
      { label: "Blazor", short: "BLZ", brandIcon: siBlazor },
      { label: "Avalonia UI", short: "AVL", brandIcon: siAvaloniaui },
      { label: "Dapr", short: "DAPR", brandIcon: siDapr },
      { label: "MonoGame", short: "MG", brandIcon: siMonogame },
      { label: "Unity", short: "UNT", brandIcon: siUnity },
      { label: "NuGet", short: "NUG", brandIcon: siNuget },
      { label: "JetBrains Rider", short: "RDR", brandIcon: siRider },
      { label: "Azure", short: "AZ", iconSrc: "/icons-svg/azure.svg" },
      { label: "Swagger", short: "SWG", brandIcon: siSwagger },
      { label: "GraphQL", short: "GQL", brandIcon: siGraphql },
      { label: "PostgreSQL", short: "PG", brandIcon: siPostgresql },
      { label: "Redis", short: "RD", brandIcon: siRedis },
      { label: "MongoDB", short: "MDB", brandIcon: siMongodb },
      { label: "RabbitMQ", short: "RMQ", brandIcon: siRabbitmq },
      { label: "Kafka", short: "KFK", brandIcon: siApachekafka },
      { label: "OpenTelemetry", short: "OTEL", brandIcon: siOpentelemetry },
      { label: "Prometheus", short: "PROM", brandIcon: siPrometheus },
      { label: "Elasticsearch", short: "ES", brandIcon: siElastic },
      { label: "Sentry", short: "SNT", brandIcon: siSentry },
      { label: "Docker", short: "DK", brandIcon: siDocker },
      { label: "Kubernetes", short: "K8S", brandIcon: siKubernetes },
      { label: "Linux", short: "LNX", brandIcon: siLinux },
    ],
  },
};

const DOTNET_STATS: ServicePageData["stats"] = [
  { value: "<12ms", label: "COLD START", note: "Native AOT Containers" },
  { value: "99.99%", label: "AVAILABILITY", note: "Enterprise SLA Targets" },
  { value: "10x", label: "PERFORMANCE", note: "Throughput Gains vs Legacy" },
  { value: "0", label: "ALLOCATIONS", note: "GC Pause Stalls on Hot Paths" },
];

const DOTNET_FAQ: ServicePageData["faq"] = {
  eyebrow: "05 / FAQ",
  heading: "Common .NET questions.",
  description:
    "Answers on .NET Framework migrations, Native AOT vs JIT, EF Core + Dapper, and Semantic Kernel.",
  defaultOpenIndex: 0,
  items: [
    {
      question: "Can you migrate our legacy .NET Framework 4.x app to modern .NET on Linux?",
      paragraphs: [
        "Yes. We use YARP reverse-proxying and the strangler-fig pattern to migrate endpoints incrementally—so you can move to Linux containers and reduce cloud licensing bills with zero downtime.",
      ],
    },
    {
      question: "When should we use Native AOT instead of standard JIT + Dynamic PGO?",
      paragraphs: [
        "Choose Native AOT for serverless functions, CLI tools, and high-density microservices where sub-15ms cold starts and minimal RAM footprint matter most. Use JIT + Dynamic PGO for long-running monoliths that benefit from peak adaptive optimization.",
      ],
    },
    {
      question: "Do you combine EF Core and Dapper in the same solution?",
      paragraphs: [
        "Frequently. We use EF Core for schema migrations, transactional writes, and domain modeling, and drop down to Dapper for complex read-heavy reporting queries where raw SQL performance shines.",
      ],
    },
    {
      question: "Can you integrate Semantic Kernel or AI features into our .NET backend?",
      paragraphs: [
        "Yes. We build enterprise AI agents, RAG pipelines, and streaming LLM gateways natively in C# using Semantic Kernel, Microsoft.Extensions.AI, and pgvector/Qdrant.",
      ],
    },
  ],
};

const DOTNET_BOTTOM_CTA: ServicePageData["bottomCta"] = {
  heading: "Build faster, leaner .NET systems.",
  description:
    "Meet directly with our senior C# architects to scope a Native AOT microservice, legacy migration roadmap, or high-throughput API build.",
  primaryCta: { label: "Book Architecture Review", href: "/contact?topic=dotnet" },
  secondaryCta: { label: "Explore Architecture", href: "/technology-architecture" },
};

type RuntimeKey = "aot" | "jit";
type CodeTabKey = "minimal" | "efcore" | "worker";

const RUNTIME_MODES: Record<
  RuntimeKey,
  {
    title: string;
    desc: string;
    badge: string;
    startup: string;
    startupPct: string;
    startupNote: string;
    memory: string;
    memoryPct: string;
    memoryNote: string;
    size: string;
    sizePct: string;
    sizeNote: string;
    tput: string;
    tputPct: string;
    tputNote: string;
  }
> = {
  aot: {
    title: "Native AOT Compilation",
    desc: "Ahead-of-time machine code with zero JIT warmup—ideal for Kubernetes microservices, containers, and serverless APIs.",
    badge: "No Runtime JIT Required",
    startup: "11 ms",
    startupPct: "14%",
    startupNote: "Instant scale-to-zero container boot",
    memory: "28 MB",
    memoryPct: "24%",
    memoryNote: "Dense pod packing on Kubernetes",
    size: "18 MB",
    sizePct: "18%",
    sizeNote: "Chiseled distroless base image",
    tput: "92%",
    tputPct: "92%",
    tputNote: "Consistent predictable tail latency",
  },
  jit: {
    title: "JIT + Dynamic PGO",
    desc: "Tiered runtime compilation with profile-guided optimization—ideal for long-running enterprise APIs needing peak steady-state throughput.",
    badge: "Adaptive Hot-Path Tuning",
    startup: "190 ms",
    startupPct: "78%",
    startupNote: "Fast warmup with tiered compilation",
    memory: "86 MB",
    memoryPct: "74%",
    memoryNote: "Includes JIT compiler & metadata",
    size: "96 MB",
    sizePct: "78%",
    sizeNote: "Full .NET runtime container image",
    tput: "100%",
    tputPct: "100%",
    tputNote: "Maximum peak CPU-bound throughput",
  },
};

const KW = (text: string) => <span className="text-[#FF7B72]">{text}</span>;
const CALL = (text: string) => <span className="text-[#79C0FF]">{text}</span>;
const STR = (text: string) => <span className="text-[#A5D6FF]">{text}</span>;

const CSHARP_SAMPLES: Record<
  CodeTabKey,
  { label: string; status: string; throughput: string; raw: string; lines: ReactNode[] }
> = {
  minimal: {
    label: "Minimal API",
    status: "200 OK • Kestrel HTTP/3",
    throughput: "142,000 req/sec • p99: 4.1ms",
    raw: `var app = WebApplication.CreateSlimBuilder(args).Build();

app.MapPost("/v1/orders", async (
    OrderRequest req,
    IOrderService orders,
    CancellationToken ct) =>
{
    var result = await orders.ProcessAsync(req, ct);
    return TypedResults.Ok(result);
});

app.Run();`,
    lines: [
      <>
        {KW("var")} app = WebApplication.{CALL("CreateSlimBuilder")}(args).Build();
      </>,
      <>&nbsp;</>,
      <>
        app.{CALL("MapPost")}({STR('"/v1/orders"')}, {KW("async")} (
      </>,
      <>{"    OrderRequest req,"}</>,
      <>{"    IOrderService orders,"}</>,
      <>{"    CancellationToken ct) =>"}</>,
      <>{"{"}</>,
      <>
        {"    "}
        {KW("var")} result = {KW("await")} orders.{CALL("ProcessAsync")}(req, ct);
      </>,
      <>
        {"    "}
        {KW("return")} TypedResults.{CALL("Ok")}(result);
      </>,
      <>{"});"}</>,
      <>&nbsp;</>,
      <>
        app.{CALL("Run")}();
      </>,
    ],
  },
  efcore: {
    label: "EF Core",
    status: "SQL Compiled • No Tracking",
    throughput: "0.8ms DB round-trip",
    raw: `private static readonly Func<AppDb, Guid, Task<Invoice?>> GetById =
    EF.CompileAsyncQuery((AppDb db, Guid id) =>
        db.Invoices
          .AsNoTracking()
          .Include(i => i.LineItems)
          .FirstOrDefault(i => i.Id == id));

public Task<Invoice?> FindAsync(Guid id) => GetById(_db, id);`,
    lines: [
      <>
        {KW("private static readonly")} Func&lt;AppDb, Guid, Task&lt;Invoice?&gt;&gt; GetById =
      </>,
      <>
        {"    "}EF.{CALL("CompileAsyncQuery")}((AppDb db, Guid id) =&gt;
      </>,
      <>{"        db.Invoices"}</>,
      <>
        {"          ."}
        {CALL("AsNoTracking")}()
      </>,
      <>
        {"          ."}
        {CALL("Include")}(i =&gt; i.LineItems)
      </>,
      <>
        {"          ."}
        {CALL("FirstOrDefault")}(i =&gt; i.Id == id));
      </>,
      <>&nbsp;</>,
      <>
        {KW("public")} Task&lt;Invoice?&gt; {CALL("FindAsync")}(Guid id) =&gt;{" "}
        {CALL("GetById")}(_db, id);
      </>,
    ],
  },
  worker: {
    label: "Background Worker",
    status: "Channel<T> • Bounded Queue",
    throughput: "55,000 events/sec",
    raw: `public sealed class TelemetryWorker(
    ChannelReader<MetricEvent> reader,
    IMetricSink sink) : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken ct)
    {
        await foreach (var evt in reader.ReadAllAsync(ct))
        {
            await sink.WriteBatchAsync(evt, ct);
        }
    }
}`,
    lines: [
      <>
        {KW("public sealed class")} {CALL("TelemetryWorker")}(
      </>,
      <>{"    ChannelReader<MetricEvent> reader,"}</>,
      <>{"    IMetricSink sink) : BackgroundService"}</>,
      <>{"{"}</>,
      <>
        {"    "}
        {KW("protected override async")} Task {CALL("ExecuteAsync")}(CancellationToken ct)
      </>,
      <>{"    {"}</>,
      <>
        {"        "}
        {KW("await foreach")} ({KW("var")} evt {KW("in")} reader.{CALL("ReadAllAsync")}(ct))
      </>,
      <>{"        {"}</>,
      <>
        {"            "}
        {KW("await")} sink.{CALL("WriteBatchAsync")}(evt, ct);
      </>,
      <>{"        }"}</>,
      <>{"    }"}</>,
      <>{"}"}</>,
    ],
  },
};

export function DotnetPageSections() {
  const [runtimeMode, setRuntimeMode] = useState<RuntimeKey>("aot");
  const [codeTab, setCodeTab] = useState<CodeTabKey>("minimal");
  const [copied, setCopied] = useState(false);

  const m = RUNTIME_MODES[runtimeMode];
  const sample = CSHARP_SAMPLES[codeTab];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(sample.raw);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = sample.raw;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      } finally {
        document.body.removeChild(ta);
      }
    }
  };

  return (
    <>
      <ServiceHeroSection hero={DOTNET_HERO} />
      <ServiceStatsBar stats={DOTNET_STATS} />

      {/* SECTION 02 — INTERACTIVE RUNTIME MODE SWITCHER */}
      <section
        id="runtime"
        className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 lg:py-24"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(226,232,240,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(226,232,240,0.45) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      >
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="mb-3 flex items-center gap-3">
                <span className="font-mono text-[10.5px] font-semibold tracking-[.16em] text-[#DC2626] uppercase">
                  02 / Runtime Comparison
                </span>
                <span className="h-[2px] w-8 bg-[#DC2626]" aria-hidden="true" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
                JIT + Dynamic PGO vs. Native AOT.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
                We profile every workload to pick the optimal compilation model—balancing peak
                steady-state throughput against instant serverless cold starts.
              </p>
            </div>

            <div
              className="inline-flex shrink-0 gap-1 rounded-xl border border-[#E2E8F0] bg-white p-1"
              role="group"
              aria-label="Runtime Mode Switcher"
            >
              <button
                type="button"
                onClick={() => setRuntimeMode("aot")}
                className={`rounded-lg px-4 py-2 font-mono text-xs transition-colors ${
                  runtimeMode === "aot"
                    ? "bg-[#DC2626] font-semibold text-white"
                    : "font-medium text-[#475569] hover:text-[#0F172A]"
                }`}
              >
                Native AOT
              </button>
              <button
                type="button"
                onClick={() => setRuntimeMode("jit")}
                className={`rounded-lg px-4 py-2 font-mono text-xs transition-colors ${
                  runtimeMode === "jit"
                    ? "bg-[#0F172A] font-semibold text-white"
                    : "font-medium text-[#475569] hover:text-[#0F172A]"
                }`}
              >
                JIT + Dynamic PGO
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E8F0] pb-6">
              <div>
                <h3 className="text-2xl font-bold text-[#0F172A]">{m.title}</h3>
                <p className="mt-1 text-sm text-[#475569]">{m.desc}</p>
              </div>
              <span className="rounded-full border border-red-200 bg-[#FEF2F2] px-3 py-1 font-mono text-xs font-semibold text-[#DC2626]">
                {m.badge}
              </span>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-8 font-mono text-xs md:grid-cols-2">
              <div>
                <div className="mb-2 flex justify-between">
                  <span className="tracking-wider text-[#475569] uppercase">
                    Startup Time (Lower is better)
                  </span>
                  <span className="font-bold text-[#DC2626]">{m.startup}</span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded-full border border-[#E2E8F0] bg-[#F1F5F9]">
                  <div
                    className="h-full rounded-full bg-[#DC2626] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ width: m.startupPct }}
                  />
                </div>
                <div className="mt-1.5 text-[11px] text-[#475569]">{m.startupNote}</div>
              </div>

              <div>
                <div className="mb-2 flex justify-between">
                  <span className="tracking-wider text-[#475569] uppercase">
                    Memory Usage (Working Set)
                  </span>
                  <span className="font-bold text-[#DC2626]">{m.memory}</span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded-full border border-[#E2E8F0] bg-[#F1F5F9]">
                  <div
                    className="h-full rounded-full bg-[#DC2626] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ width: m.memoryPct }}
                  />
                </div>
                <div className="mt-1.5 text-[11px] text-[#475569]">{m.memoryNote}</div>
              </div>

              <div>
                <div className="mb-2 flex justify-between">
                  <span className="tracking-wider text-[#475569] uppercase">
                    Container Image Size
                  </span>
                  <span className="font-bold text-[#0F172A]">{m.size}</span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded-full border border-[#E2E8F0] bg-[#F1F5F9]">
                  <div
                    className="h-full rounded-full bg-[#0F172A] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ width: m.sizePct }}
                  />
                </div>
                <div className="mt-1.5 text-[11px] text-[#475569]">{m.sizeNote}</div>
              </div>

              <div>
                <div className="mb-2 flex justify-between">
                  <span className="tracking-wider text-[#475569] uppercase">
                    Peak Throughput Index
                  </span>
                  <span className="font-bold text-[#0F172A]">{m.tput}</span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded-full border border-[#E2E8F0] bg-[#F1F5F9]">
                  <div
                    className="h-full rounded-full bg-[#0F172A] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ width: m.tputPct }}
                  />
                </div>
                <div className="mt-1.5 text-[11px] text-[#475569]">{m.tputNote}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03 — ENTERPRISE STACK MATRIX + C# CODE CARD */}
      <section id="stack" className="border-b border-[#E2E8F0] bg-white py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="font-mono text-[10.5px] font-semibold tracking-[.16em] text-[#DC2626] uppercase">
                03 / Enterprise Stack
              </span>
              <span className="h-[2px] w-8 bg-[#DC2626]" aria-hidden="true" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
              Battle-tested .NET architecture layers.
            </h2>
            <p className="mt-3 text-sm text-[#475569] sm:text-base">
              Standardized on modern, cross-platform libraries with strong typing, high throughput,
              and minimal operational overhead.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* Card 1 */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] border-t-4 border-t-[#DC2626] bg-[#F8FAFC] p-7">
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-[#DC2626] uppercase">
                    Web &amp; APIs
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#DC2626]" />
                </div>
                <h3 className="text-2xl font-bold text-[#0F172A]">ASP.NET Core &amp; Minimal APIs</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                  Ultra-fast Kestrel endpoints with source-generated JSON serialization, OpenAPI
                  specs, and zero-overhead middleware.
                </p>
                <ul className="mt-6 space-y-2.5 text-sm text-[#0F172A]">
                  <li className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#DC2626]" /> HTTP/3,
                    SignalR &amp; gRPC services
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#DC2626]" /> Built-in
                    rate limiting &amp; output caching
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#DC2626]" /> OAuth 2.0,
                    OIDC &amp; Entra ID auth
                  </li>
                </ul>
              </div>
              <div className="mt-7 flex justify-between border-t border-[#E2E8F0] pt-4 font-mono text-xs text-[#475569]">
                <span>Server</span>
                <span className="font-semibold text-[#0F172A]">Kestrel + YARP</span>
              </div>
            </div>

            {/* Card 2 */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-7">
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-[#475569] uppercase">
                    Persistence
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#0F172A]" />
                </div>
                <h3 className="text-2xl font-bold text-[#0F172A]">EF Core &amp; Dapper Data Layer</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                  Hybrid persistence pairing EF Core’s safe migrations and compiled queries with
                  Dapper micro-ORM speed on hot paths.
                </p>
                <ul className="mt-6 space-y-2.5 text-sm text-[#0F172A]">
                  <li className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#DC2626]" /> PostgreSQL,
                    SQL Server &amp; Redis
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#DC2626]" /> Outbox
                    pattern &amp; idempotent writes
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#DC2626]" />{" "}
                    Read-replica routing &amp; pooling
                  </li>
                </ul>
              </div>
              <div className="mt-7 flex justify-between border-t border-[#E2E8F0] pt-4 font-mono text-xs text-[#475569]">
                <span>ORM</span>
                <span className="font-semibold text-[#0F172A]">EF Core 9 + Dapper</span>
              </div>
            </div>

            {/* Card 3 */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-7">
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-[#475569] uppercase">
                    Unified UI
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#DC2626]" />
                </div>
                <h3 className="text-2xl font-bold text-[#0F172A]">Blazor &amp; .NET MAUI</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                  Full-stack C# interactive web portals and cross-platform native desktop/mobile apps
                  sharing validation and DTOs.
                </p>
                <ul className="mt-6 space-y-2.5 text-sm text-[#0F172A]">
                  <li className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#DC2626]" /> Blazor
                    Server + WebAssembly auto mode
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#DC2626]" /> Shared domain
                    contracts end-to-end
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#DC2626]" /> Enterprise
                    internal ops dashboards
                  </li>
                </ul>
              </div>
              <div className="mt-7 flex justify-between border-t border-[#E2E8F0] pt-4 font-mono text-xs text-[#475569]">
                <span>Targets</span>
                <span className="font-semibold text-[#0F172A]">Web, Windows, macOS, iOS</span>
              </div>
            </div>
          </div>

          {/* Interactive C# Code Card */}
          <div className="mt-12 overflow-hidden rounded-2xl border border-slate-800 bg-[#0F172A] shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-[#111C33] px-4 py-3">
              <div className="flex flex-wrap items-center gap-1" role="tablist" aria-label="C# Code Examples">
                {(Object.keys(CSHARP_SAMPLES) as CodeTabKey[]).map((key) => {
                  const active = codeTab === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setCodeTab(key)}
                      className={`rounded-md px-3 py-1.5 font-mono text-[11px] transition-colors ${
                        active
                          ? "bg-[#DC2626] font-semibold text-white"
                          : "font-medium text-slate-400 hover:text-white"
                      }`}
                    >
                      {CSHARP_SAMPLES[key].label}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="rounded-md bg-slate-800 px-3 py-1.5 font-mono text-[11px] text-slate-300 transition-colors hover:bg-[#DC2626] hover:text-white"
              >
                {copied ? "Copied!" : "Copy Code"}
              </button>
            </div>

            <div className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-slate-200 sm:text-[13px]">
              <table className="w-full border-collapse">
                <tbody>
                  {sample.lines.map((line, index) => (
                    <tr key={index}>
                      <td className="w-8 pr-4 text-right text-slate-600 select-none">
                        {index + 1}
                      </td>
                      <td className="whitespace-pre">{line}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 bg-[#0B1221] px-5 py-3.5 font-mono text-[11px]">
              <span className="flex items-center gap-2 text-slate-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span>{sample.status}</span>
              </span>
              <span className="font-semibold text-[#F87171]">{sample.throughput}</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04 — MODERNIZATION & CLOUD GRID */}
      <section id="modernize" className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="font-mono text-[10.5px] font-semibold tracking-[.16em] text-[#DC2626] uppercase">
                04 / Modernization &amp; Cloud
              </span>
              <span className="h-[2px] w-8 bg-[#DC2626]" aria-hidden="true" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
              Upgrade legacy systems without downtime.
            </h2>
          </div>

          <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white md:grid-cols-2">
            <div className="border-b border-[#E2E8F0] p-7 transition-colors hover:bg-[#F8FAFC]/60 sm:p-9 md:border-r">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#DC2626]">01</span>
                <span className="rounded border border-red-200 bg-[#FEF2F2] px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#DC2626] uppercase">
                  Zero Rewrite
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#0F172A]">
                Framework to Modern .NET Migration
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Incremental strangler-fig migrations from .NET Framework 4.x, WCF, and WebForms to
                cross-platform .NET 9 on Linux—slashing Windows licensing costs.
              </p>
            </div>

            <div className="border-b border-[#E2E8F0] p-7 transition-colors hover:bg-[#F8FAFC]/60 sm:p-9">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#DC2626]">02</span>
                <span className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-[#475569] uppercase">
                  Distributed
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#0F172A]">
                gRPC &amp; Event-Driven Microservices
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                High-throughput internal RPC services paired with MassTransit, RabbitMQ, or Azure
                Service Bus for resilient asynchronous workflows.
              </p>
            </div>

            <div className="border-b border-[#E2E8F0] p-7 transition-colors hover:bg-[#F8FAFC]/60 sm:p-9 md:border-r md:border-b-0">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#DC2626]">03</span>
                <span className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-[#475569] uppercase">
                  Cloud-Native
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#0F172A]">
                Kubernetes &amp; Cloud-Native Containers
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Chiseled distroless Docker images, Helm charts, .NET Aspire local orchestration, and
                autoscaling deployments across AKS, EKS, and GKE.
              </p>
            </div>

            <div className="p-7 transition-colors hover:bg-[#F8FAFC]/60 sm:p-9">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#DC2626]">04</span>
                <span className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-[#475569] uppercase">
                  Compliance
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#0F172A]">
                OpenTelemetry &amp; Security Auditing
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                End-to-end distributed tracing, Serilog structured logs, Prometheus metrics, and
                automated SAST/dependency auditing built into CI/CD.
              </p>
            </div>
          </div>
        </div>
      </section>

      <FaqAccordionSection faq={DOTNET_FAQ} variant="split" />
      <BottomCtaSection bottomCta={DOTNET_BOTTOM_CTA} />
    </>
  );
}
