import Link from "next/link";
import type {
  FeaturedProjectsSectionData,
  GridCardsSectionData,
  NumberedStandardsSectionData,
  ProcessCardsSectionData,
  TableSectionData,
  TestimonialsSectionData,
  TextGridSectionData,
} from "../service-page.types";

export function GridCardsSection({ data }: { data: GridCardsSectionData }) {
  const cols = data.columns ?? 4;
  const remainder = data.items.length % cols;
  const emptyCols = remainder === 0 ? 0 : cols - remainder;
  const gridColsClass =
    cols === 3
      ? "grid-cols-3 max-[900px]:grid-cols-2 max-[560px]:grid-cols-1"
      : "grid-cols-4 max-[960px]:grid-cols-2 max-[560px]:grid-cols-1";

  return (
    <section className="border-t border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <div className="max-w-[560px]">
          <span className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
            {data.eyebrow}
          </span>
          <h2 className="mt-2.5 mb-3 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            {data.heading}
          </h2>
          {data.description ? (
            <p className="m-0 text-[13px] leading-[1.6] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              {data.description}
            </p>
          ) : null}
        </div>

        <div
          className={`mt-8 grid gap-px overflow-hidden rounded-[6px] border border-[var(--border-light)] bg-[var(--border-light)] dark:border-[var(--border-dark)] dark:bg-[var(--border-dark)] ${gridColsClass}`}
        >
          {data.items.map((item) => {
            const content = (
              <>
                <h3 className="m-0 font-sans text-[13px] font-semibold tracking-[-.015em] text-[var(--text-primary)] dark:text-[var(--text-light)]">
                  {item.title}
                </h3>
                <p className="mt-2.5 mb-0 text-[11.5px] leading-[1.65] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                  {item.description}
                </p>
                {item.linkLabel ? (
                  <span className="mt-auto pt-4 font-sans text-[11px] font-medium text-[var(--text-primary)] underline decoration-[var(--border-light)] underline-offset-4 group-hover:text-[var(--accent)] dark:text-[var(--text-light-muted)]">
                    {item.linkLabel}
                  </span>
                ) : null}
              </>
            );

            return item.href ? (
              <Link
                key={item.title}
                href={item.href}
                className="group flex flex-col bg-white p-6 transition-colors hover:bg-[var(--surface-hover)] dark:bg-[var(--surface-raised-dark)] dark:hover:bg-[var(--surface-hover-dark)]"
              >
                {content}
              </Link>
            ) : (
              <div
                key={item.title}
                className="flex flex-col bg-white p-6 dark:bg-[var(--surface-raised-dark)]"
              >
                {content}
              </div>
            );
          })}

          {emptyCols > 0 ? (
            <div
              className="relative min-h-[160px] overflow-hidden bg-[var(--surface-hero)] dark:bg-[var(--surface-raised-dark)] max-[960px]:hidden"
              style={{ gridColumn: `span ${emptyCols} / span ${emptyCols}` }}
              aria-hidden="true"
            >
              {data.fillerVariant === "code" ? (
                <pre className="m-0 h-full overflow-hidden bg-[#121719] p-5 font-mono text-[10px] leading-[1.6] text-emerald-300/60 select-none">
                  {`// Privacy & network telemetry check\nfor event in telemetry.stream() {\n  assert!(declared_labels.contains(&event.field));\n  verify_consent_scope(&event.purpose);\n}`}
                </pre>
              ) : (
                <div className="h-full w-full bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line)_1px,transparent_1px)] bg-[length:32px_32px]" />
              )}
            </div>
          ) : null}
        </div>

        {data.footnote ? (
          <p className="mt-5 mb-0 max-w-[640px] text-[10.5px] leading-[1.6] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
            {data.footnote}
          </p>
        ) : null}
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

        <div className="mt-8 grid grid-cols-5 divide-x divide-[var(--border-light)] overflow-hidden rounded-[6px] border border-[var(--border-light)] bg-white dark:divide-[var(--border-dark)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] max-[960px]:grid-cols-2 max-[960px]:divide-x-0 max-[960px]:divide-y max-[560px]:grid-cols-1">
          {data.steps.map((step) => (
            <div className="p-5" key={step.number}>
              <span className="inline-flex h-5 w-6 items-center justify-center rounded-[3px] border border-[var(--accent)]/30 bg-[var(--accent)]/8 font-mono text-[9px] font-semibold text-[var(--accent)] dark:text-[var(--accent-soft)]">
                {step.number}
              </span>
              <h3 className="mt-4 mb-0.5 font-sans text-[14px] font-semibold text-[var(--text-primary)] dark:text-[var(--text-light)]">
                {step.title}
              </h3>
              <div className="font-mono text-[9px] font-semibold tracking-[.1em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
                {step.timing}
              </div>
              <p className="mt-3 mb-0 text-[11px] leading-[1.6] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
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
    <section className="border-t border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <div className="max-w-[580px]">
          <span className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
            {data.eyebrow}
          </span>
          <h2 className="mt-2.5 mb-3 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            {data.heading}
          </h2>
          {data.description ? (
            <p className="m-0 text-[13px] leading-[1.6] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              {data.description}
            </p>
          ) : null}
        </div>

        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--border-light)] font-mono text-[9px] font-semibold tracking-[.14em] text-[var(--text-muted)] uppercase dark:border-[var(--border-dark)] dark:text-[var(--text-muted-light)]">
                {data.headers.map((header) => (
                  <th className="py-3 pr-4 font-semibold last:pr-0" key={header}>
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-light)] text-[11.5px] dark:divide-[var(--border-dark)]">
              {data.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, index) => (
                    <td
                      key={`${row[0]}-${index}`}
                      className={
                        index === 0
                          ? "py-3.5 pr-4 font-semibold text-[var(--text-primary)] dark:text-[var(--text-light)]"
                          : index === row.length - 1
                            ? "py-3.5 text-[var(--text-muted)] dark:text-[var(--text-muted-light)]"
                            : data.headers.length >= 4 && index === 2
                              ? "py-3.5 pr-4 font-mono text-[11px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]"
                              : "py-3.5 pr-4 text-[var(--text-body)] dark:text-[var(--text-light-muted)]"
                      }
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {data.footnote ? (
          <p className="mt-5 mb-0 max-w-[680px] text-[10.5px] leading-[1.6] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
            {data.footnote}
          </p>
        ) : null}

        {data.goDeeperLinks?.length ? (
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
            <span>Go deeper:</span>
            {data.goDeeperLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-[var(--text-primary)] underline decoration-[var(--border-light)] underline-offset-4 hover:text-[var(--accent)] dark:text-[var(--text-light)]"
              >
                {link.label}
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
    <section className="border-t border-[var(--border-light)] bg-[var(--surface-hero)]/45 py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <span className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
          {data.eyebrow}
        </span>
        <h2 className="mt-2.5 mb-0 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
          {data.heading}
        </h2>

        <div className="mt-8 grid grid-cols-3 gap-5 max-[900px]:grid-cols-1">
          {data.items.map((project) => (
            <Link
              key={project.name}
              href={project.href}
              className="group overflow-hidden rounded-[6px] border border-[var(--border-light)] bg-white transition hover:-translate-y-0.5 hover:border-[var(--accent-soft)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]"
            >
              <div
                className="relative flex h-[200px] items-center justify-center overflow-hidden p-6"
                style={{ background: project.accentBg }}
              >
                <span className="absolute top-4 left-4 font-sans text-[13px] font-semibold text-white/95">
                  {project.logoText}
                </span>
                <div className="mt-6 h-[112px] w-[190px] rounded-[6px] border border-white/25 bg-white/90 p-3 shadow-lg transition-transform duration-300 group-hover:scale-[1.03]">
                  <div className="h-2 w-12 rounded bg-slate-200" />
                  <div className="mt-2.5 grid grid-cols-3 gap-1.5">
                    <div className="h-12 rounded bg-slate-100" />
                    <div className="col-span-2 h-12 rounded bg-slate-100" />
                  </div>
                </div>
              </div>
              <div className="p-5">
                <h3 className="m-0 font-sans text-[14px] font-semibold text-[var(--text-primary)] dark:text-[var(--text-light)]">
                  {project.name}
                </h3>
                <p className="mt-1.5 mb-0 text-[11.5px] leading-[1.55] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                  {project.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <Link
          href={data.ctaHref}
          className="mt-7 inline-flex min-h-9 items-center gap-2 rounded-[5px] border border-[var(--border-light)] bg-white px-4 text-[11.5px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-light)]"
        >
          {data.ctaLabel} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}

export function TestimonialsSection({ data }: { data: TestimonialsSectionData }) {
  return (
    <section className="border-t border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <span className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
          {data.eyebrow}
        </span>
        <h2 className="mt-2.5 mb-0 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
          {data.heading}
        </h2>

        <div className="mt-8 grid grid-cols-3 divide-x divide-[var(--border-light)] overflow-hidden rounded-[6px] border border-[var(--border-light)] bg-white dark:divide-[var(--border-dark)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] max-[900px]:grid-cols-1 max-[900px]:divide-x-0 max-[900px]:divide-y">
          {data.items.map((item) => (
            <figure className="m-0 flex flex-col justify-between p-6" key={item.author}>
              <blockquote className="m-0 text-[12px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-light-muted)]">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5">
                <div className="font-sans text-[12px] font-semibold text-[var(--text-primary)] dark:text-[var(--text-light)]">
                  {item.author}
                </div>
                <div className="text-[10.5px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                  {item.company}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TextGridSection({ data }: { data: TextGridSectionData }) {
  return (
    <section className="border-t border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <div className="max-w-[580px]">
          <span className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
            {data.eyebrow}
          </span>
          <h2 className="mt-2.5 mb-3 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            {data.heading}
          </h2>
          {data.description ? (
            <p className="m-0 text-[13px] leading-[1.6] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              {data.description}
            </p>
          ) : null}
        </div>

        <div
          className={`mt-10 grid gap-x-7 gap-y-8 max-[960px]:grid-cols-2 max-[560px]:grid-cols-1 ${
            data.columns === 3 ? "grid-cols-3" : "grid-cols-4"
          }`}
        >
          {data.items.map((item) => (
            <div key={item.title}>
              <h3 className="m-0 font-sans text-[13px] font-semibold tracking-[-.015em] text-[var(--text-primary)] dark:text-[var(--text-light)]">
                {item.title}
              </h3>
              <p className="mt-2 mb-0 text-[11.5px] leading-[1.65] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {data.footnote ? (
          <p className="mt-8 mb-0 max-w-[680px] text-[10.5px] leading-[1.6] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
            {data.footnote}
          </p>
        ) : null}
      </div>
    </section>
  );
}
