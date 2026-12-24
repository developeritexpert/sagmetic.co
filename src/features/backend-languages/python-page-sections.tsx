"use client";

import { useState, type ReactNode } from "react";
import {
  siAiohttp,
  siCelery,
  siDash,
  siDjango,
  siFalcon,
  siFastapi,
  siFlask,
  siGradio,
  siHuggingface,
  siLangchain,
  siNumpy,
  siPandas,
  siPolars,
  siPydantic,
  siPytest,
  siPython,
  siPytorch,
  siRay,
  siRuff,
  siSanic,
  siScikitlearn,
  siSqlalchemy,
  siStreamlit,
  siTensorflow,
} from "simple-icons";
import { ComparisonTableSection, GridCardsSection } from "@/components/services/extra-sections";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { ServiceHeroSection, ServiceStatsBar } from "@/components/services/hero-and-stats";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type {
  GridCardsSectionData,
  ServicePageData,
  TableSectionData,
} from "@/components/services/service-page.types";

export const PYTHON_HERO: ServicePageData["hero"] = {
  badge: "PYTHON 3.13 • FASTAPI • DJANGO • AI & DATA",
  titleSegments: [
    { text: "Production Python\n", tone: "default" },
    { text: "built for ", tone: "default" },
    { text: "APIs, AI,\n", tone: "accent" },
    { text: "and ", tone: "default" },
    { text: "data scale.", tone: "muted" },
  ],
  description:
    "We engineer high-throughput FastAPI microservices, enterprise Django platforms, and PyTorch/LLM orchestration pipelines—strictly typed with Pydantic v2, profiled for async concurrency, and shipped with automated CI.",
  primaryCta: { label: "Scope a Python build", href: "/contact?topic=python" },
  secondaryCta: { label: "Explore Architecture", href: "#architecture" },
  highlights: [
    "Typed Python 3.12+ & Ruff CI",
    "Async FastAPI & Celery Workers",
    "Production AI & Data Pipelines",
  ],
  visual: {
    type: "tech-grid",
    tiles: [
      { label: "Python", short: "PY", brandIcon: siPython },
      { label: "FastAPI", short: "FA", brandIcon: siFastapi },
      { label: "Django", short: "DJ", brandIcon: siDjango },
      { label: "Flask", short: "FL", brandIcon: siFlask },
      { label: "Pydantic", short: "PD", brandIcon: siPydantic },
      { label: "SQLAlchemy", short: "SA", brandIcon: siSqlalchemy },
      { label: "Celery", short: "CL", brandIcon: siCelery },
      { label: "aiohttp", short: "AIO", brandIcon: siAiohttp },
      { label: "Sanic", short: "SN", brandIcon: siSanic },
      { label: "Falcon", short: "FC", brandIcon: siFalcon },
      { label: "PyTorch", short: "PT", brandIcon: siPytorch },
      { label: "TensorFlow", short: "TF", brandIcon: siTensorflow },
      { label: "LangChain", short: "LC", brandIcon: siLangchain },
      { label: "Hugging Face", short: "HF", brandIcon: siHuggingface },
      { label: "Pandas", short: "PD", brandIcon: siPandas },
      { label: "Polars", short: "PL", brandIcon: siPolars },
      { label: "NumPy", short: "NP", brandIcon: siNumpy },
      { label: "Scikit-learn", short: "SK", brandIcon: siScikitlearn },
      { label: "Streamlit", short: "ST", brandIcon: siStreamlit },
      { label: "Gradio", short: "GR", brandIcon: siGradio },
      { label: "Dash", short: "DS", brandIcon: siDash },
      { label: "Ray", short: "RAY", brandIcon: siRay },
      { label: "Pytest", short: "PYT", brandIcon: siPytest },
      { label: "Ruff", short: "RF", brandIcon: siRuff },
    ],
  },
};

const PYTHON_STATS: ServicePageData["stats"] = [
  { value: "FastAPI", label: "ASYNC APIS", note: "Pydantic v2 + OpenAPI 3.1" },
  { value: "<25ms", label: "P95 LATENCY", note: "Asyncio & connection pooling" },
  { value: "PyTorch", label: "AI & ML", note: "LLM agents, RAG & Ray workers" },
  { value: "99.95%", label: "RELIABILITY", note: "Pytest, mypy & OpenTelemetry" },
];

const PYTHON_CAPABILITIES: GridCardsSectionData = {
  eyebrow: "PYTHON CAPABILITIES",
  heading: "What we engineer in Python.",
  description:
    "From sub-25ms async APIs and multi-tenant SaaS backends to distributed ML inference and automated ETL pipelines.",
  columns: 4,
  items: [
    {
      title: "FastAPI & Async Microservices",
      description:
        "High-concurrency REST and GraphQL services with Pydantic v2 validation, automatic OpenAPI docs, and async SQLAlchemy.",
    },
    {
      title: "Enterprise Django Platforms",
      description:
        "Secure multi-tenant portals, admin workflows, DRF/Ninja APIs, and zero-downtime PostgreSQL schema migrations.",
    },
    {
      title: "AI, RAG & Agent Backends",
      description:
        "Production LLM gateways, vector retrieval pipelines, tool-calling workers, and PyTorch model serving.",
    },
    {
      title: "Data Pipelines & Task Queues",
      description:
        "Distributed Celery/Dramatiq workers, Polars/Pandas ETL jobs, and scheduled cloud ingestion with full observability.",
    },
  ],
};

const PYTHON_MATRIX: TableSectionData = {
  eyebrow: "PRODUCTION STACK",
  heading: "Battle-tested Python tooling we ship.",
  description:
    "Clean, strictly typed Python modules backed by modern package management and automated quality gates.",
  headers: ["Layer", "Technology", "Production Advantage"],
  rows: [
    ["API & Validation", "FastAPI + Pydantic v2", "Rust-speed schema validation & typed OpenAPI contracts"],
    ["Enterprise Web", "Django + Django Ninja", "Batteries-included auth, ORM, & rapid admin tooling"],
    ["Persistence & Cache", "SQLAlchemy 2.0 + Redis", "Async connection pooling, Alembic migrations & rate limits"],
    ["Quality & Tooling", "uv + Ruff + mypy + Pytest", "Sub-second installs, strict typing & CI coverage gates"],
  ],
};

const PYTHON_FAQ: ServicePageData["faq"] = {
  eyebrow: "QUESTIONS",
  heading: "Python engineering questions.",
  description: "Answers on FastAPI vs Django, typing, and scaling Python in production.",
  defaultOpenIndex: 0,
  items: [
    {
      question: "When do you recommend FastAPI vs Django?",
      paragraphs: [
        "We use FastAPI for high-concurrency APIs, AI/LLM gateways, and microservices that benefit from native asyncio and Pydantic v2. We choose Django when a product needs built-in admin, complex relational permissions, or rapid SaaS CRUD delivery.",
      ],
    },
    {
      question: "How do you prevent dynamic-typing bugs in large Python codebases?",
      paragraphs: [
        "Every repository runs strict mypy or pyright type checking, Ruff linting, Pydantic runtime validation at API boundaries, and automated Pytest suites in CI before merge.",
      ],
    },
    {
      question: "Can Python handle high-traffic production workloads?",
      paragraphs: [
        "Yes. By combining async I/O (Uvicorn/Granian), Redis caching, pooled PostgreSQL connections, and offloading heavy CPU/ML work to Celery or Ray workers, Python scales cleanly to tens of thousands of requests per minute.",
      ],
    },
  ],
};

const PYTHON_BOTTOM_CTA: ServicePageData["bottomCta"] = {
  heading: "Ready to ship your Python platform?",
  description:
    "Tell us about your API, AI backend, or data pipeline—we will map the architecture and delivery roadmap.",
  primaryCta: { label: "Scope a Python build", href: "/contact?topic=python" },
  secondaryCta: { label: "Explore Architecture", href: "/technology-architecture" },
};

type StackKey = "fastapi" | "ai" | "django";

const KW = (text: string) => <span className="text-[#FF7B72]">{text}</span>;
const ATTR = (text: string) => <span className="text-[#D2A8FF]">{text}</span>;
const TYPE = (text: string) => <span className="text-[#79C0FF]">{text}</span>;
const PROP = (text: string) => <span className="text-[#FFA657]">{text}</span>;
const STR = (text: string) => <span className="text-[#A5D6FF]">{text}</span>;
const CMT = (text: string) => <span className="text-neutral-500 italic">{text}</span>;

const PYTHON_SNIPPETS: Record<
  StackKey,
  {
    label: string;
    file: string;
    badge: string;
    metric: string;
    raw: string;
    lines: ReactNode[];
  }
> = {
  fastapi: {
    label: "FastAPI + Pydantic",
    file: "app/routes/inference.py",
    badge: "Python 3.13 • Asyncio",
    metric: "<18ms P95 Validation",
    raw: `from fastapi import APIRouter, Depends
from pydantic import BaseModel, Field

router = APIRouter(prefix="/v1/analyze", tags=["ai"])

class AnalyzeRequest(BaseModel):
    document_id: str = Field(min_length=8)
    strict_json: bool = True

@router.post("/")
async def run_analysis(payload: AnalyzeRequest, svc=Depends(get_service)):
    return await svc.execute(payload.document_id, strict=payload.strict_json)`,
    lines: [
      <>
        {KW("from")} fastapi {KW("import")} {TYPE("APIRouter")}, {TYPE("Depends")}
      </>,
      <>
        {KW("from")} pydantic {KW("import")} {TYPE("BaseModel")}, {TYPE("Field")}
      </>,
      <>&nbsp;</>,
      <>
        {PROP("router")} = {TYPE("APIRouter")}(prefix={STR('"/v1/analyze"')}, tags=[{STR('"ai"')}])
      </>,
      <>&nbsp;</>,
      <>
        {KW("class")} {TYPE("AnalyzeRequest")}({TYPE("BaseModel")}):
      </>,
      <>
        {"    "}
        {PROP("document_id")}: {TYPE("str")} = {TYPE("Field")}(min_length=8)
      </>,
      <>
        {"    "}
        {PROP("strict_json")}: {TYPE("bool")} = {KW("True")}
      </>,
      <>&nbsp;</>,
      <>{ATTR('@router.post("/")')}</>,
      <>
        {KW("async def")} <span className="text-[#D2A8FF]">run_analysis</span>(payload:{" "}
        {TYPE("AnalyzeRequest")}, svc={TYPE("Depends")}(get_service)):
      </>,
      <>
        {"    "}
        {KW("return await")} svc.execute(payload.document_id, strict=payload.strict_json)
      </>,
    ],
  },
  ai: {
    label: "AI & Celery Worker",
    file: "workers/embed_pipeline.py",
    badge: "Celery • Redis • OpenTelemetry",
    metric: "10k+ Docs / Min",
    raw: `from celery import shared_task
from opentelemetry import trace

tracer = trace.get_tracer("sagmetic.python.worker")

@shared_task(autoretry_for=(TimeoutError,), retry_backoff=True, max_retries=4)
def index_document_batch(chunk_ids: list[str]) -> dict[str, int]:
    with tracer.start_as_current_span("embed.batch"):
        vectors = embed_client.encode_batch(chunk_ids)
        return vector_store.upsert(vectors)  # Idempotent write`,
    lines: [
      <>
        {KW("from")} celery {KW("import")} shared_task
      </>,
      <>
        {KW("from")} opentelemetry {KW("import")} trace
      </>,
      <>&nbsp;</>,
      <>
        {PROP("tracer")} = trace.get_tracer({STR('"sagmetic.python.worker"')})
      </>,
      <>&nbsp;</>,
      <>
        {ATTR("@shared_task")}(autoretry_for=({TYPE("TimeoutError")},), retry_backoff=
        {KW("True")}, max_retries=4)
      </>,
      <>
        {KW("def")} <span className="text-[#D2A8FF]">index_document_batch</span>(chunk_ids:{" "}
        {TYPE("list")}[{TYPE("str")}]) -&gt; {TYPE("dict")}[{TYPE("str")}, {TYPE("int")}]:
      </>,
      <>
        {"    "}
        {KW("with")} tracer.start_as_current_span({STR('"embed.batch"')}):
      </>,
      <>
        {"        "}vectors = embed_client.encode_batch(chunk_ids)
      </>,
      <>
        {"        "}
        {KW("return")} vector_store.upsert(vectors) {CMT("# Idempotent write")}
      </>,
    ],
  },
  django: {
    label: "Django + SQLAlchemy",
    file: "billing/services.py",
    badge: "Atomic Transactions • PostgreSQL",
    metric: "Zero-Downtime Migrations",
    raw: `from django.db import transaction
from .models import Workspace, LedgerEntry

@transaction.atomic
def record_usage(workspace_id: str, tokens: int) -> LedgerEntry:
    ws = Workspace.objects.select_for_update().get(id=workspace_id)
    ws.remaining_credits -= tokens
    ws.save(update_fields=["remaining_credits"])
    return LedgerEntry.objects.create(workspace=ws, delta=-tokens)`,
    lines: [
      <>
        {KW("from")} django.db {KW("import")} transaction
      </>,
      <>
        {KW("from")} .models {KW("import")} {TYPE("Workspace")}, {TYPE("LedgerEntry")}
      </>,
      <>&nbsp;</>,
      <>{ATTR("@transaction.atomic")}</>,
      <>
        {KW("def")} <span className="text-[#D2A8FF]">record_usage</span>(workspace_id:{" "}
        {TYPE("str")}, tokens: {TYPE("int")}) -&gt; {TYPE("LedgerEntry")}:
      </>,
      <>
        {"    "}ws = {TYPE("Workspace")}.objects.select_for_update().get(id=workspace_id)
      </>,
      <>{"    "}ws.remaining_credits -= tokens</>,
      <>
        {"    "}ws.save(update_fields=[{STR('"remaining_credits"')}])
      </>,
      <>
        {"    "}
        {KW("return")} {TYPE("LedgerEntry")}.objects.create(workspace=ws, delta=-tokens)
      </>,
    ],
  },
};

export function PythonPageSections() {
  const [activeStack, setActiveStack] = useState<StackKey>("fastapi");
  const [copied, setCopied] = useState(false);

  const snippet = PYTHON_SNIPPETS[activeStack];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippet.raw);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = snippet.raw;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      } finally {
        document.body.removeChild(ta);
      }
    }
  };

  return (
    <>
      <ServiceHeroSection hero={PYTHON_HERO} />
      <ServiceStatsBar stats={PYTHON_STATS} />

      {/* Interactive Python Architecture Switcher */}
      <section
        id="architecture"
        className="border-b border-[var(--border-light)] bg-[#F8FAFC] py-16 lg:py-24 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]"
      >
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <span className="font-mono text-[10.5px] font-semibold tracking-[.16em] text-[#DC2626] uppercase">
                  02 / Production Python
                </span>
                <span className="h-[2px] w-8 bg-[#DC2626]" aria-hidden="true" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl dark:text-white">
                Clean, typed Python built for scale.
              </h2>
            </div>

            <div className="inline-flex flex-wrap gap-1 rounded-full border border-[#E2E8F0] bg-white p-1">
              {(Object.keys(PYTHON_SNIPPETS) as StackKey[]).map((key) => {
                const active = activeStack === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveStack(key)}
                    className={`rounded-full px-4 py-1.5 font-mono text-xs transition-colors ${
                      active
                        ? "bg-[#0F172A] font-semibold text-white"
                        : "font-medium text-[#475569] hover:text-[#0F172A]"
                    }`}
                  >
                    {PYTHON_SNIPPETS[key].label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-neutral-800 bg-[#141416] shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-800 px-5 py-3.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#DC2626]" />
                <span className="h-2.5 w-2.5 rounded-full bg-neutral-600" />
                <span className="h-2.5 w-2.5 rounded-full bg-neutral-600" />
                <span className="ml-2 font-mono text-xs text-neutral-300">{snippet.file}</span>
                <span className="ml-2 hidden rounded-full border border-neutral-700 bg-neutral-800/80 px-2.5 py-0.5 font-mono text-[10px] text-neutral-400 sm:inline-block">
                  {snippet.badge}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="hidden font-mono text-[11px] text-[#F87171] sm:inline">
                  {snippet.metric}
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="rounded-full bg-neutral-800 px-3.5 py-1.5 font-mono text-xs text-neutral-200 transition-colors hover:bg-[#DC2626] hover:text-white"
                >
                  {copied ? "Copied!" : "Copy Python"}
                </button>
              </div>
            </div>
            <div className="overflow-x-auto p-5 sm:p-6">
              <table className="w-full border-collapse font-mono text-xs leading-relaxed sm:text-[13px]">
                <tbody>
                  {snippet.lines.map((line, index) => (
                    <tr key={index}>
                      <td className="w-8 pr-4 text-right text-neutral-600 select-none">
                        {index + 1}
                      </td>
                      <td className="whitespace-pre text-neutral-100">{line}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <GridCardsSection data={PYTHON_CAPABILITIES} />
      <ComparisonTableSection data={PYTHON_MATRIX} />
      <FaqAccordionSection faq={PYTHON_FAQ} variant="split" />
      <BottomCtaSection bottomCta={PYTHON_BOTTOM_CTA} />
    </>
  );
}
