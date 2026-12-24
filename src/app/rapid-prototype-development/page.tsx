import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import {
  AiBuildPageSections,
  type AiBuildPageConfig,
} from "@/features/ai-ml/ai-build-page-sections";

export const metadata: Metadata = {
  title: "Rapid Prototype Development | Sagmetic Infotech",
  description:
    "Test product ideas with working, full-stack prototypes built in days—wired to real data, auth, and AI workflows.",
};

const CONFIG: AiBuildPageConfig = {
  badge: "Rapid Prototyping · Working Software in Days",
  titleBefore: "Test real ideas with",
  titleAccent: "working prototypes",
  titleAfter: ".",
  subtitle:
    "Skip static Figma click-throughs. We build functional, deployed web and AI prototypes in 5–10 days so you can validate with real users and investors.",
  primaryCta: { label: "Start a Prototype Sprint →", href: "/contact?topic=rapid-prototyping" },
  secondaryCta: { label: "See Prototype Gates", href: "#how-it-works" },
  trustItems: [
    "5–10 day delivery",
    "Live staging URL",
    "Real APIs & database",
    "Extensible codebase",
  ],
  stats: [
    { value: "5–10d", label: "Prototype sprint", note: "Deployed to live URL" },
    { value: "100%", label: "Real code", note: "Next.js + TypeScript" },
    { value: "3x", label: "Faster validation", note: "User & investor testing" },
    { value: "0", label: "Throwaway rebuilds", note: "Clean extensible foundation" },
  ],
  philosophy: {
    eyebrow: "01 / WHY WORKING PROTOTYPES WIN",
    heading: "Users react differently to real software than slide decks.",
    body: "Static mockups hide UX friction, latency, and data edge cases. By pairing AI-assisted scaffolding with senior product engineers, we put an interactive, data-backed application in your users' hands in under two weeks.",
    calloutTitle: "BUILT TO EVOLVE",
    calloutBody:
      "Unlike no-code throwaways, every prototype we ship is written in clean Next.js, TypeScript, and PostgreSQL—ready to graduate directly into your production MVP.",
  },
  inspector: {
    eyebrow: "02 / PROTOTYPE QUALITY",
    heading: "Fast to build, clean enough to keep.",
    description:
      "Even in a 5-day sprint, we enforce typed APIs, clean state boundaries, and real database persistence.",
    tabs: [
      {
        id: "flow",
        label: "Interactive Flow",
        file: "src/app/prototype/actions.ts",
        status: "Live · End-to-End Wired",
        checks: [
          "Real database persistence from day one",
          "Optimistic UI updates & loading states",
          "Shareable staging link for stakeholder testing",
        ],
        lines: [
          "'use server';",
          "export async function submitBrief(input: BriefInput) {",
          "  const parsed = BriefSchema.parse(input);",
          "  const record = await db.prototypes.create({ data: parsed });",
          "  return { id: record.id, status: 'ready' };",
          "}",
        ],
      },
      {
        id: "ai",
        label: "AI Sandbox",
        file: "src/lib/ai/eval-preview.ts",
        status: "Streaming · Latency Logged",
        checks: [
          "Real LLM streaming responses, not mocked JSON",
          "Prompt versioning & token cost telemetry",
          "Fallback handling for rate limits",
        ],
        lines: [
          "export async function streamDemo(prompt: string) {",
          "  return streamText({",
          "    model: openai('gpt-4o-mini'),",
          "    system: 'Concise domain assistant.',",
          "    prompt,",
          "  });",
          "}",
        ],
      },
    ],
  },
  deliverablesHeading: "What we prototype in 1–2 weeks.",
  deliverables: [
    { tag: "SAAS", title: "Interactive SaaS Flows", desc: "Core onboarding, dashboards, and billing flows wired to real auth and Postgres." },
    { tag: "AI", title: "AI & Agent Demos", desc: "Live RAG, document extraction, or copilot prototypes tested on your real files." },
    { tag: "PORTAL", title: "Client & Partner Portals", desc: "Role-based portals you can demo to enterprise buyers before full rollout." },
    { tag: "MOBILE", title: "Cross-Platform Previews", desc: "Expo / React Native or responsive PWA prototypes testable on real devices." },
    { tag: "INTERNAL", title: "Workflow Automations", desc: "Working internal tools connecting Slack, CRM, and databases in days." },
    { tag: "INVESTOR", title: "Fundraising Buildouts", desc: "Polished, live product demos that prove execution velocity to seed investors." },
  ],
  steps: [
    { num: "01", title: "48h Scope Lock", desc: "Narrow down to the 1–2 core user journeys that prove your hypothesis." },
    { num: "02", title: "UI & Data Scaffold", desc: "Set up clean Next.js routes, Tailwind tokens, and Postgres schema." },
    { num: "03", title: "Daily Staging Drops", desc: "Test clickable progress on a live URL every 48 hours." },
    { num: "04", title: "User Test Ready", desc: "Polish edge states, error handling, and analytics tracking." },
    { num: "05", title: "Scale or Pivot", desc: "Hand over the clean Git repo or transition straight into MVP buildout." },
  ],
  faqs: [
    {
      question: "How fast can we have a working prototype in hand?",
      paragraphs: [
        "Most focused prototypes ship to a live staging URL within 5 to 10 business days, depending on third-party API or AI integration complexity.",
      ],
    },
    {
      question: "Do we have to throw the prototype away when we build the real product?",
      paragraphs: [
        "No. Because we build on clean TypeScript, Next.js, and PostgreSQL/Supabase, the prototype becomes the foundation of your production MVP.",
      ],
    },
  ],
  bottomCta: {
    heading: "Ready to test your idea with real users?",
    description:
      "Share your concept and target validation date—we will scope a fixed-timeline prototype sprint within 24 hours.",
    primaryCta: { label: "Start a Prototype Sprint", href: "/contact?topic=rapid-prototyping" },
    secondaryCta: { label: "Explore Vibe Coding", href: "/vibe-coding" },
  },
};

export default function RapidPrototypeDevelopmentPage() {
  return (
    <SitePageShell>
      <AiBuildPageSections config={CONFIG} />
    </SitePageShell>
  );
}
