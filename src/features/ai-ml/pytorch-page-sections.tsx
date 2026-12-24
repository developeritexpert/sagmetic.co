"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { ServicePageData } from "@/components/services/service-page.types";

type PrecisionId = "eager" | "compile" | "fp8";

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
  <span className="text-emerald-300">{children}</span>
);
const FN = ({ children }: { children: string }) => (
  <span className="text-sky-300">{children}</span>
);

const PRECISION_MODES: Record<
  PrecisionId,
  {
    label: string;
    vram: string;
    vramPct: string;
    vramNote: string;
    gpu: string;
    gpuPct: string;
    gpuNote: string;
    fusion: string;
    fusionPct: string;
    fusionNote: string;
    tput: string;
    tputPct: string;
    tputNote: string;
    recTitle: string;
    recDesc: string;
    file: string;
    raw: string;
    lines: CodeLine[];
  }
> = {
  eager: {
    label: "Eager Mode (FP32)",
    vram: "32% Baseline",
    vramPct: "32%",
    vramNote: "Full 32-bit floats stored for weights & optimizer states",
    gpu: "44% MFU",
    gpuPct: "44%",
    gpuNote: "Frequent host-to-device Python kernel launch overhead",
    fusion: "12% Fused",
    fusionPct: "12%",
    fusionNote: "Unfused elementwise ops materialize intermediate tensors",
    tput: "1.0× Baseline",
    tputPct: "26%",
    tputNote: "Ideal for rapid debugging and unit-test verification",
    recTitle: "Eager Mode (FP32) — Prototyping & Debugging",
    recDesc:
      "Use standard Eager execution while iterating on novel architectures, validating gradients, and writing unit tests with instant Python stack traces.",
    file: "train_eager_fp32.py",
    raw: `import torch

model = TransformerBlock(dim=4096).cuda()
optimizer = torch.optim.AdamW(model.parameters(), lr=3e-4)

for x, y in dataloader:
    optimizer.zero_grad(set_to_none=True)
    loss = criterion(model(x), y)
    loss.backward()
    optimizer.step()`,
    lines: [
      {
        num: 1,
        content: (
          <>
            <KW>import</KW> torch
          </>
        ),
      },
      { num: 2, content: "\u00A0" },
      {
        num: 3,
        content: (
          <>
            model = <FN>TransformerBlock</FN>(dim=<TY>4096</TY>).<FN>cuda</FN>
            ()
          </>
        ),
      },
      {
        num: 4,
        content: (
          <>
            optimizer = torch.optim.<FN>AdamW</FN>(model.<FN>parameters</FN>(),
            lr=<TY>3e-4</TY>)
          </>
        ),
      },
      { num: 5, content: "\u00A0" },
      {
        num: 6,
        content: (
          <>
            <KW>for</KW> x, y <KW>in</KW> dataloader:
          </>
        ),
      },
      {
        num: 7,
        content: (
          <>
            {"    "}optimizer.<FN>zero_grad</FN>(set_to_none=<TY>True</TY>)
          </>
        ),
      },
      {
        num: 8,
        content: (
          <>
            {"    "}loss = <FN>criterion</FN>(<FN>model</FN>(x), y)
          </>
        ),
      },
      {
        num: 9,
        content: (
          <>
            {"    "}loss.<FN>backward</FN>()
          </>
        ),
      },
      {
        num: 10,
        content: (
          <>
            {"    "}optimizer.<FN>step</FN>()
          </>
        ),
      },
    ],
  },
  compile: {
    label: "torch.compile (BF16)",
    vram: "78% Saved",
    vramPct: "78%",
    vramNote: "BF16 weights + fused activation checkpointing",
    gpu: "84% MFU",
    gpuPct: "84%",
    gpuNote: "Sustained Tensor Core occupancy across A100/H100",
    fusion: "82% Fused",
    fusionPct: "82%",
    fusionNote: "TorchInductor lowers ops into fused Triton kernels",
    tput: "3.2× Baseline",
    tputPct: "76%",
    tputNote: "Reduced Python dispatch and memory bandwidth stalls",
    recTitle: "torch.compile + BF16 Autocast",
    recDesc:
      "Our default production profile for training and fine-tuning on Ampere/Hopper GPUs—capturing Python graphs into fused Triton kernels with minimal numerical drift.",
    file: "train_compile_bf16.py",
    raw: `import torch

model = TransformerBlock(dim=4096).cuda()
model = torch.compile(model, mode="max-autotune")

for x, y in dataloader:
    with torch.autocast("cuda", dtype=torch.bfloat16):
        loss = criterion(model(x), y)
    loss.backward()
    optimizer.step()
    optimizer.zero_grad(set_to_none=True)`,
    lines: [
      {
        num: 1,
        content: (
          <>
            <KW>import</KW> torch
          </>
        ),
      },
      { num: 2, content: "\u00A0" },
      {
        num: 3,
        content: (
          <>
            model = <FN>TransformerBlock</FN>(dim=<TY>4096</TY>).<FN>cuda</FN>
            ()
          </>
        ),
      },
      {
        num: 4,
        content: (
          <>
            model = torch.<FN>compile</FN>(model, mode=
            <STR>{'"max-autotune"'}</STR>)
          </>
        ),
      },
      { num: 5, content: "\u00A0" },
      {
        num: 6,
        content: (
          <>
            <KW>for</KW> x, y <KW>in</KW> dataloader:
          </>
        ),
      },
      {
        num: 7,
        content: (
          <>
            {"    "}
            <KW>with</KW> torch.<FN>autocast</FN>(<STR>{'"cuda"'}</STR>,
            dtype=torch.bfloat16):
          </>
        ),
      },
      {
        num: 8,
        content: (
          <>
            {"        "}loss = <FN>criterion</FN>(<FN>model</FN>(x), y)
          </>
        ),
      },
      {
        num: 9,
        content: (
          <>
            {"    "}loss.<FN>backward</FN>()
          </>
        ),
      },
      {
        num: 10,
        content: (
          <>
            {"    "}optimizer.<FN>step</FN>()
          </>
        ),
      },
      {
        num: 11,
        content: (
          <>
            {"    "}optimizer.<FN>zero_grad</FN>(set_to_none=<TY>True</TY>)
          </>
        ),
      },
    ],
  },
  fp8: {
    label: "FP8 + FlashAttn-2",
    vram: "92% Saved",
    vramPct: "92%",
    vramNote: "FP8 tensor weights + O(N) FlashAttention-2 memory",
    gpu: "96% MFU",
    gpuPct: "96%",
    gpuNote: "Near-peak H100/H200 FP8 Transformer Engine throughput",
    fusion: "95% Fused",
    fusionPct: "95%",
    fusionNote: "Tiled SRAM attention + fused GEMM epilogues",
    tput: "5.1× Baseline",
    tputPct: "96%",
    tputNote: "Maximum tokens/sec for long-context LLM pre-training",
    recTitle: "FP8 + FlashAttention-2 (Hopper Scale)",
    recDesc:
      "Best for large-scale LLM/VLM training and high-concurrency inference on H100/H200 clusters where memory bandwidth and token cost dominate unit economics.",
    file: "train_fp8_flash.py",
    raw: `import torch
from torch.nn.attention import SDPBackend, sdpa_kernel
import transformer_engine.pytorch as te

with te.fp8_autocast(enabled=True):
    with sdpa_kernel(SDPBackend.FLASH_ATTENTION):
        logits = model(x)
        loss = criterion(logits, y)
loss.backward()`,
    lines: [
      {
        num: 1,
        content: (
          <>
            <KW>import</KW> torch
          </>
        ),
      },
      {
        num: 2,
        content: (
          <>
            <KW>from</KW> torch.nn.attention <KW>import</KW> SDPBackend,
            sdpa_kernel
          </>
        ),
      },
      {
        num: 3,
        content: (
          <>
            <KW>import</KW> transformer_engine.pytorch <KW>as</KW> te
          </>
        ),
      },
      { num: 4, content: "\u00A0" },
      {
        num: 5,
        content: (
          <>
            <KW>with</KW> te.<FN>fp8_autocast</FN>(enabled=<TY>True</TY>):
          </>
        ),
      },
      {
        num: 6,
        content: (
          <>
            {"    "}
            <KW>with</KW> <FN>sdpa_kernel</FN>(SDPBackend.FLASH_ATTENTION):
          </>
        ),
      },
      {
        num: 7,
        content: (
          <>
            {"        "}logits = <FN>model</FN>(x)
          </>
        ),
      },
      {
        num: 8,
        content: (
          <>
            {"        "}loss = <FN>criterion</FN>(logits, y)
          </>
        ),
      },
      {
        num: 9,
        content: (
          <>
            loss.<FN>backward</FN>()
          </>
        ),
      },
    ],
  },
};

const PYTORCH_STATS: ServicePageData["stats"] = [
  {
    value: "PyTorch 2.x",
    label: "Core Engine",
    note: "TorchInductor & Autograd.",
  },
  {
    value: "FSDP2 / DDP",
    label: "Distribution",
    note: "Multi-Node NCCL Clusters.",
  },
  {
    value: "~3.2×",
    label: "Graph Compilation",
    note: "Faster with torch.compile.",
  },
  {
    value: "BF16 / FP8",
    label: "Mixed Precision",
    note: "Tensor Core Acceleration.",
  },
];

const PYTORCH_STACK_CARDS = [
  {
    eyebrow: "CLUSTER SCALE",
    badge: "Core Focus",
    featured: true,
    title: "Distributed Training",
    description:
      "Fault-tolerant pre-training and fine-tuning across multi-GPU nodes using sharded parameters, gradient compression, and overlap scheduling.",
    tags: ["FSDP2", "DDP", "DeepSpeed", "Multi-Node NCCL"],
    metrics: [
      { label: "Scaling Efficiency", value: "96%", accent: true },
      { label: "Memory Sharding", value: "98%", accent: false },
    ],
    footerLabel: "Target Hardware",
    footerValue: "A100 / H100 / H200",
  },
  {
    eyebrow: "LOW-LEVEL OPS",
    badge: "GPU Native",
    featured: false,
    title: "Custom Kernels",
    description:
      "Hand-tuned Triton ops, CUDA C++ extensions, and custom autograd functions that remove memory-bandwidth bottlenecks in hot loops.",
    tags: ["Triton", "CUDA C++", "torch.autograd", "Nsight"],
    metrics: [
      { label: "Bandwidth Gain", value: "94%", accent: true },
      { label: "Op Fusion Depth", value: "95%", accent: false },
    ],
    footerLabel: "Profiling",
    footerValue: "PyTorch Profiler / NCU",
  },
  {
    eyebrow: "PRODUCTION SERVING",
    badge: "Low Latency",
    featured: false,
    title: "Inference & Export",
    description:
      "High-throughput serving stacks and portable graph exports engineered for cloud GPU clusters, Kubernetes, and on-device mobile runtimes.",
    tags: ["ExecuTorch", "TensorRT-LLM", "ONNX", "vLLM"],
    metrics: [
      { label: "Serving Throughput", value: "97%", accent: false },
      { label: "Edge Portability", value: "93%", accent: true },
    ],
    footerLabel: "Runtimes",
    footerValue: "Cloud, iOS & Android",
  },
];

const WORKLOAD_ITEMS = [
  {
    num: "01",
    badge: "Post-Training",
    highlight: true,
    title: "LLM & VLM Fine-Tuning",
    description:
      "Domain-adapted models trained with LoRA, QLoRA, DPO, and RLHF pipelines—backed by curated datasets, checkpointing, and eval suites.",
  },
  {
    num: "02",
    badge: "Multimodal",
    highlight: false,
    title: "Computer Vision & Audio",
    description:
      "High-throughput Diffusion generators, Vision Transformers (ViT), object detection, and Whisper speech pipelines tuned for real-time SLAs.",
  },
  {
    num: "03",
    badge: "Edge AI",
    highlight: false,
    title: "Quantization & Edge Deployment",
    description:
      "Post-training INT8/INT4 quantization, AWQ/GPTQ compression, and mobile ExecuTorch exports delivering fast on-device inference.",
  },
  {
    num: "04",
    badge: "Reproducible",
    highlight: false,
    title: "Experiment Ops & Eval",
    description:
      "Full experiment lineage with Weights & Biases and MLflow, deterministic CI regression benchmarks, and automated model promotion gates.",
  },
];

const PYTORCH_FAQ: ServicePageData["faq"] = {
  eyebrow: "05 / FAQ",
  heading: "Common PyTorch engineering questions",
  description:
    "Loop optimization, FSDP2 vs DDP, custom Triton/CUDA kernels, and edge model exports.",
  defaultOpenIndex: 0,
  items: [
    {
      question:
        "Can you optimize our existing PyTorch training loop without rewriting the model?",
      paragraphs: [
        "Yes. We profile bottlenecks using PyTorch Profiler and Nsight, enable torch.compile with BF16/FP8 autocast, swap in FlashAttention-2, and optimize DataLoader throughput—often cutting training time and GPU spend by 2–4×.",
      ],
    },
    {
      question: "When should we use FSDP2 instead of DDP or DeepSpeed?",
      paragraphs: [
        "Use DDP when your full model, gradients, and optimizer states fit comfortably on a single GPU. Use FSDP2 for larger LLMs/VLMs requiring native PyTorch parameter sharding with clean composability alongside torch.compile.",
      ],
    },
    {
      question: "Do you write custom Triton or CUDA C++ kernels?",
      paragraphs: [
        "Yes. When standard ops or Inductor fusions hit memory-bandwidth limits, our engineers author custom Triton kernels and CUDA C++ extensions wrapped in clean torch.autograd APIs with numerical equivalence tests.",
      ],
    },
    {
      question: "Can you deploy PyTorch models to mobile and edge hardware?",
      paragraphs: [
        "Yes. We quantize weights to INT8/INT4 and export models using ExecuTorch, ONNX Runtime, or TensorRT for low-latency execution across iOS, Android, embedded Linux, and cloud GPU endpoints.",
      ],
    },
  ],
};

const PYTORCH_BOTTOM_CTA: ServicePageData["bottomCta"] = {
  heading: "Ready to take your PyTorch models to production?",
  description:
    "Speak directly with our deep learning systems engineers to scope your distributed training cluster, custom Triton kernels, or vLLM/ExecuTorch serving pipeline.",
  primaryCta: { label: "Scope a PyTorch Build", href: "/contact?topic=pytorch" },
  secondaryCta: { label: "View AI Engineering", href: "/ai" },
};

export function PyTorchPageSections() {
  const [pipCopied, setPipCopied] = useState(false);
  const [precision, setPrecision] = useState<PrecisionId>("compile");
  const [copied, setCopied] = useState(false);

  const currentPrec = PRECISION_MODES[precision];

  const handleCopyPip = async () => {
    try {
      await navigator.clipboard.writeText(
        "pip install torch torchvision torchaudio",
      );
      setPipCopied(true);
      window.setTimeout(() => setPipCopied(false), 1800);
    } catch {
      setPipCopied(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentPrec.raw);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      {/* SECTION 01 (#overview) — SPLIT HERO + PYTORCH ARCHITECTURE VISUAL */}
      <section
        id="overview"
        className="relative overflow-hidden border-b border-[#E4E4E2] bg-[#FAF9F7]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 75% 55% at 50% -10%, rgba(220, 38, 38, 0.14), transparent 70%), radial-gradient(circle at 12% 85%, rgba(220, 38, 38, 0.06), transparent 45%), radial-gradient(circle at 88% 80%, rgba(9, 9, 11, 0.04), transparent 45%), linear-gradient(to right, rgba(228, 228, 226, 0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(228, 228, 226, 0.5) 1px, transparent 1px)",
            backgroundSize: "100% 100%, 100% 100%, 100% 100%, 36px 36px, 36px 36px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent"
        />

        <div className="relative z-10 mx-auto w-[min(1160px,calc(100%-48px))] pt-6 pb-16 max-[560px]:w-[calc(100%-32px)] lg:pt-8 lg:pb-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Column */}
            <div className="lg:col-span-5">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border-light)] bg-white px-3 py-1 font-mono text-[10px] font-medium tracking-[.04em] text-[var(--text-muted)]">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                  aria-hidden="true"
                />
                <span>
                  PyTorch 2.6 · Unified Tensor Parallelism &amp; torch.compile
                </span>
              </div>

              <h1 className="text-4xl font-extrabold leading-[1.04] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[54px]">
                Production PyTorch from{" "}
                <span className="text-[var(--accent)]">research to scale</span>.
              </h1>

              <p className="mt-6 max-w-lg text-base leading-relaxed text-[var(--text-secondary)]">
                We engineer distributed training clusters, custom Triton &amp;
                CUDA kernels, fine-tuned LLMs/VLMs, and ultra-low-latency
                inference pipelines across GPU, TPU, and edge hardware.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact?topic=pytorch"
                  className="inline-flex min-h-10 items-center justify-center rounded-[6px] bg-[var(--accent)] px-5 text-[12.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
                >
                  Scope a PyTorch Build &rarr;
                </Link>
                <a
                  href="#compiler"
                  className="inline-flex min-h-10 items-center justify-center rounded-[6px] border border-[var(--border-light)] bg-white px-5 text-[12.5px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)]"
                >
                  Open Compiler Lab
                </a>
              </div>

              {/* Copyable pip install command */}
              <div className="mt-6 inline-flex max-w-full items-center gap-3 rounded-lg border border-[#E4E4E2] bg-[#F8F8F7] px-3.5 py-2 font-mono text-[11.5px] text-[var(--text-primary)] shadow-2xs">
                <span className="truncate">
                  pip install torch torchvision torchaudio
                </span>
                <button
                  type="button"
                  onClick={handleCopyPip}
                  aria-label="Copy pip install command"
                  className="shrink-0 rounded border border-[#E4E4E2] bg-white px-2 py-0.5 text-[10px] font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  {pipCopied ? "Copied" : "Copy"}
                </button>
              </div>
            </div>

            {/* Right Column: PyTorch Isometric Diagram + Translucent train.py Card */}
            <div className="relative lg:col-span-7">
              <div className="relative mx-auto max-w-[660px] pb-32 sm:pb-44">
                {/* Isometric Tensor / Autograd / CUDA ATen Diagram */}
                <div className="relative overflow-hidden rounded-2xl lg:-mt-20">
                  <img
                    src="/fameworks/pytorch.webp"
                    alt="PyTorch Tensor, Autograd, Dispatcher, and CUDA ATen architecture"
                    className="h-auto w-full select-none object-contain mix-blend-multiply"
                  />
                </div>

                {/* Floating Translucent train.py Editor Card (compact & anchored low) */}
                <div className="relative z-10 -mt-10 w-full max-w-[340px] rounded-xl border border-white/75 bg-white/50 p-1 shadow-[0_20px_50px_rgba(9,9,11,0.16)] backdrop-blur-md sm:absolute sm:bottom-0 sm:left-6 sm:mt-0">
                  <div className="flex items-end gap-2.5 px-2 pt-0.5">
                    <div className="flex items-center gap-1.5 pb-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#FF5F56]" />
                      <span className="h-2 w-2 rounded-full bg-[#FFBD2E]" />
                      <span className="h-2 w-2 rounded-full bg-[#27C93F]" />
                    </div>
                    <div className="inline-flex items-center gap-1.5 rounded-t-md bg-zinc-900/80 px-2.5 py-0.5 font-mono text-[10px] font-medium text-zinc-100 backdrop-blur-md">
                      <span className="h-1.5 w-1.5 rounded-xs bg-[#DC2626]" />
                      <span>train.py</span>
                    </div>
                  </div>

                  <pre className="overflow-x-auto rounded-lg rounded-tl-none bg-zinc-900/75 p-2.5 font-mono text-[9px] leading-[1.45] text-zinc-100 backdrop-blur-md sm:text-[9.5px]">
                    <code>
                      <span className="text-red-400">import</span> torch{"\n"}
                      <span className="text-red-400">import</span> torch.nn{" "}
                      <span className="text-red-400">as</span> nn{"\n\n"}
                      <span className="text-red-400">class</span>{" "}
                      <span className="text-sky-300">Transformer</span>
                      (nn.Module):{"\n"}
                      {"  "}
                      <span className="text-red-400">def</span>{" "}
                      <span className="text-sky-300">__init__</span>(self,
                      d_model=<span className="text-amber-300">512</span>,
                      nhead=<span className="text-amber-300">8</span>):{"\n"}
                      {"    "}super().__init__(){"\n"}
                      {"    "}self.attn = nn.MultiheadAttention(d_model, nhead)
                      {"\n"}
                      {"    "}self.mlp = nn.Sequential({"\n"}
                      {"      "}nn.Linear(d_model, d_model *{" "}
                      <span className="text-amber-300">4</span>),{"\n"}
                      {"      "}nn.GELU(),{"\n"}
                      {"      "}nn.Linear(d_model *{" "}
                      <span className="text-amber-300">4</span>, d_model){"\n"}
                      {"    "}){"\n\n"}
                      model = Transformer().to(
                      <span className="text-emerald-300">&quot;cuda&quot;</span>
                      ){"\n"}
                      optimized_model = torch.
                      <span className="text-sky-300">compile</span>(model)
                    </code>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <ServiceStatsBar stats={PYTORCH_STATS} />

      {/* SECTION 02 (#compiler) — EXECUTION & PRECISION LAB */}
      <section
        id="compiler"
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
                02 / EXECUTION &amp; PRECISION LAB
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Benchmark compiler &amp; precision modes.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Toggle between runtime execution modes to inspect VRAM savings,
                kernel fusion efficiency, GPU compute utilization, and
                recommended PyTorch setup.
              </p>
            </div>

            <div
              className="inline-flex shrink-0 flex-wrap gap-1 rounded-full border border-[#E4E4E2] bg-white p-1"
              role="group"
              aria-label="PyTorch Execution Mode Switcher"
            >
              {(Object.keys(PRECISION_MODES) as PrecisionId[]).map((key) => {
                const active = precision === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setPrecision(key)}
                    className={`rounded-full px-3.5 py-2 font-mono text-xs transition-colors ${
                      active
                        ? "bg-[var(--accent)] font-semibold text-white"
                        : "font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {PRECISION_MODES[key].label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E4E4E2] bg-white p-6 shadow-xs sm:p-10">
            <div className="grid grid-cols-1 gap-8 border-b border-[#E4E4E2] pb-8 font-mono text-xs md:grid-cols-2">
              <div>
                <div className="mb-2 flex justify-between">
                  <span className="uppercase tracking-wider text-[var(--text-secondary)]">
                    VRAM Efficiency
                  </span>
                  <span className="font-bold text-[var(--accent)]">
                    {currentPrec.vram}
                  </span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                  <div
                    className="h-full rounded-full bg-[var(--accent)] transition-all duration-500 ease-out"
                    style={{ width: currentPrec.vramPct }}
                  />
                </div>
                <div className="mt-1.5 text-[11px] text-[var(--text-secondary)]">
                  {currentPrec.vramNote}
                </div>
              </div>

              <div>
                <div className="mb-2 flex justify-between">
                  <span className="uppercase tracking-wider text-[var(--text-secondary)]">
                    GPU Compute Utilization
                  </span>
                  <span className="font-bold text-[var(--text-primary)]">
                    {currentPrec.gpu}
                  </span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                  <div
                    className="h-full rounded-full bg-[#09090B] transition-all duration-500 ease-out"
                    style={{ width: currentPrec.gpuPct }}
                  />
                </div>
                <div className="mt-1.5 text-[11px] text-[var(--text-secondary)]">
                  {currentPrec.gpuNote}
                </div>
              </div>

              <div>
                <div className="mb-2 flex justify-between">
                  <span className="uppercase tracking-wider text-[var(--text-secondary)]">
                    Kernel Fusion
                  </span>
                  <span className="font-bold text-[var(--accent)]">
                    {currentPrec.fusion}
                  </span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                  <div
                    className="h-full rounded-full bg-[var(--accent)] transition-all duration-500 ease-out"
                    style={{ width: currentPrec.fusionPct }}
                  />
                </div>
                <div className="mt-1.5 text-[11px] text-[var(--text-secondary)]">
                  {currentPrec.fusionNote}
                </div>
              </div>

              <div>
                <div className="mb-2 flex justify-between">
                  <span className="uppercase tracking-wider text-[var(--text-secondary)]">
                    Throughput (tok/s)
                  </span>
                  <span className="font-bold text-[var(--text-primary)]">
                    {currentPrec.tput}
                  </span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                  <div
                    className="h-full rounded-full bg-[#09090B] transition-all duration-500 ease-out"
                    style={{ width: currentPrec.tputPct }}
                  />
                </div>
                <div className="mt-1.5 text-[11px] text-[var(--text-secondary)]">
                  {currentPrec.tputNote}
                </div>
              </div>
            </div>

            {/* Dynamic Engineering Recommendation + Code Snippet */}
            <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--accent)]">
                  Engineering Recommendation
                </div>
                <h3 className="text-xl font-bold text-[var(--text-primary)]">
                  {currentPrec.recTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {currentPrec.recDesc}
                </p>
                <div className="mt-4 flex flex-wrap gap-2 font-mono text-[10px]">
                  <span className="rounded border border-[#E4E4E2] bg-[#F8F8F7] px-2.5 py-1 text-[var(--text-primary)]">
                    A100 / H100
                  </span>
                  <span className="rounded border border-red-200 bg-[var(--accent-soft)] px-2.5 py-1 font-semibold text-[var(--accent)]">
                    Triton Backend
                  </span>
                </div>
              </div>

              <div className="overflow-hidden rounded-xl border border-zinc-800 bg-[#09090B] lg:col-span-7">
                <div className="flex items-center justify-between border-b border-zinc-800 bg-[#141416] px-4 py-2.5">
                  <span className="font-mono text-[11px] text-zinc-400">
                    {currentPrec.file}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 rounded bg-zinc-800 px-2.5 py-1 font-mono text-[11px] text-zinc-300 transition-colors hover:bg-[var(--accent)] hover:text-white"
                  >
                    {copied ? "Copied!" : "Copy Code"}
                  </button>
                </div>
                <div className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-zinc-200 sm:p-5">
                  <div key={precision} className="space-y-0.5">
                    {currentPrec.lines.map((line) => (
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

      {/* SECTION 03 (#stack) — 3-COLUMN HAIRLINE STACK MATRIX */}
      <section id="stack" className="border-b border-[#E4E4E2] bg-white py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              03 / PYTORCH SYSTEMS STACK
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Full-stack deep learning engineering.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              From multi-node cluster orchestration to bare-metal Triton kernels
              and edge deployment runtimes.
            </p>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#E4E4E2] overflow-hidden rounded-2xl border border-[#E4E4E2] bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
            {PYTORCH_STACK_CARDS.map((card) => (
              <div
                key={card.title}
                className={`flex flex-col justify-between p-7 ${
                  card.featured
                    ? "border-t-4 border-t-[var(--accent)] bg-[#F8F8F7]"
                    : "bg-white"
                }`}
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span
                      className={`font-mono text-[11px] font-semibold uppercase tracking-wider ${
                        card.featured
                          ? "text-[var(--accent)]"
                          : "text-[var(--text-secondary)]"
                      }`}
                    >
                      {card.eyebrow}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                        card.featured
                          ? "bg-[var(--accent)] uppercase text-white"
                          : "border border-[#E4E4E2] bg-[#F3F3F1] text-[var(--text-primary)]"
                      }`}
                    >
                      {card.badge}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-[var(--text-primary)]">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {card.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5 font-mono text-[10px]">
                    {card.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded border border-[#E4E4E2] px-2 py-1 text-[var(--text-primary)] ${
                          card.featured ? "bg-white" : "bg-[#F8F8F7]"
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 space-y-3 font-mono text-[11px]">
                    {card.metrics.map((metric) => (
                      <div key={metric.label}>
                        <div className="mb-1 flex justify-between text-[var(--text-secondary)]">
                          <span>{metric.label}</span>
                          <span
                            className={`font-semibold ${
                              metric.accent
                                ? "text-[var(--accent)]"
                                : "text-[var(--text-primary)]"
                            }`}
                          >
                            {metric.value}
                          </span>
                        </div>
                        <div
                          className={`h-2 w-full overflow-hidden rounded-full border border-[#E4E4E2] ${
                            card.featured ? "bg-white" : "bg-[#F8F8F7]"
                          }`}
                        >
                          <div
                            className={`h-full rounded-full ${
                              metric.accent ? "bg-[var(--accent)]" : "bg-[#09090B]"
                            }`}
                            style={{ width: metric.value }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex justify-between border-t border-[#E4E4E2] pt-4 font-mono text-xs text-[var(--text-secondary)]">
                  <span>{card.footerLabel}</span>
                  <span className="font-semibold text-[var(--text-primary)]">
                    {card.footerValue}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 04 (#scale) — 2x2 HAIRLINE SCALE GRID */}
      <section id="scale" className="border-b border-[#E4E4E2] bg-[#F8F8F7] py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              04 / PRODUCTION WORKLOADS
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Built for demanding ML pipelines.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Reproducible training workflows, quantization recipes, and
              evaluation harnesses that turn notebooks into reliable products.
            </p>
          </div>

          <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#E4E4E2] bg-white md:grid-cols-2">
            {WORKLOAD_ITEMS.map((item, idx) => (
              <div
                key={item.num}
                className={`p-7 transition-colors hover:bg-[#F8F8F7]/60 sm:p-9 ${
                  idx < 2 ? "border-b border-[#E4E4E2]" : ""
                } ${idx === 2 ? "border-b border-[#E4E4E2] md:border-b-0" : ""} ${
                  idx % 2 === 0 ? "md:border-r md:border-[#E4E4E2]" : ""
                }`}
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[var(--accent)]">
                    {item.num}
                  </span>
                  <span
                    className={`rounded px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                      item.highlight
                        ? "border border-red-200 bg-[var(--accent-soft)] font-semibold text-[var(--accent)]"
                        : "border border-[#E4E4E2] bg-[#F3F3F1] text-[var(--text-secondary)]"
                    }`}
                  >
                    {item.badge}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 05 (#faq) + BOTTOM CTA */}
      <div id="faq">
        <FaqAccordionSection faq={PYTORCH_FAQ} variant="split" />
      </div>
      <BottomCtaSection bottomCta={PYTORCH_BOTTOM_CTA} />
    </>
  );
}
