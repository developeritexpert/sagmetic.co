"use client";

import { useState, type ReactNode } from "react";
import {
  siCakephp,
  siCodeigniter,
  siComposer,
  siDrupal,
  siElastic,
  siFilament,
  siInertia,
  siLaravel,
  siLivewire,
  siLumen,
  siMysql,
  siNginx,
  siPhp,
  siPhpstorm,
  siPostgresql,
  siRedis,
  siSentry,
  siStripe,
  siSymfony,
  siTailwindcss,
  siWoo,
  siWordpress,
  siYii,
  siZend,
} from "simple-icons";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { ServiceHeroSection, ServiceStatsBar } from "@/components/services/hero-and-stats";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { ServicePageData } from "@/components/services/service-page.types";

export const PHP_HERO: ServicePageData["hero"] = {
  badge: "01 / MODERN PHP ENGINEERING",
  titleSegments: [
    { text: "Modern PHP\n", tone: "default" },
    { text: "engineered for\n", tone: "default" },
    { text: "high-concurrency scale.", tone: "accent" },
  ],
  description:
    "We architect, ship, and modernize production platforms powered by Laravel 11, Symfony 7, Octane with FrankenPHP, and strictly typed PHP 8.4 upgrades.",
  primaryCta: { label: "Start a PHP Build", href: "/contact?topic=php" },
  secondaryCta: { label: "Explore Runtime", href: "#runtime" },
  highlights: [
    "PHP 8.4 Strict Types & JIT",
    "Laravel 11 & Symfony 7",
    "Octane & FrankenPHP Workers",
  ],
  visual: {
    type: "tech-grid",
    tiles: [
      { label: "PHP", short: "PHP", brandIcon: siPhp },
      { label: "Laravel", short: "LRV", brandIcon: siLaravel },
      { label: "Symfony", short: "SYM", brandIcon: siSymfony },
      { label: "Livewire", short: "LW", brandIcon: siLivewire },
      { label: "Filament", short: "FIL", brandIcon: siFilament },
      { label: "Inertia", short: "INR", brandIcon: siInertia },
      { label: "CodeIgniter", short: "CI", brandIcon: siCodeigniter },
      { label: "Yii", short: "YII", brandIcon: siYii },
      { label: "CakePHP", short: "CAKE", brandIcon: siCakephp },
      { label: "Lumen", short: "LMN", brandIcon: siLumen },
      { label: "Zend", short: "ZND", brandIcon: siZend },
      { label: "WordPress", short: "WP", brandIcon: siWordpress },
      { label: "WooCommerce", short: "WOO", brandIcon: siWoo },
      { label: "Drupal", short: "DRP", brandIcon: siDrupal },
      { label: "Composer", short: "CMP", brandIcon: siComposer },
      { label: "PhpStorm", short: "PS", brandIcon: siPhpstorm },
      { label: "MySQL", short: "SQL", brandIcon: siMysql },
      { label: "PostgreSQL", short: "PG", brandIcon: siPostgresql },
      { label: "Redis", short: "RD", brandIcon: siRedis },
      { label: "Tailwind CSS", short: "TW", brandIcon: siTailwindcss },
      { label: "Stripe", short: "STR", brandIcon: siStripe },
      { label: "Nginx", short: "NGX", brandIcon: siNginx },
      { label: "Elasticsearch", short: "ES", brandIcon: siElastic },
      { label: "Sentry", short: "SNT", brandIcon: siSentry },
    ],
  },
};

const PHP_STATS: ServicePageData["stats"] = [
  { value: "PHP 8.4", label: "BASELINE", note: "Property Hooks & JIT" },
  { value: "~4,500", label: "REQ / SEC", note: "FrankenPHP Worker Mode" },
  { value: "99.98%", label: "AVAILABILITY", note: "Horizon + HA Redis" },
  { value: "<12ms", label: "LATENCY", note: "p95 Warm API Response" },
];

const PHP_FAQ: ServicePageData["faq"] = {
  eyebrow: "05 / FAQ",
  heading: "Common PHP & Laravel questions.",
  description:
    "Answers on Laravel Octane vs PHP-FPM, PHP 8.4 upgrades, performance, and static analysis.",
  defaultOpenIndex: 0,
  items: [
    {
      question: "When should we use Laravel Octane (FrankenPHP/Swoole) vs. classic PHP-FPM?",
      paragraphs: [
        "Octane shines on high-throughput APIs, SaaS apps, and real-time services where keeping the framework warm in memory yields 3–5x faster response times. Classic PHP-FPM remains great for lower-traffic apps, legacy codebases with global state, or rapid shared-nothing scripts.",
      ],
    },
    {
      question: "How do you safely migrate a legacy PHP 7.x monolith to PHP 8.4?",
      paragraphs: [
        "We start by adding Pest characterization tests and PHPStan baseline checks, then run automated Rector rules step-by-step across minor versions. All dependency upgrades are verified in staging before performing a zero-downtime blue/green cutover.",
      ],
    },
    {
      question: "How does modern PHP performance compare to Node.js or Python?",
      paragraphs: [
        "With PHP 8.4 JIT, strict types, and FrankenPHP/Swoole persistent workers, modern PHP routinely matches or outperforms standard Node.js and Python APIs on JSON serialization, database-backed CRUD, and memory density—while shipping features significantly faster.",
      ],
    },
    {
      question: "How do you enforce security and type safety across a PHP team?",
      paragraphs: [
        "Every codebase enforces declare(strict_types=1), PHPStan Level 8 static analysis, automated Composer security audits, OWASP-hardened validation, and required CI/CD test gates before any code merges.",
      ],
    },
  ],
};

const PHP_BOTTOM_CTA: ServicePageData["bottomCta"] = {
  heading: "Bring us the monolith or the MVP.",
  description:
    "Speak directly with our senior PHP architects to scope your Laravel 11 build, Symfony domain core, or zero-downtime PHP 8.4 upgrade.",
  primaryCta: { label: "Schedule Technical Scope", href: "/contact?topic=php" },
  secondaryCta: { label: "Explore Architecture", href: "/technology-architecture" },
};

type RuntimeKey = "octane" | "fpm";
type PhpTabKey = "laravel" | "queue" | "php84";

const RUNTIME_MODES: Record<
  RuntimeKey,
  {
    title: string;
    desc: string;
    badge: string;
    boot: string;
    bootPct: string;
    bootNote: string;
    tput: string;
    tputPct: string;
    tputNote: string;
    mem: string;
    memPct: string;
    memNote: string;
    async: string;
    asyncPct: string;
    asyncNote: string;
    when: string;
  }
> = {
  octane: {
    title: "Laravel Octane (FrankenPHP / Swoole)",
    desc: "Boots your service container once into persistent worker memory and handles concurrent requests, SSE streams, and WebSockets with minimal tail latency.",
    badge: "In-Memory Persistent Workers",
    boot: "0 ms (Cached)",
    bootPct: "8%",
    bootNote: "Container, routes, and config booted once per worker",
    tput: "4,500 req/s",
    tputPct: "94%",
    tputNote: "Sustained API benchmark on 4 vCPU container",
    mem: "92% Efficiency",
    memPct: "92%",
    memNote: "Shared OPCache & preloaded class maps across workers",
    async: "Native (Reverb / Swoole)",
    asyncPct: "96%",
    asyncNote: "Real-time streaming, coroutines, and long-lived connections",
    when: "Best for high-traffic SaaS APIs, multi-tenant platforms, real-time dashboards, and cost-sensitive Kubernetes clusters where lower CPU per request directly reduces cloud bills.",
  },
  fpm: {
    title: "Classic PHP-FPM (FastCGI Process Manager)",
    desc: "Shared-nothing request lifecycle where every HTTP call initializes a fresh isolated context and tears it down upon completion.",
    badge: "Isolated Shared-Nothing Lifecycle",
    boot: "35–65 ms / req",
    bootPct: "78%",
    bootNote: "Full framework bootstrap executes on every request",
    tput: "950 req/s",
    tputPct: "26%",
    tputNote: "Sustained API benchmark on 4 vCPU container",
    mem: "64% Efficiency",
    memPct: "64%",
    memNote: "Clean memory release after each request completes",
    async: "External (Pusher / Node)",
    asyncPct: "28%",
    asyncNote: "Requires a separate companion service for WebSockets",
    when: "Best for lower-traffic business sites, legacy codebases with global static state, or teams prioritizing maximum request isolation over raw per-core concurrency.",
  },
};

const KW = (text: string) => <span className="text-[#FF7B72]">{text}</span>;
const CALL = (text: string) => <span className="text-[#79C0FF]">{text}</span>;
const STR = (text: string) => <span className="text-[#A5D6FF]">{text}</span>;
const NUM = (text: string) => <span className="text-[#FFA657]">{text}</span>;

const PHP_SAMPLES: Record<
  PhpTabKey,
  { label: string; status: string; throughput: string; raw: string; lines: ReactNode[] }
> = {
  laravel: {
    label: "Laravel API",
    status: "200 OK • Octane / FrankenPHP",
    throughput: "4,520 req/s • p95: 9.8ms",
    raw: `<?php

declare(strict_types=1);

Route::post('/v1/orders', function (StoreOrderRequest $request, OrderService $orders): JsonResponse {
    $order = $orders->create($request->toDto());

    return response()->json([
        'id'     => $order->uuid,
        'status' => $order->status->value,
    ], 201);
})->middleware(['auth:sanctum', 'throttle:api']);`,
    lines: [
      <>{KW("<?php")}</>,
      <>&nbsp;</>,
      <>
        {KW("declare")}(strict_types={NUM("1")});
      </>,
      <>&nbsp;</>,
      <>
        Route::{CALL("post")}({STR("'/v1/orders'")}, {KW("function")} (StoreOrderRequest
        $request, OrderService $orders): JsonResponse {"{"}
      </>,
      <>
        {"    "}$order = $orders-&gt;{CALL("create")}($request-&gt;{CALL("toDto")}());
      </>,
      <>&nbsp;</>,
      <>
        {"    "}
        {KW("return")} {CALL("response")}()-&gt;{CALL("json")}([
      </>,
      <>
        {"        "}
        {STR("'id'")}     =&gt; $order-&gt;uuid,
      </>,
      <>
        {"        "}
        {STR("'status'")} =&gt; $order-&gt;status-&gt;value,
      </>,
      <>
        {"    ], "}
        {NUM("201")}
        {");"}
      </>,
      <>
        {"})->"}
        {CALL("middleware")}([{STR("'auth:sanctum'")}, {STR("'throttle:api'")}]);
      </>,
    ],
  },
  queue: {
    label: "Queue Job",
    status: "202 QUEUED • Horizon / Redis",
    throughput: "1,800 jobs/min • retries: 3",
    raw: `<?php

final class SyncInvoiceJob implements ShouldQueue, ShouldBeUnique
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public int $tries = 3;
    public array $backoff = [10, 60, 180];

    public function __construct(public readonly int $invoiceId) {}

    public function handle(BillingGateway $billing): void
    {
        $billing->reconcile($this->invoiceId);
    }
}`,
    lines: [
      <>{KW("<?php")}</>,
      <>&nbsp;</>,
      <>
        {KW("final class")} {CALL("SyncInvoiceJob")} {KW("implements")} ShouldQueue, ShouldBeUnique
      </>,
      <>{"{"}</>,
      <>
        {"    "}
        {KW("use")} Dispatchable, InteractsWithQueue, Queueable, SerializesModels;
      </>,
      <>&nbsp;</>,
      <>
        {"    "}
        {KW("public int")} $tries = {NUM("3")};
      </>,
      <>
        {"    "}
        {KW("public array")} $backoff = [{NUM("10")}, {NUM("60")}, {NUM("180")}];
      </>,
      <>&nbsp;</>,
      <>
        {"    "}
        {KW("public function")} {CALL("__construct")}({KW("public readonly int")} $invoiceId){" "}
        {"{}"}
      </>,
      <>&nbsp;</>,
      <>
        {"    "}
        {KW("public function")} {CALL("handle")}(BillingGateway $billing): {CALL("void")}
      </>,
      <>{"    {"}</>,
      <>
        {"        "}$billing-&gt;{CALL("reconcile")}($this-&gt;invoiceId);
      </>,
      <>{"    }"}</>,
      <>{"}"}</>,
    ],
  },
  php84: {
    label: "PHP 8.4 Typed",
    status: "PHP 8.4 • PHPStan Level 8 Clean",
    throughput: "Property Hooks • Zero Boilerplate",
    raw: `<?php

declare(strict_types=1);

final class CustomerProfile
{
    public function __construct(
        public string $firstName,
        public string $lastName,
        public readonly SubscriptionTier $tier,
    ) {}

    public string $fullName {
        get => trim("{$this->firstName} {$this->lastName}");
    }
}`,
    lines: [
      <>{KW("<?php")}</>,
      <>&nbsp;</>,
      <>
        {KW("declare")}(strict_types={NUM("1")});
      </>,
      <>&nbsp;</>,
      <>
        {KW("final class")} {CALL("CustomerProfile")}
      </>,
      <>{"{"}</>,
      <>
        {"    "}
        {KW("public function")} {CALL("__construct")}(
      </>,
      <>
        {"        "}
        {KW("public string")} $firstName,
      </>,
      <>
        {"        "}
        {KW("public string")} $lastName,
      </>,
      <>
        {"        "}
        {KW("public readonly")} SubscriptionTier $tier,
      </>,
      <>{"    ) {}"}</>,
      <>&nbsp;</>,
      <>
        {"    "}
        {KW("public string")} $fullName {"{"}
      </>,
      <>
        {"        "}
        {CALL("get")} =&gt; {CALL("trim")}({STR('"{$this->firstName} {$this->lastName}"')});
      </>,
      <>{"    }"}</>,
      <>{"}"}</>,
    ],
  },
};

export function PhpPageSections() {
  const [runtimeMode, setRuntimeMode] = useState<RuntimeKey>("octane");
  const [codeTab, setCodeTab] = useState<PhpTabKey>("laravel");
  const [copied, setCopied] = useState(false);

  const m = RUNTIME_MODES[runtimeMode];
  const sample = PHP_SAMPLES[codeTab];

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
      <ServiceHeroSection hero={PHP_HERO} />
      <ServiceStatsBar stats={PHP_STATS} />

      {/* SECTION 02 — INTERACTIVE RUNTIME SWITCHER */}
      <section
        id="runtime"
        className="border-b border-[#E4E4E2] bg-[#F9F9F8] py-16 lg:py-24"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(228,228,226,0.55) 1px, transparent 1px), linear-gradient(to bottom, rgba(228,228,226,0.55) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      >
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="mb-3 flex items-center gap-3">
                <span className="font-mono text-[10.5px] font-semibold tracking-[.16em] text-[#DC2626] uppercase">
                  02 / Runtime Architecture
                </span>
                <span className="h-[2px] w-8 bg-[#DC2626]" aria-hidden="true" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-[#09090B] sm:text-4xl">
                Keep PHP resident in memory.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#52525B] sm:text-base">
                Modern PHP application servers boot your framework once and serve thousands of
                requests directly from RAM—eliminating per-request bootstrap overhead.
              </p>
            </div>

            <div
              className="inline-flex shrink-0 gap-1 rounded-full border border-[#E4E4E2] bg-white p-1"
              role="group"
              aria-label="PHP Runtime Switcher"
            >
              <button
                type="button"
                onClick={() => setRuntimeMode("octane")}
                className={`rounded-full px-4 py-2 font-mono text-xs transition-colors ${
                  runtimeMode === "octane"
                    ? "bg-[#DC2626] font-semibold text-white"
                    : "font-medium text-[#52525B] hover:text-[#09090B]"
                }`}
              >
                Octane (FrankenPHP / Swoole)
              </button>
              <button
                type="button"
                onClick={() => setRuntimeMode("fpm")}
                className={`rounded-full px-4 py-2 font-mono text-xs transition-colors ${
                  runtimeMode === "fpm"
                    ? "bg-[#09090B] font-semibold text-white"
                    : "font-medium text-[#52525B] hover:text-[#09090B]"
                }`}
              >
                Classic PHP-FPM
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E4E4E2] bg-white p-6 shadow-sm sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4E4E2] pb-6">
              <div>
                <h3 className="text-2xl font-bold text-[#09090B]">{m.title}</h3>
                <p className="mt-1 max-w-2xl text-sm text-[#52525B]">{m.desc}</p>
              </div>
              <span className="rounded-full border border-red-200 bg-[#FEF2F2] px-3 py-1 font-mono text-xs font-semibold text-[#DC2626]">
                {m.badge}
              </span>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-8 font-mono text-xs md:grid-cols-2">
              <div>
                <div className="mb-2 flex justify-between">
                  <span className="tracking-wider text-[#52525B] uppercase">
                    Framework Bootstrap Overhead
                  </span>
                  <span className="font-bold text-[#DC2626]">{m.boot}</span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                  <div
                    className="h-full rounded-full bg-[#DC2626] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ width: m.bootPct }}
                  />
                </div>
                <div className="mt-1.5 text-[11px] text-[#52525B]">{m.bootNote}</div>
              </div>

              <div>
                <div className="mb-2 flex justify-between">
                  <span className="tracking-wider text-[#52525B] uppercase">
                    Throughput (req/sec)
                  </span>
                  <span className="font-bold text-[#DC2626]">{m.tput}</span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                  <div
                    className="h-full rounded-full bg-[#DC2626] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ width: m.tputPct }}
                  />
                </div>
                <div className="mt-1.5 text-[11px] text-[#52525B]">{m.tputNote}</div>
              </div>

              <div>
                <div className="mb-2 flex justify-between">
                  <span className="tracking-wider text-[#52525B] uppercase">
                    Memory Efficiency
                  </span>
                  <span className="font-bold text-[#09090B]">{m.mem}</span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                  <div
                    className="h-full rounded-full bg-[#09090B] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ width: m.memPct }}
                  />
                </div>
                <div className="mt-1.5 text-[11px] text-[#52525B]">{m.memNote}</div>
              </div>

              <div>
                <div className="mb-2 flex justify-between">
                  <span className="tracking-wider text-[#52525B] uppercase">
                    WebSocket / Async Readiness
                  </span>
                  <span className="font-bold text-[#09090B]">{m.async}</span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                  <div
                    className="h-full rounded-full bg-[#09090B] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ width: m.asyncPct }}
                  />
                </div>
                <div className="mt-1.5 text-[11px] text-[#52525B]">{m.asyncNote}</div>
              </div>
            </div>

            <div className="mt-8 rounded-xl border border-[#E4E4E2] bg-[#F9F9F8] p-5">
              <div className="mb-1 font-mono text-[10px] font-semibold tracking-widest text-[#DC2626] uppercase">
                When to choose this runtime
              </div>
              <p className="text-sm leading-relaxed text-[#09090B]">{m.when}</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03 — MODERN PHP STACK MATRIX + CODE CARD */}
      <section id="stack" className="border-b border-[#E4E4E2] bg-white py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="font-mono text-[10.5px] font-semibold tracking-[.16em] text-[#DC2626] uppercase">
                03 / Ecosystem &amp; Frameworks
              </span>
              <span className="h-[2px] w-8 bg-[#DC2626]" aria-hidden="true" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-[#09090B] sm:text-4xl">
              Three proven production stacks.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#52525B] sm:text-base">
              Every engagement uses clean domain boundaries, strict typing, and battle-tested
              packages matched to your product roadmap.
            </p>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#E4E4E2] overflow-hidden rounded-2xl border border-[#E4E4E2] bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
            {/* Card 1 */}
            <div className="flex flex-col justify-between border-t-4 border-t-[#DC2626] bg-[#F9F9F8] p-7">
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-[#DC2626] uppercase">
                    Full-Stack &amp; APIs
                  </span>
                  <span className="rounded-full bg-[#DC2626] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white uppercase">
                    Most Deployed
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-[#09090B]">Laravel 11 &amp; Livewire</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                  Rapid, maintainable SaaS builds with REST/GraphQL APIs, Cashier billing, Horizon
                  queues, Eloquent ORM, and Filament admin panels.
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5 font-mono text-[10px]">
                  {["Horizon", "Eloquent", "Filament", "Sanctum"].map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-[#E4E4E2] bg-white px-2 py-1 text-[#09090B]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-6 space-y-3 font-mono text-[11px]">
                  <div>
                    <div className="mb-1 flex justify-between text-[#52525B]">
                      <span>Velocity</span>
                      <span className="font-semibold text-[#09090B]">98%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-white">
                      <div className="h-full rounded-full bg-[#DC2626]" style={{ width: "98%" }} />
                    </div>
                  </div>
                  <div>
                    <div className="mb-1 flex justify-between text-[#52525B]">
                      <span>Ecosystem</span>
                      <span className="font-semibold text-[#09090B]">96%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-white">
                      <div className="h-full rounded-full bg-[#09090B]" style={{ width: "96%" }} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-7 flex justify-between border-t border-[#E4E4E2] pt-4 font-mono text-xs text-[#52525B]">
                <span>Ideal For</span>
                <span className="font-semibold text-[#09090B]">SaaS &amp; Marketplaces</span>
              </div>
            </div>

            {/* Card 2 */}
            <div className="flex flex-col justify-between bg-white p-7">
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-[#52525B] uppercase">
                    Enterprise Core
                  </span>
                  <span className="rounded-full border border-[#E4E4E2] bg-[#F3F3F1] px-2.5 py-0.5 font-mono text-[10px] text-[#09090B]">
                    Strict DI
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-[#09090B]">Symfony 7 &amp; API Platform</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                  Complex enterprise domains with strict dependency injection containers, Messenger
                  async buses, and auto-generated GraphQL/OpenAPI docs.
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5 font-mono text-[10px]">
                  {["Messenger", "Doctrine", "OpenAPI", "GraphQL"].map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-[#E4E4E2] bg-[#F9F9F8] px-2 py-1 text-[#09090B]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-6 space-y-3 font-mono text-[11px]">
                  <div>
                    <div className="mb-1 flex justify-between text-[#52525B]">
                      <span>Modularity</span>
                      <span className="font-semibold text-[#09090B]">99%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F9F9F8]">
                      <div className="h-full rounded-full bg-[#09090B]" style={{ width: "99%" }} />
                    </div>
                  </div>
                  <div>
                    <div className="mb-1 flex justify-between text-[#52525B]">
                      <span>Throughput</span>
                      <span className="font-semibold text-[#DC2626]">94%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F9F9F8]">
                      <div className="h-full rounded-full bg-[#DC2626]" style={{ width: "94%" }} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-7 flex justify-between border-t border-[#E4E4E2] pt-4 font-mono text-xs text-[#52525B]">
                <span>Ideal For</span>
                <span className="font-semibold text-[#09090B]">FinTech &amp; B2B ERP</span>
              </div>
            </div>

            {/* Card 3 */}
            <div className="flex flex-col justify-between bg-white p-7">
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-[#52525B] uppercase">
                    Commerce &amp; Web
                  </span>
                  <span className="rounded-full border border-[#E4E4E2] bg-[#F3F3F1] px-2.5 py-0.5 font-mono text-[10px] text-[#09090B]">
                    Multi-Tenant
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-[#09090B]">Custom CMS &amp; E-Commerce</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                  High-throughput WooCommerce storefronts, headless WordPress APIs, custom payment
                  gateways, and scalable multi-tenant content platforms.
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5 font-mono text-[10px]">
                  {["WooCommerce", "Headless WP", "Stripe", "Redis"].map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-[#E4E4E2] bg-[#F9F9F8] px-2 py-1 text-[#09090B]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-6 space-y-3 font-mono text-[11px]">
                  <div>
                    <div className="mb-1 flex justify-between text-[#52525B]">
                      <span>Scale Ready</span>
                      <span className="font-semibold text-[#09090B]">91%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F9F9F8]">
                      <div className="h-full rounded-full bg-[#09090B]" style={{ width: "91%" }} />
                    </div>
                  </div>
                  <div>
                    <div className="mb-1 flex justify-between text-[#52525B]">
                      <span>Customizability</span>
                      <span className="font-semibold text-[#DC2626]">95%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F9F9F8]">
                      <div className="h-full rounded-full bg-[#DC2626]" style={{ width: "95%" }} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-7 flex justify-between border-t border-[#E4E4E2] pt-4 font-mono text-xs text-[#52525B]">
                <span>Ideal For</span>
                <span className="font-semibold text-[#09090B]">Retail &amp; Publishing</span>
              </div>
            </div>
          </div>

          {/* Interactive PHP Code Card */}
          <div className="mt-12 overflow-hidden rounded-2xl border border-zinc-800 bg-[#09090B] shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 bg-[#141416] px-4 py-3">
              <div className="flex flex-wrap items-center gap-1" role="tablist" aria-label="PHP Code Examples">
                {(Object.keys(PHP_SAMPLES) as PhpTabKey[]).map((key) => {
                  const active = codeTab === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setCodeTab(key)}
                      className={`rounded-md px-3 py-1.5 font-mono text-[11px] transition-colors ${
                        active
                          ? "bg-[#DC2626] font-semibold text-white"
                          : "font-medium text-zinc-400 hover:text-white"
                      }`}
                    >
                      {PHP_SAMPLES[key].label}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="rounded-md bg-zinc-800 px-3 py-1.5 font-mono text-[11px] text-zinc-300 transition-colors hover:bg-[#DC2626] hover:text-white"
              >
                {copied ? "Copied" : "Copy Code"}
              </button>
            </div>

            <div className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-zinc-200 sm:text-[13px]">
              <table className="w-full border-collapse">
                <tbody>
                  {sample.lines.map((line, index) => (
                    <tr key={index}>
                      <td className="w-8 pr-4 text-right text-zinc-600 select-none">
                        {index + 1}
                      </td>
                      <td className="whitespace-pre">{line}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-800 bg-[#0F0F11] px-5 py-3.5 font-mono text-[11px]">
              <span className="flex items-center gap-2 text-zinc-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span>{sample.status}</span>
              </span>
              <span className="font-semibold text-[#F87171]">{sample.throughput}</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04 — RELIABILITY & MIGRATION */}
      <section id="modernize" className="border-b border-[#E4E4E2] bg-[#F9F9F8] py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="font-mono text-[10.5px] font-semibold tracking-[.16em] text-[#DC2626] uppercase">
                04 / Reliability &amp; Migration
              </span>
              <span className="h-[2px] w-8 bg-[#DC2626]" aria-hidden="true" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-[#09090B] sm:text-4xl">
              Built to outlast quick scripts.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#52525B] sm:text-base">
              Strict static analysis, automated refactors, and cloud-native operations that keep
              your PHP platform fast and maintainable for years.
            </p>
          </div>

          <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#E4E4E2] bg-white md:grid-cols-2">
            <div className="border-b border-[#E4E4E2] p-7 transition-colors hover:bg-[#F9F9F8]/60 sm:p-9 md:border-r">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#DC2626]">01</span>
                <span className="rounded border border-red-200 bg-[#FEF2F2] px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#DC2626] uppercase">
                  Rector
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#09090B]">PHP 7.x &rarr; 8.4 Upgrades</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                Automated Rector refactors, typed properties, backed enums, readonly DTOs, and
                zero-downtime blue/green cutovers from legacy monoliths.
              </p>
            </div>

            <div className="border-b border-[#E4E4E2] p-7 transition-colors hover:bg-[#F9F9F8]/60 sm:p-9">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#DC2626]">02</span>
                <span className="rounded border border-[#E4E4E2] bg-[#F3F3F1] px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-[#52525B] uppercase">
                  Async
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#09090B]">Queues, Redis &amp; Horizon</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                Decoupled background workers with rate limiting, exponential retry backoff,
                idempotent job guards, and real-time queue telemetry dashboards.
              </p>
            </div>

            <div className="border-b border-[#E4E4E2] p-7 transition-colors hover:bg-[#F9F9F8]/60 sm:p-9 md:border-r md:border-b-0">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#DC2626]">03</span>
                <span className="rounded border border-[#E4E4E2] bg-[#F3F3F1] px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-[#52525B] uppercase">
                  Level 8
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#09090B]">Type Safety &amp; Testing</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                PHPStan Level 8 static analysis, Pest feature and architecture test suites, Laravel
                Pint formatting, and strict CI/CD gates on every pull request.
              </p>
            </div>

            <div className="p-7 transition-colors hover:bg-[#F9F9F8]/60 sm:p-9">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#DC2626]">04</span>
                <span className="rounded border border-[#E4E4E2] bg-[#F3F3F1] px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-[#52525B] uppercase">
                  DevOps
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#09090B]">Cloud &amp; Container Ops</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                Multi-stage Docker builds, FrankenPHP worker images, zero-downtime Kubernetes/Vapor
                deployments, and OpenTelemetry observability.
              </p>
            </div>
          </div>
        </div>
      </section>

      <FaqAccordionSection faq={PHP_FAQ} variant="split" />
      <BottomCtaSection bottomCta={PHP_BOTTOM_CTA} />
    </>
  );
}
