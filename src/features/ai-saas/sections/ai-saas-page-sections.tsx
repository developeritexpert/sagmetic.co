import Link from "next/link";
import { ComparisonTableSection } from "@/components/services/extra-sections";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type {
  ServicePageData,
  TableSectionData,
} from "@/components/services/service-page.types";
import { AiSaasHeroSection } from "./ai-saas-hero";
import { AiSaasSolveSection } from "./ai-saas-solve-section";

const saasComparison: TableSectionData = {
  eyebrow: "ARCHITECTURE COMPARISON",
  heading: "AI-native SaaS — or a SaaS with AI features?",
  description:
    "Deliver a different cost structure, different unit economics, and different defensibility.",
  headers: ["Dimension", "AI-native SaaS", "SaaS with AI Add-on"],
  rows: [
    [
      "Core architecture",
      "Built around evals, context & agent loops",
      "Bolted-on chat sidebar over CRUD",
    ],
    [
      "Compute efficiency",
      "Tiered routing + semantic caching",
      "Uncapped frontier API calls per click",
    ],
    [
      "Multi-tenancy",
      "RLS + per-tenant vector & eval isolation",
      "Shared prompt context with manual filters",
    ],
    [
      "Data pipelining",
      "Continuous sync, chunking & citations",
      "Static uploads or manual copy-paste",
    ],
    [
      "User retention",
      "Workflows complete real work end-to-end",
      "Novelty chat that users abandon",
    ],
  ],
};

const engagements = [
  {
    title: "Discovery & Strategy",
    description:
      "Validate unit economics, model routing, tenant isolation boundaries, and evaluation benchmarks before heavy build spend.",
    bullets: ["Architecture & RLS blueprint", "Token cost modeling", "Golden eval design"],
    cta: { label: "Scope Strategy", href: "/contact?topic=ai-saas" },
    featured: false,
  },
  {
    title: "Prototype to MVP Build",
    description:
      "A focused 6–10 week build taking your AI-native SaaS from concept to multi-tenant production with billing, auth, and evals.",
    bullets: ["Multi-tenant SaaS core", "Hybrid RAG + streaming UI", "CI eval & telemetry"],
    cta: { label: "Start Prototype", href: "/contact?topic=ai-saas" },
    featured: true,
  },
  {
    title: "Embedded AI Pod",
    description:
      "Add senior full-stack and AI engineers directly into your sprint rituals to scale throughput, hardening, and enterprise deals.",
    bullets: ["Scale engineering", "Model ops & cost tuning", "Enterprise VPC rollout"],
    cta: { label: "Meet the Team", href: "/dedicated-teams" },
    featured: false,
  },
];

const faq: ServicePageData["faq"] = {
  eyebrow: "QUESTIONS",
  heading: "Common questions.",
  description:
    "Answers on timelines, token unit economics, multi-tenancy, and IP ownership for AI SaaS products.",
  defaultOpenIndex: 1,
  items: [
    {
      question: "What is the typical timeline for an AI-native SaaS build?",
      paragraphs: [
        "Most focused AI-native SaaS MVPs ship their first multi-tenant production release in 6–10 weeks, with working staging builds every two weeks.",
      ],
    },
    {
      question: "How do you manage ongoing inference and compute costs?",
      paragraphs: [
        "We implement semantic caching, prompt compression, per-tenant usage metering, and model routing (using fast small models for classification/extraction and frontier models only where reasoning requires it).",
      ],
    },
    {
      question: "Can we migrate our existing legacy SaaS to AI-native?",
      paragraphs: [
        "Yes. We layer permission-aware RAG, async agent queues, and streaming UI components into your existing Postgres, Next.js, or Python/Node backend without disrupting active customers.",
      ],
    },
    {
      question: "Who owns the prompts, evaluation suites, and training data?",
      paragraphs: [
        "You do, 100%. All application code, prompt templates, eval datasets, and infrastructure live in your repositories and cloud accounts.",
      ],
    },
  ],
};

export function AiSaasPageSections() {
  return (
    <>
      <AiSaasHeroSection />
      <ComparisonTableSection data={saasComparison} />
      <AiSaasSolveSection />

      {/* How we engage on AI SaaS projects */}
      <section
        id="engage"
        className="border-t border-[var(--border-light)] bg-[var(--surface-hover)]/35 py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-14"
      >
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mx-auto max-w-[600px] text-center">
            <h2 className="m-0 font-sans text-[clamp(28px,3.2vw,38px)] font-semibold leading-[1.12] tracking-[-.03em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              How we engage on AI SaaS projects.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {engagements.map((item) => (
              <div
                key={item.title}
                className={`flex flex-col justify-between rounded-2xl border bg-white p-6 dark:bg-[var(--surface-raised-dark)] ${
                  item.featured
                    ? "border-[var(--accent)] shadow-[0_20px_45px_-24px_rgba(220,38,38,0.28)]"
                    : "border-[var(--border-light)] dark:border-[var(--border-dark)]"
                }`}
              >
                <div>
                  <h3 className="m-0 font-sans text-[19px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 mb-5 text-[13px] leading-[1.6] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                    {item.description}
                  </p>
                  <ul className="m-0 list-none space-y-2 p-0 text-[12.5px] font-medium text-[var(--text-heading)] dark:text-[var(--text-light)]">
                    {item.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2">
                        <span className="text-[var(--accent)]">✓</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={item.cta.href}
                  className="mt-6 inline-flex min-h-10 items-center justify-center rounded-md bg-[var(--accent)] px-4 text-[12.5px] font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
                >
                  {item.cta.label}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqAccordionSection faq={faq} variant="default" />

      <BottomCtaSection
        bottomCta={{
          heading: "Tell us what you want to ship.",
          description:
            "Ready to build or exploring architecture? Discuss your AI-native SaaS vision with our principal engineers.",
          primaryCta: { label: "Discuss Your Project", href: "/contact?topic=ai-saas" },
          secondaryCta: { label: "Schedule a Discovery Call", href: "/contact" },
        }}
      />
    </>
  );
}
