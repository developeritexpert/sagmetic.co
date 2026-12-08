import {
  defaultHeroTechVisual,
  ServiceHeroSection,
  ServiceStatsBar,
} from "@/components/services/hero-and-stats";
import type { ServicePageData } from "@/components/services/service-page.types";

const hero: ServicePageData["hero"] = {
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
  visual: defaultHeroTechVisual,
};

const stats: ServicePageData["stats"] = [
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
  { value: "100%", label: "Infrastructure yours", note: "Zero vendor lock-in" },
];

export function SaasHeroStatsSection() {
  return (
    <>
      <ServiceHeroSection hero={hero} />
      <ServiceStatsBar stats={stats} />
    </>
  );
}
