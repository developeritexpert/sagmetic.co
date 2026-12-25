"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

export type FocusGroup = "collaboration" | "contracts" | "tests" | "docs";

export interface WorkflowPoint {
  id: FocusGroup;
  text: string;
}

export const WORKFLOW_POINTS: WorkflowPoint[] = [
  {
    id: "contracts",
    text: "Development priorities and technical decisions shaped by your business goals.",
  },
  {
    id: "collaboration",
    text: "Clear communication, shared feedback, and visibility throughout development.",
  },
  {
    id: "tests",
    text: "Testing, code reviews, and continuous refinement built into the development process.",
  },
  {
    id: "docs",
    text: "Maintainable code, thoughtful architecture, and documentation that support future improvements.",
  },
];

interface CompareLine {
  id: string;
  group: FocusGroup | null;
  indent: number;
  ourKey?: string;
  ourValue?: string;
  ourRaw?: string;
  typicalKey?: string;
  typicalValue?: string;
  typicalRaw?: string;
}

const COMPARE_LINES: CompareLine[] = [
  {
    id: "open",
    group: null,
    indent: 0,
    ourRaw: "export const productionGate = definePipeline({",
    typicalRaw: "export const deliveryProcess = blackBoxAgency({",
  },
  {
    id: "repo",
    group: "collaboration",
    indent: 1,
    ourKey: "repo",
    ourValue: '"client/core-platform",',
    typicalKey: "repo",
    typicalValue: '"agency-private-fork",',
  },
  {
    id: "checks",
    group: "tests",
    indent: 1,
    ourKey: "checks",
    ourValue: '["typecheck", "vitest", "playwright", "sast"],',
    typicalKey: "checks",
    typicalValue: '["manual-click-test-before-launch"],',
  },
  {
    id: "reviewers",
    group: "collaboration",
    indent: 1,
    ourKey: "reviewersRequired",
    ourValue: "2,",
    typicalKey: "statusCallsPerWeek",
    typicalValue: "4,",
  },
  {
    id: "preview",
    group: "contracts",
    indent: 1,
    ourKey: "previewDeploy",
    ourValue: '"per-pull-request",',
    typicalKey: "previewDeploy",
    typicalValue: '"shared-staging-fridays",',
  },
  {
    id: "telemetry-open",
    group: "docs",
    indent: 1,
    ourRaw: "telemetry: {",
    typicalRaw: "handoff: {",
  },
  {
    id: "provider",
    group: "docs",
    indent: 2,
    ourKey: "provider",
    ourValue: '"opentelemetry",',
    typicalKey: "docs",
    typicalValue: '"slide-deck-at-end",',
  },
  {
    id: "budget",
    group: "docs",
    indent: 2,
    ourKey: "p99LatencyBudgetMs",
    ourValue: "120,",
    typicalKey: "revisions",
    typicalValue: '"email-attachments-v7",',
  },
  {
    id: "telemetry-close",
    group: "docs",
    indent: 1,
    ourRaw: "},",
    typicalRaw: "},",
  },
  {
    id: "ownership",
    group: "docs",
    indent: 1,
    ourKey: "ownership",
    ourValue: '"100% client-owned-git",',
    typicalKey: "ownership",
    typicalValue: '"locked-until-final-invoice",',
  },
  {
    id: "close",
    group: null,
    indent: 0,
    ourRaw: "});",
    typicalRaw: "});",
  },
];

const CONTRACT_SNIPPET = `export const productionGate = definePipeline({
  repo: "client/core-platform",
  checks: ["typecheck", "vitest", "playwright", "sast"],
  reviewersRequired: 2,
  previewDeploy: "per-pull-request",
  telemetry: {
    provider: "opentelemetry",
    p99LatencyBudgetMs: 120,
  },
  ownership: "100% client-owned-git",
});`;

interface WorkflowCompareCardProps {
  split: number;
  onChangeSplit: (next: number) => void;
  activeGroup: FocusGroup | null;
  onHoverGroup: (group: FocusGroup | null) => void;
  onResetSplit: () => void;
  isDefaultSplit: boolean;
}

export function WorkflowCompareCard({
  split,
  onChangeSplit,
  activeGroup,
  onHoverGroup,
  onResetSplit,
  isDefaultSplit,
}: WorkflowCompareCardProps) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [dragging, setDragging] = useState(false);
  const [copied, setCopied] = useState(false);

  const clampSplit = (value: number) => Math.max(0, Math.min(100, value));

  const updateFromClientX = (clientX: number) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    onChangeSplit(Math.round(clampSplit(raw)));
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button[data-no-drag]")) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setDragging(false);
  };

  const handleSliderKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 15 : 5;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      onChangeSplit(clampSplit(split - step));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      onChangeSplit(clampSplit(split + step));
    } else if (e.key === "Home") {
      e.preventDefault();
      onChangeSplit(0);
    } else if (e.key === "End") {
      e.preventDefault();
      onChangeSplit(100);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTRACT_SNIPPET);
    } catch {
      // Clipboard API unavailable
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const renderCodeLines = (variant: "our" | "typical") => (
    <div className="px-5 py-5 font-mono text-[12px] leading-[1.85] select-none sm:px-6 sm:py-6 sm:text-[13px]">
      {COMPARE_LINES.map((line) => {
        const isHighlighted = activeGroup !== null && line.group === activeGroup;
        const paddingClass =
          line.indent === 0 ? "pl-1" : line.indent === 1 ? "pl-5" : "pl-9";

        const highlightClass = isHighlighted
          ? variant === "our"
            ? "rounded-sm bg-emerald-500/15"
            : "rounded-sm bg-red-500/10"
          : "";

        return (
          <div
            key={`${variant}-${line.id}`}
            onMouseEnter={() => line.group && onHoverGroup(line.group)}
            onMouseLeave={() => onHoverGroup(null)}
            className={`whitespace-nowrap pr-2 transition-colors duration-150 ${paddingClass} ${highlightClass}`}
          >
            {variant === "our" ? (
              line.ourRaw ? (
                <span className="text-neutral-200">{line.ourRaw}</span>
              ) : (
                <>
                  <span className="text-neutral-300">{line.ourKey}</span>
                  <span className="text-neutral-500">: </span>
                  <span
                    className={
                      line.id === "repo" || line.id === "ownership"
                        ? "text-emerald-300"
                        : line.id === "reviewers" || line.id === "budget"
                          ? "font-medium text-neutral-100"
                          : "text-neutral-200"
                    }
                  >
                    {line.ourValue}
                  </span>
                </>
              )
            ) : line.typicalRaw ? (
              <span className="text-neutral-500">{line.typicalRaw}</span>
            ) : (
              <>
                <span className="text-neutral-600">{line.typicalKey}</span>
                <span className="text-neutral-400">: </span>
                <span className="text-[#B91C1C]/85">{line.typicalValue}</span>
              </>
            )}
          </div>
        );
      })}
    </div>
  );

  const transitionStyle = dragging
    ? "none"
    : "clip-path 320ms cubic-bezier(0.16, 1, 0.3, 1)";
  const handleTransitionStyle = dragging
    ? "none"
    : "left 320ms cubic-bezier(0.16, 1, 0.3, 1)";

  return (
    <div className="w-full">
      {/* Top tab controls + copy */}
      <div className="mb-3 flex items-center justify-between gap-4">
        <div className="inline-flex items-center gap-1 rounded-lg bg-neutral-100 p-1">
          <button
            type="button"
            onClick={() => onChangeSplit(100)}
            className={`shrink-0 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626]/40 ${
              split >= 70
                ? "bg-white text-neutral-950 shadow-xs"
                : "text-neutral-600 hover:text-neutral-950"
            }`}
          >
            Typical agency
          </button>
          <button
            type="button"
            onClick={() => onChangeSplit(0)}
            className={`shrink-0 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626]/40 ${
              split <= 30
                ? "bg-white text-neutral-950 shadow-xs"
                : "text-neutral-600 hover:text-neutral-950"
            }`}
          >
            Our workflow
          </button>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded px-1.5 py-1 text-xs font-medium text-neutral-500 transition-colors hover:text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626]/40"
        >
          {copied ? (
            <>
              <svg className="h-3.5 w-3.5 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 6L9 17l-5-5" />
              </svg>
              Copied
            </>
          ) : (
            <>
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="9" y="9" width="13" height="13" rx="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
              Copy contract
            </>
          )}
        </button>
      </div>

      {/* Draggable Before/After Frame */}
      <div
        ref={frameRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`relative overflow-hidden rounded-2xl shadow-[0_24px_60px_-20px_rgba(15,23,42,0.35)] ring-1 ring-neutral-900/10 touch-none ${
          dragging ? "cursor-grabbing" : "cursor-ew-resize"
        }`}
      >
        {/* Base Layer: Our Workflow */}
        <div className="w-full overflow-x-auto bg-[#07080A] text-neutral-100">
          <div className="min-w-[460px]">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5 sm:px-6">
              <span className="font-mono text-xs text-neutral-400">
                ci/release-contract.ts
              </span>
              <span className="shrink-0 whitespace-nowrap rounded bg-emerald-500/15 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-emerald-400">
                ALL GATES PASSING
              </span>
            </div>
            {renderCodeLines("our")}
          </div>
        </div>

        {/* Overlay Layer: Typical Agency */}
        <div
          aria-hidden={split === 0}
          style={{
            clipPath: `inset(0 ${100 - split}% 0 0)`,
            transition: transitionStyle,
          }}
          className="pointer-events-none absolute inset-0 overflow-hidden bg-[#F3F4F6] text-neutral-700"
        >
          <div className="min-w-[460px]">
            <div className="flex items-center justify-between gap-4 border-b border-neutral-300/80 px-5 py-3.5 sm:px-6">
              <span className="font-mono text-xs text-neutral-500">
                agency/status-update.txt
              </span>
              <span className="shrink-0 whitespace-nowrap rounded bg-red-500/12 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-[#B91C1C]">
                MANUAL HANDOFF
              </span>
            </div>
            {renderCodeLines("typical")}
          </div>
        </div>

        {/* Vertical Divider & Tactile Handle */}
        <div
          style={{
            left: `${split}%`,
            transition: handleTransitionStyle,
          }}
          className="pointer-events-none absolute inset-y-0 z-10 w-[2px] -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(0,0,0,0.35)]"
        >
          <div
            role="slider"
            tabIndex={0}
            aria-label="Compare typical agency versus our workflow"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={split}
            onKeyDown={handleSliderKeyDown}
            className="pointer-events-auto absolute top-1/2 left-1/2 flex h-10 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-neutral-700 shadow-[0_6px_20px_rgba(0,0,0,0.28)] ring-1 ring-neutral-900/10 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626]"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="9" cy="6" r="1" fill="currentColor" />
              <circle cx="9" cy="12" r="1" fill="currentColor" />
              <circle cx="9" cy="18" r="1" fill="currentColor" />
              <circle cx="15" cy="6" r="1" fill="currentColor" />
              <circle cx="15" cy="12" r="1" fill="currentColor" />
              <circle cx="15" cy="18" r="1" fill="currentColor" />
            </svg>
          </div>
        </div>
      </div>

      {/* Bottom hint & Reset */}
      <div className="mt-3 flex items-center justify-between gap-4 px-1 text-xs text-neutral-500">
        <span>
          Drag the handle to compare
          <span aria-hidden="true"> · </span>
          Hover any point on the left to highlight
        </span>

        {!isDefaultSplit && (
          <button
            type="button"
            onClick={onResetSplit}
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded font-medium text-[#DC2626] transition-colors hover:text-[#B91C1C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626]/40"
          >
            <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
            </svg>
            Reset
          </button>
        )}
      </div>
    </div>
  );
}
