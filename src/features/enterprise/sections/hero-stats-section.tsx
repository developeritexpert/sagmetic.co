import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import {
  InteractivePipelineHero,
  type InteractivePipelineHeroConfig,
} from "@/components/services/interactive-pipeline-hero";
import type { ServicePageData } from "@/components/services/service-page.types";

const heroConfig: InteractivePipelineHeroConfig = {
  eyebrow: "Enterprise Software Development",
  titlePrefix: "Software built for how the enterprise ",
  titleHighlight: "actually runs",
  description:
    "Most enterprise software fails because it asks the organization to change how it works. We engineer custom platforms around your security controls, data boundaries, and existing systems — without ripping out what already runs the business.",
  primaryCta: { label: "Plan Your Enterprise Build", href: "/contact?topic=enterprise" },
  secondaryCta: { label: "Talk to an Engineer", href: "/contact?topic=callback" },
  highlights: [
    "Senior in-house teams",
    "SSO / SAML & RBAC",
    "SOC 2-ready controls",
    "ERP & legacy integration",
  ],
  heroImage: {
    src: "/by-company-size/enterprise_software.webp",
    alt: "Enterprise edge gateway, identity, and integration architecture",
  },
  heroVariant: "editorial",
  visualizerTitle: "enterprise-control-plane.ts",
  visualizerStatus: "SOC 2 Enforced",
  blueprintTag: "Enterprise Platform",
  simulateLabel: "Simulate Control Flow",
  telemetry: [
    { label: "Integrations", value: "15–50+", accent: true },
    { label: "Identity", value: "SAML / OIDC" },
    { label: "Compliance", value: "SOC 2 Ready" },
    { label: "Audit Log", value: "Immutable" },
  ],
  flowNodes: [
    {
      title: "01. Identity & Tenant Boundary",
      subtitle: "Okta / Entra ID SSO assertion mapped to org-scoped RBAC roles",
      badge: "Zero Trust",
    },
    {
      title: "02. ERP & Legacy System Adapter",
      subtitle: "Idempotent sync across SAP, NetSuite, Salesforce & internal SQL",
      badge: "Integration",
    },
    {
      title: "03. Policy & Approval Enforcement",
      subtitle: "Deterministic capability checks & dual-control workflows",
      badge: "Governance",
    },
    {
      title: "04. Signed Audit & SIEM Export",
      subtitle: "Tamper-evident event stream shipped to Datadog / Splunk",
      badge: "Compliance",
    },
  ],
  consoleIdle:
    "// Click 'Simulate Control Flow' to trace an audited enterprise request.",
  consoleActive: [
    "[sso] saml2 assertion verified (okta) -> actor=fin_approver org=ent_04",
    "[erp] netsuite ledger & sap inventory synced (idempotency_key=98f2a1)",
    "[rbac] policy check passed: invoice:approve within $250k org threshold",
    "[audit] signed event aud_98f2a1c4 committed & streamed to SIEM (14ms)",
  ],
};

const stats: ServicePageData["stats"] = [
  {
    value: "15–50",
    label: "Systems integrated per stack",
    note: "ERP, CRM & identity providers",
  },
  {
    value: "10+ yrs",
    label: "Assigned lead tenure",
    note: "Senior in-house engineers",
  },
  {
    value: "100%",
    label: "Code & IP ownership",
    note: "From the first commit",
  },
  {
    value: "SOC 2",
    label: "Security & RBAC readiness",
    note: "Full audit-trail controls",
  },
];

export function EnterpriseHeroStatsSection() {
  return (
    <>
      <InteractivePipelineHero config={heroConfig} />
      <ServiceStatsBar stats={stats} />
    </>
  );
}
