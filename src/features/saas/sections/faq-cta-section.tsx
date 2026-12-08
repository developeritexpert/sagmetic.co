import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { ServicePageData } from "@/components/services/service-page.types";

const faq: ServicePageData["faq"] = {
  eyebrow: "Questions",
  heading: "Common questions about SaaS development",
  description:
    "How we handle multi-tenancy, Stripe Billing, SSO, and transitioning to your internal engineering team.",
  defaultOpenIndex: 0,
  items: [
    {
      question:
        "Why do you recommend pooled multi-tenancy with RLS for most SaaS products?",
      paragraphs: [
        "Running one shared database with Postgres Row-Level Security avoids managing hundreds of separate database migrations while still enforcing tenant isolation at the database layer.",
      ],
    },
    {
      question: "Do you integrate Stripe Billing, or build custom subscription logic?",
      paragraphs: [
        "We use Stripe Billing for subscriptions, proration, dunning, and tax, and build a clean entitlement and webhook layer in your application so product access stays fast and reliable.",
      ],
    },
    {
      question: "Can you add SAML SSO and audit logs later, or should they be in v1?",
      paragraphs: [
        "We structure authentication and event logging so SAML/OIDC and customer-facing audit logs plug in cleanly when your first enterprise prospects require them.",
      ],
    },
    {
      question: "How do you prevent usage metering discrepancies on invoices?",
      paragraphs: [
        "Every metered event carries an idempotency key and flows through a single reconciled ledger that drives both in-app usage dashboards and Stripe meter reporting.",
      ],
    },
    {
      question: "Can you rescue or re-architect an existing single-tenant SaaS?",
      paragraphs: [
        "Yes. We regularly consolidate per-customer deployments into a unified multi-tenant architecture without interrupting live customer traffic.",
      ],
    },
    {
      question: "Do we own the full codebase, Terraform configs, and Stripe setup?",
      paragraphs: [
        "Yes. Everything is built inside your GitHub organization, cloud account, and Stripe account from day one.",
      ],
    },
  ],
};

const bottomCta: ServicePageData["bottomCta"] = {
  heading: "Ready to scope the platform?",
  description:
    "Share your pricing model, tenant structure, and target launch window. We will map the architecture with you.",
  primaryCta: { label: "Scope your platform", href: "/contact" },
  secondaryCta: { label: "See every service", href: "/services" },
};

export function SaasFaqCtaSection() {
  return (
    <>
      <FaqAccordionSection faq={faq} />
      <BottomCtaSection bottomCta={bottomCta} />
    </>
  );
}
