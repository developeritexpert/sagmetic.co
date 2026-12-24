"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { ServicePageData } from "@/components/services/service-page.types";

type LakehouseTabId = "medallion" | "dlt" | "mosaic";

interface CodeLine {
  num: number;
  content: ReactNode;
}

const KW = ({ children }: { children: string }) => (
  <span className="text-red-400">{children}</span>
);
const TY = ({ children }: { children: string }) => (
  <span className="text-amber-300">{children}</span>
);
const STR = ({ children }: { children: string }) => (
  <span className="text-emerald-400">{children}</span>
);
const FN = ({ children }: { children: string }) => (
  <span className="text-sky-300">{children}</span>
);
const CMT = ({ children }: { children: string }) => (
  <span className="text-zinc-500">{children}</span>
);

const DATABRICKS_STATS: ServicePageData["stats"] = [
  { value: "4.8x", label: "Faster ETL", note: "Photon vectorized execution" },
  { value: "100%", label: "Lineage coverage", note: "Unity Catalog governance" },
  { value: "42%", label: "DBU savings", note: "Spot & Liquid Clustering" },
  { value: "<2s", label: "Streaming SLA", note: "Structured micro-batches" },
];

const LAKEHOUSE_MODES: Record<
  LakehouseTabId,
  {
    label: string;
    file: string;
    throughput: string;
    throughputPct: string;
    governance: string;
    governancePct: string;
    costEff: string;
    costEffPct: string;
    latency: string;
    latencyPct: string;
    recTitle: string;
    recDesc: string;
    raw: string;
    lines: CodeLine[];
  }
> = {
  medallion: {
    label: "Medallion ETL",
    file: "pipelines/silver_orders.py",
    throughput: "98% (Photon Vectorized)",
    throughputPct: "98%",
    governance: "100% (Unity Catalog)",
    governancePct: "100%",
    costEff: "94% (Spot + Autoscaling)",
    costEffPct: "94%",
    latency: "91% (Liquid Clustering)",
    latencyPct: "91%",
    recTitle: "Bronze → Silver → Gold Lakehouse",
    recDesc:
      "Ideal for unifying raw event streams, ERP extracts, and SaaS CDC feeds into ACID-compliant Delta tables with Liquid Clustering and automatic Z-order optimization.",
    raw: `# pipelines/silver_orders.py
from pyspark.sql import functions as F

df = (
    spark.readStream.table("prod.bronze.raw_orders")
    .withWatermark("event_ts", "10 minutes")
    .dropDuplicates(["order_id"])
    .withColumn("net_usd", F.col("amount") - F.col("discount"))
)

(
    df.writeStream.format("delta")
    .option("checkpointLocation", "/Volumes/prod/checkpoints/orders")
    .trigger(availableNow=True)
    .toTable("prod.silver.clean_orders")
)`,
    lines: [
      { num: 1, content: <CMT># pipelines/silver_orders.py</CMT> },
      {
        num: 2,
        content: (
          <>
            <KW>from</KW> pyspark.sql <KW>import</KW> functions <KW>as</KW> F
          </>
        ),
      },
      { num: 3, content: "\u00A0" },
      { num: 4, content: "df = (" },
      {
        num: 5,
        content: (
          <>
            {"    "}spark.readStream.<FN>table</FN>(
            <STR>&quot;prod.bronze.raw_orders&quot;</STR>)
          </>
        ),
      },
      {
        num: 6,
        content: (
          <>
            {"    "}.<FN>withWatermark</FN>(
            <STR>&quot;event_ts&quot;</STR>, <STR>&quot;10 minutes&quot;</STR>)
          </>
        ),
      },
      {
        num: 7,
        content: (
          <>
            {"    "}.<FN>dropDuplicates</FN>([
            <STR>&quot;order_id&quot;</STR>])
          </>
        ),
      },
      {
        num: 8,
        content: (
          <>
            {"    "}.<FN>withColumn</FN>(
            <STR>&quot;net_usd&quot;</STR>, F.col(<STR>&quot;amount&quot;</STR>) - F.col(<STR>&quot;discount&quot;</STR>))
          </>
        ),
      },
      { num: 9, content: ")" },
      { num: 10, content: "\u00A0" },
      { num: 11, content: "(" },
      {
        num: 12,
        content: (
          <>
            {"    "}df.writeStream.<FN>format</FN>(<STR>&quot;delta&quot;</STR>)
          </>
        ),
      },
      {
        num: 13,
        content: (
          <>
            {"    "}.<FN>option</FN>(
            <STR>&quot;checkpointLocation&quot;</STR>,{" "}
            <STR>&quot;/Volumes/prod/checkpoints/orders&quot;</STR>)
          </>
        ),
      },
      {
        num: 14,
        content: (
          <>
            {"    "}.<FN>trigger</FN>(availableNow=<TY>True</TY>)
          </>
        ),
      },
      {
        num: 15,
        content: (
          <>
            {"    "}.<FN>toTable</FN>(<STR>&quot;prod.silver.clean_orders&quot;</STR>)
          </>
        ),
      },
      { num: 16, content: ")" },
    ],
  },
  dlt: {
    label: "Delta Live Tables",
    file: "dlt/gold_revenue.sql",
    throughput: "96% (Serverless DLT)",
    throughputPct: "96%",
    governance: "99% (Data Expectations)",
    governancePct: "99%",
    costEff: "95% (Auto-Managed Compute)",
    costEffPct: "95%",
    latency: "94% (Continuous / Triggered)",
    latencyPct: "94%",
    recTitle: "Declarative Pipelines with Expectations",
    recDesc:
      "Best when data teams need built-in quality contracts, automated dependency DAG resolution, and serverless autoscaling without managing cluster lifecycles.",
    raw: `-- dlt/gold_revenue.sql
CREATE OR REFRESH STREAMING TABLE prod.gold.daily_revenue (
  CONSTRAINT valid_amount EXPECT (gross_usd > 0) ON VIOLATION DROP ROW
)
CLUSTER BY (tenant_id, order_date)
AS SELECT
  tenant_id,
  DATE(event_ts) AS order_date,
  SUM(net_usd) AS gross_usd,
  COUNT(*) AS order_count
FROM STREAM(prod.silver.clean_orders)
GROUP BY tenant_id, DATE(event_ts);`,
    lines: [
      { num: 1, content: <CMT>-- dlt/gold_revenue.sql</CMT> },
      {
        num: 2,
        content: (
          <>
            <KW>CREATE OR REFRESH STREAMING TABLE</KW> prod.gold.daily_revenue (
          </>
        ),
      },
      {
        num: 3,
        content: (
          <>
            {"  "}
            <KW>CONSTRAINT</KW> valid_amount <KW>EXPECT</KW> (gross_usd &gt;{" "}
            <TY>0</TY>) <KW>ON VIOLATION DROP ROW</KW>
          </>
        ),
      },
      { num: 4, content: ")" },
      {
        num: 5,
        content: (
          <>
            <KW>CLUSTER BY</KW> (tenant_id, order_date)
          </>
        ),
      },
      {
        num: 6,
        content: (
          <>
            <KW>AS SELECT</KW>
          </>
        ),
      },
      { num: 7, content: "  tenant_id," },
      {
        num: 8,
        content: (
          <>
            {"  "}
            <FN>DATE</FN>(event_ts) <KW>AS</KW> order_date,
          </>
        ),
      },
      {
        num: 9,
        content: (
          <>
            {"  "}
            <FN>SUM</FN>(net_usd) <KW>AS</KW> gross_usd,
          </>
        ),
      },
      {
        num: 10,
        content: (
          <>
            {"  "}
            <FN>COUNT</FN>(*) <KW>AS</KW> order_count
          </>
        ),
      },
      {
        num: 11,
        content: (
          <>
            <KW>FROM STREAM</KW>(prod.silver.clean_orders)
          </>
        ),
      },
      {
        num: 12,
        content: (
          <>
            <KW>GROUP BY</KW> tenant_id, <FN>DATE</FN>(event_ts);
          </>
        ),
      },
    ],
  },
  mosaic: {
    label: "Mosaic AI & Vector",
    file: "ai/vector_index.py",
    throughput: "95% (Delta Sync Index)",
    throughputPct: "95%",
    governance: "100% (Row/Col ACLs)",
    governancePct: "100%",
    costEff: "92% (Model Serving GPU)",
    costEffPct: "92%",
    latency: "97% (<35ms Vector Query)",
    latencyPct: "97%",
    recTitle: "Governed RAG & MLflow Serving",
    recDesc:
      "Built for enterprise AI teams indexing Delta Lake documents directly into Mosaic AI Vector Search with automatic Delta Sync and Unity Catalog permissions.",
    raw: `# ai/vector_index.py
from databricks.vector_search.client import VectorSearchClient

vsc = VectorSearchClient()
index = vsc.create_delta_sync_index(
    endpoint_name="prod-rag-endpoint",
    source_table_name="prod.gold.kb_chunks",
    index_name="prod.gold.kb_chunks_idx",
    pipeline_type="TRIGGERED",
    primary_key="chunk_id",
    embedding_source_column="text",
    embedding_model_endpoint_name="databricks-bge-large-en",
)`,
    lines: [
      { num: 1, content: <CMT># ai/vector_index.py</CMT> },
      {
        num: 2,
        content: (
          <>
            <KW>from</KW> databricks.vector_search.client <KW>import</KW>{" "}
            VectorSearchClient
          </>
        ),
      },
      { num: 3, content: "\u00A0" },
      {
        num: 4,
        content: (
          <>
            vsc = <FN>VectorSearchClient</FN>()
          </>
        ),
      },
      {
        num: 5,
        content: (
          <>
            index = vsc.<FN>create_delta_sync_index</FN>(
          </>
        ),
      },
      {
        num: 6,
        content: (
          <>
            {"    "}endpoint_name=<STR>&quot;prod-rag-endpoint&quot;</STR>,
          </>
        ),
      },
      {
        num: 7,
        content: (
          <>
            {"    "}source_table_name=<STR>&quot;prod.gold.kb_chunks&quot;</STR>
            ,
          </>
        ),
      },
      {
        num: 8,
        content: (
          <>
            {"    "}index_name=<STR>&quot;prod.gold.kb_chunks_idx&quot;</STR>,
          </>
        ),
      },
      {
        num: 9,
        content: (
          <>
            {"    "}pipeline_type=<STR>&quot;TRIGGERED&quot;</STR>,
          </>
        ),
      },
      {
        num: 10,
        content: (
          <>
            {"    "}primary_key=<STR>&quot;chunk_id&quot;</STR>,
          </>
        ),
      },
      {
        num: 11,
        content: (
          <>
            {"    "}embedding_source_column=<STR>&quot;text&quot;</STR>,
          </>
        ),
      },
      {
        num: 12,
        content: (
          <>
            {"    "}embedding_model_endpoint_name=
            <STR>&quot;databricks-bge-large-en&quot;</STR>,
          </>
        ),
      },
      { num: 13, content: ")" },
    ],
  },
};

const CAPABILITIES = [
  {
    num: "01",
    title: "Medallion Lakehouse Design",
    desc: "Architect Bronze, Silver, and Gold Delta Lake layers with Liquid Clustering, schema evolution, and automated compaction.",
    tags: ["Delta Lake", "Liquid Clustering"],
  },
  {
    num: "02",
    title: "Unity Catalog Governance",
    desc: "Centralized fine-grained RBAC, row/column masking, automated column-level lineage, and cross-workspace catalog federation.",
    tags: ["Unity Catalog", "Data Lineage"],
  },
  {
    num: "03",
    title: "Photon & Spark Tuning",
    desc: "Eliminate data skew, spill-to-disk, and small-file overhead using Photon vectorized execution and adaptive query plans.",
    tags: ["Photon", "PySpark"],
  },
  {
    num: "04",
    title: "Delta Live Tables & CDC",
    desc: "Build declarative batch and streaming pipelines with built-in data quality expectations and Debezium/Lakeflow CDC ingestion.",
    tags: ["DLT", "Structured Streaming"],
  },
  {
    num: "05",
    title: "Mosaic AI & MLflow",
    desc: "Train, register, and deploy fine-tuned LLMs and classical ML models with Feature Store, Vector Search, and GPU Model Serving.",
    tags: ["MLflow", "Vector Search"],
  },
  {
    num: "06",
    title: "DBU FinOps & Asset Bundles",
    desc: "Codify every workspace, job, and cluster policy via Databricks Asset Bundles (DABs) and Terraform with strict DBU budgets.",
    tags: ["Asset Bundles", "FinOps"],
  },
];

const DATABRICKS_FAQS = [
  {
    question: "Can you migrate our legacy Hive, Redshift, or Snowflake workloads to Databricks?",
    paragraphs: [
      "Yes. We run automated SQL and schema assessments, convert legacy pipelines into Unity Catalog Delta tables and Databricks SQL, validate row-level parity in parallel, and cut over with zero BI downtime.",
    ],
  },
  {
    question: "How do you reduce Databricks DBU and cloud compute bills?",
    paragraphs: [
      "We combine Photon SQL warehouses, spot-instance worker pools, Serverless DLT/Jobs, Liquid Clustering to cut I/O scans, and automated cluster termination policies—typically lowering monthly DBU spend by 35–45%.",
    ],
  },
  {
    question: "Do you deploy everything via Infrastructure as Code?",
    paragraphs: [
      "Always. Every catalog, schema, permission grant, cluster policy, and pipeline is delivered in Git using Terraform and Databricks Asset Bundles (DABs) for repeatable CI/CD across dev, staging, and prod.",
    ],
  },
  {
    question: "Can you connect Databricks directly to our RAG and AI applications?",
    paragraphs: [
      "Yes. We wire Mosaic AI Vector Search directly to your governed Gold Delta tables with Delta Sync, ensuring your LLM endpoints inherit Unity Catalog access controls automatically.",
    ],
  },
];

export function DatabricksPageSections() {
  const [tab, setTab] = useState<LakehouseTabId>("medallion");
  const [copied, setCopied] = useState(false);

  const current = LAKEHOUSE_MODES[tab];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(current.raw);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      {/* SECTION 01 — SPLIT LEFT CONTENT + FULL-BLEED RIGHT VISUAL (#overview) */}
      <section
        id="overview"
        className="relative overflow-hidden border-b border-[#E4E4E2] bg-white"
      >
        {/* Right Half Full-Bleed Visual with Narrow Edge Fade */}
        <div className="relative h-[340px] w-full overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[48%]">
          <img
            src="/cloud/databricks.webp"
            alt="Databricks Medallion Lakehouse and Unity Catalog architecture"
            className="h-full w-full select-none object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent lg:inset-y-0 lg:right-auto lg:left-0 lg:h-full lg:w-16 lg:bg-gradient-to-r lg:from-white lg:to-transparent"
          />
        </div>

        <div className="relative z-10 mx-auto flex w-[min(1160px,calc(100%-48px))] items-center py-10 max-[560px]:w-[calc(100%-32px)] lg:min-h-[540px] lg:justify-start lg:py-16">
          <div className="w-full lg:w-[52%] lg:pr-8">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border-light)] bg-white px-3 py-1 font-mono text-[10px] font-medium tracking-[.04em] text-[var(--text-muted)]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                aria-hidden="true"
              />
              <span>Databricks · Delta Lake, Unity Catalog &amp; Mosaic AI</span>
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.04] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[52px]">
              Unified Lakehouse data &amp; AI built for{" "}
              <span className="text-[var(--accent)]">production scale</span>.
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-[var(--text-secondary)]">
              Sagmetic Infotech designs, optimizes, and governs Databricks
              Lakehouse platforms—combining Delta Lake, Photon SQL, Unity
              Catalog, and Mosaic AI under clean Terraform and Asset Bundles.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                href="/contact?topic=databricks"
                className="inline-flex min-h-10 items-center justify-center rounded-[6px] bg-[var(--accent)] px-5 text-[12.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
              >
                Scope a Lakehouse Build &rarr;
              </Link>
              <a
                href="#lakehouse"
                className="inline-flex min-h-10 items-center justify-center rounded-[6px] border border-[var(--border-light)] bg-white px-5 text-[12.5px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)]"
              >
                Explore Pipelines
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <ServiceStatsBar stats={DATABRICKS_STATS} />

      {/* SECTION 02 — INTERACTIVE PIPELINE SWITCHER (#lakehouse) */}
      <section
        id="lakehouse"
        className="border-b border-[#E4E4E2] bg-[#F8F8F7] py-16 lg:py-24"
        style={{
          backgroundImage:
            "radial-gradient(rgba(9, 9, 11, 0.08) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      >
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                02 / LAKEHOUSE PATTERNS
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Pick the right Databricks pattern for every workload.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Compare Medallion PySpark streams, declarative Delta Live
                Tables, and Mosaic AI Vector Search indexes side by side.
              </p>
            </div>

            <div className="inline-flex shrink-0 flex-wrap gap-1 rounded-full border border-[#E4E4E2] bg-white p-1">
              {(Object.keys(LAKEHOUSE_MODES) as LakehouseTabId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={`rounded-full px-4 py-2 font-mono text-xs transition-colors ${
                    tab === id
                      ? "bg-[var(--accent)] font-semibold text-white"
                      : "font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {LAKEHOUSE_MODES[id].label}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E4E4E2] bg-white p-6 shadow-xs sm:p-10">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-6">
                <div className="space-y-5 font-mono text-xs">
                  {[
                    { label: "Query Throughput", val: current.throughput, pct: current.throughputPct, red: true },
                    { label: "Governance & Lineage", val: current.governance, pct: current.governancePct, red: false },
                    { label: "Compute Efficiency", val: current.costEff, pct: current.costEffPct, red: true },
                    { label: "Freshness & Latency", val: current.latency, pct: current.latencyPct, red: false },
                  ].map((m) => (
                    <div key={m.label}>
                      <div className="mb-1.5 flex justify-between">
                        <span className="uppercase tracking-wider text-[var(--text-secondary)]">
                          {m.label}
                        </span>
                        <span
                          className={`font-bold ${
                            m.red ? "text-[var(--accent)]" : "text-[var(--text-primary)]"
                          }`}
                        >
                          {m.val}
                        </span>
                      </div>
                      <div className="h-3 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ease-out ${
                            m.red ? "bg-[var(--accent)]" : "bg-[#09090B]"
                          }`}
                          style={{ width: m.pct }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-[#E4E4E2] bg-[#F8F8F7] p-5">
                  <div className="mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--accent)]">
                    When to use this pattern
                  </div>
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">
                    {current.recTitle}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {current.recDesc}
                  </p>
                </div>
              </div>

              <div className="min-w-0 overflow-hidden rounded-xl border border-zinc-800 bg-[#09090B] lg:col-span-6">
                <div className="flex items-center justify-between border-b border-zinc-800 bg-[#141416] px-4 py-3">
                  <span className="font-mono text-[11px] text-zinc-400">
                    {current.file}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 rounded bg-zinc-800 px-2.5 py-1.5 font-mono text-[11px] text-zinc-300 transition-colors hover:bg-[var(--accent)] hover:text-white"
                  >
                    {copied ? "Copied!" : "Copy Code"}
                  </button>
                </div>
                <div className="max-h-[380px] overflow-auto p-5 font-mono text-xs leading-relaxed text-zinc-200 [scrollbar-color:rgba(161,161,170,0.45)_transparent] [scrollbar-width:thin] sm:text-[13px] [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-zinc-600/60 [&::-webkit-scrollbar-track]:bg-transparent">
                  <div key={tab} className="w-max min-w-full space-y-0.5">
                    {current.lines.map((line) => (
                      <div key={line.num} className="flex">
                        <span className="w-7 shrink-0 select-none text-zinc-600">
                          {line.num}
                        </span>
                        <span className="whitespace-pre">{line.content}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03 — CAPABILITIES GRID */}
      <section className="border-b border-[#E4E4E2] bg-white py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              03 / CORE CAPABILITIES
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              End-to-end Databricks engineering.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.num}
                className="flex flex-col justify-between rounded-2xl border border-[#E4E4E2] bg-[#F8F8F7] p-6 transition-colors hover:border-zinc-300"
              >
                <div>
                  <div className="mb-3 font-mono text-xs font-bold text-[var(--accent)]">
                    {cap.num}
                  </div>
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {cap.desc}
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {cap.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-[#E4E4E2] bg-white px-2.5 py-1 font-mono text-[10px] font-semibold text-[var(--text-secondary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 04 — FAQ */}
      <FaqAccordionSection
        faq={{
          eyebrow: "04 / FAQ",
          heading: "Common Databricks questions",
          description:
            "Answers on migrations, DBU cost optimization, Unity Catalog, and Mosaic AI.",
          items: DATABRICKS_FAQS,
        }}
      />

      {/* SECTION 05 — BOTTOM CTA */}
      <BottomCtaSection
        bottomCta={{
          heading: "Ready to unify your data & AI on Databricks?",
          description:
            "Share your current warehouse, streaming volume, or DBU spend—we will respond within 24 hours with a concrete Lakehouse architecture plan.",
          primaryCta: { label: "Scope a Lakehouse Build", href: "/contact?topic=databricks" },
          secondaryCta: { label: "View Engineering Services", href: "/services" },
        }}
      />
    </>
  );
}
