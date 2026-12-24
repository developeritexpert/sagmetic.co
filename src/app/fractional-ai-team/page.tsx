import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import {
  AiBuildPageSections,
  type AiBuildPageConfig,
} from "@/features/ai-ml/ai-build-page-sections";

export const metadata: Metadata = {
  title: "Fractional AI Team | Sagmetic Infotech",
  description:
    "Embed a senior AI & full-stack engineering pod into your team—shipping LLM features, agents, and rapid builds without full-time hiring overhead.",
};

const CONFIG: AiBuildPageConfig = {
  badge: "Fractional AI Team · Embedded Senior Pod",
  titleBefore: "Your embedded",
  titleAccent: "fractional AI engineering",
  titleAfter: " team.",
  subtitle:
    "Skip 6-month AI recruiting cycles. Plug in a senior pod of AI engineers, full-stack builders, and architects who ship weekly in your Slack and GitHub.",
  primaryCta: { label: "Book a Fractional Pod →", href: "/contact?topic=fractional-ai-team" },
  secondaryCta: { label: "See How Pods Operate", href: "#how-it-works" },
  trustItems: [
    "Start in 5 business days",
    "Senior AI & full-stack pod",
    "Weekly shipped PRs",
    "Flexible monthly cadence",
  ],
  stats: [
    { value: "5d", label: "Onboarding", note: "In your Slack & GitHub" },
    { value: "100%", label: "Senior engineers", note: "Zero junior handoffs" },
    { value: "2–3x", label: "Feature velocity", note: "AI-accelerated sprints" },
    { value: "0", label: "Recruiting fees", note: "Scale up or pause anytime" },
  ],
  philosophy: {
    eyebrow: "01 / EMBEDDED AI CAPACITY",
    heading: "Senior AI execution without full-time payroll lock-in.",
    body: "Building reliable AI products requires more than prompt tinkering—it takes retrieval pipelines, eval harnesses, latency tuning, and clean product UI. Our fractional pod brings all of those disciplines together on day one.",
    calloutTitle: "NATIVE TO YOUR WORKFLOW",
    calloutBody:
      "We join your standups, work in your Linear/Jira and GitHub, and ship reviewed pull requests alongside your existing engineers.",
  },
  inspector: {
    eyebrow: "02 / WEEKLY POD OUTPUT",
    heading: "Production AI features shipped every sprint.",
    description:
      "From RAG pipelines and eval suites to customer-facing copilot UI, we own features end to end.",
    tabs: [
      {
        id: "evals",
        label: "LLM Evals",
        file: "evals/rag-accuracy.ts",
        status: "CI Gate · 96.4% Groundedness",
        checks: [
          "Automated regression evals on every prompt change",
          "Citation accuracy & hallucination checks",
          "Latency and token-budget assertions",
        ],
        lines: [
          "export const ragEval = defineEval({",
          "  dataset: 'prod-support-golden-100',",
          "  metrics: ['faithfulness', 'contextPrecision', 'p95LatencyMs'],",
          "  thresholds: { faithfulness: 0.94, p95LatencyMs: 1200 },",
          "});",
        ],
      },
      {
        id: "agent",
        label: "Tool Calling",
        file: "src/agents/crm-sync.ts",
        status: "Audited · Guardrailed Tools",
        checks: [
          "Strict Zod schemas for every agent tool",
          "Human-in-the-loop approval for destructive actions",
          "Full OpenTelemetry trace logging",
        ],
        lines: [
          "const updateDeal = tool({",
          "  description: 'Update CRM stage after verified call summary',",
          "  parameters: z.object({ dealId: z.string(), stage: DealStageEnum }),",
          "  execute: async ({ dealId, stage }) => crm.updateStage(dealId, stage),",
          "});",
        ],
      },
    ],
  },
  deliverablesHeading: "What your fractional AI pod owns.",
  deliverables: [
    { tag: "AI PRODUCT", title: "Copilots & Agents", desc: "End-to-end LLM features, tool calling, streaming UI, and guardrails." },
    { tag: "RETRIEVAL", title: "RAG & Vector Pipelines", desc: "Chunking, hybrid search, reranking, and citation verification." },
    { tag: "EVALS", title: "Automated Eval Suites", desc: "Golden datasets and CI gates so prompt/model updates never regress." },
    { tag: "FULL STACK", title: "Next.js & API Integration", desc: "Frontend polish, auth, billing, and background worker queues." },
    { tag: "FINOPS", title: "Model Routing & Caching", desc: "Cut inference spend with prompt caching and smart model tiering." },
    { tag: "ADVISORY", title: "CTO & Team Enablement", desc: "Architecture reviews, build-vs-buy guidance, and internal upskilling." },
  ],
  steps: [
    { num: "01", title: "Pod Alignment", desc: "Match your roadmap with a dedicated AI + full-stack engineering pod." },
    { num: "02", title: "Repo & Stack Setup", desc: "Connect to your GitHub, cloud, and issue tracker within 48 hours." },
    { num: "03", title: "Weekly Shipped PRs", desc: "Deliver tested features, evals, and demos every single week." },
    { num: "04", title: "Metric-Driven Tuning", desc: "Continuously improve accuracy, latency, and token unit economics." },
    { num: "05", title: "Flexible Scale", desc: "Expand capacity for big launches or transition cleanly to your hires." },
  ],
  faqs: [
    {
      question: "How quickly can a fractional AI team start?",
      paragraphs: [
        "Usually within 5 business days of kickoff. We align on your stack, join your Slack/GitHub, and ship our first PR in week one.",
      ],
    },
    {
      question: "Can we pause or adjust capacity month to month?",
      paragraphs: [
        "Yes. Our fractional pods run on transparent monthly sprints with no long-term lock-in or recruiting buyout fees.",
      ],
    },
  ],
  bottomCta: {
    heading: "Need senior AI engineers shipping this month?",
    description:
      "Tell us about your roadmap and current team—we will propose a right-sized fractional pod within 24 hours.",
    primaryCta: { label: "Book a Fractional Pod", href: "/contact?topic=fractional-ai-team" },
    secondaryCta: { label: "Explore Vibe Coding", href: "/vibe-coding" },
  },
};

export default function FractionalAiTeamPage() {
  return (
    <SitePageShell>
      <AiBuildPageSections config={CONFIG} />
    </SitePageShell>
  );
}
