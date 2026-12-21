"use client";

import Image from "next/image";
import { useState } from "react";
import { BottomCtaSection } from "@/components/services/process-and-faq";

const LOOP_STEPS = [
  {
    id: "01",
    title: "Perception",
    desc: "Ingests user intent, webhook events, and tenant permissions cleanly.",
  },
  {
    id: "02",
    title: "Reasoning",
    desc: "Breaks goals into typed sub-tasks with deterministic plan checkpoints.",
  },
  {
    id: "03",
    title: "Tool Calling",
    desc: "Executes validated MCP / REST actions with idempotency keys & retries.",
  },
  {
    id: "04",
    title: "Validation",
    desc: "Runs schema checks, citation grounding, and human-in-the-loop gates.",
  },
  {
    id: "05",
    title: "Memory Ingestion",
    desc: "Persists structured outcomes and trace telemetry for future runs.",
  },
];

const EVALS = [
  {
    num: "01 /",
    title: "Multi-Turn Simulation",
    desc: "Synthetic user & adversarial edge-case testing before release.",
  },
  {
    num: "02 /",
    title: "Regression & Hallucination Audits",
    desc: "Automated faithfulness scoring on every prompt or model change.",
  },
  {
    num: "03 /",
    title: "Strict Cost & Latency Enforcers",
    desc: "Per-run token budgets, step caps, and loop circuit breakers.",
  },
  {
    num: "04 /",
    title: "Human-in-the-Loop Handover",
    desc: "Seamless escalation to operators with full state & diff preview.",
  },
];

const DEMANDS = [
  {
    title: "State Persistence & Memory Hosting",
    desc: "Checkpointable execution state across long-running async workflows.",
  },
  {
    title: "Self-Correction & Fallback Logic",
    desc: "Automatic schema repair, tool retry backoff, and secondary model failover.",
  },
  {
    title: "Multi-Modal Context Windows",
    desc: "Unified handling of PDFs, screenshots, SQL tables, and live APIs.",
  },
  {
    title: "Distributed Agentic Compute",
    desc: "Queue-backed horizontal scaling with isolated tenant execution.",
  },
];

const LIFECYCLE = [
  {
    num: "01 /",
    title: "Agent Discovery & Architecture",
    window: "1–2 Weeks",
    desc: "Scope workflows, map tool contracts, and define golden eval benchmarks.",
  },
  {
    num: "02 /",
    title: "Custom Agent Build & Eval",
    window: "3–4 Weeks",
    desc: "Build typed tools, guardrail gates, and automated CI evaluation suites.",
  },
  {
    num: "03 /",
    title: "Production Scale & Ops",
    window: "Ongoing",
    desc: "Live OpenTelemetry tracing, SLA monitoring, and continuous eval tuning.",
  },
];

const FAQS = [
  {
    q: "How do you prevent agents from entering infinite loop states?",
    a: "Every agent runs inside a bounded state machine with strict max-step caps, idempotent tool keys, loop detection, and automatic fallback to deterministic error handling or human review.",
  },
  {
    q: "How is data privacy handled when agents connect to third-party APIs?",
    a: "We enforce row-level ACLs before context assembly, redact sensitive PII before inference, and deploy inside zero-data-retention enterprise endpoints or your own cloud VPC.",
  },
  {
    q: "Can agents execute code in sandboxed environments?",
    a: "Yes. Code-synthesis and data-analysis agents run inside isolated ephemeral containers with strict CPU, memory, network egress, and timeout limits.",
  },
  {
    q: "How do human approvals work during high-impact edge cases?",
    a: "Any write or financial action can pause at a typed checkpoint, presenting the exact proposed payload and reasoning trace to an operator for 1-click approval or edit.",
  },
];

export function AgentArchitectureSections() {
  const [activeStep, setActiveStep] = useState(2);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* How an Agent Thinks & Executes */}
      <section
        id="how-it-works"
        className="border-t border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-14"
      >
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mx-auto max-w-[600px] text-center">
            <h2 className="m-0 font-sans text-[clamp(28px,3.2vw,40px)] font-semibold leading-[1.12] tracking-[-.03em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              How an Agent Thinks &amp; Executes
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-5">
            {LOOP_STEPS.map((step, idx) => {
              const isActive = idx === activeStep;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  onMouseEnter={() => setActiveStep(idx)}
                  className={`flex cursor-pointer flex-col justify-between rounded-2xl border p-4 text-left transition-all ${
                    isActive
                      ? "border-[var(--accent)] bg-[color-mix(in_srgb,var(--accent)_4%,white)] shadow-[0_14px_30px_-18px_rgba(220,38,38,0.28)] dark:bg-[var(--surface-raised-dark)]"
                      : "border-[var(--border-light)] bg-[var(--surface-hover)]/45 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]/60"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10.5px] font-bold text-[var(--accent)]">
                        {step.id}
                      </span>
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isActive ? "bg-[var(--accent)]" : "bg-slate-300 dark:bg-slate-600"
                        }`}
                      />
                    </div>
                    <div className="mt-3 text-[14px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                      {step.title}
                    </div>
                    <p className="mt-1.5 mb-0 text-[12px] leading-[1.55] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                      {step.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Evals & Guardrails Before Deployment */}
      <section className="border-t border-[var(--border-light)] bg-[var(--surface-hover)]/35 py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-14">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mx-auto max-w-[600px] text-center">
            <h2 className="m-0 font-sans text-[clamp(28px,3.2vw,40px)] font-semibold leading-[1.12] tracking-[-.03em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              Evals &amp; Guardrails Before Deployment
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {EVALS.map((e) => (
              <div
                key={e.num}
                className="rounded-2xl border border-[var(--border-light)] bg-white p-5 shadow-2xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]"
              >
                <div className="font-mono text-[14px] font-bold text-[var(--accent)]">
                  {e.num}
                </div>
                <h3 className="mt-3 mb-1.5 font-sans text-[15.5px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                  {e.title}
                </h3>
                <p className="m-0 text-[12.5px] leading-[1.55] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                  {e.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What "Production-Ready" Actually Demands */}
      <section className="border-t border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-14">
        <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-1 items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] max-[560px]:w-[calc(100%-32px)]">
          <div className="relative flex justify-center">
            <Image
              src="/agent-development/production-stack.webp"
              alt="Core Logic, Security Guardrails, Tools and API, State and Memory"
              width={960}
              height={760}
              className="h-auto w-full max-w-[500px] object-contain mix-blend-multiply drop-shadow-[0_20px_40px_rgba(15,23,42,0.08)] dark:mix-blend-normal"
            />
          </div>

          <div>
            <h2 className="m-0 font-sans text-[clamp(28px,3.2vw,38px)] font-semibold leading-[1.12] tracking-[-.03em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              What &ldquo;Production-Ready&rdquo; Actually Demands
            </h2>
            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {DEMANDS.map((d) => (
                <div
                  key={d.title}
                  className="rounded-xl border border-[var(--border-light)] bg-[var(--surface-hover)]/45 p-4 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]"
                >
                  <div className="text-[13.5px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                    {d.title}
                  </div>
                  <p className="mt-1.5 mb-0 text-[12px] leading-[1.55] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                    {d.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lifecycle & Engagement */}
      <section className="border-t border-[var(--border-light)] bg-[var(--surface-hover)]/35 py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-14">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mx-auto max-w-[600px] text-center">
            <h2 className="m-0 font-sans text-[clamp(28px,3.2vw,40px)] font-semibold leading-[1.12] tracking-[-.03em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              Lifecycle &amp; Engagement
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {LIFECYCLE.map((phase) => (
              <div
                key={phase.num}
                className="rounded-2xl border border-[var(--border-light)] bg-white p-6 shadow-2xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[15px] font-bold text-[var(--accent)]">
                    {phase.num}
                  </span>
                  <span className="rounded-full border border-[var(--border-light)] bg-[var(--surface-hover)] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--text-heading)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] dark:text-[var(--text-light)]">
                    {phase.window}
                  </span>
                </div>
                <h3 className="mt-3 mb-1.5 font-sans text-[17px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                  {phase.title}
                </h3>
                <p className="m-0 text-[13px] leading-[1.55] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                  {phase.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Common Questions + Crimson Gradient Banner */}
      <section className="border-t border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-14">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mx-auto max-w-[600px] text-center">
            <h2 className="m-0 font-sans text-[clamp(28px,3.2vw,40px)] font-semibold leading-[1.12] tracking-[-.03em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              Common Questions
            </h2>
          </div>

          <div className="mx-auto mt-9 max-w-[760px] space-y-2.5">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-xl border border-[var(--border-light)] bg-white dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-[13.5px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                      {item.q}
                    </span>
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] font-mono text-xs font-bold text-white">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen ? (
                    <div className="border-t border-[var(--border-light)] px-5 py-3.5 text-[13px] leading-[1.65] text-[var(--text-body)] dark:border-[var(--border-dark)] dark:text-[var(--text-muted-light)]">
                      {item.a}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

        </div>
      </section>

      <BottomCtaSection
        bottomCta={{
          heading: "Define the agents your business needs.",
          description:
            "Connect with our principal AI architects to map out workflows, tool integrations, and custom evals.",
          primaryCta: { label: "Deploy Your Pilot Agent", href: "/contact?topic=ai-agents" },
          secondaryCta: { label: "Schedule a Call", href: "/contact" },
        }}
      />
    </>
  );
}
