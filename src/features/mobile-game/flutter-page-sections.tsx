"use client";

import { useState } from "react";
import Link from "next/link";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { MobileGameConfig } from "./mobile-game-data";

type TargetSurface = "mobile" | "desktop";
type EngineMode = "impeller" | "skia";
type UiSystem = "material" | "cupertino";

const TARGET_SURFACES: Record<
  TargetSurface,
  { badgeTitle: string; badgeSub: string; topLabel: string }
> = {
  mobile: {
    badgeTitle: "Impeller 120fps",
    badgeSub: "Native ARM64",
    topLabel: "domain.com",
  },
  desktop: {
    badgeTitle: "Flutter Web & Desktop",
    badgeSub: "WasmGC + Metal",
    topLabel: "domain.com/analytics",
  },
};

const ENGINE_MODES: Record<
  EngineMode,
  {
    title: string;
    subtitle: string;
    smoothness: string;
    smoothPct: string;
    shader: string;
    frameTime: string;
    isImpeller: boolean;
  }
> = {
  impeller: {
    title: "Impeller Next-Gen Renderer (Metal & Vulkan)",
    subtitle:
      "All shaders are precompiled at build time—eliminating first-run animation stutter completely.",
    smoothness: "99.6%",
    smoothPct: "99%",
    shader: "0ms (Precompiled AOT)",
    frameTime: "4.1ms / frame",
    isImpeller: true,
  },
  skia: {
    title: "Legacy Skia Runtime Shader Compilation",
    subtitle:
      "Shaders compile lazily on the first frame of complex transitions, causing occasional jank.",
    smoothness: "84.2%",
    smoothPct: "84%",
    shader: "18–45ms Runtime Hitch",
    frameTime: "14.8ms spikes",
    isImpeller: false,
  },
};

const UI_MODES: Record<
  UiSystem,
  {
    badge: string;
    subtitle: string;
    physics: string;
    cardRadius: string;
    avatarRadius: string;
    chipRadius: string;
    btnRadius: string;
    btnBg: string;
  }
> = {
  material: {
    badge: "ThemeData.material3",
    subtitle: "Material Elevation • Ink Ripple",
    physics: "ClampingScrollPhysics",
    cardRadius: "rounded-2xl",
    avatarRadius: "rounded-2xl",
    chipRadius: "rounded-lg",
    btnRadius: "rounded-full",
    btnBg: "bg-[#DC2626]",
  },
  cupertino: {
    badge: "CupertinoThemeData",
    subtitle: "iOS Translucent • Bounce Physics",
    physics: "BouncingScrollPhysics",
    cardRadius: "rounded-3xl",
    avatarRadius: "rounded-full",
    chipRadius: "rounded-full",
    btnRadius: "rounded-xl",
    btnBg: "bg-[#0F172A]",
  },
};

export function FlutterPageSections({ config }: { config: MobileGameConfig }) {
  const [targetSurface, setTargetSurface] = useState<TargetSurface>("mobile");
  const [engineMode, setEngineMode] = useState<EngineMode>("impeller");
  const [uiSystem, setUiSystem] = useState<UiSystem>("material");

  const surface = TARGET_SURFACES[targetSurface];
  const eng = ENGINE_MODES[engineMode];
  const ui = UI_MODES[uiSystem];

  return (
    <>
      {/* SECTION 1 — FLUTTER CANVAS HERO */}
      <section
        id="overview"
        aria-labelledby="flutter-hero-heading"
        className="relative isolate overflow-hidden border-b border-[var(--border-light)] bg-white pt-6 pb-10 lg:pt-8 lg:pb-12"
        style={{
          backgroundImage: "radial-gradient(#CBD5E1 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      >
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-red-200 bg-[#FEF2F2] px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-widest text-[#DC2626] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" />
                Flutter 3.29+ &bull; Dart 3 &bull; Impeller Engine
              </div>

              <h1
                id="flutter-hero-heading"
                className="font-sans text-[clamp(36px,4.6vw,58px)] font-extrabold leading-[1.04] tracking-[-.045em] text-[#0F172A]"
              >
                Pixel-perfect apps for{" "}
                <span className="text-[#DC2626]">every screen.</span>
              </h1>

              <p className="mt-6 max-w-xl rounded-lg bg-white/85 py-1 text-[15.5px] leading-[1.68] text-[#475569]">
                Sagmetic Infotech builds custom-branded Flutter applications compiled straight to
                native machine code—delivering 120Hz Impeller graphics across iOS, Android, Web, and
                Desktop from one Dart 3 codebase.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href={config.primaryCta.href}
                  className="inline-flex min-h-10 items-center justify-center rounded-[6px] bg-[var(--accent)] px-5 text-[12.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
                >
                  Build With Flutter &rarr;
                </Link>
                <a
                  href="#impeller"
                  className="inline-flex min-h-10 items-center justify-center rounded-[6px] border border-[var(--border-light)] bg-white px-5 text-[12.5px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)]"
                >
                  Explore Impeller
                </a>
              </div>
            </div>

            {/* Right Multi-Target Flutter Canvas (Overlapping iPhone + MacBook) */}
            <div className="flex flex-col items-center lg:col-span-6 lg:items-end">
              <div className="w-full max-w-[580px]">
                {/* Top Header + Floating Switcher */}
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-[11px] font-semibold tracking-widest text-[#475569] uppercase">
                    Single Dart Codebase
                  </span>
                  <div
                    className="inline-flex gap-1 rounded-full border border-[#E2E8F0] bg-white p-1 font-mono text-[11px] shadow-xs"
                    role="group"
                    aria-label="Flutter Target Surface"
                  >
                    {(
                      [
                        { key: "mobile", label: "Mobile" },
                        { key: "desktop", label: "Desktop" },
                      ] as const
                    ).map((item) => {
                      const active = targetSurface === item.key;
                      return (
                        <button
                          key={item.key}
                          type="button"
                          onClick={() => setTargetSurface(item.key)}
                          className={`rounded-full px-3.5 py-1 transition-colors ${
                            active
                              ? "bg-[#0F172A] font-semibold text-white"
                              : "text-[#475569] hover:text-[#0F172A]"
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Overlapping Devices Stage */}
                <div className="relative h-[415px] w-full sm:h-[435px]">
                  {/* MacBook Pro Frame (Taller & wider than Mobile from top & bottom) */}
                  <button
                    type="button"
                    onClick={() =>
                      setTargetSurface(targetSurface === "mobile" ? "desktop" : "mobile")
                    }
                    aria-label="Focus Desktop Flutter preview"
                    className={`absolute top-0 right-0 cursor-pointer text-left transform-gpu will-change-transform transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      targetSurface === "mobile"
                        ? "z-10 translate-y-0 scale-[0.96]"
                        : "z-20 -translate-y-1 scale-100"
                    }`}
                  >
                    {/* Laptop Lid */}
                    <div className="flex h-[340px] w-[440px] flex-col justify-between overflow-hidden rounded-t-2xl border-[7px] border-[#0F172A] bg-white shadow-[0_24px_48px_-16px_rgba(15,23,42,0.28)] sm:h-[380px] sm:w-[520px]">
                      {/* Camera Notch */}
                      <div className="flex h-3 shrink-0 items-center justify-center bg-[#0F172A]">
                        <span className="h-1.5 w-1.5 rounded-full bg-slate-600" />
                      </div>

                      {/* Browser Chrome with domain.com */}
                      <div className="flex shrink-0 items-center justify-between border-b border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1">
                        <div className="flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-[#DC2626]" />
                          <span className="h-2 w-2 rounded-full bg-amber-400" />
                          <span className="h-2 w-2 rounded-full bg-emerald-400" />
                        </div>
                        <div className="flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3 py-0.5 font-mono text-[8.5px] text-[#475569]">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          <span>{surface.topLabel}</span>
                        </div>
                        <span className="font-mono text-[8.5px] font-semibold text-[#DC2626]">
                          120Hz
                        </span>
                      </div>

                      {/* Website Content inside Desktop */}
                      <div className="flex flex-1 flex-col justify-between p-3 sm:p-3.5">
                        {/* Website Top Nav */}
                        <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-1.5">
                          <div className="flex items-center gap-1.5">
                            <span className="h-3 w-3 rounded bg-[#DC2626]" />
                            <span className="text-[9.5px] font-bold text-[#0F172A]">
                              domain.com
                            </span>
                          </div>
                          <div className="flex items-center gap-3 text-[8px] font-medium text-[#475569]">
                            <span className="font-semibold text-[#0F172A]">Overview</span>
                            <span>Analytics</span>
                            <span>Billing</span>
                            <span className="rounded-full bg-[#0F172A] px-2 py-0.5 text-white">
                              Export
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5">
                          <div>
                            <div className="text-[8.5px] text-[#475569]">
                              Impeller Performance
                            </div>
                            <div className="text-base font-extrabold text-[#0F172A]">120Hz</div>
                          </div>
                          <svg className="h-6 w-12" viewBox="0 0 48 28" fill="none">
                            <path
                              d="M6 24 A18 18 0 0 1 42 24"
                              stroke="#E2E8F0"
                              strokeWidth="4"
                              strokeLinecap="round"
                            />
                            <path
                              d="M6 24 A18 18 0 0 1 38 14"
                              stroke="#16A34A"
                              strokeWidth="4"
                              strokeLinecap="round"
                            />
                          </svg>
                        </div>

                        <div className="grid grid-cols-3 gap-2">
                          <div className="rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1.5">
                            <div className="text-[7.5px] text-[#475569]">Active Users</div>
                            <div className="text-[11px] font-bold text-[#0F172A]">14.2k</div>
                          </div>
                          <div className="rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1.5">
                            <div className="text-[7.5px] text-[#475569]">Monthly Revenue</div>
                            <div className="text-[11px] font-bold text-[#0F172A]">$48,920</div>
                          </div>
                          <div className="rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1.5">
                            <div className="text-[7.5px] text-[#475569]">Frame Time</div>
                            <div className="text-[11px] font-bold text-[#DC2626]">4.1ms</div>
                          </div>
                        </div>

                        <div className="grid grid-cols-12 gap-2">
                          <div className="col-span-7 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-2">
                            <div className="mb-0.5 text-[8px] font-semibold text-[#0F172A]">
                              Live Traffic
                            </div>
                            <svg className="h-7 w-full" viewBox="0 0 120 32" fill="none">
                              <path
                                d="M2 26 C22 24, 30 14, 48 18 C64 22, 76 8, 94 12 C106 14, 112 6, 118 4"
                                stroke="#6366F1"
                                strokeWidth="2"
                                strokeLinecap="round"
                              />
                            </svg>
                          </div>
                          <div className="col-span-5 space-y-1 rounded-lg border border-[#E2E8F0] bg-white p-2 text-[7.5px]">
                            <div className="flex justify-between">
                              <span className="text-[#475569]">Supermarket</span>
                              <span className="font-semibold text-[#0F172A]">-$48.20</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-[#475569]">Salary</span>
                              <span className="font-semibold text-emerald-600">+$3,250</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Laptop Aluminum Base Lip */}
                    <div className="mx-auto h-3 w-[108%] -translate-x-[3.7%] rounded-b-xl bg-gradient-to-b from-[#CBD5E1] to-[#94A3B8] shadow-md">
                      <div className="mx-auto h-1 w-16 rounded-b bg-[#64748B]/50" />
                    </div>
                  </button>

                  {/* Foreground iPhone Frame (Left, peeks out cleanly when Desktop is active) */}
                  <button
                    type="button"
                    onClick={() => setTargetSurface("mobile")}
                    aria-label="Focus Mobile Flutter preview"
                    className={`absolute top-8 left-0 cursor-pointer text-left transform-gpu will-change-transform transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:top-9 sm:left-2 ${
                      targetSurface === "mobile"
                        ? "z-20 translate-x-0 translate-y-0 scale-100"
                        : "z-10 -translate-x-6 translate-y-2 scale-[0.9] sm:-translate-x-10"
                    }`}
                  >
                    <div className="w-[176px] rounded-[34px] bg-gradient-to-b from-[#CBD5E1] via-[#94A3B8] to-[#64748B] p-[2.5px] shadow-[0_28px_56px_-14px_rgba(15,23,42,0.32)] sm:w-[188px]">
                      <div className="rounded-[31px] bg-[#0F172A] p-[5px]">
                        <div className="flex h-[320px] flex-col justify-between overflow-hidden rounded-[26px] bg-white p-3">
                          <div>
                            {/* Status Bar + Dynamic Island */}
                            <div className="mb-2.5 flex items-center justify-between px-1">
                              <span className="font-mono text-[8.5px] font-semibold text-[#0F172A]">
                                9:41
                              </span>
                              <span className="h-[12px] w-12 rounded-full bg-[#0F172A]" />
                              <span className="h-2 w-3 rounded-[2px] bg-[#0F172A]" />
                            </div>

                            <div className="mb-2 text-[10px] font-bold text-[#0F172A]">
                              Analytics Dashboard
                            </div>

                            <div className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2.5">
                              <div>
                                <div className="text-[7.5px] text-[#475569]">
                                  Impeller Performance
                                </div>
                                <div className="text-base font-extrabold text-[#0F172A]">120Hz</div>
                              </div>
                              <svg className="h-6 w-10" viewBox="0 0 48 28" fill="none">
                                <path
                                  d="M6 24 A18 18 0 0 1 42 24"
                                  stroke="#E2E8F0"
                                  strokeWidth="4"
                                  strokeLinecap="round"
                                />
                                <path
                                  d="M6 24 A18 18 0 0 1 38 14"
                                  stroke="#16A34A"
                                  strokeWidth="4"
                                  strokeLinecap="round"
                                />
                              </svg>
                            </div>

                            <div className="mt-2 grid grid-cols-2 gap-1.5">
                              <div className="rounded-lg border border-[#E2E8F0] bg-white p-2">
                                <div className="text-[7px] text-[#475569]">Total Metrics</div>
                                <div className="text-[11px] font-bold text-[#0F172A]">1.2k</div>
                              </div>
                              <div className="rounded-lg border border-[#E2E8F0] bg-white p-2">
                                <div className="text-[7px] text-[#475569]">Monthly</div>
                                <div className="text-[11px] font-bold text-[#0F172A]">$3,250</div>
                              </div>
                            </div>

                            <div className="mt-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-2">
                              <div className="mb-1 text-[7.5px] font-semibold text-[#0F172A]">
                                Recent Activity
                              </div>
                              <svg className="h-9 w-full" viewBox="0 0 120 32" fill="none">
                                <path
                                  d="M2 26 C22 24, 30 14, 48 18 C64 22, 76 8, 94 12 C106 14, 112 6, 118 4"
                                  stroke="#6366F1"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                />
                              </svg>
                            </div>
                          </div>

                          {/* Bottom Nav Bar */}
                          <div className="flex items-center justify-around border-t border-[#E2E8F0] pt-2 text-[8px] text-[#475569]">
                            <span className="font-bold text-[#DC2626]">Home</span>
                            <span>Analytics</span>
                            <span>Cards</span>
                            <span>Profile</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </button>
                </div>

                {/* Clean Status Bar Below Devices (No Screen Overlap) */}
                <div className="mt-3 flex items-center justify-between px-2 font-mono text-[11px]">
                  <span className="font-semibold text-[#0F172A]">{surface.badgeTitle}</span>
                  <span className="text-[#475569]">{surface.badgeSub}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-COLUMN STATS BAR */}
      <ServiceStatsBar
        stats={[
          { value: "120fps", label: "IMPELLER", note: "Metal & Vulkan Rendering" },
          { value: "0ms", label: "SHADER JANK", note: "Precompiled AOT Shaders" },
          { value: "6", label: "PLATFORMS", note: "iOS, Android, Web & Desktop" },
          { value: "Dart 3", label: "SOUND TYPES", note: "Null-Safe Isolates & FFI" },
        ]}
      />

      {/* SECTION 2 — IMPELLER ENGINE PERFORMANCE COMPARATOR */}
      <section id="impeller" className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <span className="font-mono text-[10.5px] font-semibold tracking-[.16em] text-[#DC2626] uppercase">
                  02 / Impeller Engine
                </span>
                <span className="h-[2px] w-8 bg-[#DC2626]" aria-hidden="true" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
                Zero shader compilation jank.
              </h2>
            </div>

            <div
              className="inline-flex shrink-0 gap-1 rounded-full border border-[#E2E8F0] bg-white p-1"
              role="group"
              aria-label="Rendering Engine Toggle"
            >
              <button
                type="button"
                onClick={() => setEngineMode("impeller")}
                className={`rounded-full px-4 py-2 font-mono text-xs transition-colors ${
                  engineMode === "impeller"
                    ? "bg-[#DC2626] font-semibold text-white"
                    : "font-medium text-[#475569] hover:text-[#0F172A]"
                }`}
              >
                Impeller (Metal/Vulkan)
              </button>
              <button
                type="button"
                onClick={() => setEngineMode("skia")}
                className={`rounded-full px-4 py-2 font-mono text-xs transition-colors ${
                  engineMode === "skia"
                    ? "bg-[#0F172A] font-semibold text-white"
                    : "font-medium text-[#475569] hover:text-[#0F172A]"
                }`}
              >
                Legacy Skia
              </button>
            </div>
          </div>

          <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-6">
              <div>
                <h3 className="text-xl font-bold text-[#0F172A]">{eng.title}</h3>
                <p className="mt-1 text-sm text-[#475569]">{eng.subtitle}</p>
              </div>
              <span
                className={`rounded-full border px-3 py-1 font-mono text-xs font-semibold ${
                  eng.isImpeller
                    ? "border-red-200 bg-[#FEF2F2] text-[#DC2626]"
                    : "border-slate-300 bg-slate-100 text-slate-600"
                }`}
              >
                {eng.frameTime}
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
                <div className="mb-1 font-mono text-[10px] tracking-wider text-[#475569] uppercase">
                  Animation Smoothness
                </div>
                <div
                  className={`text-2xl font-bold ${
                    eng.isImpeller ? "text-[#DC2626]" : "text-[#0F172A]"
                  }`}
                >
                  {eng.smoothness}
                </div>
                <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full border border-[#E2E8F0] bg-white">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      eng.isImpeller ? "bg-[#DC2626]" : "bg-slate-500"
                    }`}
                    style={{ width: eng.smoothPct }}
                  />
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
                <div className="font-mono text-[10px] tracking-wider text-[#475569] uppercase">
                  Shader Pipeline
                </div>
                <div className="mt-2 text-lg font-bold text-[#0F172A]">{eng.shader}</div>
                <div className="mt-2 font-mono text-[11px] text-[#475569]">
                  {eng.isImpeller ? "Built into app binary" : "First-frame runtime hitch"}
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
                <div className="font-mono text-[10px] tracking-wider text-[#475569] uppercase">
                  Render Budget (120Hz)
                </div>
                <div
                  className={`mt-2 text-lg font-bold ${
                    eng.isImpeller ? "text-[#DC2626]" : "text-slate-600"
                  }`}
                >
                  {eng.frameTime}
                </div>
                <div className="mt-2 font-mono text-[11px] text-[#475569]">Target: &lt;8.3ms</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — INTERACTIVE WIDGET CRAFT & DESIGN SYSTEM */}
      <section id="widgets" className="border-b border-[#E2E8F0] bg-white py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="mb-3 flex items-center gap-3">
                <span className="font-mono text-[10.5px] font-semibold tracking-[.16em] text-[#DC2626] uppercase">
                  03 / Widget Craft
                </span>
                <span className="h-[2px] w-8 bg-[#DC2626]" aria-hidden="true" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
                Adaptive UI that feels native everywhere.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
                Toggle between Material 3 and Cupertino styling to preview how a single Flutter
                design system automatically adapts components, typography, and motion curves to each
                platform.
              </p>
            </div>

            <div
              className="inline-flex shrink-0 gap-1 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] p-1"
              role="group"
              aria-label="Widget System Toggle"
            >
              <button
                type="button"
                onClick={() => setUiSystem("material")}
                className={`rounded-full px-4 py-2 font-mono text-xs transition-colors ${
                  uiSystem === "material"
                    ? "bg-[#0F172A] font-semibold text-white"
                    : "font-medium text-[#475569] hover:text-[#0F172A]"
                }`}
              >
                Material 3
              </button>
              <button
                type="button"
                onClick={() => setUiSystem("cupertino")}
                className={`rounded-full px-4 py-2 font-mono text-xs transition-colors ${
                  uiSystem === "cupertino"
                    ? "bg-[#0F172A] font-semibold text-white"
                    : "font-medium text-[#475569] hover:text-[#0F172A]"
                }`}
              >
                Cupertino (iOS)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
            {/* Left: Interactive Live Widget Canvas */}
            <div className="flex flex-col justify-between rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8 lg:col-span-7">
              <div className="mb-6 flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-wider text-[#475569] uppercase">
                  Live Component Preview
                </span>
                <span className="rounded-full border border-red-200 bg-[#FEF2F2] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#DC2626]">
                  {ui.badge}
                </span>
              </div>

              {/* Adaptive Mock Card */}
              <div
                className={`space-y-5 border border-[#E2E8F0] bg-white p-6 shadow-sm transition-all duration-300 ${ui.cardRadius}`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`flex h-11 w-11 items-center justify-center text-lg font-bold text-white transition-all duration-300 ${ui.avatarRadius} ${ui.btnBg}`}
                    >
                      S
                    </div>
                    <div>
                      <div className="text-base font-bold text-[#0F172A]">Sagmetic Cloud Pay</div>
                      <div className="text-xs text-[#475569]">{ui.subtitle}</div>
                    </div>
                  </div>
                  <div
                    className={`flex h-7 w-12 items-center justify-end rounded-full p-1 transition-all duration-300 ${ui.btnBg}`}
                  >
                    <span className="h-5 w-5 rounded-full bg-white shadow-sm" />
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <span
                    className={`border border-red-200 bg-[#FEF2F2] px-3.5 py-1.5 text-xs font-semibold text-[#DC2626] transition-all duration-300 ${ui.chipRadius}`}
                  >
                    Instant Payout
                  </span>
                  <span
                    className={`border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-1.5 text-xs font-medium text-[#475569] transition-all duration-300 ${ui.chipRadius}`}
                  >
                    Recurring
                  </span>
                  <span
                    className={`border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-1.5 text-xs font-medium text-[#475569] transition-all duration-300 ${ui.chipRadius}`}
                  >
                    Analytics
                  </span>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <div
                    className={`flex-1 py-3 text-center text-sm font-semibold text-white transition-all duration-300 ${ui.btnRadius} ${ui.btnBg}`}
                  >
                    Confirm Transfer
                  </div>
                  <div
                    className={`border border-[#E2E8F0] bg-white px-5 py-3 text-center text-sm font-semibold text-[#0F172A] transition-all duration-300 ${ui.btnRadius}`}
                  >
                    Cancel
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#475569]">
                <span>
                  Scroll Physics: <strong className="text-[#0F172A]">{ui.physics}</strong>
                </span>
                <span>
                  Haptics: <strong className="text-[#DC2626]">Enabled</strong>
                </span>
              </div>
            </div>

            {/* Right: 3 Compact Design System Feature Cards */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              <div className="flex-1 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 transition-colors hover:border-[#DC2626]">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-lg font-bold text-[#0F172A]">Tokenized Themes</span>
                  <span className="flex gap-1">
                    <span className="h-3 w-3 rounded-full bg-[#DC2626]" />
                    <span className="h-3 w-3 rounded-full bg-[#0F172A]" />
                    <span className="h-3 w-3 rounded-full bg-slate-300" />
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-[#475569]">
                  Color schemes, typography scales, spacing, and dark-mode contrast compiled from a
                  single Figma-to-Dart token pipeline.
                </p>
              </div>

              <div className="flex-1 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 transition-colors hover:border-[#DC2626]">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-lg font-bold text-[#0F172A]">60/120Hz Micro-Motion</span>
                  <span className="font-mono text-[11px] font-semibold text-[#DC2626]">
                    Spring Curves
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-[#475569]">
                  Physics-based hero transitions, Rive vector states, and swipe gestures built
                  without dropping frames on older devices.
                </p>
              </div>

              <div className="flex flex-1 flex-col justify-between rounded-2xl bg-[#0F172A] p-6 text-white">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-lg font-bold">Storybook &amp; Widgetbook</span>
                  <span className="font-mono text-[11px] text-red-400">QA Ready</span>
                </div>
                <p className="text-sm leading-relaxed text-slate-300">
                  Every button, modal, and chart is reviewed in isolation across light/dark modes and
                  accessibility font scales before integration.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — DART 3 & FLUTTER ARCHITECTURE STACK */}
      <section id="stack" className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="font-mono text-[10.5px] font-semibold tracking-[.16em] text-[#DC2626] uppercase">
                04 / Architecture
              </span>
              <span className="h-[2px] w-8 bg-[#DC2626]" aria-hidden="true" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
              Clean Dart 3 foundations.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                num: "01",
                title: "Riverpod & BLoC",
                desc: "Predictable, testable state management with compile-time safety and zero widget-tree rebuild bloat.",
              },
              {
                num: "02",
                title: "Dart Isolates & FFI",
                desc: "Offload heavy JSON parsing, encryption, and C/Rust bindings onto background isolates.",
              },
              {
                num: "03",
                title: "Drift & Isar Offline DB",
                desc: "Reactive local SQLite persistence with instant search and automatic background sync.",
              },
              {
                num: "04",
                title: "Typed Platform Channels",
                desc: "Pigeon-generated Swift and Kotlin bridges for biometrics, BLE hardware, and Apple/Google Pay.",
              },
            ].map((item) => (
              <div
                key={item.num}
                className="rounded-2xl border border-[#E2E8F0] bg-white p-6 transition-colors hover:border-[#DC2626]"
              >
                <div className="mb-3 font-mono text-xs font-bold text-[#DC2626]">{item.num}</div>
                <h3 className="text-lg font-bold text-[#0F172A]">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#475569] sm:text-sm">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 — PRODUCTION DELIVERY LIFECYCLE */}
      <section id="delivery" className="border-b border-[#E2E8F0] bg-white py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="font-mono text-[10.5px] font-semibold tracking-[.16em] text-[#DC2626] uppercase">
                05 / Full Lifecycle
              </span>
              <span className="h-[2px] w-8 bg-[#DC2626]" aria-hidden="true" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
              Ship confidently to every store.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Codemagic CI/CD",
                desc: "Automated builds, signing, TestFlight uploads, and Google Play track deployments on every merge.",
              },
              {
                title: "Golden Tests",
                desc: "Pixel-level regression testing across screen ratios and dark/light themes before release.",
              },
              {
                title: "Add-to-App",
                desc: "Embed Flutter modules inside existing native iOS and Android apps with zero rewrite risk.",
              },
              {
                title: "Shorebird Patching",
                desc: "Instant code-push patches for critical Dart fixes without waiting for app store review.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6"
              >
                <h3 className="text-lg font-bold text-[#0F172A]">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#475569] sm:text-sm">
                  {item.desc}
                </p>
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
