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

export function ServicesEngagementsPricingSection() {
  return (
    <>
      <section className="border-t border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="max-w-[580px]">
            <span className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
              {engagements.eyebrow}
            </span>
            <h2 className="mt-2.5 mb-3 font-sans text-[clamp(28px,3.2vw,36px)] font-semibold leading-[1.12] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              {engagements.heading}
            </h2>
            <p className="m-0 text-[13.5px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              {engagements.description}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-10 max-[900px]:grid-cols-1 max-[900px]:gap-12">
            {engagements.models.map((model, index) => (
              <div
                key={model.title}
                className={`flex flex-col border-t-2 pt-6 ${
                  model.featured
                    ? "border-[var(--accent)]"
                    : "border-[var(--border-light)] dark:border-[var(--border-dark)]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-semibold tracking-[.12em] text-[var(--text-muted)] uppercase">
                    0{index + 1} · {model.eyebrow}
                  </span>
                  {model.badge ? (
                    <span className="font-mono text-[9px] font-semibold tracking-[.12em] text-[var(--accent)] uppercase">
                      {model.badge}
                    </span>
                  ) : null}
                </div>

                <h3 className="mt-4 mb-0.5 font-sans text-[20px] font-semibold tracking-[-.025em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
                  {model.title}
                </h3>
                <div className="font-sans text-[13px] font-medium text-[var(--accent)]">
                  {model.subtitle}
                </div>

                <p className="mt-4 mb-0 text-[12.5px] leading-[1.7] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                  {model.description}
                </p>

                <ul className="mt-5 mb-7 list-none space-y-2 border-t border-[var(--border-light)] pt-4 p-0 text-[12px] text-[var(--text-muted)] dark:border-[var(--border-dark)] dark:text-[var(--text-muted-light)]">
                  {model.bullets.map((bullet) => (
                    <li className="flex items-center gap-2" key={bullet}>
                      <span className="text-[var(--accent)]" aria-hidden="true">
                        —
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={model.ctaHref}
                  className={`mt-auto inline-flex items-center gap-2 font-sans text-[12.5px] font-semibold transition-colors ${
                    model.featured
                      ? "text-[var(--accent)] hover:text-[var(--accent-hover)]"
                      : "text-[var(--text-primary)] hover:text-[var(--accent)] dark:text-[var(--text-light)]"
                  }`}
                >
                  <span>{model.ctaLabel}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PricingTableSection pricing={pricing} />
    </>
  );
}
