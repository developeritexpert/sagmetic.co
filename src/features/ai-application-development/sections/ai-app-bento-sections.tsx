export function AiAppBentoSections() {
  return (
    <>
      {/* 01 / COGNITIVE ENGINE — 6-Card Bento Grid */}
      <section
        id="orchestration"
        className="bg-white py-20 dark:bg-[var(--surface-dark)] max-[560px]:py-14"
      >
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="max-w-[620px]">
            <div className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase">
              01 / COGNITIVE ENGINE
            </div>
            <h2 className="mt-2.5 mb-2 font-sans text-[clamp(28px,3.2vw,40px)] font-semibold leading-[1.12] tracking-[-.03em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              Autonomous Agent &amp; App Orchestration
            </h2>
            <p className="m-0 text-[14.5px] leading-[1.6] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              Visual workflow state, deterministic JSON contracts, retrieval weighting, and live
              execution telemetry built directly into your application backend.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {/* Card 1: Workflow Editor */}
            <div className="rounded-2xl border border-[var(--border-light)] bg-[var(--surface-hover)]/45 p-5 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
              <div className="text-[12.5px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                Workflow Router
              </div>
              <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-[var(--border-light)] bg-white p-4 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
                <span className="rounded-md border border-blue-200 bg-blue-50 px-2.5 py-1 font-mono text-[10px] font-semibold text-blue-700">
                  Trigger
                </span>
                <span className="h-px flex-1 border-t border-dashed border-slate-300" />
                <div className="flex flex-col gap-1.5">
                  <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[9.5px] font-semibold text-emerald-700">
                    RAG Query
                  </span>
                  <span className="rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 font-mono text-[9.5px] font-semibold text-amber-800">
                    Tool Action
                  </span>
                </div>
              </div>
            </div>

            {/* Card 2: Agent Logic */}
            <div className="rounded-2xl border border-[var(--border-light)] bg-[var(--surface-hover)]/45 p-5 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
              <div className="text-[12.5px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                Deterministic Branching
              </div>
              <div className="mt-4 space-y-2 rounded-xl border border-[var(--border-light)] bg-white p-3.5 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
                {[
                  { label: "Validate User Scope", badge: "RBAC" },
                  { label: "Execute Typed Tool", badge: "IDEMPOTENT" },
                  { label: "Return Grounded JSON", badge: "SCHEMA" },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between rounded-lg border border-[var(--border-light)] px-2.5 py-1.5 text-[11px] dark:border-[var(--border-dark)]"
                  >
                    <span className="font-medium text-[var(--text-heading)] dark:text-[var(--text-light)]">
                      {row.label}
                    </span>
                    <span className="font-mono text-[9px] font-semibold text-[var(--accent)]">
                      {row.badge}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Card 3: Structured Output Code */}
            <div className="rounded-2xl border border-[var(--border-light)] bg-[var(--surface-hover)]/45 p-5 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
              <div className="text-[12.5px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                Typed Output Contracts
              </div>
              <pre className="mt-4 mb-0 overflow-x-auto rounded-xl border border-[var(--border-light)] bg-slate-950 p-3.5 font-mono text-[10px] leading-[1.6] text-slate-200 dark:border-[var(--border-dark)]">
{`{
  "intent": "invoice_lookup",
  "confidence": 0.98,
  "citations": ["doc_482"],
  "requiresApproval": false
}`}
              </pre>
            </div>

            {/* Card 4: Guardrail Activation */}
            <div className="rounded-2xl border border-[var(--border-light)] bg-[var(--surface-hover)]/45 p-5 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
              <div className="text-[12.5px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                Safety &amp; Guardrails
              </div>
              <div className="mt-4 space-y-2.5">
                {[
                  { title: "PII Redaction Filter", desc: "Masks emails, SSNs & API keys pre-prompt" },
                  { title: "Citation Enforcement", desc: "Refuses unsupported claims automatically" },
                ].map((g) => (
                  <div
                    key={g.title}
                    className="flex items-start gap-2.5 rounded-xl border border-[var(--border-light)] bg-white p-3 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]"
                  >
                    <span className="mt-0.5 h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-500" />
                    <div>
                      <div className="text-[11.5px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                        {g.title}
                      </div>
                      <div className="text-[10.5px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                        {g.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Card 5: Retrieval Sources */}
            <div className="rounded-2xl border border-[var(--border-light)] bg-[var(--surface-hover)]/45 p-5 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
              <div className="text-[12.5px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                Hybrid Context Sources
              </div>
              <div className="mt-4 space-y-2">
                {[
                  { name: "Postgres + pgvector", weight: "64%" },
                  { name: "BM25 Keyword Index", weight: "24%" },
                  { name: "Live REST / MCP APIs", weight: "12%" },
                ].map((src) => (
                  <div
                    key={src.name}
                    className="flex items-center justify-between rounded-xl border border-[var(--border-light)] bg-white px-3 py-2 text-[11px] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]"
                  >
                    <span className="font-medium text-[var(--text-heading)] dark:text-[var(--text-light)]">
                      {src.name}
                    </span>
                    <span className="font-mono text-[10px] font-semibold text-[var(--accent)]">
                      {src.weight}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Card 6: Eval Trend */}
            <div className="rounded-2xl border border-[var(--border-light)] bg-[var(--surface-hover)]/45 p-5 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
              <div className="flex items-center justify-between">
                <span className="text-[12.5px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                  Eval Accuracy
                </span>
                <span className="font-mono text-[10px] font-semibold text-emerald-600">
                  99.2% Pass
                </span>
              </div>
              <div className="mt-4 rounded-xl border border-[var(--border-light)] bg-white p-3.5 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
                <svg aria-hidden="true" viewBox="0 0 220 72" fill="none" className="h-[72px] w-full">
                  <path
                    d="M6 58 Q 42 52, 74 36 T 142 24 T 214 10"
                    stroke="var(--accent)"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                  <circle cx="214" cy="10" r="3.5" fill="var(--accent)" />
                </svg>
                <div className="mt-1 flex justify-between font-mono text-[9px] text-[var(--text-muted)]">
                  <span>Sprint 1</span>
                  <span>Sprint 2</span>
                  <span>Sprint 3</span>
                  <span>Prod</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 / MULTI-MODAL SYNAPSE */}
      <section className="border-t border-[var(--border-light)] bg-[var(--surface-hover)]/35 py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-14">
        <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-1 items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] max-[560px]:w-[calc(100%-32px)]">
          <div>
            <div className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase">
              02 / MULTI-MODAL SYNAPSE
            </div>
            <h2 className="mt-2.5 mb-3 font-sans text-[clamp(28px,3.2vw,40px)] font-semibold leading-[1.12] tracking-[-.03em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              Seamless Data Synthesis
            </h2>
            <p className="m-0 text-[14.5px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              Unify documents, voice transcripts, images, and structured SQL data into one
              searchable, permission-aware intelligence layer.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-4">
              {[
                { title: "Audio & Voice", desc: "Real-time transcription, diarization & intent." },
                { title: "Documents & Text", desc: "PDFs, tables, tickets, and knowledge bases." },
                { title: "Images & Vision", desc: "OCR, inspection, and visual classification." },
                { title: "Live App State", desc: "CRM, ERP, and Postgres records via MCP." },
              ].map((m) => (
                <div
                  key={m.title}
                  className="rounded-xl border border-[var(--border-light)] bg-white p-4 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]"
                >
                  <div className="text-[13px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                    {m.title}
                  </div>
                  <p className="mt-1 mb-0 text-[12px] leading-[1.5] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                    {m.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Animated Multi-Modal Flow */}
          <div className="relative overflow-hidden rounded-2xl border border-[var(--border-light)] bg-white p-6 shadow-[0_20px_50px_-24px_rgba(15,23,42,0.16)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
            <svg
              aria-hidden="true"
              viewBox="0 0 460 240"
              fill="none"
              className="h-auto w-full"
            >
              {/* Curved dashed streams */}
              {[
                { d: "M 92 42 C 175 42, 195 120, 270 120", color: "#3b82f6" },
                { d: "M 92 94 C 175 94, 195 120, 270 120", color: "#10b981" },
                { d: "M 92 146 C 175 146, 195 120, 270 120", color: "#8b5cf6" },
                { d: "M 92 198 C 175 198, 195 120, 270 120", color: "#f59e0b" },
              ].map((line, i) => (
                <path
                  key={i}
                  d={line.d}
                  stroke={line.color}
                  strokeWidth="1.8"
                  strokeDasharray="5 5"
                  className="animate-flow-dash"
                />
              ))}

              {/* Input Pill Nodes */}
              {[
                { y: 26, label: "Audio", color: "#3b82f6" },
                { y: 78, label: "Docs", color: "#10b981" },
                { y: 130, label: "Vision", color: "#8b5cf6" },
                { y: 182, label: "SQL / API", color: "#f59e0b" },
              ].map((n) => (
                <g key={n.label}>
                  <rect
                    x="12"
                    y={n.y}
                    width="82"
                    height="32"
                    rx="8"
                    fill="#ffffff"
                    stroke={n.color}
                    strokeWidth="1.5"
                  />
                  <text
                    x="53"
                    y={n.y + 20}
                    textAnchor="middle"
                    fill="#0f172a"
                    fontSize="11"
                    fontWeight="600"
                    fontFamily="monospace"
                  >
                    {n.label}
                  </text>
                </g>
              ))}

              {/* Unified AI Core Box */}
              <rect
                x="270"
                y="62"
                width="174"
                height="116"
                rx="14"
                fill="#0f172a"
                stroke="var(--accent)"
                strokeWidth="1.6"
              />
              <text
                x="357"
                y="108"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="12"
                fontWeight="700"
                fontFamily="sans-serif"
              >
                Unified AI Core
              </text>
              <text
                x="357"
                y="128"
                textAnchor="middle"
                fill="#94a3b8"
                fontSize="9.5"
                fontFamily="monospace"
              >
                Embeddings + Evals
              </text>
              <rect x="304" y="142" width="106" height="20" rx="10" fill="#10b981" fillOpacity="0.18" />
              <text
                x="357"
                y="155"
                textAnchor="middle"
                fill="#34d399"
                fontSize="9"
                fontWeight="600"
                fontFamily="monospace"
              >
                ● Grounded Output
              </text>
            </svg>
          </div>
        </div>
      </section>

    </>
  );
}
