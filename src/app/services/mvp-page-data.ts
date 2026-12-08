import { pageHref } from "@/lib/navigation/site-navigation";
import { servicesPageData } from "./service-pages-data";
import type { ServicePageData } from "./service-page.types";

export const mvpPageData: ServicePageData = {
  slug: "mvp",
  metadata: {
    title: "MVP Development Services | Sagmetic",
    description:
      "MVP development that ships something real in 6–10 weeks: fixed scope, production infrastructure, and full code ownership from commit one.",
  },
  hero: {
    badge: "First release in 6–10 weeks",
    titleSegments: [
      { text: "MVP development" },
      { text: "\n" },
      { text: "that ships something real." },
    ],
    description:
      "One workflow, taken end to end, in production, that a real user can finish without help. Narrow scope and full quality — which is the opposite of the cheap build most people get when they ask for a minimum viable product.",
    primaryCta: { label: "Scope your MVP", href: "/contact" },
    secondaryCta: { label: "How engagements work", href: "/services#engagements" },
    highlights: [
      "Fixed scope and price",
      "Production infrastructure",
      "Code yours from commit one",
    ],
    visual: servicesPageData.hero.visual,
  },
  stats: [
    {
      value: "6–10 wks",
      label: "First release",
      note: "Usable, not a demo",
    },
    {
      value: "Scoped",
      label: "Typical MVP",
      note: "Fixed scope, fixed price",
    },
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
  ],
  gridSections: [
    {
      eyebrow: "What an MVP actually is",
      heading: "A narrow product that works, not a broad one that almost does",
      description:
        "Most MVPs fail for the same reason: someone treated minimum as a synonym for unfinished instead of a synonym for focused.",
      columns: 4,
      items: [
        {
          title: "Minimum means narrow, not unfinished",
          description:
            "Cut entire workflows, not the error handling inside the one workflow you kept. A half-built onboarding flow or a checkout without edge-case handling teaches you nothing about whether users want the product.",
        },
        {
          title: "Viable means someone would pay",
          description:
            "Or switch from a spreadsheet, or put real data in it. If a friendly beta user would bounce on day two because the core loop feels fragile, the release is a prototype, not an MVP.",
        },
        {
          title: "It is production software",
          description:
            "Auth, database migrations, automated deploys, error tracking, and backups belong in v1. Rebuilding the foundation right after you find initial traction burns the momentum you just earned.",
        },
        {
          title: "It is designed to be thrown away in part",
          description:
            "You should be able to delete or rewrite an unvalidated module without untangling the entire system. Clean module boundaries cost less than an architecture rewrite six months later.",
        },
      ],
    },
    {
      eyebrow: "Where MVPs go wrong",
      heading: "Five failure modes we are asked to rescue",
      description:
        "Most of our rescue engagements start six months after someone else built the first version.",
      columns: 3,
      fillerVariant: "grid",
      items: [
        {
          title: "Minimum got confused with cheap",
          description:
            "A bargain build skips tests, types, and clean data modeling. Adding the second feature takes three times longer than the first because every change breaks something nearby.",
        },
        {
          title: "It was built for the investor, not the user",
          description:
            "Twenty screens of polished mockups backed by hardcoded states look fine in a pitch deck and fall apart the moment an actual customer creates an account.",
        },
        {
          title: "No decision was defined before launch",
          description:
            "Without a clear hypothesis — retention, activation, or willingness to pay — teams keep adding features after launch instead of learning from the first cohort.",
        },
        {
          title: "The prototype became the product",
          description:
            "No-code or throwaway scripts validated demand, then stayed in production under real customer load until outages forced a full rewrite under time pressure.",
        },
        {
          title: "Scaling was designed for on day one",
          description:
            "Premature microservices, multi-region replication, and custom event buses eat the budget before a single paying user signs in.",
        },
      ],
    },
  ],
  prePricingTable: {
    eyebrow: "Scoping",
    heading: "How we decide what goes in and what waits",
    description:
      "Every MVP starts with a short written scoping phase before a line of application code is written.",
    headers: ["Step", "What happens"],
    rows: [
      [
        "1 · One user, one job",
        "We name the primary user and the single workflow that justifies the product existing. Everything serving a secondary persona waits for v1.1.",
      ],
      [
        "2 · The path to value",
        "We trace the shortest path from first visit to completed outcome, removing every optional setting, dashboard widget, and edge-case preference.",
      ],
      [
        "3 · What must be real",
        "We separate what must be automated in production from what can stay manual behind the scenes for the first twenty customers.",
      ],
      [
        "4 · The measurement",
        "We define the few events and metrics that tell you within four weeks of launch whether to double down, pivot the workflow, or stop.",
      ],
    ],
    footnote:
      "This is discovery, it takes two to four weeks, and the document is yours whether or not you continue building with us.",
  },
  comparisonTable: {
    eyebrow: "What it costs",
    heading: "MVP development cost, without a discovery call first",
    description:
      "Most MVPs fall into one of four shapes depending on how much of the workflow and infrastructure needs to be real on day one.",
    headers: ["Engagement", "Typical range", "Timeline", "What it buys"],
    rows: [
      [
        "Discovery only",
        "Scoped per engagement",
        "2 – 4 weeks",
        "Written architecture, clickable flow validation, data model, and a fixed-price build proposal you can take anywhere.",
      ],
      [
        "Lean MVP",
        "Scoped per engagement",
        "6 – 8 weeks",
        "One core workflow in production with auth, billing or gating, monitoring, and automated deploys.",
      ],
      [
        "Funded MVP",
        "Scoped per engagement",
        "8 – 10 weeks",
        "Core product plus external integrations, role permissions, onboarding polish, and analytics instrumentation.",
      ],
      [
        "MVP to v1",
        "Scoped per engagement",
        "3 – 6 months",
        "Post-launch iteration, hardening, customer-requested workflows, and handoff to your growing team.",
      ],
    ],
    footnote:
      "Exact pricing depends on integrations, compliance requirements, and how much design system work is already complete.",
  },
  timeline: {
    eyebrow: "How the build runs",
    heading: "Ten weeks you can audit",
    description:
      "Weekly demos on a staging URL from week three onward, with every pull request reviewed in your repository.",
    phases: servicesPageData.timeline!.phases,
  },
  textGridTop: {
    eyebrow: "What you actually get",
    heading: "Everything a first release needs, and nothing it does not",
    columns: 3,
    items: [
      {
        title: "Built in",
        description:
          "Authentication, role checks, relational data modeling, structured logging, error tracking, and automated CI/CD deploys to production.",
      },
      {
        title: "Built in",
        description:
          "A dedicated staging environment, core analytics events, and automated tests covering the critical user workflow.",
      },
      {
        title: "Deliberately deferred",
        description:
          "Multi-region failover, distributed caching layers, and microservice splits that solve traffic problems you do not have yet.",
      },
      {
        title: "Deliberately deferred",
        description:
          "Exhaustive admin portals, custom report builders, and self-serve white-labeling before your first customers ask for them.",
      },
      {
        title: "Chosen for boredom",
        description:
          "Proven stacks — React, Next.js, Rails, Django, Postgres, and Terraform — so hiring your next engineer is straightforward.",
      },
      {
        title: "Chosen for your team",
        description:
          "If you already have engineers or a preferred language, we match your stack so handoff requires zero rewrites.",
      },
    ],
    footnote:
      "Every deliverable lives in your GitHub organization and cloud account from day one.",
  },
  relatedGrid: {
    eyebrow: "Related",
    heading: "Related services",
    columns: 3,
    items: [
      {
        title: "Building a client's product as an agency",
        description:
          "Quiet white-label engineering capacity when your agency sells the engagement and needs senior delivery behind the scenes.",
        linkLabel: "White-label development",
        href: pageHref("White-Label Development"),
      },
      {
        title: "Architecture review before you commit",
        description:
          "Validate data models, stack choices, and build vs. buy decisions before locking in a multi-month roadmap.",
        linkLabel: "Technology architecture",
        href: pageHref("Technology Architecture"),
      },
      {
        title: "SaaS product development",
        description:
          "Multi-tenant isolation, Stripe Billing, usage metering, and role-based access control built for recurring revenue.",
        linkLabel: "SaaS development",
        href: pageHref("SaaS Product Development"),
      },
    ],
  },
  faq: {
    eyebrow: "Questions",
    heading: "Buying MVP development",
    description:
      "Direct answers on scope, ownership, stack choices, and what happens after launch.",
    defaultOpenIndex: 0,
    items: [
      {
        question: "How narrow does an MVP really need to be?",
        paragraphs: [
          "Narrow enough that one type of user can complete one valuable job from start to finish in six to ten weeks without workarounds. Everything else waits until real users confirm that the core loop works.",
        ],
      },
      {
        question: "Do we own the code, infrastructure, and design files?",
        paragraphs: [
          "Yes, from commit one. We work inside your GitHub repository and deploy into your cloud account, so there is no IP transfer step at the end.",
        ],
      },
      {
        question: "Can we start with discovery before committing to the full build?",
        paragraphs: [
          "Yes. A two-to-four-week discovery engagement produces a concrete specification, architecture plan, and fixed-scope build quote that you own regardless of who builds it.",
        ],
      },
      {
        question: "Will we have to throw the MVP away to scale?",
        paragraphs: [
          "No. You may replace or simplify specific product experiments, which is healthy, but the underlying auth, database schema, deployment pipeline, and test suite are production grade.",
        ],
      },
      {
        question: "What if we already have designs or a partial codebase?",
        paragraphs: [
          "We audit what exists during scoping, keep everything that is solid, and focus build weeks only on the missing engineering work.",
        ],
      },
      {
        question: "What happens after the first release ships?",
        paragraphs: [
          "You can transition cleanly to your in-house team with full documentation, or keep us on a smaller cadence for v1 iteration and production support.",
        ],
      },
    ],
  },
  bottomCta: {
    heading: "Not sure the idea is ready to build?",
    description:
      "Bring the workflow you want to validate. We will help you cut it down to a first release worth shipping.",
    primaryCta: { label: "Request a scoping call", href: "/contact" },
    secondaryCta: { label: "See every service", href: "/services" },
  },
};
