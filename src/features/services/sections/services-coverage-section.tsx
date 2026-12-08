const coverage = {
  eyebrow: "WHAT YOU ARE BUYING",
  heading: "What software development services actually cover",
  description:
    "The phrase covers four distinct kinds of work that get sold as one thing. Knowing which you need changes who you should hire and what you should pay.",
  items: [
    {
      number: "01",
      title: "Product development",
      description:
        "Building software that does not exist yet — a first release, a new module, a replacement for a system that has outgrown itself. This is the bulk of what most companies mean by custom software development services, and it is the work where scope discipline matters most, because everything is negotiable until it is built.",
    },
    {
      number: "02",
      title: "Integration and platform work",
      description:
        "Making systems you already own agree with each other: APIs, webhook infrastructure, data pipelines, identity. Rarely glamorous, frequently the highest-return engineering a company can buy, and almost always underestimated because the difficulty lives in other people's data rather than in your own code.",
    },
    {
      number: "03",
      title: "Modernization",
      description:
        "Moving off a stack that still works but is becoming expensive to staff, secure or extend. Done well it is incremental — route by route, table by table, with the old system serving customers throughout. Done as a rewrite it is the single most common way a software budget disappears.",
    },
    {
      number: "04",
      title: "Capacity",
      description:
        "Engineers added to a team you already have, for a launch, a migration, or a skill you need for six months and not forever. The delivery risk sits with you; what you are buying is speed, seniority and a clean exit when the work is done.",
    },
  ],
};

export function ServicesCoverageSection() {
  return (
    <section className="border-t border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
      <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-[0.9fr_1.1fr] items-start gap-14 max-[900px]:grid-cols-1 max-[900px]:gap-8 max-[560px]:w-[calc(100%-32px)]">
        <div className="lg:sticky lg:top-24">
          <span className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase">
            {coverage.eyebrow}
          </span>
          <h2 className="mt-3 mb-4 font-sans text-[clamp(28px,3.2vw,38px)] font-semibold leading-[1.1] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            {coverage.heading}
          </h2>
          <p className="m-0 max-w-[400px] text-[13.5px] leading-[1.7] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            {coverage.description}
          </p>
        </div>

        <div className="divide-y divide-[var(--border-light)] border-y border-[var(--border-light)] dark:divide-[var(--border-dark)] dark:border-[var(--border-dark)]">
          {coverage.items.map((item) => (
            <div
              key={item.number}
              className="group grid grid-cols-[44px_1fr] gap-4 py-6 transition-colors max-[560px]:grid-cols-1 max-[560px]:gap-2"
            >
              <span className="pt-0.5 font-mono text-[11px] font-semibold text-[var(--accent)]">
                {item.number}
              </span>
              <div>
                <h3 className="m-0 font-sans text-[16px] font-semibold tracking-[-.02em] text-[var(--text-primary)] dark:text-[var(--text-light)]">
                  {item.title}
                </h3>
                <p className="mt-2 mb-0 text-[12.5px] leading-[1.7] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
