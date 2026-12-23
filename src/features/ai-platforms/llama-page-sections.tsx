"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { ServicePageData } from "@/components/services/service-page.types";

type ModelClassKey = "70b" | "405b";
type PrecisionKey = "bf16" | "fp8" | "int4";

const LLAMA_STATS: ServicePageData["stats"] = [
  { value: "Open Weights", label: "Model Ownership", note: "No closed-API lock-in" },
  { value: "vLLM / FP8", label: "Inference Speed", note: "PagedAttention & quantization" },
  { value: "LoRA / SFT", label: "Fine-Tuning", note: "Domain style & schema alignment" },
  { value: "VPC / On-Prem", label: "Deployment", note: "Zero external data egress" },
];

const ECON_CONFIGS: Record<
  ModelClassKey,
  {
    apiRatePerM: number;
    clusterCost: number;
    clusterCapacityM: number;
    gpuLabel: string;
    rateText: string;
    breakevenM: number;
  }
> = {
  "70b": {
    apiRatePerM: 5.0,
    clusterCost: 2400,
    clusterCapacityM: 1000,
    gpuLabel: "2× H100",
    rateText: "~$5.00 / 1M blended",
    breakevenM: 480,
  },
  "405b": {
    apiRatePerM: 15.0,
    clusterCost: 11200,
    clusterCapacityM: 1600,
    gpuLabel: "8× H100",
    rateText: "~$15.00 / 1M blended",
    breakevenM: 750,
  },
};

const WORKLOAD_PRESETS = [
  { label: "RAG & Support", sub: "150M / mo", value: 150 },
  { label: "Agentic Coding", sub: "600M / mo", value: 600 },
  { label: "Enterprise Batch", sub: "2,000M / mo", value: 2000 },
];

const LEDGER_MODELS = [
  {
    name: "Llama 3.1 / 3.3 8B",
    family: "Edge / Fast",
    params: "8B",
    context: "128K",
    useCase: "Classification, edge routing, lightweight RAG",
    highlight: false,
    specs: {
      bf16: { quant: "BF16 (16-bit)", vram: "19 GB", gpu: "1x A10G (24GB)" },
      fp8: { quant: "FP8 Dynamic", vram: "10 GB", gpu: "1x L4 (24GB)" },
      int4: { quant: "INT4 / AWQ", vram: "6 GB", gpu: "1x T4 / RTX 4090" },
    },
  },
  {
    name: "Llama 3.3 70B",
    family: "Production Default",
    params: "70B",
    context: "128K",
    useCase: "Enterprise RAG, tool calling, multilingual agents",
    highlight: true,
    specs: {
      bf16: { quant: "BF16 (16-bit)", vram: "152 GB", gpu: "2x H100 (80GB)" },
      fp8: { quant: "FP8 Dynamic", vram: "78 GB", gpu: "2x H100 (80GB)" },
      int4: { quant: "INT4 / AWQ", vram: "42 GB", gpu: "1x A100 (80GB)" },
    },
  },
  {
    name: "Llama 4 Maverick",
    family: "Multimodal MoE",
    params: "17B active (400B total)",
    context: "1M",
    useCase: "Long-context reasoning, vision + code synthesis",
    highlight: false,
    specs: {
      bf16: { quant: "BF16 (16-bit)", vram: "820 GB", gpu: "8x H200 (141GB)" },
      fp8: { quant: "FP8 Dynamic", vram: "420 GB", gpu: "8x H100 (80GB)" },
      int4: { quant: "INT4 / AWQ", vram: "220 GB", gpu: "4x H100 (80GB)" },
    },
  },
  {
    name: "Llama 3.1 405B",
    family: "Frontier Scale",
    params: "405B",
    context: "128K",
    useCase: "Synthetic data generation & distillation teacher",
    highlight: false,
    specs: {
      bf16: { quant: "BF16 (16-bit)", vram: "860 GB", gpu: "8x H200 / 16x H100" },
      fp8: { quant: "FP8 Dynamic", vram: "440 GB", gpu: "8x H100 (80GB)" },
      int4: { quant: "INT4 / AWQ", vram: "235 GB", gpu: "4x H100 (80GB)" },
    },
  },
];

const PRECISION_NOTES: Record<PrecisionKey, string> = {
  bf16: "Showing full BF16 (16-bit) weight estimates including ~20% KV cache headroom.",
  fp8: "Showing FP8 dynamic quantization estimates including KV cache headroom (~20%).",
  int4: "Showing INT4 / AWQ quantized estimates for maximum cost efficiency and VRAM savings.",
};

const INFRA_LAYERS = [
  {
    num: "01",
    tag: "PEFT / TRL",
    title: "Custom Fine-Tuning & RLHF",
    description:
      "LoRA and QLoRA adaptation plus DPO alignment trained on your proprietary corpora, domain terminology, and internal reasoning traces.",
  },
  {
    num: "02",
    tag: "CUDA / Kernels",
    title: "Quantization & Inference Tuning",
    description:
      "Hardware-aware FP8, AWQ, TensorRT-LLM compilation, and PagedAttention tuning to maximize tokens per second per GPU dollar.",
  },
  {
    num: "03",
    tag: "Kubernetes / IaC",
    title: "Private VPC & Air-Gapped Hosting",
    description:
      "Terraform-managed GPU clusters on AWS, GCP, or on-premise H100 racks with autoscaling, Prometheus metrics, and zero external egress.",
  },
  {
    num: "04",
    tag: "Safety & Search",
    title: "RAG & Agentic Guardrails",
    description:
      "Hybrid retrieval backed by pgvector or Qdrant, paired with Llama Guard input/output filtering and automated citation verification.",
  },
];

const LLAMA_FAQS = [
  {
    question: "Can we use Meta Llama models commercially without royalties?",
    answer:
      "Yes. Under the Meta Llama Community License, commercial use and redistribution are permitted for organizations under 700 million monthly active users, with full ownership of your fine-tuned adapters and weights.",
  },
  {
    question: "When is self-hosting GPU nodes cheaper than per-token APIs?",
    answer:
      "At sustained traffic above ~50M tokens/day—or whenever prompt caching, batch extraction, and strict data sovereignty are required—dedicated FP8 vLLM clusters typically cut total inference spend by 45–70%.",
  },
  {
    question: "How long does a custom LoRA fine-tuning engagement take?",
    answer:
      "Most fine-tuning sprints ship in 2–4 weeks: week one covers dataset curation and golden eval design, week two runs distributed LoRA/DPO training, and weeks three–four handle quantization, red-teaming, and VPC rollout.",
  },
  {
    question: "Do you support air-gapped or strict on-premise data residency?",
    answer:
      "Yes. We package weights, container images, vector databases, and Llama Guard filters as offline Helm charts ready for regulated finance, healthcare, and defense environments with zero outbound internet access.",
  },
];

const LLAMA_BOTTOM_CTA: ServicePageData["bottomCta"] = {
  heading: "Own your weights. Control your costs.",
  description:
    "Meet with our infrastructure engineers to benchmark Llama 3.3 on your workload, size your GPU cluster, and plan a zero-egress rollout.",
  primaryCta: { label: "Scope a Llama build", href: "/contact?topic=llama" },
  secondaryCta: { label: "Explore Private LLMs", href: "/ai/private-llm" },
};

function formatUSD(val: number) {
  return "$" + Math.round(val).toLocaleString("en-US");
}

export function LlamaPageSections() {
  const [currentModel, setCurrentModel] = useState<ModelClassKey>("70b");
  const [currentVolumeM, setCurrentVolumeM] = useState(600);
  const [precision, setPrecision] = useState<PrecisionKey>("fp8");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const cfg = ECON_CONFIGS[currentModel];
  const sliderPct = ((currentVolumeM - 50) / (5000 - 50)) * 100;
  const apiCost = currentVolumeM * cfg.apiRatePerM;
  const clusters = Math.max(1, Math.ceil(currentVolumeM / cfg.clusterCapacityM));
  const selfCost = clusters * cfg.clusterCost;
  const totalCapacityM = clusters * cfg.clusterCapacityM;
  const utilization = Math.min(100, Math.round((currentVolumeM / totalCapacityM) * 100));
  const savings = apiCost - selfCost;
  const maxCost = Math.max(apiCost, selfCost, 1);
  const apiBarPct = Math.max(4, Math.round((apiCost / maxCost) * 100));
  const selfBarPct = Math.max(4, Math.round((selfCost / maxCost) * 100));
  const pctReduction = savings > 0 ? Math.round((savings / apiCost) * 100) : 0;

  return (
    <>
      {/* HERO SECTION (Matching OpenAI / Anthropic / Gemini) */}
      <section
        aria-labelledby="llama-heading"
        className="relative isolate overflow-hidden border-b border-[var(--border-light)] bg-white dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-[46%] max-w-[560px] pb-8 max-[960px]:w-full max-[960px]:max-w-none max-[960px]:opacity-25"
        >
          <div className="absolute -inset-12 bg-[radial-gradient(circle_at_62%_48%,rgba(37,99,235,0.34),rgba(59,130,246,0.18)_44%,rgba(14,165,233,0.08)_64%,transparent_78%)] blur-2xl" />
          <Image
            src="/meta/meta.png"
            alt=""
            fill
            priority
            sizes="(max-width: 960px) 100vw, 46vw"
            className="object-contain object-right p-4 mix-blend-multiply [mask-image:linear-gradient(to_left,black_76%,transparent_100%)] dark:mix-blend-normal"
          />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white/75 to-transparent dark:from-[var(--surface-dark)]" />
        </div>

        {/* Left Ambient Text Aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-[62%] bg-[radial-gradient(ellipse_75%_65%_at_28%_48%,rgba(37,99,235,0.075),rgba(220,38,38,0.055)_48%,transparent_76%)] blur-2xl"
        />

        <div className="relative mx-auto flex min-h-[540px] w-[min(1160px,calc(100%-48px))] items-center py-20 max-[960px]:min-h-[480px] max-[560px]:w-[calc(100%-32px)] max-[560px]:py-14">
          <div className="w-[min(640px,100%)]">
            <div className="mb-4 flex items-center gap-3">
              <span className="font-mono text-[10.5px] font-semibold tracking-[.16em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
                META LLAMA ENGINEERING
              </span>
              <span className="h-[2px] w-8 bg-[var(--accent)]" aria-hidden="true" />
            </div>

            <h1
              id="llama-heading"
              className="m-0 font-sans text-[clamp(36px,4.5vw,56px)] font-bold leading-[1.03] tracking-[-.045em] text-[var(--text-hero)] dark:text-[var(--text-light-hero)]"
            >
              <span className="block md:whitespace-nowrap">Open-weight Llama, tuned</span>
              <span className="mt-1 block text-[var(--accent)] md:whitespace-nowrap">
                for your own cloud.
              </span>
            </h1>

            <p className="mt-5 mb-0 max-w-[540px] text-[15px] leading-[1.68] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              Serve Llama 3.3 and Llama 4 models inside your AWS, Azure, GCP, or
              on-premise GPU cluster with vLLM, LoRA fine-tuning, and zero
              per-token vendor lock-in.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/contact?topic=llama"
                className="inline-flex min-h-10 items-center justify-center rounded-[6px] bg-[var(--accent)] px-5 text-[12.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
              >
                Scope a Llama build →
              </Link>
              <a
                href="#deploy"
                className="inline-flex min-h-10 items-center justify-center rounded-[6px] border border-[var(--border-light)] bg-white px-5 text-[12.5px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-light)]"
              >
                Cost Simulator
              </a>
            </div>
          </div>
        </div>
      </section>

      <ServiceStatsBar stats={LLAMA_STATS} />

      {/* SECTION 2 — UNIT ECONOMICS & SOVEREIGNTY SIMULATOR */}
      <section
        id="deploy"
        className="border-b border-[var(--border-light)] bg-[#fafafa] py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] max-[560px]:py-14"
      >
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 max-w-[660px]">
            <div className="mb-2 font-mono text-[10px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
              02 / UNIT ECONOMICS &amp; OWNERSHIP
            </div>
            <h2 className="m-0 font-sans text-[clamp(28px,3.6vw,40px)] font-bold tracking-[-0.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              Stop paying per-token rent at scale
            </h2>
            <p className="mt-3 mb-0 text-[14.5px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              Compare linear proprietary API billing against dedicated, open-weight
              Meta Llama GPU clusters. Model your workload volume to see when
              self-hosting flips your unit economics.
            </p>
          </div>

          <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[var(--border-light)] bg-white shadow-xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:grid-cols-12">
            {/* Left Controls */}
            <div className="flex flex-col justify-between gap-7 border-b border-[var(--border-light)] p-6 dark:border-[var(--border-dark)] sm:p-8 lg:col-span-5 lg:border-r lg:border-b-0">
              <div className="space-y-7">
                <div>
                  <label className="mb-2.5 block font-mono text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
                    Workload Preset
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {WORKLOAD_PRESETS.map((preset) => {
                      const isMatch = preset.value === currentVolumeM;
                      return (
                        <button
                          key={preset.label}
                          type="button"
                          onClick={() => setCurrentVolumeM(preset.value)}
                          className={`cursor-pointer rounded-lg border px-3 py-2 text-left font-mono text-xs transition-colors ${
                            isMatch
                              ? "border-[var(--accent)] bg-[#fef2f2] font-semibold text-[var(--accent)] dark:bg-[var(--accent)]/15"
                              : "border-[var(--border-light)] bg-[#fafafa] text-[var(--text-muted)] hover:border-zinc-300 hover:text-[var(--text-primary)] dark:border-[var(--border-dark)] dark:bg-white/5"
                          }`}
                        >
                          {preset.label}
                          <span className="mt-0.5 block text-[10px] opacity-80">
                            {preset.sub}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <label
                      htmlFor="token-slider"
                      className="font-mono text-[11px] tracking-wider text-[var(--text-muted)] uppercase"
                    >
                      Monthly Token Volume
                    </label>
                    <span className="rounded-md border border-[var(--border-light)] bg-[#f4f4f5] px-2.5 py-0.5 font-mono text-sm font-semibold text-[var(--text-heading)] dark:border-[var(--border-dark)] dark:bg-white/10 dark:text-[var(--text-light)]">
                      {currentVolumeM.toLocaleString("en-US")}M tokens
                    </span>
                  </div>
                  <input
                    id="token-slider"
                    type="range"
                    min={50}
                    max={5000}
                    step={50}
                    value={currentVolumeM}
                    onChange={(e) => setCurrentVolumeM(Number(e.target.value))}
                    style={{
                      background: `linear-gradient(to right, #DC2626 0%, #DC2626 ${sliderPct}%, #E4E4E7 ${sliderPct}%, #E4E4E7 100%)`,
                    }}
                    className="h-1.5 w-full cursor-pointer appearance-none rounded-full accent-[var(--accent)] outline-none"
                  />
                  <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-[var(--text-muted)]">
                    <span>50M</span>
                    <span>1,000M</span>
                    <span>2,500M</span>
                    <span>5,000M</span>
                  </div>
                </div>

                <div>
                  <span className="mb-2.5 block font-mono text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
                    Model Class
                  </span>
                  <div className="grid grid-cols-2 gap-1 rounded-lg border border-[var(--border-light)] bg-[#f4f4f5] p-1 dark:border-[var(--border-dark)] dark:bg-white/5">
                    {(
                      [
                        { id: "70b", label: "Llama 3.3 70B (FP8)" },
                        { id: "405b", label: "Llama 3.1 405B (FP8)" },
                      ] as const
                    ).map((item) => {
                      const active = currentModel === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setCurrentModel(item.id)}
                          className={`cursor-pointer rounded-md border px-3 py-2 font-mono text-xs transition-all ${
                            active
                              ? "border-[var(--border-light)] bg-white font-semibold text-[var(--text-heading)] shadow-2xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] dark:text-[var(--text-light)]"
                              : "border-transparent font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <p className="m-0 border-t border-[var(--border-light)] pt-5 text-xs leading-relaxed text-[var(--text-muted)] dark:border-[var(--border-dark)]">
                Flat monthly GPU cost—$0 extra per token within cluster capacity.
              </p>
            </div>

            {/* Right Live Breakdown */}
            <div className="flex flex-col justify-between bg-[#fafafa] dark:bg-[var(--surface-raised-dark)] lg:col-span-7">
              <div className="space-y-8 p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-light)] pb-6 dark:border-[var(--border-dark)]">
                  <div>
                    <div className="mb-1 font-mono text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
                      Estimated Monthly Savings
                    </div>
                    <div className="flex items-baseline gap-2.5">
                      <span
                        className={`font-mono text-4xl font-bold tracking-tight sm:text-5xl ${
                          savings > 0 ? "text-[var(--accent)]" : "text-[var(--text-heading)] dark:text-[var(--text-light)]"
                        }`}
                      >
                        {savings > 0 ? formatUSD(savings) : "Below BE"}
                      </span>
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        {savings > 0
                          ? "/ month saved"
                          : `break-even at ~${cfg.breakevenM}M/mo`}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-xs font-semibold ${
                      savings > 0
                        ? "border-red-200 bg-[#fef2f2] text-[var(--accent)] dark:border-red-900/50 dark:bg-[var(--accent)]/15"
                        : "border-[var(--border-light)] bg-[#f4f4f5] text-[var(--text-muted)] dark:border-[var(--border-dark)] dark:bg-white/10"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        savings > 0 ? "bg-[var(--accent)]" : "bg-zinc-400"
                      }`}
                    />
                    <span>
                      {savings > 0
                        ? `${pctReduction}% Cost Reduction`
                        : `Break-even: ~${cfg.breakevenM}M tok/mo`}
                    </span>
                  </span>
                </div>

                <div className="space-y-6">
                  <div>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <div>
                        <span className="text-sm font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                          Closed Proprietary API
                        </span>
                        <span className="ml-2 font-mono text-[11px] text-[var(--text-muted)]">
                          {cfg.rateText}
                        </span>
                      </div>
                      <span className="font-mono text-sm font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                        {formatUSD(apiCost)}/mo
                      </span>
                    </div>
                    <div className="h-9 w-full overflow-hidden rounded-lg border border-[var(--border-light)] bg-[#f4f4f5] p-1 dark:border-[var(--border-dark)] dark:bg-white/5">
                      <div
                        className="h-full rounded bg-zinc-500 transition-all duration-300 ease-out"
                        style={{ width: `${apiBarPct}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <div>
                        <span className="text-sm font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                          Self-Hosted Llama (Dedicated GPUs)
                        </span>
                        <span className="ml-2 font-mono text-[11px] font-medium text-[var(--accent)]">
                          {clusters}× cluster ({cfg.gpuLabel})
                        </span>
                      </div>
                      <span className="font-mono text-sm font-semibold text-[var(--accent)]">
                        {formatUSD(selfCost)}/mo
                      </span>
                    </div>
                    <div className="h-9 w-full overflow-hidden rounded-lg border border-[var(--border-light)] bg-[#f4f4f5] p-1 dark:border-[var(--border-dark)] dark:bg-white/5">
                      <div
                        className="h-full rounded bg-[var(--accent)] transition-all duration-300 ease-out"
                        style={{ width: `${selfBarPct}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 font-mono text-[11px] text-[var(--text-muted)]">
                  <span>
                    Annualized delta:{" "}
                    <strong className="text-[var(--text-heading)] dark:text-[var(--text-light)]">
                      {savings > 0
                        ? `${formatUSD(savings * 12)} / yr saved`
                        : `API cheaper by ${formatUSD(Math.abs(savings) * 12)} / yr`}
                    </strong>
                  </span>
                  <span>Break-even: ~{cfg.breakevenM}M tok/mo</span>
                </div>
              </div>

              <div className="grid grid-cols-3 divide-x divide-[var(--border-light)] border-t border-[var(--border-light)] bg-white font-mono text-xs dark:divide-[var(--border-dark)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
                <div className="p-4 sm:px-6">
                  <div className="mb-0.5 text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                    Data Egress
                  </div>
                  <div className="font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                    0 bytes
                  </div>
                </div>
                <div className="p-4 sm:px-6">
                  <div className="mb-0.5 text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                    Rate Limits
                  </div>
                  <div className="font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                    None
                  </div>
                </div>
                <div className="p-4 sm:px-6">
                  <div className="mb-0.5 text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                    Cluster Util
                  </div>
                  <div className="font-semibold text-[var(--accent)]">
                    {utilization}%
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — INTERACTIVE MODEL LEDGER & GPU SIZING TOOL */}
      <section
        id="models"
        className="border-b border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-14"
      >
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="mb-2 font-mono text-[10px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
                03 / MODEL LEDGER &amp; SIZING
              </div>
              <h2 className="m-0 font-sans text-[clamp(28px,3.6vw,40px)] font-bold tracking-[-0.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
                Meta Llama specification &amp; GPU sizing
              </h2>
              <p className="mt-2 mb-0 max-w-xl text-[14.5px] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                Toggle quantization precision to recalculate VRAM footprint and
                recommended dedicated GPU hardware across Llama 3.3, 3.1, and 4.
              </p>
            </div>

            <div className="flex shrink-0 flex-col items-start gap-1.5 md:items-end">
              <span className="font-mono text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
                Quantization Precision
              </span>
              <div className="inline-flex items-center rounded-lg border border-[var(--border-light)] bg-[#f4f4f5] p-1 dark:border-[var(--border-dark)] dark:bg-white/5">
                {(["bf16", "fp8", "int4"] as const).map((p) => {
                  const active = precision === p;
                  return (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPrecision(p)}
                      className={`cursor-pointer rounded-md px-3.5 py-1.5 font-mono text-xs uppercase transition-colors ${
                        active
                          ? "bg-[var(--accent)] font-semibold text-white"
                          : "font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {p}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[var(--border-light)] bg-white shadow-2xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[780px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[var(--border-light)] bg-[#fafafa] font-mono text-[11px] tracking-wider text-[var(--text-muted)] uppercase dark:border-[var(--border-dark)] dark:bg-[#141720]">
                    <th className="px-5 py-3.5 font-medium">Model Tier</th>
                    <th className="px-4 py-3.5 font-medium">Parameters</th>
                    <th className="px-4 py-3.5 font-medium">Context Window</th>
                    <th className="px-4 py-3.5 font-medium">Quantization</th>
                    <th className="px-4 py-3.5 font-medium">VRAM Required</th>
                    <th className="px-4 py-3.5 font-medium">Recommended GPU</th>
                    <th className="px-5 py-3.5 font-medium">Best Use Case</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-light)] text-sm dark:divide-[var(--border-dark)]">
                  {LEDGER_MODELS.map((m) => {
                    const s = m.specs[precision];
                    return (
                      <tr
                        key={m.name}
                        className={
                          m.highlight
                            ? "bg-[#fef2f2]/45 transition-colors hover:bg-[#fef2f2]/75 dark:bg-[var(--accent)]/10"
                            : "transition-colors hover:bg-[#fafafa] dark:hover:bg-white/[0.02]"
                        }
                      >
                        <td className="px-5 py-4">
                          <div className="flex flex-wrap items-center gap-2 font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                            <span>{m.name}</span>
                            {m.highlight ? (
                              <span className="rounded bg-[var(--accent)] px-2 py-0.5 font-mono text-[10px] tracking-wider text-white uppercase">
                                Default
                              </span>
                            ) : (
                              <span className="font-mono text-[10px] font-normal text-[var(--text-muted)]">
                                {m.family}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-4 font-mono text-xs text-[var(--text-primary)] dark:text-[var(--text-light)]">
                          {m.params}
                        </td>
                        <td className="px-4 py-4 font-mono text-xs text-[var(--text-muted)]">
                          {m.context}
                        </td>
                        <td className="px-4 py-4 font-mono text-xs">
                          <span className="rounded border border-[var(--border-light)] bg-[#f4f4f5] px-2 py-0.5 text-[var(--text-primary)] dark:border-[var(--border-dark)] dark:bg-white/10 dark:text-[var(--text-light)]">
                            {s.quant}
                          </span>
                        </td>
                        <td
                          className={`px-4 py-4 font-mono text-xs font-semibold ${
                            m.highlight
                              ? "text-[var(--accent)]"
                              : "text-[var(--text-heading)] dark:text-[var(--text-light)]"
                          }`}
                        >
                          {s.vram}
                        </td>
                        <td className="px-4 py-4 font-mono text-xs font-medium text-[var(--text-heading)] dark:text-[var(--text-light)]">
                          {s.gpu}
                        </td>
                        <td className="max-w-xs px-5 py-4 text-xs leading-relaxed text-[var(--text-muted)]">
                          {m.useCase}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-light)] bg-[#fafafa] px-5 py-3 font-mono text-[11px] text-[var(--text-muted)] dark:border-[var(--border-dark)] dark:bg-[#141720]">
              <span>{PRECISION_NOTES[precision]}</span>
              <span>
                License:{" "}
                <span className="font-medium text-[var(--text-heading)] dark:text-[var(--text-light)]">
                  Meta Llama Community
                </span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — SOVEREIGN INFRASTRUCTURE & OPTIMIZATION GRID */}
      <section
        id="infrastructure"
        className="border-b border-[var(--border-light)] bg-[#fafafa] py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] max-[560px]:py-14"
      >
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-2 font-mono text-[10px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
              04 / INFRASTRUCTURE &amp; TUNING
            </div>
            <h2 className="m-0 font-sans text-[clamp(28px,3.6vw,40px)] font-bold tracking-[-0.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              Engineering layers for sovereign AI
            </h2>
            <p className="mt-3 mb-0 text-[14.5px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              Every Llama deployment is built as version-controlled infrastructure
              with reproducible fine-tuning pipelines and automated safety evaluation.
            </p>
          </div>

          <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[var(--border-light)] bg-white dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] md:grid-cols-2">
            {INFRA_LAYERS.map((layer, idx) => (
              <div
                key={layer.num}
                className={`p-7 transition-colors hover:bg-[#fafafa] dark:hover:bg-white/[0.02] sm:p-8 ${
                  idx < 2 ? "border-b border-[var(--border-light)] dark:border-[var(--border-dark)]" : ""
                } ${idx % 2 === 0 ? "md:border-r md:border-[var(--border-light)] dark:md:border-[var(--border-dark)]" : ""} ${
                  idx === 2 ? "max-md:border-b max-md:border-[var(--border-light)]" : ""
                }`}
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                    {layer.num}
                  </span>
                  <span className="rounded bg-[#f4f4f5] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-muted)] dark:bg-white/10">
                    {layer.tag}
                  </span>
                </div>
                <h3 className="m-0 font-sans text-xl font-bold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                  {layer.title}
                </h3>
                <p className="mt-2 mb-0 text-sm leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                  {layer.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 — SPLIT FAQ ACCORDION + STANDARD WAVE CTA */}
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
              Technical &amp; licensing questions
            </h2>
            <p className="mt-3 mb-0 max-w-[380px] text-[14px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              Answers on Meta Llama commercial licensing, GPU economics, LoRA
              fine-tuning, and air-gapped hosting.
            </p>
          </div>

          <div className="divide-y divide-[var(--border-light)] border-y border-[var(--border-light)] dark:divide-[var(--border-dark)] dark:border-[var(--border-dark)] lg:col-span-7">
            {LLAMA_FAQS.map((item, idx) => {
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

      <BottomCtaSection bottomCta={LLAMA_BOTTOM_CTA} />
    </>
  );
}
