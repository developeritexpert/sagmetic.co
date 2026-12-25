"use client";

import { useEffect, useRef, useState } from "react";

const deliveryStages = [
  {
    number: "01",
    title: "Align",
    subtitle: "Requirements · Scope · Goals",
    detail: "Understand your business, define project requirements and establish a clear direction.",
  },
  {
    number: "02",
    title: "Design",
    subtitle: "UX/UI · Architecture · Planning",
    detail: "Shape the user experience and technical foundation before development begins.",
  },
  {
    number: "03",
    title: "Build",
    subtitle: "Development · Integration · Testing",
    detail: "Develop your solution, connect essential systems and validate functionality.",
  },
  {
    number: "04",
    title: "Release",
    subtitle: "Deployment · Handover · Launch",
    detail: "Prepare your product for production and complete the delivery and handover.",
  },
];

export function DeliverySection() {
  const figureRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeTooltip, setActiveTooltip] = useState<number | null>(null);

  useEffect(() => {
    const figure = figureRef.current;
    if (!figure) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px 200px 0px", threshold: 0.2 },
    );

    observer.observe(figure);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="mx-auto w-[calc(100%-48px)] max-w-[1160px] border-t border-[var(--tone-171b1d)] pb-[clamp(80px,11vw,160px)] dark:border-[var(--border-dark)] max-[560px]:w-[calc(100%-32px)]"
    >
      <div className="grid grid-cols-12 pt-[14px] max-[760px]:block">
        <div className="col-span-3 px-[14px] pt-2 max-[760px]:px-0">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent)] text-white shadow-sm">
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="5" cy="12" r="2.5" />
              <circle cx="12" cy="6" r="2.5" />
              <circle cx="19" cy="12" r="2.5" />
              <path d="M7.2 10.6l2.6-2.8M14.2 7.8l2.6 2.8" />
              <path d="M5 17h14" />
            </svg>
          </div>
          <p className="mt-4 mb-0 font-mono text-xs font-bold tracking-[.08em] text-[var(--text-primary)] uppercase dark:text-white">Our Development Process</p>
          <p className="mt-1 mb-0 font-mono text-[11px] font-medium tracking-[.08em] text-[var(--text-secondary)] uppercase dark:text-zinc-300 max-[560px]:text-[9px]">Align · Design · Build · Release</p>
        </div>
        <div className="col-span-9 px-[14px] max-[760px]:mt-6 max-[760px]:px-0">
          <h2 className="m-0 max-w-[850px] text-[clamp(42px,5vw,68px)] leading-[.98] font-medium tracking-[-.058em] text-[var(--text-heading)] dark:text-[var(--text-light)] max-[560px]:text-[35px]">
            From first conversation to a product ready for the real world
          </h2>
          <p className="mt-6 mb-0 max-w-[700px] text-[clamp(16px,1.8vw,22px)] leading-[1.42] tracking-[-.015em] text-[var(--text-body)] dark:text-[var(--text-muted-light)] max-[560px]:mt-4 max-[560px]:text-[14px] max-[560px]:leading-[1.5]">
            Each initiative progresses along a defined roadmap, extending from initial requirement analysis through design, execution, and deployment. We maintain continuous alignment and transparency as your digital product comes to life.
          </p>
        </div>
      </div>

      <figure
        ref={figureRef}
        className={`delivery-figure mt-[clamp(40px,5vw,72px)] mb-0 border border-[var(--tone-171b1d)] bg-white dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] ${isVisible ? "is-visible" : ""}`}
      >
        <div className="flex items-center justify-between border-b border-[var(--tone-171b1d)] px-[14px] py-[10px] font-mono text-[9px] font-medium tracking-[.12em] text-[var(--text-muted)] uppercase dark:border-[var(--border-dark)] dark:text-[var(--text-muted-light)]">
          <span>Delivery sequence</span>
          <span>Four clear checkpoints</span>
        </div>

        <style>{`
          .delivery-figure .delivery-stroke {
            stroke-dasharray: 1;
            stroke-dashoffset: 1;
          }
          .delivery-figure .delivery-stage-box {
            fill-opacity: 0;
          }
          .delivery-figure .delivery-copy,
          .delivery-figure .delivery-mobile-step {
            opacity: 0;
          }
          .delivery-figure.is-visible .delivery-stroke {
            animation: delivery-draw .3s ease-out forwards;
          }
          .delivery-figure.is-visible .delivery-copy {
            animation: delivery-fade .2s ease-out forwards;
          }
          .delivery-figure.is-visible .delivery-mobile-step {
            animation: delivery-fade .2s ease-out forwards;
          }
          @keyframes delivery-draw {
            to { stroke-dashoffset: 0; fill-opacity: 1; }
          }
          @keyframes delivery-fade {
            from { opacity: 0; transform: translateY(4px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @media (prefers-reduced-motion: reduce) {
            .delivery-figure .delivery-stroke {
              animation: none !important;
              stroke-dashoffset: 0;
            }
            .delivery-figure .delivery-stage-box {
              fill-opacity: 1;
            }
            .delivery-figure .delivery-copy,
            .delivery-figure .delivery-mobile-step {
              animation: none !important;
              opacity: 1;
              transform: none;
            }
          }
        `}</style>

        <div className="hidden px-5 py-8 min-[760px]:block">
          <div className="relative">
            <svg
              className="block h-auto w-full"
              viewBox="0 0 1160 300"
              role="img"
              aria-label="Four delivery stages: align, design, build, and release, connected in sequence"
            >
            <style>{`
              .delivery-stroke { fill: none; stroke: var(--border-dark, #394245); stroke-width: 1.4; vector-effect: non-scaling-stroke; }
              .delivery-stage-box { fill: var(--surface-hero, #f7f7f5); stroke: var(--tone-171b1d, #171b1d); stroke-width: 1; vector-effect: non-scaling-stroke; }
              .delivery-stage-number { fill: var(--accent-deep, #b81026); font-family: var(--font-ibm-plex-mono), ui-monospace, monospace; font-size: 11px; font-weight: 600; letter-spacing: 1px; }
              .delivery-stage-title { fill: var(--text-primary, #16191b); font-family: var(--font-schibsted-grotesk), ui-sans-serif, sans-serif; font-size: 24px; font-weight: 600; }
              .delivery-stage-detail { fill: var(--text-muted, #737a7c); font-family: var(--font-ibm-plex-mono), ui-monospace, monospace; font-size: 9.5px; letter-spacing: -0.02em; }
              [data-theme="dark"] .delivery-stage-box { fill: var(--surface-raised-dark, #1a2225); }
              [data-theme="dark"] .delivery-stage-title { fill: var(--text-light, #f4f5f4); }
              [data-theme="dark"] .delivery-stage-detail { fill: var(--text-muted-light, #adb6b7); }
            `}</style>

            {deliveryStages.map((stage, index) => {
              const x = 10 + index * 300;
              const revealAt = index * 0.45;

              return (
                <g key={stage.number}>
                  <rect
                    className="delivery-stroke delivery-stage-box"
                    pathLength="1"
                    x={x}
                    y="72"
                    width="240"
                    height="156"
                    style={{ animationDelay: `${revealAt}s` }}
                  />
                  <text
                    className="delivery-copy delivery-stage-number"
                    x={x + 18}
                    y="106"
                    style={{ animationDelay: `${revealAt + 0.42}s` }}
                  >
                    {stage.number}
                  </text>
                  <text
                    className="delivery-copy delivery-stage-title"
                    x={x + 18}
                    y="149"
                    style={{ animationDelay: `${revealAt + 0.5}s` }}
                  >
                    {stage.title}
                  </text>
                  <text
                    className="delivery-copy delivery-stage-detail"
                    x={x + 15}
                    y="181"
                    style={{ animationDelay: `${revealAt + 0.58}s` }}
                  >
                    {stage.subtitle}
                  </text>
                </g>
              );
            })}

            {deliveryStages.slice(0, -1).map((stage, index) => {
              const x = 250 + index * 300;
              const revealAt = index * 0.9 + 0.66;

              return (
                <path
                  className="delivery-stroke"
                  d={`M${x} 150h60m-10-6 10 6-10 6`}
                  key={stage.number}
                  pathLength="1"
                  style={{ animationDelay: `${revealAt}s` }}
                />
              );
            })}
            </svg>

            {/* Top-corner tooltip triggers for each stage */}
            {deliveryStages.map((stage, index) => {
              const x = 10 + index * 300;
              const leftPct = ((x + 218) / 1160) * 100;
              const topPct = (94 / 300) * 100;
              const isOpen = activeTooltip === index;

              return (
                <div
                  key={stage.number}
                  className="delivery-copy absolute -translate-x-1/2 -translate-y-1/2"
                  style={{
                    left: `${leftPct}%`,
                    top: `${topPct}%`,
                    animationDelay: `${index * 0.45 + 0.45}s`,
                  }}
                  onMouseEnter={() => setActiveTooltip(index)}
                  onMouseLeave={() => setActiveTooltip(null)}
                >
                  <button
                    type="button"
                    aria-label={`${stage.title} details`}
                    aria-expanded={isOpen}
                    onFocus={() => setActiveTooltip(index)}
                    onBlur={() => setActiveTooltip(null)}
                    onClick={() => setActiveTooltip(isOpen ? null : index)}
                    className={`flex h-5 w-5 items-center justify-center rounded-full border font-mono text-[10px] font-bold transition-colors ${
                      isOpen
                        ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                        : "border-zinc-300 bg-white text-zinc-500 hover:border-[var(--accent)] hover:text-[var(--accent)] dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
                    }`}
                  >
                    i
                  </button>

                  {isOpen && (
                    <div
                      role="tooltip"
                      className={`pointer-events-none absolute bottom-full z-20 mb-2.5 w-60 rounded-lg border border-zinc-200 bg-[#09090B] p-3 text-left text-white shadow-lg dark:border-zinc-700 ${
                        index === deliveryStages.length - 1
                          ? "right-0"
                          : index === 0
                            ? "left-0"
                            : "left-1/2 -translate-x-1/2"
                      }`}
                    >
                      <div className="font-mono text-[9px] font-semibold tracking-[.12em] text-red-400 uppercase">
                        {stage.number} · {stage.title}
                      </div>
                      <p className="mt-1 mb-0 text-[11px] leading-[1.45] text-zinc-200">
                        {stage.detail}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <ol className="m-0 list-none p-0 min-[760px]:hidden">
          {deliveryStages.map((stage, index) => (
            <li
              className="delivery-mobile-step grid grid-cols-[48px_1fr] gap-x-3 border-b border-[var(--border-light)] px-4 py-4 last:border-b-0 dark:border-[var(--border-dark)]"
              key={stage.number}
              style={{ animationDelay: `${index * 0.3}s` }}
            >
              <span className="pt-1 font-mono text-[10px] font-semibold tracking-[.08em] text-[var(--accent-deep)] dark:text-[var(--accent-soft)]">{stage.number}</span>
              <div>
                <h3 className="m-0 font-sans text-base font-semibold tracking-[-.025em] text-[var(--text-primary)] dark:text-[var(--text-light)]">{stage.title}</h3>
                <p className="mt-1 mb-0 text-[12px] leading-[1.5] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">{stage.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </figure>
    </section>
  );
}
