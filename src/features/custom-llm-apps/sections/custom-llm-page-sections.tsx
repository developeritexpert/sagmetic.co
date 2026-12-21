import { ComparisonTableSection } from "@/components/services/extra-sections";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type {
  ServicePageData,
  TableSectionData,
} from "@/components/services/service-page.types";
import { CustomLlmHeroSection } from "./custom-llm-hero";
import { CustomLlmSections } from "./custom-llm-sections";

const wrapperVsProduction: TableSectionData = {
  eyebrow: "ARCHITECTURE COMPARISON",
  heading: "Weekend wrapper vs. production app.",
  description:
    "A comparative breakdown of toy implementations vs. enterprise assistant architectures.",
  headers: ["Feature", "Weekend Wrapper", "Production App"],
  rows: [
    ["Context ingestion", "Static file paste", "✓ Automated sync & ACL chunking"],
    ["Guardrails", "None", "✓ PII redaction & prompt-injection defense"],
    ["Latency & scaling", "Blocking HTTP wait", "✓ Edge SSE streaming & failover"],
    ["Privacy & retention", "Shared consumer tier", "✓ Zero-retention / VPC isolation"],
    ["Evaluation", "Manual spot-checking", "✓ Automated CI eval regression suite"],
    ["State management", "Browser localStorage", "✓ Persistent Postgres & memory routing"],
  ],
};

const faq: ServicePageData["faq"] = {
  eyebrow: "QUESTIONS",
  heading: "Common questions.",
  description:
    "Answers on branding, private data grounding, deployment options, and ongoing evaluation.",
  defaultOpenIndex: null,
  items: [
    {
      question: "How does the assistant stay grounded in our company knowledge?",
      paragraphs: [
        "We connect your Notion, Confluence, Google Drive, PDFs, or Postgres databases through a permission-aware RAG pipeline that retrieves only authorized, up-to-date context and attaches inline citations.",
      ],
    },
    {
      question: "Can it match our exact product UI and brand voice?",
      paragraphs: [
        "Yes. We build native React/Next.js interfaces using your design tokens and enforce brand tone, refusal policies, and structured response formats at the orchestration layer.",
      ],
    },
    {
      question: "Can we switch models later without rebuilding the app?",
      paragraphs: [
        "Yes. Our model router abstracts OpenAI, Anthropic Claude, Google Gemini, and self-hosted Llama/Mistral endpoints behind a single typed interface.",
      ],
    },
    {
      question: "Do we need an internal ML team to maintain it?",
      paragraphs: [
        "No. We hand over clean TypeScript/Python code, automated evals in GitHub Actions, and clear runbooks — or stay on as an ongoing optimization partner.",
      ],
    },
  ],
};

export function CustomLlmPageSections() {
  return (
    <>
      <CustomLlmHeroSection />
      <CustomLlmSections />
      <ComparisonTableSection data={wrapperVsProduction} />
      <FaqAccordionSection faq={faq} variant="default" />

      <BottomCtaSection
        bottomCta={{
          heading: "Tell us what your assistant should do.",
          description:
            "Ready to build or exploring what's possible? Discuss your assistant vision with our principal AI engineers.",
          primaryCta: { label: "Scope Your Assistant", href: "/contact?topic=custom-llm" },
          secondaryCta: { label: "Schedule a Call", href: "/contact" },
        }}
      />
    </>
  );
}
