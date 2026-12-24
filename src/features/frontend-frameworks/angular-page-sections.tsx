"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { ServicePageData } from "@/components/services/service-page.types";

type CodeTabId = "standalone" | "signals" | "ssr";
type ReactivityModeId = "signals" | "zonejs";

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
  standalone: {
    label: "Standalone Component",
    status: "SSR 200 · ~14ms TTFB · Zoneless Ready",
    meta: "Angular 19+ · Standalone",
    raw: `import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-plan-card',
  standalone: true,
  template: \`
    <button (click)="selected.emit(name())">
      {{ name() }} — \${{ price() }}/mo
    </button>
  \`,
})
export class PlanCardComponent {
  readonly name = input.required<string>();
  readonly price = input.required<number>();
  readonly selected = output<string>();
}`,
    lines: [
      {
        num: 1,
        content: (
          <>
            <KW>import</KW> {"{ Component, input, output }"} <KW>from</KW>{" "}
            <STR>{"'@angular/core'"}</STR>;
          </>
        ),
      },
      { num: 2, content: "\u00A0" },
      {
        num: 3,
        content: (
          <>
            <KW>@Component</KW>({"{"}
          </>
        ),
      },
      {
        num: 4,
        content: (
          <>
            {"  "}selector: <STR>{"'app-plan-card'"}</STR>,
          </>
        ),
      },
      {
        num: 5,
        content: (
          <>
            {"  "}standalone: <TY>true</TY>,
          </>
        ),
      },
      {
        num: 6,
        content: (
          <>
            {"  "}template: <STR>{"`"}</STR>
          </>
        ),
      },
      {
        num: 7,
        content: (
          <STR>{'    <button (click)="selected.emit(name())">'}</STR>
        ),
      },
      {
        num: 8,
        content: <STR>{"      {{ name() }} — ${{ price() }}/mo"}</STR>,
      },
      { num: 9, content: <STR>{"    </button>"}</STR> },
      {
        num: 10,
        content: (
          <>
            {"  "}
            <STR>{"`"}</STR>,
          </>
        ),
      },
      { num: 11, content: "})" },
      {
        num: 12,
        content: (
          <>
            <KW>export class</KW> <FN>PlanCardComponent</FN> {"{"}
          </>
        ),
      },
      {
        num: 13,
        content: (
          <>
            {"  "}
            <KW>readonly</KW> name = input.<FN>required</FN>&lt;
            <FN>string</FN>&gt;();
          </>
        ),
      },
      {
        num: 14,
        content: (
          <>
            {"  "}
            <KW>readonly</KW> price = input.<FN>required</FN>&lt;
            <FN>number</FN>&gt;();
          </>
        ),
      },
      {
        num: 15,
        content: (
          <>
            {"  "}
            <KW>readonly</KW> selected = <FN>output</FN>&lt;
            <FN>string</FN>&gt;();
          </>
        ),
      },
      { num: 16, content: "}" },
    ],
  },
  signals: {
    label: "Signals & Effect",
    status: "SIGNAL GRAPH · Fine-Grained Updates",
    meta: "Zero Zone.js · Computed + Effect",
    raw: `import { Injectable, signal, computed, effect } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CartStore {
  readonly items = signal<CartItem[]>([]);
  readonly total = computed(() =>
    this.items().reduce((sum, i) => sum + i.price * i.qty, 0)
  );

  constructor() {
    effect(() => console.log('Cart total:', this.total()));
  }
}`,
    lines: [
      {
        num: 1,
        content: (
          <>
            <KW>import</KW> {"{ Injectable, signal, computed, effect }"}{" "}
            <KW>from</KW> <STR>{"'@angular/core'"}</STR>;
          </>
        ),
      },
      { num: 2, content: "\u00A0" },
      {
        num: 3,
        content: (
          <>
            <KW>@Injectable</KW>({"{"} providedIn: <STR>{"'root'"}</STR> {"}"})
          </>
        ),
      },
      {
        num: 4,
        content: (
          <>
            <KW>export class</KW> <FN>CartStore</FN> {"{"}
          </>
        ),
      },
      {
        num: 5,
        content: (
          <>
            {"  "}
            <KW>readonly</KW> items = <FN>signal</FN>&lt;CartItem[]&gt;([]);
          </>
        ),
      },
      {
        num: 6,
        content: (
          <>
            {"  "}
            <KW>readonly</KW> total = <FN>computed</FN>(() =&gt;
          </>
        ),
      },
      {
        num: 7,
        content: (
          <>
            {"    "}
            <KW>this</KW>.<FN>items</FN>().<FN>reduce</FN>((sum, i) =&gt; sum +
            i.price * i.qty, <TY>0</TY>)
          </>
        ),
      },
      { num: 8, content: "  );" },
      { num: 9, content: "\u00A0" },
      {
        num: 10,
        content: (
          <>
            {"  "}
            <FN>constructor</FN>() {"{"}
          </>
        ),
      },
      {
        num: 11,
        content: (
          <>
            {"    "}
            <FN>effect</FN>(() =&gt; console.<FN>log</FN>(
            <STR>{"'Cart total:'"}</STR>, <KW>this</KW>.<FN>total</FN>()));
          </>
        ),
      },
      { num: 12, content: "  }" },
      { num: 13, content: "}" },
    ],
  },
  ssr: {
    label: "SSR Hydration",
    status: "HYDRATED · Incremental Event Replay",
    meta: "Angular SSR · app.config.ts",
    raw: `import { ApplicationConfig, provideExperimentalZonelessChangeDetection } from '@angular/core';
import { provideClientHydration, withEventReplay, withIncrementalHydration } from '@angular/platform-browser';

export const appConfig: ApplicationConfig = {
  providers: [
    provideExperimentalZonelessChangeDetection(),
    provideClientHydration(withEventReplay(), withIncrementalHydration()),
  ],
};`,
    lines: [
      {
        num: 1,
        content: (
          <>
            <KW>import</KW>{" "}
            {"{ ApplicationConfig, provideExperimentalZonelessChangeDetection }"}{" "}
            <KW>from</KW> <STR>{"'@angular/core'"}</STR>;
          </>
        ),
      },
      {
        num: 2,
        content: (
          <>
            <KW>import</KW>{" "}
            {"{ provideClientHydration, withEventReplay, withIncrementalHydration }"}{" "}
            <KW>from</KW> <STR>{"'@angular/platform-browser'"}</STR>;
          </>
        ),
      },
      { num: 3, content: "\u00A0" },
      {
        num: 4,
        content: (
          <>
            <KW>export const</KW> appConfig: ApplicationConfig = {"{"}
          </>
        ),
      },
      { num: 5, content: "  providers: [" },
      {
        num: 6,
        content: (
          <>
            {"    "}
            <FN>provideExperimentalZonelessChangeDetection</FN>(),
          </>
        ),
      },
      {
        num: 7,
        content: (
          <>
            {"    "}
            <FN>provideClientHydration</FN>(<FN>withEventReplay</FN>(),{" "}
            <FN>withIncrementalHydration</FN>()),
          </>
        ),
      },
      { num: 8, content: "  ]," },
      { num: 9, content: "};" },
    ],
  },
};

const REACTIVITY_MODES: Record<
  ReactivityModeId,
  {
    title: string;
    desc: string;
    badge: string;
    gran: string;
    granPct: string;
    granNote: string;
    bundle: string;
    bundlePct: string;
    bundleNote: string;
    async: string;
    asyncPct: string;
    asyncNote: string;
    perf: string;
    perfPct: string;
    perfNote: string;
    recTitle: string;
    recSummary: string;
  }
> = {
  signals: {
    title: "Angular Signals & Zoneless Change Detection",
    desc: "Signal graphs notify Angular exactly which view node changed—dropping Zone.js monkey-patching for leaner bundles, predictable async behavior, and faster Core Web Vitals.",
    badge: "Recommended · Angular 19+",
    gran: "98% Node-Level",
    granPct: "98%",
    granNote:
      "Updates only the exact template bindings tied to changed signals",
    bundle: "0 KB Zone.js",
    bundlePct: "14%",
    bundleNote: "Removes ~35 KB minified runtime polyfill & monkey-patches",
    async: "96% Explicit",
    asyncPct: "96%",
    asyncNote: "Native async/await works cleanly without hidden CD triggers",
    perf: "97% Optimal",
    perfPct: "97%",
    perfNote: "Dramatically fewer cycles on data-dense enterprise tables",
    recTitle: "Default for all new Angular 19+ enterprise platforms",
    recSummary:
      "Ideal for real-time dashboards, high-frequency analytics grids, SSR applications with incremental hydration, and micro-frontends where lean bundles and predictable change detection eliminate jank.",
  },
  zonejs: {
    title: "Classic Zone.js Change Detection",
    desc: "Global monkey-patching of browser async APIs (setTimeout, fetch, events) that triggers tree-wide dirty-checking after every async callback completes.",
    badge: "Legacy Support · Gradual Migration",
    gran: "38% Tree-Wide",
    granPct: "38%",
    granNote:
      "Checks entire component subtrees unless heavily tuned with OnPush",
    bundle: "~35 KB Added",
    bundlePct: "78%",
    bundleNote: "Includes Zone.js polyfill & global async patch wrappers",
    async: "62% Implicit",
    asyncPct: "62%",
    asyncNote:
      "Unexpected third-party timers can trigger redundant CD cycles",
    perf: "64% Moderate",
    perfPct: "64%",
    perfNote: "Higher CPU usage on large enterprise forms and live grids",
    recTitle: "Best reserved for maintaining legacy Angular 12–16 apps",
    recSummary:
      "Useful while stabilizing older codebases or third-party UI kits that expect Zone.js, as we incrementally refactor modules to Signals and prepare for Zoneless cutover.",
  },
};

const ANGULAR_STATS: ServicePageData["stats"] = [
  {
    value: "Angular 19+",
    label: "Baseline",
    note: "Standalone & Control Flow.",
  },
  {
    value: "Signals",
    label: "Reactivity",
    note: "Fine-Grained Graph.",
  },
  {
    value: "Zoneless",
    label: "Change Detection",
    note: "Zero Zone.js Overhead.",
  },
  {
    value: "<100ms",
    label: "Responsiveness",
    note: "Interaction to Next Paint.",
  },
];

const ANGULAR_STACK_CARDS = [
  {
    eyebrow: "CORE ARCHITECTURE",
    badge: "Most Deployed",
    featured: true,
    title: "Standalone & Signals",
    description:
      "Zero-NgModule standalone components, built-in @if/@for control flow, @defer lazy views, and signal-based inputs/outputs.",
    tags: ["Standalone", "Signals", "@defer", "Zoneless"],
    metrics: [
      { label: "Runtime Speed", value: "98%", accent: true },
      { label: "Maintainability", value: "97%", accent: false },
    ],
    footerLabel: "Ideal For",
    footerValue: "Modern Enterprise Apps",
  },
  {
    eyebrow: "STATE & STREAMS",
    badge: "SignalStore",
    featured: false,
    title: "NgRx & RxJS Enterprise",
    description:
      "Predictable unidirectional state with NgRx SignalStore, RxJS interop for WebSockets/event streams, and strict entity adapters.",
    tags: ["NgRx Store", "SignalStore", "RxJS 7", "Entities"],
    metrics: [
      { label: "State Predictability", value: "99%", accent: false },
      { label: "Stream Control", value: "96%", accent: true },
    ],
    footerLabel: "Ideal For",
    footerValue: "FinTech & Complex Ops",
  },
  {
    eyebrow: "FULL-STACK WEB",
    badge: "Vite / Nitro",
    featured: false,
    title: "Angular SSR & Analog",
    description:
      "Non-destructive incremental hydration, event replay, SSG prerendering, and file-based routing/API endpoints via AnalogJS + Nitro.",
    tags: ["Angular SSR", "Hydration", "AnalogJS", "Edge"],
    metrics: [
      { label: "SEO & TTFB", value: "97%", accent: true },
      { label: "Hydration Efficiency", value: "95%", accent: false },
    ],
    footerLabel: "Ideal For",
    footerValue: "Portals & Commerce",
  },
];

const SCALE_ITEMS = [
  {
    num: "01",
    badge: "Zero Downtime",
    highlight: true,
    title: "Legacy NgModule → Standalone Migration",
    description:
      "Automated schematics and phased migrations converting Angular 12–16 NgModule apps into clean Standalone Components, new control flow, and Signals.",
  },
  {
    num: "02",
    badge: "Multi-Team",
    highlight: false,
    title: "Nx Monorepos & Micro-Frontends",
    description:
      "Remote-cached Nx workspaces with strict ESLint module boundaries and Native Federation micro-frontends for independent team deployments.",
  },
  {
    num: "03",
    badge: "WCAG AA",
    highlight: false,
    title: "Material & Enterprise Design Systems",
    description:
      "Accessible Angular Material / CDK component libraries with tokenized Sass themes, Storybook documentation, and cross-app reuse.",
  },
  {
    num: "04",
    badge: "CI/CD Gates",
    highlight: false,
    title: "Strict TypeScript, Jest & Playwright",
    description:
      "End-to-end quality gates enforcing strictTemplates, Jest unit tests, Playwright E2E regression suites, and Lighthouse budgets.",
  },
];

const ANGULAR_FAQ: ServicePageData["faq"] = {
  eyebrow: "05 / FAQ",
  heading: "Common Angular questions",
  description:
    "Standalone & Signals migrations, Zoneless readiness, NgRx architecture, and Nx monorepo structure.",
  defaultOpenIndex: 0,
  items: [
    {
      question:
        "Can you migrate our legacy NgModule Angular app to Standalone & Signals?",
      paragraphs: [
        "Yes. We upgrade step-by-step across major Angular versions using official schematics, convert modules to Standalone Components incrementally, adopt the new @if/@for control flow, and introduce Signals without halting feature delivery.",
      ],
    },
    {
      question: "Is Zoneless Angular production-ready for enterprise teams?",
      paragraphs: [
        "For greenfield Angular 19+ apps using Signals and OnPush, Zoneless is clean, fast, and removes ~35 KB of runtime overhead. For older apps with third-party libraries that rely on Zone.js, we adopt Signals first and remove Zone.js once dependencies are verified.",
      ],
    },
    {
      question:
        "When should we use NgRx SignalStore vs. full NgRx Store + Effects?",
      paragraphs: [
        "SignalStore covers 85% of feature and enterprise state needs with a fraction of the boilerplate. We reserve full NgRx Store + Effects for massive apps requiring strict action audit logs, time-travel debugging, or complex multi-stream orchestrations.",
      ],
    },
    {
      question:
        "How do you structure Nx monorepos for multiple Angular teams?",
      paragraphs: [
        "We organize libraries by scope (feature, data-access, ui, util) with enforced ESLint module boundary rules, shared design-system packages, and affected-only CI builds with remote caching so pull requests stay fast as teams scale.",
      ],
    },
  ],
};

const ANGULAR_BOTTOM_CTA: ServicePageData["bottomCta"] = {
  heading: "Ready to ship your Angular platform?",
  description:
    "Meet directly with our senior Angular architects to scope your Angular 19+ build, Standalone/Signals migration, or Nx monorepo architecture.",
  primaryCta: { label: "Scope an Angular Build", href: "/contact?topic=angular" },
  secondaryCta: { label: "View Engineering Services", href: "/services" },
};

export function AngularPageSections() {
  const [activeCodeTab, setActiveCodeTab] = useState<CodeTabId>("standalone");
  const [copied, setCopied] = useState(false);
  const [reactivityMode, setReactivityMode] =
    useState<ReactivityModeId>("signals");

  const activeSnippet = CODE_TABS[activeCodeTab];
  const currentMode = REACTIVITY_MODES[reactivityMode];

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
                <span>Angular 19+ · Signals, Zoneless &amp; SSR Hydration</span>
              </div>

              <h1 className="text-4xl font-extrabold leading-[1.04] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[52px]">
                Enterprise Angular built for{" "}
                <span className="text-[var(--accent)]">
                  Signals &amp; scale
                </span>
                .
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">
                We architect, build, and modernize mission-critical Angular 19+
                platforms with Standalone Components, fine-grained Signals,
                zoneless change detection, and incremental SSR
                hydration—engineered for strict governance and long-term
                velocity.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact?topic=angular"
                  className="inline-flex min-h-10 items-center justify-center rounded-[6px] bg-[var(--accent)] px-5 text-[12.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
                >
                  Start an Angular Build &rarr;
                </Link>
                <a
                  href="#reactivity"
                  className="inline-flex min-h-10 items-center justify-center rounded-[6px] border border-[var(--border-light)] bg-white px-5 text-[12.5px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)]"
                >
                  Explore Reactivity
                </a>
              </div>
            </div>

            {/* Right Column: Angular Engineering Illustration */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto max-w-[540px] overflow-hidden rounded-2xl">
                <img
                  src="/fameworks/angular.webp"
                  alt="Angular enterprise engineering, standalone components, and Signals architecture"
                  className="h-auto w-full select-none object-contain mix-blend-multiply"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <ServiceStatsBar stats={ANGULAR_STATS} />

      {/* SECTION 02 — INTERACTIVE REACTIVITY SWITCHER (#reactivity) */}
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
                02 / REACTIVITY MODEL
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Surgical updates without Zone.js.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Toggle between Angular Signals with Zoneless change detection
                and classic Zone.js to compare granularity, bundle size, async
                predictability, and runtime speed.
              </p>
            </div>

            <div
              className="inline-flex shrink-0 gap-1 rounded-full border border-[#E4E4E2] bg-white p-1"
              role="group"
              aria-label="Angular Reactivity Switcher"
            >
              <button
                type="button"
                onClick={() => setReactivityMode("signals")}
                className={`rounded-full px-4 py-2.5 font-mono text-xs transition-colors ${
                  reactivityMode === "signals"
                    ? "bg-[var(--accent)] font-semibold text-white"
                    : "font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                Angular Signals &amp; Zoneless
              </button>
              <button
                type="button"
                onClick={() => setReactivityMode("zonejs")}
                className={`rounded-full px-4 py-2.5 font-mono text-xs transition-colors ${
                  reactivityMode === "zonejs"
                    ? "bg-[#09090B] font-semibold text-white"
                    : "font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                Classic Zone.js
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E4E4E2] bg-white p-6 shadow-xs sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4E4E2] pb-6">
              <div>
                <h3 className="text-2xl font-bold text-[var(--text-primary)]">
                  {currentMode.title}
                </h3>
                <p className="mt-1 max-w-2xl text-sm text-[var(--text-secondary)]">
                  {currentMode.desc}
                </p>
              </div>
              <span className="rounded-full border border-red-200 bg-[var(--accent-soft)] px-3 py-1 font-mono text-xs font-semibold text-[var(--accent)]">
                {currentMode.badge}
              </span>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-8 font-mono text-xs md:grid-cols-2">
              <div>
                <div className="mb-2 flex justify-between">
                  <span className="uppercase tracking-wider text-[var(--text-secondary)]">
                    Change Detection Granularity
                  </span>
                  <span className="font-bold text-[var(--accent)]">
                    {currentMode.gran}
                  </span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                  <div
                    className="h-full rounded-full bg-[var(--accent)] transition-all duration-500 ease-out"
                    style={{ width: currentMode.granPct }}
                  />
                </div>
                <div className="mt-1.5 text-[11px] text-[var(--text-secondary)]">
                  {currentMode.granNote}
                </div>
              </div>

              <div>
                <div className="mb-2 flex justify-between">
                  <span className="uppercase tracking-wider text-[var(--text-secondary)]">
                    Bundle Overhead (Lower is Better)
                  </span>
                  <span className="font-bold text-[var(--accent)]">
                    {currentMode.bundle}
                  </span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                  <div
                    className="h-full rounded-full bg-[var(--accent)] transition-all duration-500 ease-out"
                    style={{ width: currentMode.bundlePct }}
                  />
                </div>
                <div className="mt-1.5 text-[11px] text-[var(--text-secondary)]">
                  {currentMode.bundleNote}
                </div>
              </div>

              <div>
                <div className="mb-2 flex justify-between">
                  <span className="uppercase tracking-wider text-[var(--text-secondary)]">
                    Async Predictability
                  </span>
                  <span className="font-bold text-[var(--text-primary)]">
                    {currentMode.async}
                  </span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                  <div
                    className="h-full rounded-full bg-[#09090B] transition-all duration-500 ease-out"
                    style={{ width: currentMode.asyncPct }}
                  />
                </div>
                <div className="mt-1.5 text-[11px] text-[var(--text-secondary)]">
                  {currentMode.asyncNote}
                </div>
              </div>

              <div>
                <div className="mb-2 flex justify-between">
                  <span className="uppercase tracking-wider text-[var(--text-secondary)]">
                    Runtime Performance
                  </span>
                  <span className="font-bold text-[var(--text-primary)]">
                    {currentMode.perf}
                  </span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                  <div
                    className="h-full rounded-full bg-[#09090B] transition-all duration-500 ease-out"
                    style={{ width: currentMode.perfPct }}
                  />
                </div>
                <div className="mt-1.5 text-[11px] text-[var(--text-secondary)]">
                  {currentMode.perfNote}
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-xl border border-[#E4E4E2] bg-[#F9F9F8] p-5 sm:p-6">
              <div className="mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--accent)]">
                When to choose this model
              </div>
              <h4 className="mb-1.5 text-base font-bold text-[var(--text-primary)]">
                {currentMode.recTitle}
              </h4>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {currentMode.recSummary}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03 — ENTERPRISE STACK MATRIX (#stack) */}
      <section id="stack" className="border-b border-[#E4E4E2] bg-white py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              03 / ENTERPRISE STACK MATRIX
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Three battle-tested Angular stacks.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Strict TypeScript, modular architecture, and enterprise-grade
              state management built to scale across dozens of squads.
            </p>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#E4E4E2] overflow-hidden rounded-2xl border border-[#E4E4E2] bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
            {ANGULAR_STACK_CARDS.map((card) => (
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

      {/* SECTION 04 — MIGRATION & SCALE GRID (#scale) */}
      <section id="scale" className="border-b border-[#E4E4E2] bg-[#F9F9F8] py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              04 / MIGRATION &amp; SCALE
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Governance built for large engineering orgs.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Incremental upgrades, monorepo module boundaries, and strict
              automated QA pipelines that keep Angular apps healthy for years.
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
        <FaqAccordionSection faq={ANGULAR_FAQ} variant="split" />
      </div>
      <BottomCtaSection bottomCta={ANGULAR_BOTTOM_CTA} />
    </>
  );
}
