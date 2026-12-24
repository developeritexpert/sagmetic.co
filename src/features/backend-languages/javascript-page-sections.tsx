"use client";

import { useState, type ReactNode } from "react";
import {
  siAlpinedotjs,
  siAngular,
  siAstro,
  siBun,
  siFastify,
  siHono,
  siHtmx,
  siJavascript,
  siLit,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siNuxt,
  siPreact,
  siPrisma,
  siQwik,
  siReact,
  siRemix,
  siSvelte,
  siTanstack,
  siTrpc,
  siTypescript,
  siVuedotjs,
  siZod,
} from "simple-icons";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { ServiceHeroSection, ServiceStatsBar } from "@/components/services/hero-and-stats";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { ServicePageData } from "@/components/services/service-page.types";

export const JAVASCRIPT_HERO: ServicePageData["hero"] = {
  badge: "01 / FULL-STACK JS & TS ENGINEERING",
  titleSegments: [
    { text: "JavaScript & TypeScript\n", tone: "default" },
    { text: "engineered for\n", tone: "default" },
    { text: "speed.", tone: "accent" },
  ],
  description:
    "We architect, ship, and scale end-to-end typed platforms powered by Node.js 22, Bun, React 19, and Next.js—built for sub-10ms edge APIs and effortless product velocity.",
  primaryCta: { label: "Start a JS Build", href: "/contact?topic=javascript" },
  secondaryCta: { label: "Compare Runtimes", href: "#runtime" },
  highlights: [
    "Strict TypeScript 5.x",
    "Node.js 22 LTS & Bun",
    "Next.js, React 19 & Edge",
  ],
  visual: {
    type: "tech-grid",
    tiles: [
      { label: "JavaScript", short: "JS", brandIcon: siJavascript },
      { label: "TypeScript", short: "TS", brandIcon: siTypescript },
      { label: "Node.js", short: "NODE", brandIcon: siNodedotjs },
      { label: "Bun", short: "BUN", brandIcon: siBun },
      { label: "React", short: "RCT", brandIcon: siReact },
      { label: "Next.js", short: "NEXT", brandIcon: siNextdotjs },
      { label: "Vue.js", short: "VUE", brandIcon: siVuedotjs },
      { label: "Nuxt", short: "NUXT", brandIcon: siNuxt },
      { label: "Angular", short: "NG", brandIcon: siAngular },
      { label: "Svelte", short: "SVL", brandIcon: siSvelte },
      { label: "Astro", short: "AST", brandIcon: siAstro },
      { label: "Remix", short: "RMX", brandIcon: siRemix },
      { label: "Qwik", short: "QWK", brandIcon: siQwik },
      { label: "Preact", short: "PRC", brandIcon: siPreact },
      { label: "Lit", short: "LIT", brandIcon: siLit },
      { label: "Alpine.js", short: "ALP", brandIcon: siAlpinedotjs },
      { label: "HTMX", short: "HTMX", brandIcon: siHtmx },
      { label: "TanStack", short: "TAN", brandIcon: siTanstack },
      { label: "Fastify", short: "FST", brandIcon: siFastify },
      { label: "NestJS", short: "NEST", brandIcon: siNestjs },
      { label: "Hono", short: "HONO", brandIcon: siHono },
      { label: "tRPC", short: "TRPC", brandIcon: siTrpc },
      { label: "Zod", short: "ZOD", brandIcon: siZod },
      { label: "Prisma", short: "PRS", brandIcon: siPrisma },
    ],
  },
};

const JAVASCRIPT_STATS: ServicePageData["stats"] = [
  { value: "TS 5.x", label: "LANGUAGE", note: "Strict Mode Across Repos" },
  { value: "~8ms", label: "LATENCY", note: "Edge API Cold & Warm" },
  { value: "99.99%", label: "AVAILABILITY", note: "Multi-Region Uptime" },
  { value: "E2E", label: "TYPED", note: "Shared DTOs & Schemas" },
];

const JAVASCRIPT_FAQ: ServicePageData["faq"] = {
  eyebrow: "05 / FAQ",
  heading: "Common JS & TypeScript questions.",
  description:
    "Answers on Node.js 22 vs Bun, incremental TypeScript migrations, end-to-end type safety, and CI/CD.",
  defaultOpenIndex: 0,
  items: [
    {
      question: "Should we choose Node.js 22 LTS or Bun for a new backend?",
      paragraphs: [
        "Choose Node.js 22 LTS for mission-critical enterprise services requiring guaranteed LTS windows and every native npm/OpenTelemetry integration. Choose Bun or Edge runtimes for ultra-fast APIs, internal tooling, and latency-sensitive serverless endpoints.",
      ],
    },
    {
      question: "Can you migrate our JavaScript app to TypeScript without stopping feature work?",
      paragraphs: [
        "Yes. We configure TypeScript with allowJs: true, enforce strict checks on all newly touched files, add Zod boundaries at API edges, and systematically convert legacy modules sprint by sprint.",
      ],
    },
    {
      question: "How do you ensure end-to-end type safety between frontend and backend?",
      paragraphs: [
        "In full-stack monorepos we share Zod schemas and TypeScript contracts directly via tRPC or generated OpenAPI clients, so breaking API changes fail immediately at compile time rather than in production.",
      ],
    },
    {
      question: "Do you handle CI/CD, testing, and cloud deployment as well?",
      paragraphs: [
        "Yes. Every project ships with Vitest unit tests, Playwright end-to-end suites, ESLint/Prettier enforcement, Turborepo caching, and automated deployments to Vercel, AWS, GCP, or Cloudflare.",
      ],
    },
  ],
};

const JAVASCRIPT_BOTTOM_CTA: ServicePageData["bottomCta"] = {
  heading: "Ready to ship faster with TypeScript?",
  description:
    "Meet directly with our full-stack JavaScript architects to scope your Next.js product, high-RPS Node/Fastify API, or monorepo migration.",
  primaryCta: { label: "Scope a JS Build", href: "/contact?topic=javascript" },
  secondaryCta: { label: "Explore Architecture", href: "/technology-architecture" },
};

type RuntimeKey = "node" | "bun";
type JsTabKey = "nextjs" | "bun" | "worker";

const RUNTIME_MODES: Record<
  RuntimeKey,
  {
    title: string;
    desc: string;
    badge: string;
    cold: string;
    coldPct: string;
    coldNote: string;
    tput: string;
    tputPct: string;
    tputNote: string;
    ts: string;
    tsPct: string;
    tsNote: string;
    eco: string;
    ecoPct: string;
    ecoNote: string;
    when: string;
  }
> = {
  node: {
    title: "Node.js 22 LTS (V8 Engine)",
    desc: "Battle-tested enterprise JavaScript runtime with built-in test runner, watch mode, deep APM observability, and 100% npm ecosystem compatibility.",
    badge: "Enterprise Standard • LTS",
    cold: "~42 ms",
    coldPct: "62%",
    coldNote: "Fast on warm containers; modest boot on serverless functions",
    tput: "28,000 req/s",
    tputPct: "72%",
    tputNote: "High concurrent I/O with Fastify / Hono on V8",
    ts: "Type-Stripping Flag",
    tsPct: "74%",
    tsNote: "Experimental native strip-types or compiled via tsc / esbuild",
    eco: "100% Native",
    ecoPct: "100%",
    ecoNote: "Every native C++ addon, OpenTelemetry SDK, and npm package works out of the box",
    when: "Ideal for core enterprise APIs, NestJS / Fastify backends, database-heavy microservices, and regulated teams requiring LTS support windows and full OpenTelemetry instrumentation.",
  },
  bun: {
    title: "Bun & Global Edge Runtimes",
    desc: "Built on JavaScriptCore / V8 isolates with native TypeScript execution, blazing package installation, and instant scale-to-zero latency.",
    badge: "Instant Boot • Edge-First",
    cold: "~6 ms",
    coldPct: "12%",
    coldNote: "Sub-10ms cold starts across global edge POPs",
    tput: "62,000 req/s",
    tputPct: "96%",
    tputNote: "Zero-overhead HTTP server and native WebSockets",
    ts: "Zero-Config Native",
    tsPct: "99%",
    tsNote: "Run .ts and .tsx files directly without a build step",
    eco: "94% Compatible",
    ecoPct: "94%",
    ecoNote: "Drop-in Node.js API support for most modern libraries",
    when: "Best for globally distributed edge APIs (Hono / Cloudflare Workers), fast CLI & monorepo tooling, latency-sensitive serverless functions, and high-throughput JSON gateways.",
  },
};

const KW = (text: string) => <span className="text-[#FF7B72]">{text}</span>;
const CALL = (text: string) => <span className="text-[#79C0FF]">{text}</span>;
const STR = (text: string) => <span className="text-[#A5D6FF]">{text}</span>;
const NUM = (text: string) => <span className="text-[#FFA657]">{text}</span>;

const JS_SAMPLES: Record<
  JsTabKey,
  { label: string; status: string; throughput: string; raw: string; lines: ReactNode[] }
> = {
  nextjs: {
    label: "Next.js API",
    status: "HTTP 200 • ~9ms • Edge V8",
    throughput: "Zod Validated • Strict TS",
    raw: `import { NextResponse } from 'next/server';
import { z } from 'zod';

const OrderSchema = z.object({
  planId: z.string().min(1),
  seats: z.number().int().positive(),
});

export async function POST(req: Request) {
  const input = OrderSchema.parse(await req.json());
  const session = await createCheckoutSession(input);
  return NextResponse.json({ id: session.id, url: session.url });
}`,
    lines: [
      <>
        {KW("import")} {"{ NextResponse }"} {KW("from")} {STR("'next/server'")};
      </>,
      <>
        {KW("import")} {"{ z }"} {KW("from")} {STR("'zod'")};
      </>,
      <>&nbsp;</>,
      <>
        {KW("const")} OrderSchema = z.{CALL("object")}({"{"}
      </>,
      <>
        {"  planId: z."}
        {CALL("string")}().{CALL("min")}({NUM("1")}),
      </>,
      <>
        {"  seats: z."}
        {CALL("number")}().{CALL("int")}().{CALL("positive")}(),
      </>,
      <>{"});"}</>,
      <>&nbsp;</>,
      <>
        {KW("export async function")} {CALL("POST")}(req: Request) {"{"}
      </>,
      <>
        {"  "}
        {KW("const")} input = OrderSchema.{CALL("parse")}({KW("await")} req.{CALL("json")}());
      </>,
      <>
        {"  "}
        {KW("const")} session = {KW("await")} {CALL("createCheckoutSession")}(input);
      </>,
      <>
        {"  "}
        {KW("return")} NextResponse.{CALL("json")}({"{"} id: session.id, url: session.url {"}"});
      </>,
      <>{"}"}</>,
    ],
  },
  bun: {
    label: "Bun / Edge",
    status: "HTTP 200 • ~4ms • Bun Isolate",
    throughput: "62,000 req/s • Native TS",
    raw: `import { Hono } from 'hono';

const app = new Hono();

app.get('/v1/health', (c) =>
  c.json({ ok: true, runtime: 'bun', region: 'edge-global' })
);

export default {
  port: 3000,
  fetch: app.fetch,
};`,
    lines: [
      <>
        {KW("import")} {"{ Hono }"} {KW("from")} {STR("'hono'")};
      </>,
      <>&nbsp;</>,
      <>
        {KW("const")} app = {KW("new")} {CALL("Hono")}();
      </>,
      <>&nbsp;</>,
      <>
        app.{CALL("get")}({STR("'/v1/health'")}, (c) =&gt;
      </>,
      <>
        {"  c."}
        {CALL("json")}({"{"} ok: {NUM("true")}, runtime: {STR("'bun'")}, region:{" "}
        {STR("'edge-global'")} {"}"})
      </>,
      <>);</>,
      <>&nbsp;</>,
      <>{KW("export default")} {"{"}</>,
      <>
        {"  port: "}
        {NUM("3000")},
      </>,
      <>{"  fetch: app.fetch,"}</>,
      <>{"};"}</>,
    ],
  },
  worker: {
    label: "Typed Worker",
    status: "202 QUEUED • BullMQ / Redis",
    throughput: "Retries: 3 • Typed Payload",
    raw: `import { Worker, Job } from 'bullmq';

interface InvoicePayload {
  invoiceId: string;
  tenantId: string;
}

export const invoiceWorker = new Worker<InvoicePayload>(
  'invoices',
  async (job: Job<InvoicePayload>) => {
    await reconcileInvoice(job.data.invoiceId, job.data.tenantId);
  },
  { connection: redis, concurrency: 12 }
);`,
    lines: [
      <>
        {KW("import")} {"{ Worker, Job }"} {KW("from")} {STR("'bullmq'")};
      </>,
      <>&nbsp;</>,
      <>
        {KW("interface")} {CALL("InvoicePayload")} {"{"}
      </>,
      <>
        {"  invoiceId: "}
        {CALL("string")};
      </>,
      <>
        {"  tenantId: "}
        {CALL("string")};
      </>,
      <>{"}"}</>,
      <>&nbsp;</>,
      <>
        {KW("export const")} invoiceWorker = {KW("new")} {CALL("Worker")}&lt;InvoicePayload&gt;(
      </>,
      <>
        {"  "}
        {STR("'invoices'")},
      </>,
      <>
        {"  "}
        {KW("async")} (job: Job&lt;InvoicePayload&gt;) =&gt; {"{"}
      </>,
      <>
        {"    "}
        {KW("await")} {CALL("reconcileInvoice")}(job.data.invoiceId, job.data.tenantId);
      </>,
      <>{"  },"}</>,
      <>
        {"  { connection: redis, concurrency: "}
        {NUM("12")} {"}"}
      </>,
      <>);</>,
    ],
  },
};

export function JavascriptPageSections() {
  const [runtimeMode, setRuntimeMode] = useState<RuntimeKey>("node");
  const [codeTab, setCodeTab] = useState<JsTabKey>("nextjs");
  const [copied, setCopied] = useState(false);

  const m = RUNTIME_MODES[runtimeMode];
  const sample = JS_SAMPLES[codeTab];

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
      <ServiceHeroSection hero={JAVASCRIPT_HERO} />
      <ServiceStatsBar stats={JAVASCRIPT_STATS} />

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
                Right runtime for every surface.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#52525B] sm:text-base">
                Compare enterprise Node.js 22 LTS stability against Bun and Edge isolate speed—and
                deploy each service where it performs best.
              </p>
            </div>

            <div
              className="inline-flex shrink-0 gap-1 rounded-full border border-[#E4E4E2] bg-white p-1"
              role="group"
              aria-label="JavaScript Runtime Switcher"
            >
              <button
                type="button"
                onClick={() => setRuntimeMode("node")}
                className={`rounded-full px-4 py-2 font-mono text-xs transition-colors ${
                  runtimeMode === "node"
                    ? "bg-[#DC2626] font-semibold text-white"
                    : "font-medium text-[#52525B] hover:text-[#09090B]"
                }`}
              >
                Node.js 22 LTS (V8)
              </button>
              <button
                type="button"
                onClick={() => setRuntimeMode("bun")}
                className={`rounded-full px-4 py-2 font-mono text-xs transition-colors ${
                  runtimeMode === "bun"
                    ? "bg-[#09090B] font-semibold text-white"
                    : "font-medium text-[#52525B] hover:text-[#09090B]"
                }`}
              >
                Bun / Edge Runtimes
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
                  <span className="tracking-wider text-[#52525B] uppercase">Cold Start Latency</span>
                  <span className="font-bold text-[#09090B]">{m.cold}</span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                  <div
                    className="h-full rounded-full bg-[#09090B] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ width: m.coldPct }}
                  />
                </div>
                <div className="mt-1.5 text-[11px] text-[#52525B]">{m.coldNote}</div>
              </div>

              <div>
                <div className="mb-2 flex justify-between">
                  <span className="tracking-wider text-[#52525B] uppercase">
                    Throughput (req/s)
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
                    TypeScript Native Execution
                  </span>
                  <span className="font-bold text-[#09090B]">{m.ts}</span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                  <div
                    className="h-full rounded-full bg-[#09090B] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ width: m.tsPct }}
                  />
                </div>
                <div className="mt-1.5 text-[11px] text-[#52525B]">{m.tsNote}</div>
              </div>

              <div>
                <div className="mb-2 flex justify-between">
                  <span className="tracking-wider text-[#52525B] uppercase">
                    Ecosystem Compatibility
                  </span>
                  <span className="font-bold text-[#DC2626]">{m.eco}</span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                  <div
                    className="h-full rounded-full bg-[#DC2626] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ width: m.ecoPct }}
                  />
                </div>
                <div className="mt-1.5 text-[11px] text-[#52525B]">{m.ecoNote}</div>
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

      {/* SECTION 03 — 3-COLUMN FULL-STACK MATRIX + CODE CARD */}
      <section id="stack" className="border-b border-[#E4E4E2] bg-white py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="font-mono text-[10.5px] font-semibold tracking-[.16em] text-[#DC2626] uppercase">
                03 / Full-Stack Matrix
              </span>
              <span className="h-[2px] w-8 bg-[#DC2626]" aria-hidden="true" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-[#09090B] sm:text-4xl">
              Three battle-tested JS/TS stacks.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#52525B] sm:text-base">
              Strict TypeScript, shared validation schemas, and predictable architecture from the
              React UI down to the database layer.
            </p>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#E4E4E2] overflow-hidden rounded-2xl border border-[#E4E4E2] bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
            {/* Card 1 */}
            <div className="flex flex-col justify-between border-t-4 border-t-[#DC2626] bg-[#F9F9F8] p-7">
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-[#DC2626] uppercase">
                    Web &amp; SaaS
                  </span>
                  <span className="rounded-full bg-[#DC2626] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white uppercase">
                    Most Deployed
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-[#09090B]">Next.js &amp; React</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                  App Router Server Components, streaming SSR, Server Actions, and end-to-end typed
                  SaaS dashboards with tRPC or Zod.
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5 font-mono text-[10px]">
                  {["App Router", "React 19", "tRPC", "Tailwind"].map((tag) => (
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
                      <span>Core Web Vitals</span>
                      <span className="font-semibold text-[#09090B]">95%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-white">
                      <div className="h-full rounded-full bg-[#09090B]" style={{ width: "95%" }} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-7 flex justify-between border-t border-[#E4E4E2] pt-4 font-mono text-xs text-[#52525B]">
                <span>Ideal For</span>
                <span className="font-semibold text-[#09090B]">SaaS &amp; Commerce</span>
              </div>
            </div>

            {/* Card 2 */}
            <div className="flex flex-col justify-between bg-white p-7">
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-[#52525B] uppercase">
                    Backend &amp; APIs
                  </span>
                  <span className="rounded-full border border-[#E4E4E2] bg-[#F3F3F1] px-2.5 py-0.5 font-mono text-[10px] text-[#09090B]">
                    High RPS
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-[#09090B]">
                  Node.js, Fastify &amp; NestJS
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                  Structured microservices, GraphQL federations, and schema-validated REST APIs
                  paired with Prisma, Drizzle ORM, and PostgreSQL.
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5 font-mono text-[10px]">
                  {["Fastify", "NestJS", "Drizzle", "OpenAPI"].map((tag) => (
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
                      <span>Throughput</span>
                      <span className="font-semibold text-[#DC2626]">94%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F9F9F8]">
                      <div className="h-full rounded-full bg-[#DC2626]" style={{ width: "94%" }} />
                    </div>
                  </div>
                  <div>
                    <div className="mb-1 flex justify-between text-[#52525B]">
                      <span>Modularity</span>
                      <span className="font-semibold text-[#09090B]">96%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F9F9F8]">
                      <div className="h-full rounded-full bg-[#09090B]" style={{ width: "96%" }} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-7 flex justify-between border-t border-[#E4E4E2] pt-4 font-mono text-xs text-[#52525B]">
                <span>Ideal For</span>
                <span className="font-semibold text-[#09090B]">B2B APIs &amp; FinTech</span>
              </div>
            </div>

            {/* Card 3 */}
            <div className="flex flex-col justify-between bg-white p-7">
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-[#52525B] uppercase">
                    Global Edge
                  </span>
                  <span className="rounded-full border border-[#E4E4E2] bg-[#F3F3F1] px-2.5 py-0.5 font-mono text-[10px] text-[#09090B]">
                    Zero Cold Start
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-[#09090B]">Vue / Nuxt &amp; Edge APIs</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                  Globally distributed web apps and ultra-lightweight Hono APIs deployed to
                  Cloudflare Workers, Vercel Edge, and Deno Deploy.
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5 font-mono text-[10px]">
                  {["Nuxt 3", "Hono", "Workers", "Pinia"].map((tag) => (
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
                      <span>Global Latency</span>
                      <span className="font-semibold text-[#DC2626]">97%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F9F9F8]">
                      <div className="h-full rounded-full bg-[#DC2626]" style={{ width: "97%" }} />
                    </div>
                  </div>
                  <div>
                    <div className="mb-1 flex justify-between text-[#52525B]">
                      <span>Bundle Efficiency</span>
                      <span className="font-semibold text-[#09090B]">95%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F9F9F8]">
                      <div className="h-full rounded-full bg-[#09090B]" style={{ width: "95%" }} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-7 flex justify-between border-t border-[#E4E4E2] pt-4 font-mono text-xs text-[#52525B]">
                <span>Ideal For</span>
                <span className="font-semibold text-[#09090B]">Global Content &amp; Edge</span>
              </div>
            </div>
          </div>

          {/* Interactive TypeScript Code Card */}
          <div className="mt-12 overflow-hidden rounded-2xl border border-zinc-800 bg-[#09090B] shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 bg-[#141416] px-4 py-3">
              <div className="flex flex-wrap items-center gap-1" role="tablist" aria-label="TypeScript Code Examples">
                {(Object.keys(JS_SAMPLES) as JsTabKey[]).map((key) => {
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
                      {JS_SAMPLES[key].label}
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

      {/* SECTION 04 — 2×2 MODERNIZATION & SCALING GRID */}
      <section id="scale" className="border-b border-[#E4E4E2] bg-[#F9F9F8] py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="font-mono text-[10.5px] font-semibold tracking-[.16em] text-[#DC2626] uppercase">
                04 / Modernization &amp; Scale
              </span>
              <span className="h-[2px] w-8 bg-[#DC2626]" aria-hidden="true" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-[#09090B] sm:text-4xl">
              Built for teams that outgrow prototypes.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#52525B] sm:text-base">
              Incremental refactors, monorepo governance, and real-time infrastructure that keep
              deployments fast as your codebase grows.
            </p>
          </div>

          <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#E4E4E2] bg-white md:grid-cols-2">
            <div className="border-b border-[#E4E4E2] p-7 transition-colors hover:bg-[#F9F9F8]/60 sm:p-9 md:border-r">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#DC2626]">01</span>
                <span className="rounded border border-red-200 bg-[#FEF2F2] px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#DC2626] uppercase">
                  Zero Downtime
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#09090B]">JS &rarr; TypeScript Migration</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                Incremental conversion of legacy untyped JavaScript codebases into strict TypeScript
                with Zod runtime guards and zero feature freezes.
              </p>
            </div>

            <div className="border-b border-[#E4E4E2] p-7 transition-colors hover:bg-[#F9F9F8]/60 sm:p-9">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#DC2626]">02</span>
                <span className="rounded border border-[#E4E4E2] bg-[#F3F3F1] px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-[#52525B] uppercase">
                  Shared Tooling
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#09090B]">Monorepos (Turborepo / pnpm)</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                Remote-cached CI pipelines uniting web apps, mobile packages, UI design systems, and
                API schemas inside a single fast workspace.
              </p>
            </div>

            <div className="border-b border-[#E4E4E2] p-7 transition-colors hover:bg-[#F9F9F8]/60 sm:p-9 md:border-r md:border-b-0">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#DC2626]">03</span>
                <span className="rounded border border-[#E4E4E2] bg-[#F3F3F1] px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-[#52525B] uppercase">
                  Event-Driven
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#09090B]">
                Real-Time WebSockets &amp; Queues
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                Low-latency collaborative cursors, live SSE feeds, and durable BullMQ / Redis
                background job queues with automatic retry backoff.
              </p>
            </div>

            <div className="p-7 transition-colors hover:bg-[#F9F9F8]/60 sm:p-9">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#DC2626]">04</span>
                <span className="rounded border border-[#E4E4E2] bg-[#F3F3F1] px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-[#52525B] uppercase">
                  95+ Lighthouse
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#09090B]">
                Core Web Vitals &amp; Bundle Optimization
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                Tree-shaking audits, code splitting, edge caching headers, and image/font
                optimization to drive sub-second LCP and zero layout shift.
              </p>
            </div>
          </div>
        </div>
      </section>

      <FaqAccordionSection faq={JAVASCRIPT_FAQ} variant="split" />
      <BottomCtaSection bottomCta={JAVASCRIPT_BOTTOM_CTA} />
    </>
  );
}
