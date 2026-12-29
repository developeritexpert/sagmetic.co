import type { FaqItem, ServicePageData } from "@/components/services/service-page.types";

export type CompareSlug =
  | "custom-software-vs-saas"
  | "in-house-vs-outsourced"
  | "mvp-vs-full-product"
  | "ai-vs-traditional-development";

export interface ComparePageConfig {
  slug: CompareSlug;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  titlePrefix: string;
  toggleLeftLabel: string;
  toggleRightLabel: string;
  toggleLeftShort: string;
  toggleRightShort: string;
  titleSuffix: string;
  accentLeft: string;
  accentRight: string;
  subtitle: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  trustStripText: string;
  challengeHeading: string;
  challengeBody: string;
  donutMetrics: [
    { pct: number; label: string; title: string; detail: string },
    { pct: number; label: string; title: string; detail: string },
  ];
  impactEyebrow: string;
  impactHeading: string;
  impactCards: [
    { value: string; label: string; note: string },
    { value: string; label: string; note: string },
    { value: string; label: string; note: string },
  ];
  fourPillars: [
    { title: string; description: string },
    { title: string; description: string },
    { title: string; description: string },
    { title: string; description: string },
  ];
  tableEyebrow: string;
  tableHeading: string;
  leftColHeader: string;
  rightColHeader: string;
  rows: {
    dimension: string;
    left: string;
    right: string;
  }[];
  decisionEyebrow: string;
  decisionHeading: string;
  decisionDesc: string;
  scenarios: {
    id: string;
    label: string;
    badge: string;
    title: string;
    summary: string;
    signals: string[];
  }[];
  faqs: FaqItem[];
  bottomCta: ServicePageData["bottomCta"];
}

export const COMPARE_PAGES: Record<CompareSlug, ComparePageConfig> = {
  "custom-software-vs-saas": {
    slug: "custom-software-vs-saas",
    metaTitle: "Custom Software vs. Off-the-Shelf SaaS | Sagmetic.co",
    metaDescription:
      "Compare custom software development against off-the-shelf SaaS across 3-year TCO, per-seat licensing, workflow fit, and IP ownership.",
    eyebrow: "COMPARE ARCHITECTURE",
    titlePrefix: "Custom",
    toggleLeftLabel: "BUILD",
    toggleRightLabel: "SAAS",
    toggleLeftShort: "OWN",
    toggleRightShort: "RENT",
    titleSuffix: "Software",
    accentLeft: "Built Around Your Margin.",
    accentRight: "vs. Rented Per-Seat SaaS.",
    subtitle:
      "When does paying per seat for off-the-shelf SaaS make sense—and when does custom software pay for itself in months?",
    primaryCta: { label: "Scope a custom build", href: "/contact?topic=custom-software" },
    secondaryCta: { label: "See cost comparison", href: "#compare-matrix" },
    trustStripText: "3-Year TCO Analysis • Per-Seat Economics • Zero Vendor Lock-In",
    challengeHeading: "Why duct-taped SaaS stacks quietly tax your growth.",
    challengeBody:
      "Off-the-shelf SaaS works great for commodity back-office tasks. But once your team glues together five subscriptions with Zapier and spreadsheets, per-seat fees compound and every new workflow hits a product wall.",
    donutMetrics: [
      {
        pct: 100,
        label: "100%",
        title: "IP, database & workflow ownership with custom",
        detail:
          "No forced pricing-tier jumps, deprecated features, or per-seat taxes as headcount grows.",
      },
      {
        pct: 78,
        label: "78%",
        title: "Lower 3-year TCO once teams pass ~40 seats",
        detail:
          "Replacing 3–5 overlapping SaaS tools eliminates compounding monthly subscription bills.",
      },
    ],
    impactEyebrow: "ECONOMIC REALITY",
    impactHeading: "Stop renting workarounds for your core differentiator.",
    impactCards: [
      { value: "0", label: "Per-Seat Fees", note: "Add unlimited staff & clients" },
      { value: "6–10 wks", label: "Custom v1", note: "Shipped to your cloud" },
      { value: "100%", label: "Exact Fit", note: "Built for your process" },
    ],
    fourPillars: [
      {
        title: "No per-seat licensing tax",
        description:
          "Scale from 10 to 500 internal users or external partners without your software bill multiplying.",
      },
      {
        title: "Exact workflow fit",
        description:
          "Model your real pricing rules, approvals, and edge cases instead of forcing staff into workarounds.",
      },
      {
        title: "Unified data ownership",
        description:
          "Keep customer, billing, and operational records in your own Postgres warehouse—never siloed.",
      },
      {
        title: "Competitive moat",
        description:
          "Proprietary software becomes an asset on your balance sheet rather than a recurring expense.",
      },
    ],
    tableEyebrow: "SIDE-BY-SIDE COMPARISON",
    tableHeading: "Custom Software vs. Off-the-Shelf SaaS.",
    leftColHeader: "Off-the-Shelf SaaS",
    rightColHeader: "Custom Software (Sagmetic.co)",
    rows: [
      {
        dimension: "Upfront cost",
        left: "Low initial setup, monthly per-seat fee",
        right: "Fixed-scope build investment",
      },
      {
        dimension: "3–5 year total cost",
        left: "Compounds with seats, tiers & add-ons",
        right: "Flat cloud hosting + optional updates",
      },
      {
        dimension: "Workflow & edge-case fit",
        left: "Rigid; requires spreadsheets & Zapier",
        right: "100% tailored to your exact operations",
      },
      {
        dimension: "Data & IP ownership",
        left: "Rented; subject to vendor roadmap",
        right: "100% yours from the first commit",
      },
      {
        dimension: "Time to launch",
        left: "Days (if commodity)",
        right: "4–10 weeks for focused v1",
      },
    ],
    decisionEyebrow: "DECISION FRAMEWORK",
    decisionHeading: "Which path fits your stage right now?",
    decisionDesc:
      "We tell clients to buy SaaS whenever it solves 90% of a commodity problem—and build custom where it drives margin or differentiation.",
    scenarios: [
      {
        id: "custom",
        label: "Choose Custom Software",
        badge: "Core Differentiator",
        title: "When your workflow is your competitive advantage",
        summary:
          "Build custom when off-the-shelf tools force manual re-entry, charge steep per-seat fees, or block client-facing portals.",
        signals: [
          "Paying for 4+ disconnected SaaS tools plus spreadsheets",
          "Need a branded client portal or proprietary pricing engine",
          "Adding 30+ staff, contractors, or partner logins",
        ],
      },
      {
        id: "saas",
        label: "Buy Off-the-Shelf SaaS",
        badge: "Commodity Ops",
        title: "When the problem is standard across every company",
        summary:
          "Use proven SaaS for commodity functions like payroll, email marketing, or basic accounting—and integrate cleanly via API.",
        signals: [
          "Standard HR, payroll, or general ledger accounting",
          "Under 15 users with zero custom approval rules",
          "Need a working tool by tomorrow afternoon",
        ],
      },
      {
        id: "hybrid",
        label: "Hybrid (Custom + SaaS)",
        badge: "Best of Both",
        title: "Custom core app wired into best-in-class APIs",
        summary:
          "Keep Stripe, QuickBooks, or HubSpot for what they do best while building a lean custom portal or ops layer on top.",
        signals: [
          "Want custom UX without rebuilding payment rails or accounting",
          "Need one unified dashboard across multiple SaaS backends",
          "Fastest 4–8 week ROI with zero vendor lock-in",
        ],
      },
    ],
    faqs: [
      {
        question: "Can we start with SaaS and migrate to custom later?",
        paragraphs: [
          "Yes. Many clients start on Airtable, HubSpot, or spreadsheets and bring us in once manual volume or per-seat costs cross the tipping point.",
        ],
      },
      {
        question: "Who maintains custom software after launch?",
        paragraphs: [
          "You own the full repo and cloud account. Your internal team can take over directly, or we can stay on a lightweight support plan.",
        ],
      },
    ],
    bottomCta: {
      heading: "Not sure whether to build or buy?",
      description:
        "Walk us through your current tool stack. We will give you an honest build-vs-buy breakdown in 30 minutes.",
      primaryCta: { label: "Get an honest assessment", href: "/contact?topic=custom-software" },
      secondaryCta: { label: "Explore services", href: "/services" },
    },
  },

  "in-house-vs-outsourced": {
    slug: "in-house-vs-outsourced",
    metaTitle: "In-House vs. Outsourced Engineering Teams | Sagmetic.co",
    metaDescription:
      "Compare hiring an in-house engineering team against outsourcing or embedding a senior pod across ramp time, burn rate, and code quality.",
    eyebrow: "COMPARE TEAM MODELS",
    titlePrefix: "In-House",
    toggleLeftLabel: "POD",
    toggleRightLabel: "HIRE",
    toggleLeftShort: "2w",
    toggleRightShort: "4m",
    titleSuffix: "Engineering",
    accentLeft: "vs. Dedicated Partner Pods.",
    accentRight: "vs. Slow Full-Time Recruiting.",
    subtitle:
      "Understand the real cost, ramp-up speed, and management overhead of hiring full-time engineers versus partnering with a senior engineering team.",
    primaryCta: { label: "Explore dedicated pods", href: "/dedicated-teams" },
    secondaryCta: { label: "See team comparison", href: "#compare-matrix" },
    trustStripText: "2-Week Ramp • Zero Recruiting Fees • Direct Repo Ownership",
    challengeHeading: "Recruiting a senior team from scratch takes 4–6 months.",
    challengeBody:
      "Writing job specs, screening resumes, running technical loops, and onboarding full-time hires burns quarters of runway before your first feature ships—and leaves you exposed if a key hire leaves.",
    donutMetrics: [
      {
        pct: 90,
        label: "90%",
        title: "Faster time-to-first-commit with a pre-built pod",
        detail:
          "Start shipping production code in days rather than spending 16+ weeks recruiting.",
      },
      {
        pct: 100,
        label: "100%",
        title: "Code & architecture continuity if a developer rotates",
        detail:
          "Your repo, CI/CD, and documentation stay intact—backed by an entire engineering organization.",
      },
    ],
    impactEyebrow: "SPEED & FLEXIBILITY",
    impactHeading: "Ship now, hire intentionally as you scale.",
    impactCards: [
      { value: "1–2 wks", label: "Pod Ramp-Up", note: "vs. 4–6 months hiring" },
      { value: "0", label: "Recruiter Fees", note: "No 20% placement fees" },
      { value: "100%", label: "Senior Peers", note: "10+ yr lead oversight" },
    ],
    fourPillars: [
      {
        title: "Zero recruiting overhead",
        description:
          "Skip months of sourcing, screening, and agency fees—start with vetted senior builders.",
      },
      {
        title: "Cross-functional out of the box",
        description:
          "Get backend, frontend, QA, and DevOps expertise in one cohesive pod instead of single-skill silos.",
      },
      {
        title: "Elastic ramp-up and ramp-off",
        description:
          "Scale capacity for a major launch and taper cleanly once the product stabilizes.",
      },
      {
        title: "Built for future in-house handoff",
        description:
          "We document every ADR and runbook so your eventual full-time hires onboard in days.",
      },
    ],
    tableEyebrow: "SIDE-BY-SIDE COMPARISON",
    tableHeading: "In-House Hiring vs. Sagmetic.co Engineering Pods.",
    leftColHeader: "Full-Time In-House Hiring",
    rightColHeader: "Sagmetic.co Pod / Staff Aug",
    rows: [
      {
        dimension: "Time to start shipping",
        left: "3–6 months (recruiting + onboarding)",
        right: "1–2 weeks",
      },
      {
        dimension: "Fixed payroll commitment",
        left: "Permanent salary, benefits, equity & tax",
        right: "Predictable milestone or monthly contract",
      },
      {
        dimension: "Skill breadth",
        left: "Requires hiring 4–5 separate specialists",
        right: "Full-stack, QA, AI & DevOps included",
      },
      {
        dimension: "Management burden",
        left: "High (1:1s, reviews, retention, HR)",
        right: "Low (tech lead manages sprint execution)",
      },
      {
        dimension: "IP & repo control",
        left: "100% yours",
        right: "100% yours (commits in your GitHub)",
      },
    ],
    decisionEyebrow: "DECISION FRAMEWORK",
    decisionHeading: "When to hire in-house vs. partner.",
    decisionDesc:
      "Most high-growth companies combine both: a lean internal technical lead supported by an elastic external pod.",
    scenarios: [
      {
        id: "partner",
        label: "Choose a Partner Pod",
        badge: "Speed to Market",
        title: "When you need production software this quarter",
        summary:
          "Ideal when you have a clear product roadmap, limited recruiting bandwidth, or need specialized AI/cloud skills immediately.",
        signals: [
          "Need an MVP or major release live in 6–12 weeks",
          "Don't have an internal VP of Eng to recruit & manage",
          "Want predictable fixed-scope or monthly pod pricing",
        ],
      },
      {
        id: "inhouse",
        label: "Hire In-House",
        badge: "Long-Term Core",
        title: "When you have steady, multi-year product iteration",
        summary:
          "Hire full-time once product-market fit is proven and you are ready to build a permanent engineering organization.",
        signals: [
          "Post-Series A/B with dedicated recruiting pipeline",
          "Deep proprietary R&D requiring permanent institutional memory",
          "Experienced CTO / EM already in place to lead daily",
        ],
      },
      {
        id: "hybrid",
        label: "Hybrid (Internal Lead + Pod)",
        badge: "Most Effective",
        title: "Your internal CTO/lead + our execution pod",
        summary:
          "Keep product vision and ownership inside while our senior engineers multiply your shipping velocity.",
        signals: [
          "Internal tech lead is bottlenecked by feature backlog",
          "Need parallel AI, mobile, or modernization tracks",
          "Smooth transition as you gradually hire full-time",
        ],
      },
    ],
    faqs: [
      {
        question: "Will an outsourced pod work inside our Slack and GitHub?",
        paragraphs: [
          "Yes. Our engineers work directly inside your GitHub/GitLab, Linear/Jira, and Slack with 4–6+ hours of daily US timezone overlap.",
        ],
      },
      {
        question: "Can we transition the codebase to our own hires later?",
        paragraphs: [
          "Yes—that is built into our process from day one. We write clean, tested code with architecture decision records and runbooks.",
        ],
      },
    ],
    bottomCta: {
      heading: "Need senior engineering capacity this month?",
      description:
        "Tell us what you are building and your target launch date. We will match you with the right pod or embedded engineers.",
      primaryCta: { label: "Scope a team", href: "/contact?topic=staffing" },
      secondaryCta: { label: "View dedicated teams", href: "/dedicated-teams" },
    },
  },

  "mvp-vs-full-product": {
    slug: "mvp-vs-full-product",
    metaTitle: "MVP vs. Full Product Development | Sagmetic.co",
    metaDescription:
      "Compare shipping a focused 6–10 week MVP against building a full multi-workflow product upfront—scope, risk, budget, and architecture.",
    eyebrow: "COMPARE SCOPE STRATEGY",
    titlePrefix: "Focused",
    toggleLeftLabel: "MVP",
    toggleRightLabel: "FULL",
    toggleLeftShort: "v1",
    toggleRightShort: "v2+",
    titleSuffix: "Delivery",
    accentLeft: "MVP vs. Full Product.",
    accentRight: "Full Build vs. Phased Launch.",
    subtitle:
      "How to decide between a narrow 6–10 week production MVP and a comprehensive multi-workflow platform release.",
    primaryCta: { label: "Scope your MVP", href: "/mvp" },
    secondaryCta: { label: "Compare scope paths", href: "#compare-matrix" },
    trustStripText: "6–10 Week v1 • Production Quality • Zero Throwaway Rewrites",
    challengeHeading: "Building five workflows halfway burns your runway.",
    challengeBody:
      "Teams often confuse an MVP with a sloppy prototype—or try to build every edge-case admin panel before a single customer has used the core loop. Both mistakes waste months.",
    donutMetrics: [
      {
        pct: 85,
        label: "85%",
        title: "Faster user validation with a single-loop MVP",
        detail:
          "Put real software in paying users' hands in 6–10 weeks instead of waiting 6 months.",
      },
      {
        pct: 100,
        label: "100%",
        title: "Production-grade foundation you don't throw away",
        detail:
          "Auth, migrations, CI/CD, and clean module boundaries ship in v1 so v2 builds right on top.",
      },
    ],
    impactEyebrow: "SMART SEQUENCING",
    impactHeading: "Narrow scope, full engineering quality.",
    impactCards: [
      { value: "6–10 wks", label: "MVP Release", note: "1 core loop in prod" },
      { value: "1", label: "Core Workflow", note: "Finished end-to-end" },
      { value: "0", label: "Throwaway Code", note: "Clean v2 expansion" },
    ],
    fourPillars: [
      {
        title: "Cut workflows, not quality",
        description:
          "Ship one complete user journey with real error handling, auth, and billing rather than five half-built tabs.",
      },
      {
        title: "Real market feedback early",
        description:
          "Learn what users actually pay for before investing budget into secondary dashboards.",
      },
      {
        title: "Production-ready from v1",
        description:
          "Postgres migrations, automated deploys, and monitoring are included so you never rebuild from scratch.",
      },
      {
        title: "Predictable phased budget",
        description:
          "Fund v1 at a fixed scope, validate traction, and scope v2 from real usage data.",
      },
    ],
    tableEyebrow: "SIDE-BY-SIDE COMPARISON",
    tableHeading: "Focused MVP vs. Full Product Build.",
    leftColHeader: "Full Product Upfront",
    rightColHeader: "Focused Production MVP",
    rows: [
      {
        dimension: "Time to first live user",
        left: "4–9 months",
        right: "6–10 weeks",
      },
      {
        dimension: "Scope",
        left: "All roles, admin panels & edge workflows",
        right: "1 core value loop end-to-end",
      },
      {
        dimension: "Risk profile",
        left: "High (assumptions untested until month 6)",
        right: "Low (validated with real users early)",
      },
      {
        dimension: "Engineering quality",
        left: "Production",
        right: "Production (same CI/CD, auth & schema)",
      },
      {
        dimension: "Budget commitment",
        left: "Large upfront commitment",
        right: "Fixed-scope v1, expand based on ROI",
      },
    ],
    decisionEyebrow: "DECISION FRAMEWORK",
    decisionHeading: "Should you start with an MVP or a full build?",
    decisionDesc:
      "Even enterprise replacements usually perform better when sequenced as a focused v1 cutover followed by phased modules.",
    scenarios: [
      {
        id: "mvp",
        label: "Start With an MVP",
        badge: "Recommended",
        title: "When validating a new product, market, or AI workflow",
        summary:
          "Ship the single workflow that proves user demand or internal ROI in 6–10 weeks, then iterate from real telemetry.",
        signals: [
          "Launching a new SaaS product or startup",
          "Replacing a manual process with unknown adoption hurdles",
          "Need live traction for investors or pilot customers",
        ],
      },
      {
        id: "full",
        label: "Build Full Product",
        badge: "Enterprise Cutover",
        title: "When replacing an existing system with fixed compliance scope",
        summary:
          "Appropriate when every workflow is already contractually required for day-one cutover from a legacy platform.",
        signals: [
          "Replacing a retired ERP/CRM with mandatory feature parity",
          "Strict regulatory audit requirements across all modules",
          "Existing user base migrating on a fixed sunset date",
        ],
      },
    ],
    faqs: [
      {
        question: "Will we have to rewrite our MVP when we scale?",
        paragraphs: [
          "No. We build MVPs on production-grade stacks (Next.js, TypeScript, PostgreSQL, AWS/Vercel) with proper migrations and modular boundaries so v2 extends v1 cleanly.",
        ],
      },
      {
        question: "How do you decide what gets cut from v1?",
        paragraphs: [
          "In Week 1, we map the single end-to-end journey a user must complete to get value and defer nice-to-have settings, secondary roles, and manual edge cases to a documented v2 backlog.",
        ],
      },
    ],
    bottomCta: {
      heading: "Ready to scope a focused v1?",
      description:
        "Share your product idea or workflow. We will help you define a sharp 6–10 week MVP scope.",
      primaryCta: { label: "Scope your MVP", href: "/contact?topic=mvp" },
      secondaryCta: { label: "View MVP services", href: "/mvp" },
    },
  },

  "ai-vs-traditional-development": {
    slug: "ai-vs-traditional-development",
    metaTitle: "AI vs. Traditional Software Development | Sagmetic.co",
    metaDescription:
      "Compare AI-native and AI-assisted development against traditional deterministic engineering—where LLMs shine, where deterministic code wins, and how to combine both.",
    eyebrow: "COMPARE ENGINEERING PARADIGMS",
    titlePrefix: "AI-Native",
    toggleLeftLabel: "AI",
    toggleRightLabel: "CODE",
    toggleLeftShort: "LLM",
    toggleRightShort: "DET",
    titleSuffix: "Engineering",
    accentLeft: "vs. Deterministic Software.",
    accentRight: "vs. Traditional Codebases.",
    subtitle:
      "Know when to use probabilistic LLM agents, when deterministic code is mandatory, and how AI-assisted engineering accelerates delivery without sacrificing reliability.",
    primaryCta: { label: "Scope an AI build", href: "/contact?topic=ai" },
    secondaryCta: { label: "Compare paradigms", href: "#compare-matrix" },
    trustStripText: "Eval-Gated LLMs • Deterministic Guardrails • Senior Engineer Oversight",
    challengeHeading: "Pure prompts break in production. Pure rules miss unstructured work.",
    challengeBody:
      "Teams either try to force LLMs to do deterministic math and billing (causing hallucinations), or write brittle regex parsers for messy PDFs and emails. Great modern software combines both.",
    donutMetrics: [
      {
        pct: 99,
        label: "99%",
        title: "Schema accuracy with structured outputs & evals",
        detail:
          "Enforcing Zod/JSON schemas and automated regression suites makes LLM outputs production-safe.",
      },
      {
        pct: 65,
        label: "65%",
        title: "Faster delivery with AI-assisted senior engineers",
        detail:
          "Engineers use AI coding tools for velocity while owning architecture, security, and tests.",
      },
    ],
    impactEyebrow: "MODERN ARCHITECTURE",
    impactHeading: "Probabilistic intelligence wrapped in deterministic guardrails.",
    impactCards: [
      { value: "2–3x", label: "Build Velocity", note: "Engineer + AI workflow" },
      { value: "100%", label: "Typed Schemas", note: "No raw text parsing" },
      { value: "Eval-CI", label: "Regression Gates", note: "Automated accuracy checks" },
    ],
    fourPillars: [
      {
        title: "Deterministic core, AI edge",
        description:
          "Keep auth, billing, permissions, and state machines 100% deterministic; use AI for synthesis and extraction.",
      },
      {
        title: "Eval-gated prompt releases",
        description:
          "Every prompt and model change runs against a golden dataset before reaching production.",
      },
      {
        title: "Human-in-the-loop approvals",
        description:
          "High-stakes actions route through confidence thresholds and one-click operator sign-off.",
      },
      {
        title: "Zero vibe-coded tech debt",
        description:
          "AI-assisted builds are reviewed, refactored, and test-covered by senior engineers before merge.",
      },
    ],
    tableEyebrow: "SIDE-BY-SIDE COMPARISON",
    tableHeading: "AI-Native Systems vs. Traditional Deterministic Software.",
    leftColHeader: "Traditional Deterministic Code",
    rightColHeader: "AI-Native + Guardrails",
    rows: [
      {
        dimension: "Best suited for",
        left: "Ledgers, auth, RBAC, exact business rules",
        right: "Unstructured docs, search, triage & agents",
      },
      {
        dimension: "Output behavior",
        left: "100% repeatable for identical inputs",
        right: "Probabilistic; constrained by JSON schemas",
      },
      {
        dimension: "Testing strategy",
        left: "Unit, integration & E2E assertions",
        right: "Golden dataset evals + accuracy thresholds",
      },
      {
        dimension: "Latency & cost",
        left: "Sub-10ms, near-zero per-request cost",
        right: "300ms–3s, metered per token (cached)",
      },
      {
        dimension: "Combined approach",
        left: "Core backbone & data integrity",
        right: "Intelligent layer on top of solid APIs",
      },
    ],
    decisionEyebrow: "DECISION FRAMEWORK",
    decisionHeading: "How to architect your next build.",
    decisionDesc:
      "The winning pattern is rarely 'all AI' or 'no AI'—it is pairing clean deterministic systems with targeted, evaluated AI capabilities.",
    scenarios: [
      {
        id: "hybrid",
        label: "AI + Deterministic Core",
        badge: "Recommended",
        title: "When automating messy inputs inside a reliable product",
        summary:
          "Use LLMs for document extraction, RAG search, and drafting—while Postgres, RBAC, and workflows remain strictly deterministic.",
        signals: [
          "Processing invoices, contracts, emails, or support tickets",
          "Building internal copilots grounded in company data",
          "Need auditability alongside natural-language UX",
        ],
      },
      {
        id: "traditional",
        label: "Pure Deterministic",
        badge: "Zero Ambiguity",
        title: "When every rule is explicit and latency must be < 20ms",
        summary:
          "Do not add an LLM where a SQL query, state machine, or calculation is faster, cheaper, and 100% exact.",
        signals: [
          "Financial ledgers, tax calculations, or inventory locks",
          "High-frequency APIs with strict sub-20ms latency",
          "Zero tolerance for probabilistic variation",
        ],
      },
      {
        id: "ai-assisted",
        label: "AI-Assisted Build",
        badge: "Faster Shipping",
        title: "When you want traditional software shipped faster",
        summary:
          "Our senior engineers pair AI coding workflows with strict PR review, tests, and clean architecture to ship faster.",
        signals: [
          "Standard SaaS or web app needed on an accelerated timeline",
          "Cleaning up an existing AI-generated ('vibe-coded') prototype",
          "Want modern velocity without sacrificing maintainability",
        ],
      },
    ],
    faqs: [
      {
        question: "Can you fix an existing AI-generated ('vibe-coded') codebase?",
        paragraphs: [
          "Yes. We regularly audit, refactor, secure, and stabilize prototypes built with AI coding tools so they are ready for real customers.",
        ],
      },
      {
        question: "How do you prevent AI hallucinations in production?",
        paragraphs: [
          "We ground responses with RAG citations, enforce strict JSON schemas, separate deterministic business logic from LLM calls, and gate releases with automated eval suites.",
        ],
      },
    ],
    bottomCta: {
      heading: "Planning an AI or traditional build?",
      description:
        "Tell us what you are automating. We will design the right mix of deterministic code and evaluated AI.",
      primaryCta: { label: "Scope your build", href: "/contact?topic=ai" },
      secondaryCta: { label: "Explore AI services", href: "/ai" },
    },
  },
};

