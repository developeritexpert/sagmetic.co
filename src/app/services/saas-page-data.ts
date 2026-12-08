import { pageHref } from "@/lib/navigation/site-navigation";
import { servicesPageData } from "./service-pages-data";
import type { ServicePageData } from "./service-page.types";

export const saasPageData: ServicePageData = {
  slug: "saas",
  metadata: {
    title: "SaaS Product Development | Sagmetic",
    description:
      "Multi-tenant SaaS development with row-level isolation, Stripe Billing, accurate usage metering, RBAC, and production infrastructure you own.",
  },
  hero: {
    badge: "Multi-tenant from day one",
    titleSegments: [
      { text: "SaaS development for products" },
      { text: "\n" },
      { text: "that bill, meter, and scale on their own" },
    ],
    description:
      "SaaS products fail differently from single-company apps. Tenant isolation, subscription state machines, usage metering, and role-based access control are structural decisions that become expensive to retrofit once paying customers are live.",
    primaryCta: { label: "Scope your platform", href: "/contact" },
    secondaryCta: { label: "How engagements work", href: "/services#engagements" },
    highlights: [
      "Pooled multi-tenancy, RLS-enforced",
      "Stripe Billing, not a homemade ledger",
      "Metering that reconciles with the invoice",
    ],
    visual: servicesPageData.hero.visual,
  },
  stats: [
    {
      value: "8–14 wks",
      label: "First tenant live",
      note: "Billing and isolation included",
    },
    {
      value: "Scoped",
      label: "Typical SaaS MVP",
      note: "Fixed scope before build",
    },
    {
      value: "1",
      label: "Billing system you didn't build",
      note: "Stripe Billing + clean webhooks",
    },
    {
      value: "100%",
      label: "Infrastructure yours",
      note: "Zero vendor lock-in",
    },
  ],
  gridSections: [
    {
      eyebrow: "Architecture",
      heading: "Tenancy decisions that are expensive to reverse",
      description:
        "How customer data is separated, keyed, and queried shapes every migration, background job, and enterprise security review.",
      columns: 4,
      fillerVariant: "grid",
      items: [
        {
          title: "Pooled multi-tenancy is the default",
          description:
            "Shared application compute and Postgres with Row-Level Security keeps operations simple, margins healthy, and schema migrations atomic across every customer.",
        },
        {
          title: "Single-tenant earns its cost in specific cases",
          description:
            "Regulated healthcare, sovereign data contracts, or massive noisy-neighbor workloads justify isolated databases — and we automate provisioning via Terraform.",
        },
        {
          title: "Hybrid gets you both without maintaining two products",
          description:
            "Keep 95% of accounts on a pooled tier while routing enterprise contracts to dedicated schemas or shards behind the same application codebase.",
        },
        {
          title: "Isolation is a database decision, not a UI decision",
          description:
            "Filtering queries in frontend or controller code eventually leaks. Tenant context belongs in the database connection and policy layer.",
        },
        {
          title: "Data residency layers on top, it doesn't replace the model",
          description:
            "EU or US regional storage is straightforward when tenant routing is explicit at login and background workers respect region affinity.",
        },
        {
          title: "Tenant identification is a small decision worth getting right once",
          description:
            "Subdomains, path prefixes, or workspace switchers affect SSO callbacks, cookies, and API keys — pick the model that fits how users belong to orgs.",
        },
      ],
    },
    {
      eyebrow: "Usage metering",
      heading: "Metering is harder than the pricing page implies",
      description:
        "Counting API calls, seats, or compute minutes sounds simple until an invoice is disputed or a webhook arrives out of order.",
      columns: 4,
      fillerVariant: "code",
      items: [
        {
          title: "Events get lost or double-counted",
          description:
            "Every usage event needs an idempotency key and durable ingestion queue so retries never inflate a customer's monthly bill.",
        },
        {
          title: "Aggregation windows need a real definition",
          description:
            "Billing periods, UTC cutoffs, and timezone boundaries determine which cycle an event lands in when a customer upgrades mid-month.",
        },
        {
          title: "Proration is where the edge cases live",
          description:
            "Mid-cycle seat additions, plan downgrades, and annual-to-monthly switches require explicit rules tested against Stripe invoice previews.",
        },
        {
          title: "Backfill and correction have to be first-class",
          description:
            "Bugs and customer credits happen. Your ledger needs append-only adjustment entries rather than mutating historical usage rows.",
        },
        {
          title: "Metered numbers have to match invoiced numbers, always",
          description:
            "The usage chart inside your app and the PDF invoice emailed to finance must read from the exact same reconciled aggregation.",
        },
        {
          title: "Free tiers and included allowances complicate the math",
          description:
            "Soft limits, hard caps, overage alerts, and trial extensions need clear state transitions so users are never surprised.",
        },
      ],
    },
  ],
  comparisonTable: {
    eyebrow: "What it costs",
    heading: "SaaS development pricing",
    description:
      "Scoped around tenancy model, billing complexity, and whether you are launching v1 or modernizing an existing platform.",
    headers: ["Engagement", "Commitment", "Timeline", "What's included"],
    rows: [
      [
        "Discovery & architecture",
        "Scoped per engagement",
        "2 – 4 weeks",
        "Tenancy model, RLS schema design, Stripe plan mapping, and fixed-scope build roadmap.",
      ],
      [
        "SaaS MVP",
        "Scoped per engagement",
        "8 – 14 weeks",
        "Core product workflow, multi-tenant auth, Stripe subscriptions, RBAC, and production launch.",
      ],
      [
        "Full platform build",
        "Scoped per engagement",
        "3 – 6 months",
        "Usage metering, SSO/SAML, audit logs, public APIs, admin tooling, and automated test coverage.",
      ],
      [
        "Metering & billing retrofit",
        "Scoped per engagement",
        "4 – 8 weeks",
        "Replace brittle billing scripts with idempotent Stripe Billing, webhooks, and usage reconciliation.",
      ],
      [
        "Single-tenant to multi-tenant migration",
        "Scoped per engagement",
        "6 – 12 weeks",
        "Consolidate per-client forks into one multi-tenant codebase with zero customer downtime.",
      ],
    ],
    footnote:
      "All engagements run inside your repositories and cloud accounts with full documentation.",
  },
  textGridTop: {
    eyebrow: "Billing",
    heading: "Buy your billing system. This one isn't close.",
    columns: 3,
    items: [
      {
        title: "The state machine is bigger than it looks",
        description:
          "Trials, grace periods, paused subscriptions, past-due states, and seat changes create dozens of transitions you should not hand-roll.",
      },
      {
        title: "Dunning is a product in itself",
        description:
          "Smart retry schedules, expiring card notices, and automated suspension emails recover revenue without engineering maintenance.",
      },
      {
        title: "Tax and revenue recognition are compliance work, not code",
        description:
          "VAT, state sales tax, and invoice compliance vary by jurisdiction. Let Stripe Tax and your ledger handle the rules.",
      },
      {
        title: "The rare case for building your own",
        description:
          "Only bespoke marketplace splits or regulated escrow flows justify custom ledgering — and even then, payments stay on proven rails.",
      },
      {
        title: "What we actually build",
        description:
          "Idempotent webhook processors, entitlement checks cached cleanly, self-serve customer portals, and automated invoice reconciliation.",
      },
      {
        title: "Chargebacks and failed-payment disputes need an owner",
        description:
          "Clear operational alerts and admin tooling let your team resolve payment holds without touching production databases.",
      },
    ],
  },
  textGridBottom: {
    eyebrow: "Access and retention",
    heading: "Role-based access control and the analytics that predict churn",
    columns: 3,
    items: [
      {
        title: "Start with roles you can name",
        description:
          "Owner, admin, member, and read-only cover 90% of SaaS permissions cleanly when enforced consistently across API endpoints.",
      },
      {
        title: "Custom roles are an enterprise-tier feature, not a v1 requirement",
        description:
          "Model permissions around capabilities in code so adding custom role matrices later is an extension, not a rewrite.",
      },
      {
        title: "Audit logs are a sales requirement before they're a security one",
        description:
          "Enterprise buyers ask who changed a setting or exported data. Recording structured audit events from day one avoids retrofits.",
      },
      {
        title: "Churn analytics starts with product usage, not a dashboard",
        description:
          "Track core workflow completions per workspace so you can spot accounts going quiet weeks before renewal.",
      },
      {
        title: "Leading indicators beat a single churn score",
        description:
          "Seat utilization, failed invites, and API error rates tell customer success what to act on today.",
      },
      {
        title: "SSO is a procurement gate before it's a security feature",
        description:
          "SAML and OIDC domain verification unblock mid-market and enterprise deals as soon as security review starts.",
      },
    ],
  },
  timeline: {
    eyebrow: "How we run it",
    heading: "From architecture decision to first invoiced customer",
    description:
      "Weekly staging releases with working tenancy, billing webhooks, and automated tests at every milestone.",
    phases: servicesPageData.timeline!.phases,
  },
  relatedGrid: {
    eyebrow: "Related",
    heading: "Related services",
    columns: 3,
    items: [
      {
        title: "Build SaaS under another firm's brand",
        description:
          "Dedicated white-label SaaS engineering for agencies and consultancies delivering client platforms.",
        linkLabel: "White-label development",
        href: pageHref("White-Label Development"),
      },
      {
        title: "API development and integration",
        description:
          "Public REST/GraphQL APIs, webhook delivery systems, and resilient third-party integrations.",
        linkLabel: "API development",
        href: pageHref("API Development & Integration"),
      },
      {
        title: "Technology architecture consulting",
        description:
          "Pre-build architecture reviews, tenancy strategy, and cloud cost/scaling blueprints.",
        linkLabel: "Technology architecture",
        href: pageHref("Technology Architecture"),
      },
    ],
  },
  faq: {
    eyebrow: "Questions",
    heading: "Common questions about SaaS development",
    description:
      "How we handle multi-tenancy, Stripe Billing, SSO, and transitioning to your internal engineering team.",
    defaultOpenIndex: 0,
    items: [
      {
        question: "Why do you recommend pooled multi-tenancy with RLS for most SaaS products?",
        paragraphs: [
          "Running one shared database with Postgres Row-Level Security avoids managing hundreds of separate database migrations while still enforcing tenant isolation at the database layer.",
        ],
      },
      {
        question: "Do you integrate Stripe Billing, or build custom subscription logic?",
        paragraphs: [
          "We use Stripe Billing for subscriptions, proration, dunning, and tax, and build a clean entitlement and webhook layer in your application so product access stays fast and reliable.",
        ],
      },
      {
        question: "Can you add SAML SSO and audit logs later, or should they be in v1?",
        paragraphs: [
          "We structure authentication and event logging so SAML/OIDC and customer-facing audit logs plug in cleanly when your first enterprise prospects require them.",
        ],
      },
      {
        question: "How do you prevent usage metering discrepancies on invoices?",
        paragraphs: [
          "Every metered event carries an idempotency key and flows through a single reconciled ledger that drives both in-app usage dashboards and Stripe meter reporting.",
        ],
      },
      {
        question: "Can you rescue or re-architect an existing single-tenant SaaS?",
        paragraphs: [
          "Yes. We regularly consolidate per-customer deployments into a unified multi-tenant architecture without interrupting live customer traffic.",
        ],
      },
      {
        question: "Do we own the full codebase, Terraform configs, and Stripe setup?",
        paragraphs: [
          "Yes. Everything is built inside your GitHub organization, cloud account, and Stripe account from day one.",
        ],
      },
    ],
  },
  bottomCta: {
    heading: "Ready to scope the platform?",
    description:
      "Share your pricing model, tenant structure, and target launch window. We will map the architecture with you.",
    primaryCta: { label: "Scope your platform", href: "/contact" },
    secondaryCta: { label: "See every service", href: "/services" },
  },
};
