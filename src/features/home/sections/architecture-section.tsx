"use client";

import { useEffect, useRef, useState } from "react";

const clientItems = [
  "Web app (Next.js / React)",
  "Mobile (iOS · Android)",
  "Partner API (OAuth clients)",
  "Internal tools (Ops console)",
  "AI agents (MCP callers)",
];

export function ArchitectureSection() {
  const figureRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const figure = figureRef.current;
    if (!figure) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px 200px 0px", threshold: 0.2 },
    );

    observer.observe(figure);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="mx-auto mt-[150px] w-[calc(100%-48px)] max-w-[1160px] border-t border-[var(--tone-171b1d)] pb-[clamp(80px,11vw,160px)] dark:border-[var(--border-dark)] max-[560px]:mt-20 max-[560px]:w-[calc(100%-32px)]"
    >
      <div className="grid grid-cols-12 pt-[14px] max-[760px]:block">
        <div className="col-span-3 px-[14px] pt-2 max-[760px]:px-0">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent)] text-white shadow-sm">
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <p className="mt-4 mb-0 font-mono text-xs font-bold tracking-[.08em] text-[var(--text-primary)] uppercase dark:text-white">System Design &amp; Architecture</p>
          <p className="mt-1 mb-0 font-mono text-[11px] font-medium tracking-[.08em] text-[var(--text-secondary)] uppercase dark:text-zinc-300 max-[560px]:text-[9px]">Behind every great product</p>
        </div>
        <div className="col-span-9 px-[14px] max-[760px]:mt-6 max-[760px]:px-0">
          <h2 className="m-0 max-w-[850px] text-[clamp(42px,5vw,68px)] leading-[.98] font-medium tracking-[-.058em] text-[var(--text-heading)] dark:text-[var(--text-light)] max-[560px]:text-[35px]">
            Behind every great product is a well-built system
          </h2>
          <p className="mt-6 mb-0 max-w-[700px] text-[clamp(16px,1.8vw,22px)] leading-[1.42] tracking-[-.015em] text-[var(--text-body)] dark:text-[var(--text-muted-light)] max-[560px]:mt-4 max-[560px]:text-[14px] max-[560px]:leading-[1.5]">
            A successful digital product takes more than a great interface. It needs reliable applications, connected services, organized data and infrastructure that work together.
          </p>
          <p className="mt-4 mb-0 max-w-[700px] text-[clamp(14px,1.35vw,17px)] leading-[1.5] text-[var(--text-muted)] dark:text-[var(--text-muted-light)] max-[560px]:text-[13px]">
            Sagmetic brings these components together through thoughtful software architecture, seamless integrations and scalable technology solutions built around your business requirements.
          </p>
        </div>
      </div>

      <figure
        ref={figureRef}
        className={`architecture-figure mt-[clamp(40px,5vw,72px)] mb-0 border border-[var(--tone-171b1d)] bg-white dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] ${isVisible ? "is-visible" : ""}`}
      >
        <div className="flex items-center justify-between border-b border-[var(--tone-171b1d)] px-[14px] py-[10px] font-mono text-[9px] font-medium tracking-[.12em] text-[var(--text-muted)] uppercase dark:border-[var(--border-dark)] dark:text-[var(--text-muted-light)]">
          <span>Reference architecture</span>
          <span>Rev. 2026.Q4</span>
        </div>

        <div className="hidden p-[28px_28px_8px] min-[760px]:block">
          <style>{`
            .architecture-figure .architecture-line,
            .architecture-figure .architecture-box,
            .architecture-figure .architecture-edge {
              stroke-dasharray: 1;
              stroke-dashoffset: 1;
            }
            .architecture-figure .architecture-box,
            .architecture-figure .architecture-edge {
            fill-opacity: 0;
            }
            .architecture-figure .architecture-name,
            .architecture-figure .architecture-detail,
            .architecture-figure .architecture-label,
            .architecture-figure rect[x="262"],
            .architecture-figure rect[x="487"],
            .architecture-figure rect[x="852"] {
            opacity: 0;
            }
            .architecture-figure.is-visible .architecture-line {
            animation: architectureLine 1.5s ease-out forwards;
            }
            .architecture-figure.is-visible .architecture-box,
            .architecture-figure.is-visible .architecture-edge {
            animation: architectureDraw .45s ease-out forwards;
            }
            .architecture-figure.is-visible .architecture-name,
            .architecture-figure.is-visible .architecture-detail,
            .architecture-figure.is-visible .architecture-label {
            animation: architectureTextIn .35s ease-out forwards;
            }
            .architecture-figure.is-visible .architecture-client .architecture-box { animation-delay: .1s; }
            .architecture-figure.is-visible .architecture-client .architecture-name,
            .architecture-figure.is-visible .architecture-client .architecture-detail { animation-delay: .2s; }
            .architecture-figure.is-visible .architecture-gateway .architecture-edge { animation-delay: .4s; }
            .architecture-figure.is-visible .architecture-gateway .architecture-name,
            .architecture-figure.is-visible .architecture-gateway .architecture-detail { animation-delay: .55s; }
            .architecture-figure.is-visible .architecture-service .architecture-box { animation-delay: .75s; }
            .architecture-figure.is-visible .architecture-service .architecture-name,
            .architecture-figure.is-visible .architecture-service .architecture-detail { animation-delay: .9s; }
            .architecture-figure.is-visible .architecture-state .architecture-box { animation-delay: 1.1s; }
            .architecture-figure.is-visible .architecture-state .architecture-name,
            .architecture-figure.is-visible .architecture-state .architecture-detail { animation-delay: 1.25s; }
            .architecture-figure.is-visible .architecture-platform .architecture-box,
            .architecture-figure.is-visible .architecture-platform .architecture-line { animation-delay: 1.5s; }
            .architecture-figure.is-visible .architecture-platform .architecture-line { animation-duration: .6s; }
            .architecture-figure.is-visible .architecture-platform .architecture-name,
            .architecture-figure.is-visible .architecture-platform .architecture-detail,
            .architecture-figure.is-visible .architecture-platform .architecture-label { animation-delay: 1.65s; }
            .architecture-figure.is-visible .architecture-platform .architecture-label {
            animation: architectureTextIn .25s ease-out 1.65s forwards;
            }
            .architecture-figure.is-visible rect[x="262"] { animation: architectureTextIn .2s ease-out .45s forwards; }
            .architecture-figure.is-visible rect[x="487"] { animation: architectureTextIn .2s ease-out .825s forwards; }
            .architecture-figure.is-visible rect[x="852"] { animation: architectureTextIn .2s ease-out 1.175s forwards; }
            .architecture-figure .architecture-mobile-layer {
            opacity: 0;
            }
            .architecture-figure.is-visible .architecture-mobile-layer {
            animation: architectureTextIn .45s ease-out forwards;
            }
            .architecture-figure.is-visible .architecture-mobile-layer:nth-child(2) { animation-delay: .12s; }
            .architecture-figure.is-visible .architecture-mobile-layer:nth-child(3) { animation-delay: .24s; }
            .architecture-figure.is-visible .architecture-mobile-layer:nth-child(4) { animation-delay: .36s; }
            .architecture-figure.is-visible .architecture-mobile-layer:nth-child(5) { animation-delay: .48s; }
            @keyframes architectureLine {
            to { stroke-dashoffset: 0; }
            }
            @keyframes architectureDraw {
            to { stroke-dashoffset: 0; fill-opacity: 1; }
            }
            @keyframes architectureTextIn {
            from { opacity: 0; transform: translateY(4px); }
            to { opacity: 1; transform: translateY(0); }
            }
            @media (prefers-reduced-motion: reduce) {
            .architecture-figure .architecture-line,
            .architecture-figure .architecture-box,
            .architecture-figure .architecture-edge,
            .architecture-figure .architecture-name,
            .architecture-figure .architecture-detail,
            .architecture-figure .architecture-label,
            .architecture-figure rect[x="262"],
            .architecture-figure rect[x="487"],
              .architecture-figure rect[x="852"],
            .architecture-figure .architecture-mobile-layer {
                animation: none !important;
                opacity: 1 !important;
                stroke-dashoffset: 0;
              fill-opacity: 1;
              }
            }
          `}</style>
          <svg
            className="block h-auto w-full"
            viewBox="0 0 1200 560"
            role="img"
            aria-label="Reference architecture showing clients, gateway, application services, data stores, and platform services"
          >
            <style>{`
              .architecture-line { fill: none; stroke: var(--border-dark, #394245); stroke-width: 1; vector-effect: non-scaling-stroke; }
              .architecture-box { fill: var(--surface-hover, #f4f4f1); stroke: var(--tone-171b1d, #171b1d); stroke-width: 1; vector-effect: non-scaling-stroke; }
              .architecture-edge { fill: #f4f4f1; stroke: var(--tone-4942c9, #4942c9); stroke-width: 1.2; vector-effect: non-scaling-stroke; }
              .architecture-name { fill: var(--text-primary, #16191b); font-family: ui-sans-serif, system-ui, sans-serif; font-size: 15px; font-weight: 600; }
              .architecture-detail { fill: var(--text-muted, #737a7c); font-family: var(--font-ibm-plex-mono), ui-monospace, monospace; font-size: 11px; }
              .architecture-label { fill: var(--text-muted, #737a7c); font-family: var(--font-ibm-plex-mono), ui-monospace, monospace; font-size: 9px; font-weight: 600; letter-spacing: 1.4px; }
            `}</style>

            <path className="architecture-line" pathLength="1" d="M0 22V30M0 26H230M230 22V30M300 22V30M300 26H450M450 22V30M530 22V30M530 26H810M810 22V30M900 22V30M900 26H1200M1200 22V30" />
            <text className="architecture-label" x="0" y="14">CLIENTS</text>
            <text className="architecture-label" x="300" y="14">EDGE</text>
            <text className="architecture-label" x="530" y="14">APPLICATION SERVICES</text>
            <text className="architecture-label" x="900" y="14">STATE</text>

            <path className="architecture-line" pathLength="1" d="M230 68H265M230 140H265M230 212H265M230 284H265M230 356H265M265 68V356M265 212H300M450 212H490M490 104V320M490 104H530M490 176H530M490 248H530M490 320H530M810 104H855M810 176H855M810 248H855M810 320H855M855 68V356M855 68H900M855 140H900M855 212H900M855 284H900M855 356H900" />
            <rect x="262" y="209" width="6" height="6" fill="#aaa6ff" />
            <rect x="487" y="209" width="6" height="6" fill="#aaa6ff" />
            <rect x="852" y="209" width="6" height="6" fill="#aaa6ff" />

            {[
              [0, 40, "Web app", "Next.js / React"],
              [0, 112, "Mobile", "iOS · Android"],
              [0, 184, "Partner API", "OAuth clients"],
              [0, 256, "Internal tools", "Ops console"],
              [0, 328, "AI agents", "MCP callers"],
            ].map(([x, y, name, detail]) => (
              <g className="architecture-client" key={String(name)}>
                <rect className="architecture-box" pathLength="1" x={Number(x)} y={Number(y)} width="230" height="56" />
                <text className="architecture-name" x="14" y={Number(y) + 24}>{name}</text>
                <text className="architecture-detail" x="14" y={Number(y) + 42}>{detail}</text>
              </g>
            ))}

            <g className="architecture-gateway">
              <rect className="architecture-edge" pathLength="1" x="300" y="130" width="150" height="164" />
              <text className="architecture-name" x="314" y="154">Gateway</text>
              <text className="architecture-detail" x="314" y="172">Auth / rate limit</text>
              <text className="architecture-detail" x="314" y="246">TLS · WAF · CDN</text>
            </g>

            {[
              [76, "Domain API", "Business rules"],
              [148, "Workflow engine", "Jobs · retries · queues"],
              [220, "Integration layer", "CRM · ERP · billing"],
              [292, "AI services", "RAG · agents · eval"],
            ].map(([y, name, detail]) => (
              <g className="architecture-service" key={String(name)}>
                <rect className="architecture-box" pathLength="1" x="530" y={Number(y)} width="280" height="56" />
                <text className="architecture-name" x="544" y={Number(y) + 24}>{name}</text>
                <text className="architecture-detail" x="544" y={Number(y) + 42}>{detail}</text>
              </g>
            ))}

            {[
              [40, "Postgres", "System of record"],
              [112, "Object store", "Files · exports"],
              [184, "Cache / queue", "Redis · SQS"],
              [256, "Vector index", "pgvector"],
              [328, "Warehouse", "Reporting"],
            ].map(([y, name, detail]) => (
              <g className="architecture-state" key={String(name)}>
                <rect className="architecture-box" pathLength="1" x="900" y={Number(y)} width="300" height="56" />
                <text className="architecture-name" x="914" y={Number(y) + 24}>{name}</text>
                <text className="architecture-detail" x="914" y={Number(y) + 42}>{detail}</text>
              </g>
            ))}

            <text className="architecture-detail" x="670" y="366" textAnchor="middle">typed contracts · versioned · tested</text>
            <g className="architecture-platform">
              <text className="architecture-label" x="0" y="428">PLATFORM — SHIPPED WITH EVERY BUILD</text>
              <rect className="architecture-box" pathLength="1" x="0" y="440" width="1200" height="72" />
              <path className="architecture-line" pathLength="1" d="M300 440V512M600 440V512M900 440V512" />
              <text className="architecture-name" x="14" y="472">CI/CD</text>
              <text className="architecture-detail" x="14" y="492">Test → build → deploy</text>
              <text className="architecture-name" x="314" y="472">Observability</text>
              <text className="architecture-detail" x="314" y="492">Logs · traces · alerts</text>
              <text className="architecture-name" x="614" y="472">Infra as code</text>
              <text className="architecture-detail" x="614" y="492">Terraform</text>
              <text className="architecture-name" x="914" y="472">Security</text>
              <text className="architecture-detail" x="914" y="492">SSO · RBAC · audit</text>
            </g>
          </svg>
        </div>

        <div className="block min-[760px]:hidden">
          {[
            ["CLIENTS", clientItems.join(", ")],
            ["EDGE", "Gateway (Auth · rate limit, TLS · WAF · CDN)"],
            ["APPLICATION SERVICES", "Domain API (Business rules), Workflow engine (Jobs · retries · queues), Integration layer (CRM · ERP · billing), AI services (RAG · agents · eval). Typed contracts · versioned · tested"],
            ["STATE", "Postgres (System of record), Object store (Files · exports), Cache / queue (Redis · SQS), Vector index (pgvector), Warehouse (Reporting)"],
            ["PLATFORM — SHIPPED WITH EVERY BUILD", "CI/CD (Test → build → deploy), Observability (Logs · traces · alerts), Infra as code (Terraform), Security (SSO · RBAC · audit)"],
          ].map(([label, content], index) => (
            <div className={`architecture-mobile-layer grid grid-cols-[105px_1fr] gap-[12px] border-b border-[var(--border-light)] px-[12px] py-[14px] last:border-b-0 dark:border-[var(--border-dark)] ${index === 1 ? "bg-[var(--surface-hover)] dark:bg-[var(--surface-raised-dark)]" : ""}`} key={label}>
              <span className="font-mono text-[8px] font-medium tracking-[.08em] text-[var(--text-muted)]">{label}</span>
              <span className="text-[10px] leading-[1.55] text-[var(--text-primary)] dark:text-[var(--text-light)]">{content}</span>
            </div>
          ))}
        </div>

        <figcaption className="border-t border-[var(--tone-171b1d)] px-[14px] py-[12px] text-[10px] leading-[1.5] text-[var(--text-muted)] dark:border-[var(--border-dark)] dark:text-[var(--text-muted-light)]">
          A reference build. Every box is something we scope, staff and hand over — the platform row ships with every engagement rather than arriving as a change order.
        </figcaption>
      </figure>
    </section>
  );
}
