"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { ServicePageData } from "@/components/services/service-page.types";

type ArchId = "rest" | "grpc" | "worker";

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
    conc: string;
    concPct: string;
    ser: string;
    serPct: string;
    mem: string;
    memPct: string;
    ops: string;
    opsPct: string;
    recTitle: string;
    recDesc: string;
    file: string;
    raw: string;
    lines: CodeLine[];
  }
> = {
  rest: {
    label: "Chi / Fiber (REST API)",
    conc: "96% (~85k req/s)",
    concPct: "96%",
    ser: "84% (JSON / fasthttp)",
    serPct: "84%",
    mem: "94% (~14 MB RSS)",
    memPct: "94%",
    ops: "98% (Single Binary)",
    opsPct: "98%",
    recTitle: "Chi / Fiber (REST & Edge APIs)",
    recDesc:
      "Ideal for public HTTP APIs, BFF gateways, webhooks, and OpenAPI-contracted services. Standard-library compatible routing with Chi or ultra-low-allocation endpoints with Fiber keeps latency flat under sudden traffic spikes.",
    file: "internal/http/router.go",
    raw: `package httpapi

import (
	"encoding/json"
	"net/http"
	"time"

	"github.com/go-chi/chi/v5"
	"github.com/go-chi/chi/v5/middleware"
)

func NewRouter() http.Handler {
	r := chi.NewRouter()
	r.Use(middleware.Recoverer, middleware.Timeout(5*time.Second))

	r.Get("/v1/health", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		_ = json.NewEncoder(w).Encode(map[string]any{
			"status": "ok",
			"go":     "1.24",
		})
	})
	return r
}`,
    lines: [
      {
        num: 1,
        content: (
          <>
            <KW>package</KW> httpapi
          </>
        ),
      },
      { num: 2, content: "\u00A0" },
      {
        num: 3,
        content: (
          <>
            <KW>import</KW> (
          </>
        ),
      },
      { num: 4, content: <STR>{'    "encoding/json"'}</STR> },
      { num: 5, content: <STR>{'    "net/http"'}</STR> },
      { num: 6, content: <STR>{'    "time"'}</STR> },
      { num: 7, content: "\u00A0" },
      { num: 8, content: <STR>{'    "github.com/go-chi/chi/v5"'}</STR> },
      {
        num: 9,
        content: <STR>{'    "github.com/go-chi/chi/v5/middleware"'}</STR>,
      },
      { num: 10, content: ")" },
      { num: 11, content: "\u00A0" },
      {
        num: 12,
        content: (
          <>
            <KW>func</KW> <FN>NewRouter</FN>() http.Handler {"{"}
          </>
        ),
      },
      {
        num: 13,
        content: (
          <>
            {"    "}r := chi.<FN>NewRouter</FN>()
          </>
        ),
      },
      {
        num: 14,
        content: (
          <>
            {"    "}r.<FN>Use</FN>(middleware.Recoverer, middleware.
            <FN>Timeout</FN>(<TY>5</TY>*time.Second))
          </>
        ),
      },
      { num: 15, content: "\u00A0" },
      {
        num: 16,
        content: (
          <>
            {"    "}r.<FN>Get</FN>(<STR>{'"/v1/health"'}</STR>,{" "}
            <KW>func</KW>(w http.ResponseWriter, r *http.Request) {"{"}
          </>
        ),
      },
      {
        num: 17,
        content: (
          <>
            {"        "}w.<FN>Header</FN>().<FN>Set</FN>(
            <STR>{'"Content-Type"'}</STR>, <STR>{'"application/json"'}</STR>)
          </>
        ),
      },
      {
        num: 18,
        content: (
          <>
            {"        "}_ = json.<FN>NewEncoder</FN>(w).<FN>Encode</FN>(
            <KW>map</KW>[<FN>string</FN>]<KW>any</KW>{"{"}
          </>
        ),
      },
      {
        num: 19,
        content: (
          <>
            {"            "}
            <STR>{'"status"'}</STR>: <STR>{'"ok"'}</STR>,
          </>
        ),
      },
      {
        num: 20,
        content: (
          <>
            {"            "}
            <STR>{'"go"'}</STR>: <STR>{'"1.24"'}</STR>,
          </>
        ),
      },
      { num: 21, content: "        })" },
      { num: 22, content: "    })" },
      {
        num: 23,
        content: (
          <>
            {"    "}
            <KW>return</KW> r
          </>
        ),
      },
      { num: 24, content: "}" },
    ],
  },
  grpc: {
    label: "gRPC + Protobuf",
    conc: "98% (~140k rpc/s)",
    concPct: "98%",
    ser: "99% (Protobuf Binary)",
    serPct: "99%",
    mem: "96% (~12 MB RSS)",
    memPct: "96%",
    ops: "88% (Schema-First)",
    opsPct: "88%",
    recTitle: "gRPC + Protobuf (Internal Service Mesh)",
    recDesc:
      "Best for service-to-service communication, bi-directional streaming, and polyglot microservice fleets. HTTP/2 multiplexing and strict Protobuf codegen eliminate payload bloat and runtime contract drift.",
    file: "internal/rpc/orders_server.go",
    raw: `package rpc

import (
	"context"

	pb "sagmetic.io/api/orders/v1"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"
)

type OrdersServer struct {
	pb.UnimplementedOrdersServiceServer
	store OrderStore
}

func (s *OrdersServer) GetOrder(ctx context.Context, req *pb.GetOrderRequest) (*pb.Order, error) {
	order, err := s.store.FindByID(ctx, req.GetId())
	if err != nil {
		return nil, status.Error(codes.NotFound, "order not found")
	}
	return order.ToProto(), nil
}`,
    lines: [
      {
        num: 1,
        content: (
          <>
            <KW>package</KW> rpc
          </>
        ),
      },
      { num: 2, content: "\u00A0" },
      {
        num: 3,
        content: (
          <>
            <KW>import</KW> (
          </>
        ),
      },
      { num: 4, content: <STR>{'    "context"'}</STR> },
      { num: 5, content: "\u00A0" },
      {
        num: 6,
        content: (
          <>
            {"    "}pb <STR>{'"sagmetic.io/api/orders/v1"'}</STR>
          </>
        ),
      },
      {
        num: 7,
        content: <STR>{'    "google.golang.org/grpc/codes"'}</STR>,
      },
      {
        num: 8,
        content: <STR>{'    "google.golang.org/grpc/status"'}</STR>,
      },
      { num: 9, content: ")" },
      { num: 10, content: "\u00A0" },
      {
        num: 11,
        content: (
          <>
            <KW>type</KW> OrdersServer <KW>struct</KW> {"{"}
          </>
        ),
      },
      { num: 12, content: "    pb.UnimplementedOrdersServiceServer" },
      { num: 13, content: "    store OrderStore" },
      { num: 14, content: "}" },
      { num: 15, content: "\u00A0" },
      {
        num: 16,
        content: (
          <>
            <KW>func</KW> (s *OrdersServer) <FN>GetOrder</FN>(ctx
            context.Context, req *pb.GetOrderRequest) (*pb.Order,{" "}
            <FN>error</FN>) {"{"}
          </>
        ),
      },
      {
        num: 17,
        content: (
          <>
            {"    "}order, err := s.store.<FN>FindByID</FN>(ctx, req.
            <FN>GetId</FN>())
          </>
        ),
      },
      {
        num: 18,
        content: (
          <>
            {"    "}
            <KW>if</KW> err != <TY>nil</TY> {"{"}
          </>
        ),
      },
      {
        num: 19,
        content: (
          <>
            {"        "}
            <KW>return</KW> <TY>nil</TY>, status.<FN>Error</FN>(codes.NotFound,{" "}
            <STR>{'"order not found"'}</STR>)
          </>
        ),
      },
      { num: 20, content: "    }" },
      {
        num: 21,
        content: (
          <>
            {"    "}
            <KW>return</KW> order.<FN>ToProto</FN>(), <TY>nil</TY>
          </>
        ),
      },
      { num: 22, content: "}" },
    ],
  },
  worker: {
    label: "Worker Pool + Kafka",
    conc: "99% (Bounded Pools)",
    concPct: "99%",
    ser: "92% (Zero-Copy Bytes)",
    serPct: "92%",
    mem: "95% (Backpressure)",
    memPct: "95%",
    ops: "91% (Graceful Drain)",
    opsPct: "91%",
    recTitle: "Worker Pool + Kafka / NATS",
    recDesc:
      "Engineered for high-volume event ingestion, ETL pipelines, webhook fan-out, and async job processing. Bounded goroutine pools with errgroup and context cancellation guarantee zero memory blowups during spikes.",
    file: "internal/worker/pool.go",
    raw: `package worker

import (
	"context"

	"golang.org/x/sync/errgroup"
)

func RunPool(ctx context.Context, jobs <-chan Job, workers int, fn func(context.Context, Job) error) error {
	g, ctx := errgroup.WithContext(ctx)
	for range workers {
		g.Go(func() error {
			for {
				select {
				case <-ctx.Done():
					return ctx.Err()
				case job, ok := <-jobs:
					if !ok {
						return nil
					}
					if err := fn(ctx, job); err != nil {
						return err
					}
				}
			}
		})
	}
	return g.Wait()
}`,
    lines: [
      {
        num: 1,
        content: (
          <>
            <KW>package</KW> worker
          </>
        ),
      },
      { num: 2, content: "\u00A0" },
      {
        num: 3,
        content: (
          <>
            <KW>import</KW> (
          </>
        ),
      },
      { num: 4, content: <STR>{'    "context"'}</STR> },
      { num: 5, content: "\u00A0" },
      { num: 6, content: <STR>{'    "golang.org/x/sync/errgroup"'}</STR> },
      { num: 7, content: ")" },
      { num: 8, content: "\u00A0" },
      {
        num: 9,
        content: (
          <>
            <KW>func</KW> <FN>RunPool</FN>(ctx context.Context, jobs &lt;-
            <KW>chan</KW> Job, workers <FN>int</FN>, fn <KW>func</KW>
            (context.Context, Job) <FN>error</FN>) <FN>error</FN> {"{"}
          </>
        ),
      },
      {
        num: 10,
        content: (
          <>
            {"    "}g, ctx := errgroup.<FN>WithContext</FN>(ctx)
          </>
        ),
      },
      {
        num: 11,
        content: (
          <>
            {"    "}
            <KW>for range</KW> workers {"{"}
          </>
        ),
      },
      {
        num: 12,
        content: (
          <>
            {"        "}g.<FN>Go</FN>(<KW>func</KW>() <FN>error</FN> {"{"}
          </>
        ),
      },
      {
        num: 13,
        content: (
          <>
            {"            "}
            <KW>for</KW> {"{"}
          </>
        ),
      },
      {
        num: 14,
        content: (
          <>
            {"                "}
            <KW>select</KW> {"{"}
          </>
        ),
      },
      {
        num: 15,
        content: (
          <>
            {"                "}
            <KW>case</KW> &lt;-ctx.<FN>Done</FN>():
          </>
        ),
      },
      {
        num: 16,
        content: (
          <>
            {"                    "}
            <KW>return</KW> ctx.<FN>Err</FN>()
          </>
        ),
      },
      {
        num: 17,
        content: (
          <>
            {"                "}
            <KW>case</KW> job, ok := &lt;-jobs:
          </>
        ),
      },
      {
        num: 18,
        content: (
          <>
            {"                    "}
            <KW>if</KW> !ok {"{ "}
            <KW>return</KW> <TY>nil</TY>
            {" }"}
          </>
        ),
      },
      {
        num: 19,
        content: (
          <>
            {"                    "}
            <KW>if</KW> err := <FN>fn</FN>(ctx, job); err != <TY>nil</TY>{" "}
            {"{ "}
            <KW>return</KW> err{" }"}
          </>
        ),
      },
      { num: 20, content: "                }" },
      { num: 21, content: "            }" },
      { num: 22, content: "        })" },
      { num: 23, content: "    }" },
      {
        num: 24,
        content: (
          <>
            {"    "}
            <KW>return</KW> g.<FN>Wait</FN>()
          </>
        ),
      },
      { num: 25, content: "}" },
    ],
  },
};

const GMP_STAGES = [
  {
    id: 1,
    title: "1. Incoming Req",
    desc: "netpoller · epoll/kqueue socket accept",
    right: "0.1 ms",
    label: "netpoller",
    log: "[netpoller] epoll_wait: accepted 512 keep-alive HTTP/2 streams",
  },
  {
    id: 2,
    title: "2. Goroutine (G)",
    desc: "runtime.newproc() · 2 KB growable stack",
    right: "~2 KB",
    label: "newproc (G)",
    log: "[runtime] spawned 512 goroutines (initial stack 2048 bytes each)",
  },
  {
    id: 3,
    title: "3. M:N Scheduler (P/M)",
    desc: "Local Run Queue · Work-Stealing across OS threads",
    right: "GOMAXPROCS",
    label: "P/M Steal",
    log: "[sched] P0–P7 run queues balanced · M4 stole 32 Gs from P2",
  },
  {
    id: 4,
    title: "4. Buffered Channel",
    desc: "chan Job (cap 1024) · lock-free handoff",
    right: "select {}",
    label: "Channel",
    log: "[chan] buffered send cap=1024 · zero mutex contention on fast path",
  },
  {
    id: 5,
    title: "5. HTTP / gRPC Response",
    desc: "Zero-copy write · sync.Pool buffer return",
    right: "200 OK",
    isStatus: true,
    label: "Response",
    log: "[http] flushed 512 responses · sync.Pool buffers returned (1 alloc/op)",
  },
];

const GO_STATS: ServicePageData["stats"] = [
  {
    value: "Go 1.24+",
    label: "Toolchain",
    note: "Swiss Tables & Range-over-func.",
  },
  {
    value: "~2 KB",
    label: "Initial Stack",
    note: "Dynamically Sized Goroutines.",
  },
  {
    value: "Static Binary",
    label: "Artifact",
    note: "Zero-Dependency Deploy.",
  },
  {
    value: "<5 ms",
    label: "Cold Start",
    note: "Typical Container Boot.",
  },
];

const GO_STACK_CARDS = [
  {
    eyebrow: "SERVICE LAYER",
    badge: "Most Deployed",
    featured: true,
    title: "APIs & Microservices",
    description:
      "Clean HTTP/2, REST, and RPC services built close to the standard library with strict schema contracts and predictable timeouts.",
    tags: ["net/http", "Chi", "Fiber", "Gin", "gRPC", "Connect-Go", "OpenAPI"],
    metrics: [
      { label: "Request Efficiency", value: "98%", accent: true },
      { label: "Contract Strictness", value: "96%", accent: false },
    ],
    footerLabel: "Protocols",
    footerValue: "HTTP/2 · HTTP/3 · gRPC",
  },
  {
    eyebrow: "ASYNC & EVENTS",
    badge: "Concurrent",
    featured: false,
    title: "Messaging & Workers",
    description:
      "Bounded worker pools, backpressure-aware consumers, durable workflows, and leak-free context cancellation across shutdowns.",
    tags: [
      "Apache Kafka",
      "NATS JetStream",
      "RabbitMQ",
      "Temporal",
      "Asynq",
      "context.Context",
    ],
    metrics: [
      { label: "Event Throughput", value: "97%", accent: true },
      { label: "Graceful Drain Safety", value: "99%", accent: false },
    ],
    footerLabel: "Patterns",
    footerValue: "errgroup · Fan-Out",
  },
  {
    eyebrow: "STORAGE & TELEMETRY",
    badge: "Zero-ORM",
    featured: false,
    title: "Data & Observability",
    description:
      "Compile-time verified SQL queries, pooled PostgreSQL drivers, sub-millisecond Redis caches, and full OpenTelemetry tracing.",
    tags: [
      "PostgreSQL + pgx",
      "sqlc",
      "Redis",
      "OpenTelemetry",
      "Prometheus",
      "log/slog",
    ],
    metrics: [
      { label: "Query Performance", value: "98%", accent: false },
      { label: "Trace Visibility", value: "96%", accent: true },
    ],
    footerLabel: "Logging",
    footerValue: "Structured JSON slog",
  },
];

const SCALE_ITEMS = [
  {
    num: "01",
    badge: "Strangler-Fig",
    highlight: true,
    title: "Zero-Downtime Migrations",
    description:
      "Incrementally extract hot-path endpoints from Node.js, Python, Java, or PHP monoliths into Go microservices behind shadow-traffic verification with zero downtime.",
  },
  {
    num: "02",
    badge: "pprof",
    highlight: false,
    title: "Memory & CPU Profiling",
    description:
      "Continuous pprof flamegraphs, compiler escape-analysis audits, allocation reduction with sync.Pool, and GC tuning via GOGC and GOMEMLIMIT.",
  },
  {
    num: "03",
    badge: "<20 MB",
    highlight: false,
    title: "Kubernetes & Distroless Images",
    description:
      "Multi-stage scratch and distroless containers typically under 20 MB—booting in milliseconds with signal-aware graceful shutdown, readiness probes, and minimal attack surface.",
  },
  {
    num: "04",
    badge: "-race",
    highlight: false,
    title: "Security & Contract Testing",
    description:
      "Mandatory CI gates running the Go race detector (-race), native fuzzing, govulncheck, and table-driven unit & integration tests.",
  },
];

const GO_FAQ: ServicePageData["faq"] = {
  eyebrow: "05 / FAQ",
  heading: "Common Go engineering questions",
  description:
    "Hot-path migrations, sqlc + pgx vs ORMs, goroutine leak prevention, and distroless container footprints.",
  defaultOpenIndex: 0,
  items: [
    {
      question:
        "When should we migrate a bottleneck service from Node.js or Python to Go?",
      paragraphs: [
        "Go shines when you hit high p99 latency spikes, excessive cloud compute bills from high RAM/CPU usage, or concurrency limits on real-time fan-out, ingestion, and proxy workloads. We migrate only the hot paths first so you see ROI immediately.",
      ],
    },
    {
      question: "Why do you prefer sqlc + pgx over heavy Go ORMs?",
      paragraphs: [
        "sqlc compiles raw SQL into type-safe Go code with zero runtime reflection overhead. Paired with pgx connection pooling, you get full Postgres control, predictable query plans, and dramatically fewer heap allocations.",
      ],
    },
    {
      question:
        "How do you prevent goroutine leaks and race conditions in production?",
      paragraphs: [
        "Every goroutine has an explicit owner via errgroup.WithContext or a bounded worker pool, strict context deadlines, and clean channel shutdown paths. Our CI runs go test -race on every pull request alongside Prometheus goroutine-count alerts.",
      ],
    },
    {
      question:
        "How small and fast are your Go Docker containers on Kubernetes?",
      paragraphs: [
        "By compiling with CGO_ENABLED=0 into multi-stage scratch or distroless images, typical services ship under 20 MB, start in under 5 ms, and idle around 10–18 MB of RAM—cutting autoscaling lag and container pull times dramatically.",
      ],
    },
  ],
};

const GO_BOTTOM_CTA: ServicePageData["bottomCta"] = {
  heading: "Ready to eliminate tail latency with Go?",
  description:
    "Meet directly with our senior Go systems engineers to scope your high-concurrency API, gRPC platform, or zero-downtime hot-path migration.",
  primaryCta: { label: "Book a Technical Scoping Call", href: "/contact?topic=golang" },
  secondaryCta: { label: "View Engineering Services", href: "/services" },
};

export function GolangPageSections() {
  const [activeStage, setActiveStage] = useState<number | null>(null);
  const [gmpBadge, setGmpBadge] = useState("Idle · Ready");
  const [telStack, setTelStack] = useState("~2 KB");
  const [telLatency, setTelLatency] = useState("~1.8 ms");
  const [telAlloc, setTelAlloc] = useState("0–2");
  const [telRps, setTelRps] = useState("~85k req/s");
  const [burstCounter, setBurstCounter] = useState(0);
  const [logs, setLogs] = useState<{ text: string; accent: boolean }[]>([
    {
      text: '// Click "Spawn Goroutine Burst" to trace the GMP scheduler...',
      accent: false,
    },
  ]);
  const [isSpawning, setIsSpawning] = useState(false);
  const timersRef = useRef<number[]>([]);

  const [arch, setArch] = useState<ArchId>("rest");
  const [copied, setCopied] = useState(false);

  const currentArch = ARCH_DATA[arch];

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handleSpawnBurst = () => {
    if (isSpawning) return;
    setIsSpawning(true);
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];

    const nextBurst = burstCounter + 1;
    setBurstCounter(nextBurst);

    const simLatency = (1.4 + Math.random() * 0.9).toFixed(1);
    const simAlloc = Math.random() > 0.4 ? "0–2" : "1";
    const simRps = Math.floor(82 + Math.random() * 9);

    setLogs([
      {
        text: `> schedtrace burst #${nextBurst}: GOMAXPROCS=8 procs=8 idleprocs=0`,
        accent: true,
      },
    ]);

    GMP_STAGES.forEach((stage, idx) => {
      const t = window.setTimeout(() => {
        setActiveStage(stage.id);
        setGmpBadge(`Running · ${stage.label}`);
        setLogs((prev) => [...prev, { text: stage.log, accent: false }]);

        if (idx === 1) {
          setTelStack("~2 KB");
        }
        if (idx === 3) {
          setTelAlloc(simAlloc);
        }
        if (idx === GMP_STAGES.length - 1) {
          setTelLatency(`~${simLatency} ms`);
          setTelRps(`~${simRps}k req/s`);
          const doneTimer = window.setTimeout(() => {
            setLogs((prev) => [
              ...prev,
              {
                text: `> Burst #${nextBurst} drained · P99: ${simLatency}ms · GC pauses: 0.08ms`,
                accent: true,
              },
            ]);
            setGmpBadge(`200 OK · ${simLatency} ms`);
            setIsSpawning(false);
          }, 340);
          timersRef.current.push(doneTimer);
        }
      }, idx * 360);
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
      await navigator.clipboard.writeText("go run main.go");
      setCmdCopied(true);
      window.setTimeout(() => setCmdCopied(false), 1800);
    } catch {
      setCmdCopied(false);
    }
  };

  return (
    <>
      {/* SECTION 01 — SPLIT HERO + GO ARCHITECTURE VISUAL (#overview) */}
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
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Column */}
            <div className="lg:col-span-5">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--border-light)] bg-white px-3 py-1 font-mono text-[10px] font-medium tracking-[.04em] text-[var(--text-muted)]">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                  aria-hidden="true"
                />
                <span>Go 1.24 · Goroutines, gRPC &amp; Static Binaries</span>
              </div>

              <h1 className="text-4xl font-extrabold leading-[1.04] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[48px]">
                Ship low-latency services at{" "}
                <span className="text-[var(--accent)]">
                  massive concurrency
                </span>
                .
              </h1>

              <p className="mt-4 max-w-lg text-base leading-relaxed text-[var(--text-secondary)]">
                Sagmetic Infotech builds high-throughput APIs, distributed
                microservices, gRPC backbones, developer CLIs, and cloud-native
                infrastructure in idiomatic Go—compiled to tiny static
                binaries.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact?topic=golang"
                  className="inline-flex min-h-10 items-center justify-center rounded-[6px] bg-[var(--accent)] px-5 text-[12.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
                >
                  Start a Go Project &rarr;
                </Link>
                <a
                  href="#concurrency"
                  className="inline-flex min-h-10 items-center justify-center rounded-[6px] border border-[var(--border-light)] bg-white px-5 text-[12.5px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)]"
                >
                  Explore Architecture
                </a>
              </div>

              <div className="mt-5 inline-flex max-w-full items-center gap-3 rounded-lg border border-[#E4E4E2] bg-[#F8F8F7] px-3.5 py-2 font-mono text-[11.5px] text-[var(--text-primary)] shadow-2xs">
                <span className="truncate">go run main.go</span>
                <button
                  type="button"
                  onClick={handleCopyCmd}
                  aria-label="Copy go run command"
                  className="shrink-0 rounded border border-[#E4E4E2] bg-white px-2 py-0.5 text-[10px] font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  {cmdCopied ? "Copied" : "Copy"}
                </button>
              </div>
            </div>

            {/* Right Column: Go Isometric Architecture + Translucent main.go Card */}
            <div className="relative lg:col-span-7">
              <div className="relative mx-auto max-w-[740px] pt-10 sm:pt-14 lg:-mr-8">
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src="/fameworks/golang.webp"
                    alt="Go API Router, Goroutines, Concurrent Queues, and Static Binary architecture"
                    className="h-auto w-full select-none object-contain mix-blend-multiply lg:scale-105"
                  />
                </div>

                {/* Floating Translucent main.go Editor Card (top-left of diagram) */}
                <div className="relative z-10 mt-4 w-full max-w-[300px] rounded-xl border border-white/75 bg-white/50 p-1 shadow-[0_20px_50px_rgba(9,9,11,0.16)] backdrop-blur-md sm:absolute sm:top-0 sm:left-2 sm:mt-0">
                  <div className="flex items-end gap-2.5 px-2 pt-0.5">
                    <div className="flex items-center gap-1.5 pb-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#FF5F56]" />
                      <span className="h-2 w-2 rounded-full bg-[#FFBD2E]" />
                      <span className="h-2 w-2 rounded-full bg-[#27C93F]" />
                    </div>
                    <div className="inline-flex items-center gap-1.5 rounded-t-md bg-zinc-900/80 px-2.5 py-0.5 font-mono text-[10px] font-medium text-zinc-100 backdrop-blur-md">
                      <span className="h-1.5 w-1.5 rounded-xs bg-[#DC2626]" />
                      <span>main.go</span>
                    </div>
                  </div>

                  <pre className="overflow-hidden rounded-lg rounded-tl-none bg-zinc-900/75 p-2.5 font-mono text-[9px] leading-[1.45] text-zinc-100 backdrop-blur-md sm:text-[9.5px]">
                    <code>
                      <span className="text-red-400">package</span> main{"\n\n"}
                      <span className="text-red-400">import</span>{" "}
                      <span className="text-emerald-300">
                        &quot;net/http&quot;
                      </span>
                      {"\n\n"}
                      <span className="text-red-400">func</span>{" "}
                      <span className="text-sky-300">handler</span>(w
                      http.ResponseWriter,{"\n"}
                      {"  "}r *http.Request) {"{"}
                      {"\n"}
                      {"  "}w.Write([]<span className="text-sky-300">byte</span>
                      (
                      <span className="text-emerald-300">
                        &quot;Hello, Go!&quot;
                      </span>
                      )){"\n"}
                      {"}"}
                      {"\n\n"}
                      <span className="text-red-400">func</span>{" "}
                      <span className="text-sky-300">main</span>() {"{"}
                      {"\n"}
                      {"  "}http.HandleFunc(
                      <span className="text-emerald-300">&quot;/&quot;</span>,
                      handler){"\n"}
                      {"  "}
                      <span className="text-red-400">go</span>{" "}
                      http.ListenAndServe(
                      <span className="text-emerald-300">&quot;:8080&quot;</span>
                      , <span className="text-amber-300">nil</span>){"\n"}
                      {"}"}
                    </code>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <ServiceStatsBar stats={GO_STATS} />

      {/* SECTION 02 — INTERACTIVE ARCHITECTURE & RUNTIME SWITCHER (#concurrency) */}
      <section
        id="concurrency"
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
                02 / CONCURRENCY &amp; ARCHITECTURE
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Choose the right Go service architecture.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Toggle between lightweight REST routers, strongly-typed
                gRPC/Protobuf microservices, and concurrent Kafka worker pools
                to compare throughput, memory footprint, and idiomatic Go code.
              </p>
            </div>

            <div
              className="inline-flex shrink-0 flex-wrap gap-1 rounded-full border border-[#E4E4E2] bg-white p-1"
              role="group"
              aria-label="Go Architecture Switcher"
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
                        Concurrency Density
                      </span>
                      <span className="font-bold text-[var(--accent)]">
                        {currentArch.conc}
                      </span>
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                      <div
                        className="h-full rounded-full bg-[var(--accent)] transition-all duration-500 ease-out"
                        style={{ width: currentArch.concPct }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="mb-1.5 flex justify-between">
                      <span className="uppercase tracking-wider text-[var(--text-secondary)]">
                        Serialization Speed
                      </span>
                      <span className="font-bold text-[var(--text-primary)]">
                        {currentArch.ser}
                      </span>
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                      <div
                        className="h-full rounded-full bg-[#09090B] transition-all duration-500 ease-out"
                        style={{ width: currentArch.serPct }}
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
                        Operational Simplicity
                      </span>
                      <span className="font-bold text-[var(--text-primary)]">
                        {currentArch.ops}
                      </span>
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                      <div
                        className="h-full rounded-full bg-[#09090B] transition-all duration-500 ease-out"
                        style={{ width: currentArch.opsPct }}
                      />
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-[#E4E4E2] bg-[#F8F8F7] p-5">
                  <div className="mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--accent)]">
                    When to choose this architecture
                  </div>
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">
                    {currentArch.recTitle}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {currentArch.recDesc}
                  </p>
                </div>
              </div>

              <div className="min-w-0 overflow-hidden rounded-xl border border-zinc-800 bg-[#09090B] lg:col-span-6">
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
                <div className="max-h-[380px] overflow-auto p-5 font-mono text-xs leading-relaxed text-zinc-200 [scrollbar-color:rgba(161,161,170,0.45)_transparent] [scrollbar-width:thin] sm:text-[13px] [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-zinc-600/60 [&::-webkit-scrollbar-track]:bg-transparent">
                  <div key={arch} className="w-max min-w-full space-y-0.5">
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

      {/* SECTION 03 — CLOUD-NATIVE STACK MATRIX (#stack) */}
      <section id="stack" className="border-b border-[#E4E4E2] bg-white py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              03 / CLOUD-NATIVE STACK
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Idiomatic Go tooling, battle-tested at scale.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Minimal dependencies, explicit error handling, and type-safe code
              generation across HTTP, messaging, storage, and telemetry.
            </p>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#E4E4E2] overflow-hidden rounded-2xl border border-[#E4E4E2] bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
            {GO_STACK_CARDS.map((card) => (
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
              Engineered for predictable tail latency.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              From incremental strangler-fig migrations to flamegraph profiling
              and ultra-small distroless Kubernetes deployments.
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
        <FaqAccordionSection faq={GO_FAQ} variant="split" />
      </div>
      <BottomCtaSection bottomCta={GO_BOTTOM_CTA} />
    </>
  );
}
