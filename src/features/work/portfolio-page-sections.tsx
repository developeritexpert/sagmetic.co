"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import ScrollStack, { ScrollStackItem } from "@/components/ui/ScrollStack";

const KEY_METRICS = [
  { value: "315", label: "Builds Shipped" },
  { value: "171", label: "Client Partners" },
  { value: "42", label: "Verticals" },
];

const CLIENT_LOGOS = [
  { name: "Groupon", src: "/clients/groupon.svg" },
  { name: "Staples", src: "/clients/staples.svg" },
  { name: "PepsiCo", src: "/clients/pepsi.svg" },
  { name: "Salesforce", src: "/clients/salesforce.svg" },
  { name: "Oracle", src: "/clients/oracle.png" },
  { name: "emoov", src: "/clients/emoov.svg" },
  { name: "Monumetric", src: "/clients/monumetric.svg" },
  { name: "LAW.co", src: "/clients/lawco.svg" },
];

const ACCORDION_CASES = [
  {
    id: "groupon",
    brand: "Groupon",
    logo: "/clients/groupon.svg",
    image: "/ai-devlopment/edge-network.webp",
    overlay: "from-[#09090B] via-[#09090B]/85 to-[#09090B]/30",
    metric: "4.1x Faster Sync",
    category: "GLOBAL SUPPLY CHAIN & MERCHANT OPS",
    summary:
      "Engineered global merchant onboarding, inventory reconciliation, and supply-chain automation portals handling high-concurrency catalog updates across regional markets.",
    tags: ["Node.js", "PostgreSQL", "React", "AWS"],
    bg: "bg-[#09090B]",
    text: "text-white",
    muted: "text-zinc-300",
    pill: "bg-white/10 text-white border-white/20",
    tabBg: "bg-[#09090B] text-white",
  },
  {
    id: "staples",
    brand: "Staples",
    logo: "/clients/staples.svg",
    image: "/dedicated-teams/deploy.webp",
    overlay: "from-[#DC2626] via-[#DC2626]/85 to-[#DC2626]/30",
    metric: "99.98% SLA",
    category: "ENTERPRISE B2B PROCUREMENT",
    summary:
      "Built custom enterprise ordering workflows, contract-pricing engines, and internal fulfillment dashboards integrated into legacy ERP and inventory systems.",
    tags: [".NET", "SQL Server", "React", "Azure"],
    bg: "bg-[#DC2626]",
    text: "text-white",
    muted: "text-red-100",
    pill: "bg-white/15 text-white border-white/25",
    tabBg: "bg-[#DC2626] text-white",
  },
  {
    id: "pepsico",
    brand: "PepsiCo",
    logo: "/clients/pepsi.svg",
    image: "",
    overlay: "",
    metric: "Real-Time Fleet",
    category: "DISTRIBUTION & FIELD TELEMETRY",
    summary:
      "Delivered real-time route visibility, distributor reporting portals, and mobile field-sync applications for regional operations teams.",
    tags: ["TypeScript", "Python", "PostgreSQL", "GCP"],
    bg: "bg-[#1E1B4B]",
    text: "text-white",
    muted: "text-indigo-100",
    pill: "bg-white/10 text-white border-white/20",
    tabBg: "bg-[#1E1B4B] text-white",
  },
  {
    id: "emoov",
    brand: "emoov",
    logo: "/clients/emoov.svg",
    image: "/ai-devlopment/adaptive-ui.webp",
    overlay: "from-[#FEF9C3] via-[#FEF9C3]/88 to-[#FEF9C3]/35",
    metric: "62% Less Ops",
    category: "PROPTECH & PROPERTY WORKFLOWS",
    summary:
      "Architected a full-stack property listing, valuation, and landlord-tenant workflow platform automating scheduling, offers, and document verification.",
    tags: ["Laravel", "Vue.js", "MySQL", "Redis"],
    bg: "bg-[#FEF9C3]",
    text: "text-[#09090B]",
    muted: "text-amber-950/80",
    pill: "bg-white/85 text-[#854D0E] border-amber-300",
    tabBg: "bg-[#FEF08A] text-[#713F12]",
  },
  {
    id: "monumetric",
    brand: "Monumetric",
    logo: "/clients/monumetric.svg",
    image: "/ai-devlopment/hero-console-v3.webp",
    overlay: "from-[#DBEAFE] via-[#DBEAFE]/88 to-[#DBEAFE]/35",
    metric: "Billions / Mo",
    category: "ADTECH ANALYTICS & YIELD",
    summary:
      "Built high-throughput publisher analytics pipelines and real-time revenue attribution dashboards processing billions of monthly ad impressions.",
    tags: ["Go", "ClickHouse", "React", "Kubernetes"],
    bg: "bg-[#DBEAFE]",
    text: "text-[#09090B]",
    muted: "text-slate-700",
    pill: "bg-white/85 text-[#1E40AF] border-blue-300",
    tabBg: "bg-[#BFDBFE] text-[#1E3A8A]",
  },
  {
    id: "oracle",
    brand: "Oracle",
    logo: "/clients/oracle.png",
    image: "/agent-development/production-stack.webp",
    overlay: "from-[#D1FAE5] via-[#D1FAE5]/88 to-[#D1FAE5]/35",
    metric: "Zero-Downtime",
    category: "CLOUD DATA & MIGRATION",
    summary:
      "Modernized legacy enterprise reporting pipelines into modular TypeScript APIs with automated reconciliation and multi-region failover.",
    tags: ["TypeScript", "PostgreSQL", "Kubernetes", "Terraform"],
    bg: "bg-[#D1FAE5]",
    text: "text-[#09090B]",
    muted: "text-emerald-950/80",
    pill: "bg-white/85 text-[#065F46] border-emerald-300",
    tabBg: "bg-[#A7F3D0] text-[#065F46]",
  },
  {
    id: "lawco",
    brand: "LAW.co",
    logo: "/clients/lawco.svg",
    image: "/ai-devlopment/team-sandbox.webp",
    overlay: "from-[#EDE9FE] via-[#EDE9FE]/88 to-[#EDE9FE]/35",
    metric: "Citation RAG",
    category: "LEGALTECH & DOCUMENT AI",
    summary:
      "Engineered tenant-isolated legal document review, contract redlining, and citation-grounded RAG workflows for enterprise counsel.",
    tags: ["Next.js", "Python", "pgvector", "Claude"],
    bg: "bg-[#EDE9FE]",
    text: "text-[#09090B]",
    muted: "text-violet-950/80",
    pill: "bg-white/85 text-[#5B21B6] border-violet-300",
    tabBg: "bg-[#DDD6FE] text-[#5B21B6]",
  },
];

const FEATURED_HIGHLIGHTS = [
  {
    brand: "Trading Platform",
    outcome: "<10ms internal routing",
    category: "ALGORITHMIC EXECUTION",
    summary:
      "Low-latency order-routing services, real-time WebSocket market feeds, and risk-monitoring dashboards.",
    tags: ["Go", "Python", "TimescaleDB"],
  },
  {
    brand: "15 Mobile Apps",
    outcome: "4.8★ App Store avg",
    category: "IOS & ANDROID NATIVE",
    summary:
      "Shipped 15+ App Store and Google Play applications across fintech, fitness, logistics, and media.",
    tags: ["Swift", "Kotlin", "React Native"],
  },
  {
    brand: "Diedrich Roasters",
    outcome: "Live IoT telemetry",
    category: "HARDWARE CLOUD & D2C",
    summary:
      "Connected industrial coffee-roasting hardware telemetry with cloud batch analytics and B2B ordering.",
    tags: ["Next.js", "IoT MQTT", "PostgreSQL"],
  },
  {
    brand: "Adventure Student Travel",
    outcome: "3x faster booking",
    category: "CUSTOM ITINERARY ENGINE",
    summary:
      "Automated group-trip builder, parent payment portal, and real-time itinerary management.",
    tags: ["Next.js", "Node.js", "Stripe"],
  },
];

const BENCHMARK_BARS = [
  { label: "Rapid Working Prototypes", value: "5–10 Days", width: "92%" },
  { label: "Production MVP Launch", value: "2–4 Weeks", width: "84%" },
  { label: "Enterprise Supply-Chain Sync", value: "4.1x Throughput", width: "95%" },
  { label: "Trading Engine Routing", value: "<10ms Latency", width: "98%" },
  { label: "PropTech Manual Ops Saved", value: "62% Reduction", width: "78%" },
];

const LIFECYCLE_MILESTONES = [
  {
    step: "Discovery & Blueprint",
    metric: "48 Hours",
    desc: "Lock data models, domain boundaries, and security guardrails before writing a single line of production code.",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="9" />
        <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
      </svg>
    ),
  },
  {
    step: "Architecture & Tokens",
    metric: "Day 3",
    desc: "Establish typed API contracts, PostgreSQL schemas, and shared UI primitives.",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="m12 3 9 5-9 5-9-5 9-5Z" />
        <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
      </svg>
    ),
  },
  {
    step: "AI-Accelerated Sprints",
    metric: "Weekly Drops",
    desc: "Ship vertical product slices to a live staging URL every few days with senior engineer oversight.",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
  },
  {
    step: "Hardening & Evals",
    metric: "100% Reviewed",
    desc: "Audit auth boundaries, query plans, and automated Playwright/Vitest regression suites.",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    step: "Launch & Handover",
    metric: "30d Warranty",
    desc: "Zero-downtime deploy to your cloud with OpenTelemetry monitoring and full Git ownership.",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 00-2.91-.09z" />
        <path d="M12 15l-3-3a22 22 0 012-3.95A12.88 12.88 0 0122 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 01-4 2z" />
      </svg>
    ),
  },
];

const WEB_APP_BUILDS = [
  {
    name: "NightCap",
    tag: "Shopify Plus",
    metric: "+38% AOV",
    desc: "High-converting eCommerce storefront and custom product bundle configurator.",
    stack: ["Shopify Plus", "Liquid", "Custom Cart"],
  },
  {
    name: "Ornament Anchor",
    tag: "eCommerce",
    metric: "2.4x Conversion",
    desc: "Custom DTC checkout optimization, subscription flow, and fulfillment sync.",
    stack: ["Shopify", "Node.js", "Webhooks"],
  },
  {
    name: "BuyQball.com",
    tag: "Next.js",
    metric: "<400ms LCP",
    desc: "Interactive product landing experience with media embeds and wholesale portal.",
    stack: ["Next.js", "Tailwind", "Stripe"],
  },
  {
    name: "Ticket.com",
    tag: "React · Node",
    metric: "50k+ Concurrent",
    desc: "Event discovery frontend, seat-map UI, and high-concurrency checkout API.",
    stack: ["React", "Node.js", "Redis"],
  },
  {
    name: "GetShowing.com",
    tag: "SaaS MVP",
    metric: "14-Day Build",
    desc: "Automated real-estate showing scheduler, SMS alerts, and agent calendar sync.",
    stack: ["Next.js", "PostgreSQL", "Twilio"],
  },
  {
    name: "RealPatriotic.com",
    tag: "Shopify",
    metric: "Auto POD Sync",
    desc: "Custom apparel storefront with automated print-on-demand order routing.",
    stack: ["Shopify", "REST API", "Fulfillment"],
  },
  {
    name: "Premier Exterior Lighting",
    tag: "Web App",
    metric: "3.1x Leads",
    desc: "Lead-capture estimator, gallery CMS, and local SEO service architecture.",
    stack: ["Next.js", "Sanity", "Vercel"],
  },
  {
    name: "GlobalListings.com",
    tag: "Next.js · SQL",
    metric: "Geo-Indexed",
    desc: "Multi-region property search engine with geo-indexed filtering and fast SSR.",
    stack: ["Next.js", "PostGIS", "TypeScript"],
  },
];

const OWNED_PLATFORMS = [
  { name: "ERP.io", desc: "Modular enterprise resource planning & inventory APIs." },
  { name: "Phoriyal", desc: "AI-native workflow orchestration and agent runtime." },
  { name: "LLM.co", desc: "Private model routing, evals, and enterprise RAG." },
  { name: "RFP.co", desc: "Automated proposal & security questionnaire intelligence." },
  { name: "LAW.co", desc: "Legal document review, redlining, and case workflows." },
  { name: "Automatic.co", desc: "Zero-ops internal automation and webhook pipelines." },
  { name: "CyberAttack.ai", desc: "Continuous threat modeling and API security testing." },
  { name: "VDR.ai", desc: "AI-indexed virtual data rooms for M&A due diligence." },
  { name: "DigitalSign.co", desc: "Compliant e-signature APIs and audit trails." },
  { name: "Hardware.co", desc: "Connected device provisioning and fleet telemetry." },
  { name: "Data.co", desc: "Managed Lakehouse pipelines and SQL analytics." },
  { name: "Search.co", desc: "Hybrid semantic + keyword vector search infrastructure." },
];

const PARTNER_VOICES = [
  {
    quote:
      "Sagmetic stepped into a complex supply-chain integration and shipped clean, tested production code in half the timeline we budgeted.",
    author: "VP of Engineering",
    company: "Enterprise Commerce Partner",
  },
  {
    quote:
      "They didn't just build features—they redesigned our data pipeline so billions of monthly events query in under a second.",
    author: "Head of Platform",
    company: "AdTech & Analytics Partner",
  },
  {
    quote:
      "Our internal team took over the repo effortlessly. Documentation, CI gates, and TypeScript coverage were spotless.",
    author: "CTO & Co-Founder",
    company: "PropTech SaaS Partner",
  },
  {
    quote:
      "Latency dropped below 10ms across our multi-region cluster within three weeks of Sagmetic taking over core routing.",
    author: "Principal Systems Architect",
    company: "FinTech Trading Partner",
  },
  {
    quote:
      "Zero downtime during our Shopify Plus to custom headless Next.js migration—checkout conversion jumped 22% in month one.",
    author: "Director of Digital",
    company: "D2C Retail Partner",
  },
  {
    quote:
      "Their AI eval harness caught edge-case hallucinations before launch and saved our compliance team months of manual review.",
    author: "VP of AI Product",
    company: "LegalTech SaaS Partner",
  },
  {
    quote:
      "They shipped our HIPAA-ready patient portal and clinician dashboard ahead of schedule with 100% automated test coverage.",
    author: "Chief Product Officer",
    company: "HealthTech Platform",
  },
];

export function PortfolioPageSections() {
  const [activeAccordion, setActiveAccordion] = useState(0);
  const [activeWebIdx, setActiveWebIdx] = useState(0);
  const [activeMilestone, setActiveMilestone] = useState(0);
  const [barsVisible, setBarsVisible] = useState(false);

  const barsRef = useRef<HTMLDivElement | null>(null);
  const pageSectionRef = useRef<HTMLElement | null>(null);
  const pageCardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;

      const pageEl = pageSectionRef.current;
      const cardEl = pageCardRef.current;
      if (pageEl && cardEl) {
        const rect = pageEl.getBoundingClientRect();
        const vh = window.innerHeight || 900;
        // Late-start IN animation only (no OUT animation):
        // Stays tilted until rect.top passes 68% of viewport, stands upright by 20%
        const start = vh * 0.72;
        const end = -vh * 0.05;
        const raw = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
        const eased = 1 - Math.pow(1 - raw, 2.2);
        const tilt = 1 - eased;
        const deg = tilt * 48;
        const sc = 0.86 + eased * 0.14;
        cardEl.style.transform = `perspective(900px) rotateX(${deg.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const el = barsRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setBarsVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const activeWebBuild = WEB_APP_BUILDS[activeWebIdx] ?? WEB_APP_BUILDS[0];

  return (
    <>
      <style>{`
        @keyframes portfolioMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes spinStamp {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .portfolio-marquee-track {
          animation: portfolioMarquee 28s linear infinite;
        }
        .portfolio-marquee-track:hover {
          animation-play-state: paused;
        }
        .portfolio-stamp-spin {
          animation: spinStamp 18s linear infinite;
        }
        @keyframes feedbackMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .feedback-marquee-track {
          animation: feedbackMarquee 36s linear infinite;
        }
        .feedback-marquee-track:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* SECTION 01 — SPLIT HERO WITH CASE-STUDY COLLAGE + AURA (#overview) */}
      <section
        id="overview"
        className="relative overflow-hidden border-b border-[#E4E4E2] bg-[#FAF9F7]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 55% 65% at 75% 45%, rgba(220, 38, 38, 0.14), transparent 70%), radial-gradient(circle at 20% 20%, rgba(220, 38, 38, 0.06), transparent 45%)",
          }}
        />
        <div className="relative z-10 mx-auto w-[min(1240px,calc(100%-48px))] pt-4 pb-10 max-[560px]:w-[calc(100%-32px)] lg:pt-5 lg:pb-12">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6 lg:pt-4">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--border-light)] bg-white px-3 py-1 font-mono text-[10px] font-medium tracking-[.04em] text-[var(--text-muted)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                <span>Selected Work &amp; Case Studies · 315+ Production Builds</span>
              </div>

              <h1 className="text-4xl font-extrabold leading-[1.02] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[60px]">
                Software designed for{" "}
                <span className="text-[var(--accent)]">real-world scale</span>,
                not slide decks.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                Custom software, AI platforms, and web engineering{" "}
                <span className="rounded bg-[var(--accent-soft)] px-2 py-0.5 font-semibold text-[var(--accent)]">
                  shipped to production
                </span>{" "}
                for Groupon, Staples, PepsiCo, emoov, Monumetric, and venture-backed
                founders.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact?topic=portfolio"
                  className="inline-flex min-h-10 items-center justify-center rounded-[6px] bg-[var(--accent)] px-5 text-[12.5px] font-semibold text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-hover)]"
                >
                  Start a Project &rarr;
                </Link>
                <a
                  href="#flagship"
                  className="inline-flex min-h-10 items-center justify-center rounded-[6px] border border-[var(--border-light)] bg-white px-5 text-[12.5px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)]"
                >
                  Explore Case Studies
                </a>
              </div>
            </div>

            <div className="relative lg:col-span-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-[#DC2626]/20 via-amber-400/10 to-sky-400/15 blur-3xl"
              />
              <img
                src="/work/hero-bg.webp"
                alt="Sagmetic Infotech production case studies collage"
                className="relative mx-auto -my-4 h-auto w-full max-w-[630px] object-contain mix-blend-multiply"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02 — EXPANDING HORIZONTAL CASE-STUDY ACCORDION (#flagship) */}
      <section id="flagship" className="border-b border-[#E4E4E2] bg-white py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                FLAGSHIP CASE STUDIES
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Click any panel to inspect the build
              </h2>
            </div>
            <p className="max-w-md text-sm text-[var(--text-secondary)]">
              Interactive architecture showcase across enterprise commerce,
              proptech, and high-throughput analytics.
            </p>
          </div>

          {/* Horizontal Expanding Accordion (Full Width) */}
        </div>
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2.5 overflow-hidden rounded-2xl lg:h-[440px] lg:flex-row">
            {ACCORDION_CASES.map((item, idx) => {
              const isActive = activeAccordion === idx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveAccordion(idx)}
                  aria-expanded={isActive}
                  title={`Click to inspect ${item.brand}`}
                  className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E4E4E2]/40 text-left transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive
                      ? `${item.bg} ${item.text} p-7 sm:p-9 lg:flex-[5]`
                      : `${item.tabBg} cursor-pointer p-4 hover:opacity-95 lg:w-[68px] lg:flex-none lg:items-center lg:py-6 lg:hover:w-[84px]`
                  }`}
                >
                  {isActive ? (
                    <>
                      {item.image ? (
                        <>
                          <img
                            src={item.image}
                            alt=""
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right transition-transform duration-700 group-hover:scale-105"
                          />
                          <div
                            aria-hidden="true"
                            className={`pointer-events-none absolute inset-0 bg-gradient-to-r ${item.overlay}`}
                          />
                        </>
                      ) : null}

                      <div className="relative z-10 flex h-full w-full flex-col justify-between">
                        <div className="flex w-full items-start justify-between gap-4">
                          <div>
                            <div className="font-mono text-[10px] font-semibold uppercase tracking-widest opacity-80">
                              {item.category}
                            </div>
                            <h3 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                              {item.brand}
                            </h3>
                          </div>
                          <span
                            className={`shrink-0 rounded-full border px-3 py-1 font-mono text-[11px] font-semibold backdrop-blur-xs ${item.pill}`}
                          >
                            {item.metric}
                          </span>
                        </div>

                        <div className="my-auto max-w-xl py-4">
                          <p className={`text-sm leading-relaxed sm:text-base ${item.muted}`}>
                            {item.summary}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex flex-wrap gap-2">
                            {item.tags.map((tag) => (
                              <span
                                key={tag}
                                className={`rounded border px-2.5 py-1 font-mono text-[10px] font-semibold backdrop-blur-xs ${item.pill}`}
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                          <span className="font-mono text-xs font-semibold">
                            Production Verified &rarr;
                          </span>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex flex-col items-center gap-1">
                        <span className="font-mono text-xs font-bold transition-transform duration-200 group-hover:translate-x-0.5">
                          &rarr;
                        </span>
                        <span className="hidden font-mono text-[9px] font-semibold uppercase tracking-wider opacity-0 transition-opacity duration-200 group-hover:opacity-80 lg:block">
                          Click
                        </span>
                      </div>
                      <span className="font-mono text-xs font-bold tracking-wider lg:[writing-mode:vertical-rl] lg:rotate-180">
                        {item.brand}
                      </span>
                    </>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 03 — ASYMMETRIC MULTI-CARD BENTO GRID (subtle editorial palette & aligned) */}
      <section className="border-b border-[#E4E4E2] bg-[#F8F8F7] py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Left 8-col stack */}
            <div className="grid grid-cols-1 gap-4 lg:col-span-8">
              {/* Top Wide Card — Soft Warm Sand */}
              <div className="group relative flex flex-col justify-between gap-6 overflow-hidden rounded-2xl border border-amber-200/70 bg-[#FDF8EE] p-7 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md sm:flex-row sm:items-center sm:p-9">
                <div className="max-w-md">
                  <div className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-amber-900/65">
                    WHY SAGMETIC MAKES ENGINEERING SENSE
                  </div>
                  <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-[#09090B] sm:text-3xl">
                    Most teams compare initial quotes, not total lifecycle cost.
                  </h2>
                </div>

                <div className="relative flex shrink-0 items-center justify-center">
                  <div className="w-[156px] rounded-2xl bg-[#B91C1C] p-5 text-white shadow-sm transition-transform duration-300 group-hover:scale-[1.02]">
                    <div className="text-3xl font-extrabold">~60%</div>
                    <div className="mt-4 font-mono text-[10.5px] leading-snug text-red-100/90">
                      Of rushed v1 apps need major rebuilds within 12 months
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom 2 Cards */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {/* Hidden Engineering Costs — Soft Sage Mist */}
                <div className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-emerald-200/60 bg-[#F2F7F4] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md sm:p-7">
                  <div>
                    <h3 className="text-xl font-extrabold tracking-tight text-[#09090B]">
                      Hidden Engineering Costs
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      Fragile codebases generate ongoing drag through hotfixes,
                      downtime, and slow onboarding. What looks cheap upfront
                      becomes expensive at scale.
                    </p>
                  </div>

                  <div className="mt-7 grid grid-cols-3 gap-2.5 pt-2">
                    {[
                      {
                        label: "Tech Debt",
                        tone: "bg-[#1E293B] text-white border border-slate-700/40",
                      },
                      {
                        label: "Rework",
                        tone: "bg-[#FEF2F2] text-[#991B1B] border border-red-200/80",
                      },
                      {
                        label: "Downtime",
                        tone: "bg-[#EFF6FF] text-[#1E40AF] border border-blue-200/80",
                      },
                    ].map((card) => (
                      <div
                        key={card.label}
                        className={`flex h-20 flex-col justify-end rounded-xl p-3 font-mono text-[10px] font-bold shadow-2xs transition-transform duration-300 hover:-translate-y-1 ${card.tone}`}
                      >
                        {card.label}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Compliance & Security Debt — Deep Charcoal Slate */}
                <div className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-800 bg-[#18181B] p-6 text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md sm:p-7">
                  <div>
                    <h3 className="text-xl font-extrabold tracking-tight text-white">
                      Compliance &amp; Security Debt
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                      As SOC 2, HIPAA, and enterprise procurement evolve,
                      shortcuts in auth, logging, and tenant isolation block
                      deals.
                    </p>
                  </div>

                  <div className="mt-7 flex items-center justify-center gap-3">
                    {[
                      {
                        label: "AUTH",
                        bg: "bg-[#ECFDF5] text-[#065F46] border border-emerald-200/60",
                      },
                      {
                        label: "AUDIT",
                        bg: "bg-white text-[#09090B]",
                      },
                      {
                        label: "SOC 2",
                        bg: "bg-[#FFFBEB] text-[#92400E] border border-amber-200/60",
                      },
                    ].map((seal) => (
                      <div
                        key={seal.label}
                        className={`flex h-16 w-16 items-center justify-center rounded-full font-mono text-[10px] font-extrabold shadow-sm transition-transform duration-300 hover:scale-105 ${seal.bg}`}
                      >
                        {seal.label}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right 4-col Tall Card — Muted Cool Slate-Blue */}
            <div className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-[#EFF4FA] p-6 text-[#0F172A] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md sm:p-7 lg:col-span-4">
              <div>
                <h3 className="text-2xl font-extrabold tracking-tight text-[#0F172A]">
                  Scale &amp; Brand Impact
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  Slow pages, broken checkouts, and outages erode customer
                  trust. We build resilient systems across 315+ production
                  deployments.
                </p>
              </div>

              <div className="my-6 space-y-2.5">
                {[
                  { brand: "315 Builds", note: "Shipped end to end" },
                  { brand: "171 Partners", note: "Enterprise & startups" },
                  { brand: "42 Verticals", note: "Regulated & commercial" },
                ].map((stack) => (
                  <div
                    key={stack.brand}
                    className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-white px-4 py-3 text-[#09090B] shadow-2xs transition-transform duration-200 hover:translate-x-0.5"
                  >
                    <span className="text-sm font-extrabold text-[#09090B]">
                      {stack.brand}
                    </span>
                    <span className="font-mono text-[10px] text-slate-500">
                      {stack.note}
                    </span>
                  </div>
                ))}
              </div>

              <div className="rounded-xl bg-[#1E293B] px-4 py-3.5 text-white shadow-xs transition-transform duration-300 group-hover:scale-[1.01]">
                <div className="font-mono text-[10px] uppercase tracking-widest text-slate-300">
                  PROVEN DELIVERY
                </div>
                <div className="text-sm font-bold">Production Impact</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04 — ROTATING STAMP OVERLAPPING SHOWCASE + HIGHLIGHT CARDS */}
      <section className="border-b border-[#E4E4E2] bg-white py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="flex flex-col items-center text-center">
            <h2 className="max-w-2xl text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[42px]">
              We&apos;re Not Trying to Ship Throwaway Prototypes
            </h2>
            <p className="mt-3 max-w-xl text-sm text-[var(--text-secondary)] sm:text-base">
              We build the systems that stay fast, secure, and extensible long
              after launch day.
            </p>
          </div>

          {/* Rotating Circular Stamp Overlapping Showcase Banner */}
          <div className="group/showcase relative mt-14">
            <div className="absolute -top-11 left-1/2 z-20 flex h-24 w-24 -translate-x-1/2 items-center justify-center">
              <svg
                viewBox="0 0 120 120"
                className="portfolio-stamp-spin h-24 w-24 drop-shadow-sm"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="stamp-circle"
                    d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                  />
                </defs>
                <circle
                  cx="60"
                  cy="60"
                  r="56"
                  className="fill-[#09090B] stroke-white transition-colors duration-300 group-hover/showcase:fill-[#DC2626]"
                  strokeWidth="3"
                />
                <text className="fill-white font-mono text-[9px] font-bold uppercase tracking-[0.2em]">
                  <textPath href="#stamp-circle">
                    MAXIMUM IMPACT • MINIMAL REWORK •
                  </textPath>
                </text>
              </svg>
              <span className="absolute font-mono text-base font-extrabold text-white">
                &#8599;
              </span>
            </div>

            <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-[#09090B] p-8 pt-16 text-white sm:p-12 sm:pt-16">
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
                {FEATURED_HIGHLIGHTS.map((item) => (
                  <div
                    key={item.brand}
                    className="group flex flex-col justify-between rounded-2xl border border-zinc-800 bg-[#141417] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]"
                  >
                    <div>
                      <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-zinc-400 transition-colors group-hover:text-red-400">
                        {item.category}
                      </div>
                      <h3 className="mt-2 text-lg font-extrabold text-white">
                        {item.brand}
                      </h3>
                      <div className="mt-1 font-mono text-xs font-semibold text-zinc-300 transition-colors group-hover:text-emerald-400">
                        {item.outcome}
                      </div>
                      <p className="mt-3 text-xs leading-relaxed text-zinc-400">
                        {item.summary}
                      </p>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {item.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded border border-zinc-700 bg-zinc-900 px-2 py-0.5 font-mono text-[9.5px] font-semibold text-zinc-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05 — SCROLL-STANDING 3D PERSPECTIVE PAGE SHOWCASE */}
      <section
        ref={pageSectionRef}
        className="relative overflow-hidden border-b border-[#E4E4E2] bg-[#DC2626] py-14 text-white lg:py-20"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255, 255, 255, 0.18) 1.5px, transparent 1.5px), radial-gradient(ellipse 80% 60% at 50% 0%, rgba(255, 255, 255, 0.12), transparent 70%)",
          backgroundSize: "24px 24px, 100% 100%",
        }}
      >
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          {/* Top Canvas Meta Strip */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-lg font-extrabold tracking-tight text-white">
                sagmetic
              </span>
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/15 font-mono text-[10px] font-bold text-white">
                &bull;
              </span>
            </div>
            <div className="flex items-center gap-3 font-mono text-xs text-white/90">
              <span>Engineering</span>
              <span className="text-white/40">|</span>
              <span>2026</span>
              <span className="text-white/40">|</span>
              <span>sagmetic.co</span>
            </div>
          </div>

          {/* Standalone White Page Card (Compact Centered Perspective Showcase) */}
          <div
            ref={pageCardRef}
            className="mx-auto max-w-[920px] origin-bottom rounded-2xl border border-white/60 bg-white text-[#09090B] shadow-[0_32px_80px_rgba(0,0,0,0.28)] transition-transform duration-150 ease-out will-change-transform"
            style={{
              transform: "perspective(900px) rotateX(48deg) scale(0.86)",
            }}
          >
            {/* Minimal Page Top Nav */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4E4E2] px-6 py-4 sm:px-9">
              <span className="text-base font-extrabold tracking-tight text-[#DC2626]">
                sagmetic
              </span>
              <div className="hidden items-center gap-6 text-[11px] font-medium text-[#52525B] md:flex">
                <span>Architecture</span>
                <span>AI Systems</span>
                <span>Cloud &amp; Data</span>
                <span>Case Studies</span>
                <span>Security</span>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#09090B] px-4 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-[#DC2626]"
              >
                Get started
                <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" />
              </Link>
            </div>

            {/* Centered Page Hero */}
            <div className="px-6 pt-10 pb-8 text-center sm:px-10 sm:pt-12">
              <h2 className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight text-[#09090B] sm:text-4xl lg:text-[44px] lg:leading-[1.08]">
                Where local ideas
                <br />
                meet global scale
                <span className="text-[#DC2626]">.</span>
              </h2>
              <p className="mx-auto mt-3.5 max-w-xl text-xs leading-relaxed text-[#52525B] sm:text-sm">
                Shortcuts look cheap until you count everything. We engineer
                production software built to hold up under real traffic,
                security audits, and rapid product iteration.
              </p>
            </div>

            {/* 3-Column Editorial Cards Inside Page */}
            <div className="grid grid-cols-1 gap-5 px-6 pb-9 sm:px-9 md:grid-cols-3">
              {/* Card 1: Red Gradient Feature */}
              <article className="group flex flex-col">
                <div
                  className="flex h-40 flex-col items-center justify-center rounded-xl p-6 text-center text-white transition-transform duration-300 group-hover:-translate-y-1"
                  style={{
                    background:
                      "linear-gradient(135deg, #EF4444 0%, #DC2626 55%, #B91C1C 100%)",
                  }}
                >
                  <div className="text-2xl font-extrabold tracking-tight">
                    sagmetic
                  </div>
                  <div className="mt-1 text-xs font-medium text-white/90">
                    Production Core
                  </div>
                </div>
                <div className="mt-4 flex flex-1 flex-col justify-between">
                  <div>
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#71717A]">
                      Architecture
                    </div>
                    <h3 className="mt-1.5 text-sm font-extrabold leading-snug text-[#09090B] sm:text-base">
                      Zero-rework foundations built from day one
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#52525B]">
                      Typed APIs, multi-tenant Postgres schemas, and CI/CD
                      guardrails shipped before your first production user.
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-4 font-mono text-[10px] font-medium text-[#71717A]">
                    <span>48H BLUEPRINT</span>
                    <span>DAY 1</span>
                  </div>
                </div>
              </article>

              {/* Card 2: High-Frequency / Case Study */}
              <article className="group flex flex-col">
                <div className="relative flex h-40 flex-col justify-between overflow-hidden rounded-xl border border-[#E4E4E2] bg-[#09090B] p-5 text-white transition-transform duration-300 group-hover:-translate-y-1">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-40"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle at 80% 20%, rgba(220,38,38,0.6), transparent 60%)",
                    }}
                  />
                  <div className="relative flex items-center justify-between font-mono text-[10px] text-zinc-400">
                    <span>FINTECH CLUSTER</span>
                    <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-semibold text-emerald-400">
                      99.99% SLA
                    </span>
                  </div>
                  <div className="relative">
                    <div className="font-mono text-2xl font-extrabold text-white">
                      &lt;10ms
                    </div>
                    <div className="font-mono text-[10px] text-zinc-400">
                      Multi-region routing latency
                    </div>
                  </div>
                </div>
                <div className="mt-4 flex flex-1 flex-col justify-between">
                  <div>
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#71717A]">
                      Case Study
                    </div>
                    <h3 className="mt-1.5 text-sm font-extrabold leading-snug text-[#09090B] sm:text-base">
                      Trading &amp; FinTech systems at sub-10ms scale
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#52525B]">
                      Deterministic order routing, immutable audit trails, and
                      automated failover across regional cloud clusters.
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-4 font-mono text-[10px] font-medium text-[#71717A]">
                    <span>6 MIN READ</span>
                    <span>2026</span>
                  </div>
                </div>
              </article>

              {/* Card 3: Engineering / No Rewrite */}
              <article className="group flex flex-col">
                <div className="relative flex h-40 flex-col justify-between overflow-hidden rounded-xl border border-[#E4E4E2] bg-[#FAF9F7] p-5 transition-transform duration-300 group-hover:-translate-y-1">
                  <div className="flex items-center justify-between font-mono text-[10px] text-[#71717A]">
                    <span>HANDOVER READY</span>
                    <span className="rounded border border-red-200 bg-[#FEF2F2] px-2 py-0.5 font-semibold text-[#DC2626]">
                      100% IP
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between rounded-lg border border-[#E4E4E2] bg-white px-3 py-1.5 font-mono text-[10px] font-semibold text-[#09090B]">
                      <span>Next.js + NestJS</span>
                      <span className="text-emerald-600">PASS</span>
                    </div>
                    <div className="flex items-center justify-between rounded-lg border border-[#E4E4E2] bg-white px-3 py-1.5 font-mono text-[10px] font-semibold text-[#09090B]">
                      <span>OpenTelemetry + CI</span>
                      <span className="text-emerald-600">PASS</span>
                    </div>
                  </div>
                </div>
                <div className="mt-4 flex flex-1 flex-col justify-between">
                  <div>
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#71717A]">
                      Engineering
                    </div>
                    <h3 className="mt-1.5 text-sm font-extrabold leading-snug text-[#09090B] sm:text-base">
                      Why fast teams skip the v1-to-v2 rewrite
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#52525B]">
                      Modular services, clean documentation, and full Git
                      ownership so your internal team scales without friction.
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-4 font-mono text-[10px] font-medium text-[#71717A]">
                    <span>4 MIN READ</span>
                    <span>FULL IP</span>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06 — 3 LIGHT-BLUE REACT BITS SCROLLSTACK CARDS */}
      <section className="border-b border-[#E4E4E2] bg-white pt-16 pb-12 lg:pt-24 lg:pb-16">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
              WHY IT HOLDS UP
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Four engineering layers built to outlast launch
            </h2>
          </div>

          <ScrollStack
            useWindowScroll
            itemDistance={64}
            itemStackDistance={46}
            stackPosition="16%"
            itemScale={0.035}
            baseScale={0.92}
            dimAmount={0.06}
            holdDistance={140}
            smoothScroll={false}
          >
            {[
              {
                num: "01",
                tag: "ARCHITECTURE",
                title: "Clean modular TypeScript & APIs from day one",
                desc: "We establish strict schema contracts, domain boundaries, and typed Postgres queries before shipping features—so your codebase never turns into a fragile prototype.",
                points: [
                  "End-to-end type safety across UI & API",
                  "Zero N+1 query bottlenecks at scale",
                  "Readable modules your team can own",
                ],
              },
              {
                num: "02",
                tag: "SECURITY & RELIABILITY",
                title: "Audited auth, RBAC & automated regression gates",
                desc: "Enterprise buyers and compliance audits test every boundary. We bake in tenant isolation, secret hygiene, and automated Playwright/Vitest suites on every PR.",
                points: [
                  "Multi-tenant RBAC & session hardening",
                  "Senior engineer review on every merge",
                  "CI checks that block broken deploys",
                ],
              },
              {
                num: "03",
                tag: "PRODUCTION OWNERSHIP",
                title: "Observability, zero-downtime CI/CD & 100% IP",
                desc: "Launch is the starting line, not the finish. You get OpenTelemetry dashboards, clean runbooks, and full Git repository ownership with zero vendor lock-in.",
                points: [
                  "OpenTelemetry traces & latency alerts",
                  "Zero-downtime blue/green rollouts",
                  "100% Git & infrastructure ownership",
                ],
              },
              {
                num: "04",
                tag: "AI & SCALE READINESS",
                title: "Built-in evals, FinOps & seamless handover",
                desc: "As traffic and AI usage grow, you stay in control. Automated cost guardrails, model eval harnesses, and clear documentation let your internal team scale effortlessly.",
                points: [
                  "Automated LLM evals & prompt regression gates",
                  "Cloud FinOps & query cost optimization",
                  "Clean runbooks & internal team onboarding",
                ],
              },
            ].map((card) => (
              <ScrollStackItem
                key={card.num}
                itemClassName="!h-auto !min-h-[16rem] !border !border-blue-200 !bg-[#EFF6FF] !p-7 sm:!p-9"
              >
                <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex rounded-full border border-blue-200 bg-white px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-blue-700">
                        {card.num} &bull; {card.tag}
                      </span>
                    </div>
                    <h3 className="mt-3 text-2xl font-extrabold leading-snug tracking-tight text-[#0F172A] sm:text-3xl">
                      {card.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-700 sm:text-base">
                      {card.desc}
                    </p>
                  </div>

                  <div className="space-y-2 lg:col-span-5">
                    {card.points.map((pt) => (
                      <div
                        key={pt}
                        className="flex items-center gap-3 rounded-xl border border-blue-200/80 bg-white/95 px-4 py-2.5 text-xs font-semibold text-[#0F172A] sm:text-sm"
                      >
                        <span className="h-2 w-2 shrink-0 rounded-full bg-blue-600" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollStackItem>
            ))}
          </ScrollStack>
        </div>
      </section>

      {/* SECTION 05 — ANIMATED HORIZONTAL BENCHMARKS */}
      <section className="border-b border-[#E4E4E2] bg-[#F8F8F7] py-16 lg:py-20">
        <div
          ref={barsRef}
          className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]"
        >
          <div className="mb-10 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              MEASURED IMPACT
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Speed and reliability you can benchmark
            </h2>
          </div>

          <div className="space-y-2 rounded-2xl border border-[#E4E4E2] bg-white p-5 sm:p-7">
            {BENCHMARK_BARS.map((bar, idx) => (
              <div
                key={bar.label}
                className="group/bar grid grid-cols-1 items-center gap-3 rounded-xl px-3 py-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#FFF9F9] hover:shadow-[0_6px_18px_rgba(220,38,38,0.08)] sm:grid-cols-12"
              >
                <div className="text-xs font-semibold text-[var(--text-primary)] transition-colors duration-200 group-hover/bar:text-[var(--accent)] sm:col-span-4 sm:text-sm">
                  {bar.label}
                </div>
                <div className="sm:col-span-6">
                  <div className="h-7 w-full overflow-hidden rounded-lg bg-[#FEF2F2] ring-1 ring-inset ring-[#DC2626]/10 transition-all duration-300 group-hover/bar:ring-[#DC2626]/25">
                    <div
                      className="relative h-full overflow-hidden rounded-lg bg-[var(--accent)] transition-all duration-700 ease-out group-hover/bar:brightness-105 group-hover/bar:shadow-[0_0_18px_rgba(220,38,38,0.35)]"
                      style={{
                        width: barsVisible ? bar.width : "0%",
                        transitionDelay: `${idx * 90}ms`,
                      }}
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-full -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-out group-hover/bar:translate-x-[320%]"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute right-2 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-white/75 opacity-0 transition-all duration-300 group-hover/bar:scale-110 group-hover/bar:opacity-100"
                      />
                    </div>
                  </div>
                </div>
                <div className="flex sm:col-span-2 sm:justify-end">
                  <span className="inline-flex rounded-md px-2 py-0.5 font-mono text-xs font-bold text-[var(--text-primary)] transition-all duration-200 group-hover/bar:bg-[#FEF2F2] group-hover/bar:text-[var(--accent)]">
                    {bar.value}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 06 — INTERACTIVE WINDING TIMELINE */}
      <section className="border-b border-[#E4E4E2] bg-white py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-12 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              DELIVERY FLOW
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              From rough idea to production uptime
            </h2>
          </div>

          <div className="relative rounded-2xl border border-[#E4E4E2] bg-[#FAF9F7] p-6 sm:p-10">
            <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-5">
              {LIFECYCLE_MILESTONES.map((m) => (
                <div
                  key={m.step}
                  className="group/step relative flex min-h-[230px] flex-col justify-between overflow-hidden rounded-xl border border-[#E4E4E2] bg-white p-5 text-left transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E4E4E2] bg-[#F8F8F7] text-zinc-700 transition-all duration-300 group-hover/step:border-red-200 group-hover/step:bg-[var(--accent-soft)] group-hover/step:text-[var(--accent)]">
                      {m.icon}
                    </span>
                    <span className="font-mono text-[10px] font-semibold text-[var(--text-muted)] transition-colors duration-300 group-hover/step:text-[var(--accent)]">
                      {m.metric}
                    </span>
                  </div>

                  <div className="mt-auto pt-4">
                    <h3 className="text-lg font-extrabold leading-snug tracking-tight text-[var(--text-primary)] transition-all duration-300 group-hover/step:text-sm group-hover/step:text-[var(--accent)]">
                      {m.step}
                    </h3>

                    <p className="mt-2 max-h-0 translate-y-2 overflow-hidden text-xs leading-relaxed text-[var(--text-secondary)] opacity-0 transition-all duration-300 group-hover/step:max-h-32 group-hover/step:translate-y-0 group-hover/step:opacity-100">
                      {m.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 07 — INTERACTIVE WEB & APP LAUNCH LIST WITH LIVE PREVIEW (#web-builds) */}
      <section id="web-builds" className="border-b border-slate-200 bg-[#F2F6FB] py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600">
              WEB, SHOPIFY &amp; APP LAUNCHES
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Hover any launch to inspect the build
            </h2>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-slate-200/90 bg-white/85 p-6 shadow-xs backdrop-blur-xs sm:p-10 lg:grid-cols-12">
            {/* Left Interactive List */}
            <div className="space-y-1.5 lg:col-span-6">
              {WEB_APP_BUILDS.map((item, idx) => {
                const isActive = activeWebIdx === idx;
                return (
                  <button
                    key={item.name}
                    type="button"
                    onMouseEnter={() => setActiveWebIdx(idx)}
                    onClick={() => setActiveWebIdx(idx)}
                    className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left font-semibold transition-colors duration-150 ${
                      isActive
                        ? "bg-indigo-50 text-indigo-700 ring-1 ring-inset ring-indigo-200"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                  >
                    <span className="text-lg tracking-tight sm:text-xl">
                      {item.name}
                    </span>
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider">
                      {item.tag}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Live Preview Card (Deep Slate-Indigo Theme — Fixed Height to Prevent Jitter) */}
            <div className="lg:col-span-6">
              <div className="flex min-h-[320px] flex-col justify-between rounded-2xl border border-indigo-500/20 bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#1E1B4B] p-7 text-white shadow-lg lg:h-[330px]">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-indigo-300">
                      {activeWebBuild.tag}
                    </span>
                    <span className="font-mono text-xs font-bold text-teal-300">
                      {activeWebBuild.metric}
                    </span>
                  </div>

                  <h3 className="mt-6 text-3xl font-extrabold tracking-tight text-white">
                    {activeWebBuild.name}
                  </h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {activeWebBuild.desc}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                  <div className="flex flex-wrap gap-2">
                    {activeWebBuild.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded border border-white/15 bg-white/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-slate-200"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <Link
                    href="/contact?topic=portfolio"
                    className="font-mono text-xs font-semibold text-teal-300 hover:underline"
                  >
                    Build similar &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 08 — OWNED & OPERATED PLATFORMS (#platforms) */}
      <section id="platforms" className="border-b border-[#E4E4E2] bg-white py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              OWNED &amp; OPERATED
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Software we build and operate ourselves
            </h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)] sm:text-base">
              Internal SaaS, AI, and infrastructure products we own and run in
              production—keeping our engineering team sharp on real uptime.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#E4E4E2] bg-[#E4E4E2] sm:grid-cols-2 lg:grid-cols-4">
            {OWNED_PLATFORMS.map((p, idx) => (
              <div
                key={p.name}
                className="group relative flex flex-col justify-between overflow-hidden bg-white p-6 transition-all duration-300 ease-out hover:z-10 hover:bg-[#FFFDFC] hover:shadow-[inset_0_0_0_1px_rgba(220,38,38,0.28),0_12px_28px_rgba(9,9,11,0.06)]"
              >
                {/* Animated top red accent bar */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
                {/* Soft corner glow */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#DC2626]/10 opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100"
                />

                <div className="relative">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-base font-extrabold tracking-tight text-[var(--text-primary)] transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]">
                      {p.name}
                    </span>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-transparent bg-[#F8F8F7] font-mono text-xs text-[var(--text-muted)] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-red-200 group-hover:bg-[var(--accent)] group-hover:text-white group-hover:shadow-sm">
                      &#8599;
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)] transition-colors duration-200 group-hover:text-[var(--text-primary)]">
                    {p.desc}
                  </p>
                </div>

                <div className="relative mt-4 flex items-center justify-between pt-2 font-mono text-[10px] text-[var(--text-muted)]">
                  <span className="inline-flex items-center gap-1.5 opacity-60 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 transition-transform duration-300 group-hover:scale-125" />
                    <span className="uppercase tracking-wider">In Production</span>
                  </span>
                  <span className="translate-y-1 font-semibold text-[var(--accent)] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 09 — PARTNER FEEDBACK (CONTINUOUS RIGHT-TO-LEFT MARQUEE) */}
      <section className="overflow-hidden border-b border-[#E4E4E2] bg-[#F8F8F7] py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              PARTNER FEEDBACK
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              What technical leaders say after launch
            </h2>
          </div>
        </div>

        <div className="relative w-full overflow-hidden py-3">
          {/* Subtle edge fade masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#F8F8F7] to-transparent sm:w-24"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#F8F8F7] to-transparent sm:w-24"
          />

          <div className="feedback-marquee-track flex w-max items-stretch gap-6 px-4">
            {[...PARTNER_VOICES, ...PARTNER_VOICES].map((voice, idx) => (
              <figure
                key={`${voice.company}-${idx}`}
                className="group flex w-[320px] shrink-0 flex-col justify-between rounded-2xl border border-[#E4E4E2] bg-white p-6 text-left shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-md sm:w-[370px]"
              >
                <blockquote className="text-sm leading-relaxed text-[var(--text-primary)]">
                  &ldquo;{voice.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center justify-between border-t border-[#E4E4E2] pt-4">
                  <div>
                    <div className="text-xs font-bold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)]">
                      {voice.author}
                    </div>
                    <div className="font-mono text-[10.5px] text-[var(--text-muted)]">
                      {voice.company}
                    </div>
                  </div>
                  <span className="h-2 w-2 rounded-full bg-[#E4E4E2] transition-colors group-hover:bg-[var(--accent)]" />
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <BottomCtaSection
        bottomCta={{
          heading: "Building something similar? Tell us about it.",
          description:
            "A senior engineer replies within one business day—usually with architecture questions rather than a generic sales deck.",
          primaryCta: { label: "Start a Project", href: "/contact?topic=portfolio" },
          secondaryCta: { label: "Explore Engineering Services", href: "/services" },
        }}
      />
    </>
  );
}
