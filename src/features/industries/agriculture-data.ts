import type { CommercialIndustryConfig } from "@/features/industries/commercial-industry-data";

export const AGRICULTURE_CONFIG: CommercialIndustryConfig = {
  slug: "industries",
  topic: "agriculture",
  badge: "AgTech & Precision Agriculture",
  eyebrow: "AGRICULTURE & AGTECH ENGINEERING",
  titlePrefix: "Field-ready software for ",
  titleHighlight: "modern agriculture",
  subtitle:
    "From offline-first mobile scouting apps and IoT soil/irrigation telemetry to grain logistics, cold-chain traceability, and grower settlement portals—we engineer agricultural software that works where cell coverage drops.",
  primaryCta: "Scope an AgTech build",
  secondaryCta: "Explore workloads",
  heroImage: {
    src: "/by-company-size/agriculture.webp",
    alt: "Precision agriculture field telemetry and edge sensor network",
  },
  heroVariant: "editorial",
  visualizerTitle: "agtech-telemetry-pipeline.ts",
  visualizerStatus: "Offline-Ready",
  telemetry: [
    { label: "Sync Mode", value: "Offline-First", accent: true },
    { label: "Telemetry", value: "MQTT / LoRa" },
    { label: "Traceability", value: "Lot-Level" },
    { label: "Uptime", value: "99.95% SLA" },
  ],
  flowNodes: [
    {
      title: "01. Field Sensor & Scout Capture",
      subtitle: "Soil moisture, weather stations & offline mobile scouting logs",
      badge: "Edge / Offline",
    },
    {
      title: "02. Geo-Fenced Zone Aggregation",
      subtitle: "PostGIS parcel boundaries, NDVI imagery & variable-rate maps",
      badge: "Spatial",
    },
    {
      title: "03. Dispatch & Harvest Logistics",
      subtitle: "Scale tickets, bin inventory, fleet routing & moisture grading",
      badge: "Operations",
    },
    {
      title: "04. Traceability & Grower Settlement",
      subtitle: "Lot-level compliance records & automated ERP settlement payouts",
      badge: "Compliance",
    },
  ],
  consoleIdle:
    "// Click 'Simulate Field Sync' to trace offline capture to ERP settlement.",
  consoleActive: [
    "[edge] offline queue flushed: 42 scouting logs + 180 LoRaWAN soil readings",
    "[postgis] parcel #NW-14 moisture deficit detected -> irrigation rule triggered",
    "[logistics] scale ticket #8841 recorded: 24.6t @ 13.8% moisture -> bin B4",
    "[settle] lot traceability certificate & grower payout synced to ERP",
  ],
  simulateLabel: "Simulate Field Sync",
  stats: [
    {
      value: "Offline",
      label: "Local-first mobile sync",
      note: "Works in zero-signal fields",
    },
    {
      value: "PostGIS",
      label: "Parcel & yield mapping",
      note: "Sub-acre spatial accuracy",
    },
    {
      value: "Lot-to-Fork",
      label: "Chain of custody",
      note: "FSMA 204 & audit ready",
    },
    {
      value: "100%",
      label: "Code & data ownership",
      note: "No lock-in on grower data",
    },
  ],
  modesEyebrow: "AGRICULTURAL SOFTWARE WORKLOADS",
  modesHeading: "Engineered for acres, fleets, and processing plants.",
  modesDesc:
    "Select an operational track to see the architecture, deliverables, and field-tested stack we deploy for growers, co-ops, and agribusinesses.",
  modes: [
    {
      id: "precision",
      label: "Precision Telemetry & Scouting",
      outcomeBadge: "Offline-First Mobile",
      timeline: "6–10 weeks to field pilot",
      metrics: [
        { label: "Offline Reliability", value: "100% local queue", pct: "98%", accent: true },
        { label: "Water & Input Savings", value: "18–26% reduced", pct: "84%" },
        { label: "Sensor Ingestion", value: "50k+ msgs/min", pct: "90%" },
        { label: "Spatial Precision", value: "PostGIS polygons", pct: "95%" },
      ],
      recTitle: "When agronomists & irrigators need live field visibility",
      recDesc:
        "Combine LoRaWAN/MQTT sensor streams, satellite NDVI layers, and offline-capable mobile scouting apps into one unified parcel dashboard.",
      deliverables: [
        "Offline-first iOS/Android scouting app with automatic conflict resolution",
        "Time-series ingestion pipeline for soil, weather, and pump telemetry",
        "Interactive PostGIS field boundary maps with historical yield overlays",
        "Threshold-based SMS and push alerts for frost, moisture, or equipment faults",
      ],
      stackTags: ["React Native", "PostGIS", "TimescaleDB", "MQTT"],
    },
    {
      id: "logistics",
      label: "Harvest, Scale & Fleet Ops",
      outcomeBadge: "Real-Time Dispatch",
      timeline: "6–9 weeks to launch",
      metrics: [
        { label: "Scale Ticket Speed", value: "< 15 sec entry", pct: "94%", accent: true },
        { label: "Bin Inventory Accuracy", value: "99.8% reconciled", pct: "96%" },
        { label: "Empty-Mile Reduction", value: "-22% haul time", pct: "80%" },
        { label: "ERP Sync", value: "Automated", pct: "92%" },
      ],
      recTitle: "When paper scale tickets & radio dispatch slow harvest down",
      recDesc:
        "Digitize weighbridge scale tickets, moisture/protein grading, bin allocation, and truck dispatch so operations and accounting stay in lockstep.",
      deliverables: [
        "Digital scale-ticket capture with automated grade & dockage calculations",
        "Live bin/silo inventory tracking by commodity, moisture, and contract",
        "Driver dispatch mobile view with turn-by-turn field gate coordinates",
        "Automated grower settlement statements and accounting exports",
      ],
      stackTags: ["Next.js", "PostgreSQL", "Node.js", "WebSockets"],
    },
    {
      id: "traceability",
      label: "Cold-Chain & Traceability",
      outcomeBadge: "FSMA 204 Ready",
      timeline: "5–8 weeks to launch",
      metrics: [
        { label: "Lot Recall Trace", value: "< 30 seconds", pct: "97%", accent: true },
        { label: "Cold-Chain Alerts", value: "Real-time", pct: "95%" },
        { label: "Audit Prep Time", value: "-80% manual work", pct: "88%" },
        { label: "Partner Portal", value: "Self-service", pct: "90%" },
      ],
      recTitle: "When buyers & regulators require instant lot-level provenance",
      recDesc:
        "Track every harvest lot from block and packhouse through cold storage and outbound shipment with immutable temperature logs and compliance exports.",
      deliverables: [
        "Lot-level QR/barcode tracking from field harvest through packhouse",
        "Continuous cold-storage temperature & humidity excursion monitoring",
        "One-click FSMA 204 & GlobalG.A.P. audit packet generation",
        "Buyer & distributor portal for live shipment and certificate access",
      ],
      stackTags: ["TypeScript", "PostgreSQL", "IoT Alerts", "PDF Engine"],
    },
  ],
  matrixEyebrow: "AGTECH ARCHITECTURE",
  matrixHeading: "Built for rural connectivity and multi-season scale.",
  matrixDesc:
    "Agricultural software fails when it assumes fiber internet and clean desks. We engineer for dusty tablets, spotty LTE, and peak-season surges.",
  matrixColumns: [
    {
      eyebrow: "EDGE & MOBILE",
      badge: "Offline-First",
      title: "Field & Operator Apps",
      description:
        "Local-first mobile and tablet apps that store every inspection, photo, and ticket locally and sync cleanly when signal returns.",
      tags: ["SQLite Sync", "GPS / GeoJSON", "Camera OCR", "iOS & Android"],
      bars: [
        { label: "Zero-Signal Resilience", pct: "100%", accent: true },
        { label: "Field Crew Speed", pct: "92%" },
        { label: "Battery Efficiency", pct: "88%" },
      ],
      footerLabel: "Sync guarantee",
      footerValue: "Conflict-safe",
    },
    {
      eyebrow: "CORE PLATFORM",
      badge: "Most Popular",
      featured: true,
      title: "Farm & Co-Op Operations",
      description:
        "Centralized parcel, inventory, contract, and settlement platform unifying agronomists, dispatchers, and finance in one source of truth.",
      tags: ["PostGIS", "TimescaleDB", "ERP Sync", "RBAC"],
      bars: [
        { label: "Operational Visibility", pct: "96%", accent: true },
        { label: "Settlement Accuracy", pct: "99%" },
        { label: "Multi-Ranch Scale", pct: "94%" },
      ],
      footerLabel: "Typical timeline",
      footerValue: "6–10 weeks",
    },
    {
      eyebrow: "AI & TELEMETRY",
      badge: "Automation",
      title: "Sensor & Yield Intelligence",
      description:
        "Ingest equipment CAN-bus, weather, and irrigation telemetry to flag anomalies early and automate spray/water recommendations.",
      tags: ["MQTT / LoRa", "Anomaly Alerts", "NDVI Layers", "Forecasting"],
      bars: [
        { label: "Alert Latency", pct: "95%", accent: true },
        { label: "Input Optimization", pct: "86%" },
        { label: "Hardware Agnostic", pct: "92%" },
      ],
      footerLabel: "Protocol support",
      footerValue: "Open standards",
    },
  ],
  scaleEyebrow: "DESIGNED FOR THE FIELD",
  scaleHeading: "Practical engineering for agribusinesses and AgTech founders.",
  scaleDesc:
    "Whether you are modernizing a regional grain co-op or launching a precision-ag SaaS product, you own every line of code and every byte of grower data.",
  scaleCards: [
    {
      num: "01",
      badge: "Connectivity",
      highlight: true,
      title: "True Offline-First Architecture",
      description:
        "Field crews never lose a scouting note, spray log, or scale ticket when LTE drops—local queues sync automatically in the background.",
    },
    {
      num: "02",
      badge: "Data Sovereignty",
      title: "Growers & You Own the Data",
      description:
        "Zero proprietary hardware lock-in or third-party data resale. Agronomic and yield records stay in your cloud database.",
    },
    {
      num: "03",
      badge: "Hardware Agnostic",
      title: "Connects to Existing Sensors & Scales",
      description:
        "Clean adapters for LoRaWAN gateways, Modbus/MQTT controllers, weighbridge indicators, and John Deere / Climate FieldView APIs.",
    },
    {
      num: "04",
      badge: "Seasonality",
      title: "Built for Harvest-Peak Loads",
      description:
        "Auto-scaling ingestion and tested database indexing so weighbridges and settlement runs stay fast during peak harvest weeks.",
    },
  ],
  faqEyebrow: "AGRICULTURE & AGTECH FAQ",
  faqHeading: "Common questions from agribusinesses and AgTech teams.",
  faqDesc:
    "How we handle offline field sync, hardware integrations, grower data ownership, and phased seasonal rollouts.",
  faqs: [
    {
      question: "How do your mobile apps work in fields with no cell service?",
      paragraphs: [
        "We build offline-first using local encrypted storage on the device. Operators can view assigned blocks, record scouting observations, capture photos, and log tickets with zero signal; changes sync automatically and deterministically as soon as connectivity returns.",
      ],
    },
    {
      question: "Can you integrate with our existing weighbridge scales, sensors, or ERP?",
      paragraphs: [
        "Yes. We build adapters for standard industrial protocols (MQTT, LoRaWAN, Modbus, serial/TCP scale indicators) as well as accounting and ERP platforms like QuickBooks, NetSuite, and SAP.",
      ],
    },
    {
      question: "Can we roll out a first module before next planting or harvest season?",
      paragraphs: [
        "Yes. We scope focused 6–10 week releases around your seasonal calendar—starting with the highest-leverage workflow (such as scouting, scale tickets, or grower portals) and expanding between seasons.",
      ],
    },
  ],
  bottomCta: {
    heading: "Ready to build field-ready agricultural software?",
    description:
      "Tell us about your operation, sensors, or AgTech product roadmap. We will scope a reliable release before your next season.",
    primaryCta: { label: "Scope your AgTech build", href: "/contact?topic=agriculture" },
    secondaryCta: { label: "Talk to an engineer", href: "/contact?topic=callback" },
  },
};
