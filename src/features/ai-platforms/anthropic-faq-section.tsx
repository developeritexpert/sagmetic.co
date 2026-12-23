"use client";

import { useState } from "react";

const ANTHROPIC_FAQS = [
  {
    question: "How do you guarantee enterprise data privacy with Claude?",
    answer:
      "We deploy through Anthropic Enterprise API, Amazon Bedrock, or Google Vertex AI with zero-data-retention agreements enabled—meaning your proprietary data is never stored for training or shared across tenants.",
  },
  {
    question: "How much can prompt caching reduce our monthly API spend?",
    answer:
      "For agentic loops and long-context RAG applications that reuse system prompts or policy documents, Anthropic prompt caching cuts input token costs by up to 90% and lowers time-to-first-token by up to 85%.",
  },
  {
    question: "Do you build custom MCP (Model Context Protocol) servers?",
    answer:
      "Yes. We design, secure, and host custom MCP servers that connect Claude directly to your internal Postgres databases, CRMs, GitHub repositories, and Slack workspaces with role-based access control.",
  },
  {
    question: "Can you migrate our existing OpenAI GPT stack to Claude?",
    answer:
      "We handle zero-downtime migrations—adapting prompt structures to XML tags, rebuilding tool schemas, and running side-by-side golden eval benchmarks so you only switch traffic once Claude outperforms baseline metrics.",
  },
];

export function AnthropicFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="border-b border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-14">
      <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-1 gap-12 lg:grid-cols-12 max-[560px]:w-[calc(100%-32px)]">
        <div className="lg:col-span-5">
          <p className="mb-2.5 font-mono text-[10px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
            QUESTIONS
          </p>
          <h2 className="m-0 font-sans text-[clamp(28px,3.6vw,40px)] font-bold leading-[1.1] tracking-[-.04em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            Anthropic Claude questions.
          </h2>
          <p className="mt-3 mb-0 max-w-[380px] text-[14px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            Answers on Bedrock/Vertex hosting, prompt caching, MCP servers, and
            OpenAI-to-Claude migrations.
          </p>
        </div>

        <div className="divide-y divide-[var(--border-light)] border-y border-[var(--border-light)] dark:divide-[var(--border-dark)] dark:border-[var(--border-dark)] lg:col-span-7">
          {ANTHROPIC_FAQS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="group flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="font-sans text-[16px] font-medium text-[var(--text-heading)] transition-colors group-hover:text-[var(--accent)] dark:text-[var(--text-light)] sm:text-[18px]">
                    {item.question}
                  </span>
                  <span className="shrink-0 font-mono text-[22px] leading-none text-[var(--accent)]">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <p className="mt-0 mb-0 pb-5 text-[14px] leading-[1.68] text-[var(--text-body)] dark:text-[var(--text-muted-light)] sm:text-[15px]">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
