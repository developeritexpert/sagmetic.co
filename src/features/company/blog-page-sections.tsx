"use client";

import { useState } from "react";
import Link from "next/link";
import { BottomCtaSection } from "@/components/services/process-and-faq";

type BlogCategory = "All" | "AI Systems" | "Architecture" | "Delivery" | "Security";

interface BlogPost {
  id: string;
  category: Exclude<BlogCategory, "All">;
  date: string;
  readTime: string;
  title: string;
  summary: string;
  takeaways: string[];
  href: string;
}

const posts: BlogPost[] = [
  {
    id: "eval-gated-llm",
    category: "AI Systems",
    date: "Dec 2026",
    readTime: "6 min read",
    title: "Why We Gate Every Prompt Release Behind Automated Evals",
    summary:
      "Prompt tweaks that fix one edge case often silently break three others. Here is how we wire golden datasets and Zod schema assertions into CI.",
    takeaways: [
      "Separate deterministic business logic from probabilistic LLM calls",
      "Run 50–100 golden test cases on every PR touching prompts or models",
      "Enforce strict JSON Schema / Zod parsing with idempotent retries",
    ],
    href: "/ai/openai",
  },
  {
    id: "strangler-fig",
    category: "Architecture",
    date: "Dec 2026",
    readTime: "7 min read",
    title: "Strangler-Fig Legacy Migrations Without Big-Bang Cutovers",
    summary:
      "Rewriting a 10-year monolith from scratch almost always stalls. Routing traffic slice-by-slice behind an edge gateway keeps the business running.",
    takeaways: [
      "Put an API gateway in front of legacy endpoints on week one",
      "Migrate the highest-risk workflow first with reversible feature flags",
      "Sync dual-write schemas until the legacy table can be retired",
    ],
    href: "/software-modernization",
  },
  {
    id: "narrow-mvp",
    category: "Delivery",
    date: "Nov 2026",
    readTime: "5 min read",
    title: "Minimum Means Narrow, Not Unfinished: Scoping a 6-Week MVP",
    summary:
      "Why cutting entire secondary workflows—while keeping production auth, migrations, and error handling—ships better v1 products.",
    takeaways: [
      "Pick one end-to-end user loop a paying customer can finish solo",
      "Document an explicit Out-of-Scope cut list before Sprint 1",
      "Ship production CI/CD and backups in v1 so v2 never rewrites v1",
    ],
    href: "/mvp",
  },
  {
    id: "multi-tenant-rls",
    category: "Security",
    date: "Nov 2026",
    readTime: "8 min read",
    title: "Row-Level Tenant Isolation & Immutable Audit Trails in Postgres",
    summary:
      "Authorization bugs happen when org checks live in UI conditionals. Moving policy enforcement to the database and service layer eliminates cross-tenant leaks.",
    takeaways: [
      "Enforce orgId checks in testable policy functions and Postgres RLS",
      "Write append-only audit logs for every sensitive export or approval",
      "Verify cross-tenant isolation automatically in integration tests",
    ],
    href: "/enterprise",
  },
  {
    id: "offline-first-agtech",
    category: "Architecture",
    date: "Oct 2026",
    readTime: "6 min read",
    title: "Engineering Offline-First Mobile Apps for Zero-Signal Field Ops",
    summary:
      "How local encrypted SQLite queues and deterministic conflict resolution keep field scouting and logistics apps reliable when LTE disappears.",
    takeaways: [
      "Treat local device storage as the primary write target",
      "Use idempotency keys on every queued sync mutation",
      "Surface clear sync-status indicators for field operators",
    ],
    href: "/industries",
  },
  {
    id: "vibe-code-cleanup",
    category: "Delivery",
    date: "Oct 2026",
    readTime: "5 min read",
    title: "Hardening AI-Generated Prototypes for Real Production Traffic",
    summary:
      "AI coding tools get you to a demo fast—but production requires auth boundaries, rate limiting, proper indexes, and predictable error states.",
    takeaways: [
      "Audit auth middleware, exposed secrets, and N+1 database queries",
      "Add end-to-end Playwright coverage for checkout and onboarding",
      "Extract duplicated prompt/UI code into clean typed modules",
    ],
    href: "/code-review-cleanup",
  },
];

const categories: BlogCategory[] = [
  "All",
  "AI Systems",
  "Architecture",
  "Delivery",
  "Security",
];

export function BlogPageSections() {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory>("All");
  const [activePostId, setActivePostId] = useState<string>(posts[0].id);

  const filteredPosts =
    selectedCategory === "All"
      ? posts
      : posts.filter((p) => p.category === selectedCategory);

  const featuredPost = posts.find((p) => p.id === activePostId) ?? posts[0];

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
              <span>TOOLS &amp; READING &bull; ENGINEERING BLOG</span>
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.03] tracking-tight text-[var(--text-hero)] dark:text-[var(--text-light-hero)] sm:text-6xl lg:text-[68px]">
              Field Notes.{" "}
              <span className="mt-2 inline-block rounded-xl bg-[var(--accent)] px-4 py-1 text-white shadow-sm">
                Real Tradeoffs.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)] sm:text-lg">
              Architecture decisions, AI evaluation patterns, and lessons learned from shipping 315+ production web, cloud, and mobile systems.
            </p>
          </div>
        </div>
      </section>

      {/* 2. FEATURED READER PANEL */}
      <section className="border-b border-[var(--border-light)] bg-[#0B0F12] py-14 text-white dark:border-[var(--border-dark)]">
        <div className="mx-auto grid w-[min(1280px,calc(100%-48px))] items-center gap-8 max-[560px]:w-[calc(100%-32px)] lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-3 flex flex-wrap items-center gap-2 font-mono text-[10.5px] font-semibold uppercase tracking-wider">
              <span className="rounded-full bg-[var(--accent)] px-3 py-0.5 text-white">
                {featuredPost.category}
              </span>
              <span className="text-zinc-400">
                {featuredPost.date} &bull; {featuredPost.readTime}
              </span>
            </div>
            <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
              {featuredPost.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
              {featuredPost.summary}
            </p>
            <div className="mt-6">
              <Link
                href={featuredPost.href}
                className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#ff8a84] hover:underline"
              >
                <span>Explore related practice</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-[#111719] p-6 lg:col-span-5">
            <div className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-widest text-zinc-400">
              KEY ENGINEERING TAKEAWAYS
            </div>
            <ul className="space-y-3">
              {featuredPost.takeaways.map((t) => (
                <li
                  key={t}
                  className="flex items-start gap-3 rounded-xl border border-zinc-800 bg-[#09090B] px-4 py-3 text-xs font-semibold text-zinc-200 sm:text-sm"
                >
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. FILTERABLE ARTICLE GRID */}
      <section className="border-b border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:py-24">
        <div className="mx-auto w-[min(1280px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                ALL ARTICLES
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-heading)] dark:text-white sm:text-4xl">
                Browse by engineering topic.
              </h2>
            </div>

            <div className="inline-flex flex-wrap gap-1.5 rounded-full border border-[#E4E4E2] bg-[#FAF9F7] p-1 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-3.5 py-2 font-mono text-xs font-semibold transition-colors ${
                    selectedCategory === cat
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
            {filteredPosts.map((post) => {
              const isSelected = post.id === activePostId;
              return (
                <div
                  key={post.id}
                  className={`flex flex-col justify-between rounded-2xl border p-6 transition-all ${
                    isSelected
                      ? "border-[var(--accent)] bg-[#FEF2F2]/40 shadow-sm dark:bg-red-950/20"
                      : "border-[#E4E4E2] bg-[#FAF9F7] hover:bg-white dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]"
                  }`}
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2 font-mono text-[10.5px]">
                      <span className="rounded-full border border-red-200 bg-[#FEF2F2] px-2.5 py-0.5 font-semibold uppercase text-[var(--accent)] dark:border-red-900/50 dark:bg-red-950/40">
                        {post.category}
                      </span>
                      <span className="text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                        {post.readTime}
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold tracking-tight text-[var(--text-primary)] dark:text-white">
                      {post.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                      {post.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#E4E4E2] pt-4 dark:border-[var(--border-dark)]">
                    <button
                      type="button"
                      onClick={() => {
                        setActivePostId(post.id);
                        window.scrollTo({ top: 340, behavior: "smooth" });
                      }}
                      className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)] hover:underline"
                    >
                      Read takeaways &uarr;
                    </button>
                    <Link
                      href={post.href}
                      className="font-mono text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-primary)] dark:text-[var(--text-muted-light)]"
                    >
                      Related &rarr;
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <BottomCtaSection
        bottomCta={{
          heading: "Have an architectural question for our team?",
          description:
            "Talk directly with the engineers who write these notes and ship production systems.",
          primaryCta: { label: "Talk to an engineer", href: "/contact" },
          secondaryCta: { label: "Open scope template", href: "/project-scope-template" },
        }}
      />
    </div>
  );
}

