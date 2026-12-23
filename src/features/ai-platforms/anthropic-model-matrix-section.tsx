const CLAUDE_TIERS = [
  {
    tier: "TIER 01 · FAST",
    pill: "Sub-second",
    name: "Claude Haiku",
    description:
      "Engineered for high-speed triage, real-time customer UX, intent classification, and lightweight extraction at massive scale.",
    speed: 98,
    reasoning: 62,
    highlighted: false,
    bullets: [
      "Ticket routing & moderation",
      "Live streaming chat assistants",
    ],
  },
  {
    tier: "TIER 02 · BALANCED",
    pill: "Most Deployed",
    name: "Claude Sonnet",
    description:
      "The enterprise workhorse for agentic coding, multi-step tool orchestration, and grounded RAG pipelines over large datasets.",
    speed: 82,
    reasoning: 90,
    highlighted: true,
    bullets: [
      "Autonomous coding & PR reviews",
      "Enterprise RAG & MCP workflows",
    ],
  },
  {
    tier: "TIER 03 · DEEP",
    pill: "Flagship",
    name: "Claude Opus",
    description:
      "Built for high-stakes financial synthesis, legal contract redlining, scientific R&D, and complex multi-horizon planning.",
    speed: 54,
    reasoning: 99,
    highlighted: false,
    bullets: [
      "Financial & legal synthesis",
      "Strategic system architecture",
    ],
  },
];

export function AnthropicModelMatrixSection() {
  return (
    <section className="border-b border-[var(--border-light)] bg-[#faf8f6] py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] max-[560px]:py-14">
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-2 font-mono text-[10px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
              MODEL ROUTING
            </p>
            <h2 className="m-0 font-serif text-[clamp(30px,3.8vw,44px)] font-normal leading-[1.08] tracking-[-.025em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              Claude Model Matrix
            </h2>
          </div>
          <p className="m-0 max-w-[420px] text-[13.5px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            We route every task to the optimal Claude tier—balancing response
            latency, reasoning depth, and token economics.
          </p>
        </div>

        {/* 3 Tier Cards */}
        <div className="mt-10 grid grid-cols-3 gap-6 max-[920px]:grid-cols-1">
          {CLAUDE_TIERS.map((card) => (
            <div
              key={card.name}
              className={`flex flex-col justify-between overflow-hidden rounded-2xl border bg-white p-6 shadow-xs transition-shadow hover:shadow-md dark:bg-[var(--surface-dark)] ${
                card.highlighted
                  ? "border-[var(--accent)]/40 border-t-[3px] border-t-[var(--accent)]"
                  : "border-[var(--border-light)] dark:border-[var(--border-dark)]"
              }`}
            >
              <div>
                {/* Tier & Pill */}
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[10px] font-semibold tracking-[.12em] uppercase ${
                      card.highlighted
                        ? "text-[var(--accent)]"
                        : "text-[var(--text-muted)]"
                    }`}
                  >
                    {card.tier}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                      card.highlighted
                        ? "bg-[var(--accent)] text-white"
                        : "border border-[var(--border-light)] bg-[#fafafa] text-[var(--text-primary)] dark:border-[var(--border-dark)] dark:bg-white/5 dark:text-[var(--text-light)]"
                    }`}
                  >
                    {card.pill}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="mt-4 mb-2 font-serif text-[26px] font-normal leading-tight text-[var(--text-heading)] dark:text-[var(--text-light)]">
                  {card.name}
                </h3>
                <p className="m-0 text-[13px] leading-[1.62] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                  {card.description}
                </p>

                {/* Speed & Reasoning Bars */}
                <div className="mt-6 space-y-3.5">
                  <div>
                    <div className="mb-1.5 flex items-center justify-between font-mono text-[10.5px] text-[var(--text-muted)]">
                      <span>Speed / Latency</span>
                      <span className="font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                        {card.speed}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-black/5 dark:bg-white/10">
                      <div
                        className={`h-full rounded-full ${
                          card.highlighted
                            ? "bg-[var(--accent)]"
                            : card.speed >= 90
                              ? "bg-[#111827] dark:bg-slate-200"
                              : "bg-[#9ca3af]"
                        }`}
                        style={{ width: `${card.speed}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="mb-1.5 flex items-center justify-between font-mono text-[10.5px] text-[var(--text-muted)]">
                      <span>Reasoning Depth</span>
                      <span className="font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                        {card.reasoning}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-black/5 dark:bg-white/10">
                      <div
                        className={`h-full rounded-full ${
                          card.highlighted
                            ? "bg-[var(--accent)]"
                            : card.reasoning >= 90
                              ? "bg-[#111827] dark:bg-slate-200"
                              : "bg-[#9ca3af]"
                        }`}
                        style={{ width: `${card.reasoning}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Bullets */}
              <ul className="mt-6 mb-0 space-y-2 border-t border-[var(--border-light)] pt-4 p-0 text-[12.5px] text-[var(--text-primary)] dark:border-[var(--border-dark)] dark:text-[var(--text-light)]">
                {card.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-center gap-2">
                    <span
                      className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                        card.highlighted
                          ? "bg-[var(--accent)]"
                          : card.name === "Claude Haiku"
                            ? "bg-[#9ca3af]"
                            : "bg-[#111827] dark:bg-slate-200"
                      }`}
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
