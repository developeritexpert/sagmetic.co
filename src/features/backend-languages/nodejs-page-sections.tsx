"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { ServicePageData } from "@/components/services/service-page.types";

type ArchId = "fastify" | "nestjs" | "workers";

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

const ARCH_DATA: Record<
  ArchId,
  {
    label: string;
    json: string;
    jsonPct: string;
    cold: string;
    coldPct: string;
    mem: string;
    memPct: string;
    struct: string;
    structPct: string;
    recTitle: string;
    recDesc: string;
    file: string;
    raw: string;
    lines: CodeLine[];
  }
> = {
  fastify: {
    label: "Fastify (Schema-First)",
    json: "96% (~45k req/s)",
    jsonPct: "96%",
    cold: "94% (~140 ms)",
    coldPct: "94%",
    mem: "92% (~48 MB)",
    memPct: "92%",
    struct: "78% Plugin-Based",
    structPct: "78%",
    recTitle: "Fastify (Schema-First APIs)",
    recDesc:
      "Ideal for latency-critical microservices, public API gateways, and high-throughput JSON endpoints where compiled schema serialization (fast-json-stringify) cuts CPU cost in half.",
    file: "server.fastify.ts",
    raw: `import Fastify from 'fastify';
import { z } from 'zod';

const app = Fastify({ logger: true });

app.post('/v1/orders', async (req, reply) => {
  const body = z.object({ sku: z.string(), qty: z.number() }).parse(req.body);
  return reply.code(201).send({ ok: true, sku: body.sku, latency: '1.2ms' });
});

await app.listen({ port: 3000, host: '0.0.0.0' });`,
    lines: [
      {
        num: 1,
        content: (
          <>
            <KW>import</KW> Fastify <KW>from</KW> <STR>{"'fastify'"}</STR>;
          </>
        ),
      },
      {
        num: 2,
        content: (
          <>
            <KW>import</KW> {"{ z }"} <KW>from</KW> <STR>{"'zod'"}</STR>;
          </>
        ),
      },
      { num: 3, content: "\u00A0" },
      {
        num: 4,
        content: (
          <>
            <KW>const</KW> app = <FN>Fastify</FN>({"{"} logger: <TY>true</TY>{" "}
            {"}"});
          </>
        ),
      },
      { num: 5, content: "\u00A0" },
      {
        num: 6,
        content: (
          <>
            app.<FN>post</FN>(<STR>{"'/v1/orders'"}</STR>, <KW>async</KW> (req,
            reply) =&gt; {"{"}
          </>
        ),
      },
      {
        num: 7,
        content: (
          <>
            {"  "}
            <KW>const</KW> body = z.<FN>object</FN>({"{"} sku: z.
            <FN>string</FN>(), qty: z.<FN>number</FN>() {"}"}).<FN>parse</FN>
            (req.body);
          </>
        ),
      },
      {
        num: 8,
        content: (
          <>
            {"  "}
            <KW>return</KW> reply.<FN>code</FN>(<TY>201</TY>).<FN>send</FN>(
            {"{"} ok: <TY>true</TY>, sku: body.sku, latency:{" "}
            <STR>{"'1.2ms'"}</STR> {"}"});
          </>
        ),
      },
      { num: 9, content: "});" },
      { num: 10, content: "\u00A0" },
      {
        num: 11,
        content: (
          <>
            <KW>await</KW> app.<FN>listen</FN>({"{"} port: <TY>3000</TY>, host:{" "}
            <STR>{"'0.0.0.0'"}</STR> {"}"});
          </>
        ),
      },
    ],
  },
  nestjs: {
    label: "NestJS (Enterprise Modular)",
    json: "86% (~32k req/s)",
    jsonPct: "86%",
    cold: "76% (~420 ms)",
    coldPct: "76%",
    mem: "78% (~78 MB)",
    memPct: "78%",
    struct: "98% DI + Modules",
    structPct: "98%",
    recTitle: "NestJS (Enterprise Modular)",
    recDesc:
      "Best for large multi-squad engineering orgs requiring strict dependency injection, clean domain boundaries, OpenAPI generation, and swappable Fastify/Express adapters.",
    file: "orders.controller.ts",
    raw: `import { Controller, Post, Body } from '@nestjs/common';
import { OrdersService } from './orders.service';

@Controller('v1/orders')
export class OrdersController {
  constructor(private readonly orders: OrdersService) {}

  @Post()
  create(@Body() dto: CreateOrderDto) {
    return this.orders.processIdempotent(dto);
  }
}`,
    lines: [
      {
        num: 1,
        content: (
          <>
            <KW>import</KW> {"{ Controller, Post, Body }"} <KW>from</KW>{" "}
            <STR>{"'@nestjs/common'"}</STR>;
          </>
        ),
      },
      {
        num: 2,
        content: (
          <>
            <KW>import</KW> {"{ OrdersService }"} <KW>from</KW>{" "}
            <STR>{"'./orders.service'"}</STR>;
          </>
        ),
      },
      { num: 3, content: "\u00A0" },
      {
        num: 4,
        content: (
          <>
            <KW>@Controller</KW>(<STR>{"'v1/orders'"}</STR>)
          </>
        ),
      },
      {
        num: 5,
        content: (
          <>
            <KW>export class</KW> <FN>OrdersController</FN> {"{"}
          </>
        ),
      },
      {
        num: 6,
        content: (
          <>
            {"  "}
            <KW>constructor</KW>(<KW>private readonly</KW> orders: OrdersService)
            {" {}"}
          </>
        ),
      },
      { num: 7, content: "\u00A0" },
      {
        num: 8,
        content: (
          <>
            {"  "}
            <KW>@Post</KW>()
          </>
        ),
      },
      {
        num: 9,
        content: (
          <>
            {"  "}
            <FN>create</FN>(<KW>@Body</KW>() dto: CreateOrderDto) {"{"}
          </>
        ),
      },
      {
        num: 10,
        content: (
          <>
            {"    "}
            <KW>return</KW> <KW>this</KW>.orders.<FN>processIdempotent</FN>
            (dto);
          </>
        ),
      },
      { num: 11, content: "  }" },
      { num: 12, content: "}" },
    ],
  },
  workers: {
    label: "Worker Threads & Streams",
    json: "98% Multi-Core",
    jsonPct: "98%",
    cold: "88% Pre-Warmed",
    coldPct: "88%",
    mem: "94% Streamed O(1)",
    memPct: "94%",
    struct: "86% Isolated Pool",
    structPct: "86%",
    recTitle: "Worker Threads & Node.js Streams",
    recDesc:
      "Essential when processing multi-GB CSV/JSON files, crypto hashing, or CPU-heavy transforms—keeping the main HTTP event loop at <2ms lag at all times.",
    file: "pool.worker.ts",
    raw: `import Piscina from 'piscina';
import { pipeline } from 'node:stream/promises';

const pool = new Piscina({
  filename: new URL('./hash-worker.js', import.meta.url).href,
  maxThreads: 4,
});

export async function processBatch(payload: Buffer) {
  return pool.run(payload);
}`,
    lines: [
      {
        num: 1,
        content: (
          <>
            <KW>import</KW> Piscina <KW>from</KW> <STR>{"'piscina'"}</STR>;
          </>
        ),
      },
      {
        num: 2,
        content: (
          <>
            <KW>import</KW> {"{ pipeline }"} <KW>from</KW>{" "}
            <STR>{"'node:stream/promises'"}</STR>;
          </>
        ),
      },
      { num: 3, content: "\u00A0" },
      {
        num: 4,
        content: (
          <>
            <KW>const</KW> pool = <KW>new</KW> <FN>Piscina</FN>({"{"}
          </>
        ),
      },
      {
        num: 5,
        content: (
          <>
            {"  "}filename: <KW>new</KW> <FN>URL</FN>(
            <STR>{"'./hash-worker.js'"}</STR>, <KW>import.meta.url</KW>).href,
          </>
        ),
      },
      {
        num: 6,
        content: (
          <>
            {"  "}maxThreads: <TY>4</TY>,
          </>
        ),
      },
      { num: 7, content: "});" },
      { num: 8, content: "\u00A0" },
      {
        num: 9,
        content: (
          <>
            <KW>export async function</KW> <FN>processBatch</FN>(payload:
            Buffer) {"{"}
          </>
        ),
      },
      {
        num: 10,
        content: (
          <>
            {"  "}
            <KW>return</KW> pool.<FN>run</FN>(payload);
          </>
        ),
      },
      { num: 11, content: "}" },
    ],
  },
};

const LOOP_PHASES = [
  {
    id: "timers",
    title: "Timers",
    sub: "setTimeout / Interval",
    badge: "Phase 01",
    msg: "[tick] setTimeout(cb, 0) flushed (12 callbacks)",
    lag: "0.6 ms",
    handles: "240",
    rps: "22,400/s",
    heap: "68.5 MB",
  },
  {
    id: "pending",
    title: "Pending I/O",
    sub: "TCP / System Errors",
    badge: "Phase 02",
    msg: "[tick] TCP ack & DNS callbacks drained",
    lag: "0.8 ms",
    handles: "412",
    rps: "31,900/s",
    heap: "71.2 MB",
  },
  {
    id: "poll",
    title: "Poll",
    sub: "HTTP & Socket I/O",
    badge: "Phase 03",
    msg: "[tick] Epoll/kqueue: 1,240 HTTP sockets readable",
    lag: "1.3 ms",
    handles: "1,240",
    rps: "45,100/s",
    heap: "76.8 MB",
  },
  {
    id: "check",
    title: "Check",
    sub: "setImmediate() queue",
    badge: "Phase 04",
    msg: "[tick] setImmediate() post-I/O hooks executed",
    lag: "0.7 ms",
    handles: "520",
    rps: "36,400/s",
    heap: "70.4 MB",
  },
  {
    id: "close",
    title: "Close Callbacks",
    sub: "socket.on('close')",
    badge: "Phase 05",
    msg: '[tick] socket.on("close") cleaned up gracefully',
    lag: "0.4 ms",
    handles: "128",
    rps: "14,200/s",
    heap: "64.2 MB",
  },
  {
    id: "libuv",
    title: "libuv Thread Pool",
    sub: "fs / dns / crypto (4×)",
    badge: "Async Pool",
    isAsyncPool: true,
    msg: "[pool] Offloaded bcrypt/fs.readFile to 4 worker threads",
    lag: "1.1 ms",
    handles: "1,180",
    rps: "44,800/s",
    heap: "75.1 MB",
  },
];

const BURST_SEQUENCE = ["timers", "pending", "poll", "libuv", "check", "close"];

const NODE_STATS: ServicePageData["stats"] = [
  {
    value: "Node.js 22 LTS",
    label: "Runtime Baseline",
    note: "V8 Engine & Native Fetch.",
  },
  {
    value: "~45k req/s",
    label: "Peak Throughput",
    note: "Fastify JSON Benchmark.",
  },
  {
    value: "<2ms lag",
    label: "Event Loop",
    note: "p99 Scheduling Delay.",
  },
  {
    value: "99.99%",
    label: "Production SLA",
    note: "Zero-Downtime Deploys.",
  },
];

const NODE_STACK_CARDS = [
  {
    eyebrow: "EDGE & CORE",
    badge: "Most Deployed",
    featured: true,
    title: "API & Real-Time Gateways",
    description:
      "Schema-validated REST, end-to-end typed RPC, federated GraphQL, and bi-directional WebSocket rooms scaling horizontally across pods.",
    tags: ["Fastify", "NestJS", "tRPC", "GraphQL", "Socket.io"],
    metrics: [
      { label: "Concurrency Capability", value: "97%", accent: true },
      { label: "Type Safety (Zod/OpenAPI)", value: "99%", accent: false },
    ],
    footerLabel: "Protocols",
    footerValue: "HTTP/2 · WS · gRPC",
  },
  {
    eyebrow: "ASYNC WORKFLOWS",
    badge: "Fault-Tolerant",
    featured: false,
    title: "Queues & Event Brokers",
    description:
      "Durable background jobs, exponential retry policies, dead-letter inspection, and high-throughput streaming consumers decoupled from HTTP traffic.",
    tags: ["BullMQ", "Redis Streams", "Apache Kafka", "RabbitMQ", "Idempotent"],
    metrics: [
      { label: "Delivery Reliability", value: "99%", accent: false },
      { label: "Burst Absorption", value: "96%", accent: true },
    ],
    footerLabel: "Guarantees",
    footerValue: "At-Least-Once + DLQ",
  },
  {
    eyebrow: "PERSISTENCE",
    badge: "Pooled",
    featured: false,
    title: "Data Layer & Caching",
    description:
      "Relational integrity with zero-overhead SQL query builders, multi-tier Redis caching, and PgBouncer pooling so spikes never exhaust connections.",
    tags: ["PostgreSQL", "Drizzle ORM", "Prisma", "Redis Cluster", "PgBouncer"],
    metrics: [
      { label: "Query Speed", value: "95%", accent: true },
      { label: "Connection Resilience", value: "98%", accent: false },
    ],
    footerLabel: "Migrations",
    footerValue: "Expand-and-Contract",
  },
];

const SCALE_ITEMS = [
  {
    num: "01",
    badge: "Multi-Core",
    highlight: true,
    title: "Zero-Downtime Clustering & Worker Threads",
    description:
      "Offload CPU-bound parsing, compression, crypto, and PDF/image workloads into dedicated Worker Threads or Piscina pools so the main event loop stays completely responsive.",
  },
  {
    num: "02",
    badge: "V8 Diagnostics",
    highlight: false,
    title: "Memory Leak & CPU Profiling",
    description:
      "Systematic V8 heap snapshots, clinic.js flamegraphs, and garbage-collection pause tuning to eliminate slow memory creep and sudden OOM restarts.",
  },
  {
    num: "03",
    badge: "Telemetry",
    highlight: false,
    title: "Observability & Structured Logging",
    description:
      "End-to-end OpenTelemetry distributed traces, ultra-low-overhead Pino JSON logs with trace IDs, and Prometheus RED metrics (Rate, Errors, Duration) across every service.",
  },
  {
    num: "04",
    badge: "Cloud-Native",
    highlight: false,
    title: "Containers & Kubernetes Ops",
    description:
      "Slim multi-stage Alpine Dockerfiles, graceful SIGTERM connection draining, readiness/liveness probes, and Horizontal Pod Autoscaling (HPA) tuned to event-loop lag.",
  },
];

const NODE_FAQ: ServicePageData["faq"] = {
  eyebrow: "05 / FAQ",
  heading: "Common Node.js & systems questions",
  description:
    "Language trade-offs, event-loop tuning, Express-to-Fastify migrations, and TypeScript tooling.",
  defaultOpenIndex: 0,
  items: [
    {
      question: "When should we choose Node.js over Go or Python?",
      paragraphs: [
        "Node.js excels for I/O-bound APIs, real-time WebSockets, BFF layers, and full-stack TypeScript teams sharing schemas with React/Next.js. We recommend Python for heavy ML/data-science workloads and Go for low-level network proxies or compute-intensive daemons.",
      ],
    },
    {
      question:
        "How do you keep the Node.js event loop unblocked under load?",
      paragraphs: [
        "We enforce strict async I/O, avoid synchronous fs/crypto calls, use streaming parsers instead of buffering large payloads in RAM, compile JSON schemas with Fastify, and offload CPU-heavy jobs to Worker Threads or BullMQ queues.",
      ],
    },
    {
      question:
        "Can you migrate our legacy Express.js app to Fastify or NestJS?",
      paragraphs: [
        "Yes. We use incremental strangler-fig migrations—introducing schema validation (Zod/TypeBox), structured Pino logging, and automated contract tests route-by-route so you gain throughput and type safety with zero downtime.",
      ],
    },
    {
      question:
        "What TypeScript compilation and tooling stack do you standardize on?",
      paragraphs: [
        "We use strict tsconfig.json with ESM modules, fast builds via tsc / tsup (or native Node 22 type-stripping in scripts), Vitest for unit/integration tests, pnpm workspaces, and automated ESLint/Prettier CI checks.",
      ],
    },
  ],
};

const NODE_BOTTOM_CTA: ServicePageData["bottomCta"] = {
  heading: "Ready to scale your Node.js backend?",
  description:
    "Meet directly with our senior Node.js systems engineers to scope your Fastify microservice, NestJS platform, or zero-downtime Express migration.",
  primaryCta: { label: "Scope a Node.js Build", href: "/contact?topic=nodejs" },
  secondaryCta: { label: "View Engineering Services", href: "/services" },
};

export function NodeJsPageSections() {
  const [activePhase, setActivePhase] = useState<string | null>(null);
  const [tickCount, setTickCount] = useState(0);
  const [statusBadge, setStatusBadge] = useState("Idle · Tick 0");
  const [lag, setLag] = useState("0.4 ms");
  const [handles, setHandles] = useState("128");
  const [rps, setRps] = useState("14,200/s");
  const [heap, setHeap] = useState("64.2 MB");
  const [logs, setLogs] = useState<{ text: string; highlight: boolean }[]>([
    {
      text: '// Click "Simulate Request Burst" to trace async ticks...',
      highlight: false,
    },
  ]);
  const [isBursting, setIsBursting] = useState(false);
  const timersRef = useRef<number[]>([]);

  const [arch, setArch] = useState<ArchId>("fastify");
  const [copied, setCopied] = useState(false);

  const currentArch = ARCH_DATA[arch];

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handleSimulateBurst = () => {
    if (isBursting) return;
    setIsBursting(true);
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];

    setLogs([
      {
        text: "> Burst triggered: 1,240 concurrent HTTP requests",
        highlight: true,
      },
    ]);

    const baseTick = tickCount;
    BURST_SEQUENCE.forEach((phaseId, index) => {
      const phase = LOOP_PHASES.find((p) => p.id === phaseId);
      if (!phase) return;

      const t = window.setTimeout(() => {
        const nextTick = baseTick + index + 1;
        setActivePhase(phase.id);
        setTickCount(nextTick);
        setStatusBadge(`${phase.title} · Tick ${nextTick}`);
        setLag(phase.lag);
        setHandles(phase.handles);
        setRps(phase.rps);
        setHeap(phase.heap);
        setLogs((prev) => [...prev, { text: phase.msg, highlight: false }]);

        if (index === BURST_SEQUENCE.length - 1) {
          const doneTimer = window.setTimeout(() => {
            setLogs((prev) => [
              ...prev,
              {
                text: "> Event loop drained cleanly. Peak lag: 1.3ms (<2ms SLA)",
                highlight: true,
              },
            ]);
            setStatusBadge(`Healthy · Tick ${nextTick}`);
            setIsBursting(false);
          }, 340);
          timersRef.current.push(doneTimer);
        }
      }, index * 380);
      timersRef.current.push(t);
    });
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentArch.raw);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const [cmdCopied, setCmdCopied] = useState(false);

  const handleCopyCmd = async () => {
    try {
      await navigator.clipboard.writeText("npx tsx src/server.ts");
      setCmdCopied(true);
      window.setTimeout(() => setCmdCopied(false), 1800);
    } catch {
      setCmdCopied(false);
    }
  };

  return (
    <>
      {/* SECTION 01 — SPLIT HERO + NODE.JS ARCHITECTURE VISUAL (#overview) */}
      <section
        id="overview"
        className="relative overflow-hidden border-b border-[#E4E4E2] bg-[#FAF9F7]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 75% 55% at 50% -10%, rgba(220, 38, 38, 0.14), transparent 70%), radial-gradient(circle at 12% 85%, rgba(220, 38, 38, 0.06), transparent 45%), radial-gradient(circle at 88% 80%, rgba(9, 9, 11, 0.04), transparent 45%), linear-gradient(to right, rgba(228, 228, 226, 0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(228, 228, 226, 0.5) 1px, transparent 1px)",
            backgroundSize: "100% 100%, 100% 100%, 100% 100%, 36px 36px, 36px 36px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent"
        />

        <div className="relative z-10 mx-auto w-[min(1160px,calc(100%-48px))] pt-4 pb-12 max-[560px]:w-[calc(100%-32px)] lg:pt-6 lg:pb-14">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            {/* Left Column */}
            <div className="relative z-10 lg:col-span-7">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--border-light)] bg-white px-3 py-1 font-mono text-[10px] font-medium tracking-[.04em] text-[var(--text-muted)]">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                  aria-hidden="true"
                />
                <span>Node.js 22 LTS · TypeScript &amp; libuv Runtime</span>
              </div>

              <h1 className="text-4xl font-extrabold leading-[1.06] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[50px]">
                Scalable Node.js APIs
                <br />
                with <span className="text-[var(--accent)]">zero lag</span>.
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">
                Sagmetic Infotech builds low-latency microservices, real-time
                WebSocket gateways, and event-driven backends with strict
                TypeScript and libuv—keeping your event loop lean under heavy
                load.
              </p>

              <ul className="mt-5 space-y-2 text-sm font-medium text-[var(--text-primary)]">
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                  <span>High-Throughput REST &amp; GraphQL APIs</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                  <span>Real-Time WebSockets &amp; Streaming</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                  <span>Event-Driven Queues &amp; Worker Pools</span>
                </li>
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact?topic=nodejs"
                  className="inline-flex min-h-10 items-center justify-center rounded-[6px] bg-[var(--accent)] px-5 text-[12.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
                >
                  Start Architecture Review &rarr;
                </Link>
                <a
                  href="#runtime"
                  className="inline-flex min-h-10 items-center justify-center rounded-[6px] border border-[var(--border-light)] bg-white px-5 text-[12.5px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)]"
                >
                  Explore Event Loop
                </a>
              </div>
            </div>

            {/* Right Column: Node.js 3D Visual */}
            <div className="relative lg:col-span-5">
              <div className="relative mx-auto w-full max-w-[680px] lg:-ml-16 lg:-mr-12">
                <img
                  src="/fameworks/nodejs.webp"
                  alt="Node.js event-driven microservices and distributed cube architecture"
                  className="h-auto w-full select-none object-contain mix-blend-multiply lg:scale-115"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <ServiceStatsBar stats={NODE_STATS} />

      {/* SECTION 02 — INTERACTIVE ARCHITECTURE CHOICE (#runtime) */}
      <section
        id="runtime"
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
                02 / ARCHITECTURE CHOICE
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Right abstraction for your throughput.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Toggle between our three primary Node.js patterns to compare
                JSON throughput, cold-start speed, memory efficiency, and
                enterprise structure.
              </p>
            </div>

            <div
              className="inline-flex shrink-0 flex-wrap gap-1 rounded-full border border-[#E4E4E2] bg-white p-1"
              role="group"
              aria-label="Node.js Architecture Switcher"
            >
              {(Object.keys(ARCH_DATA) as ArchId[]).map((key) => {
                const active = arch === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setArch(key)}
                    className={`rounded-full px-3.5 py-2 font-mono text-xs transition-colors ${
                      active
                        ? "bg-[var(--accent)] font-semibold text-white"
                        : "font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {ARCH_DATA[key].label}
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
                        JSON Throughput
                      </span>
                      <span className="font-bold text-[var(--accent)]">
                        {currentArch.json}
                      </span>
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                      <div
                        className="h-full rounded-full bg-[var(--accent)] transition-all duration-500 ease-out"
                        style={{ width: currentArch.jsonPct }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="mb-1.5 flex justify-between">
                      <span className="uppercase tracking-wider text-[var(--text-secondary)]">
                        Cold Start Speed
                      </span>
                      <span className="font-bold text-[var(--text-primary)]">
                        {currentArch.cold}
                      </span>
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                      <div
                        className="h-full rounded-full bg-[#09090B] transition-all duration-500 ease-out"
                        style={{ width: currentArch.coldPct }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="mb-1.5 flex justify-between">
                      <span className="uppercase tracking-wider text-[var(--text-secondary)]">
                        Memory Efficiency
                      </span>
                      <span className="font-bold text-[var(--accent)]">
                        {currentArch.mem}
                      </span>
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                      <div
                        className="h-full rounded-full bg-[var(--accent)] transition-all duration-500 ease-out"
                        style={{ width: currentArch.memPct }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="mb-1.5 flex justify-between">
                      <span className="uppercase tracking-wider text-[var(--text-secondary)]">
                        Enterprise Structure
                      </span>
                      <span className="font-bold text-[var(--text-primary)]">
                        {currentArch.struct}
                      </span>
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                      <div
                        className="h-full rounded-full bg-[#09090B] transition-all duration-500 ease-out"
                        style={{ width: currentArch.structPct }}
                      />
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-[#E4E4E2] bg-[#F8F8F7] p-5">
                  <div className="mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--accent)]">
                    When to choose this stack
                  </div>
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">
                    {currentArch.recTitle}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {currentArch.recDesc}
                  </p>
                </div>
              </div>

              <div className="overflow-hidden rounded-xl border border-zinc-800 bg-[#09090B] lg:col-span-6">
                <div className="flex items-center justify-between border-b border-zinc-800 bg-[#141416] px-4 py-3">
                  <span className="font-mono text-[11px] text-zinc-400">
                    {currentArch.file}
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
                  <div key={arch} className="space-y-0.5">
                    {currentArch.lines.map((line) => (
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

      {/* SECTION 03 — PRODUCTION STACK MATRIX (#stack) */}
      <section id="stack" className="border-b border-[#E4E4E2] bg-white py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              03 / PRODUCTION STACK
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Built for APIs, streams, and queues.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              A cohesive TypeScript backend ecosystem engineered for strict type
              safety, resilient message processing, and predictable database
              pooling.
            </p>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#E4E4E2] overflow-hidden rounded-2xl border border-[#E4E4E2] bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
            {NODE_STACK_CARDS.map((card) => (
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

      {/* SECTION 04 — SCALE & RELIABILITY GRID (#scale) */}
      <section id="scale" className="border-b border-[#E4E4E2] bg-[#F8F8F7] py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              04 / SCALE &amp; RELIABILITY
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Beyond hello world.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Production hardening for high-traffic Node.js services—protecting
              the event loop, memory heap, and tail latencies under real load.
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
        <FaqAccordionSection faq={NODE_FAQ} variant="split" />
      </div>
      <BottomCtaSection bottomCta={NODE_BOTTOM_CTA} />
    </>
  );
}
