import Image from "next/image";
import Link from "next/link";

const ENGAGEMENTS = [
  {
    title: "Discovery & Roadmap",
    bullets: ["Process & bottleneck audit", "ROI & unit-cost model", "Architecture blueprint"],
    cta: { label: "View Scope", href: "/contact?topic=workflow-automation" },
    featured: false,
  },
  {
    title: "Prototype Build",
    bullets: ["Production workflow engine", "Human-in-the-loop gates", "4–6 week delivery"],
    cta: { label: "Start Prototype", href: "/contact?topic=workflow-automation" },
    featured: true,
  },
  {
    title: "Automation Operations",
    bullets: ["Continuous eval optimization", "Telemetry & alerting", "SLA retainer support"],
    cta: { label: "Meet the Team", href: "/dedicated-teams" },
    featured: false,
  },
];

export function WorkflowSections() {
  return (
    <>
      {/* Clean Editorial Narrative Section */}
      <section className="border-t border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-14">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <h2 className="m-0 max-w-[920px] font-sans text-[clamp(30px,3.6vw,44px)] font-bold leading-[1.12] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            Workflows we&apos;ve shipped across every department.
          </h2>
          <p className="mt-5 mb-0 max-w-[680px] text-[17px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-light-muted)] max-[560px]:text-[15.5px]">
            Anyone can wire a prompt to a webhook. The gap between that demo and an automated
            workflow your finance, support, legal, and engineering teams rely on every day is where
            most projects stall.
          </p>
          <p className="mt-5 mb-0 max-w-[680px] text-[14.5px] leading-[1.7] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
            Production automation needs idempotent retries so duplicate events never double-process,
            strict schema validation so CRM and ERP writes stay clean, human-in-the-loop escalation
            when confidence drops, and full audit trails across every step. That is the engineering
            we ship across customer service, finance, legal, sales, product, and onboarding.
          </p>
        </div>
      </section>

      {/* Humans in the loop, by design */}
      <section className="border-t border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-14">
        <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-1 items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] max-[560px]:w-[calc(100%-32px)]">
          <div>
            <h2 className="m-0 font-sans text-[clamp(28px,3.2vw,38px)] font-semibold leading-[1.12] tracking-[-.03em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              Humans in the loop, by design.
            </h2>
            <p className="mt-3.5 mb-0 text-[14.5px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              Detailed step-by-step workflow nodes handle autonomous routing and extraction,
              handing off cleanly to human-in-the-loop review when confidence drops below
              threshold.
            </p>
          </div>

          <div className="relative">
            <Image
              src="/workflow-automation/human-in-the-loop.webp"
              alt="Autonomous Workflow with Human-in-the-Loop Escalation"
              width={1000}
              height={700}
              className="h-auto w-full object-contain mix-blend-multiply drop-shadow-[0_20px_44px_rgba(15,23,42,0.08)] dark:mix-blend-normal"
            />
          </div>
        </div>
      </section>

      {/* What automation should cost — and return */}
      <section className="border-t border-[var(--border-light)] bg-[var(--surface-hover)]/35 py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-14">
        <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-1 items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] max-[560px]:w-[calc(100%-32px)]">
          <div>
            <h2 className="m-0 font-sans text-[clamp(28px,3.2vw,38px)] font-semibold leading-[1.12] tracking-[-.03em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              What automation should cost — and return.
            </h2>
            <p className="mt-3.5 mb-0 text-[14.5px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              Clear unit economics, measurable ROI, and predictable compute costs tracked against
              manual hours saved.
            </p>
          </div>

          <div className="relative">
            <Image
              src="/workflow-automation/analytics-roi.webp"
              alt="Workflow Automation Analytics and ROI Dashboard"
              width={1000}
              height={700}
              className="h-auto w-full object-contain mix-blend-multiply drop-shadow-[0_20px_44px_rgba(15,23,42,0.08)] dark:mix-blend-normal"
            />
          </div>
        </div>
      </section>

      {/* How automation projects engage with us */}
      <section className="border-t border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-14">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mx-auto max-w-[600px] text-center">
            <h2 className="m-0 font-sans text-[clamp(28px,3.2vw,38px)] font-semibold leading-[1.12] tracking-[-.03em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              How automation projects engage with us.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {ENGAGEMENTS.map((item) => (
              <div
                key={item.title}
                className={`flex flex-col justify-between rounded-2xl border bg-white p-6 dark:bg-[var(--surface-raised-dark)] ${
                  item.featured
                    ? "border-[var(--accent)] shadow-[0_20px_45px_-24px_rgba(220,38,38,0.28)]"
                    : "border-[var(--border-light)] dark:border-[var(--border-dark)]"
                }`}
              >
                <div>
                  <h3 className="m-0 font-sans text-[19px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                    {item.title}
                  </h3>
                  <ul className="mt-5 mb-0 list-none space-y-2.5 p-0 text-[13px] font-medium text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                    {item.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2">
                        <span className="text-[var(--accent)]">✓</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={item.cta.href}
                  className={`mt-7 inline-flex min-h-10 items-center justify-center rounded-md px-4 text-[12.5px] font-semibold transition-colors ${
                    item.featured
                      ? "bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)]"
                      : "border border-[var(--border-light)] bg-[var(--surface-hover)] text-[var(--text-heading)] hover:border-[var(--accent)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] dark:text-[var(--text-light)]"
                  }`}
                >
                  {item.cta.label}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
