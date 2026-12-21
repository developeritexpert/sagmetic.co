import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { ServicePageData } from "@/components/services/service-page.types";
import { WorkflowHeroSection } from "./workflow-hero-section";
import { WorkflowSections } from "./workflow-sections";

const faq: ServicePageData["faq"] = {
  eyebrow: "QUESTIONS",
  heading: "Common questions.",
  description:
    "Answers on accuracy guardrails, private cloud hosting, ROI tracking, and human-in-the-loop approvals.",
  defaultOpenIndex: null,
  items: [
    {
      question: "How do you ensure agent accuracy and prevent errors?",
      paragraphs: [
        "Every workflow uses strict JSON schemas, deterministic validation gates, idempotent retries, and automated evaluation suites before reaching production.",
      ],
    },
    {
      question: "What does the typical onboarding and discovery phase look like?",
      paragraphs: [
        "In week one we audit your highest-volume manual workflows, map API/ERP touchpoints, and define clear ROI and latency benchmarks.",
      ],
    },
    {
      question: "Can we host automated workflows on our private cloud?",
      paragraphs: [
        "Yes. Workflows can run completely inside your AWS, GCP, Azure, or on-premise VPC with zero third-party data retention.",
      ],
    },
    {
      question: "How do you calculate and guarantee ROI?",
      paragraphs: [
        "We instrument manual hours saved, exception rates, and per-run compute cost inside a live telemetry dashboard from day one.",
      ],
    },
    {
      question: "What level of human intervention is required?",
      paragraphs: [
        "You set the confidence threshold. Routine cases execute autonomously while low-confidence or high-value actions pause for 1-click operator approval.",
      ],
    },
  ],
};

export function AiWorkflowAutomationPageSections() {
  return (
    <>
      <WorkflowHeroSection />
      <WorkflowSections />
      <FaqAccordionSection faq={faq} variant="default" />

      <BottomCtaSection
        bottomCta={{
          heading: "Tell us where the hours are going.",
          description:
            "Ready to automate or exploring what's possible? Discuss your operational workflows with our principal engineers.",
          primaryCta: { label: "Book a Project Scope", href: "/contact?topic=workflow-automation" },
          secondaryCta: { label: "Schedule a Call", href: "/contact" },
        }}
      />
    </>
  );
}
