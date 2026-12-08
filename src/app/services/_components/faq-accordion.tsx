"use client";

import { useState } from "react";
import type { ServicePageData } from "../service-page.types";

export function FaqAccordionSection({ faq }: { faq: ServicePageData["faq"] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(
    faq.defaultOpenIndex !== undefined ? faq.defaultOpenIndex : 0,
  );

  return (
    <section className="mx-auto w-[min(1160px,calc(100%-48px))] py-16 max-[560px]:w-[calc(100%-32px)] max-[560px]:py-12">
      <div className="max-w-[540px]">
        <span className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
          {faq.eyebrow}
        </span>
        <h2 className="mt-2.5 mb-2 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
          {faq.heading}
        </h2>
        <p className="m-0 text-[13px] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
          {faq.description}
        </p>
      </div>

      <div className="mt-9 divide-y divide-[var(--border-light)] border-y border-[var(--border-light)] dark:divide-[var(--border-dark)] dark:border-[var(--border-dark)]">
        {faq.items.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={item.question}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left"
              >
                <span
                  className={`font-sans text-[12.5px] font-semibold tracking-[-.01em] transition-colors ${
                    isOpen
                      ? "text-[var(--accent)] dark:text-[var(--accent-soft)]"
                      : "text-[var(--text-primary)] hover:text-[var(--accent)] dark:text-[var(--text-light)]"
                  }`}
                >
                  {item.question}
                </span>
                <span
                  className="shrink-0 font-mono text-sm text-[var(--text-muted)] dark:text-[var(--text-muted-light)]"
                  aria-hidden="true"
                >
                  {isOpen ? "×" : "+"}
                </span>
              </button>
              {isOpen ? (
                <div className="max-w-[680px] space-y-3 pb-5 text-[11.5px] leading-[1.65] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                  {item.paragraphs.map((paragraph, pIndex) => (
                    <p className="m-0" key={pIndex}>
                      {paragraph}
                    </p>
                  ))}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}
