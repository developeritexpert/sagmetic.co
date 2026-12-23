const TIMELINE_PHASES = [
  {
    phase: "Discovery & Architecture",
    detail: "Threat modeling, data audit, eval design",
    colStart: 1,
    badge: "100%",
    barClass: "bg-[#dc2626] text-white",
  },
  {
    phase: "Core Prototype",
    detail: "RAG pipelines, tool calling, streaming UI",
    colStart: 2,
    badge: "MVP Live",
    barClass: "bg-[#ef4444] text-white",
  },
  {
    phase: "Hardening & Evals",
    detail: "CI/CD regression tests, guardrails, load testing",
    colStart: 3,
    badge: "Eval Gate",
    barClass: "bg-[#b91c1c] text-white",
  },
  {
    phase: "Production Deployment",
    detail: "Telemetry dashboards, runbooks, team handoff",
    colStart: 4,
    badge: "GA Launch",
    barClass: "bg-[#0f172a] text-white dark:bg-slate-800",
  },
];

const WEEKS = ["WEEK 1-2", "WEEK 3-4", "WEEK 5-6", "WEEK 7-8"];

export function OpenAiTimelineSection() {
  return (
    <section className="border-b border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-14">
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <div className="max-w-[680px]">
          <h2 className="m-0 font-sans text-[clamp(28px,3.6vw,40px)] font-bold leading-[1.1] tracking-[-.04em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            From prototype to production in weeks
          </h2>
          <p className="mt-3 mb-0 text-[14.5px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            Predictable sprint cadence with transparent weekly demos, measurable
            eval gates, and zero lock-in handoffs.
          </p>
        </div>

        <div className="mt-10 overflow-x-auto rounded-xl border border-[var(--border-light)] bg-white shadow-2xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
          <div className="min-w-[760px]">
            {/* Header Row */}
            <div className="grid grid-cols-[1.45fr_1fr_1fr_1fr_1fr] border-b border-[var(--border-light)] bg-[#fafafa] font-mono text-[10.5px] font-semibold tracking-[.12em] text-[var(--text-muted)] uppercase dark:border-[var(--border-dark)] dark:bg-[#141720]">
              <div className="border-r border-[var(--border-light)] px-5 py-3.5 dark:border-[var(--border-dark)]">
                PHASE
              </div>
              {WEEKS.map((week, idx) => (
                <div
                  key={week}
                  className={`px-4 py-3.5 text-center ${
                    idx < WEEKS.length - 1
                      ? "border-r border-[var(--border-light)] dark:border-[var(--border-dark)]"
                      : ""
                  }`}
                >
                  {week}
                </div>
              ))}
            </div>

            {/* Phase Rows */}
            <div className="divide-y divide-[var(--border-light)] dark:divide-[var(--border-dark)]">
              {TIMELINE_PHASES.map((item) => (
                <div
                  key={item.phase}
                  className="group grid grid-cols-[1.45fr_1fr_1fr_1fr_1fr] items-center transition-colors duration-200 hover:bg-[#fff7f7]/70 dark:hover:bg-white/[0.03]"
                >
                  <div className="border-r border-[var(--border-light)] px-5 py-5 dark:border-[var(--border-dark)]">
                    <div className="font-sans text-[14.5px] font-semibold text-[var(--text-heading)] transition-all duration-200 group-hover:translate-x-1 group-hover:text-[var(--accent)] dark:text-[var(--text-light)]">
                      {item.phase}
                    </div>
                    <div className="mt-1 text-[12.5px] text-[var(--text-muted)] transition-transform duration-200 group-hover:translate-x-1 dark:text-[var(--text-muted-light)]">
                      {item.detail}
                    </div>
                  </div>

                  {WEEKS.map((week, idx) => (
                    <div key={week} className="px-3 py-5">
                      {idx + 1 === item.colStart && (
                        <div
                          className={`flex h-8 items-center justify-center rounded-[5px] font-mono text-[11px] font-semibold shadow-2xs transition-all duration-200 group-hover:-translate-y-0.5 group-hover:scale-[1.04] group-hover:shadow-md ${item.barClass}`}
                        >
                          {item.badge}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
