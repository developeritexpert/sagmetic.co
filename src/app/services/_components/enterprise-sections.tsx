import Link from "next/link";
import type {
  EnterpriseIconCard,
  EnterprisePageData,
} from "../service-page.types";

function EnterpriseCardIcon({ icon }: { icon: EnterpriseIconCard["icon"] }) {
  const paths: Record<EnterpriseIconCard["icon"], string> = {
    operations: "M4 7h16M4 12h10M4 17h13M18 14l2 2-2 2",
    experience: "M4 5h16v10H4zM8 19h8M12 15v4",
    connectivity: "M8 12h8M6 8a2 2 0 1 0 0 8M18 8a2 2 0 1 1 0 8",
    insight: "M4 19h16M7 15v-4M12 15V7M17 15v-6",
    trust: "M12 3l7 3v5c0 4.5-3 8.3-7 9.8C8 19.3 5 15.5 5 11V6l7-3z",
    continuity: "M4 12a8 8 0 0 1 14-5l2-2v5h-5l2-2a6 6 0 1 0 1 6",
    usability: "M5 6h14v12H5zM9 10h6M9 14h4",
    performance: "M13 3L4 14h7l-1 7 9-11h-7l1-7z",
    scalability: "M4 16l5-5 4 4 7-7M15 8h5v5",
    integration: "M6 6h5v5H6zM13 13h5v5h-5zM11 8.5h4.5V13M8.5 11v4.5H13",
    roi: "M12 3v18M16 7.5c0-1.7-1.8-3-4-3s-4 1.3-4 3 1.8 2.7 4 3 4 1.3 4 3-1.8 3-4 3-4-1.3-4-3",
    governance: "M9 12l2 2 4-4M12 3l7 3v5c0 4.5-3 8.3-7 9.8C8 19.3 5 15.5 5 11V6l7-3z",
  };

  return (
    <span className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-blue-200/80 bg-blue-50 text-blue-600 dark:border-blue-500/30 dark:bg-blue-950/40 dark:text-blue-300">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <path d={paths[icon]} />
      </svg>
    </span>
  );
}

export function EnterpriseSections({ data }: { data: EnterprisePageData }) {
  return (
    <>
      {/* 1. Centered Hero */}
      <section className="relative overflow-hidden bg-white pt-20 pb-16 dark:bg-[var(--surface-dark)] max-[560px]:pt-14 max-[560px]:pb-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[360px]"
          style={{
            background:
              "radial-gradient(ellipse 65% 55% at 50% 0%, rgba(37, 99, 235, 0.09), transparent 72%)",
          }}
        />
        <div className="relative mx-auto w-[min(1160px,calc(100%-48px))] text-center max-[560px]:w-[calc(100%-32px)]">
          <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50/80 px-3 py-1 font-mono text-[9.5px] font-semibold tracking-[.14em] text-blue-700 uppercase dark:border-blue-500/30 dark:bg-blue-950/40 dark:text-blue-300">
            {data.hero.badge}
          </span>
          <h1 className="mx-auto mt-6 mb-0 max-w-[680px] font-sans text-[clamp(34px,4.4vw,52px)] font-semibold leading-[1.08] tracking-[-.04em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            {data.hero.title}
          </h1>
          <p className="mx-auto mt-5 mb-0 max-w-[540px] text-[14px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            {data.hero.description}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={data.hero.primaryCta.href}
              className="inline-flex min-h-10 items-center gap-2 rounded-[6px] bg-[var(--text-primary)] px-5 text-[12px] font-semibold text-white transition hover:opacity-90 dark:bg-white dark:text-[var(--surface-dark)]"
            >
              {data.hero.primaryCta.label}
            </Link>
            <Link
              href={data.hero.secondaryCta.href}
              className="inline-flex min-h-10 items-center gap-2 rounded-[6px] border border-[var(--border-light)] bg-white px-5 text-[12px] font-semibold text-[var(--text-primary)] transition hover:bg-[var(--surface-hover)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-light)]"
            >
              {data.hero.secondaryCta.label}
            </Link>
          </div>
          <p className="mt-6 mb-0 font-mono text-[10.5px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
            {data.hero.meta.join(" · ")}
          </p>
        </div>
      </section>

      {/* 2. Stats Bar */}
      <section className="border-t border-[var(--border-light)] bg-white py-10 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
        <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-4 gap-6 text-center max-[760px]:grid-cols-2 max-[560px]:w-[calc(100%-32px)]">
          {data.stats.map((stat) => (
            <div key={stat.label}>
              <div className="font-sans text-[clamp(24px,2.8vw,32px)] font-semibold tracking-[-.03em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
                {stat.value}
              </div>
              <div className="mt-1 text-[11px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Characteristics Split */}
      <section className="border-t border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
        <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-[1.05fr_0.95fr] items-start gap-12 max-[900px]:grid-cols-1 max-[560px]:w-[calc(100%-32px)]">
          <div>
            <h2 className="m-0 max-w-[400px] font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              {data.characteristics.heading}
            </h2>
            <div className="mt-5 space-y-4 text-[13px] leading-[1.7] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              {data.characteristics.paragraphs.map((paragraph) => (
                <p className="m-0" key={paragraph.slice(0, 32)}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="rounded-[8px] border border-[var(--border-light)] bg-[var(--surface-hero)]/65 p-7 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
            <span className="font-mono text-[9.5px] font-semibold tracking-[.14em] text-blue-600 uppercase dark:text-blue-400">
              {data.characteristics.cardEyebrow}
            </span>
            <h3 className="mt-2 mb-0 font-sans text-[18px] font-semibold tracking-[-.02em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              {data.characteristics.cardHeading}
            </h3>
            <div className="mt-5 divide-y divide-[var(--border-light)] dark:divide-[var(--border-dark)]">
              {data.characteristics.cardItems.map((item) => (
                <div className="py-3.5 first:pt-0 last:pb-0" key={item.title}>
                  <div className="font-sans text-[12.5px] font-semibold text-[var(--text-primary)] dark:text-[var(--text-light)]">
                    {item.title}
                  </div>
                  <p className="mt-1 mb-0 text-[11.5px] leading-[1.6] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. What We Build (3x2 Icon Grid) */}
      <section className="border-t border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="max-w-[540px]">
            <h2 className="m-0 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              {data.whatWeBuild.heading}
            </h2>
            <p className="mt-3 mb-0 text-[13px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              {data.whatWeBuild.description}
            </p>
          </div>
          <div className="mt-9 grid grid-cols-3 gap-5 max-[900px]:grid-cols-2 max-[560px]:grid-cols-1">
            {data.whatWeBuild.items.map((item) => (
              <div
                key={item.title}
                className="rounded-[8px] border border-[var(--border-light)] bg-white p-6 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]"
              >
                <EnterpriseCardIcon icon={item.icon} />
                <div className="mt-4 font-mono text-[9px] font-semibold tracking-[.14em] text-blue-600 uppercase dark:text-blue-400">
                  {item.eyebrow}
                </div>
                <h3 className="mt-1.5 mb-0 font-sans text-[14px] font-semibold text-[var(--text-primary)] dark:text-[var(--text-light)]">
                  {item.title}
                </h3>
                <p className="mt-2 mb-0 text-[11.5px] leading-[1.6] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Reference Enterprise Architecture */}
      <section className="border-t border-[var(--border-light)] bg-[var(--surface-hero)]/55 py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="max-w-[540px]">
            <span className="font-mono text-[10px] font-semibold tracking-[.14em] text-blue-600 uppercase dark:text-blue-400">
              {data.architecture.eyebrow}
            </span>
            <h2 className="mt-2.5 mb-0 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              {data.architecture.heading}
            </h2>
            <p className="mt-3 mb-0 text-[13px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              {data.architecture.description}
            </p>
          </div>

          <div className="mt-9 space-y-2.5">
            {data.architecture.layers.map((layer, index) => (
              <div key={layer.number}>
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-[8px] border border-[var(--border-light)] bg-white px-6 py-4 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-6 min-w-7 items-center justify-center rounded-[4px] border border-blue-200 bg-blue-50 font-mono text-[10px] font-semibold text-blue-700 dark:border-blue-500/30 dark:bg-blue-950/40 dark:text-blue-300">
                      {layer.number}
                    </span>
                    <div>
                      <div className="font-sans text-[13.5px] font-semibold text-[var(--text-primary)] dark:text-[var(--text-light)]">
                        {layer.title}
                      </div>
                      <p className="mt-0.5 mb-0 text-[11.5px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                        {layer.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {layer.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-[4px] border border-[var(--border-light)] bg-[var(--surface-hero)] px-2.5 py-1 font-mono text-[10px] text-[var(--text-body)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] dark:text-[var(--text-muted-light)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                {index < data.architecture.layers.length - 1 ? (
                  <div
                    aria-hidden="true"
                    className="py-1 text-center font-mono text-[11px] text-blue-500/70"
                  >
                    ↓
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Benefits (3x2 Icon Grid) */}
      <section className="border-t border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="max-w-[540px]">
            <h2 className="m-0 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              {data.benefits.heading}
            </h2>
            <p className="mt-3 mb-0 text-[13px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              {data.benefits.description}
            </p>
          </div>
          <div className="mt-9 grid grid-cols-3 gap-5 max-[900px]:grid-cols-2 max-[560px]:grid-cols-1">
            {data.benefits.items.map((item) => (
              <div
                key={item.title}
                className="rounded-[8px] border border-[var(--border-light)] bg-white p-6 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]"
              >
                <EnterpriseCardIcon icon={item.icon} />
                <div className="mt-4 font-mono text-[9px] font-semibold tracking-[.14em] text-blue-600 uppercase dark:text-blue-400">
                  {item.eyebrow}
                </div>
                <h3 className="mt-1.5 mb-0 font-sans text-[14px] font-semibold text-[var(--text-primary)] dark:text-[var(--text-light)]">
                  {item.title}
                </h3>
                <p className="mt-2 mb-0 text-[11.5px] leading-[1.6] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Integration First */}
      <section className="border-t border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
        <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-[1.05fr_0.95fr] items-center gap-12 max-[900px]:grid-cols-1 max-[560px]:w-[calc(100%-32px)]">
          <div>
            <span className="font-mono text-[10px] font-semibold tracking-[.14em] text-blue-600 uppercase dark:text-blue-400">
              {data.integrationFirst.eyebrow}
            </span>
            <h2 className="mt-2.5 mb-0 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              {data.integrationFirst.heading}
            </h2>
            <p className="mt-4 mb-0 max-w-[480px] text-[13px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              {data.integrationFirst.description}
            </p>
            <Link
              href={data.integrationFirst.ctaHref}
              className="mt-6 inline-flex min-h-10 items-center rounded-[6px] border border-[var(--border-light)] bg-white px-5 text-[12px] font-semibold text-[var(--text-primary)] transition hover:bg-[var(--surface-hover)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-light)]"
            >
              {data.integrationFirst.ctaLabel}
            </Link>
          </div>

          <div className="rounded-[8px] border border-[var(--border-light)] bg-[var(--surface-hero)]/55 p-8 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
            <svg
              viewBox="0 0 360 210"
              className="mx-auto h-auto w-full max-w-[360px]"
              aria-hidden="true"
            >
              <line
                x1="180"
                y1="42"
                x2="78"
                y2="162"
                stroke="currentColor"
                strokeOpacity="0.22"
                strokeWidth="1.5"
              />
              <line
                x1="180"
                y1="42"
                x2="282"
                y2="162"
                stroke="currentColor"
                strokeOpacity="0.22"
                strokeWidth="1.5"
              />
              <line
                x1="78"
                y1="162"
                x2="282"
                y2="162"
                stroke="currentColor"
                strokeOpacity="0.22"
                strokeWidth="1.5"
              />
              <circle cx="180" cy="42" r="24" fill="#2563eb" fillOpacity="0.12" stroke="#2563eb" strokeWidth="1.5" />
              <circle cx="78" cy="162" r="24" fill="#2563eb" fillOpacity="0.12" stroke="#2563eb" strokeWidth="1.5" />
              <circle cx="282" cy="162" r="24" fill="#2563eb" fillOpacity="0.12" stroke="#2563eb" strokeWidth="1.5" />
            </svg>
            <div className="mt-2 flex flex-wrap justify-between gap-2 text-center font-mono text-[10px] font-semibold tracking-[.06em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
              {data.integrationFirst.diagramNodes.map((node) => (
                <span key={node}>{node}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Show, Don't Tell (RBAC Code Block) */}
      <section className="border-t border-[var(--border-light)] bg-[var(--surface-hero)]/45 py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="max-w-[540px]">
            <span className="font-mono text-[10px] font-semibold tracking-[.14em] text-blue-600 uppercase dark:text-blue-400">
              {data.showDontTell.eyebrow}
            </span>
            <h2 className="mt-2.5 mb-0 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              {data.showDontTell.heading}
            </h2>
            <p className="mt-3 mb-0 text-[13px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              {data.showDontTell.description}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-[1.2fr_0.8fr] gap-5 max-[900px]:grid-cols-1">
            <div className="overflow-hidden rounded-[8px] border border-[#232b35] bg-[#141920] text-[#d6deeb]">
              <div className="flex items-center justify-between border-b border-[#232b35] px-4 py-2.5 font-mono text-[10.5px] text-[#8b96a8]">
                <span>{data.showDontTell.filename}</span>
                <span>TypeScript</span>
              </div>
              <pre className="m-0 overflow-x-auto p-5 font-mono text-[11.5px] leading-[1.7]">
                <code>{data.showDontTell.codeLines.join("\n")}</code>
              </pre>
            </div>

            <div className="flex flex-col justify-between rounded-[8px] border border-[var(--border-light)] bg-white p-6 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
              <div>
                <div className="font-mono text-[9.5px] font-semibold tracking-[.14em] text-blue-600 uppercase dark:text-blue-400">
                  {data.showDontTell.resultLabel}
                </div>
                <div className="mt-4 divide-y divide-[var(--border-light)] dark:divide-[var(--border-dark)]">
                  {data.showDontTell.resultLines.map((line) => (
                    <div
                      key={line.key}
                      className="flex items-center justify-between gap-3 py-3 text-[11.5px] first:pt-0 last:pb-0"
                    >
                      <span className="font-mono text-[10.5px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                        {line.key}
                      </span>
                      <span
                        className={`font-mono text-[11px] font-semibold ${
                          line.accent
                            ? "text-emerald-600 dark:text-emerald-400"
                            : "text-[var(--text-primary)] dark:text-[var(--text-light)]"
                        }`}
                      >
                        {line.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. 5-Step Enterprise Process */}
      <section className="border-t border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="max-w-[540px]">
            <h2 className="m-0 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              {data.process.heading}
            </h2>
            <p className="mt-3 mb-0 text-[13px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              {data.process.description}
            </p>
          </div>
          <div className="mt-9 grid grid-cols-5 divide-x divide-[var(--border-light)] overflow-hidden rounded-[8px] border border-[var(--border-light)] bg-white dark:divide-[var(--border-dark)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] max-[960px]:grid-cols-2 max-[960px]:divide-x-0 max-[960px]:divide-y max-[560px]:grid-cols-1">
            {data.process.steps.map((step) => (
              <div className="p-5" key={step.number}>
                <span className="inline-flex h-6 w-7 items-center justify-center rounded-[4px] border border-blue-200 bg-blue-50 font-mono text-[10px] font-semibold text-blue-700 dark:border-blue-500/30 dark:bg-blue-950/40 dark:text-blue-300">
                  {step.number}
                </span>
                <h3 className="mt-4 mb-0 font-sans text-[14px] font-semibold text-[var(--text-primary)] dark:text-[var(--text-light)]">
                  {step.title}
                </h3>
                <p className="mt-2 mb-0 text-[11.5px] leading-[1.6] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. In-House vs DEV.co Table */}
      <section className="border-t border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="max-w-[540px]">
            <h2 className="m-0 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              {data.comparison.heading}
            </h2>
            <p className="mt-3 mb-0 text-[13px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              {data.comparison.description}
            </p>
          </div>
          <div className="mt-8 overflow-x-auto rounded-[8px] border border-[var(--border-light)] dark:border-[var(--border-dark)]">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[var(--border-light)] bg-[var(--surface-hero)]/65 font-mono text-[10px] font-semibold tracking-[.12em] text-[var(--text-muted)] uppercase dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-muted-light)]">
                  {data.comparison.headers.map((header) => (
                    <th className="px-5 py-3.5 font-semibold" key={header}>
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-light)] text-[12px] dark:divide-[var(--border-dark)]">
                {data.comparison.rows.map((row) => (
                  <tr key={row[0]}>
                    <td className="px-5 py-3.5 font-semibold text-[var(--text-primary)] dark:text-[var(--text-light)]">
                      {row[0]}
                    </td>
                    <td className="px-5 py-3.5 text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                      {row[1]}
                    </td>
                    <td className="px-5 py-3.5 font-medium text-[var(--text-primary)] dark:text-[var(--text-light)]">
                      {row[2]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 11. Why Enterprises Outsource Split */}
      <section className="border-t border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
        <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-[1.05fr_0.95fr] items-start gap-12 max-[900px]:grid-cols-1 max-[560px]:w-[calc(100%-32px)]">
          <div>
            <h2 className="m-0 max-w-[420px] font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              {data.outsourcing.heading}
            </h2>
            <div className="mt-5 space-y-4 text-[13px] leading-[1.7] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              {data.outsourcing.paragraphs.map((paragraph) => (
                <p className="m-0" key={paragraph.slice(0, 32)}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="rounded-[8px] border border-[var(--border-light)] bg-[var(--surface-hero)]/65 p-7 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
            <span className="font-mono text-[9.5px] font-semibold tracking-[.14em] text-blue-600 uppercase dark:text-blue-400">
              {data.outsourcing.cardEyebrow}
            </span>
            <h3 className="mt-2 mb-0 font-sans text-[18px] font-semibold tracking-[-.02em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              {data.outsourcing.cardHeading}
            </h3>
            <div className="mt-5 space-y-4">
              {data.outsourcing.cardItems.map((item) => (
                <div key={item.title}>
                  <div className="font-sans text-[12.5px] font-semibold text-[var(--text-primary)] dark:text-[var(--text-light)]">
                    {item.title}
                  </div>
                  <p className="mt-1 mb-0 text-[11.5px] leading-[1.6] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 12. Security & Governance Banner */}
      <section className="border-t border-[var(--border-light)] bg-[var(--surface-hero)]/55 py-16 text-center dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
        <div className="mx-auto w-[min(720px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mx-auto inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-blue-200 bg-blue-50 text-blue-600 dark:border-blue-500/30 dark:bg-blue-950/40 dark:text-blue-300">
            <EnterpriseCardIcon icon="governance" />
          </div>
          <div className="mt-4 font-mono text-[10px] font-semibold tracking-[.14em] text-blue-600 uppercase dark:text-blue-400">
            {data.securityBanner.eyebrow}
          </div>
          <h2 className="mt-2.5 mb-0 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            {data.securityBanner.heading}
          </h2>
          <p className="mx-auto mt-4 mb-0 max-w-[560px] text-[13px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            {data.securityBanner.description}
          </p>
          <Link
            href={data.securityBanner.ctaHref}
            className="mt-6 inline-flex min-h-10 items-center rounded-[6px] border border-[var(--border-light)] bg-white px-5 text-[12px] font-semibold text-[var(--text-primary)] transition hover:bg-[var(--surface-hover)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-light)]"
          >
            {data.securityBanner.ctaLabel}
          </Link>
        </div>
      </section>

      {/* 13. What You Get Checklist */}
      <section className="border-t border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="max-w-[540px]">
            <h2 className="m-0 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              {data.whatYouGet.heading}
            </h2>
            <p className="mt-3 mb-0 text-[13px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              {data.whatYouGet.description}
            </p>
          </div>
          <div className="mt-9 grid grid-cols-3 gap-x-8 gap-y-7 max-[900px]:grid-cols-2 max-[560px]:grid-cols-1">
            {data.whatYouGet.items.map((item) => (
              <div className="flex items-start gap-3" key={item.title}>
                <span
                  aria-hidden="true"
                  className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-blue-200 bg-blue-50 text-[11px] font-semibold text-blue-600 dark:border-blue-500/30 dark:bg-blue-950/40 dark:text-blue-300"
                >
                  ✓
                </span>
                <div>
                  <h3 className="m-0 font-sans text-[13px] font-semibold text-[var(--text-primary)] dark:text-[var(--text-light)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 mb-0 text-[11.5px] leading-[1.6] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 14. Ways to Engage + Bottom Line Callout */}
      <section className="border-t border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="max-w-[540px]">
            <h2 className="m-0 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              {data.waysToEngage.heading}
            </h2>
            <p className="mt-3 mb-0 text-[13px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              {data.waysToEngage.description}
            </p>
          </div>

          <div className="mt-9 grid grid-cols-3 gap-5 max-[900px]:grid-cols-1">
            {data.waysToEngage.cards.map((card) => (
              <div
                key={card.title}
                className={`flex flex-col justify-between rounded-[8px] border p-6 ${
                  card.featured
                    ? "border-blue-500 bg-blue-50/35 dark:border-blue-400 dark:bg-blue-950/20"
                    : "border-[var(--border-light)] bg-white dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]"
                }`}
              >
                <div>
                  <span className="font-mono text-[9.5px] font-semibold tracking-[.14em] text-blue-600 uppercase dark:text-blue-400">
                    {card.eyebrow}
                  </span>
                  <h3 className="mt-2 mb-0 font-sans text-[17px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                    {card.title}
                  </h3>
                  <p className="mt-2 mb-0 text-[12px] leading-[1.6] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                    {card.description}
                  </p>
                  <ul className="mt-5 mb-0 list-none space-y-2 p-0 text-[11.5px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                    {card.bullets.map((bullet) => (
                      <li className="flex items-start gap-2" key={bullet}>
                        <span className="text-blue-600 dark:text-blue-400">•</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href={card.ctaHref}
                  className={`mt-6 inline-flex min-h-9 w-full items-center justify-center rounded-[5px] text-[12px] font-semibold transition ${
                    card.featured
                      ? "bg-[var(--text-primary)] text-white hover:opacity-90 dark:bg-white dark:text-[var(--surface-dark)]"
                      : "border border-[var(--border-light)] bg-white text-[var(--text-primary)] hover:bg-[var(--surface-hover)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] dark:text-[var(--text-light)]"
                  }`}
                >
                  {card.ctaLabel}
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-[8px] border border-blue-200 bg-blue-50/50 p-7 dark:border-blue-500/30 dark:bg-blue-950/20">
            <span className="font-mono text-[9.5px] font-semibold tracking-[.14em] text-blue-600 uppercase dark:text-blue-400">
              {data.waysToEngage.bottomLineEyebrow}
            </span>
            <p className="mt-2 mb-0 max-w-[880px] font-sans text-[16px] leading-[1.55] font-medium text-[var(--text-heading)] dark:text-[var(--text-light)]">
              {data.waysToEngage.bottomLineQuote}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
