"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { ServicePageData } from "@/components/services/service-page.types";

type RuntimeTargetId = "serving" | "litert" | "tfjs";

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
const CMT = ({ children }: { children: string }) => (
  <span className="text-zinc-500">{children}</span>
);

const RUNTIME_TARGETS: Record<
  RuntimeTargetId,
  {
    label: string;
    lat: string;
    latPct: string;
    latNote: string;
    size: string;
    sizePct: string;
    sizeNote: string;
    tput: string;
    tputPct: string;
    tputNote: string;
    port: string;
    portPct: string;
    portNote: string;
    recTitle: string;
    recDesc: string;
    tags: string[];
    file: string;
    raw: string;
    lines: CodeLine[];
  }
> = {
  serving: {
    label: "TF Serving + XLA (Cloud)",
    lat: "4.2 ms (p99)",
    latPct: "92%",
    latNote: "Dynamic batching + XLA HLO kernel fusion over gRPC",
    size: "68% Optimized",
    sizePct: "68%",
    sizeNote: "SavedModel FP16/BF16 with frozen signatures",
    tput: "98% Peak RPS",
    tputPct: "98%",
    tputNote: "Horizontal GPU/TPU autoscaling with zero-copy versioning",
    port: "76% Cloud Fleet",
    portPct: "76%",
    portNote: "NVIDIA GPUs, Cloud TPUs, and multi-core x86/ARM servers",
    recTitle: "TF Serving + XLA (Cloud)",
    recDesc:
      "Best for high-concurrency enterprise APIs, recommendation engines, and heavy vision/LLM models where server-side GPUs/TPUs and strict SLA versioning matter most.",
    tags: ["gRPC / REST", "Canary Rollouts"],
    file: "export_tf_serving.py",
    raw: `import tensorflow as tf

# Export Keras 3 / TF model with XLA-compiled signature
@tf.function(jit_compile=True)
def serving_fn(inputs):
    return model(inputs, training=False)

tf.saved_model.save(
    model,
    "gs://sagmetic-models/recommender/v4",
    signatures={"serving_default": serving_fn.get_concrete_function(
        tf.TensorSpec(shape=[None, 128], dtype=tf.float32)
    )},
)`,
    lines: [
      {
        num: 1,
        content: (
          <>
            <KW>import</KW> tensorflow <KW>as</KW> tf
          </>
        ),
      },
      { num: 2, content: "\u00A0" },
      {
        num: 3,
        content: (
          <CMT>{"# Export Keras 3 / TF model with XLA-compiled signature"}</CMT>
        ),
      },
      {
        num: 4,
        content: (
          <>
            <KW>@tf.function</KW>(jit_compile=<TY>True</TY>)
          </>
        ),
      },
      {
        num: 5,
        content: (
          <>
            <KW>def</KW> <FN>serving_fn</FN>(inputs):
          </>
        ),
      },
      {
        num: 6,
        content: (
          <>
            {"    "}
            <KW>return</KW> <FN>model</FN>(inputs, training=<TY>False</TY>)
          </>
        ),
      },
      { num: 7, content: "\u00A0" },
      {
        num: 8,
        content: (
          <>
            tf.saved_model.<FN>save</FN>(
          </>
        ),
      },
      { num: 9, content: "    model," },
      {
        num: 10,
        content: (
          <>
            {"    "}
            <STR>{'"gs://sagmetic-models/recommender/v4"'}</STR>,
          </>
        ),
      },
      {
        num: 11,
        content: (
          <>
            {"    "}signatures={"{"}
            <STR>{'"serving_default"'}</STR>: serving_fn.
            <FN>get_concrete_function</FN>(
          </>
        ),
      },
      {
        num: 12,
        content: (
          <>
            {"        "}tf.<FN>TensorSpec</FN>(shape=[<TY>None</TY>,{" "}
            <TY>128</TY>], dtype=tf.float32)
          </>
        ),
      },
      { num: 13, content: "    )}," },
      { num: 14, content: ")" },
    ],
  },
  litert: {
    label: "LiteRT / TFLite (Mobile & IoT)",
    lat: "6.9 ms (NPU)",
    latPct: "88%",
    latNote: "Hardware-delegated INT8 inference on Android/iOS NPUs",
    size: "96% Compressed",
    sizePct: "96%",
    sizeNote: "4× smaller flatbuffer binary with INT8 quantization",
    tput: "74% Single-User",
    tputPct: "74%",
    tputNote: "Real-time 60–120fps on-device camera & audio streams",
    port: "98% Edge Fleet",
    portPct: "98%",
    portNote: "iOS, Android, Raspberry Pi, Coral Edge TPU, and MCUs",
    recTitle: "LiteRT / TFLite (Mobile & IoT)",
    recDesc:
      "Best for offline-first mobile apps, real-time camera detection, voice wake-words, and embedded IoT nodes with tight battery and binary-size budgets.",
    tags: ["INT8 PTQ", "Zero Network"],
    file: "convert_litert_int8.py",
    raw: `import tensorflow as tf

converter = tf.lite.TFLiteConverter.from_saved_model("saved_model/v4")
converter.optimizations = [tf.lite.Optimize.DEFAULT]
converter.representative_dataset = calibration_gen
converter.target_spec.supported_ops = [tf.lite.OpsSet.TFLITE_BUILTINS_INT8]

litert_bytes = converter.convert()
with open("model_int8.tflite", "wb") as f:
    f.write(litert_bytes)`,
    lines: [
      {
        num: 1,
        content: (
          <>
            <KW>import</KW> tensorflow <KW>as</KW> tf
          </>
        ),
      },
      { num: 2, content: "\u00A0" },
      {
        num: 3,
        content: (
          <>
            converter = tf.lite.TFLiteConverter.<FN>from_saved_model</FN>(
            <STR>{'"saved_model/v4"'}</STR>)
          </>
        ),
      },
      {
        num: 4,
        content: "converter.optimizations = [tf.lite.Optimize.DEFAULT]",
      },
      {
        num: 5,
        content: "converter.representative_dataset = calibration_gen",
      },
      {
        num: 6,
        content:
          "converter.target_spec.supported_ops = [tf.lite.OpsSet.TFLITE_BUILTINS_INT8]",
      },
      { num: 7, content: "\u00A0" },
      {
        num: 8,
        content: (
          <>
            litert_bytes = converter.<FN>convert</FN>()
          </>
        ),
      },
      {
        num: 9,
        content: (
          <>
            <KW>with</KW> <FN>open</FN>(<STR>{'"model_int8.tflite"'}</STR>,{" "}
            <STR>{'"wb"'}</STR>) <KW>as</KW> f:
          </>
        ),
      },
      {
        num: 10,
        content: (
          <>
            {"    "}f.<FN>write</FN>(litert_bytes)
          </>
        ),
      },
    ],
  },
  tfjs: {
    label: "TensorFlow.js (WebGPU)",
    lat: "11.4 ms (WebGPU)",
    latPct: "82%",
    latNote: "Zero network round-trip after initial browser cache",
    size: "91% Sharded",
    sizePct: "91%",
    sizeNote: "Progressive weight shards compressed for fast CDN fetch",
    tput: "86% Client-Scaled",
    tputPct: "86%",
    tputNote: "Every user brings their own GPU—zero inference server cost",
    port: "99% Any Browser",
    portPct: "99%",
    portNote: "Chrome, Safari, Edge, Firefox via WebGPU / WebGL / Wasm",
    recTitle: "TensorFlow.js (WebGPU)",
    recDesc:
      "Best for privacy-sensitive web apps, interactive creative tools, and SaaS features where running inference directly on the client eliminates GPU hosting costs.",
    tags: ["WebGPU / Wasm", "Private Local AI"],
    file: "inference_webgpu.ts",
    raw: `import * as tf from '@tensorflow/tfjs';
import '@tensorflow/tfjs-backend-webgpu';

await tf.setBackend('webgpu');
const model = await tf.loadGraphModel('/models/v4/model.json');

const input = tf.tensor2d([features], [1, 128]);
const prediction = model.predict(input) as tf.Tensor;
console.log(await prediction.data());`,
    lines: [
      {
        num: 1,
        content: (
          <>
            <KW>import</KW> * <KW>as</KW> tf <KW>from</KW>{" "}
            <STR>{"'@tensorflow/tfjs'"}</STR>;
          </>
        ),
      },
      {
        num: 2,
        content: (
          <>
            <KW>import</KW> <STR>{"'@tensorflow/tfjs-backend-webgpu'"}</STR>;
          </>
        ),
      },
      { num: 3, content: "\u00A0" },
      {
        num: 4,
        content: (
          <>
            <KW>await</KW> tf.<FN>setBackend</FN>(<STR>{"'webgpu'"}</STR>);
          </>
        ),
      },
      {
        num: 5,
        content: (
          <>
            <KW>const</KW> model = <KW>await</KW> tf.<FN>loadGraphModel</FN>(
            <STR>{"'/models/v4/model.json'"}</STR>);
          </>
        ),
      },
      { num: 6, content: "\u00A0" },
      {
        num: 7,
        content: (
          <>
            <KW>const</KW> input = tf.<FN>tensor2d</FN>([features], [
            <TY>1</TY>, <TY>128</TY>]);
          </>
        ),
      },
      {
        num: 8,
        content: (
          <>
            <KW>const</KW> prediction = model.<FN>predict</FN>(input){" "}
            <KW>as</KW> tf.Tensor;
          </>
        ),
      },
      {
        num: 9,
        content: (
          <>
            console.<FN>log</FN>(<KW>await</KW> prediction.<FN>data</FN>());
          </>
        ),
      },
    ],
  },
};

const TF_STATS: ServicePageData["stats"] = [
  {
    value: "TF 2.x / Keras 3",
    label: "Core Stack",
    note: "Multi-Backend Ready.",
  },
  {
    value: "INT8 / FP16",
    label: "Quantization",
    note: "Up to 4× Smaller Binaries.",
  },
  {
    value: "LiteRT + TF.js",
    label: "Cross-Platform",
    note: "iOS, Android, IoT & Web.",
  },
  {
    value: "<10ms Edge",
    label: "Edge Target",
    note: "On-Device NPU Latency.",
  },
];

const TF_STACK_CARDS = [
  {
    eyebrow: "MODELING & DATA",
    badge: "Core Foundation",
    featured: true,
    title: "Keras 3 & tf.data",
    description:
      "Multi-backend pipelines, high-throughput input prefetching, TFRecord sharding, and custom training loops that run across TensorFlow, JAX, and PyTorch.",
    tags: ["Keras 3", "tf.data", "TFRecord", "XLA"],
    metrics: [
      { label: "Input Throughput", value: "97%", accent: true },
      { label: "Backend Portability", value: "95%", accent: false },
    ],
    footerLabel: "Output Format",
    footerValue: "SavedModel / .keras",
  },
  {
    eyebrow: "ORCHESTRATION",
    badge: "Enterprise",
    featured: false,
    title: "TFX & MLOps Pipelines",
    description:
      "Reproducible TFX DAGs uniting TF Transform feature engineering, Evaluator slice metrics, schema validation, and automated CI/CD model promotion.",
    tags: ["TFX", "TF Transform", "Evaluator", "Kubeflow"],
    metrics: [
      { label: "Pipeline Reliability", value: "98%", accent: false },
      { label: "Drift Governance", value: "94%", accent: true },
    ],
    footerLabel: "Runners",
    footerValue: "Vertex AI / Airflow",
  },
  {
    eyebrow: "MOBILE & IOT",
    badge: "On-Device",
    featured: false,
    title: "LiteRT & Edge AI",
    description:
      "Post-training INT8/FP16 quantization, NPU/DSP hardware delegates, and ultra-small binaries tuned for Android, iOS, and Raspberry Pi edge nodes.",
    tags: ["LiteRT", "INT8 PTQ", "NNAPI / Metal", "Delegates"],
    metrics: [
      { label: "Binary Compression", value: "96%", accent: true },
      { label: "Power Efficiency", value: "95%", accent: false },
    ],
    footerLabel: "Targets",
    footerValue: "iOS, Android & ARM",
  },
];

const APPLIED_ITEMS = [
  {
    num: "01",
    badge: "4× Smaller",
    highlight: true,
    title: "Quantization & Pruning",
    description:
      "FP32 → FP16/INT8 conversion via post-training quantization and quantization-aware training (QAT) with minimal accuracy drop and faster NPU execution.",
  },
  {
    num: "02",
    badge: "Cluster Scale",
    highlight: false,
    title: "Multi-Worker & TPU Training",
    description:
      "Distributed training using MirroredStrategy, MultiWorkerMirroredStrategy, and Cloud TPUs with checkpoint resilience.",
  },
  {
    num: "03",
    badge: "Zero Server Cost",
    highlight: false,
    title: "Browser-Side Private Inference",
    description:
      "Run vision, audio, and embedding models directly inside the user’s browser with TensorFlow.js on WebGPU and WebAssembly—keeping sensitive data local.",
  },
  {
    num: "04",
    badge: "Observability",
    highlight: false,
    title: "Monitoring, Drift & Governance",
    description:
      "Continuous visibility with TensorBoard, What-If Tool slice analysis, skew/drift alerts, and zero-risk shadow deployments before full rollout.",
  },
];

const TF_FAQ: ServicePageData["faq"] = {
  eyebrow: "05 / FAQ",
  heading: "Common TensorFlow & LiteRT questions",
  description:
    "Keras 3 multi-backend interop, TFLite-to-LiteRT upgrades, mobile binary compression, and TFX production SLAs.",
  defaultOpenIndex: 0,
  items: [
    {
      question:
        "How does Keras 3 handle interoperability with PyTorch and JAX?",
      paragraphs: [
        "Keras 3 lets you write clean model architectures once and switch seamlessly between TensorFlow, JAX, and PyTorch backends via KERAS_BACKEND—so you can train with JAX/PyTorch and export directly to TensorFlow SavedModel, LiteRT, or TF.js.",
      ],
    },
    {
      question: "How do we migrate from legacy TFLite to LiteRT?",
      paragraphs: [
        "LiteRT is the next-generation evolution of TensorFlow Lite and preserves existing .tflite flatbuffer models. We upgrade the runtime SDK packages on Android/iOS, enable updated GPU/NPU delegates, and benchmark latency and memory parity before shipping.",
      ],
    },
    {
      question:
        "How do you reduce mobile app binary size when bundling ML models?",
      paragraphs: [
        "We combine INT8 post-training quantization (cutting weights up to 4×), structured pruning, selective operator builds so only used LiteRT kernels are linked, and on-demand model delivery via Play Feature Delivery or CDN downloads.",
      ],
    },
    {
      question: "What production SLAs can TFX and TF Serving pipelines achieve?",
      paragraphs: [
        "With dynamic request batching, XLA compilation, multi-zone Kubernetes replicas, and automated Evaluator gating in TFX, our production TF Serving deployments routinely hit 99.95%+ availability and sub-10ms p99 inference latency.",
      ],
    },
  ],
};

const TF_BOTTOM_CTA: ServicePageData["bottomCta"] = {
  heading: "Ready to take your ML model to production?",
  description:
    "Speak directly with our TensorFlow and Edge AI engineers to scope your XLA cloud serving stack, LiteRT mobile quantization, or TFX MLOps pipeline.",
  primaryCta: { label: "Book Technical Scope", href: "/contact?topic=tensorflow" },
  secondaryCta: { label: "View AI Engineering", href: "/ai" },
};

export function TensorFlowPageSections() {
  const [pipeStage, setPipeStage] = useState<0 | 1 | 2 | 3 | 4>(0);
  const [exportBadge, setExportBadge] = useState("Idle · FP32 Source");
  const [exportLog, setExportLog] = useState(
    "Click to compile SavedModel → Cloud, Mobile & Web",
  );
  const [telSize, setTelSize] = useState("148.0 MB");
  const [telLatency, setTelLatency] = useState("42.5 ms");
  const [telQuant, setTelQuant] = useState("FP32");
  const [telAccel, setTelAccel] = useState("CPU Host");
  const [isExporting, setIsExporting] = useState(false);
  const timersRef = useRef<number[]>([]);

  const [target, setTarget] = useState<RuntimeTargetId>("serving");
  const [copied, setCopied] = useState(false);

  const currentTarget = RUNTIME_TARGETS[target];

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handleSimulateExport = () => {
    if (isExporting) return;
    setIsExporting(true);
    setPipeStage(0);
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];

    const steps: { delay: number; run: () => void }[] = [
      {
        delay: 0,
        run: () => {
          setPipeStage(1);
          setExportBadge("Step 1/4 · Tracing");
          setExportLog("Tracing tf.keras model graph & signatures...");
          setTelSize("148.0 MB");
          setTelLatency("42.5 ms");
          setTelQuant("FP32");
          setTelAccel("CPU Host");
        },
      },
      {
        delay: 480,
        run: () => {
          setPipeStage(2);
          setExportBadge("Step 2/4 · XLA Fusion");
          setExportLog("Freezing SavedModel & fusing ops with XLA HLO...");
          setTelSize("74.2 MB");
          setTelLatency("14.8 ms");
          setTelQuant("FP16");
          setTelAccel("XLA GPU");
        },
      },
      {
        delay: 1020,
        run: () => {
          setPipeStage(3);
          setExportBadge("Step 3/4 · Quantizing");
          setExportLog(
            "Generating TF Serving, LiteRT INT8 & TF.js shards...",
          );
          setTelSize("36.8 MB");
          setTelLatency("8.4 ms");
          setTelQuant("INT8");
          setTelAccel("NPU / GPU");
        },
      },
      {
        delay: 1580,
        run: () => {
          setPipeStage(4);
          setExportBadge("Compiled · 3/3 Ready");
          setExportLog("Export complete — 4.0× smaller, <10ms edge target");
          setTelSize("36.8 MB");
          setTelLatency("6.9 ms");
          setTelQuant("INT8");
          setTelAccel("NPU/WebGPU");
          setIsExporting(false);
        },
      },
    ];

    steps.forEach((s) => {
      const id = window.setTimeout(s.run, s.delay);
      timersRef.current.push(id);
    });
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentTarget.raw);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const [cmdCopied, setCmdCopied] = useState(false);

  const handleCopyCmd = async () => {
    try {
      await navigator.clipboard.writeText("pip install tensorflow");
      setCmdCopied(true);
      window.setTimeout(() => setCmdCopied(false), 1800);
    } catch {
      setCmdCopied(false);
    }
  };

  return (
    <>
      {/* SECTION 01 (#overview) — SPLIT HERO + TENSORFLOW ARCHITECTURE VISUAL */}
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
                  TensorFlow 2.18 · Unified Keras 3 &amp; XLA Compilation
                </span>
              </div>

              <h1 className="text-4xl font-extrabold leading-[1.04] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[54px]">
                Train once. Deploy to{" "}
                <span className="text-[var(--accent)]">
                  cloud, mobile, and edge
                </span>
                .
              </h1>

              <p className="mt-6 max-w-lg text-base leading-relaxed text-[var(--text-secondary)]">
                Sagmetic Infotech engineers end-to-end TensorFlow, Keras 3, TFX,
                and LiteRT pipelines—turning research models into XLA-compiled
                services, INT8 mobile binaries, and WebGPU browser apps.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact?topic=tensorflow"
                  className="inline-flex min-h-10 items-center justify-center rounded-[6px] bg-[var(--accent)] px-5 text-[12.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
                >
                  Scope a TensorFlow Build &rarr;
                </Link>
                <a
                  href="#runtime"
                  className="inline-flex min-h-10 items-center justify-center rounded-[6px] border border-[var(--border-light)] bg-white px-5 text-[12.5px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)]"
                >
                  Explore Runtime Targets
                </a>
              </div>

              <div className="mt-6 inline-flex max-w-full items-center gap-3 rounded-lg border border-[#E4E4E2] bg-[#F8F8F7] px-3.5 py-2 font-mono text-[11.5px] text-[var(--text-primary)] shadow-2xs">
                <span className="truncate">pip install tensorflow</span>
                <button
                  type="button"
                  onClick={handleCopyCmd}
                  aria-label="Copy pip install command"
                  className="shrink-0 rounded border border-[#E4E4E2] bg-white px-2 py-0.5 text-[10px] font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  {cmdCopied ? "Copied" : "Copy"}
                </button>
              </div>
            </div>

            {/* Right Column: TensorFlow Isometric Diagram + Translucent model.py Card */}
            <div className="relative lg:col-span-7">
              <div className="relative mx-auto max-w-[660px] pb-32 sm:pb-44">
                <div className="relative overflow-hidden rounded-2xl lg:-mt-20">
                  <img
                    src="/fameworks/tensorflow.webp"
                    alt="TensorFlow Keras 3, XLA Compiler, TPU v5e Acceleration, and Data Pipeline architecture"
                    className="h-auto w-full select-none object-contain mix-blend-multiply"
                  />
                </div>

                {/* Floating Translucent model.py Editor Card */}
                <div className="relative z-10 -mt-10 w-full max-w-[340px] rounded-xl border border-white/75 bg-white/50 p-1 shadow-[0_20px_50px_rgba(9,9,11,0.16)] backdrop-blur-md sm:absolute sm:bottom-0 sm:left-6 sm:mt-0">
                  <div className="flex items-end gap-2.5 px-2 pt-0.5">
                    <div className="flex items-center gap-1.5 pb-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#FF5F56]" />
                      <span className="h-2 w-2 rounded-full bg-[#FFBD2E]" />
                      <span className="h-2 w-2 rounded-full bg-[#27C93F]" />
                    </div>
                    <div className="inline-flex items-center gap-1.5 rounded-t-md bg-zinc-900/80 px-2.5 py-0.5 font-mono text-[10px] font-medium text-zinc-100 backdrop-blur-md">
                      <span className="h-1.5 w-1.5 rounded-xs bg-[#DC2626]" />
                      <span>model.py</span>
                    </div>
                  </div>

                  <pre className="overflow-x-auto rounded-lg rounded-tl-none bg-zinc-900/75 p-2.5 font-mono text-[9px] leading-[1.45] text-zinc-100 backdrop-blur-md sm:text-[9.5px]">
                    <code>
                      <span className="text-red-400">import</span> tensorflow{" "}
                      <span className="text-red-400">as</span> tf{"\n"}
                      <span className="text-red-400">import</span> keras{"\n\n"}
                      model = keras.<span className="text-sky-300">Sequential</span>
                      ([{"\n"}
                      {"  "}keras.layers.Input(shape=(
                      <span className="text-amber-300">256</span>,{" "}
                      <span className="text-amber-300">256</span>,{" "}
                      <span className="text-amber-300">3</span>)),{"\n"}
                      {"  "}keras.layers.Conv2D(
                      <span className="text-amber-300">64</span>,{" "}
                      <span className="text-amber-300">3</span>, activation=
                      <span className="text-emerald-300">&quot;relu&quot;</span>
                      ),{"\n"}
                      {"  "}keras.layers.MaxPooling2D(),{"\n"}
                      {"  "}keras.layers.Dense(
                      <span className="text-amber-300">10</span>, activation=
                      <span className="text-emerald-300">&quot;softmax&quot;</span>
                      ){"\n"}
                      ]){"\n\n"}
                      model.<span className="text-sky-300">compile</span>(
                      optimizer=
                      <span className="text-emerald-300">&quot;adam&quot;</span>
                      , jit_compile=<span className="text-amber-300">True</span>
                      )
                    </code>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <ServiceStatsBar stats={TF_STATS} />

      {/* SECTION 02 (#runtime) — INTERACTIVE RUNTIME TARGET SWITCHER */}
      <section
        id="runtime"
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
                02 / RUNTIME TARGET SWITCHER
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                One SavedModel. Three production runtimes.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Toggle between Cloud, Mobile/IoT, and Browser WebGPU targets to
                inspect latency profiles, model compression, hardware
                portability, and export code.
              </p>
            </div>

            <div
              className="inline-flex shrink-0 flex-wrap gap-1 rounded-full border border-[#E4E4E2] bg-white p-1"
              role="group"
              aria-label="Deployment Target Switcher"
            >
              {(Object.keys(RUNTIME_TARGETS) as RuntimeTargetId[]).map(
                (key) => {
                  const active = target === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setTarget(key)}
                      className={`rounded-full px-3.5 py-2 font-mono text-xs transition-colors ${
                        active
                          ? "bg-[var(--accent)] font-semibold text-white"
                          : "font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {RUNTIME_TARGETS[key].label}
                    </button>
                  );
                },
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E4E4E2] bg-white p-6 shadow-xs sm:p-10">
            <div className="grid grid-cols-1 gap-8 border-b border-[#E4E4E2] pb-8 font-mono text-xs md:grid-cols-2">
              <div>
                <div className="mb-2 flex justify-between">
                  <span className="uppercase tracking-wider text-[var(--text-secondary)]">
                    Inference Latency
                  </span>
                  <span className="font-bold text-[var(--accent)]">
                    {currentTarget.lat}
                  </span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                  <div
                    className="h-full rounded-full bg-[var(--accent)] transition-all duration-500 ease-out"
                    style={{ width: currentTarget.latPct }}
                  />
                </div>
                <div className="mt-1.5 text-[11px] text-[var(--text-secondary)]">
                  {currentTarget.latNote}
                </div>
              </div>

              <div>
                <div className="mb-2 flex justify-between">
                  <span className="uppercase tracking-wider text-[var(--text-secondary)]">
                    Model Size Efficiency
                  </span>
                  <span className="font-bold text-[var(--text-primary)]">
                    {currentTarget.size}
                  </span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                  <div
                    className="h-full rounded-full bg-[#09090B] transition-all duration-500 ease-out"
                    style={{ width: currentTarget.sizePct }}
                  />
                </div>
                <div className="mt-1.5 text-[11px] text-[var(--text-secondary)]">
                  {currentTarget.sizeNote}
                </div>
              </div>

              <div>
                <div className="mb-2 flex justify-between">
                  <span className="uppercase tracking-wider text-[var(--text-secondary)]">
                    Throughput / Concurrency
                  </span>
                  <span className="font-bold text-[var(--accent)]">
                    {currentTarget.tput}
                  </span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                  <div
                    className="h-full rounded-full bg-[var(--accent)] transition-all duration-500 ease-out"
                    style={{ width: currentTarget.tputPct }}
                  />
                </div>
                <div className="mt-1.5 text-[11px] text-[var(--text-secondary)]">
                  {currentTarget.tputNote}
                </div>
              </div>

              <div>
                <div className="mb-2 flex justify-between">
                  <span className="uppercase tracking-wider text-[var(--text-secondary)]">
                    Hardware Portability
                  </span>
                  <span className="font-bold text-[var(--text-primary)]">
                    {currentTarget.port}
                  </span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded-full border border-[#E4E4E2] bg-[#F3F3F1]">
                  <div
                    className="h-full rounded-full bg-[#09090B] transition-all duration-500 ease-out"
                    style={{ width: currentTarget.portPct }}
                  />
                </div>
                <div className="mt-1.5 text-[11px] text-[var(--text-secondary)]">
                  {currentTarget.portNote}
                </div>
              </div>
            </div>

            {/* Recommendation Card + Copyable Code Box */}
            <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
              <div className="rounded-xl border border-[#E4E4E2] bg-[#F8F8F7] p-6 lg:col-span-5">
                <div className="mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--accent)]">
                  When to choose this target
                </div>
                <h3 className="text-xl font-bold text-[var(--text-primary)]">
                  {currentTarget.recTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {currentTarget.recDesc}
                </p>
                <div className="mt-4 flex flex-wrap gap-2 font-mono text-[10px]">
                  <span className="rounded border border-[#E4E4E2] bg-white px-2.5 py-1 text-[var(--text-primary)]">
                    {currentTarget.tags[0]}
                  </span>
                  <span className="rounded border border-red-200 bg-[var(--accent-soft)] px-2.5 py-1 font-semibold text-[var(--accent)]">
                    {currentTarget.tags[1]}
                  </span>
                </div>
              </div>

              <div className="overflow-hidden rounded-xl border border-zinc-800 bg-[#09090B] lg:col-span-7">
                <div className="flex items-center justify-between border-b border-zinc-800 bg-[#141416] px-4 py-2.5">
                  <span className="font-mono text-[11px] text-zinc-400">
                    {currentTarget.file}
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
                  <div key={target} className="space-y-0.5">
                    {currentTarget.lines.map((line) => (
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

      {/* SECTION 03 (#stack) — PRODUCTION ECOSYSTEM MATRIX */}
      <section id="stack" className="border-b border-[#E4E4E2] bg-white py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              03 / PRODUCTION ECOSYSTEM MATRIX
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Built across the TensorFlow lifecycle.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Clean data ingestion, automated validation pipelines, and
              hardware-accelerated on-device inference—engineered for
              maintainability.
            </p>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#E4E4E2] overflow-hidden rounded-2xl border border-[#E4E4E2] bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
            {TF_STACK_CARDS.map((card) => (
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

      {/* SECTION 04 (#scale) — APPLIED PRODUCTION ENGINEERING GRID */}
      <section id="scale" className="border-b border-[#E4E4E2] bg-[#F8F8F7] py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              04 / APPLIED PRODUCTION ENGINEERING
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Engineered for real-world constraints.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Strict latency budgets, shrinking mobile app footprints,
              multi-node TPU training, and continuous drift monitoring.
            </p>
          </div>

          <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#E4E4E2] bg-white md:grid-cols-2">
            {APPLIED_ITEMS.map((item, idx) => (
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
        <FaqAccordionSection faq={TF_FAQ} variant="split" />
      </div>
      <BottomCtaSection bottomCta={TF_BOTTOM_CTA} />
    </>
  );
}
