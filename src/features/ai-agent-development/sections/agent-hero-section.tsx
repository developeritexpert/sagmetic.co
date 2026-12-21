import Image from "next/image";
import Link from "next/link";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import type { ServicePageData } from "@/components/services/service-page.types";

const STATS: ServicePageData["stats"] = [
  { value: "99.2%", label: "Task Success", note: "Deterministic tool schemas" },
  { value: "40M+", label: "Agent Decisions/Day", note: "Production-scale routing" },
  { value: "120+", label: "Enterprise Tools", note: "MCP & REST connectors" },
  { value: "Sub-30ms", label: "Execution Latency", note: "State & guardrail checks" },
];

export function AgentHeroSection() {
  return (
    <>
      <section className="relative overflow-hidden bg-white bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line)_1px,transparent_1px)] bg-[length:64px_64px] pt-14 pb-12 dark:bg-[var(--surface-dark)] max-[560px]:pt-10 max-[560px]:pb-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 55% at 50% 30%, color-mix(in srgb, var(--accent) 8%, transparent), transparent 68%)",
          }}
        />

        <div className="relative mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mx-auto max-w-[740px] text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-light)] bg-white px-3.5 py-1 font-mono text-[10px] font-semibold tracking-[.08em] text-[var(--text-muted)] uppercase shadow-2xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-muted-light)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              01 / THE AUTONOMOUS AGENT ORCHESTRATION LAYER
            </div>

            <h1 className="mt-5 mb-4 font-sans text-[clamp(36px,4.8vw,60px)] font-bold leading-[1.06] tracking-[-.04em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              AI Agents That{" "}
              <span className="text-[var(--accent)]">Think, Adapt,</span>
              <br />
              and Keep Shipping.
            </h1>

            <p className="mx-auto m-0 max-w-[580px] text-[15.5px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              Go beyond prompt engineering. Design, evaluate, and scale autonomous AI agents with
              deterministic reasoning, multi-tool orchestration, and self-healing memory.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/contact?topic=ai-agents"
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md bg-[var(--accent)] px-5 text-[12.5px] font-semibold text-white shadow-sm transition-colors hover:bg-[var(--accent-hover)]"
              >
                Deploy Your Pilot Agent <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="#how-it-works"
                className="inline-flex min-h-10 items-center justify-center rounded-md border border-[var(--border-light)] bg-white px-5 text-[12.5px] font-semibold text-[var(--text-primary)] shadow-2xs transition-colors hover:bg-[var(--surface-hover)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-light)]"
              >
                Book Architecture Consultation
              </Link>
            </div>
          </div>

          <div className="mx-auto mt-10 max-w-[920px]">
            <Image
              src="/agent-development/hero-orchestration.webp"
              alt="Autonomous AI Agent Orchestration Layer"
              width={1100}
              height={730}
              className="h-auto w-full object-contain mix-blend-multiply drop-shadow-[0_24px_50px_rgba(15,23,42,0.1)] dark:mix-blend-normal"
              priority
            />
          </div>
        </div>
      </section>

      <ServiceStatsBar stats={STATS} />
    </>
  );
}
