import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { ServicePageData } from "@/components/services/service-page.types";

const faq: ServicePageData["faq"] = {
  eyebrow: "Questions",
  heading: "Enterprise development questions.",
  description:
    "Answers on security, legacy integration, engagement structure, and team handoff.",
  defaultOpenIndex: null,
  items: [
    {
      question: "How do you handle security, SOC 2, and compliance requirements?",
      paragraphs: [
        "We build inside your cloud and repository boundaries, enforce SSO/SAML and least-privilege RBAC, maintain immutable audit logs, and follow documented SDLC and code-review controls aligned with SOC 2.",
      ],
    },
    {
      question: "Can you integrate with on-premise ERPs or legacy databases?",
      paragraphs: [
        "Yes. We design secure bridge services, VPN/PrivateLink connectors, and idempotent sync queues so modern web platforms work reliably alongside legacy systems.",
      ],
    },
    {
      question: "How quickly can an enterprise team start?",
      paragraphs: [
        "Discovery engagements typically kick off within 10 business days, with senior engineers already assigned to your domain.",
      ],
    },
    {
      question: "Do you work alongside our internal IT and engineering teams?",
      paragraphs: [
        "Yes. Most enterprise engagements run jointly with your internal architects, security leads, and DevOps engineers inside your existing tooling.",
      ],
    },
    {
      question: "How do you prevent vendor lock-in?",
      paragraphs: [
        "All code, Terraform infrastructure, documentation, and CI/CD pipelines live in your accounts using mainstream open-source technologies.",
      ],
    },
    {
      question: "What happens after the initial platform launches?",
      paragraphs: [
        "We either execute a structured handoff to your internal team with runbooks and training, or continue on a scoped retainer for new modules and SLA support.",
      ],
    },
  ],
};

const bottomCta: ServicePageData["bottomCta"] = {
  heading: "Let's build your enterprise platform.",
  description:
    "Tell us what systems need to connect, who needs access, and what your timeline looks like.",
  primaryCta: { label: "Tell Us About Your Project", href: "/contact" },
  secondaryCta: { label: "Talk to an Engineer", href: "/contact" },
};

export function EnterpriseFaqCtaSection() {
  return (
    <>
      <FaqAccordionSection faq={faq} />
      <BottomCtaSection bottomCta={bottomCta} />
    </>
  );
}
