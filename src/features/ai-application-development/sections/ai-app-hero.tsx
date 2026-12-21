import Image from "next/image";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import type { ServicePageData } from "@/components/services/service-page.types";

const STATS: ServicePageData["stats"] = [
  { value: "99.98%", label: "Uptime", note: "Multi-provider failover" },
  { value: "<350ms", label: "Latency", note: "Edge streaming overhead" },
  { value: "6–10 wks", label: "Delivery", note: "First production release" },
  { value: "100%", label: "Ownership", note: "Code, prompts & evals" },
];

export function AiAppHeroSection() {
  return (
    <>
      <section className="relative overflow-hidden bg-white bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line)_1px,transparent_1px)] bg-[length:64px_64px] pt-14 pb-14 dark:bg-[var(--surface-dark)] max-[560px]:pt-10 max-[560px]:pb-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 55% at 50% 0%, color-mix(in srgb, var(--accent) 8%, transparent), transparent 68%)",
          }}
        />

        <div className="relative mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          {/* Centered Header */}
          <div className="mx-auto max-w-[760px] text-center">
            <h1 className="m-0 mb-4 font-sans text-[clamp(36px,4.8vw,60px)] font-bold leading-[1.06] tracking-[-.04em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              The Cognitive Architecture{" "}
              <span className="text-[var(--accent)]">for Applications People Love.</span>
            </h1>

            <p className="mx-auto m-0 max-w-[600px] text-[15.5px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              Design, orchestrate, and deploy production-grade AI applications with deterministic
              workflows, real-time streaming, and automated evals from day one.
            </p>
          </div>

          {/* Hero Visual Image with 3D backward-top tilt & hover level animation */}
          <div className="mx-auto mt-10 max-w-[960px]">
            <div className="transform-gpu transition-transform duration-500 ease-out [transform:perspective(1200px)_rotateX(10deg)] hover:[transform:perspective(1200px)_rotateX(0deg)]">
              <Image
                src="/ai-devlopment/hero-console-v3.webp"
                alt="AI Application Orchestration Studio"
                width={1100}
                height={492}
                className="h-auto w-full object-contain mix-blend-multiply dark:mix-blend-normal"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <ServiceStatsBar stats={STATS} />
    </>
  );
}
