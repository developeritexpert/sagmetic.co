import { pageHref } from "@/lib/navigation/site-navigation";
import { servicesPageData } from "./service-pages-data";
import type { ServicePageData } from "./service-page.types";

export const appsPageData: ServicePageData = {
  slug: "apps",
  metadata: {
    title: "Custom App Development Services | Sagmetic",
    description:
      "Custom app development services built around how the work actually happens: customer-facing web apps, internal tools, portals, and line-of-business systems.",
  },
  hero: {
    badge: "Web apps · internal tools · customer platforms",
    titleSegments: [
      { text: "Custom app development services," },
      { text: "\n" },
      { text: "built around how the work actually happens." },
    ],
    description:
      "Most businesses outgrow off-the-shelf software long before they realize it. We design and engineer custom applications around your real operational workflows, permissions, and integrations — without forcing your team into a generic template.",
    primaryCta: { label: "Talk to an engineer about your app", href: "/contact" },
    secondaryCta: { label: "How engagements work", href: "/services#engagements" },
    highlights: [
      "Scoped around your actual workflow, not a template",
      "Security and access control built in, not bolted on",
      "You own the repository from the first commit",
    ],
    visual: servicesPageData.hero.visual,
  },
  stats: [
    {
      value: "10 bus. days",
      label: "To start",
      note: "Senior engineers assigned",
    },
    {
      value: "100%",
      label: "Code and infra",
      note: "In your GitHub and cloud",
    },
    {
      value: "Every sprint",
      label: "A working build",
      note: "Deployed to staging",
    },
    {
      value: "Fixed scope",
      label: "Agreed before we build",
      note: "Written architecture first",
    },
  ],
  gridSections: [
    {
      eyebrow: "What we build",
      heading: "What counts as an application, and why the category matters",
      description:
        "Different application categories fail for different engineering reasons. Knowing which one you are building determines permissions, latency, and integration boundaries.",
      columns: 4,
      fillerVariant: "grid",
      items: [
        {
          title: "Customer-facing web applications",
          description:
            "Interactive products where speed, clarity, and reliability directly affect conversion and retention — built with clean state management and predictable release pipelines.",
        },
        {
          title: "Internal tools and admin panels",
          description:
            "Operational consoles that replace fragile spreadsheets, manual CSV uploads, and Slack approvals with role-aware workflows and audit trails.",
        },
        {
          title: "Customer and partner portals",
          description:
            "Self-service workspaces where clients, vendors, or franchisees submit requests, track status, download documents, and manage accounts securely.",
        },
        {
          title: "Ecommerce and transactional platforms",
          description:
            "Custom ordering, quoting, inventory, and checkout flows when standard storefronts cannot handle tiered pricing, approvals, or ERP sync.",
        },
        {
          title: "Progressive web apps",
          description:
            "Installable web applications with offline queueing and local persistence for field teams, warehouses, and low-connectivity environments.",
        },
        {
          title: "Enterprise and line-of-business systems",
          description:
            "Core operational software integrating billing, CRM, warehouse, and compliance systems into a single reliable source of truth.",
        },
      ],
    },
    {
      eyebrow: "The stack decision",
      heading: "Choosing the stack, and why it isn't the first decision",
      description:
        "Framework debates are rarely where software projects succeed or fail. Team maintainability, data integrity, and external integrations decide the architecture.",
      columns: 4,
      fillerVariant: "code",
      items: [
        {
          title: "Server-rendered vs. single-page",
          description:
            "Content-heavy portals and multi-step forms benefit from server rendering; dense interactive canvases justify client state. Most apps combine both cleanly.",
        },
        {
          title: "Relational vs. document databases",
          description:
            "Business workflows almost always have structured relationships, permissions, and reporting — which is why Postgres is our default unless a workload proves otherwise.",
        },
        {
          title: "Monolith vs. services, decided by team size",
          description:
            "A well-structured modular monolith ships faster, debugs easier, and scales further than premature microservices for nearly every application team.",
        },
        {
          title: "The framework should match who maintains it after us",
          description:
            "If your in-house engineers work in TypeScript, Python, or Ruby, we build in that ecosystem so handoff never requires hiring a second team.",
        },
        {
          title: "Integrations decide more of the architecture than the UI does",
          description:
            "Rate limits, webhook reliability, idempotency, and retry queues around your ERP, CRM, or payment provider shape the backend far more than screen count.",
        },
        {
          title: "Build vs. extend an existing platform",
          description:
            "When an off-the-shelf tool handles 80% of the job cleanly, we tell you to keep it and build only the custom service layer around the missing 20%.",
        },
      ],
    },
  ],
  textGridTop: {
    eyebrow: "What makes it succeed",
    heading: "The decisions that actually determine whether an app succeeds",
    columns: 3,
    items: [
      {
        title: "A specific problem, not a vision statement",
        description:
          "Software succeeds when it replaces a concrete bottleneck — manual reconciliation, slow quoting, or fragmented customer onboarding — with a measurable workflow.",
      },
      {
        title: "Accessibility is a requirement, not a feature request",
        description:
          "Keyboard navigation, semantic markup, contrast ratios, and clear focus states are built into every component rather than patched before an audit.",
      },
      {
        title: "Usability gets tested with real users, not assumed",
        description:
          "We put working staging builds in front of the people who will actually use the tool every day before locking downstream features.",
      },
      {
        title: "Consistent functionality means automated tests, not manual spot-checks",
        description:
          "Critical permissions, calculations, and state transitions are backed by automated integration tests so updates do not break yesterday's release.",
      },
      {
        title: "Security is a design constraint, not a pre-launch scan",
        description:
          "Least-privilege access control, tenant isolation, input validation, and audit logging belong in the data model from week one.",
      },
      {
        title: "Regular updates are a budget line, not a surprise",
        description:
          "Dependencies age, APIs deprecate, and workflows evolve. We hand over a clean, documented codebase built for steady maintenance.",
      },
    ],
  },
  comparisonTable: {
    eyebrow: "What it costs",
    heading: "Application development engagements",
    description:
      "Every engagement is scoped against concrete workflows, integration count, and compliance requirements before build work begins.",
    headers: ["Engagement", "Commitment", "Timeline", "What's included"],
    rows: [
      [
        "Discovery and scoping sprint",
        "Scoped per engagement",
        "2 – 4 weeks",
        "Workflow mapping, data model, integration plan, UI architecture, and fixed-scope build estimate.",
      ],
      [
        "New web application build",
        "Scoped per engagement",
        "8 – 16 weeks",
        "End-to-end design, engineering, automated tests, staging pipeline, and production launch.",
      ],
      [
        "Internal tool or admin panel",
        "Scoped per engagement",
        "6 – 10 weeks",
        "Role-based workflows, bulk operations, reporting views, and direct database or API integrations.",
      ],
      [
        "Modernization or re-platform",
        "Scoped per engagement",
        "3 – 6 months",
        "Incremental strangler-fig migration off legacy systems with zero operational downtime.",
      ],
      [
        "Ongoing support and feature work",
        "Monthly retainer",
        "Ongoing",
        "Dedicated senior engineering capacity for roadmap features, upgrades, and SLA maintenance.",
      ],
    ],
    footnote:
      "You keep full repository, documentation, and cloud ownership regardless of engagement length.",
  },
  timeline: {
    eyebrow: "How an engagement runs",
    heading: "From a workflow on paper to a shipped application",
    description:
      "Transparent weekly milestones from initial scoping to production rollout and team handoff.",
    phases: servicesPageData.timeline!.phases,
  },
  relatedGrid: {
    eyebrow: "Related",
    heading: "Related services",
    columns: 4,
    fillerVariant: "grid",
    items: [
      {
        title: "Every software development service we offer",
        description:
          "See our full engineering capabilities, engagement models, and delivery standards.",
        linkLabel: "Software development services",
        href: pageHref("Custom Software Development"),
      },
      {
        title: "Web application development",
        description:
          "Browser-based products, SaaS dashboards, and portals engineered for speed and longevity.",
        linkLabel: "Web development",
        href: pageHref("Web Application Development"),
      },
      {
        title: "Native and cross-platform mobile apps",
        description:
          "iOS and Android applications built for offline reliability, hardware access, and App Store release.",
        linkLabel: "Mobile app development",
        href: pageHref("Mobile App Development"),
      },
      {
        title: "Multi-tenant SaaS product engineering",
        description:
          "Subscription billing, usage metering, tenant isolation, and role-based access control.",
        linkLabel: "SaaS development",
        href: pageHref("SaaS Product Development"),
      },
      {
        title: "MVP development for a first release",
        description:
          "Narrow-scope production releases shipped in 6–10 weeks to validate real customer demand.",
        linkLabel: "MVP development",
        href: pageHref("MVP Development"),
      },
    ],
  },
  faq: {
    eyebrow: "Questions",
    heading: "Common questions about application development",
    description:
      "What to expect around scoping, timelines, code ownership, and post-launch support.",
    defaultOpenIndex: 0,
    items: [
      {
        question: "How do we know whether we need a custom app or an off-the-shelf tool?",
        paragraphs: [
          "If an existing SaaS tool covers 85% or more of your workflow cleanly, we will recommend using it. Custom development makes sense when your competitive advantage, compliance rules, or multi-system integrations are being bottlenecked by spreadsheets and workarounds.",
        ],
      },
      {
        question: "How long does a typical custom application take to build?",
        paragraphs: [
          "Focused internal tools and v1 portals usually ship in 6 to 10 weeks. Larger multi-role customer platforms with complex integrations typically run 10 to 16 weeks.",
        ],
      },
      {
        question: "Can you integrate with our existing ERP, CRM, or legacy databases?",
        paragraphs: [
          "Yes. Most applications we build sit alongside existing accounting, ERP, CRM, or warehouse systems with idempotent sync jobs, webhook handlers, and retry queues.",
        ],
      },
      {
        question: "Who owns the source code and cloud infrastructure?",
        paragraphs: [
          "You do. Every commit goes into your GitHub organization, and every environment runs inside your AWS, GCP, or Azure account.",
        ],
      },
      {
        question: "Do you handle UI/UX design as well as engineering?",
        paragraphs: [
          "Yes. Product designers and engineers work together from discovery through launch so flows are practical to use and clean to implement.",
        ],
      },
      {
        question: "How do you handle security and user permissions?",
        paragraphs: [
          "We design role-based access control, least-privilege API boundaries, encrypted secrets, and audit trails directly into the core schema rather than adding them at the end.",
        ],
      },
      {
        question: "What happens if our requirements change mid-project?",
        paragraphs: [
          "Because we demo working software every sprint, adjustments are caught early. We reprioritize scope transparently against the timeline and budget before building.",
        ],
      },
      {
        question: "Can our internal team take over maintenance after launch?",
        paragraphs: [
          "Yes. We write standard, well-tested code in mainstream frameworks, provide architecture documentation, and run structured handoff sessions with your engineers.",
        ],
      },
    ],
  },
  bottomCta: {
    heading: "Ready to replace the spreadsheet, or the tool that almost fits?",
    description:
      "Tell us how the work happens today. We will scope an application built around your actual workflow.",
    primaryCta: { label: "Talk to an engineer", href: "/contact" },
    secondaryCta: { label: "See every service", href: "/services" },
  },
};
