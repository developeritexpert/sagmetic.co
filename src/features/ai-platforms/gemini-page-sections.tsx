"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { ServicePageData } from "@/components/services/service-page.types";

type ConsoleTabKey = "text" | "vision-video" | "long-context";

const CONSOLE_SNIPPETS: Record<
  ConsoleTabKey,
  {
    label: string;
    filename: string;
    meta: string;
    raw: string;
  }
> = {
  text: {
    label: "Text",
    filename: "structured_text.ts",
    meta: "@google/genai • gemini-2.5-pro • Schema-enforced JSON + Search Grounding",
    raw: `import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ vertexai: true });

const response = await ai.models.generateContent({
  model: "gemini-2.5-pro",
  contents: "Summarize Q4 semiconductor supply trends.",
  config: {
    tools: [{ googleSearch: {} }],
    responseMimeType: "application/json",
    responseSchema: {
      type: Type.OBJECT,
      properties: {
        summary: { type: Type.STRING },
        riskLevel: { type: Type.STRING },
        sources: { type: Type.ARRAY, items: { type: Type.STRING } },
      },
      required: ["summary", "riskLevel", "sources"],
    },
  },
});`,
  },
  "vision-video": {
    label: "Vision & Video",
    filename: "native_video.py",
    meta: "google-genai SDK • gemini-2.5-flash • Direct GCS Video URI",
    raw: `from google import genai
from google.genai import types

client = genai.Client()

video_part = types.Part.from_uri(
    file_uri="gs://sagmetic-media/inspection_clip.mp4",
    mime_type="video/mp4",
)

response = client.models.generate_content(
    model="gemini-2.5-flash",
    contents=[
        video_part,
        "List every timestamp where a safety defect appears.",
    ],
)
print(response.text)`,
  },
  "long-context": {
    label: "Long Context",
    filename: "long_context.py",
    meta: "google-genai SDK • gemini-2.5-pro • Explicit Context Caching",
    raw: `from google import genai
from google.genai import types

client = genai.Client(vertexai=True, project="sagmetic-prod")

# Pin 1.2M tokens of codebase & PDFs in cache
cache = client.caches.create(
    model="gemini-2.5-pro",
    config=types.CreateCachedContentConfig(
        contents=[gcs_repo_bundle, annual_report_pdf],
        ttl="3600s",
    ),
)

response = client.models.generate_content(
    model="gemini-2.5-pro",
    contents="Identify architectural bottlenecks across services.",
    config=types.GenerateContentConfig(cached_content=cache.name),
)
print(response.text)`,
  },
};

const GEMINI_STATS: ServicePageData["stats"] = [
  { value: "2M+", label: "Token Context", note: "Long-document & video synthesis" },
  { value: "<400ms", label: "Streaming Latency", note: "Adaptive Flash & Pro routing" },
  { value: "Native", label: "Multimodal I/O", note: "Video, audio, PDF & code" },
  { value: "Vertex AI", label: "Enterprise Ready", note: "VPC-SC, IAM & CMEK encryption" },
];

const GEMINI_MODELS = [
  {
    tier: "TIER 01 · ADAPTIVE",
    name: "Gemini 2.5 Flash",
    workload:
      "Real-time multimodal apps, adaptive thinking budgets, and high-concurrency agent workflows.",
    speed: 94,
    tokensLabel: "1M",
    tokensPct: 50,
    recommended: false,
  },
  {
    tier: "RECOMMENDED",
    name: "Gemini 2.5 Pro",
    workload:
      "Deep coding, long-video analysis, complex multimodal reasoning, and enterprise synthesis.",
    speed: 78,
    tokensLabel: "2M",
    tokensPct: 100,
    recommended: true,
  },
  {
    tier: "TIER 03 · ULTRA-LEAN",
    name: "Gemini 2.5 Flash-Lite",
    workload:
      "Massive-scale classification, structured extraction, live translation, and instant routing.",
    speed: 99,
    tokensLabel: "1M",
    tokensPct: 50,
    recommended: false,
  },
];

const ENTERPRISE_CARDS = [
  {
    num: "01",
    tag: "IAM / VPC-SC",
    title: "Vertex AI",
    description:
      "Provisioned throughput, regional data residency, CMEK encryption, and Terraform-managed endpoints inside your own Google Cloud project with zero-training guarantees.",
    span: "md:col-span-7",
    accentTag: false,
  },
  {
    num: "02",
    tag: "Serverless",
    title: "Cloud Run",
    description:
      "Auto-scaling SSE streaming backends and async tool workers with minimal cold starts and per-request concurrency control.",
    span: "md:col-span-5",
    accentTag: false,
  },
  {
    num: "03",
    tag: "Real-Time",
    title: "Firebase",
    description:
      "Direct integration with Firebase Auth, Firestore vector search, and real-time mobile/web client state synchronization.",
    span: "md:col-span-5",
    accentTag: false,
  },
  {
    num: "04",
    tag: "Live Grounding",
    title: "Grounding with Search",
    description:
      "Anchor Gemini responses directly to live Google Search results and internal BigQuery / Vertex AI Search indices with verifiable inline citations.",
    span: "md:col-span-7",
    accentTag: true,
  },
];

const GEMINI_FAQS = [
  {
    question: "When should we use Gemini 2.5 Pro vs. Flash?",
    answer:
      "Use Gemini 2.5 Pro for complex reasoning, multi-file coding, and 2M-token document or video synthesis. Route real-time UX, classification, and high-concurrency agent steps to Flash or Flash-Lite to minimize latency and inference spend.",
  },
  {
    question: "Can Gemini ingest raw video and audio natively?",
    answer:
      "Yes. Gemini processes MP4 video, WAV/MP3 audio, and high-resolution images directly via Google Cloud Storage URIs—eliminating brittle separate OCR and transcription pipelines.",
  },
  {
    question: "How is enterprise data privacy enforced?",
    answer:
      "All enterprise deployments run inside your own Google Cloud project on Vertex AI with VPC Service Controls, IAM governance, CMEK encryption, and contractual zero-training guarantees.",
  },
  {
    question: "How fast can we migrate an existing LLM app?",
    answer:
      "Typical migrations complete in 2–3 weeks. We port prompts and tool schemas to the Google GenAI SDK, run side-by-side golden eval benchmarks, and roll out production traffic with zero downtime.",
  },
];

const bottomCta: ServicePageData["bottomCta"] = {
  heading: "Ready to deploy with Google Gemini?",
  description:
    "Speak with our AI architects to scope a Vertex AI deployment, multimodal prototype, or latency optimization sprint.",
  primaryCta: { label: "Build with Gemini", href: "/contact?topic=gemini" },
  secondaryCta: { label: "Explore AI Services", href: "/ai" },
};

const KEYWORDS = new Set([
  "import",
  "from",
  "const",
  "new",
  "await",
  "async",
  "true",
  "True",
  "print",
]);

function highlightLine(line: string) {
  const commentIndex = line.indexOf("#");
  const codePart = commentIndex >= 0 ? line.slice(0, commentIndex) : line;
  const commentPart = commentIndex >= 0 ? line.slice(commentIndex) : "";
  const tokens = codePart.split(/("[^"]*"|\b[A-Za-z_]\w*\b)/g);

  return (
    <>
      {tokens.map((token, idx) => {
        if (!token) return null;
        if (token.startsWith('"') && token.endsWith('"')) {
          return (
            <span key={idx} className="text-[#7ee787]">
              {token}
            </span>
          );
        }
        if (KEYWORDS.has(token)) {
          return (
            <span
              key={idx}
              className={
                token === "true" || token === "True"
                  ? "text-[#f2cc60]"
                  : token === "print"
                    ? "text-sky-300"
                    : "text-[#ff7b72]"
              }
            >
              {token}
            </span>
          );
        }
        return (
          <span key={idx} className="text-[#e6edf3]">
            {token}
          </span>
        );
      })}
      {commentPart && <span className="text-[#6e7681]">{commentPart}</span>}
    </>
  );
}

export function GeminiPageSections() {
  const [activeTab, setActiveTab] = useState<ConsoleTabKey>("text");
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const currentSnippet = CONSOLE_SNIPPETS[activeTab];

  const handleCopy = () => {
    void navigator.clipboard?.writeText(currentSnippet.raw);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <>
      {/* SECTION 1: HERO (MATCHING OPENAI & ANTHROPIC LAYOUT) */}
      <section
        aria-labelledby="gemini-heading"
        className="relative isolate overflow-hidden border-b border-[var(--border-light)] bg-white dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]"
      >
        {/* Right Ambient Gemini Emblem with outward color glow & subtle edge fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-[46%] max-w-[560px] pb-8 max-[960px]:w-full max-[960px]:max-w-none max-[960px]:opacity-25"
        >
          {/* Outward color aura behind the emblem */}
          <div className="absolute -inset-12 bg-[radial-gradient(circle_at_62%_48%,rgba(79,70,229,0.38),rgba(147,51,234,0.24)_38%,rgba(220,38,38,0.16)_58%,transparent_76%)] blur-2xl" />
          <Image
            src="/gemini/gemini.png"
            alt=""
            fill
            priority
            sizes="(max-width: 960px) 100vw, 46vw"
            className="object-contain object-right mix-blend-multiply [mask-image:linear-gradient(to_left,black_76%,transparent_100%)] dark:mix-blend-normal"
          />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white/75 to-transparent dark:from-[var(--surface-dark)]" />
        </div>

        {/* Left Ambient Text Aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-[62%] bg-[radial-gradient(ellipse_75%_65%_at_28%_48%,rgba(99,102,241,0.075),rgba(220,38,38,0.055)_48%,transparent_76%)] blur-2xl"
        />

        {/* Left Content Column */}
        <div className="relative mx-auto flex min-h-[540px] w-[min(1160px,calc(100%-48px))] items-center py-20 max-[960px]:min-h-[480px] max-[560px]:w-[calc(100%-32px)] max-[560px]:py-14">
          <div className="w-[min(640px,100%)]">
            <div className="mb-4 flex items-center gap-3">
              <span className="font-mono text-[10.5px] font-semibold tracking-[.16em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
                GOOGLE GEMINI ENGINEERING
              </span>
              <span className="h-[2px] w-8 bg-[var(--accent)]" aria-hidden="true" />
            </div>

            <h1
              id="gemini-heading"
              className="m-0 font-sans text-[clamp(36px,4.5vw,56px)] font-bold leading-[1.03] tracking-[-.045em] text-[var(--text-hero)] dark:text-[var(--text-light-hero)]"
            >
              <span className="block md:whitespace-nowrap">Multimodal AI built for</span>
              <span className="mt-1 block text-[var(--accent)] md:whitespace-nowrap">
                2M+ token scale.
              </span>
            </h1>

            <p className="mt-5 mb-0 max-w-[540px] text-[15px] leading-[1.68] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              Process native video, audio, PDFs, and massive codebases with Google
              Gemini—combining long-context reasoning and Search grounding on
              Vertex AI.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/contact?topic=gemini"
                className="inline-flex min-h-10 items-center justify-center rounded-[6px] bg-[var(--accent)] px-5 text-[12.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
              >
                Build with Gemini →
              </Link>
              <a
                href="#console"
                className="inline-flex min-h-10 items-center justify-center rounded-[6px] border border-[var(--border-light)] bg-white px-5 text-[12.5px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-light)]"
              >
                Open API Console
              </a>
            </div>
          </div>
        </div>
      </section>

      <ServiceStatsBar stats={GEMINI_STATS} />

      {/* SECTION 2: INTERACTIVE MULTIMODAL API CONSOLE */}
      <section
        id="console"
        className="border-b border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-14"
      >
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-[560px]">
              <p className="mb-2 font-mono text-[10px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
                INTERACTIVE CONSOLE
              </p>
              <h2 className="m-0 font-sans text-[clamp(28px,3.6vw,40px)] font-bold leading-[1.08] tracking-[-.04em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
                Google GenAI SDK in Production
              </h2>
            </div>
            <p className="m-0 max-w-[420px] text-[13.5px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              Switch modalities to inspect context caching, native video ingestion,
              and schema-enforced JSON outputs.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#141414] shadow-[0_24px_60px_-20px_rgba(15,23,42,0.45)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#1c1c1c] px-4 py-3">
              <div className="flex flex-wrap items-center gap-1.5" role="tablist">
                {(Object.keys(CONSOLE_SNIPPETS) as ConsoleTabKey[]).map((key) => {
                  const isCurrent = activeTab === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      onClick={() => setActiveTab(key)}
                      className={`cursor-pointer rounded-md px-3 py-1.5 font-mono text-[11px] font-semibold transition-colors ${
                        isCurrent
                          ? "bg-[var(--accent)] text-white"
                          : "text-neutral-400 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      {CONSOLE_SNIPPETS[key].label}
                    </button>
                  );
                })}
                <span className="ml-2 hidden font-mono text-[11px] text-neutral-500 sm:inline">
                  {currentSnippet.filename}
                </span>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] font-semibold text-neutral-200 transition-colors hover:bg-white/10"
              >
                <span>{copied ? "✓" : "❐"}</span>
                <span>{copied ? "Copied!" : "Copy Code"}</span>
              </button>
            </div>

            <pre className="m-0 overflow-x-auto p-6 font-mono text-[12px] leading-[1.68] [scrollbar-color:rgba(255,255,255,0.18)_transparent] [scrollbar-width:thin]">
              <code>
                {currentSnippet.raw.split("\n").map((line, i) => (
                  <div key={`${activeTab}-${i}`} className="min-h-[1.68em]">
                    {highlightLine(line)}
                  </div>
                ))}
              </code>
            </pre>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#181818] px-5 py-2.5 font-mono text-[10.5px] text-neutral-400">
              <span>{currentSnippet.meta}</span>
              <span className="flex items-center gap-2 text-neutral-200">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                VERTEX_AI_READY
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: GEMINI 2.5 MODELS LEDGER */}
      <section
        id="models"
        className="border-b border-[var(--border-light)] bg-[#fafafa] py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] max-[560px]:py-14"
      >
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="mb-2 font-mono text-[10px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
                SPECIFICATION LEDGER
              </p>
              <h2 className="m-0 font-sans text-[clamp(28px,3.6vw,40px)] font-bold leading-[1.08] tracking-[-.04em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
                Gemini 2.5 Models
              </h2>
            </div>
            <p className="m-0 max-w-[420px] text-[13.5px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              Deterministic routing across the Gemini 2.5 family—balancing reasoning
              depth, context size, and streaming cost.
            </p>
          </div>

          <div className="space-y-4">
            {GEMINI_MODELS.map((model) => (
              <div
                key={model.name}
                className={`grid grid-cols-1 items-center gap-6 rounded-2xl border bg-white p-6 shadow-2xs transition-shadow hover:shadow-md dark:bg-[var(--surface-dark)] lg:grid-cols-12 ${
                  model.recommended
                    ? "border-[var(--accent)]/40 border-l-[4px] border-l-[var(--accent)]"
                    : "border-[var(--border-light)] dark:border-[var(--border-dark)]"
                }`}
              >
                <div className="lg:col-span-3">
                  {model.recommended ? (
                    <span className="mb-1.5 inline-block rounded-full bg-[var(--accent)] px-2.5 py-0.5 font-mono text-[9.5px] font-semibold tracking-wider text-white uppercase">
                      {model.tier}
                    </span>
                  ) : (
                    <div className="mb-1 font-mono text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                      {model.tier}
                    </div>
                  )}
                  <h3 className="m-0 font-sans text-[20px] font-bold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                    {model.name}
                  </h3>
                </div>

                <div className="text-[13.5px] leading-[1.6] text-[var(--text-body)] dark:text-[var(--text-muted-light)] lg:col-span-3">
                  {model.workload}
                </div>

                <div className="lg:col-span-3">
                  <div className="mb-1.5 flex justify-between font-mono text-[10.5px]">
                    <span className="text-[var(--text-muted)]">THROUGHPUT</span>
                    <span
                      className={`font-semibold ${
                        model.recommended ? "text-[var(--accent)]" : "text-[var(--text-heading)] dark:text-[var(--text-light)]"
                      }`}
                    >
                      {model.speed}%
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-black/5 dark:bg-white/10">
                    <div
                      className={`h-full rounded-full ${
                        model.recommended ? "bg-[var(--accent)]" : "bg-[#111827] dark:bg-slate-200"
                      }`}
                      style={{ width: `${model.speed}%` }}
                    />
                  </div>
                </div>

                <div className="lg:col-span-3">
                  <div className="mb-1.5 flex justify-between font-mono text-[10.5px]">
                    <span className="text-[var(--text-muted)]">CONTEXT</span>
                    <span
                      className={`font-semibold ${
                        model.recommended ? "text-[var(--accent)]" : "text-[var(--text-heading)] dark:text-[var(--text-light)]"
                      }`}
                    >
                      {model.tokensLabel}
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-black/5 dark:bg-white/10">
                    <div
                      className={`h-full rounded-full ${
                        model.recommended ? "bg-[var(--accent)]" : "bg-[#111827] dark:bg-slate-200"
                      }`}
                      style={{ width: `${model.tokensPct}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: ASYMMETRIC 2x2 CLOUD ARCHITECTURE GRID */}
      <section
        id="enterprise"
        className="border-b border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-14"
      >
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-[620px]">
            <p className="mb-2 font-mono text-[10px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
              GOOGLE CLOUD &amp; ENTERPRISE
            </p>
            <h2 className="m-0 font-sans text-[clamp(28px,3.6vw,40px)] font-bold leading-[1.08] tracking-[-.04em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              Cloud-Native Integration Architecture
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            {ENTERPRISE_CARDS.map((card) => (
              <div
                key={card.num}
                className={`flex flex-col justify-between rounded-2xl border border-[var(--border-light)] bg-[#fcfcfd] p-7 shadow-2xs transition-all hover:border-[var(--accent)]/40 hover:shadow-md dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] ${card.span}`}
              >
                <div className="mb-6 flex items-start justify-between gap-4">
                  <span className="font-mono text-[28px] font-bold leading-none text-[var(--accent)]">
                    {card.num}
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-[10px] font-semibold tracking-wider uppercase ${
                      card.accentTag
                        ? "bg-[#fff1f1] text-[var(--accent)] dark:bg-[var(--accent)]/15"
                        : "border border-[var(--border-light)] bg-white text-[var(--text-muted)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]"
                    }`}
                  >
                    {card.tag}
                  </span>
                </div>
                <div>
                  <h3 className="m-0 font-sans text-[22px] font-bold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 mb-0 text-[13.5px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: SPLIT FAQ */}
      <section
        id="faq"
        className="border-b border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-14"
      >
        <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-1 gap-12 lg:grid-cols-12 max-[560px]:w-[calc(100%-32px)]">
          <div className="lg:col-span-5">
            <p className="mb-2.5 font-mono text-[10px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
              QUESTIONS
            </p>
            <h2 className="m-0 font-sans text-[clamp(28px,3.6vw,40px)] font-bold leading-[1.1] tracking-[-.04em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              Google Gemini questions.
            </h2>
            <p className="mt-3 mb-0 max-w-[380px] text-[14px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              Answers on Pro vs. Flash routing, native video ingestion, Vertex AI
              privacy, and migrations.
            </p>
          </div>

          <div className="divide-y divide-[var(--border-light)] border-y border-[var(--border-light)] dark:divide-[var(--border-dark)] dark:border-[var(--border-dark)] lg:col-span-7">
            {GEMINI_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="group flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="font-sans text-[16px] font-medium text-[var(--text-heading)] transition-colors group-hover:text-[var(--accent)] dark:text-[var(--text-light)] sm:text-[18px]">
                      {item.question}
                    </span>
                    <span className="shrink-0 font-mono text-[22px] leading-none text-[var(--accent)]">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-0 mb-0 pb-5 text-[14px] leading-[1.68] text-[var(--text-body)] dark:text-[var(--text-muted-light)] sm:text-[15px]">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <BottomCtaSection bottomCta={bottomCta} />
    </>
  );
}
