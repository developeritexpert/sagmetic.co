"use client";

import { useState } from "react";

const OPENAI_FAQS = [
  {
    question: "How do you prevent hallucinations in production workflows?",
    answer:
      "We combine grounded hybrid retrieval (RAG), strict JSON schema enforcement, citation verification passes, and automated golden-dataset regression tests running on every pull request.",
  },
  {
    question: "Do we own 100% of the code, prompts, and evaluation suites?",
    answer:
      "Yes. Everything we build—infrastructure code, prompt templates, eval datasets, and deployment scripts—is committed directly to your organization's repositories with full IP transfer.",
  },
  {
    question: "How do you handle data privacy and enterprise compliance?",
    answer:
      "We deploy using zero-data-retention API agreements (OpenAI Enterprise / Azure OpenAI), implement pre-egress PII redaction, and keep vector indices inside your VPC.",
  },
  {
    question: "Can you optimize token costs and latency on an existing AI app?",
    answer:
      "Absolutely. Through prompt compression, semantic caching, and intelligent model routing (using smaller models for classification and flagship models for reasoning), we regularly cut inference spend by 40–65%.",
  },
];

export function OpenAiFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="border-b border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-14">
      <div className="mx-auto w-[min(900px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <div className="mb-8">
          <p className="mb-2 font-mono text-[10px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
            QUESTIONS
          </p>
          <h2 className="m-0 font-sans text-[clamp(28px,3.6vw,40px)] font-bold leading-[1.1] tracking-[-.04em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            OpenAI engineering questions.
          </h2>
        </div>

        <div className="divide-y divide-[var(--border-light)] border-y border-[var(--border-light)] dark:divide-[var(--border-dark)] dark:border-[var(--border-dark)]">
          {OPENAI_FAQS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="group flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="font-sans text-[16px] font-semibold text-[var(--text-heading)] transition-colors group-hover:text-[var(--accent)] dark:text-[var(--text-light)] sm:text-[18px]">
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
