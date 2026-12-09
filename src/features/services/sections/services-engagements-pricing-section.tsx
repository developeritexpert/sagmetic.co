import Link from "next/link";
import type { ServicePageData } from "@/components/services/service-page.types";
import { PricingTableSection } from "@/components/services/engagements-and-pricing";

const engagements: NonNullable<ServicePageData["engagements"]> = {
  eyebrow: "ENGAGEMENT MODELS",
  heading: "Three ways to buy the same team",
  description:
    "The right structure depends on whether your scope is fixed, your roadmap is continuous, or your own team just needs depth for a stretch. All three are month-to-month with no exit penalty, and we will tell you when the cheapest of them is the right answer.",
  models: [
    {
      title: "Fixed-scope build",
      subtitle: "Fixed price, fixed date",
      eyebrow: "DEFINED PRODUCT, DEFINED BUDGET",
      description:
        "You know what needs building. We scope it in discovery, quote a fixed price against that scope, and deliver on a published timeline. Change requests are priced individually rather than absorbed silently.",
      bullets: [
        "Written acceptance criteria",
        "Discovery credited to the build",
        "Two-week increments",
        "Code and infrastructure yours at launch",
      ],
      ctaLabel: "Get a fixed quote",
      ctaHref: "/contact?offer=fixed-scope",
    },
    {
      title: "Dedicated pod",
      subtitle: "Monthly, cancel anytime",
      eyebrow: "CONTINUOUS ROADMAP, SHIFTING PRIORITIES",
      description:
        "A standing team working your backlog in your tools. Capacity is fixed, direction is yours, and you can resize or stop at the end of any month.",
      bullets: [
        "Same people every sprint",
        "US-hours overlap",
        "Your repo, your board",
        "30-day notice, no penalty",
      ],
      ctaLabel: "Price a pod",
      ctaHref: "/contact?offer=pod",
      featured: true,
      badge: "MOST POPULAR",
    },
    {
      title: "Embedded engineers",
      subtitle: "A defined stretch",
      eyebrow: "IN-HOUSE TEAM THAT NEEDS DEPTH",
      description:
        "Senior specialists dropped into your existing team for a migration, a launch crunch, or a skill the team does not have and does not need permanently.",
      bullets: [
        "Individually interviewed",
        "Ramps in under two weeks",
        "Your process, not ours",
        "Defined ramp-off",
      ],
      ctaLabel: "Request rates",
      ctaHref: "/contact?offer=embedded",
    },
  ],
};

const pricing: NonNullable<ServicePageData["pricing"]> = {
  eyebrow: "WHAT IT COSTS",
  heading: "Software development pricing, without the discovery call",
  description:
    "Real ranges for the engagements we actually run. Every firm's numbers differ; what should not differ is being told them before you have spent an hour on a call.",
  rows: [
    {
      engagement: "Prototype or discovery",
      range: "Scoped per engagement",
      timeline: "2 – 4 weeks",
      whatItBuys:
        "Clickable prototype, architecture diagram, risk list and a costed scope. Yours to take elsewhere.",
    },
    {
      engagement: "MVP",
      range: "Scoped per engagement",
      timeline: "6 – 10 weeks",
      whatItBuys:
        "A narrow first release real users can use — one workflow done properly rather than five done partially.",
    },
    {
      engagement: "Full product build",
      range: "Scoped per engagement",
      timeline: "3 – 9 months",
      whatItBuys:
        "Multi-role application with integrations, admin tooling, test coverage and production infrastructure.",
    },
    {
      engagement: "Dedicated pod",
      range: "Scoped per engagement",
      timeline: "Monthly",
      whatItBuys:
        "A standing team on your backlog. Cancel at the end of any month, no exit penalty.",
    },
    {
      engagement: "Embedded engineers",
      range: "Scoped per engagement",
      timeline: "Defined stretch",
      whatItBuys:
        "Senior specialists inside your team and your process, with a planned ramp-off.",
    },
  ],
  footnote:
    "Ranges assume US-based senior engineers and include QA, DevOps and project management rather than quoting them separately. A quote below these bands usually means one of those three was left out of the scope.",
};

const modelIcons = [
  // Fixed-scope: crisp target / spec icon
  "M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2m-6 9 2 2 4-4",
  // Dedicated pod: integrated squad / layers icon
  "M12 3 3 7.5 12 12l9-4.5L12 3ZM3 12l9 4.5 9-4.5M3 16.5l9 4.5 9-4.5",
  // Embedded engineers: bolt / capacity icon
  "M13 2 4 14h7l-1 8 9-12h-7l1-8Z",
];

export function ServicesEngagementsPricingSection() {
  return (
    <>
      <section className="border-t border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-[580px]">
              <span className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase">
                {engagements.eyebrow}
              </span>
              <h2 className="mt-2.5 mb-3 font-sans text-[clamp(28px,3.2vw,36px)] font-semibold leading-[1.12] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
                {engagements.heading}
              </h2>
              <p className="m-0 text-[13.5px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                {engagements.description}
              </p>
            </div>

            <div className="font-mono text-[10px] tracking-[.1em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
              Month-to-month · Zero exit penalty
            </div>
          </div>

          <div className="mt-11 grid grid-cols-3 items-stretch gap-5 max-[900px]:grid-cols-1">
            {engagements.models.map((model, index) => {
              const isFeatured = Boolean(model.featured);
              return (
                <div
                  key={model.title}
                  className={`flex flex-col rounded-[10px] border p-7 transition duration-200 ${
                    isFeatured
                      ? "border-[var(--accent)]/45 border-t-2 border-t-[var(--accent)] bg-gradient-to-b from-[#fff7f8] to-[#f9ebed] text-[var(--text-primary)] shadow-[0_14px_34px_rgba(212,109,123,0.12)] dark:border-[var(--accent)]/60 dark:from-[#23191c] dark:to-[#1b1517] dark:text-white"
                      : "border-[var(--border-light)] bg-white text-[var(--text-primary)] hover:border-[var(--accent-soft)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-light)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-[7px] border ${
                        isFeatured
                          ? "border-[var(--accent)]/30 bg-white text-[var(--accent)] dark:border-[var(--accent)]/40 dark:bg-[#2c1f23]"
                          : "border-[var(--border-light)] bg-[var(--surface-hero)]/60 text-[var(--accent)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]"
                      }`}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.65}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4"
                        aria-hidden="true"
                      >
                        <path d={modelIcons[index % modelIcons.length]} />
                      </svg>
                    </span>

                    {model.badge ? (
                      <span className="rounded-full bg-[var(--accent)] px-2.5 py-0.5 font-mono text-[8.5px] font-semibold tracking-[.1em] text-white uppercase">
                        {model.badge}
                      </span>
                    ) : (
                      <span className="font-mono text-[10px] font-semibold tracking-[.12em] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                        0{index + 1}
                      </span>
                    )}
                  </div>

                  <div className="mt-5 font-mono text-[9.5px] font-semibold tracking-[.12em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
                    {model.eyebrow}
                  </div>

                  <h3 className="mt-2 mb-0.5 font-sans text-[20px] font-semibold tracking-[-.025em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
                    {model.title}
                  </h3>
                  <div className="font-sans text-[13px] font-medium text-[var(--accent)]">
                    {model.subtitle}
                  </div>

                  <p className="mt-4 mb-0 text-[12.5px] leading-[1.68] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                    {model.description}
                  </p>

                  <ul
                    className={`mt-6 mb-7 list-none space-y-2 border-t pt-5 p-0 text-[12px] ${
                      isFeatured
                        ? "border-[var(--accent)]/20 text-[var(--text-body)] dark:border-white/15 dark:text-[var(--text-light-muted)]"
                        : "border-[var(--border-light)] text-[var(--text-body)] dark:border-[var(--border-dark)] dark:text-[var(--text-light-muted)]"
                    }`}
                  >
                    {model.bullets.map((bullet) => (
                      <li className="flex items-center gap-2.5" key={bullet}>
                        <span
                          className="font-mono text-[11px] font-bold text-[var(--accent)]"
                          aria-hidden="true"
                        >
                          ✓
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={model.ctaHref}
                    className={`mt-auto inline-flex min-h-9 items-center justify-center gap-2 rounded-[6px] border px-4 font-sans text-[12px] font-semibold transition-colors ${
                      isFeatured
                        ? "border-[var(--accent)] bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)]"
                        : "border-[var(--border-light)] bg-white text-[var(--text-primary)] hover:border-[var(--accent-soft)] hover:bg-[var(--surface-hover)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] dark:text-[var(--text-light)]"
                    }`}
                  >
                    <span>{model.ctaLabel}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <PricingTableSection pricing={pricing} />
    </>
  );
}
