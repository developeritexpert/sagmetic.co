import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import {
  AiBuildPageSections,
  type AiBuildPageConfig,
} from "@/features/ai-ml/ai-build-page-sections";

export const metadata: Metadata = {
  title: "Concept to Code | Sagmetic Infotech",
  description:
    "Move from rough idea, deck, or Figma screens to a deployed, production-ready software product with senior engineers.",
};

const CONFIG: AiBuildPageConfig = {
  badge: "Concept to Code · Idea to Deployed Product",
  titleBefore: "Move from rough idea to",
  titleAccent: "production code",
  titleAfter: ".",
  subtitle:
    "Bring a napkin sketch, PRD, or Figma file. Our senior engineers and AI-accelerated workflows turn concepts into shipped, scalable products.",
  primaryCta: { label: "Take My Concept to Code →", href: "/contact?topic=concept-to-code" },
  secondaryCta: { label: "Inspect Architecture", href: "#how-it-works" },
  trustItems: [
    "PRD & architecture included",
    "Full-stack Next.js & APIs",
    "Auth, billing & CI/CD",
    "100% IP ownership",
  ],
  stats: [
    { value: "2–4w", label: "Concept to launch", note: "Production-grade v1" },
    { value: "100%", label: "End-to-end", note: "Design, DB, API, Deploy" },
    { value: "0", label: "Handoff friction", note: "Single accountable team" },
    { value: "30d", label: "Launch support", note: "Post-release warranty" },
  ],
  philosophy: {
    eyebrow: "01 / CLOSING THE IDEA-TO-LAUNCH GAP",
    heading: "Great ideas stall between wireframes and production.",
    body: "Hiring three separate freelancers for UI, backend, and DevOps burns months. We combine product architecture, AI-assisted implementation, and senior engineering review into one cohesive sprint.",
    calloutTitle: "PRODUCTION FROM DAY ONE",
    calloutBody:
      "Every v1 ships with real authentication, Stripe/billing hooks, database migrations, error monitoring, and automated deployment pipelines.",
  },
  inspector: {
    eyebrow: "02 / CLEAN PRODUCT ARCHITECTURE",
    heading: "Structured codebases built for your next 10 features.",
    description:
      "We turn product specs into clean domain modules, typed API contracts, and reusable UI primitives.",
    tabs: [
      {
        id: "domain",
        label: "Domain Schema",
        file: "prisma/schema.prisma",
        status: "Validated · Multi-Tenant Ready",
        checks: [
          "Normalized relational tables & foreign keys",
          "Indexed query paths for core screens",
          "Automated migration history in Git",
        ],
        lines: [
          "model Workspace {",
          "  id        String   @id @default(cuid())",
          "  slug      String   @unique",
          "  members   Member[]",
          "  projects  Project[]",
          "  createdAt DateTime @default(now())",
          "}",
        ],
      },
      {
        id: "deploy",
        label: "CI/CD Pipeline",
        file: ".github/workflows/deploy.yml",
        status: "Automated · Zero-Downtime",
        checks: [
          "Typecheck & lint gate on every PR",
          "Preview deployments for stakeholder review",
          "Production release on main merge",
        ],
        lines: [
          "jobs:",
          "  verify-and-ship:",
          "    runs-on: ubuntu-latest",
          "    steps:",
          "      - run: npm ci",
          "      - run: npx tsc --noEmit && npm run build",
        ],
      },
    ],
  },
  deliverablesHeading: "Everything needed to go live.",
  deliverables: [
    { tag: "BLUEPRINT", title: "Technical Spec & Data Model", desc: "Clear system boundaries, ERDs, and API contracts before coding begins." },
    { tag: "FRONTEND", title: "Responsive Web App", desc: "Accessible, fast Next.js & Tailwind UI built from your brand or Figma." },
    { tag: "BACKEND", title: "APIs, Auth & Billing", desc: "Secure endpoints, RBAC permissions, webhooks, and Stripe subscriptions." },
    { tag: "AI", title: "Embedded AI Features", desc: "Document parsing, semantic search, or agent workflows wired cleanly." },
    { tag: "CLOUD", title: "Cloud & Database Setup", desc: "Managed Postgres, Redis, storage buckets, and environment secrets." },
    { tag: "HANDOVER", title: "Docs & Repo Ownership", desc: "Clean README, architecture notes, and 100% ownership in your GitHub." },
  ],
  steps: [
    { num: "01", title: "Discovery & Spec", desc: "Distill your deck or notes into a prioritized v1 feature blueprint." },
    { num: "02", title: "UX & System Design", desc: "Align on screen flows, database schema, and third-party integrations." },
    { num: "03", title: "Core Build Sprints", desc: "Ship working vertical slices every few days to your staging URL." },
    { num: "04", title: "QA & Security Pass", desc: "Verify permissions, mobile responsiveness, and edge-case behavior." },
    { num: "05", title: "Production Launch", desc: "Go live on your custom domain with monitoring and 30-day support." },
  ],
  faqs: [
    {
      question: "What do I need to bring to get started?",
      paragraphs: [
        "A short product brief, Loom walkthrough, Figma file, or pitch deck is plenty. We run a focused kickoff to lock scope and data models within 48 hours.",
      ],
    },
    {
      question: "Can you integrate with our existing APIs or third-party tools?",
      paragraphs: [
        "Yes—we routinely connect Stripe, HubSpot, Slack, Twilio, OpenAI/Anthropic, and custom internal REST or GraphQL services.",
      ],
    },
  ],
  bottomCta: {
    heading: "Ready to turn your concept into live software?",
    description:
      "Send us your brief or Figma link—we will respond within 24 hours with a fixed-scope launch plan.",
    primaryCta: { label: "Take Concept to Code", href: "/contact?topic=concept-to-code" },
    secondaryCta: { label: "Explore Vibe Coding", href: "/vibe-coding" },
  },
};

export default function ConceptToCodePage() {
  return (
    <SitePageShell>
      <AiBuildPageSections config={CONFIG} />
    </SitePageShell>
  );
}
