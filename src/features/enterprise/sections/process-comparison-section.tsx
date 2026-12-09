const process = {
  heading: "How an enterprise build runs.",
  description:
    "Structured delivery with clear checkpoints for security, architecture, and business stakeholders.",
  steps: [
    {
      number: "01",
      title: "Understand",
      description:
        "Map workflows, interview stakeholders, and audit existing systems and compliance constraints.",
    },
    {
      number: "02",
      title: "Architect",
      description:
        "Define data boundaries, RBAC policies, integration contracts, and infrastructure blueprints.",
    },
    {
      number: "03",
      title: "Build",
      description:
        "Ship tested vertical slices every sprint into a staging environment you can inspect.",
    },
    {
      number: "04",
      title: "Harden",
      description:
        "Run load tests, security checks, SSO verification, and disaster-recovery drills.",
    },
    {
      number: "05",
      title: "Deliver & evolve",
      description:
        "Roll out cleanly to users, train internal teams, and transition or continue on retainer.",
    },
  ],
};

const comparison = {
  heading: "In-house hire vs. a Sagmetic enterprise team.",
  description:
    "When time-to-delivery, cross-functional coverage, and architecture experience matter.",
  headers: ["Dimension", "Hiring in-house", "Sagmetic enterprise team"],
  rows: [
    [
      "Time to first commit",
      "3 – 6 months of recruiting & onboarding",
      "10 business days to kickoff",
    ],
    [
      "Skill coverage",
      "Multiple separate hires for frontend, backend, DevOps, QA",
      "Integrated senior squad from day one",
    ],
    [
      "Architecture & compliance",
      "Depends on who you manage to hire",
      "Proven patterns for RBAC, SSO, and SOC 2",
    ],
    [
      "Fixed overhead",
      "Permanent payroll, benefits, and management load",
      "Scales up for delivery, scales down at handoff",
    ],
    [
      "Code & IP ownership",
      "100% yours",
      "100% yours in your repo and cloud",
    ],
  ],
};

export function EnterpriseProcessComparisonSection() {
  return (
    <>
      <section className="border-t border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="max-w-[540px]">
            <h2 className="m-0 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              {process.heading}
            </h2>
            <p className="mt-3 mb-0 text-[13.5px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              {process.description}
            </p>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-5 max-[960px]:grid-cols-2 max-[560px]:grid-cols-1">
            {process.steps.map((step) => (
              <div
                className="rounded-xl border border-[var(--border-light)] bg-[var(--surface-hero)]/55 p-6 shadow-2xs transition hover:border-[var(--accent)]/45 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]"
                key={step.number}
              >
                <span className="font-mono text-[10.5px] font-semibold text-[var(--accent)]">
                  {step.number}
                </span>
                <h3 className="mt-2.5 mb-0 font-sans text-[15.5px] font-semibold text-[var(--text-primary)] dark:text-[var(--text-light)]">
                  {step.title}
                </h3>
                <p className="mt-2 mb-0 text-[12.5px] leading-[1.6] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="max-w-[540px]">
            <h2 className="m-0 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              {comparison.heading}
            </h2>
            <p className="mt-3 mb-0 text-[13.5px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              {comparison.description}
            </p>
          </div>
          <div className="mt-8 overflow-x-auto rounded-xl border border-[var(--border-light)] shadow-2xs dark:border-[var(--border-dark)]">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[var(--border-light)] bg-[var(--surface-hero)] font-sans text-[11.5px] font-semibold text-[var(--text-heading)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-light)]">
                  {comparison.headers.map((header) => (
                    <th className="px-5 py-3.5 font-semibold" key={header}>
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-light)] text-[12px] dark:divide-[var(--border-dark)]">
                {comparison.rows.map((row) => (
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
    </>
  );
}
