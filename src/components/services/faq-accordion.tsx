"use client";

import Link from "next/link";
import { useState } from "react";
import type { ServicePageData } from "./service-page.types";

export type FaqVariant = "default" | "split" | "cards" | "numbered";

export function FaqAccordionSection({
  faq,
  variant = "default",
}: {
  faq: ServicePageData["faq"];
  variant?: FaqVariant;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(
    faq.defaultOpenIndex !== undefined ? faq.defaultOpenIndex : 0,
  );

  if (variant === "split") {
    return (
      <section className="mx-auto w-[min(1160px,calc(100%-48px))] py-16 max-[560px]:w-[calc(100%-32px)] max-[560px]:py-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div className="lg:sticky lg:top-24">
            <span className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase">
              {faq.eyebrow}
            </span>
            <h2 className="mt-2.5 mb-3 font-sans text-[clamp(26px,3vw,36px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              {faq.heading}
            </h2>
            <p className="m-0 text-[13.5px] leading-[1.6] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              {faq.description}
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-lg border border-[var(--border-light)] bg-[var(--surface-hover)] px-4 py-2 font-mono text-[11px] font-semibold text-[var(--text-heading)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-light)]"
            >
              Ask a specific question →
            </Link>
          </div>

          <div className="flex flex-col gap-3">
            {faq.items.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={item.question}
                  className={`rounded-xl border transition-all ${
                    isOpen
                      ? "border-[var(--accent)] bg-white shadow-[0_12px_28px_-18px_rgba(15,23,42,0.18)] dark:bg-[var(--surface-raised-dark)]"
                      : "border-[var(--border-light)] bg-[var(--surface-hover)]/45 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]/50"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-sans text-[13.5px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                      {item.question}
                    </span>
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-xs transition-colors ${
                        isOpen
                          ? "bg-[var(--accent)] text-white"
                          : "border border-[var(--border-light)] bg-white text-[var(--text-muted)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]"
                      }`}
                      aria-hidden="true"
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen ? (
                    <div className="space-y-2.5 border-t border-[var(--border-light)] px-5 py-4 text-[12.5px] leading-[1.65] text-[var(--text-body)] dark:border-[var(--border-dark)] dark:text-[var(--text-muted-light)]">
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
        </div>
      </section>
    );
  }

  if (variant === "cards") {
    return (
      <section className="border-t border-[var(--border-light)] bg-[var(--surface-hover)]/35 py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="max-w-[560px]">
            <span className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase">
              {faq.eyebrow}
            </span>
            <h2 className="mt-2.5 mb-2 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              {faq.heading}
            </h2>
            <p className="m-0 text-[13.5px] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              {faq.description}
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-4 md:grid-cols-3">
            {faq.items.map((item, index) => (
              <div
                key={item.question}
                className="flex flex-col justify-between rounded-xl border border-[var(--border-light)] bg-white p-5 shadow-2xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]"
              >
                <div>
                  <span className="inline-block rounded-md border border-[var(--border-light)] bg-[var(--surface-hover)] px-2 py-0.5 font-mono text-[10px] font-bold text-[var(--accent)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
                    Q0{index + 1}
                  </span>
                  <h3 className="mt-3 mb-2.5 font-sans text-[14.5px] font-semibold leading-snug text-[var(--text-heading)] dark:text-[var(--text-light)]">
                    {item.question}
                  </h3>
                  <div className="space-y-2 text-[12.5px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                    {item.paragraphs.map((paragraph, pIndex) => (
                      <p className="m-0" key={pIndex}>
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (variant === "numbered") {
    return (
      <section className="mx-auto w-[min(1160px,calc(100%-48px))] py-16 max-[560px]:w-[calc(100%-32px)] max-[560px]:py-12">
        <div className="mx-auto max-w-[640px] text-center">
          <span className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase">
            {faq.eyebrow}
          </span>
          <h2 className="mt-2.5 mb-2 font-sans text-[clamp(26px,3vw,36px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            {faq.heading}
          </h2>
          <p className="m-0 text-[13.5px] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            {faq.description}
          </p>
        </div>

        <div className="mx-auto mt-9 flex max-w-[820px] flex-col gap-3">
          {faq.items.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.question}
                className={`overflow-hidden rounded-xl border-l-[3px] border bg-white transition-all dark:bg-[var(--surface-raised-dark)] ${
                  isOpen
                    ? "border-[var(--border-light)] border-l-[var(--accent)] shadow-[0_10px_24px_-16px_rgba(15,23,42,0.16)] dark:border-[var(--border-dark)] dark:border-l-[var(--accent)]"
                    : "border-[var(--border-light)] border-l-slate-300 dark:border-[var(--border-dark)] dark:border-l-slate-700"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="font-mono text-[11px] font-bold text-[var(--accent)]">
                      0{index + 1}
                    </span>
                    <span className="font-sans text-[13.5px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                      {item.question}
                    </span>
                  </div>
                  <span
                    className="shrink-0 font-mono text-xs text-[var(--text-muted)] dark:text-[var(--text-muted-light)]"
                    aria-hidden="true"
                  >
                    {isOpen ? "Hide" : "Read"}
                  </span>
                </button>
                {isOpen ? (
                  <div className="space-y-2.5 px-5 pb-4 pl-12 text-[12.5px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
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
