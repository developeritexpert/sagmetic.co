"use client";

import { useState } from "react";
import Link from "next/link";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import { StatCounter } from "@/components/stat-counter";

type ToolkitCategory = "All" | "AI & MCP" | "TypeScript" | "Terraform" | "Testing";

interface OpenSourceRepo {
  name: string;
  category: Exclude<ToolkitCategory, "All">;
  license: string;
  summary: string;
  command: string;
  tags: string[];
}

const repos: OpenSourceRepo[] = [
  {
    name: "mcp-schema-guard",
    category: "AI & MCP",
    license: "MIT",
    summary:
      "Type-safe Zod validation wrapper and idempotent retry middleware for Model Context Protocol (MCP) tool servers.",
    command: "npm i @sagmetic/mcp-schema-guard",
    tags: ["TypeScript", "MCP", "Zod"],
  },
  {
    name: "pg-rls-tenant",
    category: "TypeScript",
    license: "MIT",
    summary:
      "Lightweight Postgres Row-Level Security helper and Next.js middleware for strict multi-tenant orgId isolation.",
    command: "npm i @sagmetic/pg-rls-tenant",
    tags: ["PostgreSQL", "Next.js", "RBAC"],
  },
  {
    name: "tf-aws-soc2-baseline",
    category: "Terraform",
    license: "Apache-2.0",
    summary:
      "Opinionated Terraform modules for VPC isolation, KMS-encrypted RDS, CloudTrail audit logs, and ECS/Fargate services.",
    command: "terraform init -from-module=sagmetic/aws-soc2",
    tags: ["Terraform", "AWS", "SOC 2"],
  },
  {
    name: "eval-gate-ci",
    category: "AI & MCP",
    license: "MIT",
    summary:
      "GitHub Action for running deterministic LLM golden-dataset regressions before prompt or model upgrades merge.",
    command: "npx @sagmetic/eval-gate-ci --suite ./evals",
    tags: ["CI/CD", "Evals", "LLMs"],
  },
  {
    name: "playwright-smoke-kit",
    category: "Testing",
    license: "MIT",
    summary:
      "Zero-flakiness Playwright auth fixture, webhook mock server, and CI trace reporter for SaaS release gates.",
    command: "npm i -D @sagmetic/playwright-smoke-kit",
    tags: ["Playwright", "E2E", "CI"],
  },
  {
    name: "webhook-idempotency",
    category: "TypeScript",
    license: "MIT",
    summary:
      "Redis and Postgres-backed idempotency key store for Stripe, QuickBooks, and ERP webhook consumers.",
    command: "npm i @sagmetic/webhook-idempotency",
    tags: ["Node.js", "Stripe", "Webhooks"],
  },
];

const categories: ToolkitCategory[] = [
  "All",
  "AI & MCP",
  "TypeScript",
  "Terraform",
  "Testing",
];

export function OpenSourceSections() {
  const [selectedCat, setSelectedCat] = useState<ToolkitCategory>("All");
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  const filteredRepos =
    selectedCat === "All"
      ? repos
      : repos.filter((r) => r.category === selectedCat);

  const copyCommand = async (cmd: string) => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedCmd(cmd);
      window.setTimeout(() => setCopiedCmd(null), 1800);
    } catch {
      setCopiedCmd(null);
    }
  };

  return (
    <div className="bg-white text-[var(--text-primary)] dark:bg-[var(--surface-dark)] dark:text-[var(--text-light)]">
      {/* 1. HERO */}
      <section className="relative overflow-hidden border-b border-[var(--border-light)] bg-[#FAF9F7] pt-16 pb-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:pt-24 lg:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 65% 50% at 50% 0%, rgba(220, 46, 39, 0.1), transparent 70%), linear-gradient(to right, rgba(9,9,11,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(9,9,11,0.04) 1px, transparent 1px)",
            backgroundSize: "100% 100%, 48px 48px, 48px 48px",
          }}
        />

        <div className="relative z-10 mx-auto w-[min(1280px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-200 bg-[#FEF2F2] px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--accent)] dark:border-red-900/50 dark:bg-red-950/40">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              <span>TOOLS &amp; READING &bull; OPEN SOURCE</span>
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.03] tracking-tight text-[var(--text-hero)] dark:text-[var(--text-light-hero)] sm:text-6xl lg:text-[68px]">
              Built in the Open.{" "}
              <span className="mt-2 inline-block rounded-xl bg-[var(--accent)] px-4 py-1 text-white shadow-sm">
                Battle-Tested.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)] sm:text-lg">
              Reusable TypeScript packages, MCP guardrails, Terraform baselines, and CI testing kits extracted from real production builds.
            </p>
          </div>
        </div>
      </section>

      {/* 2. DARK COMMUNITY BANNER */}
      <section className="border-b border-[var(--border-light)] bg-[#0B0F12] py-14 text-white dark:border-[var(--border-dark)]">
        <div className="mx-auto grid w-[min(1280px,calc(100%-48px))] items-center gap-8 max-[560px]:w-[calc(100%-32px)] lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="mb-2 font-mono text-[10.5px] font-semibold uppercase tracking-widest text-[#ff8a84]">
              OPEN STANDARDS
            </div>
            <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Zero proprietary lock-in—even in the libraries we maintain.
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-6">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="text-3xl font-extrabold text-[#ff8a84]">
                <StatCounter target={6} duration={700} finalValue="6" />
              </div>
              <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-zinc-300">
                Core Toolkits
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="text-3xl font-extrabold text-white">MIT</div>
              <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-zinc-300">
                Permissive License
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="text-3xl font-extrabold text-emerald-400">100%</div>
              <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-zinc-300">
                Type-Safe
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FILTERABLE TOOLKIT GRID */}
      <section className="border-b border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:py-24">
        <div className="mx-auto w-[min(1280px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                PACKAGES &amp; MODULES
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-heading)] dark:text-white sm:text-4xl">
                Production primitives we share.
              </h2>
            </div>

            <div className="inline-flex flex-wrap gap-1.5 rounded-full border border-[#E4E4E2] bg-[#FAF9F7] p-1 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCat(cat)}
                  className={`rounded-full px-3.5 py-2 font-mono text-xs font-semibold transition-colors ${
                    selectedCat === cat
                      ? "bg-[var(--accent)] text-white"
                      : "text-[var(--text-body)] hover:text-[var(--text-primary)] dark:text-[var(--text-muted-light)] dark:hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredRepos.map((repo) => (
              <div
                key={repo.name}
                className="flex flex-col justify-between rounded-2xl border border-[#E4E4E2] bg-[#FAF9F7] p-6 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2 font-mono text-[10.5px]">
                    <span className="rounded-full border border-red-200 bg-[#FEF2F2] px-2.5 py-0.5 font-semibold uppercase text-[var(--accent)] dark:border-red-900/50 dark:bg-red-950/40">
                      {repo.category}
                    </span>
                    <span className="text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                      {repo.license}
                    </span>
                  </div>

                  <h3 className="font-mono text-lg font-bold text-[var(--text-primary)] dark:text-white">
                    {repo.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                    {repo.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5 font-mono text-[10px]">
                    {repo.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded border border-[#E4E4E2] bg-white px-2.5 py-0.5 text-[var(--text-primary)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] dark:text-white"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2 rounded-xl border border-zinc-800 bg-[#09090B] px-3.5 py-2.5 font-mono text-[11px] text-emerald-400">
                  <span className="truncate">{repo.command}</span>
                  <button
                    type="button"
                    onClick={() => copyCommand(repo.command)}
                    className="shrink-0 rounded bg-zinc-800 px-2 py-1 text-[10px] font-semibold text-white hover:bg-zinc-700"
                  >
                    {copiedCmd === repo.command ? "Copied!" : "Copy"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BottomCtaSection
        bottomCta={{
          heading: "Need help integrating or extending a module?",
          description:
            "Our engineers can help you adopt these patterns inside your own production stack.",
          primaryCta: { label: "Talk to an engineer", href: "/contact" },
          secondaryCta: { label: "Read engineering blog", href: "/blog" },
        }}
      />
    </div>
  );
}

