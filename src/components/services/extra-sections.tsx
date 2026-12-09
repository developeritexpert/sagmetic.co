import Image from "next/image";
import Link from "next/link";
import { FeaturedProjectsDeck } from "./featured-projects-deck";
import type {
  FeaturedProjectsSectionData,
  GridCardsSectionData,
  NumberedStandardsSectionData,
  ProcessCardsSectionData,
  TableSectionData,
  TestimonialsSectionData,
  TextGridSectionData,
} from "./service-page.types";

export function GridCardsSection({ data }: { data: GridCardsSectionData }) {
  return (
    <section className="border-t border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
      <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-[0.78fr_1.22fr] items-start gap-12 max-[960px]:grid-cols-1 max-[960px]:gap-8 max-[560px]:w-[calc(100%-32px)]">
        <div className="lg:sticky lg:top-24">
          <span className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase">
            {data.eyebrow}
          </span>
          <h2 className="mt-2.5 mb-3 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.14] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            {data.heading}
          </h2>
          <div
            aria-hidden="true"
            className="mb-4 h-[2px] w-10 rounded-full bg-[var(--accent)]/80"
          />
          {data.description ? (
            <p className="m-0 text-[13.5px] leading-[1.7] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              {data.description}
            </p>
          ) : null}
          {data.footnote ? (
            <p className="mt-6 mb-0 rounded-lg border border-[var(--border-light)] bg-[#fafafa] p-4 text-[11.5px] leading-[1.65] text-[var(--text-muted)] dark:border-[var(--border-dark)] dark:bg-white/[0.03] dark:text-[var(--text-muted-light)]">
              {data.footnote}
            </p>
          ) : null}
        </div>

        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-[var(--border-light)] bg-[var(--border-light)] shadow-xs max-[640px]:grid-cols-1 dark:border-[var(--border-dark)] dark:bg-[var(--border-dark)]">
          {data.items.map((item, index) => {
            const number = String(index + 1).padStart(2, "0");
            const content = (
              <>
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 h-[2px] w-0 bg-[var(--accent)] transition-all duration-300 group-hover:w-full"
                />
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-md border border-[var(--accent)]/20 bg-[var(--accent)]/[0.06] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent)]">
                    {number}
                  </span>
                  {item.href ? (
                    <span
                      aria-hidden="true"
                      className="font-sans text-[13px] text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--accent)]"
                    >
                      ↗
                    </span>
                  ) : (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[var(--border-light)] transition-colors group-hover:bg-[var(--accent)] dark:bg-[var(--border-dark)]"
                    />
                  )}
                </div>
                <h3 className="mt-3.5 m-0 font-sans text-[15px] font-semibold leading-[1.35] tracking-[-.015em] text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)] dark:text-[var(--text-light)] dark:group-hover:text-[var(--accent-soft)]">
                  {item.title}
                </h3>
                <p className="mt-2 mb-0 text-[12.5px] leading-[1.65] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                  {item.description}
                </p>
                {item.linkLabel ? (
                  <span className="mt-4 inline-flex items-center gap-1.5 font-sans text-[12px] font-semibold text-[var(--text-primary)] underline decoration-[var(--border-light)] underline-offset-4 group-hover:text-[var(--accent)] dark:text-[var(--text-light-muted)]">
                    {item.linkLabel} →
                  </span>
                ) : null}
              </>
            );

            return item.href ? (
              <Link
                key={item.title}
                href={item.href}
                className="group relative flex flex-col bg-white p-6 transition-colors duration-200 hover:bg-[#fafafa] dark:bg-[var(--surface-dark)] dark:hover:bg-white/[0.03]"
              >
                {content}
              </Link>
            ) : (
              <div
                key={item.title}
                className="group relative flex flex-col bg-white p-6 transition-colors duration-200 hover:bg-[#fafafa] dark:bg-[var(--surface-dark)] dark:hover:bg-white/[0.03]"
              >
                {content}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function NumberedStandardsSection({ data }: { data: NumberedStandardsSectionData }) {
  return (
    <section className="border-t border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <div className="max-w-[540px]">
          <span className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
            {data.eyebrow}
          </span>
          <h2 className="mt-2.5 mb-3 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            {data.heading}
          </h2>
          <p className="m-0 text-[13px] leading-[1.6] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            {data.description}
          </p>
        </div>

        <div className="mt-10 divide-y divide-[var(--border-light)] border-t border-[var(--border-light)] dark:divide-[var(--border-dark)] dark:border-[var(--border-dark)]">
          {data.items.map((item) => (
            <div
              key={item.number}
              className="grid grid-cols-[1fr_1.45fr] gap-8 py-8 max-[820px]:grid-cols-1 max-[820px]:gap-4"
            >
              <div className="flex items-start gap-3">
                <span className="inline-flex h-5 w-6 shrink-0 items-center justify-center rounded-[3px] border border-[var(--accent)]/30 bg-[var(--accent)]/8 font-mono text-[9px] font-semibold text-[var(--accent)] dark:text-[var(--accent-soft)]">
                  {item.number}
                </span>
                <h3 className="m-0 font-sans text-[17px] font-semibold tracking-[-.02em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
                  {item.title}
                </h3>
              </div>

              <div>
                <p className="m-0 text-[12.5px] leading-[1.6] text-[var(--text-body)] dark:text-[var(--text-light-muted)]">
                  {item.description}
                </p>
                <ul className="mt-4 mb-0 space-y-2 p-0 text-[11.5px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                  {item.bullets.map((bullet) => (
                    <li className="flex items-start gap-2" key={bullet}>
                      <span className="mt-0.5 text-[var(--accent)]" aria-hidden="true">✓</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProcessCardsSection({ data }: { data: ProcessCardsSectionData }) {
  return (
    <section className="border-t border-[var(--border-light)] bg-[var(--surface-hero)]/45 py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <span className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
          {data.eyebrow}
        </span>
        <h2 className="mt-2.5 mb-0 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
          {data.heading}
        </h2>

        <div className="mt-10 grid grid-cols-5 gap-8 max-[960px]:grid-cols-2 max-[560px]:grid-cols-1">
          {data.steps.map((step) => (
            <div
              className="border-t-2 border-[var(--border-light)] pt-5 dark:border-[var(--border-dark)]"
              key={step.number}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-semibold text-[var(--accent)]">
                  {step.number}
                </span>
                <span className="font-mono text-[9px] font-semibold tracking-[.1em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
                  {step.timing}
                </span>
              </div>
              <h3 className="mt-3 mb-0 font-sans text-[15px] font-semibold text-[var(--text-primary)] dark:text-[var(--text-light)]">
                {step.title}
              </h3>
              <p className="mt-2 mb-0 text-[12px] leading-[1.65] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ComparisonTableSection({ data }: { data: TableSectionData }) {
  return (
    <section className="border-t border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <div className="max-w-[600px]">
          <span className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase">
            {data.eyebrow}
          </span>
          <h2 className="mt-2.5 mb-3 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            {data.heading}
          </h2>
          {data.description ? (
            <p className="m-0 text-[13.5px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              {data.description}
            </p>
          ) : null}
        </div>

        <div className="mt-10 overflow-hidden rounded-xl border border-[var(--border-light)] bg-white shadow-xs dark:border-[var(--border-dark)] dark:bg-white/[0.02]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[var(--border-light)] bg-[#fafafa] font-mono text-[9.5px] font-semibold tracking-[.14em] text-[var(--text-muted)] uppercase dark:border-[var(--border-dark)] dark:bg-white/[0.03] dark:text-[var(--text-muted-light)]">
                  {data.headers.map((header, headerIdx) => (
                    <th
                      className={`py-3.5 font-semibold ${
                        headerIdx === 0
                          ? "pl-6 pr-4"
                          : headerIdx === data.headers.length - 1
                            ? "pl-4 pr-6"
                            : "px-4"
                      }`}
                      key={header}
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-light)] text-[12.5px] dark:divide-[var(--border-dark)]">
                {data.rows.map((row, rowIdx) => (
                  <tr
                    key={row[0]}
                    className="group transition-colors duration-150 hover:bg-[#fafafa] dark:hover:bg-white/[0.03]"
                  >
                    {row.map((cell, index) => {
                      const isFirst = index === 0;
                      const isLast = index === row.length - 1;
                      const isMonoCol = data.headers.length >= 4 && index === 2;
                      const isPositive =
                        isMonoCol && cell.trim().toLowerCase().startsWith("yes");

                      return (
                        <td
                          key={`${row[0]}-${index}`}
                          className={`py-4 align-top ${
                            isFirst
                              ? "pl-6 pr-4 font-semibold text-[var(--text-primary)] dark:text-[var(--text-light)]"
                              : isLast
                                ? "pl-4 pr-6 text-[var(--text-muted)] dark:text-[var(--text-muted-light)]"
                                : "px-4 text-[var(--text-body)] dark:text-[var(--text-light-muted)]"
                          }`}
                        >
                          {isFirst ? (
                            <div className="flex items-center gap-2.5">
                              <span className="font-mono text-[10px] font-semibold text-[var(--accent)] opacity-75">
                                {String(rowIdx + 1).padStart(2, "0")}
                              </span>
                              <span className="text-[13px] transition-colors group-hover:text-[var(--accent)]">
                                {cell}
                              </span>
                            </div>
                          ) : isPositive ? (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/[0.07] px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                              <span
                                aria-hidden="true"
                                className="h-1.5 w-1.5 rounded-full bg-emerald-500"
                              />
                              {cell}
                            </span>
                          ) : isMonoCol ? (
                            <span className="font-mono text-[11.5px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                              {cell}
                            </span>
                          ) : (
                            cell
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {data.footnote ? (
          <p className="mt-5 mb-0 max-w-[680px] text-[11px] leading-[1.6] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
            {data.footnote}
          </p>
        ) : null}

        {data.goDeeperLinks?.length ? (
          <div className="mt-6 flex flex-wrap items-center gap-2.5 text-[11.5px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
            <span className="mr-1 font-mono text-[10px] font-semibold tracking-[.12em] uppercase">
              Go deeper:
            </span>
            {data.goDeeperLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-light)] bg-[#fafafa] px-3 py-1 font-medium text-[var(--text-primary)] transition-all hover:border-[var(--accent)]/40 hover:bg-[var(--accent)]/[0.04] hover:text-[var(--accent)] dark:border-[var(--border-dark)] dark:bg-white/[0.03] dark:text-[var(--text-light)]"
              >
                <span>{link.label}</span>
                <span aria-hidden="true" className="text-[10px] opacity-60">
                  →
                </span>
              </Link>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function FeaturedProjectsSection({ data }: { data: FeaturedProjectsSectionData }) {
  return (
    <section className="border-t border-[var(--border-light)] bg-[var(--surface-hero)]/45 py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <span className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase">
          {data.eyebrow}
        </span>
        <h2 className="mt-2.5 mb-0 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
          {data.heading}
        </h2>

        <FeaturedProjectsDeck data={data} />
      </div>
    </section>
  );
}

export function TestimonialsSection({ data }: { data: TestimonialsSectionData }) {
  return (
    <section className="border-t border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <span className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase">
          {data.eyebrow}
        </span>
        <h2 className="mt-2.5 mb-0 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
          {data.heading}
        </h2>

        <div className="mt-10 grid grid-cols-3 gap-6 max-[900px]:grid-cols-1">
          {data.items.map((item) => (
            <Link
              key={item.author}
              href={item.href ?? "/portfolio"}
              className="group relative flex h-[470px] flex-col justify-between overflow-hidden rounded-[12px] border border-[var(--border-light)] bg-[#f7f7f5] transition duration-300 hover:-translate-y-1 hover:border-[var(--accent-soft)] dark:border-[var(--border-dark)] dark:bg-[#111719]"
            >
              {item.imageSrc ? (
                <Image
                  src={item.imageSrc}
                  alt={item.author}
                  fill
                  sizes="(max-width: 900px) 100vw, 33vw"
                  className="z-0 object-cover object-[50%_18%] brightness-[0.88] contrast-[0.96] saturate-[0.9] transition-transform duration-500 group-hover:scale-[1.03]"
                />
              ) : null}

              {/* Progressive 2-stage frosted blur overlay */}
              <div className="ss-blur-overlay" aria-hidden="true" />

              {/* Foreground card content */}
              <div className="relative z-10 flex h-full flex-col justify-between p-7">
                <div>
                  <span className="inline-flex rounded-full bg-white/85 px-2.5 py-1 font-mono text-[9.5px] font-semibold tracking-[.12em] text-[var(--text-primary)] uppercase shadow-xs dark:bg-black/60 dark:text-white/95">
                    {item.company}
                  </span>
                </div>

                <div>
                  <p className="m-0 font-sans text-[30px] font-semibold leading-[1.08] tracking-[-.035em] text-[var(--text-heading)] dark:text-white">
                    {item.metric ?? item.author}
                  </p>
                  <p className="mt-2.5 mb-0 line-clamp-3 text-[13px] leading-[1.55] text-[var(--text-body)] dark:text-white/80">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <div className="mt-4 inline-flex items-center gap-1.5 font-sans text-[12px] font-semibold text-[var(--accent)]">
                    <span>Read their story</span>
                    <svg
                      viewBox="0 0 14 14"
                      fill="none"
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    >
                      <path
                        d="M12.5 6.667H0.833"
                        stroke="currentColor"
                        strokeWidth="1.667"
                        strokeLinecap="round"
                      />
                      <path
                        d="M6.666 12.5L12.5 6.667L6.666 0.833"
                        stroke="currentColor"
                        strokeWidth="1.667"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TextGridSection({ data }: { data: TextGridSectionData }) {
  return (
    <section className="border-t border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <div className="max-w-[600px]">
          <span className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase">
            {data.eyebrow}
          </span>
          <h2 className="mt-2.5 mb-3 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            {data.heading}
          </h2>
          {data.description ? (
            <p className="m-0 text-[13.5px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              {data.description}
            </p>
          ) : null}
        </div>

        <div
          className={`mt-12 grid gap-x-8 gap-y-10 max-[960px]:grid-cols-2 max-[560px]:grid-cols-1 ${
            data.columns === 3 ? "grid-cols-3" : "grid-cols-4"
          }`}
        >
          {data.items.map((item, index) => (
            <div
              key={item.title}
              className="group relative border-t border-[var(--border-light)] pt-5 transition-colors dark:border-[var(--border-dark)]"
            >
              <span
                aria-hidden="true"
                className="absolute top-[-1px] left-0 h-[2px] w-0 bg-[var(--accent)] transition-all duration-300 group-hover:w-12"
              />
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-[10px] font-semibold tracking-[.12em] text-[var(--accent)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[var(--border-light)] transition-colors group-hover:bg-[var(--accent)] dark:bg-[var(--border-dark)]"
                />
              </div>
              <h3 className="m-0 font-sans text-[15px] font-semibold leading-[1.35] tracking-[-.015em] text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)] dark:text-[var(--text-light)]">
                {item.title}
              </h3>
              <p className="mt-2.5 mb-0 text-[12.5px] leading-[1.65] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {data.footnote ? (
          <p className="mt-10 mb-0 max-w-[680px] border-l-2 border-[var(--accent)]/40 pl-3.5 text-[11px] leading-[1.6] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
            {data.footnote}
          </p>
        ) : null}
      </div>
    </section>
  );
}
