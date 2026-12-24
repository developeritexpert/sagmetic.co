import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import {
  AiBuildPageSections,
  type AiBuildPageConfig,
} from "@/features/ai-ml/ai-build-page-sections";

export const metadata: Metadata = {
  title: "Code Review & Cleanup | Sagmetic Infotech",
  description:
    "Refine, secure, and strengthen AI-generated or fast-grown codebases—fixing security holes, TypeScript debt, and performance bottlenecks.",
};

const CONFIG: AiBuildPageConfig = {
  badge: "Code Review & Cleanup · Rescue & Hardening",
  titleBefore: "Refine and strengthen your",
  titleAccent: "AI-built codebase",
  titleAfter: ".",
  subtitle:
    "Built fast with Cursor, Lovable, Bolt, or contractors—and now hitting bugs, slow queries, or security worries? We audit, refactor, and harden it for production.",
  primaryCta: { label: "Request a Code Audit →", href: "/contact?topic=code-review-cleanup" },
  secondaryCta: { label: "See What We Fix", href: "#how-it-works" },
  trustItems: [
    "Security & auth audit",
    "Zero-downtime refactor",
    "Performance & query tuning",
    "Test & CI coverage",
  ],
  stats: [
    { value: "48h", label: "Audit turnaround", note: "Prioritized risk report" },
    { value: "100%", label: "Type-safe", note: "Eliminate strict TS gaps" },
    { value: "3–5x", label: "Faster queries", note: "Fix N+1 & missing indexes" },
    { value: "0", label: "Exposed secrets", note: "Hardened auth & RLS" },
  ],
  philosophy: {
    eyebrow: "01 / RESCUE WITHOUT REWRITING",
    heading: "You don't need to throw away your codebase to make it safe.",
    body: "AI coding tools and rushed sprints often leave behind duplicated logic, client-side auth bypasses, unindexed queries, and brittle state. We systematically stabilize what works and surgically refactor what doesn't.",
    calloutTitle: "SURGICAL HARDENING",
    calloutBody:
      "We fix critical security and data-integrity issues first, then clean up module boundaries and add automated tests so new features stop breaking old ones.",
  },
  inspector: {
    eyebrow: "02 / BEFORE & AFTER",
    heading: "Typical fixes we ship in week one.",
    description:
      "See how we replace fragile AI-generated patterns with production-safe TypeScript and server enforcement.",
    tabs: [
      {
        id: "security",
        label: "Auth Hardening",
        file: "src/app/api/admin/users/route.ts",
        status: "Fixed · Server Role Check Enforced",
        checks: [
          "Moved authorization from client UI to API route",
          "Removed leaked admin service keys from bundle",
          "Added strict session & role verification",
        ],
        lines: [
          "- export async function DELETE(req: Request) {",
          "-   const { userId } = await req.json();",
          "+ export async function DELETE(req: Request) {",
          "+   const admin = await requireAdminSession(req);",
          "+   const { userId } = DeleteUserSchema.parse(await req.json());",
          "    await db.users.delete({ where: { id: userId, orgId: admin.orgId } });",
        ],
      },
      {
        id: "perf",
        label: "N+1 Query Fix",
        file: "src/lib/queries/projects.ts",
        status: "Fixed · 42 Queries → 1 Join",
        checks: [
          "Replaced loop-inside-fetch with single batched query",
          "Added composite database index",
          "Cut endpoint p95 latency from 1.4s to 38ms",
        ],
        lines: [
          "- for (const p of projects) { p.owner = await db.users.findUnique({ where: { id: p.ownerId } }); }",
          "+ const projects = await db.projects.findMany({",
          "+   where: { orgId },",
          "+   include: { owner: { select: { id: true, name: true } } },",
          "+ });",
        ],
      },
    ],
  },
  deliverablesHeading: "What our cleanup sprint delivers.",
  deliverables: [
    { tag: "SECURITY", title: "Auth & RLS Audit", desc: "Close privilege escalation, exposed keys, and missing input validation." },
    { tag: "PERFORMANCE", title: "Query & Bundle Tuning", desc: "Fix N+1 database loops, heavy client bundles, and memory leaks." },
    { tag: "TYPES", title: "Strict TypeScript Cleanup", desc: "Eliminate `any` casts, silent runtime crashes, and broken build flags." },
    { tag: "STRUCTURE", title: "Modular Refactoring", desc: "Split 1,000-line AI files into clean, reusable components and services." },
    { tag: "TESTING", title: "Regression Test Suite", desc: "Add Playwright/Vitest coverage around checkout, auth, and core flows." },
    { tag: "CI/CD", title: "Automated Merge Gates", desc: "Wire GitHub Actions so bad code never reaches production again." },
  ],
  steps: [
    { num: "01", title: "48h Repo Audit", desc: "Full security, architecture, and performance scan with severity ranking." },
    { num: "02", title: "Critical Patching", desc: "Immediately lock down auth, secrets, and data-loss risks." },
    { num: "03", title: "Modular Cleanup", desc: "Refactor core hot paths and database queries without breaking UX." },
    { num: "04", title: "Test & CI Setup", desc: "Add automated checks and clean staging/prod deployment pipelines." },
    { num: "05", title: "Clean Handover", desc: "Walk your team through the fixes and roadmap for future velocity." },
  ],
  faqs: [
    {
      question: "Can you fix an app generated in Lovable, Bolt, Replit, or Cursor?",
      paragraphs: [
        "Yes—that is one of our most common engagements. We export the repo to GitHub, audit auth/database/API layers, and refactor it into a clean, scalable codebase.",
      ],
    },
    {
      question: "Will our live users experience downtime during cleanup?",
      paragraphs: [
        "No. All refactoring happens on feature branches with staging previews and backward-compatible database migrations.",
      ],
    },
  ],
  bottomCta: {
    heading: "Need senior eyes on your codebase?",
    description:
      "Share repo access or a brief overview—we will deliver a clear audit and cleanup plan within 48 hours.",
    primaryCta: { label: "Request a Code Audit", href: "/contact?topic=code-review-cleanup" },
    secondaryCta: { label: "Explore Vibe Coding", href: "/vibe-coding" },
  },
};

export default function CodeReviewCleanupPage() {
  return (
    <SitePageShell>
      <AiBuildPageSections config={CONFIG} />
    </SitePageShell>
  );
}
