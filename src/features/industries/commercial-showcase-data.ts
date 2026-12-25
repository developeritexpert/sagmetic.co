import type { ServicePageData } from "@/components/services/service-page.types";

export interface ShowcaseTrack {
  id: string;
  label: string;
  heading: string;
  desc: string;
  cta: string;
  steps: {
    num: string;
    title: string;
    desc: string;
  }[];
}

export interface ShowcaseAdvantageItem {
  title: string;
  desc: string;
  iconKey: "layers" | "bolt" | "shield" | "check";
}

export interface CommercialShowcaseConfig {
  slug: string;
  topic: string;
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  heroImageLabel: string;
  heroImageSrc?: string;
  gridSize: number;
  waveVariant: "smooth" | "stepped" | "arc" | "pulse";
  stats: ServicePageData["stats"];
  blocksEyebrow: string;
  blocksHeading: string;
  blocksSubheading: string;
  blocksDesc: string;
  blocksStats: { label: string; value: string }[];
  blocks: { title: string; desc: string }[];
  tracksEyebrow: string;
  tracksHeading: string;
  tracks: ShowcaseTrack[];
  topologyEyebrow: string;
  topologyHeading: string;
  hubEyebrow: string;
  hubTitle: string;
  topologyNodes: {
    num: string;
    tag: string;
    title: string;
    desc: string;
  }[];
  advantageEyebrow: string;
  advantageHeading: string;
  advantageDesc: string;
  advantages: ShowcaseAdvantageItem[];
  bottomCta: ServicePageData["bottomCta"];
}

export const COMMERCIAL_SHOWCASE_DATA: Record<
  "ecommerce" | "marketing-agencies" | "real-estate" | "automotive",
  CommercialShowcaseConfig
> = {
  ecommerce: {
    slug: "ecommerce",
    topic: "ecommerce",
    eyebrow: "eCommerce & Retail Engineering",
    titlePrefix: "Commerce platforms built for ",
    titleHighlight: "high-volume conversion",
    subtitle:
      "We engineer headless Next.js storefronts, Shopify Plus extensions, ERP/WMS inventory sync, and sub-second product search built for peak retail traffic.",
    primaryCta: "Scope a Commerce Build",
    secondaryCta: "Explore Architecture",
    heroImageLabel: "Headless storefront & OMS showcase (1600×720)",
    heroImageSrc: "/industries/ecommerce.webp",
    gridSize: 48,
    waveVariant: "smooth",
    stats: [
      { value: "4.1x", label: "Faster ERP sync", note: "Real-time inventory" },
      { value: "<0.9s", label: "Page load LCP", note: "Edge SSR storefronts" },
      { value: "99.99%", label: "Peak uptime", note: "Black Friday ready" },
      { value: "+22%", label: "Conversion lift", note: "Frictionless checkout" },
    ],
    blocksEyebrow: "CORE COMMERCE",
    blocksHeading: "Building blocks of fast retail",
    blocksSubheading: "A unified commerce core from discovery to doorstep",
    blocksDesc:
      "From high-converting D2C storefronts to multi-warehouse ERP bridges and B2B wholesale portals, every order is atomic, synced, and observable.",
    blocksStats: [
      { label: "Page Load LCP", value: "<0.9s" },
      { label: "Peak Uptime", value: "99.99%" },
      { label: "Inventory Sync", value: "4.1x" },
    ],
    blocks: [
      {
        title: "Headless Speed",
        desc: "Edge-cached Next.js storefronts and instant faceted catalog search that keep mobile shoppers converting under a second.",
      },
      {
        title: "Zero Oversell",
        desc: "Atomic stock reservations and idempotent warehouse queues prevent overselling during flash drops and seasonal spikes.",
      },
      {
        title: "Omnichannel Sync",
        desc: "Keep D2C storefronts, retail POS, NetSuite/SAP ERPs, and 3PL warehouses synchronized against one inventory ledger.",
      },
    ],
    tracksEyebrow: "COMMERCE WORKFLOWS",
    tracksHeading: "How every retail flow scales",
    tracks: [
      {
        id: "storefront",
        label: "Convert",
        heading: "Convert",
        desc: "Launch sub-second headless storefronts with custom bundle builders, subscriptions, and localized multi-currency checkouts.",
        cta: "Scope Storefront Build",
        steps: [
          {
            num: "1.",
            title: "Edge-Render Catalog Pages",
            desc: "Serve instant SSR product pages with live variant pricing and localized currency rules.",
          },
          {
            num: "2.",
            title: "Power Typo-Tolerant Search",
            desc: "Surface relevant SKUs, bundles, and in-stock filters in under 25 milliseconds.",
          },
          {
            num: "3.",
            title: "Customize Cart & Upsells",
            desc: "Support tiered volume discounts, subscriptions, and one-click express checkout.",
          },
          {
            num: "4.",
            title: "Protect Organic SEO",
            desc: "Preserve URL equity with automated 301 maps and structured schema.org metadata.",
          },
        ],
      },
      {
        id: "fulfill",
        label: "Fulfill",
        heading: "Fulfill",
        desc: "Connect Shopify Plus, NetSuite, SAP, and 3PL fulfillment centers with real-time stock locks and smart order routing.",
        cta: "Scope ERP & 3PL Sync",
        steps: [
          {
            num: "1.",
            title: "Lock Atomic Stock",
            desc: "Reserve inventory at checkout so viral flash sales never oversell a single SKU.",
          },
          {
            num: "2.",
            title: "Route to Nearest 3PL",
            desc: "Automatically split and assign orders to the closest warehouse with available stock.",
          },
          {
            num: "3.",
            title: "Sync ERP & Accounting",
            desc: "Push orders, taxes, refunds, and payouts into NetSuite or SAP without manual CSVs.",
          },
          {
            num: "4.",
            title: "Automate Returns & Tracking",
            desc: "Trigger branded shipping alerts and self-serve RMA portals after delivery.",
          },
        ],
      },
      {
        id: "wholesale",
        label: "B2B Portal",
        heading: "B2B Portal",
        desc: "Equip wholesale buyers and dealers with contract pricing, bulk CSV ordering, and Net-30 PO approval workflows.",
        cta: "Scope B2B Portal",
        steps: [
          {
            num: "1.",
            title: "Apply Contract Pricing",
            desc: "Render account-specific price books and volume tiers automatically on login.",
          },
          {
            num: "2.",
            title: "Upload 5,000+ SKU Orders",
            desc: "Let procurement teams paste or upload bulk CSV manifests in seconds.",
          },
          {
            num: "3.",
            title: "Enforce PO Approvals",
            desc: "Support multi-role buyer budgets, manager sign-off, and Net-30 credit limits.",
          },
          {
            num: "4.",
            title: "Sync Invoices Automatically",
            desc: "Keep dealer statements, credit memos, and tracking synced with your ERP.",
          },
        ],
      },
    ],
    topologyEyebrow: "SYSTEM TOPOLOGY",
    topologyHeading: "Where Commerce Architecture Scales",
    hubEyebrow: "UNIFIED OMS",
    hubTitle: "Storefront & Inventory Core",
    topologyNodes: [
      {
        num: "01",
        tag: "EDGE STOREFRONT",
        title: "Sub-Second Discovery",
        desc: "Next.js RSC, edge caching, and instant faceted search.",
      },
      {
        num: "02",
        tag: "CHECKOUT & TAX",
        title: "Atomic Cart Engine",
        desc: "Stock reservations, promotions, and multi-gateway capture.",
      },
      {
        num: "03",
        tag: "ERP & 3PL",
        title: "Smart Order Routing",
        desc: "NetSuite, SAP, and multi-warehouse fulfillment sync.",
      },
      {
        num: "04",
        tag: "RETENTION & AI",
        title: "Server-Side Attribution",
        desc: "Cohort LTV analytics and AI merchandising.",
      },
    ],
    advantageEyebrow: "OUR ADVANTAGE",
    advantageHeading: "Choose Velocity",
    advantageDesc:
      "Commerce engineering built for peak drops, clean migrations, and measurable conversion lift.",
    advantages: [
      {
        title: "50k+ RPS flash-sale readiness",
        desc: "Edge-cached catalog pages paired with atomic stock locks absorb viral traffic spikes without database lockups.",
        iconKey: "bolt",
      },
      {
        title: "Zero-drop SEO migrations",
        desc: "Automated 301 redirect tables, canonical hygiene, and shadow crawl diffs protect organic rankings during replatforming.",
        iconKey: "layers",
      },
      {
        title: "Single authoritative inventory",
        desc: "D2C, retail POS, and B2B wholesale portals stay synchronized against one reconciled stock ledger.",
        iconKey: "shield",
      },
      {
        title: "100% code & storefront ownership",
        desc: "Full Next.js, integration, and Terraform source committed directly to your organization's repositories.",
        iconKey: "check",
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
    eyebrow: "Marketing Agencies & MarTech",
    titlePrefix: "MarTech & white-label builds for ",
    titleHighlight: "high-velocity agencies",
    subtitle:
      "We partner with digital, performance, and creative agencies under NDA to ship white-label web platforms, client attribution portals, and AI campaign workflows.",
    primaryCta: "Scope an Agency Partnership",
    secondaryCta: "Explore Capabilities",
    heroImageLabel: "Multi-client attribution & campaign portal (1600×720)",
    heroImageSrc: "/industries/marketing.webp",
    gridSize: 56,
    waveVariant: "arc",
    stats: [
      { value: "100%", label: "White-label", note: "Your brand, your repo" },
      { value: "2–4w", label: "Campaign launches", note: "Fixed sprint delivery" },
      { value: "98+", label: "Lighthouse score", note: "Core Web Vitals" },
      { value: "Billions", label: "Events / month", note: "AdTech attribution" },
    ],
    blocksEyebrow: "AGENCY ENGINEERING",
    blocksHeading: "Building blocks for agency margins",
    blocksSubheading: "Your silent senior engineering arm under strict NDA",
    blocksDesc:
      "Deliver pixel-accurate client websites, live multi-channel ROAS portals, and automated lead-ops workflows without expanding fixed payroll.",
    blocksStats: [
      { label: "White-Label", value: "100%" },
      { label: "Launch Speed", value: "2–4w" },
      { label: "Lighthouse", value: "98+" },
    ],
    blocks: [
      {
        title: "White-Label Delivery",
        desc: "Strict NDA execution—our engineers ship directly inside your client repos or join calls as your internal technical team.",
      },
      {
        title: "Live Attribution",
        desc: "Unify Meta, Google Ads, TikTok, and HubSpot/Salesforce conversions into branded client portals with sub-second queries.",
      },
      {
        title: "AI Campaign Ops",
        desc: "Automate inbound lead enrichment, brand-grounded brief generation, and Slack alert routing for client accounts.",
      },
    ],
    tracksEyebrow: "PARTNER TRACKS",
    tracksHeading: "How we ship alongside your agency",
    tracks: [
      {
        id: "reporting",
        label: "Attribution",
        heading: "Attribution",
        desc: "Replace manual end-of-month slide decks with live, white-label client reporting portals backed by ClickHouse and BigQuery.",
        cta: "Scope Reporting Portal",
        steps: [
          {
            num: "1.",
            title: "Connect Ad & CRM APIs",
            desc: "Ingest Meta, Google, TikTok, and HubSpot/Salesforce data automatically every hour.",
          },
          {
            num: "2.",
            title: "Join Server-Side CAPI",
            desc: "Eliminate cookie loss by matching server-side conversion events to campaign UTMs.",
          },
          {
            num: "3.",
            title: "Isolate Client Workspaces",
            desc: "Give each client a branded custom-domain portal with role-scoped permissions.",
          },
          {
            num: "4.",
            title: "Schedule Executive Digests",
            desc: "Deliver automated weekly ROAS summaries to Slack or client inboxes.",
          },
        ],
      },
      {
        id: "campaigns",
        label: "Web & CMS",
        heading: "Web & CMS",
        desc: "Turn Figma concepts into fast Next.js sites and modular headless CMS blocks that marketing teams publish in minutes.",
        cta: "Scope Client Web Build",
        steps: [
          {
            num: "1.",
            title: "Translate Figma With Precision",
            desc: "Match typography, spacing, and motion polish down to the last pixel.",
          },
          {
            num: "2.",
            title: "Build Modular CMS Blocks",
            desc: "Empower non-technical marketers in Sanity, Storyblok, or Contentful.",
          },
          {
            num: "3.",
            title: "Run Edge A/B Experiments",
            desc: "Split-test hero variants at the CDN edge with zero layout shift.",
          },
          {
            num: "4.",
            title: "Guarantee 95+ Core Web Vitals",
            desc: "Ship WCAG AA accessible, SEO-structured pages built to convert paid traffic.",
          },
        ],
      },
      {
        id: "ai-ops",
        label: "AI Lead Ops",
        heading: "AI Lead Ops",
        desc: "Connect inbound landing pages, firmographic enrichment, and AI brief/copy assistants directly into client CRMs.",
        cta: "Scope AI Workflow",
        steps: [
          {
            num: "1.",
            title: "Enrich Leads in Real Time",
            desc: "Append company size, industry, and intent signals within two seconds of form submit.",
          },
          {
            num: "2.",
            title: "Score & Dedupe CRM Records",
            desc: "Keep HubSpot and Salesforce clean before routing to account executives.",
          },
          {
            num: "3.",
            title: "Ground AI in Brand Voice",
            desc: "Build private RAG assistants trained on each client's approved messaging.",
          },
          {
            num: "4.",
            title: "Alert High-Intent Accounts",
            desc: "Trigger instant Slack notifications with full attribution context.",
          },
        ],
      },
    ],
    topologyEyebrow: "SYSTEM TOPOLOGY",
    topologyHeading: "Where Agency Delivery Scales",
    hubEyebrow: "WHITE-LABEL",
    hubTitle: "MarTech & Attribution Hub",
    topologyNodes: [
      {
        num: "01",
        tag: "AD CHANNELS",
        title: "Paid Media & CAPI",
        desc: "Meta, Google, TikTok, and LinkedIn spend & event streams.",
      },
      {
        num: "02",
        tag: "CAMPAIGN UX",
        title: "Next.js & Headless CMS",
        desc: "98+ Lighthouse landing pages and A/B experiments.",
      },
      {
        num: "03",
        tag: "WAREHOUSE",
        title: "BigQuery & ClickHouse",
        desc: "Sub-second multi-touch ROAS and cohort attribution.",
      },
      {
        num: "04",
        tag: "CLIENT PORTAL",
        title: "Branded Workspaces",
        desc: "Custom-domain reporting and CRM lead routing.",
      },
    ],
    advantageEyebrow: "OUR ADVANTAGE",
    advantageHeading: "Choose Reliability",
    advantageDesc:
      "Predictable margins, fast pitch turnarounds, and senior engineers your account leads can trust.",
    advantages: [
      {
        title: "Strict NDA & invisible partnership",
        desc: "Operate completely behind the scenes or represent your agency's technical team on client calls.",
        iconKey: "shield",
      },
      {
        title: "Margin-safe fixed & pod pricing",
        desc: "Clear milestone estimates before you pitch so your agency protects healthy project margins.",
        iconKey: "layers",
      },
      {
        title: "48-hour pitch prototypes",
        desc: "Need a working interactive demo to win a retainer? We ship clickable prototypes in days.",
        iconKey: "bolt",
      },
      {
        title: "Clean, accessible handover",
        desc: "Every client build ships with semantic HTML, WCAG AA contrast, and full Git ownership.",
        iconKey: "check",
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
    eyebrow: "Real Estate & PropTech Engineering",
    titlePrefix: "PropTech platforms built for ",
    titleHighlight: "high-trust transactions",
    subtitle:
      "We build MLS/IDX property discovery portals, PostGIS map search, landlord-tenant workflow automation, and AI lease intelligence—proven across platforms like emoov.",
    primaryCta: "Scope a PropTech Build",
    secondaryCta: "Explore Architecture",
    heroImageLabel: "PropTech map search & transaction portal (1600×720)",
    heroImageSrc: "/industries/real-estate.webp",
    gridSize: 48,
    waveVariant: "stepped",
    stats: [
      { value: "62%", label: "Manual ops saved", note: "Automated workflows" },
      { value: "<35ms", label: "Geo-map search", note: "PostGIS + vector" },
      { value: "100%", label: "Audit-ready docs", note: "E-sign & KYC" },
      { value: "99.98%", label: "Portal uptime", note: "Multi-region cloud" },
    ],
    blocksEyebrow: "PROPTECH INFRASTRUCTURE",
    blocksHeading: "Building blocks of modern real estate",
    blocksSubheading: "From spatial property search to audited digital closings",
    blocksDesc:
      "Unify RESO/MLS listing feeds, automated showing calendars, tenant screening, and commercial lease intelligence in one reliable platform.",
    blocksStats: [
      { label: "Map Search", value: "<35ms" },
      { label: "Ops Saved", value: "62%" },
      { label: "Portal SLA", value: "99.98%" },
    ],
    blocks: [
      {
        title: "Spatial Map Speed",
        desc: "PostgreSQL + PostGIS polygon indexing and marker clustering keep map pans under 35ms across hundreds of thousands of listings.",
      },
      {
        title: "62% Less Manual Ops",
        desc: "Automate viewing schedules, buyer KYC checks, offer rooms, and landlord-tenant approvals without email back-and-forth.",
      },
      {
        title: "Lease & AVM AI",
        desc: "Extract rent rolls, escalation clauses, and renewal dates from 100-page commercial leases with page-linked citations.",
      },
    ],
    tracksEyebrow: "PROPTECH TRACKS",
    tracksHeading: "How every property workflow runs",
    tracks: [
      {
        id: "discover",
        label: "Discover",
        heading: "Discover",
        desc: "Power fast residential and commercial property marketplaces with RESO Web API sync, polygon boundaries, and SEO neighborhood pages.",
        cta: "Scope Marketplace Build",
        steps: [
          {
            num: "1.",
            title: "Ingest MLS & RESO Feeds",
            desc: "Normalize regional feeds, media CDNs, and delta price/status updates automatically.",
          },
          {
            num: "2.",
            title: "Index Spatial Polygons",
            desc: "Query school districts, commute radiuses, and custom map draws in under 35ms.",
          },
          {
            num: "3.",
            title: "Generate SSR SEO Pages",
            desc: "Serve fast city, ZIP, and building pages engineered for organic buyer traffic.",
          },
          {
            num: "4.",
            title: "Trigger Saved-Search Alerts",
            desc: "Notify buyers instantly by email or mobile push when matching listings drop.",
          },
        ],
      },
      {
        id: "transact",
        label: "Transact",
        heading: "Transact",
        desc: "Streamline showings, digital offers, tenant screening, and compliant e-signatures—cutting manual coordination by 62%.",
        cta: "Scope Transaction Portal",
        steps: [
          {
            num: "1.",
            title: "Automate Showing Calendars",
            desc: "Sync agent, landlord, and buyer availability with instant calendar confirmations.",
          },
          {
            num: "2.",
            title: "Verify Identity & Credit",
            desc: "Run automated KYC and tenant screening checks inside the offer flow.",
          },
          {
            num: "3.",
            title: "Manage Digital Offer Rooms",
            desc: "Compare bids, counter-offers, and contingencies with full timestamped logs.",
          },
          {
            num: "4.",
            title: "Execute Audited E-Sign & Escrow",
            desc: "Complete compliant lease signing, deposits, and automated rent ledgers.",
          },
        ],
      },
      {
        id: "intelligence",
        label: "Lease AI",
        heading: "Lease AI",
        desc: "Equip CRE funds and asset managers with automated lease abstraction, comp valuations, and portfolio reporting.",
        cta: "Scope CRE Intelligence",
        steps: [
          {
            num: "1.",
            title: "Extract 100-Page Leases",
            desc: "Parse rent schedules, CAM caps, and renewal options in under 8 seconds.",
          },
          {
            num: "2.",
            title: "Cite Exact Source Pages",
            desc: "Link every extracted term directly to the highlighted PDF clause for legal review.",
          },
          {
            num: "3.",
            title: "Score AVM Comparables",
            desc: "Blend geo-spatial comps and property attributes for transparent valuations.",
          },
          {
            num: "4.",
            title: "Track Critical Dates",
            desc: "Alert asset managers ahead of notice windows, escalations, and expirations.",
          },
        ],
      },
    ],
    topologyEyebrow: "SYSTEM TOPOLOGY",
    topologyHeading: "Where PropTech Architecture Scales",
    hubEyebrow: "SPATIAL & OPS",
    hubTitle: "Listing & Closing Engine",
    topologyNodes: [
      {
        num: "01",
        tag: "MLS / RESO",
        title: "Listing Ingestion",
        desc: "Incremental RESO feeds, media CDN, and deduplication.",
      },
      {
        num: "02",
        tag: "POSTGIS SEARCH",
        title: "Sub-35ms Map UX",
        desc: "Polygon bounds, clustering, and saved-alert triggers.",
      },
      {
        num: "03",
        tag: "OFFER & OPS",
        title: "Automated Workflows",
        desc: "Showings, KYC screening, and vendor maintenance.",
      },
      {
        num: "04",
        tag: "CLOSING & AI",
        title: "E-Sign & Lease RAG",
        desc: "Audited contracts and page-cited lease extraction.",
      },
    ],
    advantageEyebrow: "OUR ADVANTAGE",
    advantageHeading: "Choose Trust",
    advantageDesc:
      "Proven PropTech patterns built for high-res media, multi-party permissions, and zero-drift MLS sync.",
    advantages: [
      {
        title: "Edge image & virtual tour CDN",
        desc: "Responsive WebP/AVIF galleries, floorplans, and 3D tours tuned for fast mobile browsing.",
        iconKey: "bolt",
      },
      {
        title: "Brokerage, agent & owner RBAC",
        desc: "Strict role isolation separating buyers, tenants, agents, and compliance reviewers.",
        iconKey: "shield",
      },
      {
        title: "Incremental MLS synchronization",
        desc: "Delta workers keep price changes, pending statuses, and open houses accurate in minutes.",
        iconKey: "layers",
      },
      {
        title: "100% proprietary code & data",
        desc: "Own your lead data, valuation models, and platform source without per-seat SaaS fees.",
        iconKey: "check",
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
    eyebrow: "Automotive & Mobility Engineering",
    titlePrefix: "Automotive software built for ",
    titleHighlight: "connected fleets & retail",
    subtitle:
      "We engineer digital retailing & VIN configurators, DMS/OEM integrations, connected-vehicle MQTT telemetry, and predictive fleet maintenance platforms.",
    primaryCta: "Scope an Automotive Build",
    secondaryCta: "Explore Architecture",
    heroImageLabel: "Connected fleet & digital retail showcase (1600×720)",
    heroImageSrc: "/industries/automotive.webp",
    gridSize: 48,
    waveVariant: "pulse",
    stats: [
      { value: "50k+", label: "Events / sec", note: "MQTT fleet telemetry" },
      { value: "<15ms", label: "VIN & trim lookup", note: "Normalized catalog" },
      { value: "99.99%", label: "Connected uptime", note: "Multi-region broker" },
      { value: "3x", label: "Faster checkout", note: "Digital F&I flow" },
    ],
    blocksEyebrow: "MOBILITY INFRASTRUCTURE",
    blocksHeading: "Building blocks of connected mobility",
    blocksSubheading: "Bridging live vehicle telemetry, DMS systems, and digital retail",
    blocksDesc:
      "From EV companion apps and OBD-II diagnostics to penny-exact online F&I checkouts and multi-rooftop service scheduling.",
    blocksStats: [
      { label: "Telemetry Ingest", value: "50k+/s" },
      { label: "VIN Decode", value: "<15ms" },
      { label: "Fleet Uptime", value: "99.99%" },
    ],
    blocks: [
      {
        title: "Real-Time Telemetry",
        desc: "Ingest 50k+ MQTT packets per second across GPS, EV battery SoC, and CAN-bus diagnostics with TimescaleDB compression.",
      },
      {
        title: "Digital F&I Retail",
        desc: "Deliver VIN-exact trim decoding, ZIP-level tax/rebate lease calculators, trade-in appraisals, and online deposits.",
      },
      {
        title: "DMS & Service Sync",
        desc: "Connect CDK, Reynolds & Reynolds, and Tekion cleanly for live parts lookup and smart service-bay scheduling.",
      },
    ],
    tracksEyebrow: "AUTOMOTIVE TRACKS",
    tracksHeading: "How every mobility system connects",
    tracks: [
      {
        id: "telemetry",
        label: "Telemetry",
        heading: "Telemetry",
        desc: "Stream live GPS, EV state-of-charge, and OBD-II fault codes from thousands of vehicles with zero packet loss.",
        cta: "Scope Fleet Platform",
        steps: [
          {
            num: "1.",
            title: "Ingest MQTT & CAN Streams",
            desc: "Buffer bursty vehicle reconnects safely through backpressure-aware brokers.",
          },
          {
            num: "2.",
            title: "Compress Time-Series History",
            desc: "Store millions of daily trip and sensor records in TimescaleDB hypertables.",
          },
          {
            num: "3.",
            title: "Detect Critical Faults",
            desc: "Trigger sub-50ms alerts on thermal thresholds, geofence exits, or DTC codes.",
          },
          {
            num: "4.",
            title: "Power Driver Mobile Apps",
            desc: "Ship native iOS/Android apps for digital key, charging status, and trip logs.",
          },
        ],
      },
      {
        id: "retail",
        label: "Digital Retail",
        heading: "Digital Retail",
        desc: "Turn showroom browsers into reserved buyers with VIN-accurate pricing, trade-in valuations, and penny-exact F&I terms.",
        cta: "Scope Digital Showroom",
        steps: [
          {
            num: "1.",
            title: "Decode VIN & Incentives",
            desc: "Resolve exact trims, factory options, and regional OEM rebates in under 15ms.",
          },
          {
            num: "2.",
            title: "Compute Penny-Exact Payments",
            desc: "Calculate lease and loan terms with ZIP-level taxes, title, and lender sheets.",
          },
          {
            num: "3.",
            title: "Appraise Trade-Ins Online",
            desc: "Integrate valuation APIs and guided photo capture directly in checkout.",
          },
          {
            num: "4.",
            title: "Push Deal Jackets to DMS",
            desc: "Sync buyer reservations and soft credit profiles directly into dealer CRM/DMS.",
          },
        ],
      },
      {
        id: "service",
        label: "Service & DMS",
        heading: "Service & DMS",
        desc: "Maximize multi-rooftop service bay utilization with skill-matched scheduling, live parts checks, and tablet inspections.",
        cta: "Scope Service Portal",
        steps: [
          {
            num: "1.",
            title: "Bridge CDK & Tekion DMS",
            desc: "Maintain idempotent sync for ROs, customer histories, and recall bulletins.",
          },
          {
            num: "2.",
            title: "Verify Live Parts Stock",
            desc: "Check dealer parts inventory before confirming customer appointment slots.",
          },
          {
            num: "3.",
            title: "Optimize Technician Bays",
            desc: "Match EV/certified jobs to qualified bays and loaner vehicle availability.",
          },
          {
            num: "4.",
            title: "Approve Repairs via SMS",
            desc: "Send tablet inspection photos and 1-tap estimate approvals to vehicle owners.",
          },
        ],
      },
    ],
    topologyEyebrow: "SYSTEM TOPOLOGY",
    topologyHeading: "Where Connected Mobility Scales",
    hubEyebrow: "CONNECTED CORE",
    hubTitle: "Telemetry & DMS Hub",
    topologyNodes: [
      {
        num: "01",
        tag: "VEHICLE EDGE",
        title: "MQTT & OBD-II Stream",
        desc: "GPS, EV battery SoC, and fault-code ingestion.",
      },
      {
        num: "02",
        tag: "VIN CATALOG",
        title: "Digital Showroom",
        desc: "Sub-15ms VIN decoding and F&I payment quotes.",
      },
      {
        num: "03",
        tag: "DMS BRIDGE",
        title: "CDK / Tekion Sync",
        desc: "Repair orders, parts inventory, and bay slots.",
      },
      {
        num: "04",
        tag: "COMPANION APPS",
        title: "Driver & Tech Mobile",
        desc: "iOS/Android driver telemetry and tablet inspections.",
      },
    ],
    advantageEyebrow: "OUR ADVANTAGE",
    advantageHeading: "Choose Uptime",
    advantageDesc:
      "Built for 24/7 connected fleets, multi-rooftop dealer groups, and legacy DMS reliability.",
    advantages: [
      {
        title: "Zero-loss telemetry buffering",
        desc: "Queue-backed ingestion absorbs bursty cellular reconnects across thousands of vehicles.",
        iconKey: "bolt",
      },
      {
        title: "Multi-rooftop & OEM RBAC",
        desc: "Clean tenant isolation across OEM corporate, regional groups, dealerships, and advisors.",
        iconKey: "shield",
      },
      {
        title: "Offline-capable mobile apps",
        desc: "Reliable iOS, Android, and React Native apps for drivers and service-bay tablets.",
        iconKey: "layers",
      },
      {
        title: "100% platform & data ownership",
        desc: "All telemetry pipelines, DMS adapters, and portals run inside your own cloud.",
        iconKey: "check",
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
