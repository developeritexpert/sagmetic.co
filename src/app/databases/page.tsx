import Link from "next/link";
import type { Metadata } from "next";
import { DatabaseHeroScene } from "@/components/services/database-hero-scene";
import { SitePageShell } from "@/components/site/site-page-shell";

export const metadata: Metadata = {
  title: "Database Engineering Services | Sagmetic",
  description:
    "Build a dependable data foundation with database design, migration, performance tuning, and cloud operations.",
};

const capabilities = [
  {
    number: "01",
    title: "Data modeling",
    description:
      "Shape schemas around real product behavior, with clear relationships and constraints that keep data consistent.",
  },
  {
    number: "02",
    title: "Safe migrations",
    description:
      "Evolve schemas and move workloads in measured stages, with verification and a clear way back at every step.",
  },
  {
    number: "03",
    title: "Query performance",
    description:
      "Use production traces and query plans to find the slow paths, then tune the parts that make a measurable difference.",
  },
  {
    number: "04",
    title: "Resilience",
    description:
      "Plan backups, recovery, replication, and failover around the recovery targets your business actually needs.",
  },
  {
    number: "05",
    title: "Data movement",
    description:
      "Connect applications, operational stores, and analytics systems with pipelines that can handle changing data.",
  },
  {
    number: "06",
    title: "Cloud databases",
    description:
      "Choose and configure managed database services to balance operational effort, availability, and cost.",
  },
];

const engagementSteps = [
  {
    number: "01",
    title: "Understand",
    description:
      "We review your workload, data shape, constraints, and operating targets before recommending a change.",
  },
  {
    number: "02",
    title: "Map the work",
    description:
      "You get a prioritized plan with expected impact, delivery stages, and risks made explicit.",
  },
  {
    number: "03",
    title: "Make changes",
    description:
      "Implementation happens in small, observable steps, tested against representative data and workloads.",
  },
  {
    number: "04",
    title: "Hand over",
    description:
      "We leave your team with monitoring, operational notes, and the context to confidently own the system.",
  },
];

const databasePlatforms = [
  ["PostgreSQL", "Relational workloads, extensions, and vector search"],
  ["MySQL", "Transactional applications and managed cloud deployments"],
  ["Microsoft SQL Server", "Business systems, reporting, and integrations"],
  ["MongoDB", "Document-oriented data and flexible application models"],
  ["Redis", "Caching, queues, and low-latency access patterns"],
  ["ClickHouse", "Fast analytical queries over large event datasets"],
];

const questions = [
  {
    question: "Can you work with the database we already have?",
    answer:
      "Yes. We start by understanding its current role and limitations. Keeping the existing platform is often the lowest-risk option; when a change is justified, we lay out the trade-offs before proposing a migration.",
  },
  {
    question: "How do you reduce risk during a migration?",
    answer:
      "We break the work into independently testable stages, validate results against representative data, and agree on checks and rollback points before production changes begin.",
  },
  {
    question: "Can a schema change ship without a maintenance window?",
    answer:
      "Many changes can be introduced gradually while the application stays available. The approach depends on the database and workload, so we first check compatibility, locking behavior, and the backfill plan.",
  },
  {
    question: "Do we need a separate vector database for AI search?",
    answer:
      "Not always. An extension to a database you already operate can be a good starting point. We compare that option with dedicated systems using your data volume, latency goals, and retrieval needs.",
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="max-w-[620px]">
      <span className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase">
        {eyebrow}
      </span>
      <h2 className="mt-2.5 mb-3 font-sans text-[clamp(26px,3vw,36px)] font-semibold leading-[1.12] tracking-[-.04em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
        {title}
      </h2>
      {description ? (
        <p className="m-0 text-[13px] leading-[1.7] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
          {description}
        </p>
      ) : null}
    </div>
  );
}

export default function DatabasesPage() {
  return (
    <SitePageShell>
      <section className="relative isolate overflow-hidden border-b  border-[var(--border-light)] bg-[var(--surface-hero)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line)_1px,transparent_1px)] bg-[length:64px_64px]"
        />
        <DatabaseHeroScene />
        <div className="relative z-10 mx-auto flex min-h-[510px] w-[min(1160px,calc(100%-48px))] items-center py-16 max-[760px]:min-h-[460px] max-[560px]:w-[calc(100%-32px)] max-[560px]:py-12">
          <div className="max-w-[640px]">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-light)] bg-white/80 px-3 py-1 font-mono text-[10px] font-semibold tracking-[.12em] text-[var(--text-muted)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]/80 dark:text-[var(--text-muted-light)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              DATA PLATFORM ENGINEERING
            </div>
            <h1 className="mt-6 mb-5 font-sans text-[clamp(38px,5.2vw,64px)] font-semibold leading-[1.02] tracking-[-.055em] text-[var(--text-hero)] dark:text-[var(--text-light-hero)]">
              A stronger data layer for what you&apos;re building next.
            </h1>
            <p className="m-0 max-w-[540px] text-[15px] leading-[1.7] text-[var(--text-body)] dark:text-[var(--text-light-muted)]">
              Thoughtful database design, dependable data moves, and systems
              that stay responsive as your product grows.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[5px] border border-[var(--accent)] bg-[var(--accent)] px-5 text-[12px] font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
                href="/contact?topic=database-engineering"
              >
                Talk with our team <span aria-hidden="true">→</span>
              </Link>
              <Link
                className="inline-flex min-h-11 items-center justify-center rounded-[5px] border border-[var(--border-light)] bg-white/80 px-5 text-[12px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-white dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]/80 dark:text-[var(--text-light)] dark:hover:bg-[var(--surface-hover-dark)]"
                href="#capabilities"
              >
                Explore our approach
              </Link>
            </div>
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 p-0 text-[11px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
              {["Clear migration plans", "Measured performance work", "Knowledge transfer"].map(
                (highlight) => (
                  <li className="flex items-center gap-1.5" key={highlight}>
                    <span className="text-[var(--accent)]" aria-hidden="true">
                      ✓
                    </span>
                    {highlight}
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
        <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-[.8fr_1.2fr] gap-14 max-[760px]:grid-cols-1 max-[760px]:gap-7 max-[560px]:w-[calc(100%-32px)]">
          <SectionHeading
            eyebrow="A PRACTICAL FOUNDATION"
            title="Make the data layer work for the whole product."
          />
          <div className="space-y-4 text-[13px] leading-[1.75] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            <p className="m-0">
              A database can quietly become the bottleneck behind slow
              experiences, fragile releases, and rising infrastructure bills.
              We help teams understand what is happening beneath the
              application and improve the system where it matters.
            </p>
            <p className="m-0">
              From a focused performance review to a larger platform change, we
              work with your engineers to make decisions grounded in actual
              access patterns, operational needs, and future plans.
            </p>
          </div>
        </div>
      </section>

      <section
        id="capabilities"
        className="border-b border-[var(--border-light)] bg-[var(--surface-hero)]/55 py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12"
      >
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <SectionHeading
            eyebrow="WHAT WE DO"
            title="Database work for the demands of production."
            description="Bring us a specific challenge or a broader platform goal. We focus on changes your team can understand, verify, and maintain."
          />
          <div className="mt-9 grid grid-cols-3 gap-px overflow-hidden rounded-[7px] border border-[var(--border-light)] bg-[var(--border-light)] dark:border-[var(--border-dark)] dark:bg-[var(--border-dark)] max-[760px]:grid-cols-2 max-[560px]:grid-cols-1">
            {capabilities.map((capability) => (
              <article
                className="group min-h-[190px] bg-white p-6 transition-colors hover:bg-white/70 dark:bg-[var(--surface-raised-dark)] dark:hover:bg-[var(--surface-hover-dark)]"
                key={capability.number}
              >
                <span className="font-mono text-[10px] font-semibold tracking-[.1em] text-[var(--accent)]">
                  {capability.number}
                </span>
                <h3 className="mt-5 mb-2 font-sans text-[15px] font-semibold tracking-[-.02em] text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)] dark:text-[var(--text-light)]">
                  {capability.title}
                </h3>
                <p className="m-0 text-[12px] leading-[1.7] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                  {capability.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <SectionHeading
            eyebrow="HOW WE WORK"
            title="A clear path from investigation to ownership."
          />
          <ol className="mt-9 grid grid-cols-4 gap-5 p-0 max-[900px]:grid-cols-2 max-[560px]:grid-cols-1">
            {engagementSteps.map((step) => (
              <li
                className="list-none border-t border-[var(--border-light)] pt-5 dark:border-[var(--border-dark)]"
                key={step.number}
              >
                <span className="font-mono text-[10px] font-semibold tracking-[.1em] text-[var(--accent)]">
                  {step.number}
                </span>
                <h3 className="mt-3 mb-2 font-sans text-[15px] font-semibold text-[var(--text-primary)] dark:text-[var(--text-light)]">
                  {step.title}
                </h3>
                <p className="m-0 text-[12px] leading-[1.7] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b border-[var(--border-light)] bg-[var(--surface-hero)]/55 py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <SectionHeading
              eyebrow="PLATFORMS"
              title="Experience across the database landscape."
              description="We work with the system you have and help evaluate alternatives when your requirements call for a change."
            />
            <Link
              className="mb-1 inline-flex items-center gap-2 text-[12px] font-semibold text-[var(--accent)] hover:underline"
              href="/contact?topic=data-platforms"
            >
              Ask about your stack <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-3 max-[760px]:grid-cols-2 max-[560px]:grid-cols-1">
            {databasePlatforms.map(([name, description], index) => (
              <div
                className="flex min-h-[104px] items-start gap-4 rounded-[6px] border border-[var(--border-light)] bg-white p-5 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]"
                key={name}
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[5px] border border-[var(--border-light)] font-mono text-[9px] font-semibold text-[var(--accent)] dark:border-[var(--border-dark)]">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="m-0 text-[13px] font-semibold text-[var(--text-primary)] dark:text-[var(--text-light)]">
                    {name}
                  </h3>
                  <p className="mt-1.5 mb-0 text-[11px] leading-[1.6] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
        <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-[.7fr_1.3fr] gap-12 max-[760px]:grid-cols-1 max-[760px]:gap-7 max-[560px]:w-[calc(100%-32px)]">
          <SectionHeading
            eyebrow="QUESTIONS"
            title="A few things teams ask before getting started."
          />
          <div className="divide-y divide-[var(--border-light)] border-y border-[var(--border-light)] dark:divide-[var(--border-dark)] dark:border-[var(--border-dark)]">
            {questions.map((item, index) => (
              <details className="group" key={item.question} open={index === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[13px] font-semibold text-[var(--text-primary)] marker:hidden hover:text-[var(--accent)] dark:text-[var(--text-light)]">
                  {item.question}
                  <span
                    aria-hidden="true"
                    className="shrink-0 font-mono text-base font-normal text-[var(--text-muted)] group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-[680px] pb-5 m-0 text-[12px] leading-[1.7] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--surface-hero)] bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line)_1px,transparent_1px)] bg-[length:48px_48px] py-16 dark:bg-[var(--surface-dark)] max-[560px]:py-12">
        <div className="mx-auto w-[min(920px,calc(100%-48px))] rounded-[7px] border border-[var(--border-light)] bg-white px-6 py-11 text-center shadow-[0_6px_24px_rgba(15,23,42,.03)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] max-[560px]:w-[calc(100%-32px)]">
          <span className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase">
            LET&apos;S TALK DATA
          </span>
          <h2 className="mt-3 mb-2.5 font-sans text-[clamp(24px,2.8vw,32px)] font-semibold tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            Have a database challenge to work through?
          </h2>
          <p className="mx-auto mb-6 max-w-[520px] text-[12.5px] leading-[1.7] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
            Tell us what is slowing your team down. We can help you find a
            practical next step before you commit to a larger change.
          </p>
          <Link
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-[5px] border border-[var(--accent)] bg-[var(--accent)] px-5 text-[11.5px] font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
            href="/contact?topic=database-engineering"
          >
            Start a conversation <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </SitePageShell>
  );
}
