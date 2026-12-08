import Link from "next/link";

const whatYouGet = {
  heading: "What you get with Sagmetic.",
  description:
    "Everything required for your security, engineering, and operations teams to run the software confidently.",
  items: [
    {
      title: "100% source code and IP ownership",
      description:
        "All work lands directly in your GitHub or GitLab organization from day one.",
    },
    {
      title: "Infrastructure as Code",
      description:
        "Reproducible Terraform and container definitions deployed inside your cloud account.",
    },
    {
      title: "Automated test suites",
      description:
        "Unit, integration, and permission boundary tests running on every pull request.",
    },
    {
      title: "SSO, RBAC & audit trails",
      description:
        "Enterprise identity federation and tamper-evident activity logs built in.",
    },
    {
      title: "Architecture & runbook docs",
      description:
        "Clear system diagrams, ADRs, and operational runbooks for internal handoff.",
    },
    {
      title: "Direct engineer access",
      description:
        "Work directly with the senior engineers building your system — no account-manager telephone.",
    },
  ],
};

const waysToEngage = {
  heading: "Ways to engage.",
  description:
    "Start with a focused discovery blueprint or bring in a full delivery squad.",
  cards: [
    {
      eyebrow: "Phase 01",
      title: "Enterprise Discovery",
      description:
        "De-risk architecture, integrations, and security before committing to a full build budget.",
      bullets: [
        "2 – 4 week technical & workflow audit",
        "Reference architecture & data model",
        "Integration & compliance plan",
        "Fixed-scope build roadmap",
      ],
      ctaLabel: "Start Discovery",
      ctaHref: "/contact",
    },
    {
      eyebrow: "Recommended",
      title: "Platform Build",
      description:
        "End-to-end delivery of a new enterprise platform, portal, or operational backbone.",
      bullets: [
        "Dedicated senior engineering squad",
        "Sprint demos in your staging cloud",
        "SSO, RBAC, and automated test suite",
        "Full handoff & launch support",
      ],
      ctaLabel: "Plan Your Build",
      ctaHref: "/contact",
      featured: true,
    },
    {
      eyebrow: "Ongoing",
      title: "Modernize / Scale",
      description:
        "Incremental legacy migration, performance hardening, and sustained roadmap capacity.",
      bullets: [
        "Zero-downtime strangler migrations",
        "ERP, CRM & warehouse integrations",
        "SOC 2 & audit readiness remediation",
        "Flexible monthly squad retainer",
      ],
      ctaLabel: "Discuss Modernization",
      ctaHref: "/contact",
    },
  ],
  bottomLineEyebrow: "The Bottom Line",
  bottomLineQuote:
    "Enterprise software should fit your organization's rules, integrate cleanly with the tools you already rely on, and remain 100% yours to own and evolve.",
};

export function EnterpriseWhatYouGetEngageSection() {
  return (
    <>
      <section className="border-t border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="max-w-[540px]">
            <h2 className="m-0 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              {whatYouGet.heading}
            </h2>
            <p className="mt-3 mb-0 text-[13px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              {whatYouGet.description}
            </p>
          </div>
          <div className="mt-9 grid grid-cols-3 gap-x-8 gap-y-7 max-[900px]:grid-cols-2 max-[560px]:grid-cols-1">
            {whatYouGet.items.map((item) => (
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

      <section className="border-t border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="max-w-[540px]">
            <h2 className="m-0 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              {waysToEngage.heading}
            </h2>
            <p className="mt-3 mb-0 text-[13px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              {waysToEngage.description}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-10 max-[900px]:grid-cols-1 max-[900px]:gap-12">
            {waysToEngage.cards.map((card) => (
              <div
                key={card.title}
                className={`flex flex-col justify-between border-t-2 pt-6 ${
                  card.featured
                    ? "border-blue-600 dark:border-blue-400"
                    : "border-[var(--border-light)] dark:border-[var(--border-dark)]"
                }`}
              >
                <div>
                  <span className="font-mono text-[9.5px] font-semibold tracking-[.14em] text-blue-600 uppercase dark:text-blue-400">
                    {card.eyebrow}
                  </span>
                  <h3 className="mt-2.5 mb-0 font-sans text-[19px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 mb-0 text-[12.5px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                    {card.description}
                  </p>
                  <ul className="mt-5 mb-0 list-none space-y-2 border-t border-[var(--border-light)] pt-4 p-0 text-[12px] text-[var(--text-muted)] dark:border-[var(--border-dark)] dark:text-[var(--text-muted-light)]">
                    {card.bullets.map((bullet) => (
                      <li className="flex items-start gap-2" key={bullet}>
                        <span className="text-blue-600 dark:text-blue-400">—</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href={card.ctaHref}
                  className={`mt-6 inline-flex items-center gap-2 font-sans text-[12.5px] font-semibold transition ${
                    card.featured
                      ? "text-blue-600 hover:text-blue-700 dark:text-blue-400"
                      : "text-[var(--text-primary)] hover:text-blue-600 dark:text-[var(--text-light)]"
                  }`}
                >
                  <span>{card.ctaLabel}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-[8px] border border-blue-200 bg-blue-50/50 p-7 dark:border-blue-500/30 dark:bg-blue-950/20">
            <span className="font-mono text-[9.5px] font-semibold tracking-[.14em] text-blue-600 uppercase dark:text-blue-400">
              {waysToEngage.bottomLineEyebrow}
            </span>
            <p className="mt-2 mb-0 max-w-[880px] font-sans text-[16px] leading-[1.55] font-medium text-[var(--text-heading)] dark:text-[var(--text-light)]">
              {waysToEngage.bottomLineQuote}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
