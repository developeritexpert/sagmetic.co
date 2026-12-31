import Link from "next/link";

export interface LegalSectionItem {
  id: string;
  heading: string;
  paragraphs: string[];
}

export interface LegalPageConfig {
  eyebrow: string;
  title: string;
  updatedAt: string;
  summary: string;
  sections: LegalSectionItem[];
}

export function LegalPageSections({ config }: { config: LegalPageConfig }) {
  return (
    <div className="bg-white text-[var(--text-primary)] dark:bg-[var(--surface-dark)] dark:text-[var(--text-light)]">
      <section className="border-b border-[var(--border-light)] bg-[#FAF9F7] py-14 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:py-20">
        <div className="mx-auto w-[min(1040px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-red-200 bg-[#FEF2F2] px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--accent)] dark:border-red-900/50 dark:bg-red-950/40">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            <span>{config.eyebrow}</span>
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-[var(--text-hero)] dark:text-[var(--text-light-hero)] sm:text-5xl">
            {config.title}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)] sm:text-base">
            {config.summary}
          </p>
          <p className="mt-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
            Last updated: {config.updatedAt}
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="mx-auto grid w-[min(1040px,calc(100%-48px))] gap-10 max-[560px]:w-[calc(100%-32px)] lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-2xl border border-[#E4E4E2] bg-[#FAF9F7] p-5 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
              <div className="mb-3 font-mono text-[10px] font-bold uppercase tracking-widest text-[var(--accent)]">
                SECTIONS
              </div>
              <nav aria-label="Legal document sections" className="flex flex-col gap-2">
                {config.sections.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="text-xs font-semibold text-[var(--text-body)] transition-colors hover:text-[var(--accent)] dark:text-[var(--text-muted-light)]"
                  >
                    {sec.heading}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          <div className="space-y-10 lg:col-span-8">
            {config.sections.map((sec) => (
              <article key={sec.id} id={sec.id} className="scroll-mt-24 border-b border-[#E4E4E2] pb-8 last:border-b-0 dark:border-[var(--border-dark)]">
                <h2 className="text-xl font-extrabold text-[var(--text-heading)] dark:text-white sm:text-2xl">
                  {sec.heading}
                </h2>
                <div className="mt-3 space-y-3">
                  {sec.paragraphs.map((p) => (
                    <p key={p} className="text-sm leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)] sm:text-base">
                      {p}
                    </p>
                  ))}
                </div>
              </article>
            ))}

            <div className="rounded-2xl border border-[#E4E4E2] bg-[#FAF9F7] p-6 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
              <div className="text-sm font-bold text-[var(--text-primary)] dark:text-white">
                Questions about this policy?
              </div>
              <p className="mt-1 text-xs text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                Reach out to our team directly and we will respond promptly.
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)] hover:underline"
              >
                Contact Sagmetic.co &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

