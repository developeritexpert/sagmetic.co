export type RegulatedIndustryKey =
  | "healthcare"
  | "law"
  | "government"
  | "education"
  | "banks";

export interface RegulatedPillar {
  title: string;
  description: string;
  iconKey: "shield" | "layers" | "bolt";
}

export interface RegulatedCadence {
  label: string;
  detail: string;
  accent?: "primary" | "neutral";
}

export interface RegulatedFaqItem {
  questionPrefix: string;
  tag?: string;
  questionSuffix?: string;
  answer: string;
}

export interface RegulatedModuleCard {
  title: string;
  subtitle: string;
  imageLabel: string;
  tags: [string, string, string];
  ctaLabel: string;
  ctaHref: string;
}

export interface RegulatedIndustryConfig {
  key: RegulatedIndustryKey;
  navLabel: string;
  heroTitle: string;
  heroAccent: string;
  heroImageLabel: string;
  heroImageSrc?: string;
  overviewBadge: string;
  overviewStatement: string;
  pillarsHeading: string;
  pillars: [RegulatedPillar, RegulatedPillar, RegulatedPillar];
  pillarsCtaLabel: string;
  pillarsCtaHref: string;
  cadenceHeading: string;
  cadences: [RegulatedCadence, RegulatedCadence, RegulatedCadence];
  stats: Array<{ value: string; label: string; sub: string }>;
  faqHeading: string;
  faqs: RegulatedFaqItem[];
  modulesHeading: string;
  modules: RegulatedModuleCard[];
  consultHeading: string;
  consultSubheading: string;
  consultCtaLabel: string;
  consultCtaHref: string;
  showcaseImageLabel: string;
  bottomCta: {
    eyebrow: string;
    heading: string;
    description: string;
    primaryLabel: string;
    primaryHref: string;
    secondaryLabel: string;
    secondaryHref: string;
  };
}

export const REGULATED_INDUSTRIES: Record<RegulatedIndustryKey, RegulatedIndustryConfig> = {
  healthcare: {
    key: "healthcare",
    navLabel: "Healthcare & HIPAA",
    heroTitle: "Healthcare &",
    heroAccent: "HIPAA platforms.",
    heroImageLabel: "Healthcare clinical command & EHR workflow banner (1400x520)",
    heroImageSrc: "/industries/healthcare.webp",
    overviewBadge: "HIPAA · HITECH · HL7 FHIR",
    overviewStatement:
      "We engineer compliant clinical software, patient portals, and interoperable EHR integrations built around strict PHI encryption, role-based access, and zero-downtime care delivery.",
    pillarsHeading: "Core Capabilities",
    pillars: [
      {
        title: "Clinical Portals",
        description:
          "Patient intake, telehealth scheduling, and provider dashboards designed for clarity under high-volume clinical workflows.",
        iconKey: "layers",
      },
      {
        title: "FHIR Interoperability",
        description:
          "Bi-directional HL7 FHIR and DICOM data pipelines connecting lab systems, pharmacies, and hospital EHRs reliably.",
        iconKey: "bolt",
      },
      {
        title: "HIPAA Governance",
        description:
          "End-to-end PHI encryption, immutable audit trails, and BAA-ready cloud infrastructure verified for regulatory audits.",
        iconKey: "shield",
      },
    ],
    pillarsCtaLabel: "Scope a Healthcare Build",
    pillarsCtaHref: "/contact?industry=healthcare",
    cadenceHeading: "Compliance & Delivery",
    cadences: [
      {
        label: "Audit Readiness",
        detail: "HIPAA · SOC 2 Type II · BAA",
        accent: "primary",
      },
      {
        label: "Interoperability",
        detail: "HL7 FHIR R4 · SMART · DICOM",
      },
      {
        label: "Care Uptime",
        detail: "99.99% SLA · Multi-Region",
      },
    ],
    stats: [
      { value: "100%", label: "PHI Encryption", sub: "At rest & in transit" },
      { value: "FHIR R4", label: "Native Interop", sub: "Epic, Cerner & Athena" },
      { value: "99.99%", label: "Clinical Uptime", sub: "Active-active failover" },
      { value: "Zero", label: "Audit Findings", sub: "Immutable access logs" },
    ],
    faqHeading: "FAQ",
    faqs: [
      {
        questionPrefix: "How does Sagmetic approach ",
        tag: "HIPAA COMPLIANCE",
        questionSuffix: " from day one?",
        answer:
          "Every healthcare engagement starts with a threat model, least-privilege IAM boundaries, encrypted storage, and immutable audit logging so compliance is built into the architecture rather than bolted on later.",
      },
      {
        questionPrefix: "Can you integrate with existing ",
        tag: "EHR SYSTEMS",
        questionSuffix: " like Epic or Cerner?",
        answer:
          "Yes. We build HL7 v2, FHIR R4, and SMART on FHIR connectors that synchronize patient demographics, lab results, orders, and clinical notes without disrupting hospital operations.",
      },
      {
        questionPrefix: "What does your ",
        tag: "TELEHEALTH",
        questionSuffix: " architecture cover?",
        answer:
          "We deliver WebRTC video consultations, waiting-room triage, automated consent capture, e-prescribing handoffs, and post-visit summary workflows across web and mobile.",
      },
      {
        questionPrefix: "Do you sign Business Associate Agreements (BAAs)?",
        answer:
          "Yes. We align our delivery workflows, staging environments, and cloud vendor configurations with your BAA and security governance requirements.",
      },
      {
        questionPrefix: "How are patient records protected during AI-assisted triage?",
        answer:
          "Any AI workflow runs inside isolated VPC boundaries with PHI redaction, strict retention controls, and clinician-in-the-loop sign-off.",
      },
      {
        questionPrefix: "How do we start a healthcare software engagement?",
        answer:
          "We begin with a focused architecture and compliance discovery sprint to lock scope, clinical workflows, and integration milestones before full build.",
      },
    ],
    modulesHeading: "Healthcare Modules",
    modules: [
      {
        title: "Telehealth Suite",
        subtitle: "Encrypted video visits, digital intake, and automated triage queues for outpatient networks.",
        imageLabel: "Telehealth consultation UI (400x260)",
        tags: ["WebRTC", "HIPAA", "Mobile"],
        ctaLabel: "Explore Telehealth",
        ctaHref: "/contact?industry=healthcare&module=telehealth",
      },
      {
        title: "Patient Portal",
        subtitle: "Accessible lab results, appointment booking, billing, and secure provider messaging.",
        imageLabel: "Patient portal dashboard (400x260)",
        tags: ["WCAG AA", "Portal", "SSO"],
        ctaLabel: "Explore Portal",
        ctaHref: "/contact?industry=healthcare&module=portal",
      },
      {
        title: "FHIR Data Hub",
        subtitle: "Normalized clinical data exchange across labs, pharmacies, and regional health networks.",
        imageLabel: "FHIR pipeline diagram (400x260)",
        tags: ["HL7 FHIR", "Sync", "Audit"],
        ctaLabel: "Explore FHIR Hub",
        ctaHref: "/contact?industry=healthcare&module=fhir",
      },
      {
        title: "Remote Monitoring",
        subtitle: "Continuous wearable and device telemetry with threshold alerts for care teams.",
        imageLabel: "RPM vitals monitor (400x260)",
        tags: ["RPM", "Alerts", "IoT"],
        ctaLabel: "Explore Monitoring",
        ctaHref: "/contact?industry=healthcare&module=rpm",
      },
      {
        title: "Claims & Billing",
        subtitle: "Automated eligibility verification, coding checks, and clearinghouse reconciliation.",
        imageLabel: "Claims workflow view (400x260)",
        tags: ["X12 EDI", "RCM", "Compliance"],
        ctaLabel: "Explore Billing",
        ctaHref: "/contact?industry=healthcare&module=billing",
      },
      {
        title: "Clinical AI Copilot",
        subtitle: "Ambient note drafting and chart summarization with full provenance and zero data leakage.",
        imageLabel: "Clinical copilot workspace (400x260)",
        tags: ["Private AI", "Notes", "Review"],
        ctaLabel: "Explore Copilot",
        ctaHref: "/contact?industry=healthcare&module=copilot",
      },
    ],
    consultHeading: "Schedule a Clinical Architecture Review",
    consultSubheading:
      "Meet with our healthcare engineering leads to map your HIPAA controls and EHR integrations.",
    consultCtaLabel: "Book a Discovery Call",
    consultCtaHref: "/contact?industry=healthcare",
    showcaseImageLabel: "Healthcare platform interoperability & audit showcase (1200x480)",
    bottomCta: {
      eyebrow: "HEALTHCARE ENGINEERING",
      heading: "Ready to ship compliant clinical software?",
      description:
        "Partner with senior engineers who build HIPAA-ready portals, EHR integrations, and digital health platforms with full ownership from day one.",
      primaryLabel: "Discuss Your Project",
      primaryHref: "/contact?industry=healthcare",
      secondaryLabel: "Explore Our Work",
      secondaryHref: "/work",
    },
  },

  law: {
    key: "law",
    navLabel: "Legal",
    heroTitle: "Legal &",
    heroAccent: "practice systems.",
    heroImageLabel: "Legal matter management & document intelligence banner (1400x520)",
    heroImageSrc: "/industries/legal.webp",
    overviewBadge: "SOC 2 · MATTER GOVERNANCE · PRIVILEGED DATA",
    overviewStatement:
      "We build secure matter management platforms, contract lifecycle systems, and ethical-wall compliant knowledge bases for law firms, corporate legal departments, and legaltech teams.",
    pillarsHeading: "Core Capabilities",
    pillars: [
      {
        title: "Matter Management",
        description:
          "Unified case timelines, conflict checks, deadline tracking, and trust-accounting workflows built for legal precision.",
        iconKey: "layers",
      },
      {
        title: "Contract Intelligence",
        description:
          "Clause comparison, redline versioning, and approval routing that accelerate deal velocity without sacrificing review rigor.",
        iconKey: "bolt",
      },
      {
        title: "Ethical Walls & Audit",
        description:
          "Tenant-isolated matter permissions, document watermarking, and verifiable chain-of-custody logs for sensitive proceedings.",
        iconKey: "shield",
      },
    ],
    pillarsCtaLabel: "Scope a Legal Platform",
    pillarsCtaHref: "/contact?industry=law",
    cadenceHeading: "Governance & Delivery",
    cadences: [
      {
        label: "Data Isolation",
        detail: "Matter-Level RBAC · Ethical Walls",
        accent: "primary",
      },
      {
        label: "Document Control",
        detail: "Redlines · eSignature · Versioning",
      },
      {
        label: "Retention & Audit",
        detail: "Legal Hold · Immutable Logs",
      },
    ],
    stats: [
      { value: "100%", label: "Matter Isolation", sub: "Strict ethical-wall ACLs" },
      { value: "<1s", label: "Clause Search", sub: "Across millions of pages" },
      { value: "Full", label: "Chain of Custody", sub: "Tamper-evident logs" },
      { value: "24/7", label: "Client Portal", sub: "Encrypted deal rooms" },
    ],
    faqHeading: "FAQ",
    faqs: [
      {
        questionPrefix: "How do you enforce ",
        tag: "ETHICAL WALLS",
        questionSuffix: " across matters and practice groups?",
        answer:
          "Permissions are evaluated at both the document and query layer, ensuring restricted attorneys or external counsel can never surface privileged records in search or reports.",
      },
      {
        questionPrefix: "Can you build custom ",
        tag: "CONTRACT LIFECYCLE",
        questionSuffix: " workflows?",
        answer:
          "Yes. We design intake forms, playbook-driven clause libraries, parallel redline reviews, and eSignature handoffs tailored to your firm or general counsel team.",
      },
      {
        questionPrefix: "How do you handle ",
        tag: "DOCUMENT SEARCH",
        questionSuffix: " across large case archives?",
        answer:
          "We combine OCR ingestion, metadata indexing, and scoped semantic retrieval so attorneys can locate precedents and exhibits in seconds with exact page citations.",
      },
      {
        questionPrefix: "Do your systems integrate with iManage, NetDocuments, or Clio?",
        answer:
          "Yes. We build bi-directional sync connectors for leading document management, timekeeping, and legal billing platforms.",
      },
      {
        questionPrefix: "How is client-attorney privilege protected with AI tools?",
        answer:
          "All document analysis runs in zero-retention, tenant-isolated environments where client files are never used to train external models.",
      },
      {
        questionPrefix: "Can we launch a branded client collaboration portal?",
        answer:
          "Yes. We deliver white-labeled deal rooms and client status portals with granular external sharing and audit trails.",
      },
    ],
    modulesHeading: "Legal Modules",
    modules: [
      {
        title: "Case & Matter Hub",
        subtitle: "Centralized matter intake, conflict screening, court deadlines, and team assignments.",
        imageLabel: "Matter workspace UI (400x260)",
        tags: ["Intake", "Conflicts", "Deadlines"],
        ctaLabel: "Explore Matter Hub",
        ctaHref: "/contact?industry=law&module=matters",
      },
      {
        title: "CLM & Redlining",
        subtitle: "Automated contract drafting, clause playbooks, and multi-party approval tracking.",
        imageLabel: "Contract review screen (400x260)",
        tags: ["Playbooks", "Redlines", "eSign"],
        ctaLabel: "Explore CLM",
        ctaHref: "/contact?industry=law&module=clm",
      },
      {
        title: "Client Deal Rooms",
        subtitle: "Secure external file sharing with watermarking, expiry rules, and download audits.",
        imageLabel: "Encrypted deal room (400x260)",
        tags: ["VDR", "Watermark", "Audit"],
        ctaLabel: "Explore Deal Rooms",
        ctaHref: "/contact?industry=law&module=vdr",
      },
      {
        title: "Precedent Search",
        subtitle: "Citation-backed knowledge discovery across briefs, memos, and executed agreements.",
        imageLabel: "Legal search interface (400x260)",
        tags: ["OCR", "Citations", "Scoped"],
        ctaLabel: "Explore Search",
        ctaHref: "/contact?industry=law&module=search",
      },
      {
        title: "Time & Trust Billing",
        subtitle: "LEDES-compliant invoicing, retainer tracking, and IOLTA trust reconciliation.",
        imageLabel: "Legal billing ledger (400x260)",
        tags: ["LEDES", "IOLTA", "Billing"],
        ctaLabel: "Explore Billing",
        ctaHref: "/contact?industry=law&module=billing",
      },
      {
        title: "eDiscovery Intake",
        subtitle: "Legal hold notifications, custodian tracking, and defensible collection workflows.",
        imageLabel: "eDiscovery tracker (400x260)",
        tags: ["Legal Hold", "Custody", "Export"],
        ctaLabel: "Explore eDiscovery",
        ctaHref: "/contact?industry=law&module=ediscovery",
      },
    ],
    consultHeading: "Schedule a LegalTech Architecture Call",
    consultSubheading:
      "Review matter permissions, DMS integrations, and privileged data workflows with our leads.",
    consultCtaLabel: "Book a Consultation",
    consultCtaHref: "/contact?industry=law",
    showcaseImageLabel: "Legal matter governance & document room showcase (1200x480)",
    bottomCta: {
      eyebrow: "LEGAL SOFTWARE",
      heading: "Build software worthy of privileged work.",
      description:
        "From boutique legaltech products to enterprise general counsel portals, we ship secure systems with verifiable auditability.",
      primaryLabel: "Discuss Your Project",
      primaryHref: "/contact?industry=law",
      secondaryLabel: "Explore Our Work",
      secondaryHref: "/work",
    },
  },

  government: {
    key: "government",
    navLabel: "Government",
    heroTitle: "Public sector &",
    heroAccent: "civic systems.",
    heroImageLabel: "Civic digital services & public portal banner (1400x520)",
    heroImageSrc: "/industries/govt.webp",
    overviewBadge: "WCAG 2.1 AA · FEDRAMP-ALIGNED · ZERO TRUST",
    overviewStatement:
      "We modernize public-facing citizen portals, permitting workflows, and inter-agency data platforms with strict accessibility, sovereign hosting options, and resilient uptime.",
    pillarsHeading: "Core Capabilities",
    pillars: [
      {
        title: "Citizen Portals",
        description:
          "Multilingual, mobile-first service portals for licensing, benefits, and public records built to WCAG 2.1 AA standards.",
        iconKey: "layers",
      },
      {
        title: "Legacy Modernization",
        description:
          "Phased migration of aging mainframe and monolithic agency tools into observable, maintainable cloud services.",
        iconKey: "bolt",
      },
      {
        title: "Zero-Trust Security",
        description:
          "Hardware-backed SSO, FIPS-validated cryptography, and tamper-evident audit trails aligned with public-sector mandates.",
        iconKey: "shield",
      },
    ],
    pillarsCtaLabel: "Scope a Civic Build",
    pillarsCtaHref: "/contact?industry=government",
    cadenceHeading: "Standards & Delivery",
    cadences: [
      {
        label: "Accessibility",
        detail: "WCAG 2.1 AA · Section 508",
        accent: "primary",
      },
      {
        label: "Sovereign Cloud",
        detail: "GovCloud · On-Prem · Air-Gapped",
      },
      {
        label: "Audit & Identity",
        detail: "Login.gov · PIV/CAC · RBAC",
      },
    ],
    stats: [
      { value: "508", label: "Full Compliance", sub: "WCAG 2.1 AA verified" },
      { value: "Zero", label: "Cutover Downtime", sub: "Phased legacy migration" },
      { value: "99.99%", label: "Portal Reliability", sub: "Peak-load resilient" },
      { value: "100%", label: "Agency Ownership", sub: "Open standards & docs" },
    ],
    faqHeading: "FAQ",
    faqs: [
      {
        questionPrefix: "How do you guarantee ",
        tag: "ACCESSIBILITY",
        questionSuffix: " for every resident?",
        answer:
          "We test every screen with keyboard navigation, screen readers, and automated WCAG 2.1 AA and Section 508 audits before any release.",
      },
      {
        questionPrefix: "Can you modernize ",
        tag: "LEGACY SYSTEMS",
        questionSuffix: " without halting agency operations?",
        answer:
          "Yes. We use strangler-fig API bridges and parallel data verification so departments transition smoothly without service blackouts.",
      },
      {
        questionPrefix: "What ",
        tag: "HOSTING & SECURITY",
        questionSuffix: " environments do you support?",
        answer:
          "We deploy cleanly to AWS GovCloud, Azure Government, sovereign regional clouds, and self-hosted agency data centers.",
      },
      {
        questionPrefix: "Do you integrate with Login.gov, Okta, or PIV/CAC identity?",
        answer:
          "Yes. Our authentication layers support SAML 2.0, OIDC, Login.gov, and smart-card/PIV identity providers.",
      },
      {
        questionPrefix: "How are public records and FOIA workflows handled?",
        answer:
          "We build automated request intake, redaction queues, deadline tracking, and public reading-room publishing tools.",
      },
      {
        questionPrefix: "Do agencies retain full source code and documentation?",
        answer:
          "Always. Every repository, infrastructure template, and runbook is delivered under full agency ownership with zero vendor lock-in.",
      },
    ],
    modulesHeading: "Public Sector Modules",
    modules: [
      {
        title: "Permits & Licensing",
        subtitle: "End-to-end application intake, fee payment, inspector routing, and status tracking.",
        imageLabel: "Permitting workflow portal (400x260)",
        tags: ["Intake", "Payments", "Inspections"],
        ctaLabel: "Explore Permitting",
        ctaHref: "/contact?industry=government&module=permits",
      },
      {
        title: "Benefits & Grants",
        subtitle: "Eligibility screening, document verification, and transparent disbursement dashboards.",
        imageLabel: "Grants management UI (400x260)",
        tags: ["Eligibility", "Grants", "508"],
        ctaLabel: "Explore Grants",
        ctaHref: "/contact?industry=government&module=grants",
      },
      {
        title: "FOIA & Records",
        subtitle: "Public records request routing, automated redaction, and statutory SLA tracking.",
        imageLabel: "Records request console (400x260)",
        tags: ["FOIA", "Redaction", "SLA"],
        ctaLabel: "Explore Records",
        ctaHref: "/contact?industry=government&module=records",
      },
      {
        title: "Inter-Agency Bus",
        subtitle: "Schema-validated data exchange connecting municipal, state, and federal registries.",
        imageLabel: "Agency data exchange (400x260)",
        tags: ["Interop", "Audit", "Zero Trust"],
        ctaLabel: "Explore Exchange",
        ctaHref: "/contact?industry=government&module=exchange",
      },
      {
        title: "Civic Analytics",
        subtitle: "Real-time operational reporting and open-data publishing for leadership and citizens.",
        imageLabel: "Civic reporting dashboard (400x260)",
        tags: ["Open Data", "KPIs", "Export"],
        ctaLabel: "Explore Analytics",
        ctaHref: "/contact?industry=government&module=analytics",
      },
      {
        title: "Case & Inspection",
        subtitle: "Offline-capable field inspection apps synced with central compliance registries.",
        imageLabel: "Field inspection app (400x260)",
        tags: ["Offline", "Field", "Sync"],
        ctaLabel: "Explore Field Apps",
        ctaHref: "/contact?industry=government&module=field",
      },
    ],
    consultHeading: "Schedule a Public Sector Briefing",
    consultSubheading:
      "Discuss Section 508 compliance, legacy modernization, and sovereign deployment with our team.",
    consultCtaLabel: "Request a Briefing",
    consultCtaHref: "/contact?industry=government",
    showcaseImageLabel: "Civic service portal & agency operations showcase (1200x480)",
    bottomCta: {
      eyebrow: "PUBLIC SECTOR ENGINEERING",
      heading: "Modernize civic services without disruption.",
      description:
        "We help public agencies and govtech teams replace brittle legacy tools with accessible, auditable digital platforms.",
      primaryLabel: "Discuss Your Project",
      primaryHref: "/contact?industry=government",
      secondaryLabel: "Explore Our Work",
      secondaryHref: "/work",
    },
  },

  education: {
    key: "education",
    navLabel: "Education",
    heroTitle: "Education &",
    heroAccent: "learning platforms.",
    heroImageLabel: "Campus LMS & student experience banner (1400x520)",
    heroImageSrc: "/industries/education.webp",
    overviewBadge: "FERPA · COPPA · LTI 1.3 · WCAG AA",
    overviewStatement:
      "We build custom learning management systems, student portals, and assessment platforms engineered for FERPA/COPPA privacy, peak exam concurrency, and effortless faculty adoption.",
    pillarsHeading: "Core Capabilities",
    pillars: [
      {
        title: "Learning Platforms",
        description:
          "Interactive courseware, cohort classrooms, and grading workflows built for K-12, higher ed, and enterprise academies.",
        iconKey: "layers",
      },
      {
        title: "Campus Integrations",
        description:
          "LTI 1.3, OneRoster, and SIS synchronization linking Canvas, Blackboard, PowerSchool, and identity directories.",
        iconKey: "bolt",
      },
      {
        title: "Student Privacy",
        description:
          "FERPA and COPPA-aligned data governance with guardian consent flows, strict role scoping, and accessible UI.",
        iconKey: "shield",
      },
    ],
    pillarsCtaLabel: "Scope an EdTech Build",
    pillarsCtaHref: "/contact?industry=education",
    cadenceHeading: "Standards & Delivery",
    cadences: [
      {
        label: "Student Privacy",
        detail: "FERPA · COPPA · GDPR",
        accent: "primary",
      },
      {
        label: "EdTech Standards",
        detail: "LTI 1.3 · OneRoster · SCORM",
      },
      {
        label: "Exam Scale",
        detail: "100k+ Concurrent · WCAG AA",
      },
    ],
    stats: [
      { value: "FERPA", label: "Privacy First", sub: "COPPA & guardian controls" },
      { value: "LTI 1.3", label: "LMS Ready", sub: "Canvas, Moodle & Blackboard" },
      { value: "100k+", label: "Exam Concurrency", sub: "Zero-lag submissions" },
      { value: "AA", label: "WCAG Accessible", sub: "Inclusive for all learners" },
    ],
    faqHeading: "FAQ",
    faqs: [
      {
        questionPrefix: "How do you ensure ",
        tag: "FERPA & COPPA",
        questionSuffix: " compliance for student data?",
        answer:
          "We enforce minimal data collection, guardian consent workflows for minors, strict district-level tenant isolation, and zero third-party ad tracking.",
      },
      {
        questionPrefix: "Can your platforms plug into ",
        tag: "EXISTING LMS",
        questionSuffix: " tools via LTI 1.3?",
        answer:
          "Yes. We implement LTI 1.3 Advantage, Deep Linking, and Grade Passback so your tool launches seamlessly inside Canvas, Schoology, or Blackboard.",
      },
      {
        questionPrefix: "How do you handle ",
        tag: "PEAK EXAM TRAFFIC",
        questionSuffix: " during finals or standardized tests?",
        answer:
          "Submission pipelines use autoscaling queues, optimistic local autosave, and edge caching so thousands of students submitting simultaneously never lose work.",
      },
      {
        questionPrefix: "Do you support offline or low-bandwidth classrooms?",
        answer:
          "Yes. Progressive web caching and lightweight sync queues keep lessons and quizzes usable in rural or constrained school networks.",
      },
      {
        questionPrefix: "Can faculty author content without technical help?",
        answer:
          "We build intuitive block-based curriculum builders, rubric editors, and bulk roster tools tailored for educators.",
      },
      {
        questionPrefix: "Do you build custom analytics for accreditation and retention?",
        answer:
          "Yes. Administrators get real-time mastery, attendance, and early-warning dashboards with clean CSV and SIS exports.",
      },
    ],
    modulesHeading: "Education Modules",
    modules: [
      {
        title: "Custom LMS Core",
        subtitle: "Course authoring, cohort pacing, assignments, and rubric-based grading in one workspace.",
        imageLabel: "Course classroom workspace (400x260)",
        tags: ["Courses", "Rubrics", "Cohorts"],
        ctaLabel: "Explore LMS",
        ctaHref: "/contact?industry=education&module=lms",
      },
      {
        title: "Assessment Engine",
        subtitle: "Timed exams, adaptive question banks, and autosaved submissions built for peak load.",
        imageLabel: "Assessment builder UI (400x260)",
        tags: ["Exams", "Autosave", "Adaptive"],
        ctaLabel: "Explore Assessments",
        ctaHref: "/contact?industry=education&module=assessments",
      },
      {
        title: "Student & Parent App",
        subtitle: "Unified schedules, progress reports, attendance alerts, and multilingual messaging.",
        imageLabel: "Student companion app (400x260)",
        tags: ["FERPA", "Mobile", "Alerts"],
        ctaLabel: "Explore Portal",
        ctaHref: "/contact?industry=education&module=portal",
      },
      {
        title: "LTI & SIS Bridge",
        subtitle: "Automated roster sync and grade passback across OneRoster, Clever, and ClassLink.",
        imageLabel: "SIS roster sync hub (400x260)",
        tags: ["LTI 1.3", "OneRoster", "SSO"],
        ctaLabel: "Explore Integrations",
        ctaHref: "/contact?industry=education&module=lti",
      },
      {
        title: "Credentialing & Badges",
        subtitle: "Verifiable digital certificates, CEU tracking, and alumni transcript portals.",
        imageLabel: "Digital credential view (400x260)",
        tags: ["Open Badges", "CEU", "Verify"],
        ctaLabel: "Explore Credentials",
        ctaHref: "/contact?industry=education&module=credentials",
      },
      {
        title: "Advisor Analytics",
        subtitle: "Early-alert retention signals, cohort completion trends, and accreditation reporting.",
        imageLabel: "Retention analytics view (400x260)",
        tags: ["Retention", "KPIs", "Reports"],
        ctaLabel: "Explore Analytics",
        ctaHref: "/contact?industry=education&module=analytics",
      },
    ],
    consultHeading: "Schedule an EdTech Architecture Session",
    consultSubheading:
      "Plan your LMS, SIS integrations, and FERPA-compliant student workflows with our team.",
    consultCtaLabel: "Book a Session",
    consultCtaHref: "/contact?industry=education",
    showcaseImageLabel: "Modern learning platform & campus analytics showcase (1200x480)",
    bottomCta: {
      eyebrow: "EDUCATION TECHNOLOGY",
      heading: "Build learning software students actually enjoy.",
      description:
        "From university portals to global EdTech platforms, we ship accessible, resilient education software at scale.",
      primaryLabel: "Discuss Your Project",
      primaryHref: "/contact?industry=education",
      secondaryLabel: "Explore Our Work",
      secondaryHref: "/work",
    },
  },

  banks: {
    key: "banks",
    navLabel: "Banking",
    heroTitle: "Core banking &",
    heroAccent: "treasury rails.",
    heroImageLabel: "Core banking ledger & treasury operations banner (1400x520)",
    heroImageSrc: "/industries/banking.webp",
    overviewBadge: "PCI-DSS · ISO 20022 · SOC 2 TYPE II",
    overviewStatement:
      "We architect digital banking channels, real-time payment rails, and AML/KYC compliance consoles built for zero-discrepancy ledgers, regulator scrutiny, and high-availability core operations.",
    pillarsHeading: "Core Capabilities",
    pillars: [
      {
        title: "Digital Banking",
        description:
          "Retail, commercial, and private-banking web and mobile experiences with biometric auth and instant account controls.",
        iconKey: "layers",
      },
      {
        title: "Payment & Treasury",
        description:
          "ISO 20022, FedNow, ACH, and SWIFT orchestration with automated liquidity sweeping and real-time settlement tracking.",
        iconKey: "bolt",
      },
      {
        title: "Risk & AML Controls",
        description:
          "Real-time sanctions screening, transaction monitoring rules, and audit-ready SAR case management workflows.",
        iconKey: "shield",
      },
    ],
    pillarsCtaLabel: "Scope a Banking Build",
    pillarsCtaHref: "/contact?industry=banks",
    cadenceHeading: "Compliance & Operations",
    cadences: [
      {
        label: "Regulatory Core",
        detail: "PCI-DSS 4.0 · SOC 2 · ISO 27001",
        accent: "primary",
      },
      {
        label: "Payment Rails",
        detail: "ISO 20022 · FedNow · SEPA · ACH",
      },
      {
        label: "Ledger Integrity",
        detail: "Double-Entry · 99.999% Target",
      },
    ],
    stats: [
      { value: "100%", label: "Ledger Parity", sub: "Zero-drift reconciliation" },
      { value: "PCI 4.0", label: "Security Ready", sub: "Tokenized cardholder data" },
      { value: "<150ms", label: "Auth & Risk Check", sub: "Real-time fraud scoring" },
      { value: "99.999%", label: "Core Availability", sub: "Multi-region resilience" },
    ],
    faqHeading: "FAQ",
    faqs: [
      {
        questionPrefix: "How do you modernize ",
        tag: "CORE BANKING",
        questionSuffix: " without disrupting daily settlement?",
        answer:
          "We introduce event-driven middleware and shadow ledgers alongside your existing core, migrating products incrementally with continuous balance parity checks.",
      },
      {
        questionPrefix: "What ",
        tag: "PAYMENT RAILS",
        questionSuffix: " and messaging standards do you support?",
        answer:
          "We engineer ISO 20022, ACH, FedNow, RTP, Wire, and SEPA pipelines with idempotent retry logic and automated exception queues.",
      },
      {
        questionPrefix: "How are ",
        tag: "KYC & AML",
        questionSuffix: " checks integrated into onboarding?",
        answer:
          "Onboarding flows orchestrate identity verification, sanctions/PEP screening, beneficial ownership checks, and manual compliance review queues in one audit trail.",
      },
      {
        questionPrefix: "Can you build commercial treasury and multi-entity portals?",
        answer:
          "Yes. We build dual-control approval matrices, sweep accounts, virtual IBANs, and ERP-connected cash-management dashboards.",
      },
      {
        questionPrefix: "How do you handle PCI-DSS 4.0 and cardholder data?",
        answer:
          "Cardholder environments are strictly segmented using vault tokenization so core web and mobile services never touch raw PAN data.",
      },
      {
        questionPrefix: "Do our internal security and compliance teams get full visibility?",
        answer:
          "Yes. Every release ships with architecture diagrams, SBOMs, penetration-test readiness, and immutable operational runbooks.",
      },
    ],
    modulesHeading: "Banking Modules",
    modules: [
      {
        title: "Digital Account Hub",
        subtitle: "Retail and commercial onboarding, card controls, and instant statement generation.",
        imageLabel: "Digital banking portal (400x260)",
        tags: ["Onboarding", "Cards", "Biometric"],
        ctaLabel: "Explore Banking UI",
        ctaHref: "/contact?industry=banks&module=digital",
      },
      {
        title: "ISO 20022 Gateway",
        subtitle: "High-throughput wire, ACH, and instant-payment routing with automated reconciliation.",
        imageLabel: "Payment rail monitor (400x260)",
        tags: ["FedNow", "ACH", "ISO 20022"],
        ctaLabel: "Explore Rails",
        ctaHref: "/contact?industry=banks&module=rails",
      },
      {
        title: "AML Case Console",
        subtitle: "Alert triage, velocity rules, sanctions screening, and regulator-ready case files.",
        imageLabel: "AML compliance console (400x260)",
        tags: ["KYC/KYB", "Sanctions", "SAR"],
        ctaLabel: "Explore AML",
        ctaHref: "/contact?industry=banks&module=aml",
      },
      {
        title: "Commercial Treasury",
        subtitle: "Multi-entity cash visibility, dual-approval wires, and automated liquidity sweeps.",
        imageLabel: "Treasury command view (400x260)",
        tags: ["Treasury", "Approvals", "FX"],
        ctaLabel: "Explore Treasury",
        ctaHref: "/contact?industry=banks&module=treasury",
      },
      {
        title: "Loan Origination",
        subtitle: "Digital underwriting, credit-bureau pulls, collateral tracking, and servicing handoff.",
        imageLabel: "Loan underwriting desk (400x260)",
        tags: ["LOS", "Credit", "Servicing"],
        ctaLabel: "Explore Lending",
        ctaHref: "/contact?industry=banks&module=lending",
      },
      {
        title: "Core Ledger Bridge",
        subtitle: "Real-time event streaming and shadow-ledger parity checks for core modernization.",
        imageLabel: "Ledger parity monitor (400x260)",
        tags: ["Core", "Events", "Parity"],
        ctaLabel: "Explore Core Bridge",
        ctaHref: "/contact?industry=banks&module=core",
      },
    ],
    consultHeading: "Schedule a Core Banking Briefing",
    consultSubheading:
      "Review payment rail architecture, PCI-DSS 4.0 boundaries, and core modernization with our leads.",
    consultCtaLabel: "Book a Briefing",
    consultCtaHref: "/contact?industry=banks",
    showcaseImageLabel: "Core banking operations & treasury compliance showcase (1200x480)",
    bottomCta: {
      eyebrow: "BANKING INFRASTRUCTURE",
      heading: "Modernize banking without risking the ledger.",
      description:
        "Partner with senior engineers who build PCI-ready digital banking, payment rails, and compliance systems with full code ownership.",
      primaryLabel: "Discuss Your Project",
      primaryHref: "/contact?industry=banks",
      secondaryLabel: "Explore Our Work",
      secondaryHref: "/work",
    },
  },
};
