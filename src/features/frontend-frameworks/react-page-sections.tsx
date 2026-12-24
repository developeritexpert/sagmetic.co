"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { ServicePageData } from "@/components/services/service-page.types";

type CodeTabId = "rsc" | "action" | "hook";
type RenderModeId = "rsc" | "csr";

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
    file: string;
    status: string;
    raw: string;
    lines: CodeLine[];
  }
> = {
  rsc: {
    label: "Server Component",
    file: "app/dashboard/MetricsPanel.tsx",
    status: "React 19 RSC · 0KB Client JS",
    raw: `// app/dashboard/MetricsPanel.tsx
import { db } from '@/lib/db';

export async function MetricsPanel({ orgId }: { orgId: string }) {
  const stats = await db.analytics.getSummary(orgId);

  return (
    <section className="grid grid-cols-3 gap-4">
      <MetricCard label="Active Users" value={stats.activeUsers} />
      <MetricCard label="P95 Latency" value={\`\${stats.p95Ms}ms\`} />
      <MetricCard label="Cache Hit" value={\`\${stats.cacheRate}%\`} />
    </section>
  );
}`,
    lines: [
      { num: 1, content: <CMT>{"// app/dashboard/MetricsPanel.tsx"}</CMT> },
      {
        num: 2,
        content: (
          <>
            <KW>import</KW> {"{ db }"} <KW>from</KW> <STR>{"'@/lib/db'"}</STR>;
          </>
        ),
      },
      { num: 3, content: "\u00A0" },
      {
        num: 4,
        content: (
          <>
            <KW>export async function</KW> <FN>MetricsPanel</FN>
            {"({ orgId }: { orgId: "}
            <TY>string</TY>
            {" }) {"}
          </>
        ),
      },
      {
        num: 5,
        content: (
          <>
            {"  "}
            <KW>const</KW> stats = <KW>await</KW> db.analytics.
            <FN>getSummary</FN>(orgId);
          </>
        ),
      },
      { num: 6, content: "\u00A0" },
      {
        num: 7,
        content: (
          <>
            {"  "}
            <KW>return</KW> (
          </>
        ),
      },
      {
        num: 8,
        content: (
          <>
            {"    "}&lt;<TY>section</TY> className=
            <STR>{'"grid grid-cols-3 gap-4"'}</STR>&gt;
          </>
        ),
      },
      {
        num: 9,
        content: (
          <>
            {"      "}&lt;<TY>MetricCard</TY> label=
            <STR>{'"Active Users"'}</STR> value={"{"}stats.activeUsers{"}"} /&gt;
          </>
        ),
      },
      {
        num: 10,
        content: (
          <>
            {"      "}&lt;<TY>MetricCard</TY> label=
            <STR>{'"P95 Latency"'}</STR> value={"{"}
            <STR>{"`${stats.p95Ms}ms`"}</STR>
            {"}"} /&gt;
          </>
        ),
      },
      {
        num: 11,
        content: (
          <>
            {"      "}&lt;<TY>MetricCard</TY> label=
            <STR>{'"Cache Hit"'}</STR> value={"{"}
            <STR>{"`${stats.cacheRate}%`"}</STR>
            {"}"} /&gt;
          </>
        ),
      },
      {
        num: 12,
        content: (
          <>
            {"    "}&lt;/<TY>section</TY>&gt;
          </>
        ),
      },
      { num: 13, content: "  );" },
      { num: 14, content: "}" },
    ],
  },
  action: {
    label: "Client Action",
    file: "components/SubscribeForm.tsx",
    status: "useActionState · Optimistic UI",
    raw: `'use client';
import { useActionState } from 'react';
import { subscribeUser } from '@/app/actions';

export function SubscribeForm() {
  const [state, formAction, isPending] = useActionState(subscribeUser, null);

  return (
    <form action={formAction} className="flex gap-2">
      <input name="email" type="email" required placeholder="you@company.com" />
      <button disabled={isPending}>
        {isPending ? 'Saving...' : 'Subscribe'}
      </button>
    </form>
  );
}`,
    lines: [
      { num: 1, content: <STR>{"'use client';"}</STR> },
      {
        num: 2,
        content: (
          <>
            <KW>import</KW> {"{ useActionState }"} <KW>from</KW>{" "}
            <STR>{"'react'"}</STR>;
          </>
        ),
      },
      {
        num: 3,
        content: (
          <>
            <KW>import</KW> {"{ subscribeUser }"} <KW>from</KW>{" "}
            <STR>{"'@/app/actions'"}</STR>;
          </>
        ),
      },
      { num: 4, content: "\u00A0" },
      {
        num: 5,
        content: (
          <>
            <KW>export function</KW> <FN>SubscribeForm</FN>() {"{"}
          </>
        ),
      },
      {
        num: 6,
        content: (
          <>
            {"  "}
            <KW>const</KW> [state, formAction, isPending] ={" "}
            <FN>useActionState</FN>(subscribeUser, <KW>null</KW>);
          </>
        ),
      },
      { num: 7, content: "\u00A0" },
      {
        num: 8,
        content: (
          <>
            {"  "}
            <KW>return</KW> (
          </>
        ),
      },
      {
        num: 9,
        content: (
          <>
            {"    "}&lt;<TY>form</TY> action={"{"}formAction{"}"} className=
            <STR>{'"flex gap-2"'}</STR>&gt;
          </>
        ),
      },
      {
        num: 10,
        content: (
          <>
            {"      "}&lt;<TY>input</TY> name=<STR>{'"email"'}</STR> type=
            <STR>{'"email"'}</STR> required /&gt;
          </>
        ),
      },
      {
        num: 11,
        content: (
          <>
            {"      "}&lt;<TY>button</TY> disabled={"{"}isPending{"}"}&gt;
          </>
        ),
      },
      {
        num: 12,
        content: (
          <>
            {"        "}
            {"{"}isPending ? <STR>{"'Saving...'"}</STR> :{" "}
            <STR>{"'Subscribe'"}</STR>
            {"}"}
          </>
        ),
      },
      {
        num: 13,
        content: (
          <>
            {"      "}&lt;/<TY>button</TY>&gt;
          </>
        ),
      },
      {
        num: 14,
        content: (
          <>
            {"    "}&lt;/<TY>form</TY>&gt;
          </>
        ),
      },
      { num: 15, content: "  );" },
      { num: 16, content: "}" },
    ],
  },
  hook: {
    label: "Custom Hook",
    file: "hooks/useDebouncedQuery.ts",
    status: "TanStack Query v5 · AbortSafe",
    raw: `// hooks/useDebouncedQuery.ts
import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';

export function useDebouncedSearch(term: string, delay = 250) {
  const [debounced, setDebounced] = useState(term);

  useEffect(() => {
    const id = setTimeout(() => setDebounced(term), delay);
    return () => clearTimeout(id);
  }, [term, delay]);

  return useQuery({
    queryKey: ['search', debounced],
    queryFn: ({ signal }) =>
      fetch(\`/api/search?q=\${debounced}\`, { signal }).then(r => r.json()),
    enabled: debounced.length > 1,
  });
}`,
    lines: [
      { num: 1, content: <CMT>{"// hooks/useDebouncedQuery.ts"}</CMT> },
      {
        num: 2,
        content: (
          <>
            <KW>import</KW> {"{ useState, useEffect }"} <KW>from</KW>{" "}
            <STR>{"'react'"}</STR>;
          </>
        ),
      },
      {
        num: 3,
        content: (
          <>
            <KW>import</KW> {"{ useQuery }"} <KW>from</KW>{" "}
            <STR>{"'@tanstack/react-query'"}</STR>;
          </>
        ),
      },
      { num: 4, content: "\u00A0" },
      {
        num: 5,
        content: (
          <>
            <KW>export function</KW> <FN>useDebouncedSearch</FN>(term:{" "}
            <TY>string</TY>, delay = 250) {"{"}
          </>
        ),
      },
      {
        num: 6,
        content: (
          <>
            {"  "}
            <KW>const</KW> [debounced, setDebounced] = <FN>useState</FN>(term);
          </>
        ),
      },
      { num: 7, content: "\u00A0" },
      {
        num: 8,
        content: (
          <>
            {"  "}
            <FN>useEffect</FN>(() =&gt; {"{"}
          </>
        ),
      },
      {
        num: 9,
        content: (
          <>
            {"    "}
            <KW>const</KW> id = <FN>setTimeout</FN>(() =&gt;{" "}
            <FN>setDebounced</FN>(term), delay);
          </>
        ),
      },
      {
        num: 10,
        content: (
          <>
            {"    "}
            <KW>return</KW> () =&gt; <FN>clearTimeout</FN>(id);
          </>
        ),
      },
      { num: 11, content: "  }, [term, delay]);" },
      { num: 12, content: "\u00A0" },
      {
        num: 13,
        content: (
          <>
            {"  "}
            <KW>return</KW> <FN>useQuery</FN>({"{"}
          </>
        ),
      },
      {
        num: 14,
        content: (
          <>
            {"    "}queryKey: [<STR>{"'search'"}</STR>, debounced],
          </>
        ),
      },
      {
        num: 15,
        content: (
          <>
            {"    "}queryFn: ({"{ signal }"}) =&gt; <FN>fetch</FN>(
            <STR>{"`/api/search?q=${debounced}`"}</STR>, {"{ signal }"}).
            <FN>then</FN>(r =&gt; r.<FN>json</FN>()),
          </>
        ),
      },
      { num: 16, content: "    enabled: debounced.length > 1," },
      { num: 17, content: "  });" },
      { num: 18, content: "}" },
    ],
  },
};

const RENDER_MODELS: Record<
  RenderModeId,
  {
    label: string;
    badge: string;
    bundle: { label: string; width: string };
    ttfb: { label: string; width: string };
    seo: { label: string; width: string };
    inp: { label: string; width: string };
    advice: string;
  }
> = {
  rsc: {
    label: "React Server Components (RSC)",
    badge: "Default for Content & SaaS",
    bundle: { label: "Minimal (~42KB)", width: "22%" },
    ttfb: { label: "Edge Streamed (35ms)", width: "94%" },
    seo: { label: "Instant HTML (100%)", width: "98%" },
    inp: { label: "60ms Avg", width: "92%" },
    advice:
      "Ideal for SaaS dashboards, marketing sites, e-commerce, and content platforms where fast first paint, SEO, and zero-bundle server data fetching matter most.",
  },
  csr: {
    label: "Client-Side SPA (CSR)",
    badge: "App-Like Offline Workspaces",
    bundle: { label: "Moderate (~165KB)", width: "68%" },
    ttfb: { label: "Static Shell (18ms)", width: "86%" },
    seo: { label: "Requires Pre-render", width: "55%" },
    inp: { label: "50ms Local State", width: "95%" },
    advice:
      "Best suited for authenticated canvas tools, real-time trading terminals, internal admin portals, and local-first apps where SEO is secondary to rich client state.",
  },
};

const REACT_STATS: ServicePageData["stats"] = [
  {
    value: "React 19",
    label: "Production Target",
    note: "Server Components, Actions & Compiler ready.",
  },
  {
    value: "~98+",
    label: "Avg Lighthouse",
    note: "Core Web Vitals tuned out of the box.",
  },
  {
    value: "0KB",
    label: "Server Bundle",
    note: "Data-fetching logic stays off the client.",
  },
  {
    value: "<100ms",
    label: "INP Target",
    note: "Crisp, lag-free user interactions.",
  },
];

const REACT_STACK_CARDS = [
  {
    eyebrow: "FULL-STACK WEB",
    title: "Next.js App Router",
    description:
      "Streaming Server Components, Server Actions, Partial Prerendering, and edge middleware for production SaaS & commerce.",
    tags: ["Next.js 15", "App Router", "Server Actions"],
    bars: [96, 94],
  },
  {
    eyebrow: "CLIENT & INTERNAL TOOLS",
    title: "Vite + TanStack Router",
    description:
      "Sub-second HMR, type-safe search-param routing, and optimistic local-first caching for heavy authenticated web apps.",
    tags: ["Vite 6", "TanStack Query", "TypeScript"],
    bars: [92, 95],
  },
  {
    eyebrow: "UI ARCHITECTURE",
    title: "Design Systems & Storybook",
    description:
      "Accessible Radix/Aria primitives, Tailwind CSS tokens, and automated visual regression suites shared across teams.",
    tags: ["Tailwind CSS", "Radix UI", "Storybook"],
    bars: [98, 90],
  },
];

const SCALE_ITEMS = [
  {
    num: "01",
    title: "React Compiler & Memoization",
    description:
      "Eliminate manual useMemo/useCallback clutter and wasted re-renders with React Compiler optimization and concurrent transitions.",
  },
  {
    num: "02",
    title: "State & Server Cache",
    description:
      "Clear separation between server cache (TanStack Query / SWR) and lean client state (Zustand / Redux Toolkit)—never duplicating API data.",
  },
  {
    num: "03",
    title: "Accessibility & Core Web Vitals",
    description:
      "Semantic landmarks, keyboard navigation, font preloading, and image priority tuning targeting green LCP, CLS, and INP scores.",
  },
  {
    num: "04",
    title: "Monorepos & Micro-Frontends",
    description:
      "Turborepo workspace architecture sharing UI primitives, Zod schemas, and API clients cleanly across multiple React apps.",
  },
];

const REACT_FAQ: ServicePageData["faq"] = {
  eyebrow: "05 / FREQUENTLY ASKED QUESTIONS",
  heading: "Questions about our React builds.",
  description:
    "Clear answers on Next.js vs Vite, React 19 upgrades, legacy migrations, and design system ownership.",
  defaultOpenIndex: 0,
  items: [
    {
      question: "Should we choose Next.js App Router or a Vite SPA?",
      paragraphs: [
        "Choose Next.js App Router if SEO, fast initial HTML delivery, streaming Server Components, or integrated API/Server Actions matter. Choose Vite + TanStack Router for authenticated dashboards, canvas editors, or internal portals deployed as static bundles.",
      ],
    },
    {
      question: "Can you migrate our legacy React 16/17 or Pages Router app?",
      paragraphs: [
        "Yes. We run incremental, zero-downtime migrations—upgrading class components, replacing legacy Redux boilerplate with TanStack Query, adopting TypeScript strict mode, and moving routes progressively onto React 19 & Next.js App Router.",
      ],
    },
    {
      question: "How do you prevent client-side performance degradation?",
      paragraphs: [
        "We enforce bundle budgets in CI, keep heavy libraries inside Server Components, virtualize large tables/lists, and run React Profiler audits against real Interaction to Next Paint (INP) thresholds before release.",
      ],
    },
    {
      question: "Do we own the component library and Storybook docs?",
      paragraphs: [
        "100%. Every build ships with full Git repository ownership, documented Storybook UI primitives, Playwright end-to-end tests, and clean handoff guides for your internal frontend team.",
      ],
    },
  ],
};

const REACT_BOTTOM_CTA: ServicePageData["bottomCta"] = {
  heading: "Ready to ship a faster React frontend?",
  description:
    "Share your UI goals, performance bottlenecks, or migration timeline—we will respond within 24 hours with a concrete React 19 architecture plan.",
  primaryCta: { label: "Start a React Project", href: "/contact?topic=react" },
  secondaryCta: { label: "View Engineering Services", href: "/services" },
};

export function ReactPageSections() {
  const [activeCodeTab, setActiveCodeTab] = useState<CodeTabId>("rsc");
  const [copied, setCopied] = useState(false);
  const [renderMode, setRenderMode] = useState<RenderModeId>("rsc");

  const activeSnippet = CODE_TABS[activeCodeTab];
  const currentRender = RENDER_MODELS[renderMode];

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

        <div className="relative z-10 mx-auto w-[min(1160px,calc(100%-48px))] pt-6 pb-14 max-[560px]:w-[calc(100%-32px)] lg:pt-8 lg:pb-16">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Left Column */}
            <div className="lg:col-span-5 lg:pt-4">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border-light)] bg-white px-3 py-1 font-mono text-[10px] font-medium tracking-[.04em] text-[var(--text-muted)]">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                  aria-hidden="true"
                />
                <span>React 19 · Server Components &amp; Concurrent UI</span>
              </div>

              <h1 className="text-4xl font-extrabold leading-[1.04] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[50px]">
                React engineering built for{" "}
                <span className="text-[var(--accent)]">speed and scale</span>.
              </h1>

              <p className="mt-5 max-w-lg text-base leading-relaxed text-[var(--text-secondary)]">
                We design, build, and modernize production React 19 interfaces,
                Next.js App Router platforms, and shared design systems—tuned
                for zero-bloat Server Components and sub-100ms interactions.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact?topic=react"
                  className="inline-flex min-h-10 items-center justify-center rounded-[6px] bg-[var(--accent)] px-5 text-[12.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
                >
                  Start a Project &rarr;
                </Link>
                <a
                  href="#rendering"
                  className="inline-flex min-h-10 items-center justify-center rounded-[6px] border border-[var(--border-light)] bg-white px-5 text-[12.5px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)]"
                >
                  Explore Architecture
                </a>
              </div>
            </div>

            {/* Right Column: Clean Loose Frosted-Glass Code Card */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-white/80 bg-white/65 p-2 shadow-[0_24px_60px_rgba(9,9,11,0.14)] backdrop-blur-md">
                {/* Top macOS Traffic Lights + File Tabs + Copy */}
                <div className="flex flex-wrap items-end justify-between gap-2 px-2.5 pt-1">
                  <div className="flex items-end gap-3">
                    <div className="flex items-center gap-1.5 pb-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
                    </div>

                    <div
                      className="flex items-end gap-1"
                      role="tablist"
                      aria-label="React Code Examples"
                    >
                      {(Object.keys(CODE_TABS) as CodeTabId[]).map((tabId) => {
                        const isActive = activeCodeTab === tabId;
                        const fileName =
                          CODE_TABS[tabId].file.split("/").pop() ?? tabId;
                        return (
                          <button
                            key={tabId}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => setActiveCodeTab(tabId)}
                            className={`inline-flex items-center gap-1.5 rounded-t-lg px-3 py-1.5 font-mono text-[11px] transition-colors ${
                              isActive
                                ? "bg-zinc-900/80 font-medium text-zinc-100 backdrop-blur-md"
                                : "text-zinc-600 hover:bg-white/60 hover:text-zinc-900"
                            }`}
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                            <span>{fileName}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="mb-1.5 shrink-0 rounded-md border border-[#E4E4E2] bg-white/90 px-2.5 py-1 font-mono text-[10.5px] font-medium text-zinc-700 transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    {copied ? "Copied!" : "Copy"}
                  </button>
                </div>

                {/* Compact Translucent Dark Code Pane (fixed height, 18 lines across all tabs) */}
                <div className="overflow-hidden rounded-xl rounded-tl-none bg-zinc-900/78 p-4 font-mono text-[11px] leading-[1.5] text-zinc-100 backdrop-blur-md sm:h-[368px] sm:p-5 sm:text-[11.5px]">
                  <div key={activeCodeTab} className="space-y-0.5">
                    {activeSnippet.lines.map((line) => (
                      <div key={line.num} className="flex">
                        <span className="w-7 shrink-0 select-none text-zinc-500">
                          {line.num}
                        </span>
                        <span className="whitespace-pre-wrap break-words">
                          {line.content}
                        </span>
                      </div>
                    ))}
                    {Array.from({
                      length: Math.max(0, 18 - activeSnippet.lines.length),
                    }).map((_, idx) => {
                      const lineNum = activeSnippet.lines.length + idx + 1;
                      return (
                        <div key={`pad-${lineNum}`} className="flex">
                          <span className="w-7 shrink-0 select-none text-zinc-500">
                            {lineNum}
                          </span>
                          <span>{"\u00A0"}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <ServiceStatsBar stats={REACT_STATS} />

      {/* SECTION 02 — INTERACTIVE RENDERING SWITCHER (#rendering) */}
      <section
        id="rendering"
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
                02 / RENDERING ARCHITECTURE
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Server Components vs. Client-Side SPA.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Compare how React Server Components stream zero-bundle HTML from
                the edge versus rich client-rendered workspaces—so you pick the
                exact architecture your product needs.
              </p>
            </div>

            {/* Interactive Toggle */}
            <div
              className="inline-flex shrink-0 gap-1 rounded-xl border border-[#E4E4E2] bg-white p-1 shadow-xs"
              role="group"
              aria-label="React Rendering Model Selector"
            >
              {(Object.keys(RENDER_MODELS) as RenderModeId[]).map((modeId) => {
                const active = renderMode === modeId;
                return (
                  <button
                    key={modeId}
                    type="button"
                    onClick={() => setRenderMode(modeId)}
                    className={`rounded-lg px-4 py-2 font-mono text-xs transition-colors ${
                      active
                        ? "bg-[#09090B] font-semibold text-white"
                        : "font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {modeId === "rsc"
                      ? "React Server Components"
                      : "Client-Side SPA"}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Comparison Card */}
          <div className="rounded-2xl border border-[#E4E4E2] bg-white p-6 shadow-xs sm:p-8 lg:p-10">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#E4E4E2] pb-6">
              <div>
                <div className="mb-1 font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                  Active Rendering Model
                </div>
                <h3 className="text-2xl font-extrabold text-[var(--text-primary)]">
                  {currentRender.label}
                </h3>
              </div>
              <span className="rounded-full border border-red-200 bg-[var(--accent-soft)] px-3 py-1.5 font-mono text-xs font-semibold text-[var(--accent)]">
                {currentRender.badge}
              </span>
            </div>

            {/* 4 Animated Metric Bars */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
              <div>
                <div className="mb-2 flex justify-between font-mono text-xs">
                  <span className="text-[var(--text-secondary)]">
                    Initial JS Bundle
                  </span>
                  <span className="font-semibold text-[var(--text-primary)]">
                    {currentRender.bundle.label}
                  </span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                  <div
                    className="h-full rounded-full bg-[var(--accent)] transition-all duration-500 ease-out"
                    style={{ width: currentRender.bundle.width }}
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex justify-between font-mono text-xs">
                  <span className="text-[var(--text-secondary)]">
                    Time to First Byte (TTFB)
                  </span>
                  <span className="font-semibold text-[var(--text-primary)]">
                    {currentRender.ttfb.label}
                  </span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                  <div
                    className="h-full rounded-full bg-[#09090B] transition-all duration-500 ease-out"
                    style={{ width: currentRender.ttfb.width }}
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex justify-between font-mono text-xs">
                  <span className="text-[var(--text-secondary)]">
                    SEO &amp; Crawlability
                  </span>
                  <span className="font-semibold text-[var(--text-primary)]">
                    {currentRender.seo.label}
                  </span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                  <div
                    className="h-full rounded-full bg-[var(--accent)] transition-all duration-500 ease-out"
                    style={{ width: currentRender.seo.width }}
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex justify-between font-mono text-xs">
                  <span className="text-[var(--text-secondary)]">
                    Interactive Responsiveness
                  </span>
                  <span className="font-semibold text-[var(--text-primary)]">
                    {currentRender.inp.label}
                  </span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                  <div
                    className="h-full rounded-full bg-[#09090B] transition-all duration-500 ease-out"
                    style={{ width: currentRender.inp.width }}
                  />
                </div>
              </div>
            </div>

            {/* Advisory Box */}
            <div className="mt-8 flex flex-col gap-3 rounded-xl border border-[#E4E4E2] bg-[#F9F9F8] p-4 sm:flex-row sm:items-center sm:p-5">
              <span className="shrink-0 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                When to choose this model &rarr;
              </span>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {currentRender.advice}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03 — MODERN REACT STACK MATRIX (#stack) */}
      <section id="stack" className="border-b border-[#E4E4E2] bg-white py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              03 / MODERN REACT STACK
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Three battle-tested frontend foundations.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              We pair React 19 with proven routing, caching, and design-system
              tooling—never experimental churn.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {REACT_STACK_CARDS.map((card) => (
              <div
                key={card.title}
                className="flex flex-col justify-between rounded-2xl border border-[#E4E4E2] bg-[#F9F9F8] p-7 transition-colors hover:border-[#09090B]"
              >
                <div>
                  <div className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                    {card.eyebrow}
                  </div>
                  <h3 className="text-xl font-bold text-[var(--text-primary)]">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {card.description}
                  </p>
                </div>

                <div className="mt-6 space-y-3 border-t border-[#E4E4E2] pt-5">
                  <div className="flex flex-wrap gap-1.5 font-mono text-[10px]">
                    {card.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-[#E4E4E2] bg-white px-2 py-0.5 text-[var(--text-primary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#E4E4E2]">
                      <div
                        className="h-full rounded-full bg-[var(--accent)]"
                        style={{ width: `${card.bars[0]}%` }}
                      />
                    </div>
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#E4E4E2]">
                      <div
                        className="h-full rounded-full bg-[#09090B]"
                        style={{ width: `${card.bars[1]}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 04 — PERFORMANCE & SCALING GRID (#scale) */}
      <section id="scale" className="border-b border-[#E4E4E2] bg-[#F9F9F8] py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              04 / PERFORMANCE &amp; SCALING
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Engineered for Core Web Vitals &amp; team velocity.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Clean component boundaries, strict TypeScript contracts, and
              CI-enforced performance budgets.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {SCALE_ITEMS.map((item) => (
              <div
                key={item.num}
                className="rounded-2xl border border-[#E4E4E2] bg-white p-7 transition-colors hover:border-[#09090B]"
              >
                <div className="mb-3 font-mono text-xs font-bold text-[var(--accent)]">
                  {item.num}
                </div>
                <h3 className="text-lg font-bold text-[var(--text-primary)]">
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
        <FaqAccordionSection faq={REACT_FAQ} variant="split" />
      </div>
      <BottomCtaSection bottomCta={REACT_BOTTOM_CTA} />
    </>
  );
}
