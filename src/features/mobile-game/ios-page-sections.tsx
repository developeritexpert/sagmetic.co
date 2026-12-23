"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { MobileGameConfig } from "./mobile-game-data";

type ArchKey = "mvvm" | "actor" | "swiftdata";

const IOS_SCREENS = [
  {
    src: "/ios/1.webp",
    alt: "iOS app screen 1",
    label: "Screen 1",
  },
  {
    src: "/ios/2.webp",
    alt: "iOS app screen 2",
    label: "Screen 2",
  },
] as const;

interface SwiftSnippet {
  file: string;
  badge: string;
  raw: string;
  lines: ReactNode[];
}

const KW = (text: string) => <span className="text-[#FF7B72]">{text}</span>;
const ATTR = (text: string) => <span className="text-[#D2A8FF]">{text}</span>;
const TYPE = (text: string) => <span className="text-[#79C0FF]">{text}</span>;
const PROP = (text: string) => <span className="text-[#FFA657]">{text}</span>;
const CMT = (text: string) => <span className="text-neutral-500 italic">{text}</span>;

const SWIFT_SNIPPETS: Record<ArchKey, SwiftSnippet> = {
  mvvm: {
    file: "OrderViewModel.swift",
    badge: "Swift 6 • @Observable",
    raw: `@Observable
@MainActor
final class OrderViewModel {
    private(set) var orders: [Order] = []
    private(set) var syncState: SyncState = .idle
    private let service: OrderServicing

    init(service: OrderServicing) {
        self.service = service
    }

    func refresh() async {
        syncState = .syncing
        do {
            orders = try await service.fetchLatest()
            syncState = .synced(.now)
        } catch {
            syncState = .offlineFallback
        }
    }
}`,
    lines: [
      <>{ATTR("@Observable")}</>,
      <>{ATTR("@MainActor")}</>,
      <>
        {KW("final class")} {TYPE("OrderViewModel")} {"{"}
      </>,
      <>
        {"    "}
        {KW("private(set) var")} {PROP("orders")}: [{TYPE("Order")}] = []
      </>,
      <>
        {"    "}
        {KW("private(set) var")} {PROP("syncState")}: {TYPE("SyncState")} = .idle
      </>,
      <>
        {"    "}
        {KW("private let")} {PROP("service")}: {TYPE("OrderServicing")}
      </>,
      <>&nbsp;</>,
      <>
        {"    "}
        {KW("init")}({PROP("service")}: {TYPE("OrderServicing")}) {"{"}
      </>,
      <>
        {"        "}
        {KW("self")}.{PROP("service")} = {PROP("service")}
      </>,
      <>{"    }"}</>,
      <>&nbsp;</>,
      <>
        {"    "}
        {KW("func")} <span className="text-[#D2A8FF]">refresh</span>() {KW("async")} {"{"}
      </>,
      <>
        {"        "}
        {PROP("syncState")} = .syncing
      </>,
      <>
        {"        "}
        {KW("do")} {"{"}
      </>,
      <>
        {"            "}
        {PROP("orders")} = {KW("try await")} {PROP("service")}.fetchLatest()
      </>,
      <>
        {"            "}
        {PROP("syncState")} = .synced(.now)
      </>,
      <>
        {"        } "}
        {KW("catch")} {"{"}
      </>,
      <>
        {"            "}
        {PROP("syncState")} = .offlineFallback {CMT("// Seamless local cache")}
      </>,
      <>{"        }"}</>,
      <>{"    }"}</>,
      <>{"}"}</>,
    ],
  },
  actor: {
    file: "SyncEngineActor.swift",
    badge: "Data-Race Free",
    raw: `actor SyncEngine {
    private var isSyncing = false

    func syncPending(in context: ModelContext) async throws {
        guard !isSyncing else { return }
        isSyncing = true
        defer { isSyncing = false }

        let descriptor = FetchDescriptor<PendingMutation>(
            sortBy: [SortDescriptor(\\.createdAt)]
        )
        let queue = try context.fetch(descriptor)
        try await APIClient.shared.pushBatch(queue)
    }
}`,
    lines: [
      <>
        {KW("actor")} {TYPE("SyncEngine")} {"{"}
      </>,
      <>
        {"    "}
        {KW("private var")} {PROP("isSyncing")} = {KW("false")}
      </>,
      <>&nbsp;</>,
      <>
        {"    "}
        {KW("func")} <span className="text-[#D2A8FF]">syncPending</span>(in context:{" "}
        {TYPE("ModelContext")}) {KW("async throws")} {"{"}
      </>,
      <>
        {"        "}
        {KW("guard")} !{PROP("isSyncing")} {KW("else")} {"{ "}
        {KW("return")}
        {" }"}
      </>,
      <>
        {"        "}
        {PROP("isSyncing")} = {KW("true")}
      </>,
      <>
        {"        "}
        {KW("defer")} {"{ "}
        {PROP("isSyncing")} = {KW("false")}
        {" }"}
      </>,
      <>&nbsp;</>,
      <>
        {"        "}
        {KW("let")} descriptor = {TYPE("FetchDescriptor")}&lt;{TYPE("PendingMutation")}&gt;(
      </>,
      <>
        {"            "}sortBy: [{TYPE("SortDescriptor")}(\.createdAt)]
      </>,
      <>{"        )"}</>,
      <>
        {"        "}
        {KW("let")} queue = {KW("try")} context.fetch(descriptor)
      </>,
      <>
        {"        "}
        {KW("try await")} {TYPE("APIClient")}.shared.pushBatch(queue)
      </>,
      <>{"    }"}</>,
      <>{"}"}</>,
    ],
  },
  swiftdata: {
    file: "DocumentStore.swift",
    badge: "Encrypted Offline Store",
    raw: `@Model
final class EncryptedRecord {
    @Attribute(.unique) var id: UUID
    var title: String
    var updatedAt: Date
    @Attribute(.externalStorage) var payload: Data

    init(title: String, payload: Data) {
        self.id = UUID()
        self.title = title
        self.updatedAt = .now
        self.payload = payload
    }
}`,
    lines: [
      <>{ATTR("@Model")}</>,
      <>
        {KW("final class")} {TYPE("EncryptedRecord")} {"{"}
      </>,
      <>
        {"    "}
        {ATTR("@Attribute")}(.unique) {KW("var")} {PROP("id")}: {TYPE("UUID")}
      </>,
      <>
        {"    "}
        {KW("var")} {PROP("title")}: {TYPE("String")}
      </>,
      <>
        {"    "}
        {KW("var")} {PROP("updatedAt")}: {TYPE("Date")}
      </>,
      <>
        {"    "}
        {ATTR("@Attribute")}(.externalStorage) {KW("var")} {PROP("payload")}: {TYPE("Data")}
      </>,
      <>&nbsp;</>,
      <>
        {"    "}
        {KW("init")}(title: {TYPE("String")}, payload: {TYPE("Data")}) {"{"}
      </>,
      <>
        {"        "}
        {KW("self")}.{PROP("id")} = {TYPE("UUID")}()
      </>,
      <>
        {"        "}
        {KW("self")}.{PROP("title")} = title
      </>,
      <>
        {"        "}
        {KW("self")}.{PROP("updatedAt")} = .now
      </>,
      <>
        {"        "}
        {KW("self")}.{PROP("payload")} = payload {CMT("// FileProtectionType.complete")}
      </>,
      <>{"    }"}</>,
      <>{"}"}</>,
    ],
  },
};

const ECOSYSTEM_DEVICES = [
  {
    name: "iPhone",
    os: "iOS 18 Native",
    frameworks: "SwiftUI • Dynamic Island • App Intents",
    metric: "120Hz ProMotion",
  },
  {
    name: "iPad",
    os: "iPadOS",
    frameworks: "Stage Manager • PencilKit • Multi-Window",
    metric: "Desktop-Class UX",
  },
  {
    name: "Watch",
    os: "watchOS",
    frameworks: "WidgetKit • WorkoutKit • Smart Stack",
    metric: "Sub-Second Glance",
  },
  {
    name: "Vision",
    os: "visionOS",
    frameworks: "RealityKit • Spatial Windows • Hand Tracking",
    metric: "3D Spatial Computing",
  },
];

export function IosPageSections({ config }: { config: MobileGameConfig }) {
  const [frontPhone, setFrontPhone] = useState<0 | 1>(1);
  const [activeArch, setActiveArch] = useState<ArchKey>("mvvm");
  const [copied, setCopied] = useState(false);

  const handleCopySwift = async () => {
    const code = SWIFT_SNIPPETS[activeArch].raw;
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = code;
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
      {/* SECTION 1 — SPLIT APPLE-STYLE HERO + INTERACTIVE IPHONE */}
      <section
        id="overview"
        aria-labelledby="ios-hero-heading"
        className="relative isolate overflow-hidden border-b border-[var(--border-light)] bg-white pt-6 pb-8 lg:pt-8 lg:pb-10"
      >
        {/* Subtle studio lighting aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[-6%] h-[540px] w-[540px] rounded-full bg-[radial-gradient(circle,rgba(220,38,38,0.08)_0%,rgba(15,23,42,0.04)_45%,transparent_72%)] blur-3xl"
        />

        <div className="relative mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Hero Copy & CTAs */}
            <div className="text-center lg:col-span-7 lg:text-left">
              <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-red-200/80 bg-[#FEF2F2] px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-[#DC2626] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" />
                Swift 6 &bull; SwiftUI &bull; Apple Intelligence
              </div>

              <h1
                id="ios-hero-heading"
                className="font-sans text-[clamp(34px,4.4vw,56px)] font-extrabold leading-[1.03] tracking-[-.045em] text-[#1D1D1F]"
              >
                Native iOS apps crafted to feel{" "}
                <span className="text-[#DC2626]">effortless.</span>
              </h1>

              <p className="mx-auto mt-4 max-w-[540px] text-[15px] leading-[1.64] text-[#52525B] lg:mx-0">
                We design, architect, and launch App Store-ready iPhone, iPad, and Apple Watch
                applications built strictly in native Swift and SwiftUI—zero cross-platform
                sluggishness.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                <Link
                  href={config.primaryCta.href}
                  className="inline-flex min-h-10 items-center justify-center rounded-[6px] bg-[var(--accent)] px-5 text-[12.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
                >
                  Build Your iOS App &rarr;
                </Link>
                <a
                  href="#swift"
                  className="inline-flex min-h-10 items-center justify-center rounded-[6px] border border-[var(--border-light)] bg-white px-5 text-[12.5px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)]"
                >
                  Explore Swift Stack
                </a>
              </div>

              {/* Subtle engineering trust strip */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-[#E5E5EA] pt-4 font-mono text-[11px] text-[#6E6E73] lg:justify-start">
                <span>Xcode Cloud CI/CD</span>
                <span className="text-[#D4D4D8]">/</span>
                <span>Strict Concurrency</span>
                <span className="text-[#D4D4D8]">/</span>
                <span>Human Interface Guidelines</span>
              </div>
            </div>

            {/* Right Column: Overlapping Dual iPhone 16 Pro Showcase (Whole Devices Swap) */}
            <div className="flex items-center justify-center lg:col-span-5 lg:justify-end lg:pr-14">
              <div className="relative flex items-center py-2">
                <div className="relative h-[524px] w-[350px] sm:w-[370px]">
                  {IOS_SCREENS.map((screen, idx) => {
                    const isFront = frontPhone === idx;
                    const isLeftSlot = idx === 1;
                    return (
                      <button
                        key={screen.src}
                        type="button"
                        onClick={() => setFrontPhone((prev) => (prev === 0 ? 1 : 0))}
                        aria-label={`Swap ${screen.label} iPhone to front`}
                        className={`absolute top-0 cursor-pointer transform-gpu will-change-transform transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isLeftSlot ? "left-0" : "left-[108px] sm:left-[118px]"
                        } ${
                          isFront
                            ? "z-20 translate-y-0 scale-100"
                            : "z-10 translate-y-4 scale-[0.88]"
                        }`}
                      >
                        {/* Left hardware buttons */}
                        <span
                          aria-hidden="true"
                          className="absolute top-24 -left-[3px] h-7 w-[3px] rounded-l bg-[#71717A]"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute top-36 -left-[3px] h-11 w-[3px] rounded-l bg-[#71717A]"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute top-50 -left-[3px] h-11 w-[3px] rounded-l bg-[#71717A]"
                        />
                        {/* Right power button */}
                        <span
                          aria-hidden="true"
                          className="absolute top-40 -right-[3px] h-14 w-[3px] rounded-r bg-[#71717A]"
                        />

                        <div className="relative w-[244px] rounded-[46px] bg-gradient-to-b from-[#D4D4D8] via-[#A1A1AA] to-[#71717A] p-[3px] shadow-[0_28px_56px_-16px_rgba(15,23,42,0.3)] sm:w-[260px]">
                          <div className="rounded-[43px] bg-[#141416] p-[7px]">
                            <div className="relative h-[504px] overflow-hidden rounded-[36px] bg-white">
                              <Image
                                src={screen.src}
                                alt={screen.alt}
                                fill
                                sizes="260px"
                                priority
                                className="object-cover object-top"
                              />
                              <div
                                aria-hidden="true"
                                className={`pointer-events-none absolute inset-0 bg-black/10 transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                  isFront ? "opacity-0" : "opacity-100"
                                }`}
                              />
                            </div>
                          </div>
                        </div>
                      </button>
                    );
                  })}

                  {/* Floating iOS Live Activity Card (mid.png) */}
                  <div className="pointer-events-none absolute right-14 bottom-10 z-30 hidden h-[156px] w-[156px] sm:block">
                    <Image
                      src="/ios/mid.webp"
                      alt="Now Playing Meeting preparation Live Activity card"
                      fill
                      sizes="156px"
                      className="object-contain drop-shadow-[0_18px_36px_rgba(15,23,42,0.18)]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-COLUMN STATS BAR */}
      <ServiceStatsBar stats={config.stats} />

      {/* SECTION 2 — APPLE-STYLE BENTO CAPABILITIES GRID */}
      <section id="capabilities" className="border-b border-[#E5E5EA] bg-[#F5F5F7] py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <span className="font-mono text-[10.5px] font-semibold tracking-[.16em] text-[#DC2626] uppercase">
                  02 / Capabilities
                </span>
                <span className="h-[2px] w-8 bg-[#DC2626]" aria-hidden="true" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-[#1D1D1F] sm:text-5xl">
                Engineered like Apple intended.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#6E6E73]">
              Every view, gesture, and background task is tuned for Apple Silicon efficiency and
              App Store review readiness.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {/* Wide Card 1 */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#E5E5EA] bg-white p-8 transition-all hover:border-[#DC2626]/35 hover:shadow-[0_12px_32px_-12px_rgba(15,23,42,0.08)] md:col-span-2">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-[#DC2626] uppercase">
                    01 &bull; Fluid Interfaces
                  </span>
                  <span className="rounded-full bg-[#F5F5F7] px-2.5 py-0.5 font-mono text-[10.5px] text-[#6E6E73]">
                    8.3ms / frame
                  </span>
                </div>
                <h3 className="mt-3 text-2xl font-bold text-[#1D1D1F] sm:text-3xl">
                  SwiftUI &amp; 120Hz ProMotion
                </h3>
                <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#6E6E73] sm:text-base">
                  Silky gesture-driven navigation, spring physics, Live Activities, and home-screen
                  WidgetKit extensions built for every screen size from iPhone SE to Pro Max.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2 text-xs font-medium text-[#1D1D1F]">
                <span className="rounded-full border border-[#E5E5EA] bg-[#F5F5F7] px-3 py-1">
                  Dynamic Island
                </span>
                <span className="rounded-full border border-[#E5E5EA] bg-[#F5F5F7] px-3 py-1">
                  WidgetKit
                </span>
                <span className="rounded-full border border-[#E5E5EA] bg-[#F5F5F7] px-3 py-1">
                  Haptic Engine
                </span>
                <span className="rounded-full border border-[#E5E5EA] bg-[#F5F5F7] px-3 py-1">
                  SF Symbols
                </span>
              </div>
            </div>

            {/* Card 2 */}
            <div className="flex flex-col justify-between rounded-2xl bg-[#DC2626] p-8 text-white shadow-[0_16px_36px_-14px_rgba(220,38,38,0.45)]">
              <div>
                <span className="font-mono text-[11px] font-semibold tracking-wider text-red-100 uppercase">
                  02 &bull; Privacy First
                </span>
                <h3 className="mt-3 text-2xl font-bold">CoreML &amp; Apple Intelligence</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-red-100">
                  On-device inference, VisionKit scanning, and App Intents that connect your app
                  directly to Siri and Spotlight.
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-white/20 pt-4 font-mono text-xs text-red-50">
                <span>Neural Engine</span>
                <span>Zero Cloud Latency</span>
              </div>
            </div>

            {/* Card 3 */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#E5E5EA] bg-white p-8 transition-all hover:border-[#DC2626]/35 hover:shadow-[0_12px_32px_-12px_rgba(15,23,42,0.08)]">
              <div>
                <span className="font-mono text-[11px] font-semibold tracking-wider text-[#6E6E73] uppercase">
                  03 &bull; Monetization
                </span>
                <h3 className="mt-3 text-2xl font-bold text-[#1D1D1F]">StoreKit 2 &amp; Paywalls</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#6E6E73]">
                  Native in-app subscriptions, server-side JWS receipt verification, offer codes,
                  and A/B-tested onboarding funnels.
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-[#E5E5EA] pt-4 font-mono text-xs text-[#6E6E73]">
                <span>JWS Verified</span>
                <span className="font-semibold text-[#1D1D1F]">Auto-Renew</span>
              </div>
            </div>

            {/* Wide Card 4 */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#E5E5EA] bg-white p-8 transition-all hover:border-[#DC2626]/35 hover:shadow-[0_12px_32px_-12px_rgba(15,23,42,0.08)] md:col-span-2">
              <div>
                <span className="font-mono text-[11px] font-semibold tracking-wider text-[#6E6E73] uppercase">
                  04 &bull; Reliability
                </span>
                <h3 className="mt-3 text-2xl font-bold text-[#1D1D1F] sm:text-3xl">
                  Offline-First SwiftData &amp; CloudKit
                </h3>
                <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#6E6E73] sm:text-base">
                  Apps that work seamlessly on airplanes and subways with automatic background sync,
                  conflict resolution, and end-to-end Keychain security.
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-[#E5E5EA] pt-4 font-mono text-xs text-[#6E6E73]">
                <span>Crash-free sessions target</span>
                <span className="font-semibold text-[#DC2626]">99.9%+</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — INTERACTIVE SWIFT ARCHITECTURE SWITCHER */}
      <section id="swift" className="border-b border-[#E5E5EA] bg-white py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <span className="font-mono text-[10.5px] font-semibold tracking-[.16em] text-[#DC2626] uppercase">
                  03 / Clean Architecture
                </span>
                <span className="h-[2px] w-8 bg-[#DC2626]" aria-hidden="true" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-[#1D1D1F] sm:text-4xl">
                Production Swift 6 code you can scale.
              </h2>
            </div>

            <div className="inline-flex gap-1 rounded-full border border-[#E5E5EA] bg-[#F5F5F7] p-1">
              {(
                [
                  { key: "mvvm", label: "SwiftUI MVVM" },
                  { key: "actor", label: "Async Actor" },
                  { key: "swiftdata", label: "SwiftData Store" },
                ] as const
              ).map((item) => {
                const active = activeArch === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setActiveArch(item.key)}
                    className={`rounded-full px-4 py-2 text-xs transition-colors ${
                      active
                        ? "bg-[#1D1D1F] font-semibold text-white"
                        : "font-medium text-[#6E6E73] hover:text-[#1D1D1F]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-neutral-800 bg-[#141416] shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-800 px-5 py-3.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#DC2626]" />
                <span className="h-2.5 w-2.5 rounded-full bg-neutral-600" />
                <span className="h-2.5 w-2.5 rounded-full bg-neutral-600" />
                <span className="ml-2 font-mono text-xs text-neutral-300">
                  {SWIFT_SNIPPETS[activeArch].file}
                </span>
                <span className="ml-2 hidden rounded-full border border-neutral-700 bg-neutral-800/80 px-2.5 py-0.5 font-mono text-[10px] text-neutral-400 sm:inline-block">
                  {SWIFT_SNIPPETS[activeArch].badge}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopySwift}
                className="rounded-full bg-neutral-800 px-3.5 py-1.5 font-mono text-xs text-neutral-200 transition-colors hover:bg-[#DC2626] hover:text-white"
              >
                {copied ? "Copied!" : "Copy Swift"}
              </button>
            </div>
            <div className="overflow-x-auto p-5 sm:p-6">
              <table className="w-full border-collapse font-mono text-xs leading-relaxed sm:text-[13px]">
                <tbody>
                  {SWIFT_SNIPPETS[activeArch].lines.map((line, index) => (
                    <tr key={index}>
                      <td className="w-8 pr-4 text-right text-neutral-600 select-none">
                        {index + 1}
                      </td>
                      <td className="whitespace-pre text-neutral-100">{line}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — APPLE ECOSYSTEM COVERAGE */}
      <section id="ecosystem" className="border-b border-[#E5E5EA] bg-[#F5F5F7] py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <div className="mb-3 inline-flex items-center gap-3">
              <span className="h-[2px] w-6 bg-[#DC2626]" aria-hidden="true" />
              <span className="font-mono text-[10.5px] font-semibold tracking-[.16em] text-[#DC2626] uppercase">
                04 / Ecosystem
              </span>
              <span className="h-[2px] w-6 bg-[#DC2626]" aria-hidden="true" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-[#1D1D1F] sm:text-4xl">
              One codebase. Every Apple screen.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
            {ECOSYSTEM_DEVICES.map((device) => (
              <div
                key={device.name}
                className="flex flex-col justify-between rounded-2xl border border-[#E5E5EA] bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-[#DC2626]/50 hover:shadow-[0_12px_28px_-12px_rgba(15,23,42,0.1)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-semibold tracking-wider text-[#DC2626] uppercase">
                      {device.os}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-[#E5E5EA]" />
                  </div>
                  <div className="mt-3 text-2xl font-bold text-[#1D1D1F]">{device.name}</div>
                  <div className="mt-2 text-xs leading-relaxed text-[#6E6E73]">
                    {device.frameworks}
                  </div>
                </div>
                <div className="mt-5 border-t border-[#E5E5EA] pt-3 font-mono text-[11px] font-medium text-[#1D1D1F]">
                  {device.metric}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqAccordionSection faq={config.faq} variant="split" />
      <BottomCtaSection bottomCta={config.bottomCta} />
    </>
  );
}
