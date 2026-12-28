import type { FaqItem, ServicePageData } from "@/components/services/service-page.types";

export interface IndustryFlowNode {
  title: string;
  subtitle: string;
  badge: string;
}

export interface IndustryMode {
  id: string;
  label: string;
  outcomeBadge: string;
  timeline: string;
  metrics: {
    label: string;
    value: string;
    pct: string;
    accent?: boolean;
  }[];
  recTitle: string;
  recDesc: string;
  deliverables: string[];
  stackTags: string[];
}

export interface IndustryMatrixColumn {
  eyebrow: string;
  badge: string;
  featured?: boolean;
  title: string;
  description: string;
  tags: string[];
  bars: { label: string; pct: string; accent?: boolean }[];
  footerLabel: string;
  footerValue: string;
}

export interface IndustryScaleCard {
  num: string;
  badge: string;
  highlight?: boolean;
  title: string;
  description: string;
}

export interface CommercialIndustryConfig {
  slug: string;
  topic: string;
  badge: string;
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  heroImage?: {
    src: string;
    alt: string;
  };
  heroVariant?: "split" | "editorial";
  visualizerTitle: string;
  visualizerStatus: string;
  telemetry: {
    label: string;
    value: string;
    accent?: boolean;
  }[];
  flowNodes: IndustryFlowNode[];
  consoleIdle: string;
  consoleActive: string[];
  simulateLabel: string;
  stats: ServicePageData["stats"];
  modesEyebrow: string;
  modesHeading: string;
  modesDesc: string;
  modes: IndustryMode[];
  matrixEyebrow: string;
  matrixHeading: string;
  matrixDesc: string;
  matrixColumns: IndustryMatrixColumn[];
  scaleEyebrow: string;
  scaleHeading: string;
  scaleDesc: string;
  scaleCards: IndustryScaleCard[];
  faqEyebrow: string;
  faqHeading: string;
  faqDesc: string;
  faqs: FaqItem[];
  bottomCta: ServicePageData["bottomCta"];
}

export const COMMERCIAL_INDUSTRIES: Record<
  "finance" | "ecommerce" | "marketing-agencies" | "real-estate" | "automotive",
  CommercialIndustryConfig
> = {
  finance: {
    slug: "finance",
    topic: "finance",
    badge: "FinTech & Capital Markets",
    eyebrow: "01 / FINANCIAL SERVICES ENGINEERING",
    titlePrefix: "Financial software built for ",
    titleHighlight: "audit-grade precision",
    subtitle:
      "Sagmetic Infotech architects trading platforms, payment ledgers, underwriting engines, and wealth portals with sub-10ms routing, idempotent settlement, and SOC 2 controls.",
    primaryCta: "Scope a FinTech Build",
    secondaryCta: "Explore Architecture",
    visualizerTitle: "Payment & Ledger Settlement Visualizer",
    visualizerStatus: "Live • Double-Entry Verified",
    telemetry: [
      { label: "Routing Latency", value: "<10 ms" },
      { label: "Ledger Integrity", value: "100%", accent: true },
      { label: "Idempotency", value: "Strict" },
      { label: "Audit Trail", value: "Immutable" },
    ],
    flowNodes: [
      {
        title: "1. Identity & KYC / KYB Gate",
        subtitle: "OAuth2 / FAPI • Sanctions screening • Device fingerprint",
        badge: "ZERO-TRUST",
      },
      {
        title: "2. Idempotent Order & Risk Engine",
        subtitle: "Pre-trade limits • Velocity rules • Fraud scoring",
        badge: "SUB-10MS",
      },
      {
        title: "3. Double-Entry Ledger Core",
        subtitle: "Serializable Postgres / Spanner • Append-only postings",
        badge: "ACID",
      },
      {
        title: "4. Rail Settlement & Reconciliation",
        subtitle: "ACH / FedNow / SEPA / Stripe • Automated T+0 matching",
        badge: "RECONCILED",
      },
    ],
    consoleIdle: '// Click "Simulate Settlement" to trace an idempotent ledger posting...',
    consoleActive: [
      "> [00:00.004] KYC/AML & FAPI token verified (risk_score=0.02)",
      "> [00:00.009] Idempotency lock acquired: key=tx_9482_ab12",
      "> [00:00.014] Double-entry debit/credit committed (balance_hash=verified)",
      "> [00:00.021] T+0 webhook & immutable audit log persisted",
    ],
    simulateLabel: "Simulate Settlement",
    stats: [
      { value: "<10ms", label: "Order routing", note: "Low-latency execution" },
      { value: "99.99%", label: "Ledger uptime", note: "Multi-AZ failover" },
      { value: "100%", label: "Reconciled", note: "Double-entry ACID" },
      { value: "SOC 2", label: "Audit ready", note: "Immutable event logs" },
    ],
    modesEyebrow: "02 / CORE FINANCIAL WORKLOADS",
    modesHeading: "Select the right financial engine for your product.",
    modesDesc:
      "Compare double-entry payment ledgers, algorithmic execution routers, and automated underwriting pipelines.",
    modes: [
      {
        id: "ledger",
        label: "Double-Entry Ledger",
        outcomeBadge: "Audit-Grade ACID",
        timeline: "6–8 Weeks to Core",
        metrics: [
          { label: "Posting Consistency", value: "100% (Serializable)", pct: "100%" },
          { label: "Idempotency Protection", value: "99% (Zero Double-Spend)", pct: "99%", accent: true },
          { label: "Reconciliation Speed", value: "96% (Automated T+0)", pct: "96%", accent: true },
          { label: "Audit Traceability", value: "100% (Append-Only)", pct: "100%" },
        ],
        recTitle: "Immutable Double-Entry Ledger",
        recDesc:
          "Best for neo-banks, marketplaces, wallets, and treasury platforms where every cent must balance across accounts with zero race conditions.",
        deliverables: [
          "Multi-currency double-entry journal & wallet accounts",
          "Idempotent payout & transfer orchestration",
          "Automated T+0 bank & Stripe/ACH reconciliation",
          "Immutable audit trail & compliance export views",
        ],
        stackTags: ["PostgreSQL", "Stripe Connect", "FedNow / ACH", "SOC 2"],
      },
      {
        id: "trading",
        label: "Execution & Market Data",
        outcomeBadge: "<10ms Routing",
        timeline: "8–10 Weeks to Launch",
        metrics: [
          { label: "Internal Hop Latency", value: "98% (<10ms p99)", pct: "98%", accent: true },
          { label: "Throughput Capacity", value: "95% (50k+ msgs/sec)", pct: "95%" },
          { label: "Risk Check Determinism", value: "100% (Pre-Trade)", pct: "100%", accent: true },
          { label: "Failover Recovery", value: "97% (Active-Active)", pct: "97%" },
        ],
        recTitle: "Low-Latency Order & Quote Routing",
        recDesc:
          "Built for brokerage platforms, FX desks, and real-time portfolio dashboards streaming WebSocket market feeds and pre-trade risk checks.",
        deliverables: [
          "Real-time WebSocket market data & portfolio ticks",
          "Pre-trade exposure, margin & velocity guardrails",
          "FIX / REST venue routing with active-active failover",
          "Tax-lot accounting & advisor reporting portals",
        ],
        stackTags: ["Go", "TimescaleDB", "WebSockets", "Redis"],
      },
      {
        id: "underwriting",
        label: "AI Underwriting & KYC",
        outcomeBadge: "<1.8s Decisioning",
        timeline: "4–6 Weeks to Pilot",
        metrics: [
          { label: "Decision Speed", value: "94% (<1.8s Automated)", pct: "94%", accent: true },
          { label: "OCR Extraction Accuracy", value: "97% (Tax & Bank PDFs)", pct: "97%" },
          { label: "Policy Explainability", value: "100% (Reason Codes)", pct: "100%", accent: true },
          { label: "Human Review Queue", value: "92% (Edge Escalation)", pct: "92%" },
        ],
        recTitle: "Automated Credit & Compliance Pipeline",
        recDesc:
          "Ideal for lending platforms and B2B fintechs automating KYB verification, bank-statement parsing, and explainable risk scoring.",
        deliverables: [
          "Automated bank statement, tax & PDF data extraction",
          "KYC / KYB & sanctions screening workflow",
          "Explainable risk scoring with policy reason codes",
          "Underwriter review queue & manual override console",
        ],
        stackTags: ["Python", "Plaid / Alloy", "Document AI", "RBAC"],
      },
    ],
    matrixEyebrow: "03 / FINANCIAL ARCHITECTURE",
    matrixHeading: "Production capabilities across every financial layer.",
    matrixDesc:
      "From customer onboarding and real-time ledgers to regulatory reporting, every component is engineered for auditability.",
    matrixColumns: [
      {
        eyebrow: "CORE BANKING & PAYMENTS",
        badge: "Most Requested",
        featured: true,
        title: "Ledgers, Wallets & Payment Rails",
        description:
          "Multi-currency double-entry ledgers, escrow flows, ACH/FedNow/SEPA integrations, and automated daily bank reconciliation.",
        tags: ["PostgreSQL", "Stripe Connect", "Plaid", "FedNow", "Idempotency"],
        bars: [
          { label: "Ledger Accuracy", pct: "100%", accent: true },
          { label: "Reconciliation Automation", pct: "96%" },
        ],
        footerLabel: "Isolation",
        footerValue: "Serializable + Event Log",
      },
      {
        eyebrow: "WEALTH & TRADING",
        badge: "Sub-10ms",
        title: "Portfolios, Quotes & Execution",
        description:
          "Real-time WebSocket market feeds, FIX/REST order routing, tax-lot accounting, and advisor/client reporting portals.",
        tags: ["Go", "WebSockets", "TimescaleDB", "React", "FIX"],
        bars: [
          { label: "Feed Responsiveness", pct: "98%" },
          { label: "Pre-Trade Guardrails", pct: "99%", accent: true },
        ],
        footerLabel: "Streaming",
        footerValue: "Timescale + Redis Pub/Sub",
      },
      {
        eyebrow: "COMPLIANCE & RISK",
        badge: "SOC 2 / PCI",
        title: "KYC/KYB, AML & Audit Readiness",
        description:
          "Automated identity verification, sanctions screening, role-based approvals, PII field encryption, and immutable audit trails.",
        tags: ["Alloy / Persona", "RBAC", "KMS Encryption", "SIEM"],
        bars: [
          { label: "Access Governance", pct: "99%", accent: true },
          { label: "Audit Completeness", pct: "100%" },
        ],
        footerLabel: "Security",
        footerValue: "Zero-Trust + KMS",
      },
    ],
    scaleEyebrow: "04 / GOVERNANCE & RESILIENCE",
    scaleHeading: "Engineered to pass enterprise security and compliance reviews.",
    scaleDesc:
      "Financial buyers inspect every boundary. We build tenant isolation, encryption, and recovery drills in from day one.",
    scaleCards: [
      {
        num: "01",
        badge: "ZERO-DOWNTIME",
        highlight: true,
        title: "Multi-Region Active Failover",
        description:
          "Synchronous database standbys, health-checked API gateways, and idempotent retries prevent dropped transactions during cloud incidents.",
      },
      {
        num: "02",
        badge: "PCI & SOC 2",
        title: "Tokenized Card & PII Boundaries",
        description:
          "Keep sensitive PAN and SSN payloads isolated in vaulted enclaves with KMS envelope encryption and scoped service tokens.",
      },
      {
        num: "03",
        badge: "OBSERVABILITY",
        title: "Real-Time Anomaly & Fraud Alerts",
        description:
          "OpenTelemetry traces paired with velocity triggers flag unusual payout spikes, failed auth bursts, or reconciliation drift immediately.",
      },
      {
        num: "04",
        badge: "100% IP",
        title: "Full Repository & Cloud Ownership",
        description:
          "Every line of TypeScript, Go, Python, and Terraform lives in your organization's GitHub and cloud accounts with zero lock-in.",
      },
    ],
    faqEyebrow: "FINANCIAL SERVICES FAQ",
    faqHeading: "Common questions on FinTech builds",
    faqDesc:
      "Answers on ledger architecture, compliance boundaries, third-party rails, and security.",
    faqs: [
      {
        question: "How do you guarantee no double-charges or race conditions in payment flows?",
        paragraphs: [
          "We enforce client-generated idempotency keys, serializable database transactions, and append-only double-entry journal postings so retries never duplicate balances.",
        ],
      },
      {
        question: "Can you integrate with Plaid, Stripe Connect, Dwolla, or legacy core banking APIs?",
        paragraphs: [
          "Yes. We build resilient adapter layers with webhook signature verification, dead-letter queues, and automated T+0 reconciliation across modern and legacy rails.",
        ],
      },
      {
        question: "How do you support SOC 2, PCI-DSS, or SEC/FINRA audit requirements?",
        paragraphs: [
          "We implement least-privilege RBAC, immutable audit logs for every state transition, encrypted PII columns, and CI/CD SAST/dependency checks inside your VPC.",
        ],
      },
      {
        question: "Do you build both client-facing portals and internal compliance/ops tools?",
        paragraphs: [
          "Yes—including investor/borrower web & mobile apps as well as internal underwriting queues, manual review dashboards, and reconciliation consoles.",
        ],
      },
    ],
    bottomCta: {
      heading: "Ready to build your financial platform?",
      description:
        "Share your product scope, payment rails, and compliance requirements. A senior architect replies within one business day.",
      primaryCta: { label: "Scope a FinTech Build", href: "/contact?topic=finance" },
      secondaryCta: { label: "View Case Studies", href: "/portfolio" },
    },
  },

  ecommerce: {
    slug: "ecommerce",
    topic: "ecommerce",
    badge: "eCommerce & Retail",
    eyebrow: "01 / ECOMMERCE & RETAIL ENGINEERING",
    titlePrefix: "Commerce platforms built for ",
    titleHighlight: "high-volume conversion",
    subtitle:
      "Sagmetic Infotech engineers headless Next.js storefronts, Shopify Plus extensions, ERP/WMS inventory sync, and sub-second product search for brands shipping at scale.",
    primaryCta: "Scope a Commerce Build",
    secondaryCta: "Explore Architecture",
    visualizerTitle: "Checkout & Inventory Sync Visualizer",
    visualizerStatus: "Healthy • Peak Traffic Ready",
    telemetry: [
      { label: "LCP Speed", value: "<0.9 s" },
      { label: "Checkout SLA", value: "99.99%", accent: true },
      { label: "Inventory Sync", value: "Real-Time" },
      { label: "Peak Capacity", value: "50k+ RPS" },
    ],
    flowNodes: [
      {
        title: "1. Edge Storefront & Personalization",
        subtitle: "Next.js RSC • Edge caching • Localized pricing & currency",
        badge: "<900MS LCP",
      },
      {
        title: "2. Vector & Faceted Catalog Search",
        subtitle: "Instant typo-tolerant search • Variant & bundle availability",
        badge: "<25MS",
      },
      {
        title: "3. Cart, Promotions & Checkout API",
        subtitle: "Atomic stock reservation • Tax/shipping calc • Multi-gateway",
        badge: "ZERO OVERSALE",
      },
      {
        title: "4. ERP / WMS / 3PL Order Routing",
        subtitle: "NetSuite / SAP / ShipBob sync • Automated split fulfillment",
        badge: "SYNCED",
      },
    ],
    consoleIdle: '// Click "Simulate Peak Order" to trace checkout & warehouse routing...',
    consoleActive: [
      "> [00:00.018] Edge storefront served cached PDP + live variant stock",
      "> [00:00.042] Atomic Redis inventory reservation locked (sku=SKU-4092)",
      "> [00:00.115] Payment captured & tax ledger finalized",
      "> [00:00.160] Order routed to nearest 3PL warehouse (US-EAST-2)",
    ],
    simulateLabel: "Simulate Peak Order",
    stats: [
      { value: "4.1x", label: "Faster ERP sync", note: "Real-time inventory" },
      { value: "<0.9s", label: "Page load LCP", note: "Edge SSR storefronts" },
      { value: "99.99%", label: "Peak uptime", note: "Black Friday ready" },
      { value: "+22%", label: "Conversion lift", note: "Frictionless checkout" },
    ],
    modesEyebrow: "02 / COMMERCE WORKLOADS",
    modesHeading: "Pick the commerce architecture that fits your growth.",
    modesDesc:
      "Compare headless Next.js storefronts, high-concurrency ERP/WMS inventory sync, and custom B2B ordering portals.",
    modes: [
      {
        id: "headless",
        label: "Headless Storefront",
        outcomeBadge: "<0.9s Edge LCP",
        timeline: "5–7 Weeks to Launch",
        metrics: [
          { label: "Core Web Vitals (LCP)", value: "98% (<0.9s Edge)", pct: "98%", accent: true },
          { label: "SEO Indexability", value: "100% (Server Rendered)", pct: "100%" },
          { label: "Bundle & Upsell Flex", value: "95% (Custom Cart)", pct: "95%", accent: true },
          { label: "Multi-Region Currency", value: "97% (Edge Geo-Route)", pct: "97%" },
        ],
        recTitle: "Next.js Headless + Shopify Plus / Medusa",
        recDesc:
          "Best for D2C brands outgrowing rigid templates that need sub-second page transitions, custom bundle builders, and international localization.",
        deliverables: [
          "Sub-second SSR product & collection pages",
          "Custom bundle builder, subscriptions & slide-out cart",
          "Typo-tolerant faceted search & variant availability",
          "Localized multi-currency & SEO 301 migration",
        ],
        stackTags: ["Next.js", "Shopify Plus", "Algolia", "Edge CDN"],
      },
      {
        id: "erp-sync",
        label: "ERP & 3PL Sync",
        outcomeBadge: "4.1x Faster Sync",
        timeline: "4–6 Weeks to Cutover",
        metrics: [
          { label: "Stock Accuracy", value: "99% (Atomic Locks)", pct: "99%", accent: true },
          { label: "Sync Throughput", value: "96% (4.1x Baseline)", pct: "96%" },
          { label: "Oversell Prevention", value: "100% (Redis Reserve)", pct: "100%", accent: true },
          { label: "Retry Resilience", value: "98% (Dead-Letter)", pct: "98%" },
        ],
        recTitle: "Event-Driven ERP, WMS & 3PL Bridge",
        recDesc:
          "Built for multi-warehouse retailers connecting Shopify, NetSuite, SAP, or custom fulfillment centers without stock drift or dropped webhooks.",
        deliverables: [
          "Bi-directional NetSuite, SAP & ShipBob order sync",
          "Atomic cart stock reservation to stop overselling",
          "Smart multi-warehouse split-fulfillment routing",
          "Automated returns, tracking & reconciliation queues",
        ],
        stackTags: ["Node.js", "PostgreSQL", "Redis", "NetSuite / SAP"],
      },
      {
        id: "b2b-portal",
        label: "B2B Wholesale Portal",
        outcomeBadge: "5,000+ SKU Orders",
        timeline: "6–8 Weeks to Rollout",
        metrics: [
          { label: "Contract Price Speed", value: "97% (Tiered Cache)", pct: "97%" },
          { label: "Bulk CSV Order Support", value: "95% (5,000+ SKUs)", pct: "95%", accent: true },
          { label: "Net-30 / PO Approval", value: "99% (Credit Limits)", pct: "99%", accent: true },
          { label: "ERP Invoice Sync", value: "96% (Automated)", pct: "96%" },
        ],
        recTitle: "Custom B2B Procurement & Dealer Portal",
        recDesc:
          "Ideal for wholesale distributors and manufacturers needing account-specific contract pricing, PO approvals, and bulk reorder workflows.",
        deliverables: [
          "Account-specific contract pricing & volume tiers",
          "Fast bulk CSV / SKU quick-order uploaders",
          "Multi-role PO approval & Net-30 credit workflows",
          "Automated ERP invoice & statement sync",
        ],
        stackTags: ["React", "PostgreSQL", "Stripe B2B", "ERP Sync"],
      },
    ],
    matrixEyebrow: "03 / COMMERCE STACK",
    matrixHeading: "Built for every stage from discovery to doorstep.",
    matrixDesc:
      "We pair high-converting frontend experiences with rock-solid inventory, fulfillment, and analytics backends.",
    matrixColumns: [
      {
        eyebrow: "STOREFRONT & CONVERSION",
        badge: "Core",
        featured: true,
        title: "Headless Next.js & Shopify Plus",
        description:
          "Custom PDPs, sub-second faceted search, subscription/bundle builders, and localized multi-currency checkouts.",
        tags: ["Next.js", "Shopify Plus", "Algolia", "Stripe", "Edge CDN"],
        bars: [
          { label: "Mobile Checkout Speed", pct: "98%", accent: true },
          { label: "Core Web Vitals", pct: "97%" },
        ],
        footerLabel: "Rendering",
        footerValue: "ISR + Edge Middleware",
      },
      {
        eyebrow: "OPERATIONS & FULFILLMENT",
        badge: "4.1x Sync",
        title: "OMS, ERP & 3PL Automation",
        description:
          "Bi-directional NetSuite/SAP sync, smart warehouse routing, print-on-demand hooks, and automated returns portals.",
        tags: ["Node.js", "PostgreSQL", "Redis", "NetSuite", "Webhooks"],
        bars: [
          { label: "Inventory Freshness", pct: "99%" },
          { label: "Fulfillment Routing", pct: "96%", accent: true },
        ],
        footerLabel: "Reliability",
        footerValue: "Idempotent Queues",
      },
      {
        eyebrow: "RETENTION & AI",
        badge: "Personalized",
        title: "AI Merchandising & Attribution",
        description:
          "Semantic product recommendations, visual search, customer LTV cohorts, and server-side conversion tracking.",
        tags: ["pgvector", "ClickHouse", "Segment", "Klaviyo", "AI Search"],
        bars: [
          { label: "Search Relevance", pct: "95%", accent: true },
          { label: "Attribution Accuracy", pct: "97%" },
        ],
        footerLabel: "Analytics",
        footerValue: "Server-Side Events",
      },
    ],
    scaleEyebrow: "04 / PEAK SCALE & RELIABILITY",
    scaleHeading: "Zero downtime on your biggest launch days.",
    scaleDesc:
      "Flash drops, seasonal spikes, and viral campaigns won't stall your cart or corrupt your warehouse counts.",
    scaleCards: [
      {
        num: "01",
        badge: "50K+ RPS",
        highlight: true,
        title: "Flash-Sale & Drop Readiness",
        description:
          "Edge-cached catalog pages paired with Redis atomic stock locks handle massive traffic spikes without database lockups.",
      },
      {
        num: "02",
        badge: "OMNICHANNEL",
        title: "Unified Online, POS & Wholesale",
        description:
          "Keep D2C storefronts, retail POS registers, and B2B wholesale portals synchronized against one authoritative inventory ledger.",
      },
      {
        num: "03",
        badge: "ZERO LOCK-IN",
        title: "Clean Migrations Without SEO Drops",
        description:
          "Automated 301 redirect maps, structured schema.org JSON-LD, and parallel shadow testing protect organic rankings during replatforming.",
      },
      {
        num: "04",
        badge: "OBSERVABILITY",
        title: "Cart-Drop & Funnel Telemetry",
        description:
          "Real-time alerts on payment gateway errors, shipping API timeouts, or checkout abandonment anomalies.",
      },
    ],
    faqEyebrow: "ECOMMERCE FAQ",
    faqHeading: "Common questions on retail & commerce builds",
    faqDesc:
      "Answers on Shopify Plus vs. custom headless, ERP sync, and peak-traffic scaling.",
    faqs: [
      {
        question: "Should we go headless with Next.js or stay on native Shopify Plus?",
        paragraphs: [
          "If your catalog needs custom configurators, sub-second multi-region UX, or complex B2B pricing, headless Next.js + Shopify Plus Storefront API wins. We help you choose based on ROI, not hype.",
        ],
      },
      {
        question: "Can you sync our storefront with NetSuite, SAP, or custom 3PL warehouses?",
        paragraphs: [
          "Yes. We build queue-backed sync services with idempotent retries and reconciliation jobs so inventory, orders, and tracking numbers stay accurate in real time.",
        ],
      },
      {
        question: "How do you protect SEO rankings during a site migration?",
        paragraphs: [
          "We preserve URL structures, generate automated 301 redirect tables, maintain structured metadata, and run pre-launch crawl diffs before cutover.",
        ],
      },
      {
        question: "Do you support custom B2B wholesale features like Net-30 and bulk CSV ordering?",
        paragraphs: [
          "Yes—we build tiered contract pricing, company-level permissions, PO approval workflows, and fast bulk SKU uploaders.",
        ],
      },
    ],
    bottomCta: {
      heading: "Ready to scale your commerce platform?",
      description:
        "Tell us about your storefront, ERP/WMS integrations, and conversion goals. A senior architect replies within one business day.",
      primaryCta: { label: "Scope a Commerce Build", href: "/contact?topic=ecommerce" },
      secondaryCta: { label: "View Case Studies", href: "/portfolio" },
    },
  },

  "marketing-agencies": {
    slug: "marketing-agencies",
    topic: "marketing-agencies",
    badge: "Marketing Agencies & MarTech",
    eyebrow: "01 / MARKETING AGENCY ENGINEERING",
    titlePrefix: "MarTech & white-label builds for ",
    titleHighlight: "high-velocity agencies",
    subtitle:
      "Sagmetic Infotech partners with digital, performance, and creative agencies to ship white-label web platforms, multi-client attribution dashboards, and AI content workflows on deadline.",
    primaryCta: "Scope an Agency Partnership",
    secondaryCta: "Explore Capabilities",
    visualizerTitle: "Multi-Client Attribution & Delivery Pipeline",
    visualizerStatus: "Active • 100% White-Label",
    telemetry: [
      { label: "Delivery Speed", value: "2–4 Wks" },
      { label: "Client SLA", value: "99.98%", accent: true },
      { label: "White-Label", value: "100%" },
      { label: "Ad Channels", value: "Unified" },
    ],
    flowNodes: [
      {
        title: "1. Ad & CRM Connector Ingestion",
        subtitle: "Meta • Google Ads • TikTok • HubSpot • Salesforce",
        badge: "AUTO-SYNC",
      },
      {
        title: "2. Attribution & Warehouse Core",
        subtitle: "ClickHouse / BigQuery • Multi-touch ROAS & LTV models",
        badge: "SUB-SECOND",
      },
      {
        title: "3. White-Label Client Portals",
        subtitle: "Custom domain • Branded reports • Live campaign approvals",
        badge: "BRANDED",
      },
      {
        title: "4. High-Converting Campaign Sites",
        subtitle: "Next.js • Headless CMS • 98+ Lighthouse performance",
        badge: "SHIPPED",
      },
    ],
    consoleIdle: '// Click "Simulate Sync" to trace multi-channel ad attribution...',
    consoleActive: [
      "> [00:00.012] Pulled 1.4M impressions across Meta, Google & TikTok",
      "> [00:00.038] Joined CRM conversions with UTM & server-side CAPI",
      "> [00:00.064] Updated client ROAS cohort tables in BigQuery",
      "> [00:00.089] Refreshed white-label agency portal for 24 client workspaces",
    ],
    simulateLabel: "Simulate Sync",
    stats: [
      { value: "100%", label: "White-label", note: "Your brand, your repo" },
      { value: "2–4w", label: "Campaign launches", note: "Fixed sprint delivery" },
      { value: "98+", label: "Lighthouse score", note: "Core Web Vitals" },
      { value: "Billions", label: "Events / month", note: "AdTech attribution" },
    ],
    modesEyebrow: "02 / AGENCY & MARTECH BUILDS",
    modesHeading: "Engineering capacity built for agency margins.",
    modesDesc:
      "Compare white-label client websites, multi-tenant reporting portals, and AI campaign automation workflows.",
    modes: [
      {
        id: "attribution",
        label: "Client Reporting Portal",
        outcomeBadge: "<400ms ROAS Queries",
        timeline: "4–6 Weeks to Launch",
        metrics: [
          { label: "Query Response Time", value: "98% (<400ms)", pct: "98%", accent: true },
          { label: "Tenant Isolation", value: "100% (Per-Client Org)", pct: "100%" },
          { label: "Connector Coverage", value: "95% (Ads + CRM)", pct: "95%", accent: true },
          { label: "Manual Deck Hours Saved", value: "92% (Live Dashboards)", pct: "92%" },
        ],
        recTitle: "Multi-Tenant White-Label Reporting",
        recDesc:
          "Eliminate manual spreadsheet reporting with live, branded client portals unifying paid media spend, CRM pipeline, and true ROAS.",
        deliverables: [
          "Automated Meta, Google, TikTok & CRM connectors",
          "White-label client portals on your agency domain",
          "Server-side conversion API (CAPI) & UTM attribution",
          "Scheduled executive PDF & Slack digest exports",
        ],
        stackTags: ["BigQuery", "ClickHouse", "HubSpot", "React"],
      },
      {
        id: "campaigns",
        label: "Headless CMS & Landers",
        outcomeBadge: "98+ Lighthouse",
        timeline: "2–4 Weeks per Launch",
        metrics: [
          { label: "Lighthouse Performance", value: "99% (98+ Score)", pct: "99%", accent: true },
          { label: "Marketer Publish Speed", value: "96% (Visual Blocks)", pct: "96%" },
          { label: "A/B Split Flexibility", value: "94% (Edge Middleware)", pct: "94%", accent: true },
          { label: "CRM Lead Capture", value: "100% (Zero-Drop)", pct: "100%" },
        ],
        recTitle: "High-Velocity Next.js + Headless CMS",
        recDesc:
          "Give your clients' marketing teams modular Sanity/Storyblok/Contentful blocks that launch in minutes with near-instant page loads.",
        deliverables: [
          "Pixel-accurate Figma-to-Next.js marketing builds",
          "Reusable Sanity / Contentful visual page blocks",
          "Edge A/B split testing with zero layout flicker",
          "Zero-drop form capture synced to client CRMs",
        ],
        stackTags: ["Next.js", "Sanity CMS", "Edge Middleware", "WCAG AA"],
      },
      {
        id: "ai-ops",
        label: "AI Creative & Lead Ops",
        outcomeBadge: "<2s Lead Routing",
        timeline: "3–4 Weeks to Deploy",
        metrics: [
          { label: "Lead Enrichment Speed", value: "97% (<2s Routing)", pct: "97%", accent: true },
          { label: "Brand Voice Consistency", value: "94% (Guardrailed)", pct: "94%" },
          { label: "CRM Hygiene", value: "98% (Auto-Dedupe)", pct: "98%", accent: true },
          { label: "Slack / Email Alerts", value: "99% (Real-Time)", pct: "99%" },
        ],
        recTitle: "Automated Lead Scoring & Creative Ops",
        recDesc:
          "Connect inbound forms, enrichment APIs, AI copy/brief generators, and HubSpot/Salesforce routing so your agency scales without extra headcount.",
        deliverables: [
          "Real-time firmographic enrichment & ICP scoring",
          "Brand-grounded AI brief & ad copy assistants",
          "Automated HubSpot / Salesforce dedupe & routing",
          "Instant Slack alerts for high-intent accounts",
        ],
        stackTags: ["Claude / OpenAI", "HubSpot", "Salesforce", "Slack"],
      },
    ],
    matrixEyebrow: "03 / AGENCY CAPABILITIES",
    matrixHeading: "Your silent senior engineering arm.",
    matrixDesc:
      "We integrate into your account workflows—under strict NDA—to deliver builds your clients rave about.",
    matrixColumns: [
      {
        eyebrow: "WHITE-LABEL DELIVERY",
        badge: "NDA Protected",
        featured: true,
        title: "Websites, Apps & Client Builds",
        description:
          "Pixel-accurate Figma-to-Next.js builds, interactive WebGL/motion microsites, and custom SaaS tools delivered under your agency banner.",
        tags: ["Next.js", "Sanity", "Webflow/Custom", "Shopify", "GSAP/Motion"],
        bars: [
          { label: "Design Fidelity", pct: "99%", accent: true },
          { label: "On-Time Launch Rate", pct: "97%" },
        ],
        footerLabel: "Collaboration",
        footerValue: "White-Label Slack + Repo",
      },
      {
        eyebrow: "MARTECH & DATA",
        badge: "AdTech Scale",
        title: "Attribution & BI Dashboards",
        description:
          "Automated ETL pipelines from ad networks and CRMs into BigQuery or ClickHouse powering branded client analytics portals.",
        tags: ["BigQuery", "ClickHouse", "Meta CAPI", "HubSpot", "React"],
        bars: [
          { label: "Pipeline Reliability", pct: "98%" },
          { label: "Query Speed", pct: "97%", accent: true },
        ],
        footerLabel: "Throughput",
        footerValue: "Billions of Impressions",
      },
      {
        eyebrow: "INTERNAL AI & OPS",
        badge: "Productivity",
        title: "AI Briefs, QA & Reporting Bots",
        description:
          "Custom RAG assistants trained on client brand guidelines, automated campaign QA checks, and Slack-based reporting copilots.",
        tags: ["Claude / OpenAI", "MCP", "n8n / Custom", "Slack Apps"],
        bars: [
          { label: "Ops Hours Saved", pct: "93%", accent: true },
          { label: "Workflow Accuracy", pct: "96%" },
        ],
        footerLabel: "Automation",
        footerValue: "Human-in-the-Loop",
      },
    ],
    scaleEyebrow: "04 / AGENCY PARTNERSHIP MODEL",
    scaleHeading: "Built to protect your client relationships and margins.",
    scaleDesc:
      "Predictable sprint pricing, direct senior engineer access, and zero surprise scope creep.",
    scaleCards: [
      {
        num: "01",
        badge: "WHITE-LABEL",
        highlight: true,
        title: "Strict NDA & Invisible Partnership",
        description:
          "We can join client calls as your engineering team or stay completely behind the scenes while committing directly to your repos.",
      },
      {
        num: "02",
        badge: "MARGIN SAFE",
        title: "Predictable Retainer or Fixed Bids",
        description:
          "Clear milestone estimates before you pitch the client so your agency preserves healthy engineering margins.",
      },
      {
        num: "03",
        badge: "FAST TURNAROUND",
        title: "48-Hour Scoping & Rapid Prototypes",
        description:
          "Need a working interactive prototype for a pitch deck? We turn around clickable builds in days, not weeks.",
      },
      {
        num: "04",
        badge: "CLEAN HANDOVER",
        title: "Accessible, SEO-Clean Production Code",
        description:
          "Every build ships with semantic HTML, WCAG AA contrast, structured metadata, and 95+ Core Web Vitals.",
      },
    ],
    faqEyebrow: "MARKETING AGENCIES FAQ",
    faqHeading: "Common questions from agency partners",
    faqDesc:
      "Answers on white-label workflows, NDA protection, MarTech integrations, and retainers.",
    faqs: [
      {
        question: "Do you work strictly white-label under our agency's NDA?",
        paragraphs: [
          "Yes. We routinely operate under mutual NDA—either completely behind the scenes or representing your agency's engineering department on client calls.",
        ],
      },
      {
        question: "Can you build custom attribution dashboards across Meta, Google, and HubSpot?",
        paragraphs: [
          "Yes. We build automated ingestion pipelines and sub-second ClickHouse/BigQuery dashboards with server-side conversion APIs (CAPI) and branded client logins.",
        ],
      },
      {
        question: "How fast can you take a Figma design to a live Next.js site?",
        paragraphs: [
          "Typical marketing sites and campaign microsites ship in 2–4 weeks with full headless CMS integration and 95+ Lighthouse scores.",
        ],
      },
      {
        question: "Can we scale engineering capacity up and down between client pitches?",
        paragraphs: [
          "Yes. Agencies use both our fixed-scope project model for one-off builds and flexible monthly engineering pods for ongoing retainers.",
        ],
      },
    ],
    bottomCta: {
      heading: "Need a reliable engineering arm for your agency?",
      description:
        "Share your upcoming client pitch, MarTech build, or white-label backlog. A senior lead replies within one business day.",
      primaryCta: { label: "Scope an Agency Build", href: "/contact?topic=marketing-agencies" },
      secondaryCta: { label: "View Case Studies", href: "/portfolio" },
    },
  },

  "real-estate": {
    slug: "real-estate",
    topic: "real-estate",
    badge: "PropTech & Real Estate",
    eyebrow: "01 / REAL ESTATE & PROPTECH ENGINEERING",
    titlePrefix: "PropTech platforms built for ",
    titleHighlight: "high-trust transactions",
    subtitle:
      "Sagmetic Infotech builds MLS/IDX property search portals, automated valuation engines, landlord-tenant ops, and digital closing workflows—proven across platforms like emoov.",
    primaryCta: "Scope a PropTech Build",
    secondaryCta: "Explore Architecture",
    visualizerTitle: "Property Listing & Transaction Flow",
    visualizerStatus: "Live • MLS & GIS Synced",
    telemetry: [
      { label: "Map Search", value: "<35 ms" },
      { label: "Ops Saved", value: "62%", accent: true },
      { label: "MLS Sync", value: "Real-Time" },
      { label: "Doc Sign", value: "Audited" },
    ],
    flowNodes: [
      {
        title: "1. MLS / IDX & GIS Ingestion",
        subtitle: "RESO Web API • PostGIS polygon bounds • Photo CDN",
        badge: "SYNCED",
      },
      {
        title: "2. Geo-Spatial Search & Valuations",
        subtitle: "Map clustering • Comps engine • Saved alert triggers",
        badge: "<35MS",
      },
      {
        title: "3. Viewing, Offer & Tenant Ops",
        subtitle: "Automated calendar • KYC/credit checks • Offer rooms",
        badge: "62% LESS OPS",
      },
      {
        title: "4. Digital Contracts & Escrow",
        subtitle: "Compliant e-sign • Audit trails • Automated payouts",
        badge: "VERIFIED",
      },
    ],
    consoleIdle: '// Click "Simulate Offer" to trace a PropTech listing-to-offer workflow...',
    consoleActive: [
      "> [00:00.015] PostGIS polygon query returned 142 active listings",
      "> [00:00.041] Valuation comp model refreshed (confidence=94.2%)",
      "> [00:00.078] Buyer viewing & KYC verification approved automatically",
      "> [00:00.110] Digital offer packet & audit trail dispatched to seller",
    ],
    simulateLabel: "Simulate Offer",
    stats: [
      { value: "62%", label: "Manual ops saved", note: "Automated workflows" },
      { value: "<35ms", label: "Geo-map search", note: "PostGIS + vector" },
      { value: "100%", label: "Audit-ready docs", note: "E-sign & KYC" },
      { value: "99.98%", label: "Portal uptime", note: "Multi-region cloud" },
    ],
    modesEyebrow: "02 / PROPTECH WORKLOADS",
    modesHeading: "Architectures for every real estate business model.",
    modesDesc:
      "Compare geo-spatial property marketplaces, automated landlord-tenant portals, and AI valuation/document workflows.",
    modes: [
      {
        id: "marketplace",
        label: "Geo-Spatial Marketplace",
        outcomeBadge: "<35ms Map Search",
        timeline: "6–8 Weeks to Launch",
        metrics: [
          { label: "Polygon Query Speed", value: "97% (<35ms PostGIS)", pct: "97%", accent: true },
          { label: "MLS / RESO Freshness", value: "98% (Delta Webhooks)", pct: "98%" },
          { label: "SEO Listing Pages", value: "100% (SSR City/Zip)", pct: "100%", accent: true },
          { label: "Saved Alert Delivery", value: "96% (Instant Push)", pct: "96%" },
        ],
        recTitle: "High-Speed Property Discovery Portal",
        recDesc:
          "Best for residential, commercial, and short-term rental marketplaces needing instant map clustering, boundary search, and SEO city pages.",
        deliverables: [
          "RESO Web API & regional MLS ingestion pipelines",
          "Interactive Mapbox / PostGIS boundary & polygon search",
          "Programmatic SSR neighborhood & listing SEO pages",
          "Instant saved-search email & push notifications",
        ],
        stackTags: ["Next.js", "PostGIS", "Mapbox", "RESO API"],
      },
      {
        id: "ops-portal",
        label: "Landlord & Tenant Ops",
        outcomeBadge: "62% Less Manual Ops",
        timeline: "5–7 Weeks to Rollout",
        metrics: [
          { label: "Manual Ops Reduction", value: "96% (62% Fewer Touches)", pct: "96%", accent: true },
          { label: "Automated Rent & Ledger", value: "99% (ACH / Stripe)", pct: "99%" },
          { label: "Maintenance Routing", value: "94% (Vendor SLA)", pct: "94%", accent: true },
          { label: "Tenant Screening", value: "98% (KYC + Credit)", pct: "98%" },
        ],
        recTitle: "End-to-End Property Management Suite",
        recDesc:
          "Built for operators and brokerages automating viewing scheduling, tenant screening, lease renewals, and maintenance ticketing.",
        deliverables: [
          "Automated viewing calendars & agent availability sync",
          "Digital offer rooms with KYC & credit screening",
          "Compliant e-signature leases & rent/escrow ledgers",
          "Vendor maintenance ticketing & inspection mobile app",
        ],
        stackTags: ["Node.js", "PostgreSQL", "Stripe", "DigitalSign"],
      },
      {
        id: "valuation-ai",
        label: "AI Valuations & Leases",
        outcomeBadge: "<8s Lease Review",
        timeline: "4–6 Weeks to Pilot",
        metrics: [
          { label: "Lease Abstraction Speed", value: "98% (<8s per PDF)", pct: "98%", accent: true },
          { label: "Citation Grounding", value: "99% (Page-Linked)", pct: "99%" },
          { label: "Comp Matching Accuracy", value: "93% (Geo + Features)", pct: "93%", accent: true },
          { label: "Audit Trail", value: "100% (Immutable)", pct: "100%" },
        ],
        recTitle: "AI Lease Abstraction & AVM Engine",
        recDesc:
          "Ideal for CRE funds and brokerages extracting clauses, escalation schedules, and renewal dates from 100-page commercial leases.",
        deliverables: [
          "Page-cited extraction of rent rolls & escalation clauses",
          "Automated renewal & critical-date alert calendars",
          "Geo-spatial comparable sales & AVM confidence scoring",
          "Investor & fund portfolio performance dashboards",
        ],
        stackTags: ["Python", "pgvector", "Claude / OpenAI", "OCR"],
      },
    ],
    matrixEyebrow: "03 / PROPTECH STACK",
    matrixHeading: "Digital infrastructure for modern real estate.",
    matrixDesc:
      "Proven patterns from platforms like emoov and GlobalListings—combining fast search, workflow automation, and trusted transactions.",
    matrixColumns: [
      {
        eyebrow: "DISCOVERY & MLS",
        badge: "Core",
        featured: true,
        title: "IDX/RESO Search & Map UX",
        description:
          "PostGIS spatial indexing, interactive map boundaries, saved-search alerts, and programmatic SEO neighborhood pages.",
        tags: ["Next.js", "PostGIS", "RESO API", "Mapbox", "Redis"],
        bars: [
          { label: "Map Pan Responsiveness", pct: "98%", accent: true },
          { label: "Organic SEO Coverage", pct: "97%" },
        ],
        footerLabel: "Spatial Engine",
        footerValue: "PostgreSQL + PostGIS",
      },
      {
        eyebrow: "TRANSACTIONS & OPS",
        badge: "62% Less Ops",
        title: "Showings, Offers & E-Sign",
        description:
          "Automated showing calendars, digital offer rooms, landlord/broker dashboards, and compliant e-signature workflows.",
        tags: ["Node.js", "Laravel", "DigitalSign", "Stripe", "Calendars"],
        bars: [
          { label: "Workflow Automation", pct: "96%" },
          { label: "Audit Compliance", pct: "99%", accent: true },
        ],
        footerLabel: "Case Proven",
        footerValue: "emoov & GetShowing",
      },
      {
        eyebrow: "DATA & AI",
        badge: "CRE & AVM",
        title: "Valuations & Lease Intelligence",
        description:
          "Automated valuation models, commercial lease PDF extraction, and investor portfolio performance reporting.",
        tags: ["Python", "pgvector", "Claude / OpenAI", "OCR"],
        bars: [
          { label: "Extraction Precision", pct: "97%", accent: true },
          { label: "Citation Traceability", pct: "99%" },
        ],
        footerLabel: "Intelligence",
        footerValue: "Page-Cited RAG",
      },
    ],
    scaleEyebrow: "04 / SCALE & TRUST",
    scaleHeading: "Built for multi-market listings and regulated closings.",
    scaleDesc:
      "Fast photo delivery, strict tenant data isolation, and reliable CRM/MLS synchronization.",
    scaleCards: [
      {
        num: "01",
        badge: "HIGH-RES CDN",
        highlight: true,
        title: "Edge Image & Virtual Tour Delivery",
        description:
          "Responsive WebP/AVIF property galleries, floorplans, and 3D tour embeds optimized for mobile buyers on cellular networks.",
      },
      {
        num: "02",
        badge: "MULTI-TENANT",
        title: "Brokerage, Agent & Owner RBAC",
        description:
          "Granular permissions separating listing agents, buyers, landlords, and compliance reviewers across every document.",
      },
      {
        num: "03",
        badge: "RESO / MLS",
        title: "Zero-Drift Listing Synchronization",
        description:
          "Incremental RESO Web API workers keep price changes, pending statuses, and open houses accurate within minutes.",
      },
      {
        num: "04",
        badge: "100% IP",
        title: "Full Code & Data Ownership",
        description:
          "Own your proprietary valuation models, lead data, and platform source code with zero per-seat SaaS tax.",
      },
    ],
    faqEyebrow: "REAL ESTATE FAQ",
    faqHeading: "Common questions on PropTech builds",
    faqDesc:
      "Answers on MLS/IDX feeds, map performance, digital closings, and AI lease tools.",
    faqs: [
      {
        question: "Can you integrate with RESO Web API and regional MLS feeds?",
        paragraphs: [
          "Yes. We build normalized ingestion pipelines for RESO Web API and regional MLS feeds, handling media caching, status transitions, and deduplication.",
        ],
      },
      {
        question: "How do you keep map-based property search fast with hundreds of thousands of listings?",
        paragraphs: [
          "We use PostgreSQL with PostGIS spatial indexes, server-side marker clustering, and Redis viewport caching so map pans return in under 35ms.",
        ],
      },
      {
        question: "Can you automate showing scheduling, offers, and e-signatures in one portal?",
        paragraphs: [
          "Yes—similar to our work for emoov and GetShowing.com, we unify calendar availability, buyer verification, offer rooms, and audited e-signatures.",
        ],
      },
      {
        question: "Do you build mobile apps for agents and field inspections?",
        paragraphs: [
          "Yes, we ship iOS, Android, and React Native apps with offline photo capture, push notifications for showing requests, and GPS check-ins.",
        ],
      },
    ],
    bottomCta: {
      heading: "Ready to build your PropTech platform?",
      description:
        "Share your MLS feeds, workflow bottlenecks, or product roadmap. A senior architect replies within one business day.",
      primaryCta: { label: "Scope a PropTech Build", href: "/contact?topic=real-estate" },
      secondaryCta: { label: "View Case Studies", href: "/portfolio" },
    },
  },

  automotive: {
    slug: "automotive",
    topic: "automotive",
    badge: "Automotive & Mobility",
    eyebrow: "01 / AUTOMOTIVE & MOBILITY ENGINEERING",
    titlePrefix: "Automotive software built for ",
    titleHighlight: "connected fleets & retail",
    subtitle:
      "Sagmetic Infotech engineers digital retailing & VIN configurators, DMS/OEM integrations, connected-vehicle MQTT telemetry, and predictive fleet maintenance platforms.",
    primaryCta: "Scope an Automotive Build",
    secondaryCta: "Explore Architecture",
    visualizerTitle: "Connected Fleet & Digital Retail Pipeline",
    visualizerStatus: "Online • Telemetry Streaming",
    telemetry: [
      { label: "Telemetry Ingest", value: "50k+ / sec" },
      { label: "VIN Decode", value: "<15 ms", accent: true },
      { label: "DMS Sync", value: "Real-Time" },
      { label: "Fleet Uptime", value: "99.99%" },
    ],
    flowNodes: [
      {
        title: "1. Vehicle / VIN & Dealer Ingestion",
        subtitle: "OEM / DMS feeds • VIN decoding • Spec & trim normalization",
        badge: "<15MS",
      },
      {
        title: "2. Connected Telemetry & MQTT Broker",
        subtitle: "OBD-II / CAN bus • GPS geofencing • Battery & diagnostics",
        badge: "STREAMING",
      },
      {
        title: "3. Digital Retailing & Financing",
        subtitle: "Trade-in valuation • Lease/loan calc • Soft credit pull",
        badge: "CONVERSION",
      },
      {
        title: "4. Service Bay & Fleet Predictive Ops",
        subtitle: "DTC fault alerts • Automated bay scheduling • Parts sync",
        badge: "PROACTIVE",
      },
    ],
    consoleIdle: '// Click "Simulate Telemetry" to trace vehicle diagnostics & fleet routing...',
    consoleActive: [
      "> [00:00.011] MQTT packet ingested: vin=1HGCM82633A004352 (soc=84%)",
      "> [00:00.024] TimescaleDB anomaly check: brake_pad_wear=threshold_warn",
      "> [00:00.049] DMS service bay slot reserved at nearest dealer",
      "> [00:00.072] Fleet manager & driver mobile app alerted",
    ],
    simulateLabel: "Simulate Telemetry",
    stats: [
      { value: "50k+", label: "Events / sec", note: "MQTT fleet telemetry" },
      { value: "<15ms", label: "VIN & trim lookup", note: "Normalized catalog" },
      { value: "99.99%", label: "Connected uptime", note: "Multi-region broker" },
      { value: "3x", label: "Faster checkout", note: "Digital F&I flow" },
    ],
    modesEyebrow: "02 / AUTOMOTIVE WORKLOADS",
    modesHeading: "Software architectures across mobility and dealership ops.",
    modesDesc:
      "Compare connected-vehicle telemetry pipelines, digital retailing & F&I checkouts, and DMS/service-bay integrations.",
    modes: [
      {
        id: "telemetry",
        label: "Connected Fleet & IoT",
        outcomeBadge: "50k+ Events / Sec",
        timeline: "6–8 Weeks to Live",
        metrics: [
          { label: "Ingestion Throughput", value: "98% (50k+ msgs/sec)", pct: "98%", accent: true },
          { label: "Fault Detection Speed", value: "96% (<50ms Alert)", pct: "96%" },
          { label: "Time-Series Compression", value: "95% (TimescaleDB)", pct: "95%", accent: true },
          { label: "Offline Buffer Recovery", value: "99% (Edge Replay)", pct: "99%" },
        ],
        recTitle: "Real-Time Telematics & Predictive Maintenance",
        recDesc:
          "Best for EV startups, commercial fleets, and logistics operators streaming GPS, battery SoC, and OBD-II fault codes at scale.",
        deliverables: [
          "High-concurrency MQTT vehicle telemetry ingestion",
          "Live GPS geofencing, trip logs & EV battery health",
          "Automated DTC fault alerts & predictive maintenance",
          "Native iOS / Android driver & fleet companion apps",
        ],
        stackTags: ["Go", "MQTT", "TimescaleDB", "React Native"],
      },
      {
        id: "digital-retail",
        label: "Digital Retailing & VIN",
        outcomeBadge: "<15ms VIN Decode",
        timeline: "6–8 Weeks to Launch",
        metrics: [
          { label: "VIN Decode & Pricing", value: "99% (<15ms Cached)", pct: "99%", accent: true },
          { label: "F&I Payment Accuracy", value: "100% (Tax & Rebate)", pct: "100%" },
          { label: "Mobile Showroom UX", value: "96% (3D / Gallery)", pct: "96%", accent: true },
          { label: "DMS Lead Sync", value: "97% (CDK / Tekion)", pct: "97%" },
        ],
        recTitle: "End-to-End Online Vehicle Checkout",
        recDesc:
          "Built for dealer groups, OEMs, and used-car marketplaces enabling transparent monthly payment quotes, trade-in appraisals, and online reservations.",
        deliverables: [
          "VIN-level trim, option & OEM incentive decoding",
          "Penny-exact lease & loan calculators by ZIP tax rules",
          "Instant trade-in appraisal & online deposit checkout",
          "Real-time lead & deal-jacket sync into dealer DMS",
        ],
        stackTags: ["Next.js", "PostgreSQL", "Stripe", "CDK / Tekion"],
      },
      {
        id: "dms-service",
        label: "DMS & Service Scheduling",
        outcomeBadge: "Multi-Rooftop Sync",
        timeline: "5–7 Weeks to Rollout",
        metrics: [
          { label: "DMS Sync Reliability", value: "97% (CDK / Reynolds)", pct: "97%" },
          { label: "Bay Utilization Lift", value: "94% (Smart Slots)", pct: "94%", accent: true },
          { label: "Parts Availability Check", value: "96% (Live Lookup)", pct: "96%", accent: true },
          { label: "Customer SMS Updates", value: "99% (Automated)", pct: "99%" },
        ],
        recTitle: "Connected Service Bay & Parts Portal",
        recDesc:
          "Ideal for multi-rooftop dealerships and after-market chains automating appointment booking, parts reservation, and multi-point inspection approvals.",
        deliverables: [
          "Bi-directional CDK, Reynolds & Tekion DMS bridges",
          "Skill-matched service bay & loaner car scheduling",
          "Live parts availability & tablet inspection approvals",
          "Automated SMS status & recall notification flows",
        ],
        stackTags: ["Node.js", "Redis", "Kubernetes", "DMS APIs"],
      },
    ],
    matrixEyebrow: "03 / AUTOMOTIVE STACK",
    matrixHeading: "Connecting showrooms, service bays, and live vehicles.",
    matrixDesc:
      "We bridge legacy DMS systems with modern cloud telematics, mobile companion apps, and high-converting digital retail.",
    matrixColumns: [
      {
        eyebrow: "CONNECTED MOBILITY",
        badge: "50k+ / sec",
        featured: true,
        title: "IoT Telemetry & Companion Apps",
        description:
          "MQTT vehicle ingestion, TimescaleDB trip/health history, geofencing alerts, and native iOS/Android driver & EV charging apps.",
        tags: ["Go", "MQTT", "TimescaleDB", "React Native", "Swift/Kotlin"],
        bars: [
          { label: "Stream Reliability", pct: "99%", accent: true },
          { label: "Alert Latency", pct: "97%" },
        ],
        footerLabel: "Ingestion",
        footerValue: "MQTT + TimescaleDB",
      },
      {
        eyebrow: "DIGITAL RETAILING",
        badge: "VIN + F&I",
        title: "Inventory, Trade-In & Checkout",
        description:
          "VIN-level trim & option decoding, real-time penny-exact lease/loan calculators, digital F&I menus, and reservation deposits.",
        tags: ["Next.js", "TypeScript", "PostgreSQL", "Stripe", "Tax APIs"],
        bars: [
          { label: "Quote Accuracy", pct: "100%" },
          { label: "Checkout Speed", pct: "96%", accent: true },
        ],
        footerLabel: "Catalog",
        footerValue: "Normalized VIN Engine",
      },
      {
        eyebrow: "DEALER & FLEET OPS",
        badge: "DMS Bridge",
        title: "CDK, Tekion & Service Automation",
        description:
          "Bi-directional DMS adapters, parts inventory sync, automated service reminders, and multi-rooftop executive analytics.",
        tags: ["Node.js", "REST / SOAP", "Redis", "Kubernetes", "PowerBI/BI"],
        bars: [
          { label: "Adapter Resilience", pct: "97%", accent: true },
          { label: "Service Throughput", pct: "95%" },
        ],
        footerLabel: "Integration",
        footerValue: "Idempotent DMS Sync",
      },
    ],
    scaleEyebrow: "04 / RELIABILITY & SAFETY",
    scaleHeading: "Engineered for 24/7 fleet uptime and dealer-group scale.",
    scaleDesc:
      "Multi-rooftop RBAC, edge-resilient telemetry, and encrypted driver/customer records.",
    scaleCards: [
      {
        num: "01",
        badge: "HIGH INGEST",
        highlight: true,
        title: "Zero-Loss Telemetry Buffering",
        description:
          "Backpressure-safe Kafka/PubSub queues and TimescaleDB hypertables absorb bursty reconnects from thousands of vehicles.",
      },
      {
        num: "02",
        badge: "MULTI-ROOFTOP",
        title: "Dealer Group & OEM Permissions",
        description:
          "Clean multi-tenant isolation across OEM corporate, regional groups, individual dealerships, and service advisors.",
      },
      {
        num: "03",
        badge: "MOBILE FIRST",
        title: "Driver, Buyer & Technician Apps",
        description:
          "Offline-capable mobile apps for digital key/telemetry, showroom walkarounds, and tablet multi-point vehicle inspections.",
      },
      {
        num: "04",
        badge: "100% IP",
        title: "Own Your Connected Platform",
        description:
          "All telemetry pipelines, DMS bridges, and customer portals run in your cloud with full source ownership.",
      },
    ],
    faqEyebrow: "AUTOMOTIVE FAQ",
    faqHeading: "Common questions on automotive & mobility builds",
    faqDesc:
      "Answers on DMS integrations, VIN decoding, connected-vehicle IoT, and digital retailing.",
    faqs: [
      {
        question: "Can you integrate with DMS platforms like CDK, Reynolds & Reynolds, or Tekion?",
        paragraphs: [
          "Yes. We build normalized, queue-backed DMS adapter layers to sync inventory, ROs, service appointments, and customer records reliably.",
        ],
      },
      {
        question: "How do you handle high-volume GPS and OBD-II/EV telemetry?",
        paragraphs: [
          "We pair lightweight Go/MQTT ingestion brokers with TimescaleDB or ClickHouse time-series storage so millions of daily packets query in milliseconds.",
        ],
      },
      {
        question: "Can you build penny-exact lease and finance calculators with local tax & rebates?",
        paragraphs: [
          "Yes. We implement configurable F&I calculation engines integrated with ZIP-level tax/title rules, lender rate sheets, and trade-in valuation APIs.",
        ],
      },
      {
        question: "Do you build companion mobile apps for drivers or service technicians?",
        paragraphs: [
          "Yes—native iOS/Android and React Native apps for EV charging/telematics, fleet dispatch, and tablet-based service-bay inspections.",
        ],
      },
    ],
    bottomCta: {
      heading: "Ready to build your automotive platform?",
      description:
        "Share your DMS integrations, fleet scale, or digital retail goals. A senior architect replies within one business day.",
      primaryCta: { label: "Scope an Automotive Build", href: "/contact?topic=automotive" },
      secondaryCta: { label: "View Case Studies", href: "/portfolio" },
    },
  },
};
