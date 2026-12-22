import Image from "next/image";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { ServicePageData } from "@/components/services/service-page.types";
import { AiHeroSection } from "./ai-hero-section";
import { AiPlatformBento } from "./ai-platform-bento";

const METRICS: ServicePageData["stats"] = [
  {
    value: "6–10 wks",
    label: "Typical Production Build",
    note: "From setup to live deployment",
  },
  {
    value: "29%",
    label: "Lower Inference Cost",
    note: "Semantic caching & routing",
  },
  {
    value: "<115ms",
    label: "P95 Streaming Latency",
    note: "Low-latency global retrieval",
  },
  {
    value: "99.4%",
    label: "Accuracy & Safety",
    note: "Continuous eval coverage",
  },
];

const STACK_ICONS = [
  { name: "GitHub", src: "/icons-svg/github.svg" },
  { name: "AWS", src: "/icons-svg/aws.svg" },
  { name: "Docker", src: "/icons-svg/docker.svg" },
  { name: "Kubernetes", src: "/icons-svg/kubernetes.svg" },
  { name: "Python", src: "/icons-svg/python.svg" },
  { name: "TypeScript", src: "/icons-svg/typescript.svg" },
  { name: "React", src: "/icons-svg/react.svg" },
  { name: "Next.js", src: "/icons-svg/nextjs.svg" },
  { name: "Node.js", src: "/icons-svg/nodejs.svg" },
  { name: "PostgreSQL", src: "/icons-svg/postgresql.svg" },
  { name: "Google Cloud", src: "/icons-svg/google-cloud.svg" },
  { name: "Azure", src: "/icons-svg/azure.svg" },
  { name: "Tailwind CSS", src: "/icons-svg/tailwindcss.svg" },
  { name: "GraphQL", src: "/icons-svg/graphql.svg" },
  { name: "Redis", src: "/icons-svg/redis.svg" },
  { name: "Terraform", src: "/icons-svg/terraform.svg" },
];

export function AiPageSections() {
  return (
    <>
      {/* 1. Hero */}
      <AiHeroSection />

      {/* 3. The numbers that define our success */}
      <ServiceStatsBar stats={METRICS} />

      {/* Real-time Compute (placed before Platform Orchestration) */}
      <section className="border-t border-[var(--border-light)] bg-white py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-14">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mx-auto max-w-[600px] text-center">
            <span className="inline-block rounded-full border border-[color-mix(in_srgb,var(--accent)_25%,transparent)] bg-white px-3 py-0.5 font-mono text-[9.5px] font-semibold tracking-[.12em] text-[var(--accent)] uppercase dark:bg-[var(--surface-raised-dark)]">
              GLOBAL EDGE NETWORK
            </span>
            <h2 className="mt-3 mb-2 font-sans text-[clamp(28px,3.2vw,40px)] font-bold leading-[1.12] tracking-[-.03em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              Real-time Compute
            </h2>
            <p className="m-0 text-[14px] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              Low-latency edge routing and regional inference endpoints close to your users.
            </p>
          </div>

          <div className="mx-auto mt-8 max-w-[780px]">
            <Image
              src="/ai-devlopment/edge-network.webp"
              alt="Global Edge Compute Network"
              width={1100}
              height={680}
              className="h-auto w-full object-contain mix-blend-multiply dark:mix-blend-normal"
            />
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              { value: "100ms", label: "Edge Latency" },
              { value: "19+", label: "Global Regions" },
              { value: "Multi-Cloud", label: "AWS · GCP · Azure" },
              { value: "99.98%", label: "Global Network SLA" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-[var(--border-light)] bg-[var(--surface-hover)]/45 p-4 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]"
              >
                <div className="font-sans text-[22px] font-bold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                  {item.value}
                </div>
                <div className="mt-0.5 text-[11.5px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How our platform orchestrates your AI workflows */}
      <AiPlatformBento />

      {/* Works with Your Entire Stack */}
      <section className="border-t border-[var(--border-light)] bg-[var(--surface-hover)]/35 py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-14">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mx-auto max-w-[600px] text-center">
            <span className="inline-block rounded-full border border-[color-mix(in_srgb,var(--accent)_25%,transparent)] bg-white px-3 py-0.5 font-mono text-[9.5px] font-semibold tracking-[.12em] text-[var(--accent)] uppercase dark:bg-[var(--surface-raised-dark)]">
              INTEGRATIONS
            </span>
            <h2 className="mt-3 mb-2 font-sans text-[clamp(28px,3.2vw,40px)] font-bold leading-[1.12] tracking-[-.03em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              Works with Your Entire Stack
            </h2>
            <p className="m-0 text-[14px] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              Built directly into your existing cloud, database, and CI/CD ecosystem.
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-[880px] grid-cols-4 gap-3 sm:grid-cols-8">
            {STACK_ICONS.map((icon) => (
              <div
                key={icon.name}
                title={icon.name}
                className="flex aspect-square items-center justify-center rounded-xl border border-[var(--border-light)] bg-white p-3.5 shadow-2xs transition-transform hover:-translate-y-0.5 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]"
              >
                <Image
                  src={icon.src}
                  alt={icon.name}
                  width={28}
                  height={28}
                  className="h-7 w-7 object-contain opacity-80"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Ready to transform your enterprise with AI agents? */}
      <BottomCtaSection
        bottomCta={{
          heading: "Ready to transform your enterprise with AI agents?",
          description:
            "Deploy autonomous workflows that actually solve business problems — resilient, stateful, and production-ready.",
          primaryCta: { label: "Scope an AI Build", href: "/contact?topic=ai" },
          secondaryCta: { label: "Schedule a Consultation", href: "/contact" },
        }}
      />
    </>
  );
}
