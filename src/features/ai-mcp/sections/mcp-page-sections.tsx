"use client";

import { useState } from "react";
import {
  ComparisonTableSection,
  ProcessCardsSection,
} from "@/components/services/extra-sections";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type {
  ProcessCardsSectionData,
  ServicePageData,
  TableSectionData,
} from "@/components/services/service-page.types";
import { McpHeroSection } from "./mcp-hero-section";

const stats: ServicePageData["stats"] = [
  { value: "100%", label: "Typed Tool Contracts", note: "Strict JSON & Zod schemas" },
  { value: "<45ms", label: "Dispatch Overhead", note: "Auth, rate limit & validation" },
  { value: "OAuth 2.1", label: "Scoped Permissions", note: "Per-user & per-tenant RBAC" },
  { value: "0", label: "Unaudited Writes", note: "Full trace & idempotency logs" },
];

const MCP_MODES = [
  {
    id: "tools",
    label: "MCP Tools",
    endpoint: "mcp://internal-ops/tools/execute",
    payload: `{
  "tool": "create_refund_request",
  "scope": "billing:write",
  "idempotencyKey": "req_9f2a8c",
  "params": { "orderId": "ORD-8492", "reason": "damaged" }
}`,
    status: "200 OK · Scoped RBAC Verified · 38ms",
  },
  {
    id: "resources",
    label: "MCP Resources",
    endpoint: "mcp://knowledge/resources/read",
    payload: `{
  "uri": "postgres://tenant_42/contracts/msa-2026",
  "acl": ["org:42", "role:legal"],
  "mimeType": "application/json",
  "rowsReturned": 12
}`,
    status: "200 OK · Row-Level ACL Enforced · 24ms",
  },
  {
    id: "webmcp",
    label: "WebMCP",
    endpoint: "webmcp://app.client.io/actions",
    payload: `{
  "surface": "navigator.modelContext",
  "action": "filter_revenue_dashboard",
  "params": { "quarter": "Q4", "region": "NA" },
  "requiresConfirm": false
}`,
    status: "200 OK · Client State Updated · 14ms",
  },
];

const MCP_CAPABILITIES = [
  {
    tag: "MCP SERVER",
    title: "Custom MCP Servers",
    description:
      "Expose internal REST/GraphQL APIs, Postgres databases, and SaaS tools as clean, typed MCP tools and resources.",
    stack: "TypeScript · Python · JSON-RPC 2.0",
  },
  {
    tag: "WEBMCP UI",
    title: "WebMCP Browser Interfaces",
    description:
      "Register structured client-side actions directly inside your React/Next.js app so browser agents act deterministically instead of scraping DOM.",
    stack: "navigator.modelContext · Typed Actions",
  },
  {
    tag: "OAUTH 2.1",
    title: "Scoped Auth & Rate Guardrails",
    description:
      "Enforce user-level OAuth tokens, read/write separation, idempotency keys, and per-tenant quotas on every tool call.",
    stack: "RBAC · Idempotency · Tenant Quotas",
  },
  {
    tag: "TELEMETRY",
    title: "Automated Tool Evals & Telemetry",
    description:
      "Verify parameter accuracy, error recovery, and latency across multi-turn agent benchmarks before shipping to production.",
    stack: "OpenTelemetry · Multi-Turn Evals",
  },
];

const EXECUTION_HOPS = [
  {
    step: "01",
    title: "Agent / Host",
    detail: "Claude, GPT, Gemini, or internal agent runtime sends a typed JSON-RPC call.",
    badge: "Model Request",
  },
  {
    step: "02",
    title: "OAuth & Schema Gate",
    detail: "Validates caller identity, OAuth 2.1 scopes, and strict Zod parameter schemas.",
    badge: "Zero-Trust Check",
  },
  {
    step: "03",
    title: "MCP / WebMCP Runtime",
    detail: "Routes read-only resources or idempotent write tools with per-tenant rate limits.",
    badge: "Isolated Execution",
  },
  {
    step: "04",
    title: "Audited System Action",
    detail: "Returns structured output with OpenTelemetry trace IDs and immutable audit logs.",
    badge: "Full Traceability",
  },
];

const comparison: TableSectionData = {
  eyebrow: "PROTOCOL COMPARISON",
  heading: "Standardized MCP vs. ad-hoc glue code.",
  description:
    "Why engineering teams standardize on MCP instead of maintaining brittle per-model function wrappers.",
  headers: ["Dimension", "Production MCP Server", "Ad-hoc Function Glue"],
  rows: [
    ["Model portability", "Works across Claude, OpenAI, Gemini & local", "Rewritten per provider SDK"],
    ["Auth & tenancy", "Per-request OAuth / RBAC enforcement", "Shared static service keys"],
    ["Browser actions", "Structured WebMCP contracts", "Fragile DOM scraping"],
    ["Observability", "Centralized OpenTelemetry & audit trail", "Scattered API logs"],
  ],
};

const process: ProcessCardsSectionData = {
  eyebrow: "HOW WE SHIP MCP",
  heading: "From API surface to verified tool execution.",
  steps: [
    {
      number: "01",
      title: "Map tools & scopes",
      timing: "DISCOVERY",
      description:
        "Audit your APIs, databases, and UI flows to separate read-only resources from write tools and approval gates.",
    },
    {
      number: "02",
      title: "Build typed contracts",
      timing: "IMPLEMENTATION",
      description:
        "Implement MCP servers and WebMCP browser actions with strict Zod / JSON schemas and idempotency keys.",
    },
    {
      number: "03",
      title: "Test with agent evals",
      timing: "VERIFICATION",
      description:
        "Run multi-turn tool-calling benchmarks to catch ambiguous descriptions, bad parameters, and permission leaks.",
    },
    {
      number: "04",
      title: "Deploy & observe",
      timing: "OPERATIONS",
      description:
        "Ship with OpenTelemetry spans, per-tenant rate limits, and clean runbooks in your own repositories.",
    },
  ],
};

const faq: ServicePageData["faq"] = {
  eyebrow: "QUESTIONS",
  heading: "MCP & WebMCP questions.",
  description: "Answers on security, existing APIs, and browser-native WebMCP.",
  defaultOpenIndex: 0,
  items: [
    {
      question: "Can we wrap our existing REST or GraphQL APIs as an MCP server?",
      paragraphs: [
        "Yes. We build a lightweight typed MCP layer in TypeScript or Python over your existing endpoints, enforcing strict input schemas, pagination, and user-scoped permissions.",
      ],
    },
    {
      question: "What is WebMCP and when should we use it?",
      paragraphs: [
        "WebMCP exposes structured, typed actions directly from your web application's frontend so AI assistants and browser agents can navigate views, filter data, or pre-fill forms reliably without brittle UI scraping.",
      ],
    },
    {
      question: "How do you prevent an agent from making destructive writes?",
      paragraphs: [
        "Read-only resources and write tools are separated by scope, write actions require idempotency keys, and high-impact mutations pause for explicit human confirmation.",
      ],
    },
  ],
};

const bottomCta: ServicePageData["bottomCta"] = {
  heading: "Ready to connect your tools safely with MCP?",
  description:
    "Share the internal APIs, databases, or web workflows you want to expose to AI agents and we will design the MCP architecture.",
  primaryCta: { label: "Scope your MCP build", href: "/contact?topic=mcp" },
  secondaryCta: { label: "Explore AI Agents", href: "/ai/agent-development" },
};

function McpInspectorSection() {
  const [activeMode, setActiveMode] = useState(MCP_MODES[0].id);
  const current = MCP_MODES.find((m) => m.id === activeMode) ?? MCP_MODES[0];

  const points = [
    "Separate read-only MCP Resources from mutating MCP Tools.",
    "Validate every argument with strict Zod or JSON schemas before execution.",
    "Bind OAuth 2.1 user tokens so agents never exceed the caller's permissions.",
  ];

  return (
    <section className="border-b border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
      <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-[0.9fr_1.1fr] items-center gap-12 max-[960px]:grid-cols-1 max-[960px]:gap-8 max-[560px]:w-[calc(100%-32px)]">
        <div>
          <p className="mb-3 font-mono text-[9.5px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
            Protocol in action
          </p>
          <h2 className="m-0 font-sans text-[clamp(30px,4vw,44px)] font-semibold leading-[1.06] tracking-[-.045em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            Clean contracts instead of brittle tool glue.
          </h2>
          <p className="mt-4 mb-0 text-[14.5px] leading-[1.7] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            Whether an agent calls a backend API, reads a tenant-scoped database row,
            or drives your React UI through WebMCP, every request passes through
            explicit schemas and permission checks.
          </p>
          <ul className="mt-6 mb-0 divide-y divide-[var(--border-light)] border-y border-[var(--border-light)] p-0 dark:divide-[var(--border-dark)] dark:border-[var(--border-dark)]">
            {points.map((point, index) => (
              <li
                key={point}
                className="flex items-start gap-3 py-3.5 text-[13px] leading-[1.55] text-[var(--text-body)] dark:text-[var(--text-muted-light)]"
              >
                <span className="mt-0.5 font-mono text-[10px] font-semibold text-[var(--accent)]">
                  0{index + 1}
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Interactive MCP Protocol Inspector */}
        <div className="overflow-hidden rounded-2xl border border-[var(--border-light)] bg-white shadow-[0_24px_60px_-24px_rgba(15,23,42,0.16)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-light)] bg-[#fafafb] px-4 py-3 dark:border-[var(--border-dark)] dark:bg-[#141720]">
            <span className="font-mono text-[10px] font-bold tracking-[.12em] text-[var(--text-heading)] uppercase dark:text-[var(--text-light)]">
              MCP PROTOCOL INSPECTOR
            </span>
            <div className="flex items-center gap-1">
              {MCP_MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActiveMode(m.id)}
                  className={`cursor-pointer rounded-md px-2.5 py-1 font-mono text-[10px] font-semibold transition-colors ${
                    activeMode === m.id
                      ? "bg-[var(--accent)] text-white"
                      : "text-[var(--text-muted)] hover:bg-black/5 dark:hover:bg-white/10"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3 p-5">
            <div className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border-light)] bg-[#fcfcfd] px-3.5 py-2 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
              <span className="truncate font-mono text-[11px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                {current.endpoint}
              </span>
              <span className="shrink-0 rounded bg-[var(--accent)]/10 px-2 py-0.5 font-mono text-[9.5px] font-semibold text-[var(--accent)]">
                JSON-RPC 2.0
              </span>
            </div>

            <pre className="m-0 overflow-x-auto rounded-xl bg-[#0f1117] p-4 font-mono text-[11.5px] leading-[1.65] text-slate-100">
              <code>{current.payload}</code>
            </pre>

            <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50/70 px-3.5 py-2 font-mono text-[11px] font-semibold text-emerald-800 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              {current.status}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function McpCapabilitiesSection() {
  return (
    <section className="border-b border-[var(--border-light)] bg-[#fafafa] py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] max-[560px]:py-14">
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[600px]">
            <p className="mb-2.5 font-mono text-[10px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
              MCP ARCHITECTURE
            </p>
            <h2 className="m-0 font-sans text-[clamp(28px,3.6vw,42px)] font-bold leading-[1.08] tracking-[-.04em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              What we build with MCP and WebMCP.
            </h2>
          </div>
          <p className="m-0 max-w-[400px] text-[13.5px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            Standardized, secure bridges between frontier models and your internal
            APIs, databases, and web applications.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-5 max-[760px]:grid-cols-1">
          {MCP_CAPABILITIES.map((item, idx) => (
            <div
              key={item.title}
              className="group flex flex-col justify-between rounded-2xl border border-[var(--border-light)] bg-white p-7 shadow-2xs transition-all hover:border-[var(--accent)]/40 hover:shadow-md dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-[var(--accent)]/10 px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-[var(--accent)]">
                    0{idx + 1} · {item.tag}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[var(--accent)]/30 transition-colors group-hover:bg-[var(--accent)]" />
                </div>
                <h3 className="mt-4 mb-2 font-sans text-[20px] font-semibold tracking-[-.025em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
                  {item.title}
                </h3>
                <p className="m-0 text-[14px] leading-[1.68] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                  {item.description}
                </p>
              </div>
              <div className="mt-5 border-t border-[var(--border-light)] pt-3.5 font-mono text-[11px] text-[var(--text-muted)] dark:border-[var(--border-dark)]">
                {item.stack}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function McpPipelineSection() {
  return (
    <section className="bg-[#0f1117] py-20 text-white max-[560px]:py-14">
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <div className="mx-auto max-w-[660px] text-center">
          <p className="mb-2.5 font-mono text-[10px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
            EXECUTION BOUNDARY
          </p>
          <h2 className="m-0 font-sans text-[clamp(28px,3.6vw,40px)] font-bold leading-[1.1] tracking-[-.04em] text-white">
            Every tool call passes through auth, schema validation, and audit logging.
          </h2>
          <p className="mt-3 mb-0 text-[14px] leading-[1.65] text-white/65">
            Models never hold raw database credentials or unrestricted API keys.
            Requests are scoped to the active user and verified before execution.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-4 gap-4 max-[900px]:grid-cols-2 max-[520px]:grid-cols-1">
          {EXECUTION_HOPS.map((hop) => (
            <div
              key={hop.step}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#161922] p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold text-[var(--accent)]">
                    HOP {hop.step}
                  </span>
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[9.5px] text-white/80">
                    {hop.badge}
                  </span>
                </div>
                <h3 className="mt-3.5 mb-2 font-sans text-[17px] font-semibold text-white">
                  {hop.title}
                </h3>
                <p className="m-0 text-[13px] leading-[1.6] text-white/65">
                  {hop.detail}
                </p>
              </div>
              <div className="mt-5 h-1 w-full rounded-full bg-white/10">
                <div className="h-full w-2/3 rounded-full bg-[var(--accent)]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function McpPageSections() {
  return (
    <>
      <McpHeroSection />
      <ServiceStatsBar stats={stats} />
      <McpInspectorSection />
      <McpCapabilitiesSection />
      <McpPipelineSection />
      <ComparisonTableSection data={comparison} />
      <ProcessCardsSection data={process} />
      <FaqAccordionSection faq={faq} variant="split" />
      <BottomCtaSection bottomCta={bottomCta} />
    </>
  );
}
