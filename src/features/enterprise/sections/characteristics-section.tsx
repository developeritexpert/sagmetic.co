const characteristics = {
  heading: "Key characteristics of enterprise software.",
  paragraphs: [
    "Enterprise software is not just a larger version of a consumer app. It has to operate reliably across departments, regions, compliance frameworks, and multi-year maintenance horizons.",
    "Every workflow sits inside an existing ecosystem of identity providers, ERPs, data warehouses, and legacy services. Treating integration, permissions, and observability as day-one requirements prevents costly rewrites later.",
  ],
  cardEyebrow: "Build vs. Buy",
  cardHeading: "When generic software stops scaling.",
  cardItems: [
    {
      title: "Workflows bent around vendor limits",
      description:
        "Teams rely on spreadsheets and manual exports to bridge gaps between rigid off-the-shelf tools.",
    },
    {
      title: "Per-seat licensing outpaces value",
      description:
        "Adding external partners, field staff, or regional divisions multiplies licensing costs without adding capability.",
    },
    {
      title: "Security and audit requirements clash",
      description:
        "Custom retention policies, granular role boundaries, and private deployment rules exceed standard SaaS tiers.",
    },
  ],
};

export function EnterpriseCharacteristicsSection() {
  return (
    <section className="border-t border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
      <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-[1.05fr_0.95fr] items-start gap-12 max-[900px]:grid-cols-1 max-[560px]:w-[calc(100%-32px)]">
        <div>
          <h2 className="m-0 max-w-[400px] font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            {characteristics.heading}
          </h2>
          <div className="mt-5 space-y-4 text-[13px] leading-[1.7] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            {characteristics.paragraphs.map((paragraph) => (
              <p className="m-0" key={paragraph.slice(0, 32)}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div className="rounded-[8px] border border-[var(--border-light)] bg-[var(--surface-hero)]/65 p-7 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
          <span className="font-mono text-[9.5px] font-semibold tracking-[.14em] text-blue-600 uppercase dark:text-blue-400">
            {characteristics.cardEyebrow}
          </span>
          <h3 className="mt-2 mb-0 font-sans text-[18px] font-semibold tracking-[-.02em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            {characteristics.cardHeading}
          </h3>
          <div className="mt-5 divide-y divide-[var(--border-light)] dark:divide-[var(--border-dark)]">
            {characteristics.cardItems.map((item) => (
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
  );
}
