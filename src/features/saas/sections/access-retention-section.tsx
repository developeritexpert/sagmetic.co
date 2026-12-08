import { TextGridSection } from "@/components/services/extra-sections";
import type { TextGridSectionData } from "@/components/services/service-page.types";

const data: TextGridSectionData = {
  eyebrow: "Access and retention",
  heading: "Role-based access control and the analytics that predict churn",
  columns: 3,
  items: [
    {
      title: "Start with roles you can name",
      description:
        "Owner, admin, member, and read-only cover 90% of SaaS permissions cleanly when enforced consistently across API endpoints.",
    },
    {
      title: "Custom roles are an enterprise-tier feature, not a v1 requirement",
      description:
        "Model permissions around capabilities in code so adding custom role matrices later is an extension, not a rewrite.",
    },
    {
      title: "Audit logs are a sales requirement before they're a security one",
      description:
        "Enterprise buyers ask who changed a setting or exported data. Recording structured audit events from day one avoids retrofits.",
    },
    {
      title: "Churn analytics starts with product usage, not a dashboard",
      description:
        "Track core workflow completions per workspace so you can spot accounts going quiet weeks before renewal.",
    },
    {
      title: "Leading indicators beat a single churn score",
      description:
        "Seat utilization, failed invites, and API error rates tell customer success what to act on today.",
    },
    {
      title: "SSO is a procurement gate before it's a security feature",
      description:
        "SAML and OIDC domain verification unblock mid-market and enterprise deals as soon as security review starts.",
    },
  ],
};

export function SaasAccessRetentionSection() {
  return <TextGridSection data={data} />;
}
