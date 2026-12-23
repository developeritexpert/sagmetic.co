import type {
  GridCardsSectionData,
  ServicePageData,
  TableSectionData,
} from "@/components/services/service-page.types";

export type AiPlatformSlug =
  | "openai"
  | "anthropic"
  | "gemini"
  | "llama"
  | "mistral"
  | "qwen"
  | "deepseek";

export interface AiPlatformConfig {
  slug: AiPlatformSlug;
  metaTitle: string;
  metaDescription: string;
  hero: {
    badge: string;
    title: { first: string; second: string };
    description: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    highlights: string[];
  };
  stats: ServicePageData["stats"];
  capabilities: GridCardsSectionData;
  modelMatrix: TableSectionData;
  faq: ServicePageData["faq"];
  bottomCta: ServicePageData["bottomCta"];
}

export const AI_PLATFORMS: Record<AiPlatformSlug, AiPlatformConfig> = {
  openai: {
    slug: "openai",
    metaTitle: "OpenAI Software Development | Sagmetic.co",
    metaDescription:
      "Production OpenAI integrations, structured outputs, tool calling, realtime voice, and evaluation pipelines built for reliability.",
    hero: {
      badge: "OpenAI Engineering",
      title: { first: "OpenAI systems built for", second: "production scale." },
      description:
        "From structured JSON outputs and multi-step tool calling to Realtime API voice workflows and Azure OpenAI private deployments—we engineer dependable OpenAI products.",
      primaryCta: { label: "Scope an OpenAI build", href: "/contact?topic=openai" },
      secondaryCta: { label: "Explore AI services", href: "/ai" },
      highlights: [
        "Strict JSON & tool schemas",
        "Azure OpenAI VPC ready",
        "Eval-gated prompt releases",
      ],
    },
    stats: [
      { value: "100%", label: "Structured Outputs", note: "Zod / JSON Schema enforced" },
      { value: "Azure / Direct", label: "Deployment", note: "Zero-retention & VPC options" },
      { value: "Realtime", label: "Voice & Streaming", note: "Low-latency WebRTC & SSE" },
      { value: "Eval-CI", label: "Regression Gates", note: "Automated accuracy checks" },
    ],
    capabilities: {
      eyebrow: "OPENAI CAPABILITIES",
      heading: "What we build on the OpenAI stack.",
      description:
        "Production patterns that go beyond basic chat completions—handling routing, rate limits, caching, and strict schema validation.",
      columns: 4,
      items: [
        {
          title: "Structured Function & Tool Calling",
          description:
            "Bind OpenAI models to internal APIs, Postgres, and MCP servers with deterministic JSON schemas and idempotent execution.",
        },
        {
          title: "Reasoning & Deep-Analysis Workflows",
          description:
            "Route complex planning, code synthesis, and financial or legal review tasks to reasoning models with budget caps.",
        },
        {
          title: "Realtime Voice & Multimodal Apps",
          description:
            "Low-latency WebRTC voice agents, vision document parsing, and streaming UIs built with clean fallback handling.",
        },
        {
          title: "Azure OpenAI Enterprise Hosting",
          description:
            "Deploy inside your Azure subscription with private endpoints, Entra ID auth, and strict data-residency boundaries.",
        },
      ],
    },
    modelMatrix: {
      eyebrow: "MODEL ROUTING",
      heading: "Matching the right OpenAI model to each task.",
      description:
        "Avoid overpaying for frontier reasoning on simple classification—we route each step to the right tier.",
      headers: ["Workload", "Recommended Tier", "Primary Strength"],
      rows: [
        ["Complex reasoning & planning", "o-series reasoning", "Multi-step verification & math/code"],
        ["Interactive copilots & tools", "GPT-4o / flagship", "Fast multimodal + reliable tool calls"],
        ["High-volume extraction & triage", "Mini / Nano tier", "Sub-second latency & low token cost"],
        ["Enterprise regulated VPC", "Azure OpenAI Service", "Private networking & compliance"],
      ],
    },
    faq: {
      eyebrow: "QUESTIONS",
      heading: "OpenAI integration questions.",
      description: "Answers on Azure OpenAI, data privacy, and cost control.",
      defaultOpenIndex: 0,
      items: [
        {
          question: "Can we run OpenAI models inside our own Azure cloud?",
          paragraphs: [
            "Yes. We deploy Azure OpenAI with private endpoints, managed identities, and zero data retention inside your approved Azure region.",
          ],
        },
        {
          question: "How do you prevent hallucinations or broken JSON?",
          paragraphs: [
            "We combine OpenAI Structured Outputs (strict JSON Schema) with retrieval grounding, post-parse validation, and automated golden eval suites.",
          ],
        },
      ],
    },
    bottomCta: {
      heading: "Ready to ship your OpenAI product?",
      description:
        "Share your use case, latency targets, and compliance requirements—we will map the architecture and eval plan.",
      primaryCta: { label: "Scope an OpenAI build", href: "/contact?topic=openai" },
      secondaryCta: { label: "Explore RAG Systems", href: "/ai/rag" },
    },
  },

  anthropic: {
    slug: "anthropic",
    metaTitle: "Anthropic Claude Development | Sagmetic.co",
    metaDescription:
      "Build reliable agents, MCP tool integrations, and long-context document workflows powered by Anthropic Claude.",
    hero: {
      badge: "Anthropic Claude Engineering",
      title: { first: "Claude agents built for", second: "complex workflows." },
      description:
        "Leverage Claude's long-context reasoning, prompt caching, and native MCP support for autonomous coding assistants, document review, and enterprise agents.",
      primaryCta: { label: "Scope a Claude build", href: "/contact?topic=anthropic" },
      secondaryCta: { label: "Explore MCP & WebMCP", href: "/ai/mcp" },
      highlights: [
        "Native MCP tool ecosystems",
        "Prompt caching for 200K+ context",
        "Bedrock & Vertex VPC hosting",
      ],
    },
    stats: [
      { value: "200K+", label: "Context Window", note: "Long-document & repo analysis" },
      { value: "Prompt Cache", label: "Cost Reduction", note: "Up to 90% cheaper repeated prefixes" },
      { value: "Native MCP", label: "Tool Protocol", note: "Standardized server & client tools" },
      { value: "Bedrock / GCP", label: "Cloud Hosting", note: "AWS Bedrock & Vertex AI ready" },
    ],
    capabilities: {
      eyebrow: "CLAUDE CAPABILITIES",
      heading: "What we build with Anthropic Claude.",
      description:
        "High-trust agentic workflows, codebase automation, and deep document synthesis built on Claude Sonnet and Opus.",
      columns: 4,
      items: [
        {
          title: "Autonomous Tool-Use Agents",
          description:
            "Multi-step Claude agents with typed tool schemas, human approval checkpoints, and deterministic state recovery.",
        },
        {
          title: "MCP Server & Client Ecosystems",
          description:
            "Connect Claude directly to your internal databases, ticketing, and APIs using production Model Context Protocol servers.",
        },
        {
          title: "Prompt-Cached Long Context",
          description:
            "Analyze massive contracts, codebases, and policy manuals with prompt caching to slash latency and token spend.",
        },
        {
          title: "AWS Bedrock & Vertex Deployment",
          description:
            "Run Claude inside your AWS or Google Cloud boundary with IAM governance, CloudTrail audits, and zero external egress.",
        },
      ],
    },
    modelMatrix: {
      eyebrow: "MODEL SELECTION",
      heading: "Choosing the right Claude tier.",
      description: "Balance reasoning depth, speed, and cost across every workflow step.",
      headers: ["Workload", "Recommended Tier", "Primary Strength"],
      rows: [
        ["Deep architecture & complex review", "Claude Opus", "Highest reasoning depth on hard tasks"],
        ["Production agents & coding tools", "Claude Sonnet", "Best balance of speed, tool accuracy & cost"],
        ["Classification & fast routing", "Claude Haiku", "Instant response & low cost per call"],
      ],
    },
    faq: {
      eyebrow: "QUESTIONS",
      heading: "Anthropic Claude questions.",
      description: "Answers on Bedrock/Vertex hosting, prompt caching, and MCP.",
      defaultOpenIndex: 0,
      items: [
        {
          question: "Can we deploy Claude through AWS Bedrock or Google Vertex AI?",
          paragraphs: [
            "Yes. We configure Claude on AWS Bedrock or Vertex AI inside your cloud account so data stays within your VPC and billing.",
          ],
        },
        {
          question: "How does prompt caching help our costs?",
          paragraphs: [
            "Repeated system prompts, tool definitions, and large reference documents are cached across requests, reducing both latency and token costs significantly.",
          ],
        },
      ],
    },
    bottomCta: {
      heading: "Ready to build with Anthropic Claude?",
      description:
        "Tell us about the workflows, documents, or internal tools you want Claude to power.",
      primaryCta: { label: "Scope a Claude build", href: "/contact?topic=anthropic" },
      secondaryCta: { label: "Explore AI Agents", href: "/ai/agent-development" },
    },
  },

  gemini: {
    slug: "gemini",
    metaTitle: "Google Gemini Development | Sagmetic.co",
    metaDescription:
      "Build multimodal AI applications across text, video, audio, and 1M+ token contexts using Google Gemini and Vertex AI.",
    hero: {
      badge: "Google Gemini Engineering",
      title: { first: "Multimodal AI across", second: "1M+ token contexts." },
      description:
        "Process full video streams, audio, PDFs, and massive codebases natively with Gemini—deployed cleanly on Google Cloud Vertex AI or the Gemini API.",
      primaryCta: { label: "Scope a Gemini build", href: "/contact?topic=gemini" },
      secondaryCta: { label: "Explore Document Intelligence", href: "/ai/document-intelligence" },
      highlights: [
        "Native video, audio & PDF",
        "1M–2M token context window",
        "Vertex AI enterprise security",
      ],
    },
    stats: [
      { value: "1M+ Tokens", label: "Long Context", note: "Whole repositories & video hours" },
      { value: "Multimodal", label: "Native I/O", note: "Text, image, audio, video & PDF" },
      { value: "Vertex AI", label: "GCP Native", note: "VPC Service Controls & IAM" },
      { value: "Flash / Pro", label: "Speed Tiers", note: "Sub-second Flash to deep Pro" },
    ],
    capabilities: {
      eyebrow: "GEMINI CAPABILITIES",
      heading: "What we build with Google Gemini.",
      description:
        "Native multimodal pipelines, long-context synthesis, and Google Workspace or Cloud integrations.",
      columns: 4,
      items: [
        {
          title: "Native Video, Audio & PDF Parsing",
          description:
            "Extract structured events, timestamps, and tables directly from video, call recordings, and multi-page PDFs without brittle OCR glue.",
        },
        {
          title: "Million-Token Context Workflows",
          description:
            "Reason across entire codebases, legal discovery sets, or years of support logs with context caching enabled.",
        },
        {
          title: "Vertex AI Enterprise Pipelines",
          description:
            "Deploy on Google Cloud with VPC Service Controls, BigQuery grounding, and strict IAM data governance.",
        },
        {
          title: "High-Speed Flash Routing",
          description:
            "Power real-time classification, extraction, and conversational UX with Gemini Flash at a fraction of traditional cost.",
        },
      ],
    },
    modelMatrix: {
      eyebrow: "MODEL TIERS",
      heading: "Matching Gemini models to your workload.",
      description: "Combine Gemini Flash speed with Gemini Pro reasoning.",
      headers: ["Workload", "Recommended Tier", "Primary Strength"],
      rows: [
        ["Complex multimodal & code reasoning", "Gemini Pro", "Deep cross-modal analysis & planning"],
        ["High-throughput extraction & chat", "Gemini Flash", "Ultra-fast streaming & low token cost"],
        ["Enterprise GCP compliance", "Vertex AI Endpoints", "Data residency & VPC Service Controls"],
      ],
    },
    faq: {
      eyebrow: "QUESTIONS",
      heading: "Google Gemini questions.",
      description: "Answers on Vertex AI, context caching, and multimodal input.",
      defaultOpenIndex: 0,
      items: [
        {
          question: "When is Gemini's 1M+ context better than chunked RAG?",
          paragraphs: [
            "When you need holistic synthesis over a bounded set of documents, videos, or codebases. For large multi-tenant corpora, we combine Gemini with hybrid RAG.",
          ],
        },
        {
          question: "Can it run inside our existing Google Cloud project?",
          paragraphs: [
            "Yes. Using Vertex AI, all inference stays inside your GCP project with IAM permissions and zero model training on your data.",
          ],
        },
      ],
    },
    bottomCta: {
      heading: "Ready to build with Google Gemini?",
      description:
        "Share your multimodal data sources and GCP requirements—we will architect the pipeline.",
      primaryCta: { label: "Scope a Gemini build", href: "/contact?topic=gemini" },
      secondaryCta: { label: "Explore AI Services", href: "/ai" },
    },
  },

  llama: {
    slug: "llama",
    metaTitle: "Meta Llama Development | Sagmetic.co",
    metaDescription:
      "Deploy, fine-tune, and serve open-weight Meta Llama models inside your own VPC or on-premise GPU cluster.",
    hero: {
      badge: "Meta Llama Engineering",
      title: { first: "Open-weight Llama, tuned", second: "for your own cloud." },
      description:
        "Serve Llama 3 and 4 models inside your AWS, Azure, GCP, or on-premise infrastructure with vLLM, LoRA fine-tuning, and zero per-token vendor lock-in.",
      primaryCta: { label: "Scope a Llama build", href: "/contact?topic=llama" },
      secondaryCta: { label: "Explore Private LLMs", href: "/ai/private-llm" },
      highlights: [
        "100% open-weight ownership",
        "vLLM & TGI high-throughput serving",
        "Custom LoRA fine-tuning",
      ],
    },
    stats: [
      { value: "Open Weights", label: "Model Ownership", note: "No closed-API lock-in" },
      { value: "vLLM / FP8", label: "Inference Speed", note: "PagedAttention & quantization" },
      { value: "LoRA / SFT", label: "Fine-Tuning", note: "Domain style & schema alignment" },
      { value: "VPC / On-Prem", label: "Deployment", note: "Zero external data egress" },
    ],
    capabilities: {
      eyebrow: "LLAMA CAPABILITIES",
      heading: "What we build with Meta Llama.",
      description:
        "Self-hosted inference, quantization, and domain fine-tuning for teams that need full control over weights and cost.",
      columns: 4,
      items: [
        {
          title: "High-Throughput vLLM Serving",
          description:
            "Deploy Llama 8B, 70B, or 405B on Kubernetes GPU nodes with continuous batching, FP8 quantization, and autoscaling.",
        },
        {
          title: "LoRA & Domain Fine-Tuning",
          description:
            "Adapt Llama weights on curated domain datasets for specialized classification, extraction, or tone consistency.",
        },
        {
          title: "Llama Guard Safety Layers",
          description:
            "Pair generation endpoints with Llama Guard for deterministic input/output moderation inside your own network.",
        },
        {
          title: "Predictable Unit Economics",
          description:
            "Replace unpredictable per-token API bills with dedicated GPU capacity sized to your exact traffic curve.",
        },
      ],
    },
    modelMatrix: {
      eyebrow: "MODEL SIZING",
      heading: "Right-sizing Llama for your hardware and latency.",
      description: "Balance GPU footprint against reasoning quality.",
      headers: ["Size Tier", "Typical Hardware", "Best Use Case"],
      rows: [
        ["Llama 8B", "Single L4 / A10G GPU", "Fast classification, routing & edge tasks"],
        ["Llama 70B", "2–4x A100 / H100 (or FP8)", "Production RAG, tool use & enterprise chat"],
        ["Llama 405B / Flagship", "Multi-GPU cluster / Bedrock", "Synthetic evals, distillation & deep reasoning"],
      ],
    },
    faq: {
      eyebrow: "QUESTIONS",
      heading: "Meta Llama questions.",
      description: "Answers on GPU sizing, fine-tuning vs. RAG, and licensing.",
      defaultOpenIndex: 0,
      items: [
        {
          question: "When does self-hosting Llama save money over closed APIs?",
          paragraphs: [
            "At steady or high token volume—or when privacy mandates zero third-party API calls—dedicated GPU serving with vLLM often reduces unit costs significantly.",
          ],
        },
        {
          question: "Do we need to fine-tune Llama?",
          paragraphs: [
            "We always benchmark base instruct weights + RAG first, and only apply LoRA fine-tuning when evals show a clear format or domain gap.",
          ],
        },
      ],
    },
    bottomCta: {
      heading: "Ready to deploy Meta Llama on your own infrastructure?",
      description:
        "Share your latency targets and cloud or GPU setup—we will size and benchmark the stack.",
      primaryCta: { label: "Scope a Llama build", href: "/contact?topic=llama" },
      secondaryCta: { label: "Explore Private LLMs", href: "/ai/private-llm" },
    },
  },

  mistral: {
    slug: "mistral",
    metaTitle: "Mistral AI Development | Sagmetic.co",
    metaDescription:
      "Build fast, European-sovereign, and private-VPC AI systems using Mistral, Mixtral, and Codestral models.",
    hero: {
      badge: "Mistral AI Engineering",
      title: { first: "Fast, sovereign AI powered", second: "by Mistral models." },
      description:
        "Deploy Mistral Large, Small, and Codestral across your private cloud, EU data boundaries, or La Plateforme with crisp function calling and low latency.",
      primaryCta: { label: "Scope a Mistral build", href: "/contact?topic=mistral" },
      secondaryCta: { label: "Explore Private LLMs", href: "/ai/private-llm" },
      highlights: [
        "EU data-sovereign options",
        "Fast MoE & Codestral models",
        "Self-hosted or La Plateforme",
      ],
    },
    stats: [
      { value: "EU / VPC", label: "Sovereignty", note: "GDPR & strict residency ready" },
      { value: "Codestral", label: "Code & SQL", note: "Fast FIM & repository assistance" },
      { value: "Open + API", label: "Flexibility", note: "Self-host weights or managed" },
      { value: "JSON Mode", label: "Tool Calling", note: "Structured function execution" },
    ],
    capabilities: {
      eyebrow: "MISTRAL CAPABILITIES",
      heading: "What we build with Mistral.",
      description:
        "Lightweight, high-speed open and commercial models engineered for European compliance and private infrastructure.",
      columns: 4,
      items: [
        {
          title: "Private VPC & EU-Hosted Inference",
          description:
            "Serve Mistral open-weight models in your own EU VPC or use La Plateforme / Azure / Bedrock with strict residency.",
        },
        {
          title: "Codestral Developer Assistants",
          description:
            "Build internal code-completion, SQL generation, and PR-review tools tuned to your private repositories.",
        },
        {
          title: "Multilingual European Workflows",
          description:
            "Strong native performance across English, French, German, Spanish, and Italian business documents.",
        },
        {
          title: "Efficient Edge & Small Models",
          description:
            "Use Ministral and Mistral Small for low-latency routing, extraction, and cost-sensitive classification.",
        },
      ],
    },
    modelMatrix: {
      eyebrow: "MODEL SELECTION",
      heading: "Selecting the right Mistral model.",
      description: "Combine compact speed with flagship reasoning.",
      headers: ["Model", "Best Fit", "Key Advantage"],
      rows: [
        ["Mistral Large", "Complex reasoning & multilingual RAG", "High accuracy + JSON tool calling"],
        ["Mistral Small / Ministral", "High-volume extraction & routing", "Low latency & compact GPU footprint"],
        ["Codestral", "Code, tests & SQL generation", "Fast fill-in-the-middle & 80+ languages"],
      ],
    },
    faq: {
      eyebrow: "QUESTIONS",
      heading: "Mistral AI questions.",
      description: "Answers on EU data residency, self-hosting, and Codestral.",
      defaultOpenIndex: 0,
      items: [
        {
          question: "Can we run Mistral completely inside an EU-only boundary?",
          paragraphs: [
            "Yes. Both self-hosted open-weight deployments and managed EU endpoints keep all prompts and logs within European infrastructure.",
          ],
        },
        {
          question: "Is Mistral good for non-English European languages?",
          paragraphs: [
            "Yes—Mistral models are trained with strong multilingual coverage across French, German, Spanish, Italian, and English.",
          ],
        },
      ],
    },
    bottomCta: {
      heading: "Ready to build with Mistral AI?",
      description:
        "Tell us about your residency, latency, and workflow requirements.",
      primaryCta: { label: "Scope a Mistral build", href: "/contact?topic=mistral" },
      secondaryCta: { label: "Explore Private LLMs", href: "/ai/private-llm" },
    },
  },

  qwen: {
    slug: "qwen",
    metaTitle: "Qwen AI Development | Sagmetic.co",
    metaDescription:
      "Deploy open-weight Qwen, Qwen-Coder, and Qwen-VL vision models for private extraction, coding, and multilingual workloads.",
    hero: {
      badge: "Qwen Engineering",
      title: { first: "Open Qwen models for", second: "code, vision & scale." },
      description:
        "Harness Qwen 2.5 / 3 instruct, Qwen-Coder, and Qwen-VL multimodal models inside your own infrastructure with Apache-2.0 commercial flexibility.",
      primaryCta: { label: "Scope a Qwen build", href: "/contact?topic=qwen" },
      secondaryCta: { label: "Explore Document Intelligence", href: "/ai/document-intelligence" },
      highlights: [
        "Apache-2.0 open weights",
        "Strong Qwen-VL document vision",
        "Top-tier Qwen-Coder & math",
      ],
    },
    stats: [
      { value: "Apache 2.0", label: "Licensing", note: "Permissive commercial use" },
      { value: "Qwen-VL", label: "Vision & OCR", note: "Tables, charts & messy PDFs" },
      { value: "Qwen-Coder", label: "Code & Tools", note: "Strong structured output" },
      { value: "0.5B–72B+", label: "Size Range", note: "Edge devices to cluster GPUs" },
    ],
    capabilities: {
      eyebrow: "QWEN CAPABILITIES",
      heading: "What we build with Qwen.",
      description:
        "Versatile open-weight models spanning tiny edge deployments, document vision parsing, and enterprise coding assistants.",
      columns: 4,
      items: [
        {
          title: "Qwen-VL Document & UI Parsing",
          description:
            "Extract complex tables, invoices, and scanned forms inside your own VPC without sending documents to third-party APIs.",
        },
        {
          title: "Qwen-Coder & Tool Automation",
          description:
            "Power private code generation, schema mapping, and deterministic JSON tool calls with strong benchmark accuracy.",
        },
        {
          title: "Compact Edge & On-Device Serving",
          description:
            "Run quantized 3B–14B Qwen models on modest single-GPU nodes for fast, low-cost internal services.",
        },
        {
          title: "Multilingual Global Support",
          description:
            "Serve English, Chinese, and 25+ global languages with consistent formatting and instruction following.",
        },
      ],
    },
    modelMatrix: {
      eyebrow: "MODEL LINEUP",
      heading: "Choosing the right Qwen variant.",
      description: "From lightweight edge extraction to 72B reasoning.",
      headers: ["Variant", "Best Fit", "Key Advantage"],
      rows: [
        ["Qwen 72B / Flagship", "Complex RAG & enterprise reasoning", "Frontier-class open-weight accuracy"],
        ["Qwen-VL", "PDFs, receipts & visual QA", "Native dynamic-resolution vision parsing"],
        ["Qwen-Coder", "Code, SQL & JSON schemas", "High reliability on structured outputs"],
      ],
    },
    faq: {
      eyebrow: "QUESTIONS",
      heading: "Qwen development questions.",
      description: "Answers on licensing, Qwen-VL document parsing, and self-hosting.",
      defaultOpenIndex: 0,
      items: [
        {
          question: "Why choose Qwen-VL for private document intelligence?",
          paragraphs: [
            "Qwen-VL handles arbitrary aspect ratios, dense tables, and multilingual scans accurately while running 100% inside your own GPU environment.",
          ],
        },
        {
          question: "Can we deploy Qwen commercially without restrictive licenses?",
          paragraphs: [
            "Yes—most core Qwen weights are released under Apache 2.0, making them straightforward for commercial self-hosted products.",
          ],
        },
      ],
    },
    bottomCta: {
      heading: "Ready to deploy Qwen in your stack?",
      description:
        "Tell us about your document, coding, or private inference goals.",
      primaryCta: { label: "Scope a Qwen build", href: "/contact?topic=qwen" },
      secondaryCta: { label: "Explore Private LLMs", href: "/ai/private-llm" },
    },
  },

  deepseek: {
    slug: "deepseek",
    metaTitle: "DeepSeek AI Development | Sagmetic.co",
    metaDescription:
      "Build high-efficiency reasoning, coding, and private MoE inference systems powered by DeepSeek R1 and V3.",
    hero: {
      badge: "DeepSeek Engineering",
      title: { first: "DeepSeek reasoning at", second: "fraction-cost scale." },
      description:
        "Integrate DeepSeek R1 reasoning and V3 MoE models—either via private US/EU cloud hosting or self-hosted distilled weights—for math, code, and analytical workflows.",
      primaryCta: { label: "Scope a DeepSeek build", href: "/contact?topic=deepseek" },
      secondaryCta: { label: "Explore Private LLMs", href: "/ai/private-llm" },
      highlights: [
        "R1 chain-of-thought reasoning",
        "Private VPC / Bedrock / Azure hosting",
        "Distilled 7B–70B local weights",
      ],
    },
    stats: [
      { value: "R1 + V3", label: "Model Family", note: "Reasoning & fast MoE" },
      { value: "MIT License", label: "Open Weights", note: "Permissive self-hosting" },
      { value: "Distilled", label: "Compact Models", note: "Run R1 reasoning on 1–4 GPUs" },
      { value: "US / EU VPC", label: "Private Hosting", note: "Zero external data sharing" },
    ],
    capabilities: {
      eyebrow: "DEEPSEEK CAPABILITIES",
      heading: "What we build with DeepSeek.",
      description:
        "High-signal reasoning pipelines and cost-efficient MoE inference hosted strictly inside your approved cloud boundary.",
      columns: 4,
      items: [
        {
          title: "Private Cloud R1 Hosting",
          description:
            "Deploy DeepSeek-R1 inside AWS Bedrock, Azure AI Foundry, or your own VPC so sensitive prompts never leave your region.",
        },
        {
          title: "Analytical & Code Reasoning",
          description:
            "Apply chain-of-thought verification to financial modeling, root-cause diagnostics, and complex codebase refactoring.",
        },
        {
          title: "Distilled Local Deployments",
          description:
            "Serve R1-Distill 14B/32B/70B weights on standard enterprise GPUs for fast, air-gapped reasoning.",
        },
        {
          title: "Hybrid Reasoner + Fast Router",
          description:
            "Route routine queries to fast models and escalate only hard analytical steps to R1 to protect latency and budget.",
        },
      ],
    },
    modelMatrix: {
      eyebrow: "DEPLOYMENT OPTIONS",
      heading: "Running DeepSeek safely in production.",
      description: "Choose between managed US/EU cloud endpoints and self-hosted weights.",
      headers: ["Option", "Where It Runs", "Primary Benefit"],
      rows: [
        ["AWS Bedrock / Azure Foundry", "Your US/EU cloud account", "Zero-retention compliance + managed scale"],
        ["Self-Hosted vLLM (Distilled)", "Your VPC or on-prem GPUs", "100% air-gapped control & predictable cost"],
        ["DeepSeek V3 MoE", "Private cluster / API", "Fast general coding & structured tasks"],
      ],
    },
    faq: {
      eyebrow: "QUESTIONS",
      heading: "DeepSeek integration questions.",
      description: "Answers on data residency, private hosting, and distilled models.",
      defaultOpenIndex: 0,
      items: [
        {
          question: "How do you keep DeepSeek data inside our US or EU compliance boundary?",
          paragraphs: [
            "We host the open-weight MIT-licensed DeepSeek models directly inside your AWS Bedrock, Azure, or self-managed vLLM cluster—never routing sensitive data to external consumer endpoints.",
          ],
        },
        {
          question: "Are distilled R1 models practical for single-node GPUs?",
          paragraphs: [
            "Yes. The 14B and 32B distilled variants deliver strong reasoning on 1–2 enterprise GPUs with low operational overhead.",
          ],
        },
      ],
    },
    bottomCta: {
      heading: "Ready to deploy DeepSeek inside your own boundary?",
      description:
        "Share your reasoning workload and compliance constraints—we will design the private hosting and routing setup.",
      primaryCta: { label: "Scope a DeepSeek build", href: "/contact?topic=deepseek" },
      secondaryCta: { label: "Explore Private LLMs", href: "/ai/private-llm" },
    },
  },
};
