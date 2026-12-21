import Image from "next/image";

export function AgentBentoSection() {
  return (
    <section className="bg-[var(--surface-hover)]/35 py-20 dark:bg-[var(--surface-dark)] max-[560px]:py-14">
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <div className="mx-auto max-w-[620px] text-center">
          <span className="inline-block rounded-full border border-[var(--border-light)] bg-white px-3 py-0.5 font-mono text-[10px] font-semibold text-[var(--text-muted)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
            Interactive Bento Grid
          </span>
          <h2 className="mt-3 mb-0 font-sans text-[clamp(28px,3.2vw,40px)] font-semibold leading-[1.12] tracking-[-.03em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            Five Classes of Production-Grade Agents
          </h2>
        </div>

        {/* Top 2 Balanced Cards */}
        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-light)] bg-white p-6 shadow-2xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
            <div>
              <h3 className="m-0 font-sans text-[18px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                Multi-Tool &amp; API Orchestrators
              </h3>
              <p className="mt-1.5 mb-4 text-[13px] leading-[1.55] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                Connect Slack, GitHub, AWS, and internal Postgres APIs via typed MCP contracts.
              </p>
            </div>
            <Image
              src="/agent-development/tool-orchestrator.webp"
              alt="Multi-Tool and API Orchestrators"
              width={960}
              height={720}
              className="mx-auto h-auto w-full max-w-[360px] object-contain mix-blend-multiply dark:mix-blend-normal"
            />
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-light)] bg-white p-6 shadow-2xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
            <div>
              <h3 className="m-0 font-sans text-[18px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                Enterprise Process Swarms
              </h3>
              <p className="mt-1.5 mb-4 text-[13px] leading-[1.55] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                Specialized planner, executor, and verifier agents collaborating with shared state.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-light)] bg-[var(--surface-hover)]/45 p-5 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
              {["Planner Agent", "Worker Pool", "QA Verifier"].map((role, idx) => (
                <div key={role} className="flex items-center gap-2">
                  <span className="rounded-lg border border-[var(--border-light)] bg-white px-3 py-1.5 font-mono text-[10.5px] font-semibold text-[var(--text-heading)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-light)]">
                    {role}
                  </span>
                  {idx < 2 ? (
                    <span className="font-mono text-xs text-[var(--accent)]">→</span>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom 3 Compact Cards */}
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* Card 4: Agentic Customer Co-pilots */}
          <div className="rounded-2xl border border-[var(--border-light)] bg-white p-5 shadow-2xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
            <h3 className="m-0 font-sans text-[16px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
              Agentic Customer Co-pilots
            </h3>
            <p className="mt-1.5 mb-4 text-[12.5px] leading-[1.55] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              Context-aware assistants embedded inside your app with real-time account state.
            </p>
            <div className="space-y-2 rounded-xl border border-[var(--border-light)] bg-[var(--surface-hover)]/45 p-3 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
              <div className="rounded-lg bg-white px-2.5 py-1.5 text-[11px] text-[var(--text-heading)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-light)]">
                Refund #8492 eligible · Policy verified
              </div>
              <div className="w-fit rounded-lg bg-[var(--accent)] px-2.5 py-1 font-mono text-[10px] font-semibold text-white">
                ✓ Approve Action
              </div>
            </div>
          </div>

          {/* Card 5: Code Synthesis & DevOps Agents */}
          <div className="rounded-2xl border border-[var(--border-light)] bg-white p-5 shadow-2xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
            <h3 className="m-0 font-sans text-[16px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
              Code Synthesis &amp; DevOps Agents
            </h3>
            <p className="mt-1.5 mb-4 text-[12.5px] leading-[1.55] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              Automated PR triage, test generation, and sandboxed CI remediation.
            </p>
            <pre className="m-0 overflow-x-auto rounded-xl bg-slate-950 p-3 font-mono text-[10px] leading-[1.55] text-emerald-300">
{`$ agent run --sandbox
✓ 14 unit tests passing
✓ PR #412 patch verified`}
            </pre>
          </div>

          {/* Card 6: Cognitive Research & Synthesis */}
          <div className="rounded-2xl border border-[var(--border-light)] bg-white p-5 shadow-2xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
            <h3 className="m-0 font-sans text-[16px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
              Cognitive Research &amp; Synthesis
            </h3>
            <p className="mt-1.5 mb-4 text-[12.5px] leading-[1.55] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              Cross-document synthesis with graph retrieval and cited executive briefs.
            </p>
            <div className="flex items-center justify-center rounded-xl border border-[var(--border-light)] bg-[var(--surface-hover)]/45 p-3 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
              <svg aria-hidden="true" viewBox="0 0 220 72" fill="none" className="h-16 w-full">
                <path d="M36 36 L110 18 L184 36 L110 56 Z" stroke="var(--accent)" strokeOpacity="0.45" strokeWidth="1.4" />
                <line x1="110" y1="18" x2="110" y2="56" stroke="var(--accent)" strokeOpacity="0.35" strokeWidth="1.2" />
                {[
                  [36, 36],
                  [110, 18],
                  [184, 36],
                  [110, 56],
                  [110, 37],
                ].map(([cx, cy], idx) => (
                  <circle key={idx} cx={cx} cy={cy} r={idx === 4 ? 6 : 4.5} fill="var(--accent)" />
                ))}
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
