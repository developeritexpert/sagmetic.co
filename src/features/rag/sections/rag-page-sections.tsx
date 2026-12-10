import Link from "next/link";
import { EngineeringPipeline } from "@/components/services/engineering-pipeline";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import {
  GridCardsSection,
  NumberedStandardsSection,
  ProcessCardsSection,
} from "@/components/services/extra-sections";
import type {
  GridCardsSectionData,
  NumberedStandardsSectionData,
  PipelineStep,
  ProcessCardsSectionData,
  ServicePageData,
} from "@/components/services/service-page.types";

const hero = {
  badge: "RAG Development",
  title: {
    first: "Answers built from",
    second: "your own knowledge.",
  },
  description:
    "Connect your organization’s knowledge to language models with a retrieval system built for real content, real permissions, and answers your team can verify.",
  primaryCta: { label: "Plan a RAG system", href: "/contact?topic=ai" },
  secondaryCta: { label: "How retrieval works", href: "#rag-pipeline" },
  highlights: [
    "Relevant context from approved sources",
    "Access controls preserved",
    "Results tested against your use case",
  ],
};

const pipeline: PipelineStep[] = [
  { label: "Ingest & normalize", tone: "default" },
  { label: "Split & embed", tone: "teal" },
  { label: "Retrieve & rerank", tone: "accent", highlighted: true },
  { label: "Generate with evidence", tone: "emerald" },
];

const capabilities: GridCardsSectionData = {
  eyebrow: "The retrieval stack",
  heading: "Build the pieces your corpus actually needs.",
  description:
    "From messy source files to ranked context, every stage affects whether a model can find the right evidence.",
  items: [
    {
      title: "Document parsing",
      description:
        "Extract usable text and structure from documents, tables, scanned files, and other source formats.",
    },
    {
      title: "Chunking and metadata",
      description:
        "Split content around meaning, not arbitrary character counts, and carry useful metadata into search.",
    },
    {
      title: "Embeddings and indexes",
      description:
        "Choose embedding models and vector storage based on retrieval quality, scale, and your existing stack.",
    },
    {
      title: "Hybrid retrieval",
      description:
        "Combine semantic and keyword matching when exact terms, identifiers, or names matter to the query.",
    },
    {
      title: "Reranking",
      description:
        "Re-score candidate passages so the strongest supporting material reaches the model context window.",
    },
    {
      title: "Citations and evaluation",
      description:
        "Connect generated responses to their sources and evaluate retrieval relevance and answer faithfulness.",
    },
  ],
};

const standards: NumberedStandardsSectionData = {
  eyebrow: "Built for trustworthy answers",
  heading: "Make every retrieval decision explainable.",
  description:
    "We shape the retrieval pipeline around source quality, user permissions, and evidence—not just similarity scores.",
  items: [
    {
      number: "01",
      title: "Preserve the source structure",
      description:
        "Keep headings, sections, identifiers, and metadata that help retrieval return useful context rather than arbitrary text fragments.",
      bullets: [
        "Choose chunk boundaries for the document type",
        "Track source, version, and update metadata",
      ],
    },
    {
      number: "02",
      title: "Retrieve for the user's task",
      description:
        "Use the right combination of query handling, filters, semantic or lexical search, and reranking for your content.",
      bullets: [
        "Apply access filters before context reaches the model",
        "Tune relevance using real queries and expected sources",
      ],
    },
    {
      number: "03",
      title: "Ground responses in evidence",
      description:
        "Give the model focused context and a clear way to respond when the sources do not support an answer.",
      bullets: [
        "Include citations that lead back to the original source",
        "Avoid confident answers when evidence is insufficient",
      ],
    },
    {
      number: "04",
      title: "Evaluate the full pipeline",
      description:
        "Test retrieval and generation together so a change to indexing, search, or prompting can be checked against the same quality bar.",
      bullets: [
        "Measure relevance and answer faithfulness",
        "Track latency and operating cost alongside quality",
      ],
    },
  ],
};

const process: ProcessCardsSectionData = {
  eyebrow: "How we work",
  heading: "Move from sample questions to a dependable system.",
  steps: [
    {
      number: "01",
      title: "Map the knowledge",
      timing: "DISCOVERY",
      description:
        "Identify trusted sources, content owners, user groups, freshness needs, and the questions the system should answer.",
    },
    {
      number: "02",
      title: "Build a baseline",
      timing: "PROTOTYPE",
      description:
        "Prepare representative documents and queries, then test retrieval approaches against expected source material.",
    },
    {
      number: "03",
      title: "Integrate and validate",
      timing: "IMPLEMENTATION",
      description:
        "Connect permissions, citations, model responses, and evaluation into the product workflow.",
    },
    {
      number: "04",
      title: "Monitor and improve",
      timing: "OPERATIONS",
      description:
        "Use feedback and evaluation results to maintain indexes and improve the pipeline as content and needs change.",
    },
  ],
};

const faq: ServicePageData["faq"] = {
  eyebrow: "RAG questions",
  heading: "Common questions about retrieval systems.",
  description:
    "A few practical considerations when connecting an LLM to your organization’s knowledge.",
  defaultOpenIndex: null,
  items: [
    {
      question: "When should we use RAG instead of fine-tuning?",
      paragraphs: [
        "RAG is often a good fit when answers need current or source-linked information. Fine-tuning changes model behavior or style; it is not a substitute for a permission-aware, regularly updated knowledge source. The best option depends on the use case and evaluation results.",
      ],
    },
    {
      question: "Can users only retrieve information they are allowed to see?",
      paragraphs: [
        "Yes, when access controls are part of the retrieval design. We map source permissions and user identity so restricted content is filtered before it is provided to a model.",
      ],
    },
    {
      question: "How do you keep indexed content up to date?",
      paragraphs: [
        "We define ingestion and refresh behavior around the source systems—such as scheduled syncs, event-driven updates, or explicit re-indexing—and track versions so changes can be observed and corrected.",
      ],
    },
    {
      question: "Will the model always answer with a citation?",
      paragraphs: [
        "The system can provide citations tied to retrieved sources and be evaluated for evidence use. We also design for cases where the available sources are incomplete, so the system can say when it cannot support an answer.",
      ],
    },
    {
      question: "Can we use our existing model and infrastructure?",
      paragraphs: [
        "Usually. Retrieval components can be designed to work with your chosen model provider, private deployment, data platform, and application environment.",
      ],
    },
  ],
};

function RagHeroSection() {
  return (
    <section
      aria-labelledby="rag-heading"
      className="relative isolate overflow-hidden border-b border-[var(--border-light)] bg-[#f0f1ff] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(73,66,201,.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(73,66,201,.055)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_72%_at_50%_0%,rgba(73,66,201,.12),transparent_72%)]"
      />
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-50 dark:opacity-30"
        viewBox="0 0 1440 560"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <path
          d="M-40 390C130 330 210 430 360 380S585 275 730 325s214 106 357 44 227-129 397-55"
          stroke="var(--tone-4942c9)"
          strokeOpacity=".22"
          strokeWidth="1.5"
        />
        <path
          d="M-35 435C135 375 230 475 375 425s216-103 359-53 211 107 357 45 226-129 392-55"
          stroke="var(--tone-4942c9)"
          strokeOpacity=".12"
          strokeWidth="1"
        />
        <circle cx="360" cy="380" r="4" fill="var(--tone-4942c9)" fillOpacity=".42" />
        <circle cx="730" cy="325" r="5" fill="var(--tone-4942c9)" fillOpacity=".55" />
        <circle cx="1087" cy="369" r="4" fill="var(--tone-4942c9)" fillOpacity=".4" />
      </svg>
      <div className="relative mx-auto flex min-h-[520px] w-[min(1160px,calc(100%-48px))] flex-col items-center justify-center py-20 text-center max-[560px]:min-h-[500px] max-[560px]:w-[calc(100%-32px)] max-[560px]:py-16">
        <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border-light)] bg-white/80 px-3 py-1 font-mono text-[9px] font-semibold tracking-[.14em] text-[var(--text-muted)] uppercase dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-muted-light)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
          {hero.badge}
        </p>
        <h1
          className="m-0 max-w-[920px] font-sans text-[clamp(44px,7vw,82px)] font-semibold leading-[.99] tracking-[-.055em] text-[var(--text-hero)] dark:text-[var(--text-light-hero)]"
          id="rag-heading"
        >
          {hero.title.first}
          <br />
          <span className="text-[var(--tone-4942c9)]">{hero.title.second}</span>
        </h1>
        <p className="mt-6 mb-0 max-w-[680px] text-[15px] leading-[1.7] text-[var(--text-body)] dark:text-[var(--text-light-muted)] max-[560px]:text-[13px]">
          {hero.description}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            className="inline-flex min-h-11 items-center gap-2 rounded-[5px] bg-[var(--accent)] px-5 text-[12px] font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
            href={hero.primaryCta.href}
          >
            {hero.primaryCta.label} <span aria-hidden="true">→</span>
          </Link>
          <Link
            className="inline-flex min-h-11 items-center rounded-[5px] border border-[var(--border-light)] bg-white/80 px-5 text-[12px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-white dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-light)]"
            href={hero.secondaryCta.href}
          >
            {hero.secondaryCta.label}
          </Link>
        </div>
        <ul className="mt-8 mb-0 flex flex-wrap justify-center gap-x-6 gap-y-2 p-0 text-[10px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
          {hero.highlights.map((item) => (
            <li className="flex items-center gap-1.5" key={item}>
              <span className="text-[var(--accent)]" aria-hidden="true">✓</span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function RagProblemSection() {
  const challenges = [
    "Tables, scans, and complex files need structure-aware extraction.",
    "Content changes over time, so indexes need a reliable refresh path.",
    "Different users must retrieve only the sources they are allowed to see.",
  ];

  return (
    <section className="border-b border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
      <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-[.9fr_1.1fr] items-start gap-14 max-[900px]:grid-cols-1 max-[900px]:gap-7 max-[560px]:w-[calc(100%-32px)]">
        <div>
          <p className="mb-3 font-mono text-[9px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
            Beyond the demo
          </p>
          <h2 className="m-0 font-sans text-[clamp(30px,4vw,48px)] font-semibold leading-[1.06] tracking-[-.045em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            Your knowledge base is messier than a demo dataset.
          </h2>
        </div>
        <div>
          <p className="m-0 text-[15px] leading-[1.7] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            Production retrieval has to make sense of the documents and systems
            your team actually uses. A plausible answer is not enough if it
            comes from stale context, misses an important table, or exposes
            material to the wrong person.
          </p>
          <ul className="mt-6 mb-0 divide-y divide-[var(--border-light)] border-y border-[var(--border-light)] p-0 dark:divide-[var(--border-dark)] dark:border-[var(--border-dark)]">
            {challenges.map((challenge, index) => (
              <li className="grid grid-cols-[32px_1fr] gap-3 py-4 text-[12px] leading-[1.6] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]" key={challenge}>
                <span className="font-mono text-[9px] font-semibold text-[var(--accent)]">0{index + 1}</span>
                <span>{challenge}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function RagPipelineSection() {
  return (
    <section
      className="border-y border-[var(--border-light)] bg-[var(--surface-hero)]/45 py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] max-[560px]:py-12"
      id="rag-pipeline"
    >
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <div className="max-w-[620px]">
          <p className="mb-2 font-mono text-[9px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
            How retrieval works
          </p>
          <h2 className="m-0 font-sans text-[clamp(27px,3.2vw,38px)] font-semibold leading-[1.12] tracking-[-.04em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            Build a reliable path from source to answer.
          </h2>
          <p className="mt-3 mb-0 text-[13px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            Prepare knowledge for search, find the best supporting passages,
            then return a response that makes its evidence visible.
          </p>
        </div>
        <EngineeringPipeline steps={pipeline} />
      </div>
    </section>
  );
}

function ProjectCtaSection() {
  return (
    <section className="border-t border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
      <div className="mx-auto flex w-[min(1160px,calc(100%-48px))] items-center justify-between gap-8 rounded-xl border border-[var(--border-light)] bg-[var(--surface-hero)]/55 p-8 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] max-[700px]:flex-col max-[700px]:items-start max-[560px]:w-[calc(100%-32px)] max-[560px]:p-5">
        <div className="max-w-[650px]">
          <p className="mb-2 font-mono text-[9px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
            Start with your data
          </p>
          <h2 className="m-0 font-sans text-[clamp(26px,3vw,36px)] font-semibold leading-[1.12] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            Turn trusted knowledge into useful answers.
          </h2>
          <p className="mt-3 mb-0 text-[12px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            Tell us what sources you need to connect and what a good answer
            should look like. We&apos;ll help scope a measurable first release.
          </p>
          <Link
            className="mt-4 inline-flex text-[11px] font-semibold text-[var(--accent)] hover:underline"
            href="/ai/private-llm"
          >
            Need a private model deployment? <span className="ml-1" aria-hidden="true">→</span>
          </Link>
        </div>
        <Link
          className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-[5px] bg-[var(--accent)] px-5 text-[12px] font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
          href="/contact?topic=ai"
        >
          Talk to an AI engineer <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}

export function RagPageSections() {
  return (
    <>
      <RagHeroSection />
      <RagProblemSection />
      <GridCardsSection data={capabilities} />
      <RagPipelineSection />
      <NumberedStandardsSection data={standards} />
      <ProcessCardsSection data={process} />
      <FaqAccordionSection faq={faq} />
      <ProjectCtaSection />
    </>
  );
}
