import Image from "next/image";

const DATA_SOURCES = [
  {
    icon: "/ai-page/icon-database.svg",
    title: "Integrated vector databases",
    desc: "Postgres pgvector, Pinecone, Weaviate",
  },
  {
    icon: "/ai-page/icon-document.svg",
    title: "Document chaining pipelines",
    desc: "Ingest → Embed → Retrieve with ACLs",
  },
  {
    icon: "/ai-page/icon-workflow.svg",
    title: "API webhooks & MCP",
    desc: "Bi-directional, real-time sync",
  },
];

export function AiPlatformBento() {
  return (
    <section className="bg-white py-10 dark:bg-[var(--surface-dark)]">
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <div className="rounded-3xl border border-[var(--border-light)] bg-[#f8f9fb] p-6 sm:p-10 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
          <div className="mx-auto max-w-[600px] text-center">
            <span className="inline-block rounded-full border border-[color-mix(in_srgb,var(--accent)_25%,transparent)] bg-white px-3 py-0.5 font-mono text-[9.5px] font-semibold tracking-[.12em] text-[var(--accent)] uppercase dark:bg-[var(--surface-dark)]">
              PLATFORM SECTION
            </span>
            <h2 className="mt-3 mb-0 font-sans text-[clamp(26px,3.2vw,38px)] font-bold leading-[1.12] tracking-[-.03em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              How our platform orchestrates your{" "}
              <span className="text-[var(--accent)]">AI workflows</span>
            </h2>
          </div>

          {/* 12-Column Asymmetric Bento Grid */}
          <div className="mt-9 grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Row 1 Left: Visual Agent Node Editor */}
            <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-light)] bg-white p-6 shadow-2xs lg:col-span-7 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
              <div>
                <h3 className="m-0 font-sans text-[17px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                  Visual Agent Node Editor
                </h3>
                <p className="mt-1.5 mb-4 text-[13px] leading-[1.55] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                  Interactive workflow canvas with connected triggers, actions, and condition
                  branches.
                </p>
              </div>
              <Image
                src="/ai-page/node-editor.png"
                alt="Visual Agent Node Editor"
                width={680}
                height={340}
                className="h-auto w-full rounded-xl object-contain"
              />
            </div>

            {/* Row 1 Right: Connect Your Enterprise Data */}
            <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-light)] bg-white p-6 shadow-2xs lg:col-span-5 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
              <div>
                <h3 className="m-0 font-sans text-[17px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                  Connect Your Enterprise Data
                </h3>
                <p className="mt-1.5 mb-5 text-[13px] leading-[1.55] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                  Integrated vector databases, document-chaining pipelines, and API webhooks.
                </p>
              </div>

              <div className="space-y-3">
                {DATA_SOURCES.map((src) => (
                  <div
                    key={src.title}
                    className="flex items-center gap-3.5 rounded-xl border border-[var(--border-light)] bg-[var(--surface-hover)]/45 p-3.5 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[color-mix(in_srgb,var(--accent)_25%,transparent)] bg-[color-mix(in_srgb,var(--accent)_8%,white)]">
                      <Image src={src.icon} alt="" width={18} height={18} className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <div className="text-[13px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                        {src.title}
                      </div>
                      <div className="text-[11.5px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                        {src.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
