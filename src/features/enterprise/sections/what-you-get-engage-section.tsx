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
          <div className="mt-8 space-y-5">
            {whatYouGet.items.map((item) => (
              <div className="flex items-start gap-3" key={item.title}>
                <span
                  aria-hidden="true"
                  className="mt-0.5 text-[13px] font-semibold text-[var(--accent)]"
                >
                  ✓
                </span>
                <div>
                  <h3 className="m-0 font-sans text-[13.5px] font-semibold text-[var(--text-primary)] dark:text-[var(--text-light)]">
                    {item.title} —
                  </h3>
                  <p className="mt-0.5 mb-0 text-[12.5px] leading-[1.6] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--border-light)] bg-[var(--surface-hero)] py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="max-w-[540px]">
            <h2 className="m-0 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              {waysToEngage.heading}
            </h2>
            <p className="mt-3 mb-0 text-[13.5px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              {waysToEngage.description}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-6 max-[900px]:grid-cols-1">
            {waysToEngage.cards.map((card) => (
              <div
                key={card.title}
                className={`flex flex-col justify-between rounded-xl bg-white p-7 shadow-xs dark:bg-[var(--surface-raised-dark)] ${
                  card.featured
                    ? "border-2 border-[var(--accent)]"
                    : "border border-[var(--border-light)] dark:border-[var(--border-dark)]"
                }`}
              >
                <div>
                  <h3 className="m-0 font-sans text-[19px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                    {card.title}
                  </h3>
                  <div className="mt-1 font-mono text-[10.5px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                    {card.eyebrow}
                  </div>
                  <p className="mt-3 mb-0 text-[12.5px] leading-[1.6] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                    {card.description}
                  </p>
                  <ul className="mt-5 mb-0 list-none space-y-2.5 border-t border-[var(--border-light)] pt-4 p-0 text-[12px] text-[var(--text-muted)] dark:border-[var(--border-dark)] dark:text-[var(--text-muted-light)]">
                    {card.bullets.map((bullet) => (
                      <li className="flex items-start gap-2" key={bullet}>
                        <span className="text-[var(--accent)]">✓</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href={card.ctaHref}
                  className="mt-7 inline-flex min-h-10 w-full items-center justify-center rounded-[6px] bg-[var(--accent)] px-4 font-sans text-[12.5px] font-semibold text-white shadow-xs transition hover:bg-[var(--accent-hover)]"
                >
                  {card.ctaLabel}
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-r-xl border-l-4 border-[var(--accent)] bg-[var(--accent-soft)]/55 p-7 dark:bg-[var(--accent)]/10">
            <span className="font-mono text-[9.5px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase">
              {waysToEngage.bottomLineEyebrow}
            </span>
            <p className="mt-2 mb-0 max-w-[880px] font-sans text-[15px] leading-[1.6] font-medium italic text-[var(--text-heading)] dark:text-[var(--text-light)]">
              {waysToEngage.bottomLineQuote}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
