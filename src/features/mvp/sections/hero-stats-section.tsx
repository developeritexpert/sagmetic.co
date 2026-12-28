import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import {
  InteractivePipelineHero,
  type InteractivePipelineHeroConfig,
} from "@/components/services/interactive-pipeline-hero";
import type { ServicePageData } from "@/components/services/service-page.types";

const heroConfig: InteractivePipelineHeroConfig = {
  eyebrow: "First release in 6–10 weeks",
  titlePrefix: "MVP development that ships ",
  titleHighlight: "something real",
  description:
    "One workflow, taken end to end, in production, that a real user can finish without help. Narrow scope and full quality — which is the opposite of the cheap build most people get when they ask for a minimum viable product.",
  primaryCta: { label: "Scope your MVP", href: "/contact?topic=mvp" },
  secondaryCta: { label: "How engagements work", href: "/services#engagements" },
  highlights: [
    "Fixed scope and price",
    "Production infrastructure",
    "Code yours from commit one",
  ],
  heroImage: {
    src: "/by-company-size/mvps.webp",
    alt: "MVP sprint delivery and production launch workflow",
  },
  heroVariant: "editorial",
  visualizerTitle: "mvp-launch-pipeline.ts",
  visualizerStatus: "v1.0 Ready",
  blueprintTag: "Startups & MVPs",
  simulateLabel: "Run Launch Trace",
  telemetry: [
    { label: "First Release", value: "6–10 wks", accent: true },
    { label: "Core Loop", value: "1 End-to-End" },
    { label: "Infra", value: "Prod CI/CD" },
    { label: "Ownership", value: "100% Yours" },
  ],
  flowNodes: [
    {
      title: "01. Workflow Spec & Cut List",
      subtitle: "Lock the single core user loop and defer non-essential features",
      badge: "Week 1",
    },
    {
      title: "02. Schema, Auth & Core API",
      subtitle: "Postgres migrations, RBAC, Stripe billing & type-safe endpoints",
      badge: "Weeks 2–4",
    },
    {
      title: "03. End-to-End UI & Edge Cases",
      subtitle: "Responsive flows, empty states, error handling & E2E tests",
      badge: "Weeks 5–7",
    },
    {
      title: "04. Production Deploy & Handoff",
      subtitle: "Monitoring, backups, runbooks & your GitHub repo ownership",
      badge: "Weeks 8–10",
    },
  ],
  consoleIdle: "// Click 'Run Launch Trace' to step through the 6–10 week MVP build.",
  consoleActive: [
    "[week 1] scope locked: 1 core workflow, 12 deferred items documented",
    "[week 3] postgres schema + auth + stripe webhook handlers verified",
    "[week 6] playwright e2e suite passing on staging preview environment",
    "[week 8] production deployed — 100% repo & cloud ownership transferred",
  ],
};

const stats: ServicePageData["stats"] = [
  { value: "6–10 wks", label: "First release", note: "Usable, not a demo" },
  { value: "Scoped", label: "Typical MVP", note: "Fixed scope, fixed price" },
  {
    value: "1",
    label: "Workflow done properly",
    note: "Not five done partially",
  },
  {
    value: "100%",
    label: "Code yours at launch",
    note: "From the first commit",
  },
];

export function MvpHeroStatsSection() {
  return (
    <>
      <InteractivePipelineHero config={heroConfig} />
      <ServiceStatsBar stats={stats} />
    </>
  );
}
