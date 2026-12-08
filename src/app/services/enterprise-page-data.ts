import type { ServicePageData } from "./service-page.types";

export const enterprisePageData: ServicePageData = {
  slug: "enterprise",
  metadata: {
    title: "Enterprise Software Development | Sagmetic",
    description:
      "Software built for how the enterprise actually runs: senior in-house teams, SSO/RBAC, SOC 2-ready architecture, and deep ERP and legacy integration.",
  },
  // Standard fields unused when `enterprise` is set, kept minimal for type satisfaction
  hero: {
    badge: "Enterprise Software Development",
    titleSegments: [{ text: "Software built for how the enterprise actually runs." }],
    description: "",
    primaryCta: { label: "Plan Your Enterprise Build", href: "/contact" },
    secondaryCta: { label: "Talk to an Engineer", href: "/contact" },
    highlights: [],
    visual: { type: "tech-grid", tiles: [] },
  },
  stats: [],
  enterprise: {
    hero: {
      badge: "Enterprise Software Development",
      title: "Software built for how the enterprise actually runs.",
      description:
        "Most enterprise software fails because it asks the organization to change how it works. We engineer custom platforms around your security controls, data boundaries, and existing systems — without ripping out what already runs the business.",
      primaryCta: { label: "Plan Your Enterprise Build", href: "/contact" },
      secondaryCta: { label: "Talk to an Engineer", href: "/contact" },
      meta: [
        "Senior in-house teams",
        "SSO / RBAC",
        "SOC 2-ready",
        "ERP & legacy integration",
        "Built to scale",
      ],
    },
    stats: [
      { value: "15–50", label: "Typical tools integrated per enterprise stack" },
      { value: "10+ yrs", label: "Average experience of assigned lead engineers" },
      { value: "100%", label: "Source code, IP, and infrastructure ownership" },
      { value: "SOC 2", label: "Security, RBAC, and audit-trail readiness" },
    ],
    characteristics: {
      heading: "Key characteristics of enterprise software.",
      paragraphs: [
        "Enterprise software is not just a larger version of a consumer app. It has to operate reliably across departments, regions, compliance frameworks, and multi-year maintenance horizons.",
        "Every workflow sits inside an existing ecosystem of identity providers, ERPs, data warehouses, and legacy services. Treating integration, permissions, and observability as day-one requirements prevents costly rewrites later.",
      ],
      cardEyebrow: "Build vs. Buy",
      cardHeading: "When generic software stops scaling.",
      cardItems: [
        {
          title: "Workflows bent around vendor limits",
          description:
            "Teams rely on spreadsheets and manual exports to bridge gaps between rigid off-the-shelf tools.",
        },
        {
          title: "Per-seat licensing outpaces value",
          description:
            "Adding external partners, field staff, or regional divisions multiplies licensing costs without adding capability.",
        },
        {
          title: "Security and audit requirements clash",
          description:
            "Custom retention policies, granular role boundaries, and private deployment rules exceed standard SaaS tiers.",
        },
      ],
    },
    whatWeBuild: {
      heading: "What our enterprise developers build.",
      description:
        "Core operational platforms, integration backbones, and customer-facing portals built for long-term reliability.",
      items: [
        {
          eyebrow: "Operations",
          title: "Internal line-of-business platforms",
          description:
            "Custom operational hubs that unify approvals, fulfillment, quoting, and compliance across business units.",
          icon: "operations",
        },
        {
          eyebrow: "Experience",
          title: "Partner & customer portals",
          description:
            "Role-aware self-service portals for enterprise clients, distributors, and vendors with SSO and SLA tracking.",
          icon: "experience",
        },
        {
          eyebrow: "Connectivity",
          title: "Middleware & API integration hubs",
          description:
            "Fault-tolerant sync services connecting ERPs, CRMs, billing engines, and on-prem legacy databases.",
          icon: "connectivity",
        },
        {
          eyebrow: "Insight",
          title: "Operational analytics & reporting",
          description:
            "Auditable reporting pipelines and executive dashboards backed by governed, reconciled warehouse data.",
          icon: "insight",
        },
        {
          eyebrow: "Trust",
          title: "Identity, governance & compliance tools",
          description:
            "Centralized RBAC, SAML/OIDC federation, approval workflows, and immutable audit logging.",
          icon: "trust",
        },
        {
          eyebrow: "Continuity",
          title: "Legacy system modernization",
          description:
            "Incremental migration off aging monoliths and mainframes without halting day-to-day operations.",
          icon: "continuity",
        },
      ],
    },
    architecture: {
      eyebrow: "How it fits together",
      heading: "A reference enterprise architecture.",
      description:
        "Layered separation keeps user interfaces responsive, business rules testable, and external integrations isolated from failures.",
      layers: [
        {
          number: "01",
          title: "Experience",
          description: "Role-specific web portals, internal consoles, and mobile clients.",
          tags: ["Next.js", "TypeScript", "WCAG AA", "Design System"],
        },
        {
          number: "02",
          title: "Access & API Gateway",
          description: "SSO federation, RBAC enforcement, rate limiting, and request validation.",
          tags: ["SAML / OIDC", "RBAC", "Audit Log", "REST / GraphQL"],
        },
        {
          number: "03",
          title: "Domain & Integration Services",
          description: "Core workflow engines, idempotent event queues, and ERP/CRM connectors.",
          tags: ["Typed Contracts", "Retry Queues", "Webhooks", "ERP Sync"],
        },
        {
          number: "04",
          title: "Platform & Data",
          description: "Encrypted relational storage, warehouse replication, observability, and IaC.",
          tags: ["Postgres RLS", "Terraform", "OpenTelemetry", "SOC 2"],
        },
      ],
    },
    benefits: {
      heading: "What custom enterprise software gets you.",
      description:
        "Measurable operational leverage when the software fits your organization instead of the other way around.",
      items: [
        {
          eyebrow: "Usability",
          title: "Adoption without heavy training",
          description:
            "Interfaces mirror how your teams already work, cutting onboarding time and manual workarounds.",
          icon: "usability",
        },
        {
          eyebrow: "Performance",
          title: "Predictable speed at scale",
          description:
            "Indexed queries, background job queues, and intentional caching keep heavy workloads responsive.",
          icon: "performance",
        },
        {
          eyebrow: "Scalability",
          title: "Grows across teams and regions",
          description:
            "Modular boundaries and infrastructure-as-code support new acquisitions, regions, and traffic spikes.",
          icon: "scalability",
        },
        {
          eyebrow: "Integration",
          title: "One source of operational truth",
          description:
            "Eliminate duplicate data entry between CRM, ERP, billing, and warehouse systems.",
          icon: "integration",
        },
        {
          eyebrow: "ROI",
          title: "No perpetual seat-tax escalation",
          description:
            "Own the platform outright instead of paying escalating enterprise SaaS multipliers every renewal.",
          icon: "roi",
        },
        {
          eyebrow: "Governance",
          title: "Audit-ready by design",
          description:
            "Every permission check, data export, and state change is logged and reviewable.",
          icon: "governance",
        },
      ],
    },
    integrationFirst: {
      eyebrow: "Integration First",
      heading: "Your stack already has 15–50 tools. We make them work as one.",
      description:
        "We design around your existing ERP, identity provider, warehouse, and third-party APIs — using idempotent sync workers, dead-letter queues, and typed contracts so a downstream outage never corrupts your core records.",
      ctaLabel: "Map Your Integrations",
      ctaHref: "/contact",
      diagramNodes: ["Identity / SSO", "ERP & Finance", "Core Platform"],
    },
    showDontTell: {
      eyebrow: "Show, don't tell",
      heading: "Access is governed by role, and every action is audited.",
      description:
        "Authorization decisions live in explicit, testable policy code — never scattered across UI conditionals.",
      filename: "access.ts",
      codeLines: [
        "export async function authorizeAction(",
        "  actor: AuthenticatedUser,",
        "  resource: { orgId: string; ownerId: string },",
        "  action: 'invoice:approve' | 'record:export'",
        ") {",
        "  if (actor.orgId !== resource.orgId) {",
        "    return deny('cross_tenant_blocked');",
        "  }",
        "  const allowed = hasCapability(actor.roles, action);",
        "  await writeAuditLog({ actorId: actor.id, action, allowed });",
        "  return allowed ? allow(actor.id) : deny('missing_role');",
        "}",
      ],
      resultLabel: "Authorization Result",
      resultLines: [
        { key: "actor.orgId", value: "org_enterprise_04" },
        { key: "actor.role", value: "finance_approver" },
        { key: "action", value: "invoice:approve" },
        { key: "auditLog.id", value: "aud_98f2a1c4" },
        { key: "decision", value: "ALLOW (200 OK)", accent: true },
      ],
    },
    process: {
      heading: "How an enterprise build runs.",
      description:
        "Structured delivery with clear checkpoints for security, architecture, and business stakeholders.",
      steps: [
        {
          number: "01",
          title: "Understand",
          description:
            "Map workflows, interview stakeholders, and audit existing systems and compliance constraints.",
        },
        {
          number: "02",
          title: "Architect",
          description:
            "Define data boundaries, RBAC policies, integration contracts, and infrastructure blueprints.",
        },
        {
          number: "03",
          title: "Build",
          description:
            "Ship tested vertical slices every sprint into a staging environment you can inspect.",
        },
        {
          number: "04",
          title: "Harden",
          description:
            "Run load tests, security checks, SSO verification, and disaster-recovery drills.",
        },
        {
          number: "05",
          title: "Deliver & evolve",
          description:
            "Roll out cleanly to users, train internal teams, and transition or continue on retainer.",
        },
      ],
    },
    comparison: {
      heading: "In-house hire vs. a Sagmetic enterprise team.",
      description:
        "When time-to-delivery, cross-functional coverage, and architecture experience matter.",
      headers: ["Dimension", "Hiring in-house", "Sagmetic enterprise team"],
      rows: [
        [
          "Time to first commit",
          "3 – 6 months of recruiting & onboarding",
          "10 business days to kickoff",
        ],
        [
          "Skill coverage",
          "Multiple separate hires for frontend, backend, DevOps, QA",
          "Integrated senior squad from day one",
        ],
        [
          "Architecture & compliance",
          "Depends on who you manage to hire",
          "Proven patterns for RBAC, SSO, and SOC 2",
        ],
        [
          "Fixed overhead",
          "Permanent payroll, benefits, and management load",
          "Scales up for delivery, scales down at handoff",
        ],
        [
          "Code & IP ownership",
          "100% yours",
          "100% yours in your repo and cloud",
        ],
      ],
    },
    outsourcing: {
      heading: "Why enterprises outsource software development.",
      paragraphs: [
        "Internal engineering teams are usually fully committed to keeping revenue-critical systems running. Pulling them onto a multi-quarter platform build stalls both initiatives.",
        "Partnering with a dedicated senior delivery team lets you ship strategic platforms on schedule while your internal leaders retain full architectural oversight and ownership.",
      ],
      cardEyebrow: "The case for a partner",
      cardHeading: "What you gain by outsourcing.",
      cardItems: [
        {
          title: "Speed",
          description:
            "Start with a cohesive team that already has CI/CD, testing, and security patterns dialed in.",
        },
        {
          title: "Support",
          description:
            "Continuity across vacations, turnover, and post-launch operational windows.",
        },
        {
          title: "Creativity",
          description:
            "Cross-industry architectural perspective on workflows your team has lived inside for years.",
        },
        {
          title: "Cost",
          description:
            "Predictable project or retainer spend without long-term recruiting and fixed headcount risk.",
        },
      ],
    },
    securityBanner: {
      eyebrow: "Security & Governance",
      heading: "Enterprise data carries enterprise obligations. We build to them.",
      description:
        "From SSO/SAML and least-privilege RBAC to encryption at rest, audit logging, and SOC 2-aligned SDLC controls, security is engineered into the architecture from commit one.",
      ctaLabel: "Review Your Requirements",
      ctaHref: "/contact",
    },
    whatYouGet: {
      heading: "What you get with Sagmetic.",
      description:
        "Everything required for your security, engineering, and operations teams to run the software confidently.",
      items: [
        {
          title: "100% source code and IP ownership",
          description:
            "All work lands directly in your GitHub or GitLab organization from day one.",
        },
        {
          title: "Infrastructure as Code",
          description:
            "Reproducible Terraform and container definitions deployed inside your cloud account.",
        },
        {
          title: "Automated test suites",
          description:
            "Unit, integration, and permission boundary tests running on every pull request.",
        },
        {
          title: "SSO, RBAC & audit trails",
          description:
            "Enterprise identity federation and tamper-evident activity logs built in.",
        },
        {
          title: "Architecture & runbook docs",
          description:
            "Clear system diagrams, ADRs, and operational runbooks for internal handoff.",
        },
        {
          title: "Direct engineer access",
          description:
            "Work directly with the senior engineers building your system — no account-manager telephone.",
        },
      ],
    },
    waysToEngage: {
      heading: "Ways to engage.",
      description:
        "Start with a focused discovery blueprint or bring in a full delivery squad.",
      cards: [
        {
          eyebrow: "Phase 01",
          title: "Enterprise Discovery",
          description:
            "De-risk architecture, integrations, and security before committing to a full build budget.",
          bullets: [
            "2 – 4 week technical & workflow audit",
            "Reference architecture & data model",
            "Integration & compliance plan",
            "Fixed-scope build roadmap",
          ],
          ctaLabel: "Start Discovery",
          ctaHref: "/contact",
        },
        {
          eyebrow: "Recommended",
          title: "Platform Build",
          description:
            "End-to-end delivery of a new enterprise platform, portal, or operational backbone.",
          bullets: [
            "Dedicated senior engineering squad",
            "Sprint demos in your staging cloud",
            "SSO, RBAC, and automated test suite",
            "Full handoff & launch support",
          ],
          ctaLabel: "Plan Your Build",
          ctaHref: "/contact",
          featured: true,
        },
        {
          eyebrow: "Ongoing",
          title: "Modernize / Scale",
          description:
            "Incremental legacy migration, performance hardening, and sustained roadmap capacity.",
          bullets: [
            "Zero-downtime strangler migrations",
            "ERP, CRM & warehouse integrations",
            "SOC 2 & audit readiness remediation",
            "Flexible monthly squad retainer",
          ],
          ctaLabel: "Discuss Modernization",
          ctaHref: "/contact",
        },
      ],
      bottomLineEyebrow: "The Bottom Line",
      bottomLineQuote:
        "Enterprise software should fit your organization's rules, integrate cleanly with the tools you already rely on, and remain 100% yours to own and evolve.",
    },
  },
  faq: {
    eyebrow: "Questions",
    heading: "Enterprise development questions.",
    description:
      "Answers on security, legacy integration, engagement structure, and team handoff.",
    defaultOpenIndex: null,
    items: [
      {
        question: "How do you handle security, SOC 2, and compliance requirements?",
        paragraphs: [
          "We build inside your cloud and repository boundaries, enforce SSO/SAML and least-privilege RBAC, maintain immutable audit logs, and follow documented SDLC and code-review controls aligned with SOC 2.",
        ],
      },
      {
        question: "Can you integrate with on-premise ERPs or legacy databases?",
        paragraphs: [
          "Yes. We design secure bridge services, VPN/PrivateLink connectors, and idempotent sync queues so modern web platforms work reliably alongside legacy systems.",
        ],
      },
      {
        question: "How quickly can an enterprise team start?",
        paragraphs: [
          "Discovery engagements typically kick off within 10 business days, with senior engineers already assigned to your domain.",
        ],
      },
      {
        question: "Do you work alongside our internal IT and engineering teams?",
        paragraphs: [
          "Yes. Most enterprise engagements run jointly with your internal architects, security leads, and DevOps engineers inside your existing tooling.",
        ],
      },
      {
        question: "How do you prevent vendor lock-in?",
        paragraphs: [
          "All code, Terraform infrastructure, documentation, and CI/CD pipelines live in your accounts using mainstream open-source technologies.",
        ],
      },
      {
        question: "What happens after the initial platform launches?",
        paragraphs: [
          "We either execute a structured handoff to your internal team with runbooks and training, or continue on a scoped retainer for new modules and SLA support.",
        ],
      },
    ],
  },
  bottomCta: {
    heading: "Let's build your enterprise platform.",
    description:
      "Tell us what systems need to connect, who needs access, and what your timeline looks like.",
    primaryCta: { label: "Tell Us About Your Project", href: "/contact" },
    secondaryCta: { label: "Talk to an Engineer", href: "/contact" },
  },
};
