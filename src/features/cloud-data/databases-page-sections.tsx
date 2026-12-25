"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import {
  siMariadb,
  siMongodb,
  siMysql,
  siNeo4j,
  siPostgresql,
  siPrisma,
  siSqlite,
  siSupabase,
  siTurso,
} from "simple-icons";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { ServicePageData } from "@/components/services/service-page.types";

type DbTabId = "postgres" | "nosql" | "timeseries";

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

const DB_HERO_MARKS: {
  name: string;
  hex?: string;
  path?: string;
  imgSrc?: string;
}[] = [
  { name: "PostgreSQL", hex: siPostgresql.hex, path: siPostgresql.path },
  { name: "Supabase", hex: siSupabase.hex, path: siSupabase.path },
  { name: "MongoDB", hex: siMongodb.hex, path: siMongodb.path },
  { name: "Redis", imgSrc: "/icons-svg/Redis.svg" },
  { name: "MySQL", hex: siMysql.hex, path: siMysql.path },
  { name: "SQLite", hex: siSqlite.hex, path: siSqlite.path },
  { name: "MariaDB", hex: siMariadb.hex, path: siMariadb.path },
  { name: "Amazon DynamoDB", imgSrc: "/icons-svg/DynamoDB.svg" },
  { name: "Turso", hex: siTurso.hex, path: siTurso.path },
  { name: "Firebase", imgSrc: "/icons-svg/firebase.svg" },
  { name: "Valkey", imgSrc: "/icons-svg/valkey.svg" },
  { name: "Neo4j", hex: siNeo4j.hex, path: siNeo4j.path },
  { name: "Prisma", hex: siPrisma.hex, path: siPrisma.path },
];

const DB_STATS: ServicePageData["stats"] = [
  { value: "<8ms", label: "P95 query latency", note: "Indexed & pooled reads" },
  { value: "0", label: "Migration downtime", note: "Expand-and-contract CDC" },
  { value: "99.99%", label: "Availability", note: "Multi-AZ & read replicas" },
  { value: "10x", label: "Throughput gain", note: "Query & index tuning" },
];

const DB_MODES: Record<
  DbTabId,
  {
    label: string;
    file: string;
    consistency: string;
    consistencyPct: string;
    throughput: string;
    throughputPct: string;
    flexibility: string;
    flexibilityPct: string;
    latency: string;
    latencyPct: string;
    recTitle: string;
    recDesc: string;
    raw: string;
    lines: CodeLine[];
  }
> = {
  postgres: {
    label: "PostgreSQL & Supabase",
    file: "migrations/004_tenant_rls.sql",
    consistency: "100% (ACID + Serializable)",
    consistencyPct: "100%",
    throughput: "94% (Partial Indexes + PgBouncer)",
    throughputPct: "94%",
    flexibility: "92% (JSONB + pgvector)",
    flexibilityPct: "92%",
    latency: "95% (<6ms Indexed Reads)",
    latencyPct: "95%",
    recTitle: "PostgreSQL, Supabase & MySQL",
    recDesc:
      "The default foundation for multi-tenant SaaS, financial ledgers, and AI apps—combining strict relational integrity, Row-Level Security (RLS), and pgvector.",
    raw: `-- migrations/004_tenant_rls.sql
ALTER TABLE public.invoices ENABLE ROW LEVEL SECURITY;

CREATE POLICY tenant_isolation ON public.invoices
  FOR ALL
  USING (org_id = (auth.jwt() ->> 'org_id')::uuid);

CREATE INDEX CONCURRENTLY idx_invoices_org_status
  ON public.invoices (org_id, status, due_at DESC)
  WHERE deleted_at IS NULL;`,
    lines: [
      { num: 1, content: <CMT>-- migrations/004_tenant_rls.sql</CMT> },
      {
        num: 2,
        content: (
          <>
            <KW>ALTER TABLE</KW> public.invoices <KW>ENABLE ROW LEVEL SECURITY</KW>;
          </>
        ),
      },
      { num: 3, content: "\u00A0" },
      {
        num: 4,
        content: (
          <>
            <KW>CREATE POLICY</KW> tenant_isolation <KW>ON</KW> public.invoices
          </>
        ),
      },
      { num: 5, content: <>{"  "}<KW>FOR ALL</KW></> },
      {
        num: 6,
        content: (
          <>
            {"  "}
            <KW>USING</KW> (org_id = (auth.<FN>jwt</FN>() -&gt;&gt;{" "}
            <STR>&apos;org_id&apos;</STR>)::<TY>uuid</TY>);
          </>
        ),
      },
      { num: 7, content: "\u00A0" },
      {
        num: 8,
        content: (
          <>
            <KW>CREATE INDEX CONCURRENTLY</KW> idx_invoices_org_status
          </>
        ),
      },
      {
        num: 9,
        content: (
          <>
            {"  "}
            <KW>ON</KW> public.invoices (org_id, status, due_at <KW>DESC</KW>)
          </>
        ),
      },
      {
        num: 10,
        content: (
          <>
            {"  "}
            <KW>WHERE</KW> deleted_at <KW>IS NULL</KW>;
          </>
        ),
      },
    ],
  },
  nosql: {
    label: "NoSQL & Redis",
    file: "cache/rate_limiter.ts",
    consistency: "88% (Tunable Quorum)",
    consistencyPct: "88%",
    throughput: "100% (Sub-ms In-Memory)",
    throughputPct: "100%",
    flexibility: "98% (Schema-Free Docs)",
    flexibilityPct: "98%",
    latency: "99% (<1ms Redis / DynamoDB)",
    latencyPct: "99%",
    recTitle: "MongoDB, DynamoDB & Redis Cache",
    recDesc:
      "Built for high-velocity catalogs, session/rate-limit stores, real-time leaderboards, and globally distributed document workloads.",
    raw: `// cache/rate_limiter.ts
import { Redis } from "ioredis";

export async function checkQuota(redis: Redis, key: string, limit = 120) {
  const tx = redis.multi();
  tx.incr(key);
  tx.expire(key, 60, "NX");
  const [[, count]] = (await tx.exec()) ?? [];
  return { allowed: Number(count) <= limit, remaining: Math.max(0, limit - Number(count)) };
}`,
    lines: [
      { num: 1, content: <CMT>{"// cache/rate_limiter.ts"}</CMT> },
      {
        num: 2,
        content: (
          <>
            <KW>import</KW> {"{ Redis }"} <KW>from</KW>{" "}
            <STR>&quot;ioredis&quot;</STR>;
          </>
        ),
      },
      { num: 3, content: "\u00A0" },
      {
        num: 4,
        content: (
          <>
            <KW>export async function</KW> <FN>checkQuota</FN>(redis:{" "}
            <TY>Redis</TY>, key: <TY>string</TY>, limit = <TY>120</TY>) {"{"}
          </>
        ),
      },
      {
        num: 5,
        content: (
          <>
            {"  "}
            <KW>const</KW> tx = redis.<FN>multi</FN>();
          </>
        ),
      },
      {
        num: 6,
        content: (
          <>
            {"  "}tx.<FN>incr</FN>(key);
          </>
        ),
      },
      {
        num: 7,
        content: (
          <>
            {"  "}tx.<FN>expire</FN>(key, <TY>60</TY>, <STR>&quot;NX&quot;</STR>);
          </>
        ),
      },
      {
        num: 8,
        content: (
          <>
            {"  "}
            <KW>const</KW> [[, count]] = (<KW>await</KW> tx.<FN>exec</FN>()) ?? [];
          </>
        ),
      },
      {
        num: 9,
        content: (
          <>
            {"  "}
            <KW>return</KW> {"{"} allowed: Number(count) &lt;= limit {"}"};
          </>
        ),
      },
      { num: 10, content: "}" },
    ],
  },
  timeseries: {
    label: "Time-Series & Vector",
    file: "analytics/hypertable.sql",
    consistency: "95% (Append + Dedupe)",
    consistencyPct: "95%",
    throughput: "98% (Columnar Compression)",
    throughputPct: "98%",
    flexibility: "94% (Hybrid SQL + HNSW)",
    flexibilityPct: "94%",
    latency: "96% (Continuous Aggregates)",
    latencyPct: "96%",
    recTitle: "TimescaleDB, ClickHouse & Vector Search",
    recDesc:
      "Engineered for IoT telemetry, real-time financial ticks, product analytics, and hybrid semantic + metadata vector retrieval at billion-row scale.",
    raw: `-- analytics/hypertable.sql
SELECT create_hypertable('metrics.cpu_samples', 'recorded_at');

CREATE MATERIALIZED VIEW metrics.cpu_hourly
WITH (timescaledb.continuous) AS
SELECT
  host_id,
  time_bucket('1 hour', recorded_at) AS bucket,
  AVG(usage_pct) AS avg_cpu,
  MAX(usage_pct) AS peak_cpu
FROM metrics.cpu_samples
GROUP BY host_id, bucket;`,
    lines: [
      { num: 1, content: <CMT>-- analytics/hypertable.sql</CMT> },
      {
        num: 2,
        content: (
          <>
            <KW>SELECT</KW> <FN>create_hypertable</FN>(
            <STR>&apos;metrics.cpu_samples&apos;</STR>,{" "}
            <STR>&apos;recorded_at&apos;</STR>);
          </>
        ),
      },
      { num: 3, content: "\u00A0" },
      {
        num: 4,
        content: (
          <>
            <KW>CREATE MATERIALIZED VIEW</KW> metrics.cpu_hourly
          </>
        ),
      },
      {
        num: 5,
        content: (
          <>
            <KW>WITH</KW> (timescaledb.continuous) <KW>AS</KW>
          </>
        ),
      },
      { num: 6, content: <KW>SELECT</KW> },
      { num: 7, content: "  host_id," },
      {
        num: 8,
        content: (
          <>
            {"  "}
            <FN>time_bucket</FN>(<STR>&apos;1 hour&apos;</STR>, recorded_at){" "}
            <KW>AS</KW> bucket,
          </>
        ),
      },
      {
        num: 9,
        content: (
          <>
            {"  "}
            <FN>AVG</FN>(usage_pct) <KW>AS</KW> avg_cpu,
          </>
        ),
      },
      {
        num: 10,
        content: (
          <>
            {"  "}
            <FN>MAX</FN>(usage_pct) <KW>AS</KW> peak_cpu
          </>
        ),
      },
      { num: 11, content: <><KW>FROM</KW> metrics.cpu_samples</> },
      { num: 12, content: <><KW>GROUP BY</KW> host_id, bucket;</> },
    ],
  },
};

const CAPABILITIES = [
  {
    num: "01",
    title: "Data Modeling & Schemas",
    desc: "Shape normalized relational schemas, multi-tenant RLS policies, and document models around real product access patterns.",
    tags: ["PostgreSQL", "Supabase"],
  },
  {
    num: "02",
    title: "Zero-Downtime Migrations",
    desc: "Execute expand-and-contract schema changes, dual-write backfills, and cross-engine migrations with full rollback safety.",
    tags: ["Expand/Contract", "CDC"],
  },
  {
    num: "03",
    title: "Query & Index Tuning",
    desc: "Eliminate sequential scans, N+1 queries, and lock contention using EXPLAIN ANALYZE, partial indexes, and PgBouncer pooling.",
    tags: ["EXPLAIN ANALYZE", "PgBouncer"],
  },
  {
    num: "04",
    title: "NoSQL & Caching Layers",
    desc: "Design high-throughput MongoDB, DynamoDB, and Redis Cluster architectures with smart invalidation and TTL policies.",
    tags: ["MongoDB", "Redis"],
  },
  {
    num: "05",
    title: "Time-Series & Vector Stores",
    desc: "Build columnar analytics and hybrid semantic search using TimescaleDB, ClickHouse, pgvector, and Qdrant.",
    tags: ["TimescaleDB", "pgvector"],
  },
  {
    num: "06",
    title: "HA, Backups & Disaster Recovery",
    desc: "Multi-AZ failover, point-in-time recovery (PITR), encrypted snapshots, and automated restore drills tied to your RTO/RPO.",
    tags: ["Multi-AZ", "PITR"],
  },
];

const DB_FAQS = [
  {
    question: "Can you optimize our slow PostgreSQL or Supabase database without a full rewrite?",
    paragraphs: [
      "Yes. Most latency bottlenecks come from missing composite/partial indexes, unpooled connections, or bloated tables. We profile live query plans and ship targeted index and pooling fixes within days.",
    ],
  },
  {
    question: "How do you migrate between databases (e.g., MySQL/MongoDB to PostgreSQL) with zero downtime?",
    paragraphs: [
      "We use logical replication or CDC (Debezium/DMS) to sync historical and live writes in parallel, verify row checksums, switch reads first, and cut over writes with a tested rollback path.",
    ],
  },
  {
    question: "When should we add Redis, ClickHouse, or a dedicated vector database?",
    paragraphs: [
      "We keep your stack as simple as possible—often PostgreSQL + pgvector + Redis covers 95% of workloads. We introduce ClickHouse or Qdrant only when ingestion volume or p99 latency benchmarks prove it's needed.",
    ],
  },
  {
    question: "Do you handle backups, encryption, and compliance (SOC 2 / HIPAA)?",
    paragraphs: [
      "Yes. We configure KMS encryption at rest, TLS in transit, Row-Level Security, audit logging, and automated point-in-time recovery (PITR) restore verification.",
    ],
  },
];

export function DatabasesPageSections() {
  const [tab, setTab] = useState<DbTabId>("postgres");
  const [copied, setCopied] = useState(false);

  const current = DB_MODES[tab];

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
      {/* SECTION 01 — FULL-WIDTH SWISS-GRID HERO (#overview) */}
      <section
        id="overview"
        className="overflow-hidden border-b border-[#E4E4E2] bg-[#F8F8F7]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 100% 0%, rgba(220, 38, 38, 0.08), transparent 45%)",
        }}
      >
        <div className="mx-auto w-[min(1200px,calc(100%-32px))] py-6 sm:py-8">
          <div className="overflow-hidden rounded-2xl border border-[#E4E4E2] bg-[#E4E4E2] shadow-xs">
            <div className="grid grid-cols-2 gap-px bg-[#E4E4E2] sm:grid-cols-5">
              {/* Top-Left 3x2 Hero Title & CTA Block */}
              <div className="col-span-2 flex flex-col justify-between bg-white p-6 sm:col-span-3 sm:row-span-2 sm:p-10">
                <div>
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--border-light)] bg-[#F8F8F7] px-3 py-1 font-mono text-[10px] font-medium tracking-[.04em] text-[var(--text-muted)]">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span>Databases · PostgreSQL, Supabase, NoSQL &amp; Time-Series</span>
                  </div>

                  <h1 className="text-4xl font-extrabold uppercase leading-[0.94] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[56px]">
                    DATABASES
                    <br />
                    <span className="text-[var(--accent)]">BUILT TO SCALE</span>
                  </h1>

                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    Sagmetic Infotech designs, migrates, and tunes production
                    data layers across PostgreSQL, Supabase, MongoDB, Redis, and
                    TimescaleDB.
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    href="/contact?topic=databases"
                    className="inline-flex min-h-10 items-center justify-center rounded-[6px] bg-[var(--accent)] px-5 text-[12.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
                  >
                    Book a Database Audit &rarr;
                  </Link>
                  <a
                    href="#engines"
                    className="inline-flex min-h-10 items-center justify-center rounded-[6px] border border-[var(--border-light)] bg-white px-5 text-[12.5px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)]"
                  >
                    Explore Engines
                  </a>
                </div>
              </div>

              {/* Top-Right Meta Cell */}
              <div className="flex flex-col justify-between bg-[#F8F8F7] p-4 font-mono text-xs font-bold leading-tight text-[var(--text-primary)] sm:p-5 sm:text-sm">
                <span>SQL</span>
                <span className="text-center text-base text-[var(--accent)]">
                  +
                </span>
                <span className="text-right">NoSQL</span>
              </div>

              {/* 13 Database Logo Cells */}
              {DB_HERO_MARKS.map((item) => (
                <div
                  key={item.name}
                  title={item.name}
                  className="group relative flex min-h-[112px] flex-col items-center justify-center bg-white p-4 transition-colors hover:bg-[#F8F8F7] sm:min-h-[132px]"
                >
                  {item.imgSrc ? (
                    <img
                      src={item.imgSrc}
                      alt={item.name}
                      className="h-9 w-9 object-contain transition-transform duration-200 group-hover:-translate-y-1.5 group-hover:scale-110 sm:h-10 sm:w-10"
                    />
                  ) : (
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      fill={`#${item.hex}`}
                      className="h-9 w-9 transition-transform duration-200 group-hover:-translate-y-1.5 group-hover:scale-110 sm:h-10 sm:w-10"
                    >
                      <path d={item.path} />
                    </svg>
                  )}
                  <span className="pointer-events-none absolute bottom-3 translate-y-1 font-mono text-[10px] font-semibold tracking-tight text-[var(--text-primary)] opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <ServiceStatsBar stats={DB_STATS} />

      {/* SECTION 02 — INTERACTIVE ENGINE SWITCHER (#engines) */}
      <section
        id="engines"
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
                02 / DATA ENGINES
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Match every workload to the right store.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Compare relational PostgreSQL &amp; Supabase, NoSQL &amp; Redis
                caching, and Time-Series &amp; Vector workloads.
              </p>
            </div>

            <div className="inline-flex shrink-0 flex-wrap gap-1 rounded-full border border-[#E4E4E2] bg-white p-1">
              {(Object.keys(DB_MODES) as DbTabId[]).map((id) => (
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
                  {DB_MODES[id].label}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E4E4E2] bg-white p-6 shadow-xs sm:p-10">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-6">
                <div className="space-y-5 font-mono text-xs">
                  {[
                    { label: "Consistency Model", val: current.consistency, pct: current.consistencyPct, red: true },
                    { label: "Write / Read Throughput", val: current.throughput, pct: current.throughputPct, red: false },
                    { label: "Schema Flexibility", val: current.flexibility, pct: current.flexibilityPct, red: true },
                    { label: "P95 Query Latency", val: current.latency, pct: current.latencyPct, red: false },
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
                    When to choose this engine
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
              Full-lifecycle database engineering.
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
          heading: "Common database engineering questions",
          description:
            "Answers on PostgreSQL/Supabase tuning, zero-downtime migrations, caching, and compliance.",
          items: DB_FAQS,
        }}
      />

      {/* SECTION 05 — BOTTOM CTA */}
      <BottomCtaSection
        bottomCta={{
          heading: "Ready to stabilize and speed up your data layer?",
          description:
            "Share your database engine, query bottlenecks, or migration goals—we will respond within 24 hours with a concrete architecture plan.",
          primaryCta: { label: "Book a Database Audit", href: "/contact?topic=databases" },
          secondaryCta: { label: "View Engineering Services", href: "/services" },
        }}
      />
    </>
  );
}
