"use client";

import { useState } from "react";
import {
  OpenAiFlowDiagram,
  type FlowStageId,
  type NodeTone,
} from "./openai-flow-diagram";

const MODEL_BENCHMARKS = [
  {
    model: "GPT-4o",
    cost: "$2.50 / 1M",
    latency: "100ms",
    context: "128K",
    status: "PRODUCTION-READY",
  },
  {
    model: "o1 / o3-mini",
    cost: "$1.10 / 1M",
    latency: "91ms",
    context: "200K",
    status: "EVALUATED",
  },
  {
    model: "Fine-Tuned LLM",
    cost: "$1.5K / mo",
    latency: "90ms",
    context: "128K",
    status: "EVALUATED",
  },
];

const FLOW_NODES: {
  id: FlowStageId;
  step: string;
  name: string;
  detail: string;
  tag: string;
  tone: NodeTone;
}[] = [
  {
    id: "sources",
    step: "01",
    name: "Data Sources",
    detail: "APIs, vector DB & streams",
    tag: "INPUT",
    tone: "blue",
  },
  {
    id: "gpt4o",
    step: "02",
    name: "GPT-4o",
    detail: "Tools & structured JSON",
    tag: "MODEL",
    tone: "red",
  },
  {
    id: "latency",
    step: "03",
    name: "Latency",
    detail: "90ms avg & semantic cache",
    tag: "90MS",
    tone: "amber",
  },
  {
    id: "eval",
    step: "04",
    name: "Eval Guard",
    detail: "PII & schema guardrails",
    tag: "GUARD",
    tone: "violet",
  },
  {
    id: "output",
    step: "05",
    name: "Verified Output",
    detail: "Audited live response",
    tag: "JSON",
    tone: "emerald",
  },
];

const ROW_ACTIVE_BG: Record<NodeTone, string> = {
  blue: "bg-blue-50/90 border-blue-400 shadow-[0_8px_20px_-14px_rgba(37,99,235,0.45)] dark:bg-blue-950/35 dark:border-blue-700",
  red: "bg-[#fff2f2] border-[var(--accent)] shadow-[0_8px_20px_-14px_rgba(220,38,38,0.45)] dark:bg-[var(--accent)]/15 dark:border-red-700",
  amber: "bg-amber-50/90 border-amber-400 shadow-[0_8px_20px_-14px_rgba(245,158,11,0.45)] dark:bg-amber-950/35 dark:border-amber-700",
  violet: "bg-violet-50/90 border-violet-400 shadow-[0_8px_20px_-14px_rgba(124,58,237,0.45)] dark:bg-violet-950/35 dark:border-violet-700",
  emerald: "bg-emerald-50/90 border-emerald-400 shadow-[0_8px_20px_-14px_rgba(16,185,129,0.45)] dark:bg-emerald-950/35 dark:border-emerald-700",
};

const TAG_ACTIVE_BG: Record<NodeTone, string> = {
  blue: "bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-200",
  red: "bg-red-100 text-[var(--accent)] dark:bg-red-900/50 dark:text-red-200",
  amber: "bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200",
  violet: "bg-violet-100 text-violet-700 dark:bg-violet-900/50 dark:text-violet-200",
  emerald: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-200",
};

const BADGE_ACTIVE_BG: Record<NodeTone, string> = {
  blue: "bg-blue-600 text-white",
  red: "bg-[var(--accent)] text-white",
  amber: "bg-amber-500 text-white",
  violet: "bg-violet-600 text-white",
  emerald: "bg-emerald-600 text-white",
};

export function OpenAiModelEvalSection() {
  const [activeId, setActiveId] = useState<FlowStageId>("gpt4o");

  return (
    <section className="relative border-b border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-14">
      {/* Subtle vertical guide lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,.035)_1px,transparent_1px)] bg-[size:20%_100%]"
      />

      <div className="relative mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        {/* Left-aligned Header */}
        <div className="max-w-[640px]">
          <h2 className="m-0 font-sans text-[clamp(26px,3.2vw,36px)] font-bold leading-[1.12] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            Which production model can actually launch now
          </h2>
          <p className="mt-2.5 mb-0 max-w-[480px] text-[13.5px] leading-[1.6] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
            Prompt optimization, structured outputs, and model orchestration
            benchmarked for real-world latency, context, and unit cost.
          </p>
        </div>

        {/* Benchmark Table */}
        <div className="mt-10 overflow-x-auto rounded-xl border border-[var(--border-light)] bg-white shadow-2xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--border-light)] text-[11px] font-medium text-[var(--text-muted)] dark:border-[var(--border-dark)]">
                <th className="px-6 py-3.5 font-medium">LLM</th>
                <th className="px-6 py-3.5 font-medium">Cost</th>
                <th className="px-6 py-3.5 font-medium">Latency</th>
                <th className="px-6 py-3.5 font-medium">Context Window</th>
                <th className="px-6 py-3.5 text-right font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-light)] text-[13.5px] dark:divide-[var(--border-dark)]">
              {MODEL_BENCHMARKS.map((row) => (
                <tr
                  key={row.model}
                  className="transition-colors hover:bg-[#fafafa] dark:hover:bg-white/[0.02]"
                >
                  <td className="px-6 py-4 font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                    {row.model}
                  </td>
                  <td className="px-6 py-4 font-mono text-[13px] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                    {row.cost}
                  </td>
                  <td className="px-6 py-4 font-mono text-[13px] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                    {row.latency}
                  </td>
                  <td className="px-6 py-4 font-mono text-[13px] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                    {row.context}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="inline-block rounded-full bg-[#fff1f1] px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-[var(--accent)] uppercase dark:bg-[var(--accent)]/15">
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Bottom 2-Column Synchronized Diagram + Breakdown */}
        <div className="mt-6 grid grid-cols-[1.15fr_0.85fr] items-stretch gap-6 max-[900px]:grid-cols-1">
          <div className="overflow-hidden rounded-2xl border border-[var(--border-light)] bg-white p-3 shadow-xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
            <OpenAiFlowDiagram activeId={activeId} onSelect={setActiveId} />
          </div>

          <div className="flex flex-col justify-center rounded-2xl border border-[var(--border-light)] bg-[#fafafa] p-5 shadow-xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
            <div className="space-y-2">
              {FLOW_NODES.map((node) => {
                const isActive = node.id === activeId;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveId(node.id)}
                    className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                      isActive
                        ? ROW_ACTIVE_BG[node.tone]
                        : "border-slate-200/80 bg-white/85 hover:border-slate-300 hover:bg-white dark:border-white/10 dark:bg-[var(--surface-dark)]/70 dark:hover:bg-[var(--surface-dark)]"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={`inline-flex h-5 w-6 shrink-0 items-center justify-center rounded font-mono text-[10px] font-bold transition-colors ${
                          isActive
                            ? BADGE_ACTIVE_BG[node.tone]
                            : "bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300"
                        }`}
                      >
                        {node.step}
                      </span>
                      <div className="min-w-0 truncate">
                        <span className="font-sans text-[13px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                          {node.name}
                        </span>
                        <span className="ml-2 text-[12px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                          {node.detail}
                        </span>
                      </div>
                    </div>
                    <span
                      className={`shrink-0 rounded-md px-2 py-0.5 font-mono text-[9px] font-bold tracking-wider ${
                        isActive
                          ? TAG_ACTIVE_BG[node.tone]
                          : "bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-400"
                      }`}
                    >
                      {node.tag}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
