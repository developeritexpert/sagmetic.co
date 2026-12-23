"use client";

import { useState } from "react";

const PYTHON_CODE = `from tenacity import retry, stop_after_attempt, wait_exponential
from anthropic import AsyncAnthropic, RateLimitError
from opentelemetry import trace

tracer = trace.get_tracer("sagmetic.claude.gateway")
client = AsyncAnthropic(timeout=12.0, max_retries=0)

@retry(
    retry=retry_if_exception_type(RateLimitError),
    wait=wait_exponential(multiplier=1, min=1, max=8),
    stop=stop_after_attempt(3),
)
async def stream_verified(prompt: str, context: str):
    sanitized = scrub_pii(prompt)

    with tracer.start_as_current_span("anthropic.stream"):
        async with client.messages.stream(
            model="claude-sonnet-4-20250514",
            max_tokens=1024,
            system=[{
                "type": "text",
                "text": context,
                "cache_control": {"type": "ephemeral"},
            }],
            messages=[{"role": "user", "content": sanitized}],
        ) as stream:
            async for text in stream.text_stream:
                yield text`;

const TS_CODE = `import Anthropic from "@anthropic-ai/sdk";
import { trace } from "@opentelemetry/api";
import { withRetry, redactPII } from "./guardrails";

const client = new Anthropic({ timeout: 12_000, maxRetries: 0 });
const tracer = trace.getTracer("sagmetic.claude.gateway");

export async function* streamVerified(
  prompt: string,
  context: string,
  signal: AbortSignal
) {
  const safePrompt = redactPII(prompt);

  const stream = await withRetry(() =>
    tracer.startActiveSpan("anthropic.stream", async () =>
      client.messages.stream({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1024,
        system: [{
          type: "text",
          text: context,
          cache_control: { type: "ephemeral" },
        }],
        messages: [{ role: "user", content: safePrompt }],
      }, { signal })
    )
  );

  for await (const event of stream) {
    if (event.type === "content_block_delta") {
      yield event.delta;
    }
  }
}`;

const ARCHITECTURE_POINTS = [
  {
    title: "Exponential Retry & Failover Logic",
    description: "Jittered backoff on 429/529 with Bedrock & Vertex fallback.",
  },
  {
    title: "Low-Latency Token Streaming",
    description: "SSE streaming with abort signals on client disconnect.",
  },
  {
    title: "Prompt Caching & Tool Schemas",
    description: "Ephemeral cache_control with strict schemas & PII redaction.",
  },
  {
    title: "Full-Stack Observability",
    description: "Logs cache hit rate, latency, token cost & trace IDs.",
  },
];

const KEYWORDS = new Set([
  "import",
  "from",
  "const",
  "new",
  "await",
  "async",
  "def",
  "with",
  "as",
  "for",
  "in",
  "if",
  "yield",
  "export",
  "function",
  "of",
]);

function highlightCodeLine(line: string) {
  const commentIdx = line.search(/(\/\/|#)/);
  const codePart = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
  const commentPart = commentIdx >= 0 ? line.slice(commentIdx) : "";

  const tokens = codePart.split(/("[^"]*"|\b\d+(?:[._]\d+)*\b|\b[A-Za-z_]\w*\b)/g);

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
        if (/^\d+(?:[._]\d+)*$/.test(token)) {
          return (
            <span key={idx} className="text-[#f2cc60]">
              {token}
            </span>
          );
        }
        if (KEYWORDS.has(token)) {
          return (
            <span key={idx} className="text-[#ff7b72]">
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

export function AnthropicApiSection() {
  const [lang, setLang] = useState<"python" | "ts">("python");
  const [copied, setCopied] = useState(false);

  const activeCode = lang === "python" ? PYTHON_CODE : TS_CODE;

  const handleCopy = () => {
    void navigator.clipboard?.writeText(activeCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <section className="relative border-b border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-14">
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        {/* 2-Column Aligned Layout: Left Header + Checklist | Right Code Card */}
        <div className="grid grid-cols-[0.88fr_1.12fr] items-stretch gap-10 max-[960px]:grid-cols-1">
          {/* Left Header + Checklist */}
          <div className="flex flex-col justify-between">
            <div>
              <p className="mb-2 font-mono text-[10px] font-semibold tracking-[.16em] text-[var(--accent)] uppercase">
                ARCHITECTURE
              </p>
              <h2 className="m-0 font-sans text-[clamp(26px,3.1vw,34px)] font-bold leading-[1.12] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
                What a production Claude API call actually looks like
              </h2>
            </div>

            <div className="mt-7 divide-y divide-[var(--border-light)] border-l border-[var(--border-light)] pl-6 dark:divide-[var(--border-dark)] dark:border-[var(--border-dark)]">
              {ARCHITECTURE_POINTS.map((item) => (
                <div key={item.title} className="py-3.5 first:pt-1 last:pb-1">
                  <div className="flex items-center gap-2 font-sans text-[14.5px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                    <span className="text-[var(--accent)]" aria-hidden="true">
                      ✓
                    </span>
                    <span>{item.title}</span>
                  </div>
                  <p className="mt-1 mb-0 text-[13px] leading-[1.55] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Dark Code Card */}
          <div className="flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#141414] shadow-[0_24px_60px_-20px_rgba(15,23,42,0.45)]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#1c1c1c] px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setLang("python")}
                    className={`cursor-pointer rounded-[5px] px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                      lang === "python"
                        ? "bg-[var(--accent)] text-white"
                        : "text-neutral-400 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    claude_client.py
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang("ts")}
                    className={`cursor-pointer rounded-[5px] px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                      lang === "ts"
                        ? "bg-[var(--accent)] text-white"
                        : "text-neutral-400 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    claudeClient.ts
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-[5px] border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] font-semibold text-neutral-200 transition-colors hover:bg-white/10"
              >
                <span>{copied ? "✓" : "❐"}</span>
                <span>{copied ? "Copied" : "Copy Code"}</span>
              </button>
            </div>

            <pre className="m-0 max-h-[340px] flex-1 overflow-auto p-5 font-mono text-[11.5px] leading-[1.65] [scrollbar-color:rgba(255,255,255,0.18)_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-white/15 hover:[&::-webkit-scrollbar-thumb]:bg-white/30">
              <code>
                {activeCode.split("\n").map((line, i) => (
                  <div key={`${lang}-${i}`} className="min-h-[1.65em]">
                    {highlightCodeLine(line)}
                  </div>
                ))}
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
