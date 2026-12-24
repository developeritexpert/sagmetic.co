"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { ServicePageData } from "@/components/services/service-page.types";

type ArchId = "octane" | "livewire" | "inertia";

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
    tput: string;
    tputPct: string;
    ttfb: string;
    ttfbPct: string;
    vel: string;
    velPct: string;
    inter: string;
    interPct: string;
    recTitle: string;
    recDesc: string;
    file: string;
    raw: string;
    lines: CodeLine[];
  }
> = {
  octane: {
    label: "Octane (FrankenPHP)",
    tput: "98% (~4,800 req/s)",
    tputPct: "98%",
    ttfb: "96% (~11 ms)",
    ttfbPct: "96%",
    vel: "90% (Drop-in)",
    velPct: "90%",
    inter: "82% (API-Ready)",
    interPct: "82%",
    recTitle: "Octane (FrankenPHP Worker Mode)",
    recDesc:
      "Best for high-traffic SaaS APIs, multi-tenant platforms, and latency-sensitive webhooks. Bootstraps Laravel once in memory and serves thousands of concurrent requests per container with automatic HTTP/3 support.",
    file: "routes/api.php",
    raw: `<?php

declare(strict_types=1);

use App\\Http\\Controllers\\Api\\InvoiceController;
use Illuminate\\Support\\Facades\\Route;

Route::middleware(['auth:sanctum', 'throttle:api'])->group(function () {
    Route::post('/v1/invoices', [InvoiceController::class, 'store']);
    Route::get('/v1/invoices/{invoice}', [InvoiceController::class, 'show'])
        ->can('view', 'invoice');
});`,
    lines: [
      { num: 1, content: <KW>&lt;?php</KW> },
      { num: 2, content: "\u00A0" },
      {
        num: 3,
        content: (
          <>
            <KW>declare</KW>(strict_types=<TY>1</TY>);
          </>
        ),
      },
      { num: 4, content: "\u00A0" },
      {
        num: 5,
        content: (
          <>
            <KW>use</KW> App\Http\Controllers\Api\InvoiceController;
          </>
        ),
      },
      {
        num: 6,
        content: (
          <>
            <KW>use</KW> Illuminate\Support\Facades\Route;
          </>
        ),
      },
      { num: 7, content: "\u00A0" },
      {
        num: 8,
        content: (
          <>
            Route::<FN>middleware</FN>([<STR>{"'auth:sanctum'"}</STR>,{" "}
            <STR>{"'throttle:api'"}</STR>])-&gt;<FN>group</FN>(<KW>function</KW>{" "}
            () {"{"}
          </>
        ),
      },
      {
        num: 9,
        content: (
          <>
            {"    "}Route::<FN>post</FN>(<STR>{"'/v1/invoices'"}</STR>,
            [InvoiceController::<KW>class</KW>, <STR>{"'store'"}</STR>]);
          </>
        ),
      },
      {
        num: 10,
        content: (
          <>
            {"    "}Route::<FN>get</FN>(<STR>{"'/v1/invoices/{invoice}'"}</STR>,
            [InvoiceController::<KW>class</KW>, <STR>{"'show'"}</STR>])
          </>
        ),
      },
      {
        num: 11,
        content: (
          <>
            {"        "}-&gt;<FN>can</FN>(<STR>{"'view'"}</STR>,{" "}
            <STR>{"'invoice'"}</STR>);
          </>
        ),
      },
      { num: 12, content: "});" },
    ],
  },
  livewire: {
    label: "Livewire 3 + Volt",
    tput: "86% (~1,900 req/s)",
    tputPct: "86%",
    ttfb: "88% (~24 ms)",
    ttfbPct: "88%",
    vel: "99% (Single Stack)",
    velPct: "99%",
    inter: "92% (Real-Time)",
    interPct: "92%",
    recTitle: "Livewire 3 + Volt (Full-Stack PHP)",
    recDesc:
      "Ideal for rapid SaaS MVPs, Filament admin dashboards, and B2B portals where keeping logic in single-file PHP components eliminates API glue code and accelerates shipping velocity.",
    file: "resources/views/livewire/invoice-stats.blade.php",
    raw: `<?php

use function Livewire\\Volt\\{state, computed};
use App\\Models\\Invoice;

state(['tenantId' => fn () => auth()->user()->tenant_id]);

$revenue = computed(fn () => Invoice::query()
    ->where('tenant_id', $this->tenantId)
    ->where('status', 'paid')
    ->sum('amount_cents') / 100);
?>

<div class="stat-card">
    <span>Monthly Revenue</span>
    <strong>\${{ number_format($this->revenue, 2) }}</strong>
</div>`,
    lines: [
      { num: 1, content: <KW>&lt;?php</KW> },
      { num: 2, content: "\u00A0" },
      {
        num: 3,
        content: (
          <>
            <KW>use function</KW> Livewire\Volt\{"{state, computed}"};
          </>
        ),
      },
      {
        num: 4,
        content: (
          <>
            <KW>use</KW> App\Models\Invoice;
          </>
        ),
      },
      { num: 5, content: "\u00A0" },
      {
        num: 6,
        content: (
          <>
            <FN>state</FN>([<STR>{"'tenantId'"}</STR> =&gt; <KW>fn</KW> ()
            =&gt; <FN>auth</FN>()-&gt;<FN>user</FN>()-&gt;tenant_id]);
          </>
        ),
      },
      { num: 7, content: "\u00A0" },
      {
        num: 8,
        content: (
          <>
            $revenue = <FN>computed</FN>(<KW>fn</KW> () =&gt; Invoice::
            <FN>query</FN>()
          </>
        ),
      },
      {
        num: 9,
        content: (
          <>
            {"    "}-&gt;<FN>where</FN>(<STR>{"'tenant_id'"}</STR>,
            $this-&gt;tenantId)
          </>
        ),
      },
      {
        num: 10,
        content: (
          <>
            {"    "}-&gt;<FN>where</FN>(<STR>{"'status'"}</STR>,{" "}
            <STR>{"'paid'"}</STR>)
          </>
        ),
      },
      {
        num: 11,
        content: (
          <>
            {"    "}-&gt;<FN>sum</FN>(<STR>{"'amount_cents'"}</STR>) /{" "}
            <TY>100</TY>);
          </>
        ),
      },
      { num: 12, content: <KW>?&gt;</KW> },
      { num: 13, content: "\u00A0" },
      {
        num: 14,
        content: (
          <>
            &lt;<FN>div</FN> class=<STR>{'"stat-card"'}</STR>&gt;
          </>
        ),
      },
      {
        num: 15,
        content: (
          <>
            {"    "}&lt;<FN>span</FN>&gt;Monthly Revenue&lt;/<FN>span</FN>&gt;
          </>
        ),
      },
      {
        num: 16,
        content: (
          <>
            {"    "}&lt;<FN>strong</FN>&gt;${"{{ number_format($this->revenue, 2) }}"}
            &lt;/<FN>strong</FN>&gt;
          </>
        ),
      },
      {
        num: 17,
        content: (
          <>
            &lt;/<FN>div</FN>&gt;
          </>
        ),
      },
    ],
  },
  inertia: {
    label: "Inertia.js (React/Vue)",
    tput: "90% (~2,400 req/s)",
    tputPct: "90%",
    ttfb: "90% (~22 ms)",
    ttfbPct: "90%",
    vel: "93% (No REST Glue)",
    velPct: "93%",
    inter: "99% (React / Vue)",
    interPct: "99%",
    recTitle: "Inertia.js (Modern Monolith with React or Vue)",
    recDesc:
      "Perfect for rich, app-like SaaS interfaces requiring client-side React/Vue libraries while keeping Laravel controllers, routing, validation, and authorization as your single source of truth.",
    file: "app/Http/Controllers/DashboardController.php",
    raw: `<?php

declare(strict_types=1);

namespace App\\Http\\Controllers;

use Inertia\\Inertia;
use Inertia\\Response;

final class DashboardController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('Dashboard/Overview', [
            'metrics' => fn () => $this->analytics->summary(),
            'queue'   => Inertia::defer(fn () => $this->horizon->snapshot()),
        ]);
    }
}`,
    lines: [
      { num: 1, content: <KW>&lt;?php</KW> },
      { num: 2, content: "\u00A0" },
      {
        num: 3,
        content: (
          <>
            <KW>declare</KW>(strict_types=<TY>1</TY>);
          </>
        ),
      },
      { num: 4, content: "\u00A0" },
      {
        num: 5,
        content: (
          <>
            <KW>namespace</KW> App\Http\Controllers;
          </>
        ),
      },
      { num: 6, content: "\u00A0" },
      {
        num: 7,
        content: (
          <>
            <KW>use</KW> Inertia\Inertia;
          </>
        ),
      },
      {
        num: 8,
        content: (
          <>
            <KW>use</KW> Inertia\Response;
          </>
        ),
      },
      { num: 9, content: "\u00A0" },
      {
        num: 10,
        content: (
          <>
            <KW>final class</KW> <FN>DashboardController</FN>{" "}
            <KW>extends</KW> Controller
          </>
        ),
      },
      { num: 11, content: "{" },
      {
        num: 12,
        content: (
          <>
            {"    "}
            <KW>public function</KW> <FN>__invoke</FN>(): Response
          </>
        ),
      },
      { num: 13, content: "    {" },
      {
        num: 14,
        content: (
          <>
            {"        "}
            <KW>return</KW> Inertia::<FN>render</FN>(
            <STR>{"'Dashboard/Overview'"}</STR>, [
          </>
        ),
      },
      {
        num: 15,
        content: (
          <>
            {"            "}
            <STR>{"'metrics'"}</STR> =&gt; <KW>fn</KW> () =&gt;
            $this-&gt;analytics-&gt;<FN>summary</FN>(),
          </>
        ),
      },
      {
        num: 16,
        content: (
          <>
            {"            "}
            <STR>{"'queue'"}</STR> =&gt; Inertia::<FN>defer</FN>(
            <KW>fn</KW> () =&gt; $this-&gt;horizon-&gt;<FN>snapshot</FN>()),
          </>
        ),
      },
      { num: 17, content: "        ]);" },
      { num: 18, content: "    }" },
      { num: 19, content: "}" },
    ],
  },
};

const STAGES = [
  {
    id: 1,
    title: "1. Middleware",
    desc: "Sanctum Auth · Rate Limit · Tenant Scope",
    time: "0.8 ms",
    label: "Middleware",
    log: "[00.8ms] Middleware: Sanctum token verified · tenant=acme · 59/60 rpm",
  },
  {
    id: 2,
    title: "2. Controller & FormRequest",
    desc: "Strict Validation · DTO Hydration · Policy Check",
    time: "1.4 ms",
    label: "Controller",
    log: "[02.2ms] StoreInvoiceRequest validated · DTO hydrated",
  },
  {
    id: 3,
    title: "3. Eloquent ORM + Redis Cache",
    desc: "Read Replica · Tagged Cache · Zero N+1",
    time: "4.6 ms",
    label: "Eloquent + Redis",
    log: "[06.8ms] Redis HIT (invoices:acme) · 2 queries executed (no N+1)",
  },
  {
    id: 4,
    title: "4. Horizon Queue / Reverb WS",
    desc: "Async Job Dispatch · Real-Time Broadcast",
    time: "0.9 ms",
    label: "Horizon / Reverb",
    log: "[07.7ms] Dispatched SendInvoicePdfJob → queue:billing · ws broadcast",
  },
  {
    id: 5,
    title: "5. Response (JSON / Inertia)",
    desc: "API Resource · HTTP 201 · Compressed Payload",
    time: "201 OK",
    isStatus: true,
    label: "Response",
    log: "[11.4ms] HTTP 201 Created · application/json (1.8 KB gz)",
  },
];

const LARAVEL_STATS: ServicePageData["stats"] = [
  {
    value: "Laravel 11/12",
    label: "Framework Baseline",
    note: "Strict PHP 8.4 Typed.",
  },
  {
    value: "~14ms avg TTFB",
    label: "Response Latency",
    note: "Resident Worker Mode.",
  },
  {
    value: "99.98% Uptime",
    label: "Reliability",
    note: "Zero-Downtime Deploys.",
  },
  {
    value: "Octane + Horizon",
    label: "Async Engine",
    note: "High-Throughput Queues.",
  },
];

const LARAVEL_STACK_CARDS = [
  {
    eyebrow: "SAAS FOUNDATION",
    badge: "Most Deployed",
    featured: true,
    title: "API & SaaS Core",
    description:
      "Authentication, subscription billing, internal admin panels, and role-based access control wired with clean domain boundaries.",
    tags: ["Sanctum", "Cashier / Stripe", "Filament Admin", "Spatie Permissions"],
    metrics: [
      { label: "Launch Velocity", value: "98%", accent: true },
      { label: "Auth & Billing Maturity", value: "99%", accent: false },
    ],
    footerLabel: "Standard",
    footerValue: "OpenAPI 3.1 + DTOs",
  },
  {
    eyebrow: "ASYNC & LIVE",
    badge: "Resilient",
    featured: false,
    title: "Queues & Real-Time",
    description:
      "Auto-scaling Redis workers, chained job batches, exponential backoff retries, and ultra-fast first-party WebSocket broadcasting.",
    tags: ["Laravel Horizon", "Reverb WebSockets", "Redis", "Batched Jobs"],
    metrics: [
      { label: "Job Throughput", value: "96%", accent: true },
      { label: "Real-Time Fanout", value: "95%", accent: false },
    ],
    footerLabel: "Telemetry",
    footerValue: "Horizon + Pulse",
  },
  {
    eyebrow: "PERSISTENCE",
    badge: "Indexed",
    featured: false,
    title: "Data & Search",
    description:
      "Strictly-typed Eloquent models, N+1 prevention in production, typo-tolerant instant search, and read/write replica routing.",
    tags: [
      "Eloquent ORM",
      "Scout + Meilisearch",
      "PostgreSQL",
      "Read/Write Replicas",
    ],
    metrics: [
      { label: "Query Efficiency", value: "97%", accent: false },
      { label: "Search Speed (<20ms)", value: "98%", accent: true },
    ],
    footerLabel: "Safety",
    footerValue: "Strict Models + Locks",
  },
];

const SCALE_ITEMS = [
  {
    num: "01",
    badge: "Isolated",
    highlight: true,
    title: "Multi-Tenant SaaS Architecture",
    description:
      "Tenant isolation (single or multi-database), dynamic custom subdomains, scoped S3 storage, and per-tenant cache tagging and queue prioritization.",
  },
  {
    num: "02",
    badge: "CI/CD",
    highlight: false,
    title: "Zero-Downtime Deployments",
    description:
      "Automated release pipelines via Laravel Forge, Vapor, or multi-stage Docker images on Kubernetes with atomic symlink swaps and safe schema migrations.",
  },
  {
    num: "03",
    badge: "Level 8",
    highlight: false,
    title: "Testing & Static Analysis",
    description:
      "Expressive Pest 3 feature and architecture tests, PHPStan Level 8 static analysis, Laravel Pint code style enforcement, and automated regression suites.",
  },
  {
    num: "04",
    badge: "Rector",
    highlight: false,
    title: "Legacy Laravel Upgrades",
    description:
      "Seamless upgrades from Laravel 8/9/10 to 11/12 using automated Rector refactors, compatibility audits, and shadow-tested blue/green cutovers with zero downtime.",
  },
];

const LARAVEL_FAQ: ServicePageData["faq"] = {
  eyebrow: "05 / FAQ",
  heading: "Common Laravel questions",
  description:
    "Octane performance gains, zero-downtime version upgrades, Horizon queue scaling, and delivery timelines.",
  defaultOpenIndex: 0,
  items: [
    {
      question:
        "How much faster is Laravel Octane (FrankenPHP) in production?",
      paragraphs: [
        "By keeping the Laravel service container and routes resident in RAM instead of rebooting on every HTTP call, Octane with FrankenPHP routinely delivers 3–5× higher throughput and drops warm TTFB to ~8–18ms on API endpoints.",
      ],
    },
    {
      question:
        "Can you migrate our legacy Laravel 8/9/10 app without downtime?",
      paragraphs: [
        "Yes. We establish a baseline Pest 3 test suite, run automated Rector rules and Composer audits step by step to Laravel 11/12, validate every integration in staging, and execute a zero-downtime blue/green cutover.",
      ],
    },
    {
      question:
        "How do you scale Laravel Horizon queues under heavy traffic spikes?",
      paragraphs: [
        "We isolate critical jobs (webhooks, billing, notifications) onto dedicated priority queues with auto-scaling Horizon supervisors, idempotent locks, exponential backoff retries, and real-time alerting via Laravel Pulse.",
      ],
    },
    {
      question: "What do typical Laravel engagement timelines look like?",
      paragraphs: [
        "Legacy upgrades and performance audits typically take 2–4 weeks. Full multi-tenant SaaS MVPs with Sanctum, Cashier billing, Filament admin, and Horizon queues usually launch in 6–10 weeks with weekly production demos.",
      ],
    },
  ],
};

const LARAVEL_BOTTOM_CTA: ServicePageData["bottomCta"] = {
  heading: "Ready to ship your Laravel platform?",
  description:
    "Speak directly with our senior Laravel engineers to scope your greenfield SaaS, Octane optimization sprint, or zero-downtime upgrade.",
  primaryCta: { label: "Scope a Laravel Build", href: "/contact?topic=laravel" },
  secondaryCta: { label: "View Engineering Services", href: "/services" },
};

export function LaravelPageSections() {
  const [activeStage, setActiveStage] = useState<number | null>(null);
  const [lifecycleBadge, setLifecycleBadge] = useState("Idle · Ready");
  const [telTime, setTelTime] = useState("11.4 ms");
  const [telQueries, setTelQueries] = useState(2);
  const [telCache, setTelCache] = useState("97.4%");
  const [telJobs, setTelJobs] = useState(1420);
  const [reqCounter, setReqCounter] = useState(0);
  const [logs, setLogs] = useState<{ text: string; accent: boolean }[]>([
    {
      text: '// Click "Dispatch Request" to trace an Artisan HTTP lifecycle...',
      accent: false,
    },
  ]);
  const [isDispatching, setIsDispatching] = useState(false);
  const timersRef = useRef<number[]>([]);

  const [arch, setArch] = useState<ArchId>("octane");
  const [copied, setCopied] = useState(false);

  const currentArch = ARCH_DATA[arch];

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handleDispatch = () => {
    if (isDispatching) return;
    setIsDispatching(true);
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];

    const nextReq = reqCounter + 1;
    setReqCounter(nextReq);

    const simTime = (8 + Math.random() * 10).toFixed(1);
    const simQueries = Math.random() > 0.45 ? 2 : 3;
    const simCache = `${(94 + Math.random() * 5).toFixed(1)}%`;
    const nextJobs = telJobs + 1;

    setLogs([
      {
        text: `> php artisan octane:trace #req_${nextReq} POST /api/v1/workspaces/invoices`,
        accent: true,
      },
    ]);

    STAGES.forEach((stage, idx) => {
      const t = window.setTimeout(() => {
        setActiveStage(stage.id);
        setLifecycleBadge(`Running · ${stage.label}`);
        setLogs((prev) => [...prev, { text: stage.log, accent: false }]);

        if (idx === 2) {
          setTelQueries(simQueries);
          setTelCache(simCache);
        }
        if (idx === 3) {
          setTelJobs(nextJobs);
        }
        if (idx === STAGES.length - 1) {
          setTelTime(`${simTime} ms`);
          const doneTimer = window.setTimeout(() => {
            setLogs((prev) => [
              ...prev,
              {
                text: `> Completed in ${simTime}ms · Horizon job #${nextJobs} queued`,
                accent: true,
              },
            ]);
            setLifecycleBadge(`201 OK · ${simTime} ms`);
            setIsDispatching(false);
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
      await navigator.clipboard.writeText(
        "composer create-project laravel/laravel",
      );
      setCmdCopied(true);
      window.setTimeout(() => setCmdCopied(false), 1800);
    } catch {
      setCmdCopied(false);
    }
  };

  return (
    <>
      {/* SECTION 01 — SPLIT HERO + LARAVEL ARCHITECTURE VISUAL (#overview) */}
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

        <div className="relative z-10 mx-auto w-[min(1160px,calc(100%-48px))] pt-6 pb-16 max-[560px]:w-[calc(100%-32px)] lg:pt-8 lg:pb-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Column */}
            <div className="lg:col-span-5">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border-light)] bg-white px-3 py-1 font-mono text-[10px] font-medium tracking-[.04em] text-[var(--text-muted)]">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                  aria-hidden="true"
                />
                <span>Laravel 11 · Octane, Horizon &amp; Livewire 3</span>
              </div>

              <h1 className="text-4xl font-extrabold leading-[1.04] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[54px]">
                Ship production SaaS &amp; APIs at{" "}
                <span className="text-[var(--accent)]">Artisan speed</span>.
              </h1>

              <p className="mt-6 max-w-lg text-base leading-relaxed text-[var(--text-secondary)]">
                Sagmetic Infotech builds resilient, scalable Laravel backends
                with Octane, Horizon, and Reverb—pairing strict type safety and
                clean domain architecture with rapid product delivery.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact?topic=laravel"
                  className="inline-flex min-h-10 items-center justify-center rounded-[6px] bg-[var(--accent)] px-5 text-[12.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
                >
                  Start a Laravel Project &rarr;
                </Link>
                <a
                  href="#architecture"
                  className="inline-flex min-h-10 items-center justify-center rounded-[6px] border border-[var(--border-light)] bg-white px-5 text-[12.5px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)]"
                >
                  Explore Lifecycle
                </a>
              </div>

              <div className="mt-6 inline-flex max-w-full items-center gap-3 rounded-lg border border-[#E4E4E2] bg-[#F8F8F7] px-3.5 py-2 font-mono text-[11.5px] text-[var(--text-primary)] shadow-2xs">
                <span className="truncate">
                  composer create-project laravel/laravel
                </span>
                <button
                  type="button"
                  onClick={handleCopyCmd}
                  aria-label="Copy composer command"
                  className="shrink-0 rounded border border-[#E4E4E2] bg-white px-2 py-0.5 text-[10px] font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  {cmdCopied ? "Copied" : "Copy"}
                </button>
              </div>
            </div>

            {/* Right Column: Laravel Isometric Diagram + Translucent routes/web.php Card */}
            <div className="relative lg:col-span-7">
              <div className="relative mx-auto max-w-[660px] pb-24 sm:pb-32">
                <div className="relative overflow-hidden rounded-2xl lg:-mt-14">
                  <img
                    src="/fameworks/laravel.webp"
                    alt="Laravel Artisan, Eloquent ORM, Horizon Queue, and Octane architecture"
                    className="h-auto w-full select-none object-contain mix-blend-multiply"
                  />
                </div>

                {/* Floating Translucent routes/web.php Editor Card */}
                <div className="relative z-10 -mt-12 w-full max-w-[340px] rounded-xl border border-white/75 bg-white/50 p-1 shadow-[0_20px_50px_rgba(9,9,11,0.16)] backdrop-blur-md sm:absolute sm:bottom-0 sm:left-6 sm:mt-0">
                  <div className="flex items-end gap-2.5 px-2 pt-0.5">
                    <div className="flex items-center gap-1.5 pb-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#FF5F56]" />
                      <span className="h-2 w-2 rounded-full bg-[#FFBD2E]" />
                      <span className="h-2 w-2 rounded-full bg-[#27C93F]" />
                    </div>
                    <div className="inline-flex items-center gap-1.5 rounded-t-md bg-zinc-900/80 px-2.5 py-0.5 font-mono text-[10px] font-medium text-zinc-100 backdrop-blur-md">
                      <span className="h-1.5 w-1.5 rounded-xs bg-[#DC2626]" />
                      <span>routes/web.php</span>
                    </div>
                  </div>

                  <pre className="overflow-x-auto rounded-lg rounded-tl-none bg-zinc-900/75 p-2.5 font-mono text-[9px] leading-[1.45] text-zinc-100 backdrop-blur-md sm:text-[9.5px]">
                    <code>
                      <span className="text-red-400">use</span> App\Models\User;
                      {"\n"}
                      <span className="text-red-400">use</span>{" "}
                      Illuminate\Support\Facades\Route;{"\n\n"}
                      Route::<span className="text-sky-300">get</span>(
                      <span className="text-emerald-300">
                        &apos;/dashboard&apos;
                      </span>
                      , <span className="text-red-400">function</span> () {"{"}
                      {"\n"}
                      {"  "}
                      <span className="text-red-400">return</span>{" "}
                      <span className="text-sky-300">view</span>(
                      <span className="text-emerald-300">
                        &apos;dashboard&apos;
                      </span>
                      , [{"\n"}
                      {"    "}
                      <span className="text-emerald-300">&apos;users&apos;</span>{" "}
                      =&gt; User::with(
                      <span className="text-emerald-300">&apos;posts&apos;</span>
                      ){"\n"}
                      {"      "}-&gt;latest()-&gt;paginate(
                      <span className="text-amber-300">15</span>){"\n"}
                      {"  "}]);{"\n"}
                      {"}"});
                    </code>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <ServiceStatsBar stats={LARAVEL_STATS} />

      {/* SECTION 02 — INTERACTIVE STACK & RENDERING SWITCHER (#architecture) */}
      <section
        id="architecture"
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
                02 / ARCHITECTURE &amp; RUNTIME
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Choose the right Laravel rendering stack.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Toggle between persistent Octane workers, Livewire 3 + Volt, and
                Inertia.js to compare throughput, TTFB, developer velocity, and
                interactivity.
              </p>
            </div>

            <div
              className="inline-flex shrink-0 flex-wrap gap-1 rounded-full border border-[#E4E4E2] bg-white p-1"
              role="group"
              aria-label="Laravel Stack Switcher"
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
                        Throughput
                      </span>
                      <span className="font-bold text-[var(--accent)]">
                        {currentArch.tput}
                      </span>
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                      <div
                        className="h-full rounded-full bg-[var(--accent)] transition-all duration-500 ease-out"
                        style={{ width: currentArch.tputPct }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="mb-1.5 flex justify-between">
                      <span className="uppercase tracking-wider text-[var(--text-secondary)]">
                        Time-to-First-Byte
                      </span>
                      <span className="font-bold text-[var(--text-primary)]">
                        {currentArch.ttfb}
                      </span>
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                      <div
                        className="h-full rounded-full bg-[#09090B] transition-all duration-500 ease-out"
                        style={{ width: currentArch.ttfbPct }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="mb-1.5 flex justify-between">
                      <span className="uppercase tracking-wider text-[var(--text-secondary)]">
                        Developer Velocity
                      </span>
                      <span className="font-bold text-[var(--accent)]">
                        {currentArch.vel}
                      </span>
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                      <div
                        className="h-full rounded-full bg-[var(--accent)] transition-all duration-500 ease-out"
                        style={{ width: currentArch.velPct }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="mb-1.5 flex justify-between">
                      <span className="uppercase tracking-wider text-[var(--text-secondary)]">
                        Rich Interactivity
                      </span>
                      <span className="font-bold text-[var(--text-primary)]">
                        {currentArch.inter}
                      </span>
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                      <div
                        className="h-full rounded-full bg-[#09090B] transition-all duration-500 ease-out"
                        style={{ width: currentArch.interPct }}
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

      {/* SECTION 03 — LARAVEL ECOSYSTEM MATRIX (#stack) */}
      <section id="stack" className="border-b border-[#E4E4E2] bg-white py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              03 / PRODUCTION ECOSYSTEM
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Every first-party tool, production-hardened.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              A cohesive Laravel ecosystem tuned for billing, permissions,
              high-volume background queues, real-time sockets, and full-text
              search.
            </p>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#E4E4E2] overflow-hidden rounded-2xl border border-[#E4E4E2] bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
            {LARAVEL_STACK_CARDS.map((card) => (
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

      {/* SECTION 04 — SCALE & MODERNIZATION GRID (#scale) */}
      <section id="scale" className="border-b border-[#E4E4E2] bg-[#F8F8F7] py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              04 / SCALE &amp; MODERNIZATION
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Built to outlast rapid growth.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Enterprise-grade multi-tenancy, automated zero-downtime delivery,
              strict static analysis, and painless major-version upgrades.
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
        <FaqAccordionSection faq={LARAVEL_FAQ} variant="split" />
      </div>
      <BottomCtaSection bottomCta={LARAVEL_BOTTOM_CTA} />
    </>
  );
}
