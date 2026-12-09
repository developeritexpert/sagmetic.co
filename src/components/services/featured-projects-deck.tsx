"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { FeaturedProjectsSectionData } from "./service-page.types";

const projectHighlights: Record<string, { tag: string; chips: string[] }> = {
  Pepsi: {
    tag: "Enterprise Web App",
    chips: ["WebRTC", "SSO / RBAC", "Executive Portal"],
  },
  emoov: {
    tag: "PropTech Platform",
    chips: ["98% Automated", "Workflow Engine", "Custom CRM"],
  },
  Monumetric: {
    tag: "AdTech Analytics",
    chips: ["Real-Time Reporting", "Publisher Portal", "High Throughput"],
  },
};

export function FeaturedProjectsDeck({
  data,
}: {
  data: FeaturedProjectsSectionData;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const count = data.items.length;

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(el.offsetHeight - window.innerHeight, 1);
      const scrolled = Math.min(Math.max(-rect.top, 0), scrollable);
      setProgress(scrolled / scrollable);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const stageProgress = progress * Math.max(count - 1, 1);

  return (
    <div className="mt-10">
      <div
        ref={containerRef}
        className="relative"
        style={{ height: `${Math.max(count, 1) * 72}vh` }}
      >
        <div className="sticky top-0 flex h-screen items-center justify-center">
          <div className="relative h-[430px] w-full max-[640px]:h-[370px]">
            {data.items.map((project, index) => {
              // offset === 0 -> active front card
              // offset > 0   -> stacked underneath, peeking out at the bottom
              // offset < 0   -> peeling upward off the top of the deck
              const offset = index - stageProgress;
              const isLeaving = offset < 0;
              const leaveProgress = isLeaving ? Math.min(-offset, 1.25) : 0;

              const translateY = isLeaving
                ? -leaveProgress * 360
                : offset * 24;

              const scale = isLeaving
                ? 1 - Math.min(leaveProgress, 1) * 0.03
                : Math.max(1 - offset * 0.045, 0.85);

              const opacity = isLeaving
                ? Math.max(1 - leaveProgress * 1.35, 0)
                : Math.max(1 - offset * 0.12, 0.72);

              const meta = projectHighlights[project.name] ?? {
                tag: "Web Platform",
                chips: ["Custom Build", "Production"],
              };

              return (
                <div
                  key={project.name}
                  style={{
                    transform: `translate3d(0, ${translateY}px, 0) scale(${scale})`,
                    zIndex: count - index,
                    opacity,
                    pointerEvents:
                      offset > -0.35 && offset < 0.5 ? "auto" : "none",
                  }}
                  className="group absolute inset-x-0 top-0 h-[410px] overflow-hidden rounded-[18px] border border-[var(--border-light)] border-t-2 border-t-[var(--accent)] bg-white shadow-[0_24px_65px_rgba(17,23,25,0.12)] will-change-transform dark:border-[var(--border-dark)] dark:border-t-[var(--accent)] dark:bg-[var(--surface-raised-dark)] dark:shadow-[0_24px_65px_rgba(0,0,0,0.55)] max-[640px]:h-[350px]"
                >
                  <div className="relative z-10 grid h-full grid-cols-[0.88fr_1.12fr] items-stretch max-[860px]:grid-cols-1">
                    {/* Left editorial column with subtle architectural grid */}
                    <div className="relative flex flex-col justify-between overflow-hidden bg-white p-9 dark:bg-[var(--surface-raised-dark)] max-[640px]:p-6">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line)_1px,transparent_1px)] bg-[length:36px_36px] opacity-70"
                      />

                      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-light)] bg-[var(--surface-hero)] px-3 py-1 font-mono text-[10px] font-semibold tracking-[.12em] text-[var(--text-primary)] uppercase dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] dark:text-[var(--text-light)]">
                          <span
                            className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500"
                            aria-hidden="true"
                          />
                          0{index + 1} · In Production
                        </span>
                        <span className="font-mono text-[9.5px] font-semibold tracking-[.12em] text-[var(--accent)] uppercase">
                          {meta.tag}
                        </span>
                      </div>

                      <div className="relative z-10">
                        <h3 className="m-0 font-sans text-[clamp(30px,3.4vw,42px)] font-semibold leading-[1.06] tracking-[-.04em] text-[var(--text-heading)] dark:text-white">
                          {project.name}
                        </h3>
                        <p className="mt-3 mb-0 max-w-[390px] text-[13.5px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                          {project.description}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {meta.chips.map((chip) => (
                            <span
                              key={chip}
                              className="rounded-[4px] border border-[var(--border-light)] bg-[var(--surface-hero)]/80 px-2.5 py-1 font-mono text-[9.5px] font-medium text-[var(--text-muted)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] dark:text-[var(--text-muted-light)]"
                            >
                              {chip}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="relative z-10">
                        <Link
                          href={project.href}
                          className="inline-flex min-h-9 items-center gap-2 rounded-full border border-[var(--accent)] bg-[var(--accent)] px-5 font-sans text-[12px] font-semibold text-white shadow-[0_6px_18px_rgba(212,109,123,0.28)] transition hover:bg-[var(--accent-hover)]"
                        >
                          <span>View case study</span>
                          <span aria-hidden="true">→</span>
                        </Link>
                      </div>
                    </div>

                    {/* Right dark architectural showcase stage */}
                    <div className="relative flex items-center justify-center overflow-hidden border-l border-[var(--border-light)] bg-[#111719] p-7 dark:border-[var(--border-dark)] max-[860px]:hidden">
                      {/* Ambient dot matrix + rose spotlight */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-25"
                        style={{
                          backgroundImage:
                            "radial-gradient(rgba(255,255,255,0.28) 1px, transparent 1px)",
                          backgroundSize: "18px 18px",
                        }}
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-20 -right-16 h-72 w-72 rounded-full bg-[var(--accent)]/20 blur-3xl"
                      />

                      {/* Floating browser frame */}
                      <div className="relative z-10 h-[310px] w-full overflow-hidden rounded-[12px] border border-white/15 bg-[#192023] shadow-[0_24px_60px_rgba(0,0,0,0.55)] transition-transform duration-500 group-hover:-translate-y-1">
                        <div className="flex items-center justify-between border-b border-white/10 bg-[#141a1c] px-4 py-2.5">
                          <div className="flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full bg-[#d46d7b]" />
                            <span className="font-mono text-[10px] font-medium text-white/75">
                              https://{project.logoText}.app
                            </span>
                          </div>
                          <span className="flex gap-1.5">
                            <span className="h-2 w-2 rounded-full bg-white/20" />
                            <span className="h-2 w-2 rounded-full bg-white/20" />
                            <span className="h-2 w-2 rounded-full bg-white/20" />
                          </span>
                        </div>

                        {project.imageSrc ? (
                          <div className="relative h-[calc(100%-36px)] w-full">
                            <Image
                              src={project.imageSrc}
                              alt={project.name}
                              fill
                              sizes="(max-width: 1160px) 50vw, 560px"
                              className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                            />
                          </div>
                        ) : (
                          <div className="space-y-3 p-5">
                            <div className="h-3 w-28 rounded bg-white/10" />
                            <div className="grid grid-cols-3 gap-3">
                              <div className="h-28 rounded-[8px] bg-white/10" />
                              <div className="col-span-2 h-28 rounded-[8px] bg-white/10" />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-6">
        <Link
          href={data.ctaHref}
          className="inline-flex min-h-9 items-center gap-2 rounded-[5px] border border-[var(--border-light)] bg-white px-4 text-[11.5px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-light)]"
        >
          {data.ctaLabel} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}
