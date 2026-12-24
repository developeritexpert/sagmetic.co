"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { ServicePageData } from "@/components/services/service-page.types";

type CodeTabId = "router" | "action" | "middleware";
type StrategyId = "isr" | "ssr";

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
const CMT = ({ children }: { children: string }) => (
  <span className="text-zinc-500">{children}</span>
);

const CODE_TABS: Record<
  CodeTabId,
  {
    label: string;
    status: string;
    meta: string;
    raw: string;
    lines: CodeLine[];
  }
> = {
  router: {
    label: "App Router",
    status: "EDGE 200 · ~8ms TTFB · ISR Cached",
    meta: "Next.js 15 · Async Params",
    raw: `// app/products/[slug]/page.tsx
export const revalidate = 3600;

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  return <ProductView product={product} />;
}`,
    lines: [
      { num: 1, content: <CMT>{"// app/products/[slug]/page.tsx"}</CMT> },
      {
        num: 2,
        content: (
          <>
            <KW>export const</KW> revalidate = <TY>3600</TY>;
          </>
        ),
      },
      { num: 3, content: "\u00A0" },
      {
        num: 4,
        content: (
          <>
            <KW>export default async function</KW> <FN>ProductPage</FN>({"{"}
          </>
        ),
      },
      { num: 5, content: "  params," },
      { num: 6, content: "}: {" },
      {
        num: 7,
        content: (
          <>
            {"  "}params: Promise&lt;{"{ slug: "}
            <FN>string</FN>
            {" }"}&gt;;
          </>
        ),
      },
      { num: 8, content: "}) {" },
      {
        num: 9,
        content: (
          <>
            {"  "}
            <KW>const</KW> {"{ slug }"} = <KW>await</KW> params;
          </>
        ),
      },
      {
        num: 10,
        content: (
          <>
            {"  "}
            <KW>const</KW> product = <KW>await</KW>{" "}
            <FN>getProductBySlug</FN>(slug);
          </>
        ),
      },
      { num: 11, content: "\u00A0" },
      {
        num: 12,
        content: (
          <>
            {"  "}
            <KW>return</KW> &lt;<FN>ProductView</FN> product={"{"}product{"}"}{" "}
            /&gt;;
          </>
        ),
      },
      { num: 13, content: "}" },
    ],
  },
  action: {
    label: "Server Action",
    status: "200 OK · Cache Revalidated",
    meta: "Server Action · revalidatePath",
    raw: `// app/actions/orders.ts
'use server';

import { revalidatePath } from 'next/cache';
import { db } from '@/lib/db';

export async function createOrder(formData: FormData) {
  const sku = String(formData.get('sku'));
  const order = await db.orders.insert({ sku, status: 'pending' });

  revalidatePath('/dashboard/orders');
  return { ok: true, id: order.id };
}`,
    lines: [
      { num: 1, content: <CMT>{"// app/actions/orders.ts"}</CMT> },
      {
        num: 2,
        content: (
          <>
            <STR>{"'use server'"}</STR>;
          </>
        ),
      },
      { num: 3, content: "\u00A0" },
      {
        num: 4,
        content: (
          <>
            <KW>import</KW> {"{ revalidatePath }"} <KW>from</KW>{" "}
            <STR>{"'next/cache'"}</STR>;
          </>
        ),
      },
      {
        num: 5,
        content: (
          <>
            <KW>import</KW> {"{ db }"} <KW>from</KW>{" "}
            <STR>{"'@/lib/db'"}</STR>;
          </>
        ),
      },
      { num: 6, content: "\u00A0" },
      {
        num: 7,
        content: (
          <>
            <KW>export async function</KW> <FN>createOrder</FN>(formData:
            FormData) {"{"}
          </>
        ),
      },
      {
        num: 8,
        content: (
          <>
            {"  "}
            <KW>const</KW> sku = <FN>String</FN>(formData.<FN>get</FN>(
            <STR>{"'sku'"}</STR>));
          </>
        ),
      },
      {
        num: 9,
        content: (
          <>
            {"  "}
            <KW>const</KW> order = <KW>await</KW> db.orders.<FN>insert</FN>(
            {"{ sku, status: "}
            <STR>{"'pending'"}</STR>
            {" }"});
          </>
        ),
      },
      { num: 10, content: "\u00A0" },
      {
        num: 11,
        content: (
          <>
            {"  "}
            <FN>revalidatePath</FN>(<STR>{"'/dashboard/orders'"}</STR>);
          </>
        ),
      },
      {
        num: 12,
        content: (
          <>
            {"  "}
            <KW>return</KW> {"{ ok: "}
            <TY>true</TY>
            {", id: order.id }"};
          </>
        ),
      },
      { num: 13, content: "}" },
    ],
  },
  middleware: {
    label: "Middleware",
    status: "EDGE REWRITE · ~4ms Global Routing",
    meta: "Middleware · Multi-Tenant",
    raw: `// middleware.ts
import { NextResponse, type NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  const host = req.headers.get('host') ?? '';
  const tenant = host.split('.')[0];

  if (tenant && tenant !== 'www') {
    const url = req.nextUrl.clone();
    url.pathname = \`/tenants/\${tenant}\${url.pathname}\`;
    return NextResponse.rewrite(url);
  }
  return NextResponse.next();
}`,
    lines: [
      { num: 1, content: <CMT>{"// middleware.ts"}</CMT> },
      {
        num: 2,
        content: (
          <>
            <KW>import</KW> {"{ NextResponse, "}
            <KW>type</KW>
            {" NextRequest }"} <KW>from</KW> <STR>{"'next/server'"}</STR>;
          </>
        ),
      },
      { num: 3, content: "\u00A0" },
      {
        num: 4,
        content: (
          <>
            <KW>export function</KW> <FN>middleware</FN>(req: NextRequest) {"{"}
          </>
        ),
      },
      {
        num: 5,
        content: (
          <>
            {"  "}
            <KW>const</KW> host = req.headers.<FN>get</FN>(
            <STR>{"'host'"}</STR>) ?? <STR>{"''"}</STR>;
          </>
        ),
      },
      {
        num: 6,
        content: (
          <>
            {"  "}
            <KW>const</KW> tenant = host.<FN>split</FN>(<STR>{"'.'"}</STR>)[
            <TY>0</TY>];
          </>
        ),
      },
      { num: 7, content: "\u00A0" },
      {
        num: 8,
        content: (
          <>
            {"  "}
            <KW>if</KW> (tenant &amp;&amp; tenant !== <STR>{"'www'"}</STR>)
            {" {"}
          </>
        ),
      },
      {
        num: 9,
        content: (
          <>
            {"    "}
            <KW>const</KW> url = req.nextUrl.<FN>clone</FN>();
          </>
        ),
      },
      {
        num: 10,
        content: (
          <>
            {"    "}url.pathname ={" "}
            <STR>{"`/tenants/${tenant}${url.pathname}`"}</STR>;
          </>
        ),
      },
      {
        num: 11,
        content: (
          <>
            {"    "}
            <KW>return</KW> NextResponse.<FN>rewrite</FN>(url);
          </>
        ),
      },
      { num: 12, content: "  }" },
      {
        num: 13,
        content: (
          <>
            {"  "}
            <KW>return</KW> NextResponse.<FN>next</FN>();
          </>
        ),
      },
      { num: 14, content: "}" },
    ],
  },
};

const STRATEGY_MODES: Record<
  StrategyId,
  {
    title: string;
    desc: string;
    badge: string;
    ttfb: string;
    ttfbPct: string;
    ttfbNote: string;
    seo: string;
    seoPct: string;
    seoNote: string;
    fresh: string;
    freshPct: string;
    freshNote: string;
    cost: string;
    costPct: string;
    costNote: string;
    when: string;
  }
> = {
  isr: {
    title: "Static & Incremental Static Regeneration (PPR)",
    desc: "Serve an instant pre-rendered shell from the global CDN edge while selectively streaming personalized Suspense holes in parallel—revalidated on demand with tags.",
    badge: "Edge Cached · Instant Shell",
    ttfb: "~8–18 ms",
    ttfbPct: "96%",
    ttfbNote: "Served directly from nearest edge POP without origin round-trips",
    seo: "98% Hit Rate",
    seoPct: "98%",
    seoNote: "Full semantic HTML ready for crawlers with predictable TTFB",
    fresh: "On-Demand Tags",
    freshPct: "78%",
    freshNote: "Instant cache busting via revalidatePath / revalidateTag",
    cost: "94% Efficient",
    costPct: "94%",
    costNote: "Minimal serverless invocations even under viral traffic spikes",
    when: "Ideal for marketing sites, e-commerce catalogs, documentation hubs, and high-traffic content platforms where sub-20ms edge speed, SEO dominance, and low hosting bills matter most.",
  },
  ssr: {
    title: "Dynamic SSR with Suspense Streaming",
    desc: "Render every request dynamically on the server with real-time database queries and user-specific session context—streaming UI chunks as data resolves.",
    badge: "Real-Time · Per-Request",
    ttfb: "~65–140 ms",
    ttfbPct: "62%",
    ttfbNote: "Depends on origin database latency and concurrent compute",
    seo: "100% Dynamic HTML",
    seoPct: "82%",
    seoNote: "Always fresh per request with lower CDN edge cache reuse",
    fresh: "100% Real-Time",
    freshPct: "100%",
    freshNote:
      "Zero stale windows—reflects live permissions, carts, and prices",
    cost: "64% Efficient",
    costPct: "64%",
    costNote: "Higher server compute per visit; scales via horizontal replicas",
    when: "Best for authenticated SaaS dashboards, live analytics portals, dynamic checkout flows, and highly personalized feeds where data changes on every request.",
  },
};

const NEXT_STATS: ServicePageData["stats"] = [
  {
    value: "Next.js 15",
    label: "Framework",
    note: "App Router & React 19 ready.",
  },
  {
    value: "~99+",
    label: "Performance",
    note: "Core Web Vitals & Lighthouse tuned.",
  },
  {
    value: "<50ms",
    label: "Response Time",
    note: "Global Edge TTFB on cached shells.",
  },
  {
    value: "ISR / PPR",
    label: "Caching Model",
    note: "Hybrid static + streamed dynamic data.",
  },
];

const NEXT_STACK_PILLARS = [
  {
    eyebrow: "CORE ROUTING",
    badge: "Most Deployed",
    featured: true,
    title: "App Router & RSC",
    description:
      "Nested layouts, parallel routes, Suspense streaming, and async params for ultra-lean server-rendered React 19 experiences.",
    tags: ["RSC", "PPR", "Suspense", "Async Params"],
    metrics: [
      { label: "Edge Performance", value: "98%", accent: true },
      { label: "SEO Readiness", value: "99%", accent: false },
    ],
    footerLabel: "Ideal For",
    footerValue: "SaaS & Commerce",
  },
  {
    eyebrow: "BACKEND-FOR-FRONTEND",
    badge: "Type-Safe",
    featured: false,
    title: "API Routes & BFF Layer",
    description:
      "Co-located Route Handlers, Zod-validated Server Actions, webhooks, and typed aggregation over microservices or Postgres/Drizzle.",
    tags: ["Server Actions", "Route Handlers", "Zod", "Drizzle"],
    metrics: [
      { label: "Type Safety", value: "99%", accent: false },
      { label: "Mutation Speed", value: "94%", accent: true },
    ],
    footerLabel: "Ideal For",
    footerValue: "Full-Stack Apps",
  },
  {
    eyebrow: "GLOBAL SECURITY",
    badge: "Zero Latency",
    featured: false,
    title: "Edge Middleware & Auth",
    description:
      "JWT session verification, geo-routing, A/B testing, rate limiting, and multi-tenant subdomain rewrites before requests hit origin.",
    tags: ["Auth.js / Clerk", "Geo-Routing", "RBAC", "Rate Limit"],
    metrics: [
      { label: "Edge Cold Start", value: "97%", accent: true },
      { label: "Security Posture", value: "98%", accent: false },
    ],
    footerLabel: "Ideal For",
    footerValue: "Multi-Tenant SaaS",
  },
];

const SCALE_ITEMS = [
  {
    num: "01",
    badge: "Zero Downtime",
    highlight: true,
    title: "Pages → App Router Migration",
    description:
      "Co-existing incremental migrations from legacy pages/ routes to the App Router—adopting RSC, Server Actions, and async params route by route.",
  },
  {
    num: "02",
    badge: "Wildcard DNS",
    highlight: false,
    title: "Multi-Tenant SaaS & Subdomains",
    description:
      "Dynamic host-based routing in Middleware supporting custom customer domains, isolated tenant branding, and per-tenant cache keys.",
  },
  {
    num: "03",
    badge: "99+ Lighthouse",
    highlight: false,
    title: "Image, Font & Bundle Optimization",
    description:
      "Strict next/image AVIF/WebP pipelines, zero-CLS next/font subsets, dynamic imports, and automated bundle-analyzer budgets in CI.",
  },
  {
    num: "04",
    badge: "No Lock-In",
    highlight: false,
    title: "Vercel, AWS & Docker Self-Hosting",
    description:
      "Deploy effortlessly to Vercel, AWS ECS/Lambda (OpenNext), or self-hosted Kubernetes using slim output: 'standalone' Docker images and Redis cache handlers.",
  },
];

const NEXT_FAQ: ServicePageData["faq"] = {
  eyebrow: "05 / FAQ",
  heading: "Common Next.js questions",
  description:
    "Architecture, self-hosting, caching invalidation, and incremental migration timelines.",
  defaultOpenIndex: 0,
  items: [
    {
      question: "Why move from the Pages Router to the Next.js 15 App Router?",
      paragraphs: [
        "The App Router unlocks React Server Components, nested layouts, streaming Suspense, and Partial Prerendering—cutting client-side JavaScript dramatically while simplifying data fetching and mutations with Server Actions.",
      ],
    },
    {
      question: "Can we self-host Next.js on AWS or Docker without Vercel?",
      paragraphs: [
        "Yes. We configure Next.js with output: 'standalone' inside lean multi-stage Docker images, paired with a shared Redis incremental cache handler so multi-pod Kubernetes or AWS ECS deployments stay 100% consistent.",
      ],
    },
    {
      question: "How do you manage caching and ISR invalidation cleanly?",
      paragraphs: [
        "Next.js 15 defaults to explicit opt-in caching. We tag every shared fetch with granular cache keys and trigger instant updates via revalidateTag() or revalidatePath() inside webhooks and Server Actions.",
      ],
    },
    {
      question: "How long does a typical Pages-to-App Router migration take?",
      paragraphs: [
        "Because both routers coexist cleanly in Next.js, we migrate incrementally in 2–6 weeks depending on route count and third-party libraries—starting with high-traffic SEO pages while keeping production shipping uninterrupted.",
      ],
    },
  ],
};

const NEXT_BOTTOM_CTA: ServicePageData["bottomCta"] = {
  heading: "Ready to ship your Next.js platform?",
  description:
    "Speak directly with our senior Next.js architects to scope your greenfield build, App Router migration, or self-hosted edge architecture.",
  primaryCta: { label: "Scope a Next.js Build", href: "/contact?topic=next-js" },
  secondaryCta: { label: "View Engineering Services", href: "/services" },
};

export function NextJsPageSections() {
  const [activeCodeTab, setActiveCodeTab] = useState<CodeTabId>("router");
  const [copied, setCopied] = useState(false);
  const [strategy, setStrategy] = useState<StrategyId>("isr");

  const activeSnippet = CODE_TABS[activeCodeTab];
  const currentStrategy = STRATEGY_MODES[strategy];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeSnippet.raw);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      {/* SECTION 01 — SPLIT HERO (#overview) */}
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

        <div className="relative z-10 mx-auto w-[min(1160px,calc(100%-48px))] pt-6 pb-12 max-[560px]:w-[calc(100%-32px)] lg:pt-8 lg:pb-14">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Column */}
            <div className="lg:col-span-6">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border-light)] bg-white px-3 py-1 font-mono text-[10px] font-medium tracking-[.04em] text-[var(--text-muted)]">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                  aria-hidden="true"
                />
                <span>Next.js 15 · App Router, PPR &amp; Edge Middleware</span>
              </div>

              <h1 className="text-4xl font-extrabold leading-[1.04] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[52px]">
                Next.js applications built for{" "}
                <span className="text-[var(--accent)]">edge speed</span>.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">
                We architect, ship, and scale full-stack Next.js 15 platforms
                with the App Router, Partial Prerendering, Server Actions, and
                global Edge Middleware—engineered for sub-50ms TTFB and
                rock-solid SEO.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact?topic=next-js"
                  className="inline-flex min-h-10 items-center justify-center rounded-[6px] bg-[var(--accent)] px-5 text-[12.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
                >
                  Start a Next.js Build &rarr;
                </Link>
                <a
                  href="#strategy"
                  className="inline-flex min-h-10 items-center justify-center rounded-[6px] border border-[var(--border-light)] bg-white px-5 text-[12.5px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)]"
                >
                  Explore Strategy
                </a>
              </div>
            </div>

            {/* Right Column: Next.js Isometric Cloud & Edge Visual */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto max-w-[460px] overflow-hidden rounded-2xl">
                <img
                  src="/fameworks/next.webp"
                  alt="Next.js cloud, edge middleware, laptop, and mobile architecture"
                  className="h-auto w-full scale-[1.03] select-none object-contain mix-blend-multiply"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <ServiceStatsBar stats={NEXT_STATS} />

      {/* SECTION 02 — INTERACTIVE RENDERING STRATEGY SWITCHER (#strategy) */}
      <section
        id="strategy"
        className="border-b border-[#E4E4E2] bg-[#F9F9F8] py-16 lg:py-24"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(228, 228, 226, 0.55) 1px, transparent 1px), linear-gradient(to bottom, rgba(228, 228, 226, 0.55) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      >
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                02 / RENDERING STRATEGY
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Static speed meets dynamic depth.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Toggle between hybrid Static/ISR (with Partial Prerendering) and
                full Dynamic SSR streaming to compare edge latency, cache hit
                rates, and compute efficiency.
              </p>
            </div>

            <div
              className="inline-flex shrink-0 gap-1 rounded-full border border-[#E4E4E2] bg-white p-1"
              role="group"
              aria-label="Rendering Strategy Switcher"
            >
              <button
                type="button"
                onClick={() => setStrategy("isr")}
                className={`rounded-full px-4 py-2.5 font-mono text-xs transition-colors ${
                  strategy === "isr"
                    ? "bg-[var(--accent)] font-semibold text-white"
                    : "font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                Static &amp; ISR (PPR)
              </button>
              <button
                type="button"
                onClick={() => setStrategy("ssr")}
                className={`rounded-full px-4 py-2.5 font-mono text-xs transition-colors ${
                  strategy === "ssr"
                    ? "bg-[#09090B] font-semibold text-white"
                    : "font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                Dynamic SSR (Streaming)
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E4E4E2] bg-white p-6 shadow-xs sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4E4E2] pb-6">
              <div>
                <h3 className="text-2xl font-bold text-[var(--text-primary)]">
                  {currentStrategy.title}
                </h3>
                <p className="mt-1 max-w-2xl text-sm text-[var(--text-secondary)]">
                  {currentStrategy.desc}
                </p>
              </div>
              <span className="rounded-full border border-red-200 bg-[var(--accent-soft)] px-3 py-1 font-mono text-xs font-semibold text-[var(--accent)]">
                {currentStrategy.badge}
              </span>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-8 font-mono text-xs md:grid-cols-2">
              <div>
                <div className="mb-2 flex justify-between">
                  <span className="uppercase tracking-wider text-[var(--text-secondary)]">
                    TTFB / Edge Speed
                  </span>
                  <span className="font-bold text-[var(--accent)]">
                    {currentStrategy.ttfb}
                  </span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                  <div
                    className="h-full rounded-full bg-[var(--accent)] transition-all duration-500 ease-out"
                    style={{ width: currentStrategy.ttfbPct }}
                  />
                </div>
                <div className="mt-1.5 text-[11px] text-[var(--text-secondary)]">
                  {currentStrategy.ttfbNote}
                </div>
              </div>

              <div>
                <div className="mb-2 flex justify-between">
                  <span className="uppercase tracking-wider text-[var(--text-secondary)]">
                    SEO &amp; Cache Hit Rate
                  </span>
                  <span className="font-bold text-[var(--accent)]">
                    {currentStrategy.seo}
                  </span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                  <div
                    className="h-full rounded-full bg-[var(--accent)] transition-all duration-500 ease-out"
                    style={{ width: currentStrategy.seoPct }}
                  />
                </div>
                <div className="mt-1.5 text-[11px] text-[var(--text-secondary)]">
                  {currentStrategy.seoNote}
                </div>
              </div>

              <div>
                <div className="mb-2 flex justify-between">
                  <span className="uppercase tracking-wider text-[var(--text-secondary)]">
                    Freshness / Personalization
                  </span>
                  <span className="font-bold text-[var(--text-primary)]">
                    {currentStrategy.fresh}
                  </span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                  <div
                    className="h-full rounded-full bg-[#09090B] transition-all duration-500 ease-out"
                    style={{ width: currentStrategy.freshPct }}
                  />
                </div>
                <div className="mt-1.5 text-[11px] text-[var(--text-secondary)]">
                  {currentStrategy.freshNote}
                </div>
              </div>

              <div>
                <div className="mb-2 flex justify-between">
                  <span className="uppercase tracking-wider text-[var(--text-secondary)]">
                    Compute Cost Efficiency
                  </span>
                  <span className="font-bold text-[var(--text-primary)]">
                    {currentStrategy.cost}
                  </span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                  <div
                    className="h-full rounded-full bg-[#09090B] transition-all duration-500 ease-out"
                    style={{ width: currentStrategy.costPct }}
                  />
                </div>
                <div className="mt-1.5 text-[11px] text-[var(--text-secondary)]">
                  {currentStrategy.costNote}
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-xl border border-[#E4E4E2] bg-[#F9F9F8] p-5">
              <div className="mb-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--accent)]">
                When to choose this strategy
              </div>
              <p className="text-sm leading-relaxed text-[var(--text-primary)]">
                {currentStrategy.when}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03 — 3-COLUMN HAIRLINE GRID (#stack) */}
      <section id="stack" className="border-b border-[#E4E4E2] bg-white py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              03 / NEXT.JS ARCHITECTURE
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Three core architectural pillars.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Clean boundaries between server rendering, data mutations, and
              edge request routing across every Next.js 15 platform we ship.
            </p>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#E4E4E2] overflow-hidden rounded-2xl border border-[#E4E4E2] bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
            {NEXT_STACK_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className={`flex flex-col justify-between p-7 ${
                  pillar.featured
                    ? "border-t-4 border-t-[var(--accent)] bg-[#F9F9F8]"
                    : "bg-white"
                }`}
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span
                      className={`font-mono text-[11px] font-semibold uppercase tracking-wider ${
                        pillar.featured
                          ? "text-[var(--accent)]"
                          : "text-[var(--text-secondary)]"
                      }`}
                    >
                      {pillar.eyebrow}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                        pillar.featured
                          ? "bg-[var(--accent)] uppercase text-white"
                          : "border border-[#E4E4E2] bg-[#F3F3F1] text-[var(--text-primary)]"
                      }`}
                    >
                      {pillar.badge}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-[var(--text-primary)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {pillar.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5 font-mono text-[10px]">
                    {pillar.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded border border-[#E4E4E2] px-2 py-1 text-[var(--text-primary)] ${
                          pillar.featured ? "bg-white" : "bg-[#F9F9F8]"
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 space-y-3 font-mono text-[11px]">
                    {pillar.metrics.map((metric) => (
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
                            pillar.featured ? "bg-white" : "bg-[#F9F9F8]"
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
                  <span>{pillar.footerLabel}</span>
                  <span className="font-semibold text-[var(--text-primary)]">
                    {pillar.footerValue}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 04 — 2x2 HAIRLINE GRID (#scale) */}
      <section id="scale" className="border-b border-[#E4E4E2] bg-[#F9F9F8] py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              04 / MIGRATION &amp; SCALE
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Built to run anywhere, at any scale.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Incremental upgrades, multi-tenant architecture, and portable
              container builds with zero vendor lock-in.
            </p>
          </div>

          <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#E4E4E2] bg-white md:grid-cols-2">
            {SCALE_ITEMS.map((item, idx) => (
              <div
                key={item.num}
                className={`p-7 transition-colors hover:bg-[#F9F9F8]/60 sm:p-9 ${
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
        <FaqAccordionSection faq={NEXT_FAQ} variant="split" />
      </div>
      <BottomCtaSection bottomCta={NEXT_BOTTOM_CTA} />
    </>
  );
}
