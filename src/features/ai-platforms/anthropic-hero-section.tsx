"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export function AnthropicHeroSection() {
  const [cursor, setCursor] = useState<{ x: number; y: number; visible: boolean }>({
    x: 200,
    y: 260,
    visible: false,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCursor({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      visible: true,
    });
  };

  return (
    <section
      aria-labelledby="anthropic-heading"
      className="relative isolate overflow-hidden border-b border-[var(--border-light)] bg-white dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]"
    >
      {/* Right Ambient Claude Emblem with cursor-following reveal */}
      <div
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseMove}
        onMouseLeave={() => setCursor((prev) => ({ ...prev, visible: false }))}
        className="group absolute inset-y-0 right-0 z-10 w-[46%] max-w-[560px] cursor-none pb-8 max-[960px]:pointer-events-none max-[960px]:w-full max-[960px]:max-w-none max-[960px]:opacity-25"
      >
        {/* Outward terracotta/coral aura for Anthropic Claude */}
        <div className="pointer-events-none absolute -inset-12 bg-[radial-gradient(circle_at_62%_48%,rgba(217,103,71,0.34),rgba(234,88,12,0.18)_42%,rgba(220,38,38,0.10)_64%,transparent_78%)] blur-2xl" />
        <Image
          src="/anthropic/claude-seeklogo.png"
          alt="Claude by Anthropic"
          fill
          priority
          sizes="(max-width: 960px) 100vw, 46vw"
          className="object-contain object-right mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-[1.03] [mask-image:linear-gradient(to_left,black_76%,transparent_100%)] dark:mix-blend-normal"
        />
        {/* Soft fade into white on bottom */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white/75 to-transparent dark:from-[var(--surface-dark)]" />

        {/* Cursor-Following "Claude by ANTHROPIC" Floating Badge */}
        <div
          style={{
            transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0) translate(-50%, -50%) scale(${cursor.visible ? 1 : 0.85})`,
          }}
          className={`pointer-events-none absolute top-0 left-0 z-30 flex flex-col items-center rounded-2xl border border-white/40 bg-[#d96747]/90 px-5 py-3 text-center shadow-[0_18px_40px_-10px_rgba(217,103,71,0.6)] backdrop-blur-md transition-opacity duration-200 max-[960px]:hidden ${
            cursor.visible ? "opacity-100" : "opacity-0"
          }`}
        >
          <span className="font-serif text-[26px] font-semibold leading-none tracking-tight text-white">
            Claude
          </span>
          <span className="mt-1 font-mono text-[9px] font-semibold tracking-[0.22em] text-white/95 uppercase">
            by ANTHROPIC
          </span>
        </div>
      </div>

      {/* Left Ambient Text Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-[62%] bg-[radial-gradient(ellipse_75%_65%_at_28%_48%,rgba(217,103,71,0.08),rgba(220,38,38,0.055)_48%,transparent_76%)] blur-2xl"
      />

      {/* Left Content Column */}
      <div className="pointer-events-none relative z-20 mx-auto flex min-h-[540px] w-[min(1160px,calc(100%-48px))] items-center py-20 max-[960px]:min-h-[480px] max-[560px]:w-[calc(100%-32px)] max-[560px]:py-14">
        <div className="pointer-events-auto w-[min(640px,100%)]">
          {/* Eyebrow */}
          <div className="mb-4 flex items-center gap-3">
            <span className="font-mono text-[10.5px] font-semibold tracking-[.16em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
              ANTHROPIC CLAUDE ENGINEERING
            </span>
            <span className="h-[2px] w-8 bg-[var(--accent)]" aria-hidden="true" />
          </div>

          {/* Display Title */}
          <h1
            id="anthropic-heading"
            className="m-0 font-sans text-[clamp(36px,4.5vw,56px)] font-bold leading-[1.03] tracking-[-.045em] text-[var(--text-hero)] dark:text-[var(--text-light-hero)]"
          >
            <span className="block md:whitespace-nowrap">Claude agents built for</span>
            <span className="mt-1 block text-[var(--accent)] md:whitespace-nowrap">
              complex workflows.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-5 mb-0 max-w-[540px] text-[15px] leading-[1.68] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            Leverage Claude&apos;s long-context reasoning, prompt caching, and native
            MCP support for autonomous coding assistants, document review, and
            enterprise agents.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/contact?topic=anthropic"
              className="inline-flex min-h-10 items-center justify-center rounded-[6px] bg-[var(--accent)] px-5 text-[12.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
            >
              Scope a Claude build →
            </Link>
            <Link
              href="/ai/mcp"
              className="inline-flex min-h-10 items-center justify-center rounded-[6px] border border-[var(--border-light)] bg-white px-5 text-[12.5px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-light)]"
            >
              Explore MCP &amp; WebMCP
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
