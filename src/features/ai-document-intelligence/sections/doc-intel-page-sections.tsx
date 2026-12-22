"use client";

import { useState } from "react";
import { ComparisonTableSection } from "@/components/services/extra-sections";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type {
  ServicePageData,
  TableSectionData,
} from "@/components/services/service-page.types";
import { DocIntelHeroSection } from "./doc-intel-hero-section";

const stats: ServicePageData["stats"] = [
  { value: "99.3%", label: "Field Accuracy", note: "Layout OCR + vision verification" },
  { value: "<2.4s", label: "Multi-Page Parse", note: "Async queue & streaming status" },
  { value: "100%", label: "Schema Validated", note: "Typed JSON + math cross-checks" },
  { value: "HITL", label: "Confidence Routing", note: "Auto-flag low-score fields" },
];

const DOC_TYPES = [
  {
    id: "invoice",
    label: "Invoice PDF",
    source: "vendor_inv_2026_0941.pdf (4 pages)",
    confidence: "99.4%",
    json: `{
  "vendor": "Apex Logistics LLC",
  "invoiceNumber": "INV-2026-0941",
  "lineItems": [ { "sku": "FRT-880", "qty": 12, "total": 4320.00 } ],
  "totalDue": 4320.00,
  "needsHumanReview": false
}`,
  },
  {
    id: "contract",
    label: "MSA Contract",
    source: "enterprise_msa_redline.pdf (28 pages)",
    confidence: "98.8%",
    json: `{
  "counterparty": "Northstar Health Inc.",
  "governingLaw": "Delaware",
  "liabilityCap": "12 months fees",
  "autoRenewalDays": 60,
  "nonStandardClauses": ["§11.2 Data Residency"]
}`,
  },
  {
    id: "form",
    label: "Scanned Form",
    source: "claims_intake_scan_042.png (handwritten)",
    confidence: "96.9%",
    json: `{
  "claimId": "CLM-77402",
  "policyHolder": "Jordan Patel",
  "dateOfLoss": "2026-11-14",
  "signatureDetected": true,
  "flaggedFields": []
}`,
  },
];

const EXTRACTION_COLUMNS = [
  {
    step: "01",
    title: "Layout-Aware Table Parsing",
    description:
      "Accurately extract multi-page line items, merged cells, and nested financial tables without column drift.",
    badge: "Table Segmentation",
  },
  {
    step: "02",
    title: "Typed Schema & Math Cross-Checks",
    description:
      "Validate dates, currencies, and line-item totals against subtotals automatically before writing to your ERP or database.",
    badge: "Arithmetic Rules",
  },
  {
    step: "03",
    title: "Bounding-Box Source Citations",
    description:
      "Link every extracted field back to its exact page number and bounding box so reviewers can verify values in one click.",
    badge: "Page + BBox Links",
  },
  {
    step: "04",
    title: "Confidence-Gated Human Review",
    description:
      "High-confidence documents flow straight through; uncertain fields pause in a lightweight review queue for operator sign-off.",
    badge: "HITL Queue",
  },
];

const comparison: TableSectionData = {
  eyebrow: "APPROACH COMPARISON",
  heading: "Modern Document Intelligence vs. legacy template OCR.",
  description:
    "Why vision-language + validation pipelines replace brittle coordinate templates.",
  headers: ["Capability", "AI Document Intelligence", "Legacy Template OCR"],
  rows: [
    ["Unseen vendor layouts", "Handles new formats zero-shot", "Requires manual template rules"],
    ["Multi-page tables", "Preserves row/column structure across breaks", "Splits or drops rows"],
    ["Validation", "Schema + arithmetic cross-checks", "Raw unvalidated text strings"],
    ["Auditability", "Field-level confidence + bounding box link", "Manual side-by-side PDF check"],
  ],
};

const faq: ServicePageData["faq"] = {
  eyebrow: "QUESTIONS",
  heading: "Document intelligence questions.",
  description: "Answers on accuracy, handwritten scans, private hosting, and ERP integration.",
  defaultOpenIndex: 0,
  items: [
    {
      question: "How do you handle complex tables spanning multiple PDF pages?",
      paragraphs: [
        "We use layout-aware document segmentation paired with vision-language models and post-extraction arithmetic checks (e.g., verifying line-item sums match invoice totals).",
      ],
    },
    {
      question: "Can sensitive financial or medical documents stay inside our VPC?",
      paragraphs: [
        "Yes. Pipelines can run inside your AWS, GCP, or Azure environment using private OCR/VLM endpoints with zero external data retention.",
      ],
    },
    {
      question: "What happens when a scanned page is blurry or ambiguous?",
      paragraphs: [
        "Fields below your confidence threshold are automatically flagged and routed to a human-in-the-loop review view with the highlighted PDF region shown side-by-side.",
      ],
    },
  ],
};

const bottomCta: ServicePageData["bottomCta"] = {
  heading: "Ready to automate document extraction at scale?",
  description:
    "Send us a sample of your PDFs, contracts, or forms and we will design a high-accuracy extraction and validation pipeline.",
  primaryCta: { label: "Scope your document pipeline", href: "/contact?topic=document-intelligence" },
  secondaryCta: { label: "Explore Workflow Automation", href: "/ai/workflow-automation" },
};

function renderJsonLine(line: string) {
  const keyMatch = line.match(/^(\s*)"([^"]+)":(.*)$/);
  if (!keyMatch) {
    return <span className="text-slate-300">{line}</span>;
  }
  const [, indent, key, rest] = keyMatch;
  return (
    <>
      <span>{indent}</span>
      <span className="text-sky-300">&quot;{key}&quot;</span>
      <span className="text-slate-400">:</span>
      <span
        className={
          rest.includes('"')
            ? "text-emerald-300"
            : rest.includes("false") || rest.includes("true")
              ? "text-amber-300"
              : "text-violet-300"
        }
      >
        {rest}
      </span>
    </>
  );
}

function DocExtractionPreviewSection() {
  const [docType, setDocType] = useState(DOC_TYPES[0].id);
  const [copied, setCopied] = useState(false);
  const current = DOC_TYPES.find((d) => d.id === docType) ?? DOC_TYPES[0];
  const jsonLines = current.json.split("\n");

  const handleCopy = () => {
    void navigator.clipboard?.writeText(current.json);
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  const guarantees = [
    "Handle unseen vendor layouts without writing coordinate templates.",
    "Verify line-item totals and dates with deterministic schema rules.",
    "Jump straight to the exact PDF page and bounding box for any field.",
  ];

  return (
    <section className="border-b border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
      <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-[0.9fr_1.1fr] items-center gap-12 max-[960px]:grid-cols-1 max-[960px]:gap-8 max-[560px]:w-[calc(100%-32px)]">
        <div>
          <p className="mb-3 font-mono text-[9.5px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
            Live extraction preview
          </p>
          <h2 className="m-0 font-sans text-[clamp(30px,4vw,44px)] font-semibold leading-[1.06] tracking-[-.045em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            Structured JSON out, verified against the source page.
          </h2>
          <p className="mt-4 mb-0 text-[14.5px] leading-[1.7] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            Switch between document types to see how layout-aware vision models
            output strict typed JSON with field-level confidence scores.
          </p>
          <ul className="mt-6 mb-0 divide-y divide-[var(--border-light)] border-y border-[var(--border-light)] p-0 dark:divide-[var(--border-dark)] dark:border-[var(--border-dark)]">
            {guarantees.map((item, index) => (
              <li
                key={item}
                className="flex items-start gap-3 py-3.5 text-[13px] leading-[1.55] text-[var(--text-body)] dark:text-[var(--text-muted-light)]"
              >
                <span className="mt-0.5 font-mono text-[10px] font-semibold text-[var(--accent)]">
                  0{index + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Interactive Terminal Extraction Card */}
        <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0d1017] shadow-[0_24px_60px_-20px_rgba(15,23,42,0.38)]">
          {/* Terminal Window Chrome */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#151923] px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-2 font-mono text-[10.5px] font-semibold tracking-wider text-slate-400">
                doc-intel-cli — zsh
              </span>
            </div>
            <div className="flex items-center gap-1">
              {DOC_TYPES.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDocType(d.id)}
                  className={`cursor-pointer rounded-md px-2.5 py-1 font-mono text-[10px] font-semibold transition-colors ${
                    docType === d.id
                      ? "bg-[var(--accent)] text-white"
                      : "text-slate-400 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {d.label}
                </button>
              ))}
              <button
                type="button"
                onClick={handleCopy}
                className="ml-1 cursor-pointer rounded-md border border-white/10 bg-white/5 px-2 py-1 font-mono text-[10px] font-semibold text-slate-300 transition-colors hover:bg-white/15 hover:text-white"
              >
                {copied ? "Copied ✓" : "Copy"}
              </button>
            </div>
          </div>

          {/* Terminal Body */}
          <div className="space-y-3 p-5 font-mono text-[11.5px]">
            <div className="flex flex-wrap items-center justify-between gap-2 text-slate-300">
              <span>
                <span className="text-[var(--accent)]">$</span> parse --file{" "}
                <span className="text-white">&quot;{current.source}&quot;</span>
              </span>
              <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300">
                Confidence {current.confidence}
              </span>
            </div>

            <div className="space-y-1 text-[10.5px] text-slate-400">
              <div>
                <span className="text-slate-500">[1/2]</span> Layout OCR &amp; table segmentation...{" "}
                <span className="text-emerald-400">ok (410ms)</span>
              </div>
              <div>
                <span className="text-slate-500">[2/2]</span> Zod schema + subtotal cross-check...{" "}
                <span className="text-emerald-400">passed</span>
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#080a0f] p-4 leading-[1.68]">
              {jsonLines.map((line, i) => (
                <div key={`${current.id}-${i}`} className="flex gap-4">
                  <span className="w-4 shrink-0 select-none text-right text-[10.5px] text-slate-600">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="whitespace-pre">{renderJsonLine(line)}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-white/10 pt-2.5 text-[10.5px] text-slate-400">
              <span>✓ Schema validated · Math cross-check passed</span>
              <span className="text-slate-500">0ms drift</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DocArchitectureSection() {
  return (
    <section className="border-b border-[var(--border-light)] bg-[#fafafa] py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] max-[560px]:py-14">
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <div className="mx-auto max-w-[660px] text-center">
          <p className="mb-2.5 font-mono text-[10px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
            EXTRACTION ARCHITECTURE
          </p>
          <h2 className="m-0 font-sans text-[clamp(28px,3.6vw,42px)] font-bold leading-[1.08] tracking-[-.04em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            Built for multi-page PDFs, tables, and messy scans.
          </h2>
          <p className="mt-3 mb-0 text-[14px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            Template-based OCR breaks every time a vendor changes their invoice
            layout. We combine layout-aware vision parsing with deterministic
            validation.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-4 gap-5 max-[960px]:grid-cols-2 max-[520px]:grid-cols-1">
          {EXTRACTION_COLUMNS.map((item) => (
            <div
              key={item.step}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border-light)] border-t-[3px] border-t-[var(--accent)] bg-white p-6 shadow-2xs dark:border-[var(--border-dark)] dark:border-t-[var(--accent)] dark:bg-[var(--surface-dark)]"
            >
              <div>
                <span className="inline-block rounded-md bg-[#fff1f1] px-2.5 py-1 font-mono text-[10px] font-bold text-[var(--accent)] dark:bg-[var(--accent)]/15">
                  STAGE {item.step}
                </span>
                <h3 className="mt-4 mb-2 font-sans text-[17.5px] font-semibold leading-[1.25] text-[var(--text-heading)] dark:text-[var(--text-light)]">
                  {item.title}
                </h3>
                <p className="m-0 text-[13.5px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                  {item.description}
                </p>
              </div>
              <div className="mt-5 border-t border-[var(--border-light)] pt-3 font-mono text-[10.5px] font-semibold text-[var(--text-muted)] dark:border-[var(--border-dark)]">
                {item.badge}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function DocumentIntelligencePageSections() {
  return (
    <>
      <DocIntelHeroSection />
      <ServiceStatsBar stats={stats} />
      <DocExtractionPreviewSection />
      <DocArchitectureSection />
      <ComparisonTableSection data={comparison} />
      <FaqAccordionSection faq={faq} variant="numbered" />
      <BottomCtaSection bottomCta={bottomCta} />
    </>
  );
}
