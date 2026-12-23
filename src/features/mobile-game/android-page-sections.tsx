"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { MobileGameConfig } from "./mobile-game-data";

type FormFactor = "phone" | "fold" | "tablet";
type StageKey = "ui" | "data" | "release";

const FORM_FACTORS: Record<
  FormFactor,
  { width: string; height: string; label: string; winClass: string; src: string; alt: string }
> = {
  phone: {
    width: "244px",
    height: "440px",
    label: "COMPACT",
    winClass: "Compact (<600dp)",
    src: "/andriod/1.webp",
    alt: "Android Phone single-pane Material 3 UI",
  },
  fold: {
    width: "420px",
    height: "346px",
    label: "MEDIUM",
    winClass: "Medium (600–839dp)",
    src: "/andriod/2.webp",
    alt: "Android Foldable two-pane Material 3 UI",
  },
  tablet: {
    width: "520px",
    height: "340px",
    label: "EXPANDED",
    winClass: "Expanded (840dp+)",
    src: "/andriod/3.webp",
    alt: "Android Tablet three-column Material 3 UI",
  },
};

interface PipelineStage {
  key: StageKey;
  step: string;
  title: string;
  subtitle: string;
  artifact: string;
  headlineMetric: string;
  headlineLabel: string;
  nodes: { label: string; detail: string; status: string }[];
  specs: { key: string; value: string }[];
  checks: string[];
}

const PIPELINE_STAGES: PipelineStage[] = [
  {
    key: "ui",
    step: "01",
    title: "Compose Multi-Module UI",
    subtitle: "Feature-isolated Gradle modules with Material 3 tokens & MVI state.",
    artifact: ":feature:checkout:assembleRelease",
    headlineMetric: "8.1ms",
    headlineLabel: "P95 Frame Render (120Hz Target: <8.3ms)",
    nodes: [
      { label: "UI Intent", detail: "User gesture / tap", status: "Dispatched" },
      { label: "StateFlow", detail: "Immutable MVI reducer", status: "1-Way Flow" },
      { label: "@Composable", detail: "Skippable stability", status: "0 Jank" },
    ],
    specs: [
      { key: "Design System", value: "Material 3 + Custom Tokens" },
      { key: "Navigation", value: "Type-Safe Compose Nav" },
      { key: "Recomposition", value: "Strong Skipping Enabled" },
      { key: "Accessibility", value: "TalkBack + 48dp Touch" },
    ],
    checks: [
      "Compose Stability Compiler Report: 100% skippable",
      "Dynamic Color & Dark Mode parity verified",
      "Macrobenchmark scroll jank < 0.2%",
    ],
  },
  {
    key: "data",
    step: "02",
    title: "Offline Room + WorkManager",
    subtitle: "Local-first SQLite persistence with battery-aware background sync.",
    artifact: ":core:sync:connectedAndroidTest",
    headlineMetric: "99.98%",
    headlineLabel: "Offline Mutation Delivery Rate",
    nodes: [
      { label: "Room DB", detail: "WAL mode + SQLCipher", status: "Encrypted" },
      { label: "Sync Queue", detail: "Idempotent outbox", status: "Queued" },
      { label: "WorkManager", detail: "Network + battery guard", status: "Synced" },
    ],
    specs: [
      { key: "Local Store", value: "Room + SQLite WAL" },
      { key: "DI Graph", value: "Hilt Compile-Time" },
      { key: "Networking", value: "Ktor / OkHttp + Retry" },
      { key: "Background", value: "Expedited CoroutineWorker" },
    ],
    checks: [
      "Zero data loss across airplane mode & app kills",
      "Exponential backoff on 5xx / timeout responses",
      "EncryptedSharedPreferences + Android Keystore",
    ],
  },
  {
    key: "release",
    step: "03",
    title: "R8 Shrink & Play Bundle",
    subtitle: "Baseline Profiles, ProGuard optimization, and staged Play rollouts.",
    artifact: "app-release.aab (14.6 MB)",
    headlineMetric: "-69%",
    headlineLabel: "Download Size vs Universal APK (48.2 → 14.6 MB)",
    nodes: [
      { label: "R8 + ProGuard", detail: "Dead-code & resource strip", status: "-69% Size" },
      { label: "Baseline Prof", detail: "AOT hot-path compilation", status: "-42% Cold Start" },
      { label: "Play Console", detail: "10% → 25% → 100% rollout", status: "99.94% Crash-Free" },
    ],
    specs: [
      { key: "Bundle Format", value: "Signed Android App Bundle" },
      { key: "Startup AOT", value: "Jetpack Baseline Profiles" },
      { key: "QA Gate", value: "Firebase Test Lab Matrix" },
      { key: "Monitoring", value: "Crashlytics + Android Vitals" },
    ],
    checks: [
      "Play App Signing & Data Safety manifest validated",
      "ANR rate < 0.05% (well below Google Play bad-behavior threshold)",
      "Automated Slack & Sentry release symbolication",
    ],
  },
];

const ANDROID_FAQS = {
  eyebrow: "05 / FAQ",
  heading: "Common Android engineering questions.",
  description:
    "Answers on Compose migrations, budget-device performance, and Google Play Console rollouts.",
  defaultOpenIndex: 0,
  items: [
    {
      question: "Can you migrate our existing Java/XML Android app to Kotlin & Compose?",
      paragraphs: [
        "Yes. We use Compose interoperability to modernize screen-by-screen—reducing boilerplate by up to 40% while keeping your production release cadence uninterrupted.",
      ],
    },
    {
      question: "How do you keep Android apps smooth on budget devices?",
      paragraphs: [
        "We ship Baseline Profiles, enable strict R8 shrinking, avoid unnecessary recompositions, and benchmark cold start and frame drops on mid-range hardware in Firebase Test Lab.",
      ],
    },
    {
      question: "Do you handle Google Play Console compliance and staged rollouts?",
      paragraphs: [
        "Yes. We manage Play App Signing, Data Safety forms, internal/closed testing tracks, and phased percentage rollouts with real-time Crashlytics and ANR monitoring.",
      ],
    },
  ],
};

export function AndroidPageSections({ config }: { config: MobileGameConfig }) {
  const [formFactor, setFormFactor] = useState<FormFactor>("phone");
  const [activeStage, setActiveStage] = useState<StageKey>("ui");

  const currentForm = FORM_FACTORS[formFactor];
  const currentPipeline =
    PIPELINE_STAGES.find((stage) => stage.key === activeStage) ?? PIPELINE_STAGES[0];

  return (
    <>
      {/* SECTION 1 — ADAPTIVE FORM-FACTOR HERO */}
      <section
        id="overview"
        aria-labelledby="android-hero-heading"
        className="relative isolate overflow-hidden border-b border-[var(--border-light)] bg-white pt-10 pb-12 lg:pt-12 lg:pb-16"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(228,228,231,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(228,228,231,0.45) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      >
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <div className="mb-6 inline-flex items-center gap-2 rounded-md border border-red-200 bg-white px-3 py-1.5 font-mono text-[11px] font-semibold tracking-widest text-[#DC2626] uppercase">
                <span className="inline-block h-2 w-2 bg-[#DC2626]" />
                Kotlin 2.0 &bull; Jetpack Compose &bull; Play Scale
              </div>

              <h1
                id="android-hero-heading"
                className="font-sans text-[clamp(36px,4.6vw,58px)] font-bold leading-[1.03] tracking-[-.045em] text-[#111113]"
              >
                One codebase.
                <br />
                Built for <span className="text-[#DC2626]">3 billion</span> screens.
              </h1>

              <p className="mt-6 max-w-[520px] rounded-md bg-white/85 py-1 text-[15.5px] leading-[1.68] text-[#52525B]">
                From compact Pixel phones to dual-pane Galaxy Foldables and Android Auto dashboards,
                we engineer fast, crash-free native Android apps in pure Kotlin.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={config.primaryCta.href}
                  className="inline-flex min-h-10 items-center justify-center rounded-[6px] bg-[var(--accent)] px-5 text-[12.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
                >
                  Launch Your App &rarr;
                </Link>
                <a
                  href="#matrix"
                  className="inline-flex min-h-10 items-center justify-center rounded-[6px] border border-[var(--border-light)] bg-white px-5 text-[12.5px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)]"
                >
                  View Device Matrix
                </a>
              </div>
            </div>

            {/* Right Interactive Adaptive Layout Stage (Centered, Expands Symmetrically) */}
            <div className="flex flex-col items-center lg:col-span-6">
              <div className="flex w-full flex-col items-center">
                {/* Floating Form-Factor Switcher */}
                <div className="mb-2.5 flex flex-wrap items-center justify-center">
                  <div
                    className="inline-flex overflow-hidden rounded-full border border-[#E4E4E7] bg-white p-0.5 font-mono text-[10.5px] shadow-xs"
                    role="group"
                    aria-label="Android Form Factor"
                  >
                    {(
                      [
                        { key: "phone", label: "Phone" },
                        { key: "fold", label: "Foldable" },
                        { key: "tablet", label: "Tablet" },
                      ] as const
                    ).map((item) => {
                      const active = formFactor === item.key;
                      return (
                        <button
                          key={item.key}
                          type="button"
                          onClick={() => setFormFactor(item.key)}
                          className={`rounded-full px-3 py-1 transition-all ${
                            active
                              ? "bg-[#111113] font-semibold text-white"
                              : "bg-transparent text-[#52525B] hover:text-[#111113]"
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Open-Stage Resizing Device Frame */}
                <div className="flex h-[452px] w-full items-center justify-center">
                  <div
                    className="relative max-w-full rounded-[30px] bg-gradient-to-b from-[#52525B] via-[#27272A] to-[#18181B] p-[3px] shadow-[0_32px_64px_-16px_rgba(17,17,19,0.34)] transition-[width,height,border-radius] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ width: currentForm.width, height: currentForm.height }}
                  >
                    {/* Physical Hardware Buttons: Right edge for Phone/Foldable, Top edge for Tablet */}
                    <span
                      aria-hidden="true"
                      className={`absolute bg-[#52525B] transition-opacity duration-400 ${
                        formFactor === "tablet"
                          ? "pointer-events-none opacity-0"
                          : "top-16 -right-[3px] h-11 w-[3px] rounded-r opacity-100"
                      }`}
                    />
                    <span
                      aria-hidden="true"
                      className={`absolute bg-[#52525B] transition-opacity duration-400 ${
                        formFactor === "tablet"
                          ? "pointer-events-none opacity-0"
                          : "top-30 -right-[3px] h-7 w-[3px] rounded-r opacity-100"
                      }`}
                    />
                    <span
                      aria-hidden="true"
                      className={`absolute bg-[#52525B] transition-opacity duration-400 ${
                        formFactor === "tablet"
                          ? "-top-[3px] left-12 h-[3px] w-11 rounded-t opacity-100"
                          : "pointer-events-none opacity-0"
                      }`}
                    />
                    <span
                      aria-hidden="true"
                      className={`absolute bg-[#52525B] transition-opacity duration-400 ${
                        formFactor === "tablet"
                          ? "-top-[3px] left-26 h-[3px] w-7 rounded-t opacity-100"
                          : "pointer-events-none opacity-0"
                      }`}
                    />

                    {/* Foldable Top & Bottom Center Hinge Caps */}
                    <span
                      aria-hidden="true"
                      className={`absolute -top-[2px] left-1/2 z-30 h-[5px] w-7 -translate-x-1/2 rounded-t bg-[#52525B] transition-opacity duration-500 ${
                        formFactor === "fold" ? "opacity-100" : "opacity-0"
                      }`}
                    />
                    <span
                      aria-hidden="true"
                      className={`absolute -bottom-[2px] left-1/2 z-30 h-[5px] w-7 -translate-x-1/2 rounded-b bg-[#52525B] transition-opacity duration-500 ${
                        formFactor === "fold" ? "opacity-100" : "opacity-0"
                      }`}
                    />

                    {/* Inner Dark Screen Bezel */}
                    <div
                      className={`relative h-full w-full overflow-hidden rounded-[27px] bg-[#111113] transition-[padding] duration-500 ${
                        formFactor === "tablet" ? "p-[10px]" : "p-[7px]"
                      }`}
                    >
                      {/* Phone Speaker Slit + Punch-Hole Camera */}
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute top-[3px] left-1/2 z-30 flex -translate-x-1/2 flex-col items-center transition-opacity duration-400 ${
                          formFactor === "phone" ? "opacity-100" : "opacity-0"
                        }`}
                      >
                        <span className="h-[2.5px] w-9 rounded-full bg-zinc-700" />
                        <span className="mt-1.5 h-2.5 w-2.5 rounded-full bg-[#111113] ring-1 ring-zinc-700/70" />
                      </div>

                      {/* Tablet Landscape Top Bezel Camera */}
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute top-[3.5px] left-1/2 z-30 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-zinc-600 transition-opacity duration-400 ${
                          formFactor === "tablet" ? "opacity-100" : "opacity-0"
                        }`}
                      />

                      {/* Actual Screen Glass */}
                      <div className="relative h-full w-full overflow-hidden rounded-[20px] bg-[#F7F7F8]">
                        {(Object.keys(FORM_FACTORS) as FormFactor[]).map((key) => {
                          const item = FORM_FACTORS[key];
                          const active = formFactor === key;
                          return (
                            <Image
                              key={key}
                              src={item.src}
                              alt={item.alt}
                              fill
                              sizes="520px"
                              priority={key === "phone"}
                              className={`object-cover object-top transition-[opacity,transform,filter] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                active
                                  ? "scale-100 opacity-100 blur-0"
                                  : "pointer-events-none scale-[0.94] opacity-0 blur-[3px]"
                              }`}
                            />
                          );
                        })}

                        {/* Foldable Center Hinge Crease Overlay */}
                        <div
                          aria-hidden="true"
                          className={`pointer-events-none absolute inset-y-0 left-1/2 z-20 w-[4px] -translate-x-1/2 bg-gradient-to-r from-black/20 via-white/25 to-black/20 transition-opacity duration-500 ${
                            formFactor === "fold" ? "opacity-100" : "opacity-0"
                          }`}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-4 font-mono text-[11px] text-[#52525B]">
                  <span>
                    WindowSizeClass:{" "}
                    <strong className="text-[#DC2626]">{currentForm.winClass}</strong>
                  </span>
                  <span className="text-[#D4D4D8]">/</span>
                  <span>120Hz Ready</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-COLUMN STATS BAR */}
      <ServiceStatsBar
        stats={[
          { value: "99.9%", label: "STABILITY", note: "Crash-Free Sessions" },
          { value: "<450ms", label: "STARTUP", note: "Baseline Profile Cold Start" },
          { value: "API 26+", label: "COMPATIBILITY", note: "Android 8 through 15+" },
          { value: "CI/CD", label: "DELIVERY", note: "Automated Play Rollouts" },
        ]}
      />

      {/* SECTION 2 — INTERACTIVE ANDROID ARCHITECTURE & PLAY RELEASE WORKBENCH */}
      <section
        id="pipeline"
        className="relative isolate overflow-hidden border-b border-[#E7CECE] py-16 lg:py-24"
        style={{
          backgroundImage:
            "radial-gradient(rgba(220,38,38,0.12) 1px, transparent 1px), linear-gradient(135deg, #F6E3E3 0%, #F2E6E8 55%, #EDE7EC 100%)",
          backgroundSize: "22px 22px, 100% 100%",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-[-8%] h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(220,38,38,0.14)_0%,transparent_70%)] blur-3xl"
        />
        <div className="relative mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <span className="font-mono text-[10.5px] font-semibold tracking-[.16em] text-[#DC2626] uppercase">
                  02 / Engineering Pipeline
                </span>
                <span className="h-[2px] w-8 bg-[#DC2626]" aria-hidden="true" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-[#111113] sm:text-5xl">
                From Kotlin module to Play Store rollout.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#52525B]">
              Inspect each production stage of our Android delivery pipeline—from skippable Compose
              UI to encrypted offline sync and staged Play Console releases.
            </p>
          </div>

          {/* Connected 3-Step Pipeline Selector */}
          <div className="mb-6 grid grid-cols-1 gap-3 md:grid-cols-3">
            {PIPELINE_STAGES.map((stage, idx) => {
              const active = activeStage === stage.key;
              return (
                <button
                  key={stage.key}
                  type="button"
                  onClick={() => setActiveStage(stage.key)}
                  className={`group relative flex flex-col justify-between rounded-xl border p-5 text-left transition-all ${
                    active
                      ? "border-[#DC2626] bg-white shadow-[0_14px_30px_-14px_rgba(220,38,38,0.2)]"
                      : "border-[#E4E4E7] bg-white/75 hover:border-[#111113] hover:bg-white"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-mono text-[11px] font-semibold tracking-wider uppercase ${
                          active ? "text-[#DC2626]" : "text-[#52525B]"
                        }`}
                      >
                        Stage {stage.step}
                      </span>
                      <span
                        className={`h-2 w-2 rounded-full transition-colors ${
                          active ? "bg-[#DC2626]" : "bg-[#E4E4E7] group-hover:bg-[#111113]"
                        }`}
                      />
                    </div>
                    <div className="mt-2 text-lg font-bold text-[#111113]">{stage.title}</div>
                    <p className="mt-1 text-xs leading-relaxed text-[#52525B]">{stage.subtitle}</p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-[#E4E4E7] pt-3 font-mono text-[10.5px] text-[#52525B]">
                    <span>{stage.artifact}</span>
                    {idx < PIPELINE_STAGES.length - 1 && (
                      <span className="hidden text-[#DC2626] md:inline">&rarr;</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Live Stage Architecture & Telemetry Workbench */}
          <div className="overflow-hidden rounded-2xl border border-[#E4E4E7] bg-white shadow-[0_20px_48px_-20px_rgba(17,17,19,0.12)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E4E7] bg-[#FAFAFB] px-6 py-3.5">
              <div className="flex items-center gap-2.5 font-mono text-xs">
                <span className="inline-block h-2 w-2 rounded-full bg-[#DC2626]" />
                <span className="font-semibold text-[#111113]">
                  STAGE {currentPipeline.step} {"//"} {currentPipeline.title.toUpperCase()}
                </span>
              </div>
              <span className="rounded-full border border-red-200 bg-[#FEF2F2] px-3 py-0.5 font-mono text-[11px] font-semibold text-[#DC2626]">
                {currentPipeline.artifact}
              </span>
            </div>

            <div className="grid grid-cols-1 divide-y divide-[#E4E4E7] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
              {/* Left: Visual Signal / Data Flow + Headline Telemetry */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#E4E4E7] pb-6">
                    <div>
                      <div className="font-mono text-[10.5px] tracking-wider text-[#52525B] uppercase">
                        Verified Stage Benchmark
                      </div>
                      <div className="mt-1 text-4xl font-extrabold tracking-tight text-[#DC2626] sm:text-5xl">
                        {currentPipeline.headlineMetric}
                      </div>
                    </div>
                    <div className="rounded-lg border border-[#E4E4E7] bg-[#F7F7F8] px-3.5 py-2 font-mono text-xs text-[#111113]">
                      {currentPipeline.headlineLabel}
                    </div>
                  </div>

                  {/* 3-Node Architecture Flow */}
                  <div className="mt-6">
                    <div className="mb-3 font-mono text-[10.5px] tracking-wider text-[#52525B] uppercase">
                      Runtime Execution Flow
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {currentPipeline.nodes.map((node, index) => (
                        <div
                          key={node.label}
                          className="relative rounded-xl border border-[#E4E4E7] bg-[#F7F7F8] p-4"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[10px] font-semibold text-[#DC2626]">
                              0{index + 1}
                            </span>
                            <span className="rounded bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-[#111113] border border-[#E4E4E7]">
                              {node.status}
                            </span>
                          </div>
                          <div className="mt-2.5 text-sm font-bold text-[#111113]">{node.label}</div>
                          <div className="mt-1 text-xs text-[#52525B]">{node.detail}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Release Gate Checklist */}
                <div className="mt-6 border-t border-[#E4E4E7] pt-5">
                  <div className="mb-2.5 font-mono text-[10.5px] tracking-wider text-[#52525B] uppercase">
                    Automated CI / Release Gates
                  </div>
                  <div className="space-y-2">
                    {currentPipeline.checks.map((check) => (
                      <div key={check} className="flex items-center gap-2.5 text-xs text-[#111113]">
                        <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#FEF2F2] font-mono text-[10px] font-bold text-[#DC2626]">
                          &#10003;
                        </span>
                        <span>{check}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Technical Module Spec Sheet */}
              <div className="flex flex-col justify-between bg-[#FAFAFB] p-6 sm:p-8 lg:col-span-5">
                <div>
                  <div className="mb-4 font-mono text-[10.5px] tracking-wider text-[#52525B] uppercase">
                    Module Architecture Spec
                  </div>
                  <div className="divide-y divide-[#E4E4E7] rounded-xl border border-[#E4E4E7] bg-white">
                    {currentPipeline.specs.map((spec) => (
                      <div
                        key={spec.key}
                        className="flex items-center justify-between gap-4 px-4 py-3.5 text-xs"
                      >
                        <span className="font-mono text-[#52525B]">{spec.key}</span>
                        <span className="text-right font-semibold text-[#111113]">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 rounded-xl border border-red-200/80 bg-[#FEF2F2] p-4">
                  <div className="font-mono text-[10.5px] font-semibold tracking-wider text-[#DC2626] uppercase">
                    Production Guarantee
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#52525B]">
                    Every stage runs automatically on pull requests via GitHub Actions + Firebase
                    Test Lab before reaching Google Play internal or production tracks.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — OEM FRAGMENTATION & DEVICE MATRIX TABLE */}
      <section id="matrix" className="border-b border-[#E4E4E7] bg-white py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <span className="font-mono text-[10.5px] font-semibold tracking-[.16em] text-[#DC2626] uppercase">
                  03 / QA &amp; Compatibility
                </span>
                <span className="h-[2px] w-8 bg-[#DC2626]" aria-hidden="true" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-[#111113] sm:text-4xl">
                Verified across the Android ecosystem.
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#52525B]">
              Every release passes automated Espresso, Compose UI, and Firebase Test Lab checks
              across real hardware tiers.
            </p>
          </div>

          <div className="overflow-x-auto overflow-hidden rounded-xl border border-[#E4E4E7]">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E4E4E7] bg-[#F7F7F8] font-mono text-[11px] tracking-wider text-[#52525B] uppercase">
                  <th className="px-5 py-3.5 font-medium">Device Tier</th>
                  <th className="px-4 py-3.5 font-medium">Primary Hardware</th>
                  <th className="px-4 py-3.5 font-medium">OS Coverage</th>
                  <th className="px-4 py-3.5 font-medium">Optimization Focus</th>
                  <th className="px-5 py-3.5 text-right font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4E4E7] text-sm">
                <tr className="transition-colors hover:bg-[#F7F7F8]/60">
                  <td className="px-5 py-4 font-semibold text-[#111113]">Flagship Phones</td>
                  <td className="px-4 py-4 text-[#52525B]">Pixel 9 Pro, Galaxy S25 Ultra</td>
                  <td className="px-4 py-4 font-mono text-xs text-[#111113]">Android 14 – 15+</td>
                  <td className="px-4 py-4 text-[#52525B]">120Hz UI, Gemini Nano, Biometrics</td>
                  <td className="px-5 py-4 text-right font-mono text-xs font-semibold text-[#DC2626]">
                    Certified
                  </td>
                </tr>
                <tr className="transition-colors hover:bg-[#F7F7F8]/60">
                  <td className="px-5 py-4 font-semibold text-[#111113]">Mid-Range OEMs</td>
                  <td className="px-4 py-4 text-[#52525B]">OnePlus, Xiaomi, Galaxy A-Series</td>
                  <td className="px-4 py-4 font-mono text-xs text-[#111113]">Android 11 – 14</td>
                  <td className="px-4 py-4 text-[#52525B]">
                    Low RAM footprint, battery saver resilience
                  </td>
                  <td className="px-5 py-4 text-right font-mono text-xs font-semibold text-[#DC2626]">
                    Certified
                  </td>
                </tr>
                <tr className="transition-colors hover:bg-[#F7F7F8]/60">
                  <td className="px-5 py-4 font-semibold text-[#111113]">
                    Foldables &amp; Tablets
                  </td>
                  <td className="px-4 py-4 text-[#52525B]">
                    Pixel Fold, Galaxy Z Fold &amp; Tab
                  </td>
                  <td className="px-4 py-4 font-mono text-xs text-[#111113]">Android 12L – 15+</td>
                  <td className="px-4 py-4 text-[#52525B]">
                    Two-pane continuity, hinge postures
                  </td>
                  <td className="px-5 py-4 text-right font-mono text-xs font-semibold text-[#DC2626]">
                    Certified
                  </td>
                </tr>
                <tr className="transition-colors hover:bg-[#F7F7F8]/60">
                  <td className="px-5 py-4 font-semibold text-[#111113]">Companion Surfaces</td>
                  <td className="px-4 py-4 text-[#52525B]">Wear OS, Android Auto, Google TV</td>
                  <td className="px-4 py-4 font-mono text-xs text-[#111113]">Wear OS 4 / 5</td>
                  <td className="px-4 py-4 text-[#52525B]">
                    Glanceable tiles, voice-first actions
                  </td>
                  <td className="px-5 py-4 text-right font-mono text-xs font-medium text-[#111113]">
                    Supported
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SECTION 4 — 4-COLUMN HORIZONTAL CAPABILITIES STRIP */}
      <section id="services" className="border-b border-[#E4E4E7] bg-[#F7F7F8] py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="font-mono text-[10.5px] font-semibold tracking-[.16em] text-[#DC2626] uppercase">
                04 / Core Services
              </span>
              <span className="h-[2px] w-8 bg-[#DC2626]" aria-hidden="true" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-[#111113] sm:text-4xl">
              Full-lifecycle Android engineering.
            </h2>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#E4E4E7] overflow-hidden rounded-xl border border-[#E4E4E7] bg-white md:grid-cols-2 md:divide-x md:divide-y-0 lg:grid-cols-4">
            {[
              {
                num: "01",
                title: "Legacy to Compose",
                desc: "Incremental migration from XML Views and Java to pure Kotlin and Jetpack Compose with zero feature freezes.",
              },
              {
                num: "02",
                title: "Play Billing & Pay",
                desc: "Subscription tiers, one-tap Google Pay checkout, and server-side purchase verification pipelines.",
              },
              {
                num: "03",
                title: "On-Device AI",
                desc: "ML Kit OCR, barcode scanning, and Gemini Nano integrations running privately via AICore.",
              },
              {
                num: "04",
                title: "Performance Tuning",
                desc: "APK/AAB size reduction, memory leak elimination, ANR triage, and Macrobenchmark startup optimization.",
              },
            ].map((item) => (
              <div
                key={item.num}
                className="p-6 transition-colors hover:bg-[#F7F7F8]/50 sm:p-7"
              >
                <div className="mb-3 font-mono text-xs font-bold text-[#DC2626]">{item.num}</div>
                <h3 className="text-lg font-bold text-[#111113]">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#52525B] sm:text-sm">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqAccordionSection faq={ANDROID_FAQS} variant="split" />
      <BottomCtaSection bottomCta={config.bottomCta} />
    </>
  );
}
