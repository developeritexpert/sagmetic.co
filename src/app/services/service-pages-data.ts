import { pageHref } from "@/lib/navigation/site-navigation";
import type { ServicePageData } from "./service-page.types";

export const servicesPageData: ServicePageData = {
  slug: "services",
  metadata: {
    title: "Software Development Services | DEV.co",
    description:
      "Discovery, design, build, QA, cloud and support — staffed in house, so nothing falls into the gap between vendors.",
  },
  hero: {
    badge: "22 disciplines · one accountable team",
    titleSegments: [
      { text: "Software development\n", tone: "default" },
      { text: "services, ", tone: "muted" },
      { text: "end to end.", tone: "accent" },
    ],
    description:
      "Discovery, design, build, QA, cloud and support — staffed in house, so nothing falls into the gap between vendors. Engage us for a fixed-scope build, a standing pod, or a couple of senior engineers inside your own team.",
    primaryCta: { label: "Scope your project", href: "/contact" },
    secondaryCta: { label: "See every service", href: "#catalogue" },
    highlights: ["Senior US engineers", "Fixed scope and price", "You own the code"],
    visual: {
      type: "tech-grid",
      tiles: [
        { label: "React", short: "⚛", accent: "#38bdf8" },
        { label: "Next.js", short: "N", accent: "#111827" },
        { label: "C#", short: "C#", accent: "#6d28d9" },
        { label: "AWS", short: "AWS", accent: "#f59e0b" },
        { label: "Android", short: "AND", accent: "#10b981" },
        { label: "GraphQL", short: "GQL", accent: "#ec4899" },
        { label: "TypeScript", short: "TS", accent: "#2563eb" },
        { label: "Docker", short: "DOC", accent: "#0ea5e9" },
        { label: "Kubernetes", short: "K8S", accent: "#3b82f6" },
        { label: "PostgreSQL", short: "SQL", accent: "#1d4ed8" },
        { label: "SAP", short: "SAP", accent: "#0284c7" },
        { label: "Google Cloud", short: "GCP", accent: "#ef4444" },
        { label: "Python", short: "PY", accent: "#eab308" },
        { label: "Node.js", short: "JS", accent: "#16a34a" },
        { label: "Terraform", short: "TF", accent: "#7c3aed" },
        { label: "Go", short: "GO", accent: "#06b6d4" },
        { label: "Azure", short: "AZ", accent: "#2563eb" },
        { label: "OpenAI", short: "AI", accent: "#111827" },
        { label: "C#", short: "C#", accent: "#6d28d9" },
        { label: "AWS", short: "AWS", accent: "#f59e0b" },
        { label: "Android", short: "AND", accent: "#10b981" },
        { label: "Docker", short: "DOC", accent: "#0ea5e9" },
        { label: "SAP", short: "SAP", accent: "#0284c7" },
        { label: "Python", short: "PY", accent: "#eab308" },
      ],
    },
  },
  stats: [
    { value: "12+", label: "Years building software", note: "Founded 2013" },
    { value: "390+", label: "Projects shipped", note: "Web, mobile, SaaS, AI" },
    { value: "22", label: "Disciplines in house", note: "No subcontracted seams" },
    { value: "100%", label: "Code ownership to you", note: "From the first commit" },
  ],
  coverage: {
    eyebrow: "WHAT YOU ARE BUYING",
    heading: "What software development services actually cover",
    description:
      "The phrase covers four distinct kinds of work that get sold as one thing. Knowing which you need changes who you should hire and what you should pay.",
    items: [
      {
        title: "Product development",
        description:
          "Building software that does not exist yet — a first release, a new module, a replacement for a system that has outgrown itself. This is the bulk of what most companies mean by custom software development services, and it is the work where scope discipline matters most, because everything is negotiable until it is built.",
      },
      {
        title: "Integration and platform work",
        description:
          "Making systems you already own agree with each other: APIs, webhook infrastructure, data pipelines, identity. Rarely glamorous, frequently the highest-return engineering a company can buy, and almost always underestimated because the difficulty lives in other people's data rather than in your own code.",
      },
      {
        title: "Modernization",
        description:
          "Moving off a stack that still works but is becoming expensive to staff, secure or extend. Done well it is incremental — route by route, table by table, with the old system serving customers throughout. Done as a rewrite it is the single most common way a software budget disappears.",
      },
      {
        title: "Capacity",
        description:
          "Engineers added to a team you already have, for a launch, a migration, or a skill you need for six months and not forever. The delivery risk sits with you; what you are buying is speed, seniority and a clean exit when the work is done.",
      },
    ],
  },
  catalogue: {
    eyebrow: "THE CATALOGUE",
    heading: "Every discipline a production system needs",
    description:
      "Most projects need several of these at once. Buying them from one team is not a convenience argument — it is what stops a design being approved that engineering cannot build, or a test suite arriving after the architecture is already fixed.",
    categories: [
      {
        title: "BUILD",
        subtitle: "Net-new software, from a first release to a platform that carries the business.",
        dotColor: "accent",
        items: [
          {
            title: "Custom Software Development",
            description:
              "Line-of-business systems modeled on how your company actually works, including the exceptions people currently handle by hand.",
            href: pageHref("Custom Software Development"),
            icon: "code",
          },
          {
            title: "Web Application Development",
            description:
              "React, Next.js, Rails and Django applications, server-rendered where it matters for speed and search visibility.",
            href: pageHref("Web Application Development"),
            icon: "browser",
          },
          {
            title: "Mobile App Development",
            description:
              "Native iOS and Android, or a single React Native codebase when the roadmap does not justify maintaining two.",
            href: pageHref("Mobile App Development"),
            icon: "mobile",
          },
          {
            title: "SaaS Product Development",
            description:
              "Multi-tenant architecture, billing, roles and usage metering built in from the first sprint rather than retrofitted later.",
            href: pageHref("SaaS Product Development"),
            icon: "layers",
          },
          {
            title: "MVP Development",
            description:
              "A narrow, genuinely usable first release in six to ten weeks — enough product to put in front of real users.",
            href: pageHref("MVP Development"),
            icon: "launch",
          },
          {
            title: "Enterprise Software",
            description:
              "SSO, granular permissions, audit trails and the documentation a procurement and security review will ask for.",
            href: pageHref("Enterprise Software"),
            icon: "building",
          },
        ],
      },
      {
        title: "CONNECT AND OPERATE",
        subtitle: "The work that decides whether software survives contact with production.",
        dotColor: "sky",
        items: [
          {
            title: "API Development & Integration",
            description:
              "REST and GraphQL APIs, webhook infrastructure, and the integration work that makes two systems agree on one version of the truth.",
            href: pageHref("API Development & Integration"),
            icon: "link",
          },
          {
            title: "Cloud & DevOps Engineering",
            description:
              "AWS, GCP and Azure environments defined in Terraform, with CI/CD, staged rollouts and alerting that reaches a human.",
            href: pageHref("Cloud & DevOps Engineering"),
            icon: "cloud",
          },
          {
            title: "QA & Software Testing",
            description:
              "Automated unit, integration and end-to-end suites plus load and regression testing, so a release stops being a gamble.",
            href: pageHref("QA & Software Testing"),
            icon: "check",
          },
          {
            title: "Legacy Modernization",
            description:
              "Incremental migrations off aging stacks, route by route, table by table, while the old system keeps serving customers.",
            href: pageHref("Legacy Modernization"),
            icon: "refresh",
          },
          {
            title: "Cybersecurity Engineering",
            description:
              "Hardening, dependency and access audits, and remediation work scoped against real findings rather than a checklist.",
            href: pageHref("Cybersecurity Engineering"),
            icon: "shield",
          },
          {
            title: "Data Engineering",
            description:
              "Pipelines, warehouses and reporting layers that make the numbers in two systems stop disagreeing.",
            href: pageHref("Data Engineering"),
            icon: "database",
          },
        ],
      },
      {
        title: "DESIGN AND TEAMS",
        subtitle: "Deciding what to build, and staffing the people who build it.",
        dotColor: "emerald",
        items: [
          {
            title: "UI/UX Design",
            description:
              "Interfaces drawn against the real data model, so what gets approved in design is something engineering can actually build.",
            href: pageHref("UI/UX Design"),
            icon: "cursor",
          },
          {
            title: "Prototyping & Discovery",
            description:
              "A clickable prototype and a written scope before the budget is committed, so the expensive decisions are made cheaply.",
            href: pageHref("Prototyping & Discovery"),
            icon: "compass",
          },
          {
            title: "Technology Architecture",
            description:
              "The decisions that are expensive to undo: data modeling, service boundaries, tenancy and build-versus-buy, documented.",
            href: pageHref("Technology Architecture"),
            icon: "blueprint",
          },
          {
            title: "Staff Augmentation",
            description:
              "Senior engineers embedded in your team, your sprints and your repository, with a defined ramp-off rather than an open invoice.",
            href: pageHref("Staff Augmentation"),
            icon: "person",
          },
          {
            title: "Dedicated Dev Teams",
            description:
              "A standing pod — engineers, a lead, QA and design as needed — working your backlog under one contract.",
            href: pageHref("Dedicated Dev Teams"),
            icon: "team",
          },
          {
            title: "Project Management",
            description:
              "Delivery you can audit: written acceptance criteria, two-week increments, and a working build at the end of each.",
            href: pageHref("Project Management"),
            icon: "checklist",
          },
          {
            title: "White-Label Development",
            description:
              "Engineering delivered under an agency's brand, invisible to their client — a large share of what we do and, until now, almost impossible to find from here.",
            href: pageHref("White-Label Development"),
            icon: "tag",
          },
        ],
      },
      {
        title: "AI ENGINEERING",
        subtitle: "AI wired into the systems you already run, with a way to prove it works.",
        dotColor: "amber",
        items: [
          {
            title: "AI Application Development",
            description:
              "Full-stack AI products, evaluated against a fixed test set rather than shipped on a convincing demo.",
            href: pageHref("AI Application Development"),
            icon: "spark",
          },
          {
            title: "AI Agent Development",
            description:
              "Multi-step agents with tool access, guardrails and an audit trail of what they did and why.",
            href: pageHref("AI Agent Development"),
            icon: "bot",
          },
          {
            title: "Private LLM Deployment",
            description:
              "Self-hosted Llama, Mistral and Qwen for data that cannot leave your perimeter.",
            href: pageHref("Private LLM Deployment"),
            icon: "shield",
          },
          {
            title: "RAG & Document Intelligence",
            description:
              "Cited answers over your own documents, with extraction pipelines for the formats nobody wants to parse by hand.",
            href: pageHref("RAG & Document Intelligence"),
            icon: "doc",
          },
        ],
      },
    ],
  },
  engagements: {
    eyebrow: "ENGAGEMENT MODELS",
    heading: "Three ways to buy the same team",
    description:
      "The right structure depends on whether your scope is fixed, your roadmap is continuous, or your own team just needs depth for a stretch. All three are month-to-month with no exit penalty, and we will tell you when the cheapest of them is the right answer.",
    models: [
      {
        title: "Fixed-scope build",
        subtitle: "Fixed price, fixed date",
        eyebrow: "DEFINED PRODUCT, DEFINED BUDGET",
        description:
          "You know what needs building. We scope it in discovery, quote a fixed price against that scope, and deliver on a published timeline. Change requests are priced individually rather than absorbed silently.",
        bullets: [
          "Written acceptance criteria",
          "Discovery credited to the build",
          "Two-week increments",
          "Code and infrastructure yours at launch",
        ],
        ctaLabel: "Get a fixed quote",
        ctaHref: "/contact?offer=fixed-scope",
      },
      {
        title: "Dedicated pod",
        subtitle: "Monthly, cancel anytime",
        eyebrow: "CONTINUOUS ROADMAP, SHIFTING PRIORITIES",
        description:
          "A standing team working your backlog in your tools. Capacity is fixed, direction is yours, and you can resize or stop at the end of any month.",
        bullets: [
          "Same people every sprint",
          "US-hours overlap",
          "Your repo, your board",
          "30-day notice, no penalty",
        ],
        ctaLabel: "Price a pod",
        ctaHref: "/contact?offer=pod",
        featured: true,
        badge: "MOST POPULAR",
      },
      {
        title: "Embedded engineers",
        subtitle: "A defined stretch",
        eyebrow: "IN-HOUSE TEAM THAT NEEDS DEPTH",
        description:
          "Senior specialists dropped into your existing team for a migration, a launch crunch, or a skill the team does not have and does not need permanently.",
        bullets: [
          "Individually interviewed",
          "Ramps in under two weeks",
          "Your process, not ours",
          "Defined ramp-off",
        ],
        ctaLabel: "Request rates",
        ctaHref: "/contact?offer=embedded",
      },
    ],
  },
  pricing: {
    eyebrow: "WHAT IT COSTS",
    heading: "Software development pricing, without the discovery call",
    description:
      "Real ranges for the engagements we actually run. Every firm's numbers differ; what should not differ is being told them before you have spent an hour on a call.",
    rows: [
      {
        engagement: "Prototype or discovery",
        range: "Scoped per engagement",
        timeline: "2 – 4 weeks",
        whatItBuys:
          "Clickable prototype, architecture diagram, risk list and a costed scope. Yours to take elsewhere.",
      },
      {
        engagement: "MVP",
        range: "Scoped per engagement",
        timeline: "6 – 10 weeks",
        whatItBuys:
          "A narrow first release real users can use — one workflow done properly rather than five done partially.",
      },
      {
        engagement: "Full product build",
        range: "Scoped per engagement",
        timeline: "3 – 9 months",
        whatItBuys:
          "Multi-role application with integrations, admin tooling, test coverage and production infrastructure.",
      },
      {
        engagement: "Dedicated pod",
        range: "Scoped per engagement",
        timeline: "Monthly",
        whatItBuys:
          "A standing team on your backlog. Cancel at the end of any month, no exit penalty.",
      },
      {
        engagement: "Embedded engineers",
        range: "Scoped per engagement",
        timeline: "Defined stretch",
        whatItBuys:
          "Senior specialists inside your team and your process, with a planned ramp-off.",
      },
    ],
    footnote:
      "Ranges assume US-based senior engineers and include QA, DevOps and project management rather than quoting them separately. A quote below these bands usually means one of those three was left out of the scope.",
  },
  evaluation: {
    eyebrow: "CHOOSING A PARTNER",
    heading: "How to evaluate a software development services company",
    description:
      "Six questions that separate firms quickly. We have written the answer we would give to each, so you can hold us to the same standard as everyone else you are talking to.",
    questions: [
      {
        question: "Who actually writes the code?",
        answer:
          "Ask whether the engineers in the pitch are the engineers on the project, and whether any work is subcontracted. Ours are in house across all 22 disciplines, which is the reason we can say no seams and mean it.",
      },
      {
        question: "What happens to the code if we stop?",
        answer:
          "Source, infrastructure-as-code, CI configuration and documentation should transfer on request at any point, not at some milestone. If a framework or hosting arrangement makes leaving expensive, that is a commercial decision dressed as a technical one.",
      },
      {
        question: "How is AI-written code reviewed?",
        answer:
          "Most firms now ship AI-assisted code, including us — the speed is real. The question is what gates it. Every pull request here has a human reviewer with authority to reject, and automated checks gate the merge without replacing that judgment.",
      },
      {
        question: "What does a bad week look like?",
        answer:
          "A vendor who cannot describe one has not had enough projects. Ask how a missed estimate gets communicated, and how quickly. Two-week increments with a working build exist precisely so a slip is visible in fourteen days rather than at the end.",
      },
      {
        question: "Is discovery credited against the build?",
        answer:
          "It should be, and it should produce a document you keep regardless. Discovery sold as a non-refundable gate on a larger contract is a sales mechanism.",
      },
      {
        question: "Who owns the relationship day to day?",
        answer:
          "Routing every technical question through an account manager adds a day to each answer. Engagements here give you direct access to the engineering lead on your project.",
      },
    ],
    guideNotePrefix:
      "The full checklist — ownership, testing, security, AI use, and how to leave — is in our guide on",
    guideLinkLabel: "choosing a software development company",
    guideLinkHref: "/about",
  },
  timeline: {
    eyebrow: "HOW AN ENGAGEMENT RUNS",
    heading: "Twelve weeks you can audit",
    description:
      "Software projects fail quietly, in the gap between a status report and reality. Every two weeks there is a working build on a URL you can click, which is what keeps that gap from opening.",
    phases: [
      {
        week: "WK 1–2",
        title: "Discovery",
        description: "Scope, risks, architecture",
        tone: "neutral",
      },
      {
        week: "WK 2–4",
        title: "Design",
        description: "Flows, UI, data model",
        tone: "accent",
      },
      {
        week: "WK 3–10",
        title: "Build",
        description: "Two-week increments",
        tone: "accent",
      },
      {
        week: "WK 9–11",
        title: "Harden",
        description: "QA, load, security",
        tone: "amber",
      },
      {
        week: "WK 12",
        title: "Launch",
        description: "Cutover and runbook",
        tone: "emerald",
      },
      {
        week: "ONGOING",
        title: "Operate",
        description: "SLA, iteration",
        tone: "accent",
        highlighted: true,
      },
    ],
  },
  standards: {
    eyebrow: "ENGINEERING STANDARDS",
    heading: "What every service has in common",
    description:
      "Whichever discipline you buy, the path to production is the same. AI writes a great deal of the code we ship — that is a speed advantage, and it is also exactly why nothing merges on confidence alone.",
    pipeline: [
      { label: "Lint + types", tone: "teal" },
      { label: "Unit tests", tone: "teal" },
      { label: "Integration", tone: "accent" },
      { label: "E2E", tone: "accent" },
      { label: "Security scan", tone: "amber" },
      { label: "Preview env", tone: "teal" },
      { label: "Human review", tone: "emerald" },
      { label: "Deploy", tone: "accent", highlighted: true },
    ],
    pillars: [
      {
        title: "Typed end to end",
        description:
          "Typed contracts at every service boundary. A schema change that breaks a caller fails in CI, not in support.",
      },
      {
        title: "Reviewed by a person",
        description:
          "Every pull request has a human reviewer who can reject it. Automated checks gate the merge; they do not replace judgment.",
      },
      {
        title: "Observable on day one",
        description:
          "Structured logs, traces and alerts ship with the first release, so the first production incident is diagnosable.",
      },
      {
        title: "Handed over, not held",
        description:
          "Repository, infrastructure and documentation transfer to you at launch. Nothing is locked behind a proprietary framework.",
      },
    ],
  },
  faq: {
    eyebrow: "QUESTIONS",
    heading: "Buying software development services",
    description: "What prospective clients ask before a first call.",
    items: [
      {
        question: "What software development services does DEV.co offer?",
        paragraphs: [
          "Full-cycle: discovery and product strategy, UI and UX design, web and mobile application development, SaaS and enterprise platforms, API and integration work, cloud and DevOps engineering, QA and testing, security, data engineering, and AI development.",
          "The reason to buy them together is that the seams between disciplines are where outsourced projects usually fail. A design approved without reference to the data model, or a build handed to a separate QA vendor, creates a gap that somebody has to pay to close later.",
        ],
      },
      {
        question: "Can I hire you for one service rather than a whole project?",
        paragraphs: [
          "Yes. You can engage us for a standalone discovery sprint, a security or architecture audit, dedicated QA automation, or embedded senior engineers alongside your existing team.",
        ],
      },
      {
        question: "How do you decide which technology to use?",
        paragraphs: [
          "We choose boring, well-supported stacks that match your hiring market and operational constraints — unless your problem genuinely demands something specialized. Every architectural choice is documented with trade-offs before build begins.",
        ],
      },
      {
        question: "What does the engagement actually look like week to week?",
        paragraphs: [
          "You work directly in a shared repository and issue tracker, with two-week sprint increments, written acceptance criteria, and a clickable staging build every second week.",
        ],
      },
      {
        question: "Do you work with our existing engineering team?",
        paragraphs: [
          "Frequently. Either as an embedded pod taking a defined surface area, or as senior specialists pairing inside your existing sprints, pull-request workflow, and CI/CD pipeline.",
        ],
      },
      {
        question: "What happens when the project ends?",
        paragraphs: [
          "Everything — source code, Terraform/infrastructure-as-code, CI/CD pipelines, runbooks, and documentation — is already in your repositories from day one. You can transition to internal maintenance, retain us on a light SLA, or scale down with zero lock-in.",
        ],
      },
      {
        question: "How much do software development services cost?",
        paragraphs: [
          "Every engagement is scoped against your requirements, timeline, and team shape. Discovery sprints typically run 2–4 weeks, MVPs 6–10 weeks, and full builds 3–9 months — with fixed-scope or monthly pod pricing agreed before work begins.",
        ],
      },
      {
        question: "What is the difference between custom software development and off-the-shelf?",
        paragraphs: [
          "Off-the-shelf tools work well when your workflow matches the vendor's assumptions. Custom software is worth the investment when the workflow itself is your competitive advantage, or when stitching together SaaS tools costs more in manual workarounds than owning the system.",
        ],
      },
      {
        question: "How long does a software development project take?",
        paragraphs: [
          "Clickable prototypes and technical scopes take 2–4 weeks. Focused MVPs ship in 6–10 weeks. Multi-role production platforms typically take 3–9 months depending on integration complexity and compliance requirements.",
        ],
      },
    ],
  },
  bottomCta: {
    heading: "Not sure which service you need?",
    description:
      "That is what discovery is for. Thirty minutes with an engineer who has built this before, and you leave with a technical direction — whether you hire DEV.co or not.",
    primaryCta: { label: "Request a scoping call", href: "/contact" },
    secondaryCta: { label: "Send project details", href: "/contact?offer=details" },
  },
};

/**
 * Registry of route-specific page configurations that share the exact same UI.
 * Add new routes (e.g. "web", "mobile", "saas") by overriding only the fields that differ.
 */
export const servicePagesBySlug: Record<string, ServicePageData> = {
  services: servicesPageData,
  web: {
    ...servicesPageData,
    slug: "web",
    metadata: {
      title: "Web Application Development Services | DEV.co",
      description:
        "Fast, accessible web applications in React, Next.js, Rails, and Django — built by senior US engineers with fixed scope and full code ownership.",
    },
    hero: {
      ...servicesPageData.hero,
      badge: "Web engineering · full-stack delivery",
      titleSegments: [
        { text: "Web application\n", tone: "default" },
        { text: "development, ", tone: "muted" },
        { text: "end to end.", tone: "accent" },
      ],
      description:
        "React, Next.js, Rails, and Django applications engineered for speed, accessibility, and long-term maintainability — with fixed scope and full code ownership from commit one.",
    },
  },
};

export function getServicePageData(slug: string): ServicePageData {
  return servicePagesBySlug[slug] ?? servicesPageData;
}
