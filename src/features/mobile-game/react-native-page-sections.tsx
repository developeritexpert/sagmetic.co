"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { MobileGameConfig } from "./mobile-game-data";

type ArchMode = "new" | "old";
type ActivePhone = "both" | "ios" | "android";

const ARCH_MODES: Record<
  ArchMode,
  {
    title: string;
    subtitle: string;
    badge: string;
    midTag: string;
    midTitle: string;
    midDesc: string;
    conn1: string;
    conn2: string;
    serial: string;
    fps: string;
    mem: string;
    isNew: boolean;
  }
> = {
  new: {
    title: "Direct C++ JSI & Fabric Renderer",
    subtitle:
      "JavaScript invokes native Swift/Kotlin methods synchronously in memory—no JSON queue.",
    badge: "~0.05ms Invocation",
    midTag: "Zero Serialization",
    midTitle: "JSI Host Objects",
    midDesc: "Direct memory pointers",
    conn1: "C++",
    conn2: "Sync",
    serial: "None (Direct)",
    fps: "Locked 120 fps",
    mem: "-38% Footprint",
    isNew: true,
  },
  old: {
    title: "Asynchronous JSON Bridge (Legacy)",
    subtitle:
      "Every UI update and gesture is serialized into JSON strings and queued across threads.",
    badge: "~12–18ms Bottleneck",
    midTag: "Queued Bottleneck",
    midTitle: "JSON Message Bridge",
    midDesc: "Async serialize / deserialize",
    conn1: "JSON",
    conn2: "Async",
    serial: "Double JSON Copy",
    fps: "Drops to 42–55 fps",
    mem: "High GC Pressure",
    isNew: false,
  },
};

const REACT_NATIVE_FAQS = {
  eyebrow: "05 / FAQ",
  heading: "Common React Native questions.",
  description:
    "Answers on New Architecture performance, Expo EAS workflows, and brownfield native integration.",
  defaultOpenIndex: 0,
  items: [
    {
      question: "Does React Native feel truly native on both iOS and Android?",
      paragraphs: [
        "Yes. React Native renders real native UIKit and Android views—not web views. Paired with Fabric, Hermes, and Reanimated 3 worklets, animations and scrolling run smoothly at 60–120fps.",
      ],
    },
    {
      question: "Should we use Expo or bare React Native CLI?",
      paragraphs: [
        "For nearly all modern apps, we recommend Expo with Prebuild (Continuous Native Generation). You get full access to custom Swift/Kotlin native modules plus effortless EAS builds and OTA updates.",
      ],
    },
    {
      question: "Can you upgrade an older React Native app to the New Architecture?",
      paragraphs: [
        "Yes. We audit deprecated dependencies, migrate native bridges to TurboModules, enable Hermes and Fabric, and benchmark startup and memory improvements before shipping.",
      ],
    },
  ],
};

export function ReactNativePageSections({ config }: { config: MobileGameConfig }) {
  const [archMode, setArchMode] = useState<ArchMode>("new");
  const [activePhone, setActivePhone] = useState<ActivePhone>("both");
  const d = ARCH_MODES[archMode];

  return (
    <>
      {/* SECTION 1 — DUAL-PLATFORM LIVE MIRROR HERO */}
      <section
        id="overview"
        aria-labelledby="rn-hero-heading"
        className="relative isolate overflow-hidden border-b border-[var(--border-light)] bg-white pt-6 pb-10 lg:pt-8 lg:pb-12"
        style={{
          backgroundImage:
            "radial-gradient(circle at 80% 25%, rgba(220,38,38,0.06) 0%, transparent 50%)",
        }}
      >
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-red-200 bg-[#FEF2F2] px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-widest text-[#DC2626] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" />
                React Native 0.78+ &bull; Expo &bull; New Architecture
              </div>

              <h1
                id="rn-hero-heading"
                className="font-sans text-[clamp(36px,4.6vw,58px)] font-extrabold leading-[1.04] tracking-[-.045em] text-[#0F0F11]"
              >
                One codebase.
                <br />
                <span className="text-[#DC2626]">Two native</span> experiences.
              </h1>

              <p className="mt-6 max-w-xl text-[15.5px] leading-[1.68] text-[#52525B]">
                Sagmetic Infotech builds high-performance React Native apps with the New
                Architecture (JSI, Fabric, Hermes)—delivering real iOS and Android UI from a single
                TypeScript team.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href={config.primaryCta.href}
                  className="inline-flex min-h-10 items-center justify-center rounded-[6px] bg-[var(--accent)] px-5 text-[12.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
                >
                  Start Your App &rarr;
                </Link>
                <a
                  href="#architecture"
                  className="inline-flex min-h-10 items-center justify-center rounded-[6px] border border-[var(--border-light)] bg-white px-5 text-[12.5px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)]"
                >
                  Explore New Arch
                </a>
              </div>
            </div>

            {/* Right Dual-OS Live Mirror Preview */}
            <div className="relative flex flex-col items-center lg:col-span-6">
              {/* Dual iOS 18 + Android 15 Phones */}
              <div className="relative grid w-full max-w-[480px] grid-cols-2 gap-4 sm:gap-5">
                {/* iOS 18 Device */}
                <button
                  type="button"
                  onClick={() => setActivePhone((prev) => (prev === "ios" ? "both" : "ios"))}
                  aria-label="Spotlight iOS 18 React Native preview"
                  className={`group flex cursor-pointer flex-col items-center transform-gpu will-change-transform transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    activePhone === "ios"
                      ? "-translate-y-2 scale-[1.04]"
                      : activePhone === "android"
                        ? "translate-y-1 scale-[0.95] opacity-75"
                        : "hover:-translate-y-2 hover:scale-[1.02]"
                  }`}
                >
                  <div
                    className={`mb-1 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold shadow-2xs transition-colors ${
                      activePhone === "ios"
                        ? "border-[#DC2626] bg-[#FEF2F2] text-[#DC2626]"
                        : "border-[#E4E4E7] bg-white text-[#0F0F11]"
                    }`}
                  >
                    <svg className="h-3 w-3" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.68-.83 1.14-1.98 1.01-3.12-.98.04-2.17.65-2.87 1.48-.62.72-1.17 1.89-1.02 3.01 1.09.08 2.2-.55 2.88-1.37z" />
                    </svg>
                    <span>iOS 18</span>
                  </div>

                  <div className="relative h-[430px] w-full sm:h-[465px]">
                    <Image
                      src="/react-native/1.webp"
                      alt="React Native CheckoutCard rendered natively on iOS 18 with Apple Pay"
                      fill
                      sizes="240px"
                      priority
                      className="object-contain mix-blend-multiply drop-shadow-[0_18px_32px_rgba(15,15,17,0.12)]"
                    />
                  </div>
                </button>

                {/* Android 15 Device */}
                <button
                  type="button"
                  onClick={() => setActivePhone((prev) => (prev === "android" ? "both" : "android"))}
                  aria-label="Spotlight Android 15 React Native preview"
                  className={`group flex cursor-pointer flex-col items-center transform-gpu will-change-transform transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    activePhone === "android"
                      ? "-translate-y-2 scale-[1.04]"
                      : activePhone === "ios"
                        ? "translate-y-1 scale-[0.95] opacity-75"
                        : "hover:-translate-y-2 hover:scale-[1.02]"
                  }`}
                >
                  <div
                    className={`mb-1 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold shadow-2xs transition-colors ${
                      activePhone === "android"
                        ? "border-[#DC2626] bg-[#FEF2F2] text-[#DC2626]"
                        : "border-[#E4E4E7] bg-white text-[#0F0F11]"
                    }`}
                  >
                    <svg className="h-3 w-3" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M17.6 9.48l1.84-3.18c.16-.31.04-.69-.26-.85-.29-.15-.65-.06-.83.22l-1.88 3.24c-2.86-1.21-6.08-1.21-8.94 0L5.65 5.67c-.19-.29-.58-.38-.87-.2-.28.18-.37.54-.22.83L6.4 9.48C3.3 11.25 1.28 14.44 1 18h22c-.28-3.56-2.3-6.75-5.4-8.52zM7 15.25c-.69 0-1.25-.56-1.25-1.25s.56-1.25 1.25-1.25 1.25.56 1.25 1.25-.56 1.25-1.25 1.25zm10 0c-.69 0-1.25-.56-1.25-1.25s.56-1.25 1.25-1.25 1.25.56 1.25 1.25-.56 1.25-1.25 1.25z" />
                    </svg>
                    <span>Android 15</span>
                  </div>

                  <div className="relative h-[430px] w-full sm:h-[465px]">
                    <Image
                      src="/react-native/2.webp"
                      alt="React Native CheckoutCard rendered natively on Android 15 with Google Pay"
                      fill
                      sizes="240px"
                      priority
                      className="scale-[1.06] object-contain mix-blend-multiply drop-shadow-[0_18px_32px_rgba(15,15,17,0.12)]"
                    />
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-COLUMN STATS BAR */}
      <ServiceStatsBar
        stats={[
          { value: "92%", label: "CODE REUSE", note: "Shared TypeScript" },
          { value: "120fps", label: "FRAME RATE", note: "UI-Thread Worklets" },
          { value: "OTA", label: "UPDATES", note: "Instant Hot Fixes" },
          { value: "iOS+And", label: "PLATFORMS", note: "Single Release Train" },
        ]}
      />

      {/* SECTION 2 — INTERACTIVE NEW ARCHITECTURE VISUALIZER */}
      <section id="architecture" className="border-b border-[#E4E4E7] bg-[#F8F8FA] py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <span className="font-mono text-[10.5px] font-semibold tracking-[.16em] text-[#DC2626] uppercase">
                  02 / New Architecture
                </span>
                <span className="h-[2px] w-8 bg-[#DC2626]" aria-hidden="true" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-[#0F0F11] sm:text-4xl">
                Zero bridge bottlenecks.
              </h2>
            </div>

            {/* Architecture Mode Toggle */}
            <div
              className="inline-flex shrink-0 gap-1 rounded-full border border-[#E4E4E7] bg-white p-1"
              role="group"
              aria-label="Architecture Comparison"
            >
              <button
                type="button"
                onClick={() => setArchMode("new")}
                className={`rounded-full px-4 py-2 font-mono text-xs transition-colors ${
                  archMode === "new"
                    ? "bg-[#DC2626] font-semibold text-white"
                    : "font-medium text-[#52525B] hover:text-[#0F0F11]"
                }`}
              >
                New Arch (JSI)
              </button>
              <button
                type="button"
                onClick={() => setArchMode("old")}
                className={`rounded-full px-4 py-2 font-mono text-xs transition-colors ${
                  archMode === "old"
                    ? "bg-[#0F0F11] font-semibold text-white"
                    : "font-medium text-[#52525B] hover:text-[#0F0F11]"
                }`}
              >
                Legacy Bridge
              </button>
            </div>
          </div>

          {/* Visual Pipeline Diagram Card */}
          <div className="rounded-3xl border border-[#E4E4E7] bg-white p-6 shadow-sm sm:p-10">
            {/* Top Pipeline Status Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E4E7] pb-6">
              <div>
                <h3 className="text-xl font-bold text-[#0F0F11]">{d.title}</h3>
                <p className="mt-0.5 text-sm text-[#52525B]">{d.subtitle}</p>
              </div>
              <span
                className={`rounded-full border px-3 py-1 font-mono text-xs font-semibold ${
                  d.isNew
                    ? "border-red-200 bg-[#FEF2F2] text-[#DC2626]"
                    : "border-zinc-300 bg-zinc-100 text-zinc-600"
                }`}
              >
                {d.badge}
              </span>
            </div>

            {/* 3-Node Horizontal Flow */}
            <div className="grid grid-cols-1 items-center gap-4 py-10 md:grid-cols-11">
              {/* Node 1: JS / Hermes */}
              <div className="rounded-2xl border border-[#E4E4E7] bg-[#F8F8FA] p-5 text-center md:col-span-3">
                <div className="mb-1 font-mono text-[10px] tracking-wider text-[#52525B] uppercase">
                  Thread 01
                </div>
                <div className="text-base font-bold text-[#0F0F11]">Hermes JS Engine</div>
                <div className="mt-1 text-xs text-[#52525B]">React 19 + TypeScript</div>
              </div>

              {/* Connector 1 */}
              <div className="flex flex-col items-center justify-center md:col-span-1">
                <div
                  className={`h-1 w-full rounded-full transition-colors ${
                    d.isNew ? "bg-[#DC2626]" : "bg-zinc-400"
                  }`}
                />
                <span
                  className={`mt-1 font-mono text-[10px] font-semibold ${
                    d.isNew ? "text-[#DC2626]" : "text-zinc-500"
                  }`}
                >
                  {d.conn1}
                </span>
              </div>

              {/* Node 2: Middle Layer */}
              <div
                className={`rounded-2xl border-2 p-5 text-center transition-all md:col-span-3 ${
                  d.isNew
                    ? "border-[#DC2626] bg-[#FEF2F2]"
                    : "border-dashed border-zinc-400 bg-zinc-100"
                }`}
              >
                <div
                  className={`mb-1 font-mono text-[10px] font-semibold tracking-wider uppercase ${
                    d.isNew ? "text-[#DC2626]" : "text-zinc-500"
                  }`}
                >
                  {d.midTag}
                </div>
                <div className="text-base font-bold text-[#0F0F11]">{d.midTitle}</div>
                <div className="mt-1 text-xs text-[#52525B]">{d.midDesc}</div>
              </div>

              {/* Connector 2 */}
              <div className="flex flex-col items-center justify-center md:col-span-1">
                <div
                  className={`h-1 w-full rounded-full transition-colors ${
                    d.isNew ? "bg-[#DC2626]" : "bg-zinc-400"
                  }`}
                />
                <span
                  className={`mt-1 font-mono text-[10px] font-semibold ${
                    d.isNew ? "text-[#DC2626]" : "text-zinc-500"
                  }`}
                >
                  {d.conn2}
                </span>
              </div>

              {/* Node 3: Native UI */}
              <div className="rounded-2xl border border-[#E4E4E7] bg-[#F8F8FA] p-5 text-center md:col-span-3">
                <div className="mb-1 font-mono text-[10px] tracking-wider text-[#52525B] uppercase">
                  Thread 02
                </div>
                <div className="text-base font-bold text-[#0F0F11]">iOS &amp; Android Native</div>
                <div className="mt-1 text-xs text-[#52525B]">UIKit / Android Views</div>
              </div>
            </div>

            {/* Bottom 3 Telemetry Metrics */}
            <div className="grid grid-cols-1 gap-4 border-t border-[#E4E4E7] pt-6 font-mono text-xs sm:grid-cols-3">
              <div className="flex items-center justify-between rounded-xl border border-[#E4E4E7] bg-[#F8F8FA] p-4">
                <span className="text-[#52525B]">Serialization</span>
                <span className={`font-bold ${d.isNew ? "text-[#DC2626]" : "text-zinc-600"}`}>
                  {d.serial}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-[#E4E4E7] bg-[#F8F8FA] p-4">
                <span className="text-[#52525B]">Scroll Frame Rate</span>
                <span className="font-bold text-[#0F0F11]">{d.fps}</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-[#E4E4E7] bg-[#F8F8FA] p-4">
                <span className="text-[#52525B]">Memory Overhead</span>
                <span className={`font-bold ${d.isNew ? "text-[#DC2626]" : "text-zinc-600"}`}>
                  {d.mem}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — CODE REUSE & VELOCITY BREAKDOWN */}
      <section id="velocity" className="border-b border-[#E4E4E7] bg-white py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="mb-3 flex items-center gap-3">
                <span className="font-mono text-[10.5px] font-semibold tracking-[.16em] text-[#DC2626] uppercase">
                  03 / Engineering ROI
                </span>
                <span className="h-[2px] w-8 bg-[#DC2626]" aria-hidden="true" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-[#0F0F11] sm:text-4xl">
                Up to 92% shared TypeScript across platforms.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#52525B] sm:text-base">
                Instead of maintaining two separate teams for business logic, state management, and
                API clients, your product ships simultaneously to the App Store and Google Play.
              </p>
            </div>

            <div className="space-y-5 lg:col-span-7">
              <div className="space-y-5 rounded-2xl border border-[#E4E4E7] bg-[#F8F8FA] p-6 font-mono text-xs sm:p-7">
                <div>
                  <div className="mb-1.5 flex justify-between">
                    <span className="font-semibold text-[#0F0F11]">
                      Business Logic &amp; State
                    </span>
                    <span className="font-bold text-[#DC2626]">98% Shared</span>
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded-full border border-[#E4E4E7] bg-white">
                    <div className="h-full rounded-full bg-[#DC2626]" style={{ width: "98%" }} />
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 flex justify-between">
                    <span className="font-semibold text-[#0F0F11]">
                      UI Components &amp; Navigation
                    </span>
                    <span className="font-bold text-[#0F0F11]">88% Shared</span>
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded-full border border-[#E4E4E7] bg-white">
                    <div className="h-full rounded-full bg-[#0F0F11]" style={{ width: "88%" }} />
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 flex justify-between">
                    <span className="font-semibold text-[#0F0F11]">
                      Platform-Specific Native Bridges
                    </span>
                    <span className="font-bold text-[#52525B]">12% Native</span>
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded-full border border-[#E4E4E7] bg-white">
                    <div className="h-full rounded-full bg-zinc-400" style={{ width: "12%" }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — PRODUCTION DELIVERY CAPABILITIES */}
      <section id="delivery" className="border-b border-[#E4E4E7] bg-[#F8F8FA] py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="font-mono text-[10.5px] font-semibold tracking-[.16em] text-[#DC2626] uppercase">
                04 / Full Lifecycle
              </span>
              <span className="h-[2px] w-8 bg-[#DC2626]" aria-hidden="true" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-[#0F0F11] sm:text-4xl">
              Built to scale beyond launch day.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                num: "01",
                title: "Expo EAS Pipelines",
                desc: "Automated cloud builds, TestFlight & Play Console submissions, and PR preview apps.",
              },
              {
                num: "02",
                title: "OTA Hot Updates",
                desc: "Ship critical JS bug fixes and UI tweaks in minutes without waiting for store review.",
              },
              {
                num: "03",
                title: "Native Module Bridging",
                desc: "Custom Swift and Kotlin TurboModules for Bluetooth, payments, video, and ARKit.",
              },
              {
                num: "04",
                title: "Brownfield Integration",
                desc: "Embed React Native screens inside existing native iOS/Android apps incrementally.",
              },
            ].map((item) => (
              <div
                key={item.num}
                className="rounded-2xl border border-[#E4E4E7] bg-white p-6 transition-all hover:border-[#DC2626] hover:shadow-[0_12px_28px_-12px_rgba(15,15,17,0.08)]"
              >
                <div className="mb-3 font-mono text-xs font-bold text-[#DC2626]">{item.num}</div>
                <h3 className="text-lg font-bold text-[#0F0F11]">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#52525B] sm:text-sm">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqAccordionSection faq={REACT_NATIVE_FAQS} variant="split" />
      <BottomCtaSection bottomCta={config.bottomCta} />
    </>
  );
}
