import type { CommercialIndustryConfig } from "@/features/industries/commercial-industry-data";

export const SMALL_BUSINESS_CONFIG: CommercialIndustryConfig = {
  slug: "small-business",
  topic: "small-business",
  badge: "Small Business Engineering",
  eyebrow: "SMALL BUSINESS SOFTWARE",
  titlePrefix: "Custom software without ",
  titleHighlight: "enterprise bloat",
  subtitle:
    "Replace brittle spreadsheets, disconnected SaaS subscriptions, and manual handoffs with focused web portals, automated billing, and internal tools built around how your business actually operates.",
  primaryCta: "Scope your build",
  secondaryCta: "Explore workloads",
  heroImage: {
    src: "/by-company-size/small_business.webp",
    alt: "Small business operations portal and automated workflow hub",
  },
  heroVariant: "editorial",
  visualizerTitle: "smb-operations-flow.ts",
  visualizerStatus: "Automated",
  telemetry: [
    { label: "Payback", value: "3–6 mos", accent: true },
    { label: "Launch", value: "4–8 wks" },
    { label: "Handoffs", value: "Zero Manual" },
    { label: "Ownership", value: "100% Yours" },
  ],
  flowNodes: [
    {
      title: "01. Customer & Job Intake",
      subtitle: "Branded web portal replaces email attachments & PDF forms",
      badge: "Intake",
    },
    {
      title: "02. Automated Quoting & Scheduling",
      subtitle: "Dynamic pricing rules, calendar sync & instant approvals",
      badge: "Workflow",
    },
    {
      title: "03. Accounting & CRM Sync",
      subtitle: "Two-way webhooks with QuickBooks, Xero, Stripe & HubSpot",
      badge: "Sync",
    },
    {
      title: "04. Owner Dashboard & Alerts",
      subtitle: "Live margin, cashflow & overdue job visibility in one view",
      badge: "Visibility",
    },
  ],
  consoleIdle:
    "// Click 'Simulate Operations Flow' to trace an automated small-business workflow.",
  consoleActive: [
    "[intake] job #4082 submitted via client portal — files validated",
    "[quote] pricing rules applied: $4,250 estimate sent & e-signed",
    "[sync] quickbooks invoice + stripe payment link created automatically",
    "[notify] crew scheduled & owner margin dashboard updated in 180ms",
  ],
  simulateLabel: "Simulate Operations Flow",
  stats: [
    {
      value: "4–8 wks",
      label: "First live release",
      note: "Built in focused milestones",
    },
    {
      value: "Fixed",
      label: "Transparent pricing",
      note: "No surprise agency retainers",
    },
    {
      value: "10+ hrs",
      label: "Saved weekly per team",
      note: "Eliminates manual data re-entry",
    },
    {
      value: "100%",
      label: "Code & data ownership",
      note: "Zero per-seat SaaS lock-in",
    },
  ],
  modesEyebrow: "COMMON SMALL BUSINESS WORKLOADS",
  modesHeading: "Pick the bottleneck costing you the most time.",
  modesDesc:
    "We don't sell bloated enterprise suites. We build the exact portal, automation, or internal tool your team needs first—and expand only when it pays for itself.",
  modes: [
    {
      id: "portal",
      label: "Client & Booking Portal",
      outcomeBadge: "Self-Service Intake",
      timeline: "4–6 weeks to launch",
      metrics: [
        { label: "Admin Time Saved", value: "65% reduction", pct: "88%", accent: true },
        { label: "Quote-to-Close Speed", value: "3.4x faster", pct: "84%" },
        { label: "Support Ticket Drop", value: "-48% emails", pct: "76%" },
        { label: "Mobile Readiness", value: "100% responsive", pct: "96%" },
      ],
      recTitle: "When customers still email spreadsheets or call for status",
      recDesc:
        "Give clients a clean, branded portal to submit requests, approve quotes, pay invoices, and track job status without calling your front desk.",
      deliverables: [
        "Magic-link or passwordless client login with role permissions",
        "Structured intake forms with file uploads & automated validation",
        "Stripe / ACH invoice payments with instant receipt generation",
        "Automated email & SMS status notifications at each milestone",
      ],
      stackTags: ["Next.js", "PostgreSQL", "Stripe", "Resend"],
    },
    {
      id: "ops",
      label: "Internal Ops & Dispatch",
      outcomeBadge: "Spreadsheet Replacement",
      timeline: "5–8 weeks to launch",
      metrics: [
        { label: "Data Entry Errors", value: "Near zero", pct: "94%", accent: true },
        { label: "Dispatch Visibility", value: "Real-time", pct: "92%" },
        { label: "Reporting Speed", value: "Instant", pct: "90%" },
        { label: "Team Adoption", value: "< 1 day", pct: "88%" },
      ],
      recTitle: "When your business runs on a fragile 14-tab spreadsheet",
      recDesc:
        "Replace shared Excel/Google Sheets with a fast, multi-user web app featuring audit history, role-based views, and mobile-friendly field updates.",
      deliverables: [
        "Centralized job, inventory, or project tracker with live filtering",
        "Role-based views for office staff, field technicians, and owners",
        "One-click PDF work orders, packing slips, and weekly summaries",
        "CSV/Excel import so historical records migrate cleanly on day one",
      ],
      stackTags: ["React", "TypeScript", "Postgres", "Tailwind"],
    },
    {
      id: "automation",
      label: "Accounting & CRM Sync",
      outcomeBadge: "Zero Re-Keying",
      timeline: "3–5 weeks to launch",
      metrics: [
        { label: "Manual Re-Entry", value: "0 hrs/week", pct: "98%", accent: true },
        { label: "Invoice Accuracy", value: "100% matched", pct: "96%" },
        { label: "Sync Latency", value: "< 5 seconds", pct: "91%" },
        { label: "Retry Reliability", value: "Idempotent", pct: "95%" },
      ],
      recTitle: "When staff copy-paste between CRM, billing, and QuickBooks",
      recDesc:
        "Connect your existing tools with reliable webhooks, scheduled reconciliation, and an exception queue when an API or record needs human review.",
      deliverables: [
        "Bi-directional sync for QuickBooks Online, Xero, HubSpot, or Shopify",
        "Idempotent webhook handlers with automatic retry and dead-letter alerts",
        "Reconciliation dashboard flagging mismatched totals or failed charges",
        "AI-assisted document parsing for vendor bills and purchase orders",
      ],
      stackTags: ["Node.js", "QuickBooks API", "Webhooks", "AI OCR"],
    },
  ],
  matrixEyebrow: "BUILT FOR GROWING TEAMS",
  matrixHeading: "Right-sized engineering for every stage of small business.",
  matrixDesc:
    "Whether you are replacing your first bottleneck or unifying three locations, you get senior engineers and predictable scope.",
  matrixColumns: [
    {
      eyebrow: "STAGE 01",
      badge: "Starter",
      title: "Workflow Automation",
      description:
        "Eliminate repetitive copy-pasting between forms, spreadsheets, CRM, and invoicing without changing tools your team already likes.",
      tags: ["Webhooks", "QuickBooks", "Slack / SMS", "AI OCR"],
      bars: [
        { label: "Time-to-Value", pct: "95%", accent: true },
        { label: "Manual Effort Saved", pct: "82%" },
        { label: "Maintenance Overhead", pct: "15%" },
      ],
      footerLabel: "Typical timeline",
      footerValue: "3–5 weeks",
    },
    {
      eyebrow: "STAGE 02",
      badge: "Most Popular",
      featured: true,
      title: "Custom Portal or Ops App",
      description:
        "A dedicated web application for your customers or internal crew—built with clean UX, Stripe billing, and your exact business rules.",
      tags: ["Next.js", "PostgreSQL", "Stripe", "Role Access"],
      bars: [
        { label: "Operational Leverage", pct: "94%", accent: true },
        { label: "Team Adoption", pct: "91%" },
        { label: "Custom Fit", pct: "100%" },
      ],
      footerLabel: "Typical timeline",
      footerValue: "4–8 weeks",
    },
    {
      eyebrow: "STAGE 03",
      badge: "Scale",
      title: "Multi-Location Platform",
      description:
        "Unify inventory, scheduling, payroll exports, and location-level P&L reporting across branches with zero per-seat SaaS fees.",
      tags: ["Multi-Branch", "RBAC", "BI Reporting", "Cloud AWS"],
      bars: [
        { label: "Cross-Site Visibility", pct: "96%", accent: true },
        { label: "SaaS Cost Savings", pct: "85%" },
        { label: "Audit Readiness", pct: "92%" },
      ],
      footerLabel: "Typical timeline",
      footerValue: "8–12 weeks",
    },
  ],
  scaleEyebrow: "WHY CUSTOM BEATS DUCT-TAPED SAAS",
  scaleHeading: "Software that fits your margin, not the other way around.",
  scaleDesc:
    "Off-the-shelf tools charge per seat forever and still force you into workarounds. We build lean, maintainable systems you own outright.",
  scaleCards: [
    {
      num: "01",
      badge: "Economics",
      highlight: true,
      title: "Zero Per-Seat Licensing Tax",
      description:
        "Add 50 seasonal staff, contractors, or client accounts without your software bill tripling overnight.",
    },
    {
      num: "02",
      badge: "Simplicity",
      title: "Built for Non-Technical Teams",
      description:
        "Clean interfaces with only the buttons your staff actually use—so new hires learn the system in minutes, not weeks.",
    },
    {
      num: "03",
      badge: "Continuity",
      title: "Integrates With Your Current Stack",
      description:
        "Keep QuickBooks, Xero, Stripe, or Google Workspace. We connect cleanly to what already works for your accountant and team.",
    },
    {
      num: "04",
      badge: "Ownership",
      title: "Fixed Scope & Full Source Code",
      description:
        "You own the GitHub repository, cloud account, and database from day one—with clear documentation and zero vendor lock-in.",
    },
  ],
  faqEyebrow: "SMALL BUSINESS FAQ",
  faqHeading: "Practical answers before you spend a dollar.",
  faqDesc:
    "Straightforward answers on budget, timelines, maintenance, and when custom software makes sense over off-the-shelf SaaS.",
  faqs: [
    {
      question: "How do I know if I need custom software instead of an off-the-shelf SaaS?",
      paragraphs: [
        "If an off-the-shelf tool covers 90% of your workflow out of the box, we will tell you to buy it. Custom software makes sense when you are paying for 4–5 disconnected tools, managing critical operations in fragile spreadsheets, or losing hours every week to manual re-entry.",
      ],
    },
    {
      question: "What does a typical small business build cost and how long does it take?",
      paragraphs: [
        "Focused workflow automations typically ship in 3–5 weeks, while a custom client portal or internal operations app ships in 4–8 weeks under a fixed-scope milestone plan. We scope the smallest release that delivers measurable ROI first.",
      ],
    },
    {
      question: "Who hosts and maintains the software after launch?",
      paragraphs: [
        "Everything runs in your own cloud account (such as Vercel, AWS, or DigitalOcean) with automated backups and monitoring. You can manage it in-house, or keep us on a lightweight support plan for updates and new features.",
      ],
    },
  ],
  bottomCta: {
    heading: "Ready to retire the spreadsheets?",
    description:
      "Tell us which manual workflow is slowing your team down. We will map out a fixed-scope build you can launch in weeks.",
    primaryCta: { label: "Scope your build", href: "/contact?topic=small-business" },
    secondaryCta: { label: "View all services", href: "/services" },
  },
};
