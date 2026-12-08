import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { ServicePageData } from "@/components/services/service-page.types";

const faq: ServicePageData["faq"] = {
  eyebrow: "Questions",
  heading: "Common questions about application development",
  description:
    "What to expect around scoping, timelines, code ownership, and post-launch support.",
  defaultOpenIndex: 0,
  items: [
    {
      question: "How do we know whether we need a custom app or an off-the-shelf tool?",
      paragraphs: [
        "If an existing SaaS tool covers 85% or more of your workflow cleanly, we will recommend using it. Custom development makes sense when your competitive advantage, compliance rules, or multi-system integrations are being bottlenecked by spreadsheets and workarounds.",
      ],
    },
    {
      question: "How long does a typical custom application take to build?",
      paragraphs: [
        "Focused internal tools and v1 portals usually ship in 6 to 10 weeks. Larger multi-role customer platforms with complex integrations typically run 10 to 16 weeks.",
      ],
    },
    {
      question: "Can you integrate with our existing ERP, CRM, or legacy databases?",
      paragraphs: [
        "Yes. Most applications we build sit alongside existing accounting, ERP, CRM, or warehouse systems with idempotent sync jobs, webhook handlers, and retry queues.",
      ],
    },
    {
      question: "Who owns the source code and cloud infrastructure?",
      paragraphs: [
        "You do. Every commit goes into your GitHub organization, and every environment runs inside your AWS, GCP, or Azure account.",
      ],
    },
    {
      question: "Do you handle UI/UX design as well as engineering?",
      paragraphs: [
        "Yes. Product designers and engineers work together from discovery through launch so flows are practical to use and clean to implement.",
      ],
    },
    {
      question: "How do you handle security and user permissions?",
      paragraphs: [
        "We design role-based access control, least-privilege API boundaries, encrypted secrets, and audit trails directly into the core schema rather than adding them at the end.",
      ],
    },
    {
      question: "What happens if our requirements change mid-project?",
      paragraphs: [
        "Because we demo working software every sprint, adjustments are caught early. We reprioritize scope transparently against the timeline and budget before building.",
      ],
    },
    {
      question: "Can our internal team take over maintenance after launch?",
      paragraphs: [
        "Yes. We write standard, well-tested code in mainstream frameworks, provide architecture documentation, and run structured handoff sessions with your engineers.",
      ],
    },
  ],
};

const bottomCta: ServicePageData["bottomCta"] = {
  heading: "Ready to replace the spreadsheet, or the tool that almost fits?",
  description:
    "Tell us how the work happens today. We will scope an application built around your actual workflow.",
  primaryCta: { label: "Talk to an engineer", href: "/contact" },
  secondaryCta: { label: "See every service", href: "/services" },
};

export function AppsFaqCtaSection() {
  return (
    <>
      <FaqAccordionSection faq={faq} />
      <BottomCtaSection bottomCta={bottomCta} />
    </>
  );
}
