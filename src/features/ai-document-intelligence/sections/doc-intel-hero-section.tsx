import { LlmSystemsHero } from "@/components/services/llm-systems-hero";

export function DocIntelHeroSection() {
  return (
    <LlmSystemsHero
      headingId="doc-intel-heading"
      badge="Document Intelligence"
      title={{
        first: "Turn messy documents and complex files into",
        second: "validated, usable data.",
      }}
      description="Extract structured tables, line items, and clauses from PDFs, scans, and forms with layout-aware vision models, strict JSON schema validation, and confidence-gated human review."
      primaryCta={{ label: "Scope a document pipeline", href: "/contact?topic=document-intelligence" }}
      secondaryCta={{ label: "See workflow automation", href: "/ai/workflow-automation" }}
      highlights={[
        "Layout-aware vision parsing",
        "Strict JSON schema checks",
        "Confidence-gated review",
      ]}
    />
  );
}
