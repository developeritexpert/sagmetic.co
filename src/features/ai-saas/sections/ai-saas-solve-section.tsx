import Image from "next/image";

export function AiSaasSolveSection() {
  return (
    <>
      {/* Four things every AI SaaS has to solve */}
      <section className="border-t border-[var(--border-light)] bg-[var(--surface-hover)]/35 py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-14">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="max-w-[600px]">
            <h2 className="m-0 font-sans text-[clamp(28px,3.2vw,38px)] font-semibold leading-[1.12] tracking-[-.03em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              Four things every AI SaaS has to solve.
            </h2>
            <p className="mt-2.5 mb-0 text-[14.5px] leading-[1.6] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              The technical foundation required to keep margins healthy, tenants isolated, and
              outputs reliable at scale.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* Card 1: Cost & performance optimization */}
            <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-light)] bg-white p-6 shadow-2xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
              <div className="grid grid-cols-1 items-center gap-5 sm:grid-cols-[1.1fr_0.9fr]">
                <div>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] font-mono text-sm font-bold text-[var(--accent)]">
                    $
                  </span>
                  <h3 className="mt-4 mb-2 font-sans text-[18px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                    Cost &amp; performance optimization
                  </h3>
                  <p className="m-0 text-[13px] leading-[1.6] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                    Semantic caching, prompt compression, and tiered model routing keep per-tenant
                    gross margins predictable as usage grows.
                  </p>
                </div>

                <div className="rounded-xl border border-[var(--border-light)] bg-[var(--surface-hover)]/45 p-4 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
                  <div className="font-mono text-[10px] text-[var(--text-muted)]">
                    TOKEN EFFICIENCY
                  </div>
                  <div className="mt-1 font-sans text-[20px] font-bold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                    -44% <span className="text-[11px] font-normal text-[var(--text-muted)]">inference cost</span>
                  </div>
                  <svg aria-hidden="true" viewBox="0 0 180 54" fill="none" className="mt-2 h-12 w-full">
                    <path
                      d="M4 44 C 36 38, 54 26, 86 30 S 134 12, 176 8"
                      stroke="var(--accent)"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    <circle cx="176" cy="8" r="3" fill="var(--accent)" />
                  </svg>
                  <div className="mt-1 flex justify-between font-mono text-[9.5px]">
                    <span className="text-[var(--text-muted)]">Cache Hit: 42%</span>
                    <span className="font-semibold text-[var(--accent)]">P95: 310ms</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2: Multi-tenant context isolation */}
            <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-light)] bg-white p-6 shadow-2xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
              <div className="grid grid-cols-1 items-center gap-5 sm:grid-cols-[1.05fr_0.95fr]">
                <div>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] font-mono text-sm font-bold text-[var(--accent)]">
                    ⊞
                  </span>
                  <h3 className="mt-4 mb-2 font-sans text-[18px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                    Multi-tenant context isolation
                  </h3>
                  <p className="m-0 text-[13px] leading-[1.6] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                    Row-level security (RLS), per-tenant vector namespaces, and scoped retrieval
                    prevent cross-customer context leakage.
                  </p>
                </div>

                <div className="flex items-center justify-center rounded-xl border border-[var(--border-light)] bg-[var(--surface-hover)]/45 p-4 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
                  <svg aria-hidden="true" viewBox="0 0 180 118" fill="none" className="h-28 w-auto">
                    {/* Bottom layer */}
                    <path d="M90 66 L158 90 L90 114 L22 90 Z" fill="var(--accent)" fillOpacity="0.12" stroke="var(--accent)" strokeOpacity="0.4" strokeWidth="1.2" />
                    {/* Middle layer */}
                    <path d="M90 40 L158 64 L90 88 L22 64 Z" fill="var(--accent)" fillOpacity="0.22" stroke="var(--accent)" strokeOpacity="0.65" strokeWidth="1.3" />
                    {/* Top layer */}
                    <path d="M90 14 L158 38 L90 62 L22 38 Z" fill="#ffffff" stroke="var(--accent)" strokeWidth="1.5" />
                    <circle cx="90" cy="38" r="5" fill="var(--accent)" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Card 3: Data privacy & custom fine-tuning */}
            <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-light)] bg-white p-6 shadow-2xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
              <div className="grid grid-cols-1 items-center gap-5 sm:grid-cols-[1.15fr_0.85fr]">
                <div>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] font-mono text-sm font-bold text-[var(--accent)]">
                    🔒
                  </span>
                  <h3 className="mt-4 mb-2 font-sans text-[18px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                    Data privacy &amp; zero retention
                  </h3>
                  <p className="m-0 text-[13px] leading-[1.6] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                    Enterprise zero-data-retention endpoints or private VPC clusters ensure tenant
                    prompts never train shared models.
                  </p>
                </div>

                <div className="flex flex-col items-center justify-center gap-2.5 rounded-xl border border-[var(--border-light)] bg-[var(--surface-hover)]/45 p-4 text-center dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-[10px] font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
                    ✓ SOC 2 &amp; HIPAA Ready
                  </span>
                  <span className="rounded-md border border-[var(--border-light)] bg-white px-2.5 py-1 font-mono text-[9.5px] text-[var(--text-muted)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
                    Zero Third-Party Training
                  </span>
                </div>
              </div>
            </div>

            {/* Card 4: Iterative model evaluation */}
            <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-light)] bg-white p-6 shadow-2xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
              <div className="grid grid-cols-1 items-center gap-5 sm:grid-cols-[1.15fr_0.85fr]">
                <div>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] font-mono text-sm font-bold text-[var(--accent)]">
                    ↻
                  </span>
                  <h3 className="mt-4 mb-2 font-sans text-[18px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                    Iterative model evaluation
                  </h3>
                  <p className="m-0 text-[13px] leading-[1.6] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                    Continuous regression suites score faithfulness, latency, and JSON schema
                    adherence before every production deploy.
                  </p>
                </div>

                <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-[var(--border-light)] bg-[var(--surface-hover)]/45 p-4 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[color-mix(in_srgb,var(--accent)_35%,transparent)] bg-[color-mix(in_srgb,var(--accent)_8%,white)] px-3 py-1.5 font-mono text-[10px] font-semibold text-[var(--accent)]">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--accent)]" />
                    Live Eval Cycle
                  </span>
                  <span className="font-mono text-[10px] text-[var(--text-muted)]">
                    99.2% Golden Set Pass
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Stack Cognitive Architecture Showcase (Large crisp PNG) */}
      <section className="border-t border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-14">
        <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-1 items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] max-[560px]:w-[calc(100%-32px)]">
          <div>
            <div className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase">
              COGNITIVE ARCHITECTURE
            </div>
            <h2 className="mt-2.5 mb-3 font-sans text-[clamp(28px,3.2vw,38px)] font-semibold leading-[1.12] tracking-[-.03em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              Four isolated layers, one unified SaaS runtime.
            </h2>
            <p className="m-0 text-[14.5px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              Every request passes through strict tenant isolation, model routing, and vector
              access controls before touching your data layer.
            </p>

            <div className="mt-6 space-y-3">
              {[
                { num: "01", title: "Client / Application Layer", desc: "Streaming UI & typed API contracts" },
                { num: "02", title: "Cognitive Router & Isolation Boundary", desc: "RBAC enforcement, rate caps & fallback" },
                { num: "03", title: "Custom Fine-Tuned Models & Memory", desc: "Tiered inference & scoped context" },
                { num: "04", title: "Enterprise Secure Data / Vector Enclave", desc: "Postgres RLS & encrypted vector namespaces" },
              ].map((layer) => (
                <div
                  key={layer.num}
                  className="flex items-start gap-3 rounded-xl border border-[var(--border-light)] bg-[var(--surface-hover)]/45 px-4 py-3 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]"
                >
                  <span className="font-mono text-[11px] font-bold text-[var(--accent)]">
                    {layer.num}
                  </span>
                  <div>
                    <div className="text-[13px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                      {layer.title}
                    </div>
                    <div className="text-[11.5px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                      {layer.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative flex justify-center">
            <Image
              src="/ai-saas/cognitive-stack.webp"
              alt="Four-layer AI SaaS Cognitive Architecture Stack"
              width={1000}
              height={1010}
              className="h-auto w-full max-w-[560px] object-contain mix-blend-multiply drop-shadow-[0_22px_44px_rgba(15,23,42,0.1)] dark:mix-blend-normal"
            />
          </div>
        </div>
      </section>

    </>
  );
}
