"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { ServicePageData } from "@/components/services/service-page.types";

type CodeTabId = "composition" | "nuxt" | "pinia";
type ApiModeId = "composition" | "options";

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
  composition: {
    label: "Composition API",
    status: "VITE 200 · ~10ms HMR · 16KB Gzipped",
    meta: "Vue 3.5 · <script setup>",
    raw: `<script setup lang="ts">
import { ref, computed } from 'vue';

const props = defineProps<{ unitPrice: number }>();
const qty = ref(1);
const total = computed(() => props.unitPrice * qty.value);
</script>

<template>
  <button @click="qty++" class="btn">
    Seats: {{ qty }} — \${{ total }}
  </button>
</template>`,
    lines: [
      {
        num: 1,
        content: (
          <>
            <KW>&lt;script setup lang=</KW>
            <STR>{'"ts"'}</STR>
            <KW>&gt;</KW>
          </>
        ),
      },
      {
        num: 2,
        content: (
          <>
            <KW>import</KW> {"{ ref, computed }"} <KW>from</KW>{" "}
            <STR>{"'vue'"}</STR>;
          </>
        ),
      },
      { num: 3, content: "\u00A0" },
      {
        num: 4,
        content: (
          <>
            <KW>const</KW> props = <FN>defineProps</FN>&lt;{"{ unitPrice: "}
            <FN>number</FN>
            {" }"}&gt;();
          </>
        ),
      },
      {
        num: 5,
        content: (
          <>
            <KW>const</KW> qty = <FN>ref</FN>(<TY>1</TY>);
          </>
        ),
      },
      {
        num: 6,
        content: (
          <>
            <KW>const</KW> total = <FN>computed</FN>(() =&gt; props.unitPrice *
            qty.value);
          </>
        ),
      },
      { num: 7, content: <KW>&lt;/script&gt;</KW> },
      { num: 8, content: "\u00A0" },
      { num: 9, content: <KW>&lt;template&gt;</KW> },
      {
        num: 10,
        content: (
          <>
            {"  "}&lt;<FN>button</FN> <TY>@click</TY>=<STR>{'"qty++"'}</STR>{" "}
            class=<STR>{'"btn"'}</STR>&gt;
          </>
        ),
      },
      { num: 11, content: "    Seats: {{ qty }} — ${{ total }}" },
      {
        num: 12,
        content: (
          <>
            {"  "}&lt;/<FN>button</FN>&gt;
          </>
        ),
      },
      { num: 13, content: <KW>&lt;/template&gt;</KW> },
    ],
  },
  nuxt: {
    label: "Nuxt SSR",
    status: "NITRO 200 · ~11ms TTFB · Hybrid SSR",
    meta: "Nuxt 3/4 · Edge Cached",
    raw: `// pages/projects/[id].vue
<script setup lang="ts">
const route = useRoute();
const { data: project, pending } = await useFetch(
  \`/api/projects/\${route.params.id}\`,
  { key: \`project-\${route.params.id}\` }
);
</script>`,
    lines: [
      { num: 1, content: <CMT>{"// pages/projects/[id].vue"}</CMT> },
      {
        num: 2,
        content: (
          <>
            <KW>&lt;script setup lang=</KW>
            <STR>{'"ts"'}</STR>
            <KW>&gt;</KW>
          </>
        ),
      },
      {
        num: 3,
        content: (
          <>
            <KW>const</KW> route = <FN>useRoute</FN>();
          </>
        ),
      },
      {
        num: 4,
        content: (
          <>
            <KW>const</KW> {"{ data: project, pending }"} = <KW>await</KW>{" "}
            <FN>useFetch</FN>(
          </>
        ),
      },
      {
        num: 5,
        content: (
          <>
            {"  "}
            <STR>{"`/api/projects/${route.params.id}`"}</STR>,
          </>
        ),
      },
      {
        num: 6,
        content: (
          <>
            {"  "}
            {"{ key: "}
            <STR>{"`project-${route.params.id}`"}</STR>
            {" }"}
          </>
        ),
      },
      { num: 7, content: ");" },
      { num: 8, content: <KW>&lt;/script&gt;</KW> },
    ],
  },
  pinia: {
    label: "Pinia Store",
    status: "STORE READY · Pinia Setup Store",
    meta: "Type-Safe · Zero Boilerplate",
    raw: `// stores/workspace.ts
import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export const useWorkspaceStore = defineStore('workspace', () => {
  const activeTeam = ref<string>('core-eng');
  const members = ref<Member[]>([]);
  const count = computed(() => members.value.length);

  return { activeTeam, members, count };
});`,
    lines: [
      { num: 1, content: <CMT>{"// stores/workspace.ts"}</CMT> },
      {
        num: 2,
        content: (
          <>
            <KW>import</KW> {"{ defineStore }"} <KW>from</KW>{" "}
            <STR>{"'pinia'"}</STR>;
          </>
        ),
      },
      {
        num: 3,
        content: (
          <>
            <KW>import</KW> {"{ ref, computed }"} <KW>from</KW>{" "}
            <STR>{"'vue'"}</STR>;
          </>
        ),
      },
      { num: 4, content: "\u00A0" },
      {
        num: 5,
        content: (
          <>
            <KW>export const</KW> useWorkspaceStore = <FN>defineStore</FN>(
            <STR>{"'workspace'"}</STR>, () =&gt; {"{"}
          </>
        ),
      },
      {
        num: 6,
        content: (
          <>
            {"  "}
            <KW>const</KW> activeTeam = <FN>ref</FN>&lt;<FN>string</FN>&gt;(
            <STR>{"'core-eng'"}</STR>);
          </>
        ),
      },
      {
        num: 7,
        content: (
          <>
            {"  "}
            <KW>const</KW> members = <FN>ref</FN>&lt;Member[]&gt;([]);
          </>
        ),
      },
      {
        num: 8,
        content: (
          <>
            {"  "}
            <KW>const</KW> count = <FN>computed</FN>(() =&gt;
            members.value.length);
          </>
        ),
      },
      { num: 9, content: "\u00A0" },
      {
        num: 10,
        content: (
          <>
            {"  "}
            <KW>return</KW> {"{ activeTeam, members, count }"};
          </>
        ),
      },
      { num: 11, content: "});" },
    ],
  },
};

const API_MODES: Record<
  ApiModeId,
  {
    title: string;
    desc: string;
    badge: string;
    ts: string;
    tsPct: string;
    tsNote: string;
    shake: string;
    shakePct: string;
    shakeNote: string;
    reuse: string;
    reusePct: string;
    reuseNote: string;
    onboard: string;
    onboardPct: string;
    onboardNote: string;
    recTitle: string;
    recSummary: string;
    bullets: string[];
  }
> = {
  composition: {
    title: "Composition API (<script setup>)",
    desc: "Organize code by logical concern using lightweight refs, computed properties, and reusable composables—compiled with zero runtime overhead.",
    badge: "Recommended · Vue 3.5 Standard",
    ts: "98% Native",
    tsPct: "98%",
    tsNote: "Full type inference across props, emits, slots, and composables",
    shake: "96% Optimal",
    shakePct: "96%",
    shakeNote: "Unused helpers and reactive APIs are cleanly dropped by Vite",
    reuse: "97% Composables",
    reusePct: "97%",
    reuseNote: "Type-safe composable functions replace error-prone mixins",
    onboard: "88% Modern JS",
    onboardPct: "88%",
    onboardNote:
      "Feels immediately natural to TypeScript and React/Svelte engineers",
    recTitle: "Default for all new Vue 3.5 & Nuxt builds",
    recSummary:
      "Ideal when scaling complex state, sharing reactive logic across multiple views, or enforcing strict end-to-end TypeScript contracts.",
    bullets: [
      "Green-field SaaS & Nuxt SSR apps",
      "Reusable design systems & SDKs",
      "Strict TypeScript + Volar type-checking",
      "Future-ready for Vue Vapor Mode",
    ],
  },
  options: {
    title: "Options API (Legacy Vue 2/3)",
    desc: "Classic object-based syntax grouping data, methods, computed, and lifecycle hooks into predefined sections familiar to long-time Vue 2 teams.",
    badge: "Legacy Support · Gradual Upgrade",
    ts: "64% Partial",
    tsPct: "64%",
    tsNote:
      "Relies on `this` context typing; harder to infer cleanly in complex components",
    shake: "72% Moderate",
    shakePct: "72%",
    shakeNote: "Object option hooks retain more framework wrapper code",
    reuse: "58% Mixins",
    reusePct: "58%",
    reuseNote: "Mixins can cause naming collisions and unclear data origins",
    onboard: "94% Classic Vue",
    onboardPct: "94%",
    onboardNote: "Very readable for smaller components and existing Vue 2 teams",
    recTitle: "Best reserved for maintaining legacy Vue 2 codebases",
    recSummary:
      "Useful for keeping existing Vue 2 modules stable while incrementally migrating high-value features to <script setup> and Pinia.",
    bullets: [
      "Existing Vue 2 apps pending migration",
      "Simple, self-contained widget components",
      "Teams transitioning incrementally to TS",
      "Low-complexity internal admin views",
    ],
  },
};

const VUE_STATS: ServicePageData["stats"] = [
  {
    value: "Vue 3.5",
    label: "Core Runtime",
    note: "Core runtime & strict TypeScript.",
  },
  {
    value: "~16KB",
    label: "Bundle Baseline",
    note: "Minified + gzipped baseline.",
  },
  {
    value: "98+",
    label: "Performance",
    note: "Typical Lighthouse target.",
  },
  {
    value: "<12ms",
    label: "Edge Latency",
    note: "SSR TTFB with Nitro edge.",
  },
];

const VUE_STACK_CARDS = [
  {
    eyebrow: "FULL-STACK SSR",
    badge: "Most Deployed",
    featured: true,
    title: "Nuxt 3/4 & Nitro",
    description:
      "Full-stack SSR, hybrid rendering, server routes, and edge deployment powered by the universal Nitro server engine.",
    tags: ["Nuxt", "Nitro", "H3", "TypeScript"],
    metrics: [
      { label: "Edge TTFB & SEO", value: "98%", accent: true },
      { label: "Hybrid Flexibility", value: "96%", accent: false },
    ],
    footerLabel: "Ideal For",
    footerValue: "SaaS & Commerce",
  },
  {
    eyebrow: "CLIENT-SIDE APPS",
    badge: "Fast HMR",
    featured: false,
    title: "Vue 3 + Vite SPA",
    description:
      "Fast client-side dashboards, internal tools, and embedded micro-frontends shipped as ultra-lean static CDN bundles.",
    tags: ["Vue 3.5", "Vite", "Vue Router", "Tailwind"],
    metrics: [
      { label: "Build Speed", value: "99%", accent: true },
      { label: "Bundle Lean-ness", value: "95%", accent: false },
    ],
    footerLabel: "Ideal For",
    footerValue: "Dashboards & Tools",
  },
  {
    eyebrow: "STATE & SYNC",
    badge: "Typed",
    featured: false,
    title: "Pinia & Data Layer",
    description:
      "Predictable typed state management, background caching, runtime schema validation, and real-time WebSocket synchronization.",
    tags: ["Pinia", "TanStack Query", "Zod", "WebSockets"],
    metrics: [
      { label: "Type Safety", value: "99%", accent: false },
      { label: "DevTools Ergonomics", value: "97%", accent: true },
    ],
    footerLabel: "Ideal For",
    footerValue: "Real-Time Platforms",
  },
];

const SCALE_ITEMS = [
  {
    num: "01",
    badge: "Zero Downtime",
    highlight: true,
    title: "Vue 2 → Vue 3 Migration",
    description:
      "Incremental upgrades off EOL Vue 2, Vuex-to-Pinia transitions, and Vite build migrations that keep production shipping uninterrupted.",
  },
  {
    num: "02",
    badge: "Vapor Ready",
    highlight: false,
    title: "Performance & Reactivity",
    description:
      "Shallow refs, lazy route chunks, virtual scrolling, and clean compiler-friendly templates preparing apps for Vapor Mode.",
  },
  {
    num: "03",
    badge: "WCAG AA",
    highlight: false,
    title: "Design Systems & UI Kits",
    description:
      "Accessible, tokenized component libraries built with Radix Vue / Headless UI and Storybook with visual regression checks.",
  },
  {
    num: "04",
    badge: "Multi-Cloud",
    highlight: false,
    title: "Hybrid Rendering & Edge Ops",
    description:
      "Per-route SWR, ISR, CSR, and SSR rules deployed on Vercel, Cloudflare Workers, or self-hosted Docker/Node containers.",
  },
];

const VUE_FAQ: ServicePageData["faq"] = {
  eyebrow: "05 / FAQ",
  heading: "Common Vue.js & Nuxt questions",
  description:
    "Vue 2 migrations, Nuxt vs Vite decisions, Pinia state architecture, and TypeScript coverage.",
  defaultOpenIndex: 0,
  items: [
    {
      question:
        "Can you migrate our legacy Vue 2 app to Vue 3 without downtime?",
      paragraphs: [
        "Yes. We use the Vue 3 migration build, replace deprecated APIs and Vuex stores incrementally with Pinia, swap Webpack for Vite, and validate critical journeys with Playwright E2E tests before cutover.",
      ],
    },
    {
      question: "Should we choose Vue 3 + Vite or Nuxt?",
      paragraphs: [
        "Choose Nuxt when you need SSR, SEO, hybrid caching (SWR/ISR), or integrated Nitro server routes. Choose Vue 3 + Vite for authenticated dashboards, internal tools, and lightweight SPAs served from a static CDN.",
      ],
    },
    {
      question: "How do you manage state in large Vue applications?",
      paragraphs: [
        "We separate remote server state (handled by TanStack Query or Nuxt useFetch) from compact, domain-scoped Pinia setup stores for UI and session state—keeping updates predictable and easy to debug.",
      ],
    },
    {
      question:
        "Do you support TypeScript across Vue templates and stores?",
      paragraphs: [
        "Yes. Every project runs strict TypeScript with vue-tsc in CI, typed defineProps/defineEmits, Zod runtime validation at API boundaries, and full IDE autocomplete inside templates and Pinia stores.",
      ],
    },
  ],
};

const VUE_BOTTOM_CTA: ServicePageData["bottomCta"] = {
  heading: "Ready to ship your Vue.js application?",
  description:
    "Speak directly with our senior Vue & Nuxt engineers to scope your greenfield build, Vue 2 migration, or enterprise design system.",
  primaryCta: { label: "Book a Technical Review", href: "/contact?topic=vue-js" },
  secondaryCta: { label: "View Engineering Services", href: "/services" },
};

export function VuePageSections() {
  const [activeCodeTab, setActiveCodeTab] = useState<CodeTabId>("composition");
  const [copied, setCopied] = useState(false);
  const [apiMode, setApiMode] = useState<ApiModeId>("composition");

  const activeSnippet = CODE_TABS[activeCodeTab];
  const currentApi = API_MODES[apiMode];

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
                <span>Vue 3.5 · Composition API &amp; Nuxt 3</span>
              </div>

              <h1 className="text-4xl font-extrabold leading-[1.04] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[52px]">
                Progressive Vue apps built for{" "}
                <span className="text-[var(--accent)]">speed and scale</span>.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">
                We design, build, and modernize reactive Vue 3 SPAs, Nuxt
                full-stack apps, and enterprise design systems with strict
                TypeScript—engineered for clean maintainability and instant edge
                performance.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact?topic=vue-js"
                  className="inline-flex min-h-10 items-center justify-center rounded-[6px] bg-[var(--accent)] px-5 text-[12.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
                >
                  Start a Vue Project &rarr;
                </Link>
                <a
                  href="#stack"
                  className="inline-flex min-h-10 items-center justify-center rounded-[6px] border border-[var(--border-light)] bg-white px-5 text-[12.5px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)]"
                >
                  Explore Stack
                </a>
              </div>
            </div>

            {/* Right Column: Vue 3 Hero Visual */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto max-w-[460px] overflow-hidden rounded-2xl border border-[#E4E4E2]/80 shadow-sm">
                <img
                  src="/fameworks/vue.webp"
                  alt="Vue 3 Composition API and interactive component architecture"
                  className="h-auto w-full select-none object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <ServiceStatsBar stats={VUE_STATS} />

      {/* SECTION 02 — INTERACTIVE REACTIVITY & API STYLE SWITCHER (#reactivity) */}
      <section
        id="reactivity"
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
                02 / REACTIVITY &amp; API STYLE
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Fine-grained reactivity without boilerplate.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Toggle between the modern Composition API and the legacy Options
                API to compare type inference, tree-shaking, reusability, and
                onboarding speed.
              </p>
            </div>

            <div
              className="inline-flex shrink-0 gap-1 rounded-full border border-[#E4E4E2] bg-white p-1"
              role="group"
              aria-label="Reactivity API Style Switcher"
            >
              <button
                type="button"
                onClick={() => setApiMode("composition")}
                className={`rounded-full px-4 py-2.5 font-mono text-xs transition-colors ${
                  apiMode === "composition"
                    ? "bg-[var(--accent)] font-semibold text-white"
                    : "font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                Composition API (&lt;script setup&gt;)
              </button>
              <button
                type="button"
                onClick={() => setApiMode("options")}
                className={`rounded-full px-4 py-2.5 font-mono text-xs transition-colors ${
                  apiMode === "options"
                    ? "bg-[#09090B] font-semibold text-white"
                    : "font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                Options API (Legacy Vue 2/3)
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E4E4E2] bg-white p-6 shadow-xs sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4E4E2] pb-6">
              <div>
                <h3 className="text-2xl font-bold text-[var(--text-primary)]">
                  {currentApi.title}
                </h3>
                <p className="mt-1 max-w-2xl text-sm text-[var(--text-secondary)]">
                  {currentApi.desc}
                </p>
              </div>
              <span className="rounded-full border border-red-200 bg-[var(--accent-soft)] px-3 py-1 font-mono text-xs font-semibold text-[var(--accent)]">
                {currentApi.badge}
              </span>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-8 font-mono text-xs md:grid-cols-2">
              <div>
                <div className="mb-2 flex justify-between">
                  <span className="uppercase tracking-wider text-[var(--text-secondary)]">
                    TypeScript Inference
                  </span>
                  <span className="font-bold text-[var(--accent)]">
                    {currentApi.ts}
                  </span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                  <div
                    className="h-full rounded-full bg-[var(--accent)] transition-all duration-500 ease-out"
                    style={{ width: currentApi.tsPct }}
                  />
                </div>
                <div className="mt-1.5 text-[11px] text-[var(--text-secondary)]">
                  {currentApi.tsNote}
                </div>
              </div>

              <div>
                <div className="mb-2 flex justify-between">
                  <span className="uppercase tracking-wider text-[var(--text-secondary)]">
                    Bundle Tree-Shaking
                  </span>
                  <span className="font-bold text-[var(--accent)]">
                    {currentApi.shake}
                  </span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                  <div
                    className="h-full rounded-full bg-[var(--accent)] transition-all duration-500 ease-out"
                    style={{ width: currentApi.shakePct }}
                  />
                </div>
                <div className="mt-1.5 text-[11px] text-[var(--text-secondary)]">
                  {currentApi.shakeNote}
                </div>
              </div>

              <div>
                <div className="mb-2 flex justify-between">
                  <span className="uppercase tracking-wider text-[var(--text-secondary)]">
                    Logic Reusability
                  </span>
                  <span className="font-bold text-[var(--text-primary)]">
                    {currentApi.reuse}
                  </span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                  <div
                    className="h-full rounded-full bg-[#09090B] transition-all duration-500 ease-out"
                    style={{ width: currentApi.reusePct }}
                  />
                </div>
                <div className="mt-1.5 text-[11px] text-[var(--text-secondary)]">
                  {currentApi.reuseNote}
                </div>
              </div>

              <div>
                <div className="mb-2 flex justify-between">
                  <span className="uppercase tracking-wider text-[var(--text-secondary)]">
                    Onboarding Familiarity
                  </span>
                  <span className="font-bold text-[var(--text-primary)]">
                    {currentApi.onboard}
                  </span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                  <div
                    className="h-full rounded-full bg-[#09090B] transition-all duration-500 ease-out"
                    style={{ width: currentApi.onboardPct }}
                  />
                </div>
                <div className="mt-1.5 text-[11px] text-[var(--text-secondary)]">
                  {currentApi.onboardNote}
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-xl border border-[#E4E4E2] bg-[#F9F9F8] p-5 sm:p-6">
              <div className="mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--accent)]">
                When to choose this pattern
              </div>
              <h4 className="mb-1.5 text-base font-bold text-[var(--text-primary)]">
                {currentApi.recTitle}
              </h4>
              <p className="mb-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {currentApi.recSummary}
              </p>
              <ul className="grid grid-cols-1 gap-2 font-mono text-xs text-[var(--text-primary)] sm:grid-cols-2">
                {currentApi.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03 — CORE STACK MATRIX (#stack) */}
      <section id="stack" className="border-b border-[#E4E4E2] bg-white py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              03 / CORE STACK MATRIX
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Production stacks we ship daily.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Opinionated, well-supported Vue ecosystems chosen for runtime
              speed, clean developer experience, and predictable scaling.
            </p>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#E4E4E2] overflow-hidden rounded-2xl border border-[#E4E4E2] bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
            {VUE_STACK_CARDS.map((card) => (
              <div
                key={card.title}
                className={`flex flex-col justify-between p-7 ${
                  card.featured
                    ? "border-t-4 border-t-[var(--accent)] bg-[#F9F9F8]"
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
                          card.featured ? "bg-white" : "bg-[#F9F9F8]"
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
                            card.featured ? "bg-white" : "bg-[#F9F9F8]"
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

      {/* SECTION 04 — SCALING & MODERNIZATION GRID (#scale) */}
      <section id="scale" className="border-b border-[#E4E4E2] bg-[#F9F9F8] py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              04 / MODERNIZATION &amp; SCALE
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Built to migrate, scale, and last.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Incremental upgrade paths, accessible UI architecture, and
              edge-ready deployments designed for multi-year velocity.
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
        <FaqAccordionSection faq={VUE_FAQ} variant="split" />
      </div>
      <BottomCtaSection bottomCta={VUE_BOTTOM_CTA} />
    </>
  );
}
