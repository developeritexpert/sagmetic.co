"use client";

import Link from "next/link";
import {
  siAndroid,
  siAnthropic,
  siAngular,
  siApple,
  siDatabricks,
  siDeepseek,
  siDotnet,
  siFlutter,
  siGo,
  siGooglecloud,
  siGooglegemini,
  siJavascript,
  siKubernetes,
  siLaravel,
  siMeta,
  siMistralai,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siPhp,
  siPostgresql,
  siPython,
  siPytorch,
  siQwen,
  siReact,
  siRedis,
  siSupabase,
  siTensorflow,
  siVuedotjs,
  type SimpleIcon,
} from "simple-icons";
import { useEffect, useState, type ReactNode } from "react";
import {
  aiMenuGroups,
  menuGroups,
  pageHref,
  servicesMenuGroups,
  technologyMenuColumns,
} from "@/lib/navigation/site-navigation";

type MenuName = keyof typeof menuGroups | "Services" | "AI Development" | "Technologies";

const megaMenuMeta: Record<
  keyof typeof menuGroups,
  {
    eyebrow: string;
    title: string;
    body: string;
    ctaLabel: string;
    ctaHref: string;
    footerLinks?: { label: string; href: string }[];
  }
> = {
  Industries: {
    eyebrow: "DOMAIN FIRST",
    title: "We learn your workflow before we model it",
    body: "Regulated, operational, or high-volume — the constraints belong in the schema, not in a training doc.",
    ctaLabel: "Talk about your domain",
    ctaHref: "/contact?topic=domain",
  },
  About: {
    eyebrow: "REAL CONVERSATIONS",
    title: "Talk with a technical lead",
    body: "No SDR, no discovery gauntlet. The person on the call is the one who scopes the build.",
    ctaLabel: "Request a call",
    ctaHref: "/contact",
    footerLinks: [
      { label: "OPEN THE COST CALCULATOR", href: "/software-cost-calculator" },
      { label: "ENGINEERING BLOG", href: "/engineering-blog" },
      { label: "TALK TO AN ENGINEER", href: "/contact" },
    ],
  },
};

function MegaMenu({ name }: { name: keyof typeof menuGroups }) {
  const meta = megaMenuMeta[name];

  return (
    <div className="fixed left-0 right-0 top-[60px] z-40 hidden border-b border-[var(--border-light)] bg-white/[.98] bg-[linear-gradient(to_right,var(--grid-line-strong)_1px,transparent_1px)] bg-[length:12.5%_100%] px-[max(6vw,calc((100vw-1160px)/2))] pt-7 pb-5 shadow-[0_16px_28px_var(--shadow-menu)] group-hover/nav:block group-focus-within/nav:block dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] dark:bg-none max-[760px]:top-[96px] max-[760px]:max-h-[calc(100vh-110px)] max-[760px]:overflow-y-auto max-[760px]:bg-white max-[760px]:px-[6vw] max-[760px]:py-6 dark:max-[760px]:bg-[var(--surface-dark)]">
      <div className="mx-auto grid max-w-[1160px] grid-cols-[1fr_1fr_1fr_.86fr] gap-x-8 max-[900px]:grid-cols-3 max-[760px]:grid-cols-2 max-[760px]:gap-x-5 max-[760px]:gap-y-[26px]">
        {menuGroups[name].map((group) => (
          <div className="flex flex-col items-start gap-[10px]" key={group.heading}>
            <h2 className="mb-1.5 font-mono text-[9px] font-bold tracking-[.16em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
              {group.heading}
            </h2>
            {group.links.map((label) => (
              <a
                className="group/item inline-flex items-center gap-2 text-[11px] leading-[1.4] text-[var(--text-primary)] transition-colors hover:text-[var(--accent)] dark:text-[var(--text-light)]"
                href={pageHref(label)}
                key={label}
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--border-light)] transition-colors group-hover/item:bg-[var(--accent)]" aria-hidden="true" />
                <span>{label}</span>
              </a>
            ))}
          </div>
        ))}

        {/* Right Callout Card */}
        <div className="flex flex-col justify-between rounded-xl border border-[var(--border-light)] bg-[#F8F8F7] p-5 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] max-[900px]:col-span-3 max-[900px]:mt-4 max-[760px]:col-span-2">
          <div>
            <div className="font-mono text-[9px] font-semibold tracking-[.16em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
              {meta.eyebrow}
            </div>
            <div className="mt-2 text-[14px] font-bold leading-snug text-[var(--text-primary)] dark:text-white">
              {meta.title}
            </div>
            <p className="mt-2 text-[11px] leading-[1.55] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
              {meta.body}
            </p>
          </div>
          <a
            href={meta.ctaHref}
            className="mt-5 inline-flex w-fit items-center gap-2 rounded-[6px] border border-[var(--border-light)] bg-white px-3.5 py-2 text-[11px] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] dark:text-white"
          >
            <span>{meta.ctaLabel}</span>
            <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>

      {meta.footerLinks ? (
        <div className="mx-auto mt-7 flex max-w-[1160px] flex-wrap items-center gap-x-8 gap-y-2 border-t border-[var(--border-light)] pt-4 font-mono text-[9.5px] font-semibold tracking-[.1em] text-[var(--text-muted)] dark:border-[var(--border-dark)] dark:text-[var(--text-muted-light)]">
          {meta.footerLinks.map((f) => (
            <a
              key={f.label}
              href={f.href}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent)]"
            >
              <span>{f.label}</span>
              <span aria-hidden="true">&rarr;</span>
            </a>
          ))}
        </div>
      ) : (
        <Link className="mx-auto mt-7 flex max-w-[1160px] items-center justify-between border-t border-[var(--border-light)] pt-4 text-[10px] text-[var(--text-muted)] dark:border-[var(--border-dark)] dark:text-[var(--text-muted-light)]" href="/contact">
          <span>Bring us the problem, not the spec</span>
          <b className="font-semibold text-[var(--text-primary)] dark:text-white">Talk to an engineer <i className="ml-2 text-sm text-[var(--accent)] not-italic">↗</i></b>
        </Link>
      )}
    </div>
  );
}

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return diagonal ? (
    <svg aria-hidden="true" className="h-3 w-3" viewBox="0 0 16 16" fill="none">
      <path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
    </svg>
  ) : (
    <svg aria-hidden="true" className="h-3 w-3" viewBox="0 0 16 16" fill="none">
      <path d="M2.5 8h10m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" strokeLinejoin="miter" />
    </svg>
  );
}

const serviceIconShapes: Record<string, ReactNode> = {
  code: <><path d="m7 6-4 6 4 6M17 6l4 6-4 6M14 4l-4 16" /></>,
  browser: <><rect x="3" y="4" width="18" height="16" rx="1" /><path d="M3 8h18M6 6h.01M9 6h.01" /></>,
  mobile: <><rect x="7" y="2.5" width="10" height="19" rx="1.5" /><path d="M10 5h4M11 18.5h2" /></>,
  apps: <><rect x="4" y="4" width="6" height="6" rx=".5" /><rect x="14" y="4" width="6" height="6" rx=".5" /><rect x="4" y="14" width="6" height="6" rx=".5" /><rect x="14" y="14" width="6" height="6" rx=".5" /></>,
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 16l9 5 9-5" /></>,
  launch: <><path d="M12 20c4-2 6-6 6-12-6 0-10 2-12 6l6 6Z" /><path d="m9 15-4 1-2 4 5-1M14 9h.01M7 18l-2 2" /></>,
  building: <><path d="M4 21V4l8-2v19M12 8h8v13M2 21h20M7 7h2M7 11h2M7 15h2M15 12h2M15 16h2" /></>,
  link: <><path d="M9.5 14.5 14.5 9.5" /><path d="M7.5 16.5H6a4 4 0 0 1 0-8h4M16.5 7.5H18a4 4 0 0 1 0 8h-4" /></>,
  cloud: <><path d="M6 18h12a4 4 0 0 0 .5-8A6.5 6.5 0 0 0 6 9a4.5 4.5 0 0 0 0 9Z" /><path d="m9 14 3 3 3-3M12 17v-6" /></>,
  check: <><path d="M5 3h14v18H5zM8 8l1.5 1.5L12 7M14 9h2M8 14l1.5 1.5L12 13M14 15h2" /></>,
  refresh: <><path d="M20 7v5h-5M4 17v-5h5" /><path d="M5.5 9A7 7 0 0 1 18 6l2 2M4 16l2 2a7 7 0 0 0 12.5-3" /></>,
  shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
  database: <><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></>,
  cursor: <><path d="m5 3 14 10-7 1-3 7L5 3Z" /><path d="m12 14 5 6" /></>,
  compass: <><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" /></>,
  person: <><circle cx="12" cy="7" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
  team: <><circle cx="9" cy="8" r="3" /><path d="M3 20a6 6 0 0 1 12 0M16 5a3 3 0 0 1 0 6M17 14a5 5 0 0 1 4 5" /></>,
  tag: <><path d="M3 12V4h8l10 10-7 7L3 12Z" /><circle cx="8" cy="8" r="1" /></>,
  blueprint: <><path d="M4 3h12l4 4v14H4zM16 3v5h4M8 12h8M8 16h8M8 8h2" /></>,
  checklist: <><path d="M13 4h7v17H4V4h3M9 4h4v3H9zM8 12l1.5 1.5L12 11M14 13h3M8 17l1.5 1.5L12 16M14 18h3" /></>,
};

function ServiceIcon({ name }: { name: string }) {
  return (
    <span className="grid h-5 w-5 shrink-0 place-items-center text-[var(--text-muted)] transition-colors group-hover/service:text-[var(--accent)] dark:text-[var(--text-muted-light)]" aria-hidden="true">
      <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        {serviceIconShapes[name]}
      </svg>
    </span>
  );
}

function ServicesMenu() {
  return (
    <div className="fixed left-0 right-0 top-[60px] z-40 hidden border-b border-[var(--border-light)] bg-white/[.98] bg-[linear-gradient(to_right,var(--grid-line-strong)_1px,transparent_1px)] bg-[length:8.333%_100%] px-[max(6vw,calc((100vw-1160px)/2))] pt-7 pb-5 shadow-[0_16px_28px_var(--shadow-menu)] group-hover/nav:block group-focus-within/nav:block dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] dark:bg-none max-[760px]:top-[96px] max-[760px]:max-h-[calc(100vh-110px)] max-[760px]:overflow-y-auto max-[760px]:px-[6vw] max-[760px]:py-6">
      <div className="mx-auto grid max-w-[1160px] grid-cols-[1fr_1fr_1fr_.86fr] gap-x-7 max-[900px]:grid-cols-3 max-[760px]:grid-cols-2 max-[760px]:gap-x-5 max-[760px]:gap-y-7">
        {servicesMenuGroups.map((group) => (
          <section className="flex flex-col items-start gap-[8px]" key={group.heading}>
            <h2 className="mb-2 font-mono text-[9px] font-semibold tracking-[.15em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]"> 
              {group.heading}
            </h2>
            {group.links.map(([label, description, icon]) => (
              <a className="group/service grid grid-cols-[20px_1fr] items-start gap-x-[9px] text-left" href={pageHref(label)} key={label}>
                <ServiceIcon name={icon} />
                <span className="pt-px text-[10px] leading-[1.25] font-semibold tracking-[-.01em] text-[var(--text-primary)] transition-colors group-hover/service:text-[var(--accent)] dark:text-[var(--text-light)]">
                  {label}
                </span>
                <span className="col-start-2 mt-0.5 text-[9px] leading-[1.3] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                  {description}
                </span>
              </a>
            ))}
          </section>
        ))}

        <aside className="flex flex-col items-start border border-[var(--border-light)] bg-[var(--surface-hover)]/70 p-[17px] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] max-[900px]:col-span-3 max-[900px]:grid max-[900px]:grid-cols-[1fr_auto] max-[900px]:items-center max-[760px]:col-span-2 max-[760px]:grid-cols-1 max-[760px]:items-start">
          <span className="mb-3 font-mono text-[8px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase max-[900px]:mb-1">Start here</span>
          <h2 className="mb-2 text-[17px] leading-[1.15] font-semibold tracking-[-.035em] text-[var(--text-primary)] dark:text-[var(--text-light)] max-[900px]:mb-1">Scope a build in one call</h2>
          <p className="mb-4 text-[10px] leading-[1.5] text-[var(--text-muted)] dark:text-[var(--text-muted-light)] max-[900px]:mb-0 max-[900px]:max-w-[460px]">
            Bring a spec, a wireframe, or a paragraph. You leave with an architecture, a timeline, and a number.
          </p>
          <Link className="inline-flex min-h-[34px] items-center justify-between gap-5 bg-[var(--accent)] px-3 text-[9px] font-semibold tracking-[.04em] text-white uppercase transition-colors hover:bg-[var(--accent-hover)] max-[900px]:row-span-3 max-[900px]:row-start-1 max-[900px]:col-start-2" href="/contact?topic=callback">
            Request a scoping call <ArrowIcon diagonal />
          </Link>
        </aside>
      </div>

      <nav className="mx-auto mt-6 flex max-w-[1160px] items-center justify-between border-t border-[var(--border-light)] pt-4 dark:border-[var(--border-dark)] max-[760px]:mt-5 max-[760px]:flex-wrap max-[760px]:gap-x-5 max-[760px]:gap-y-3" aria-label="Service links">
        <Link className="inline-flex items-center gap-2 text-[9px] font-semibold text-[var(--text-muted)] transition-colors hover:text-[var(--accent)] dark:text-[var(--text-muted-light)]" href="/services">All software development services <ArrowIcon /></Link>
        <Link className="inline-flex items-center gap-2 text-[9px] font-semibold text-[var(--text-muted)] transition-colors hover:text-[var(--accent)] dark:text-[var(--text-muted-light)]" href="/software-cost-calculator">How we price work <ArrowIcon /></Link>
        <Link className="inline-flex items-center gap-2 text-[9px] font-semibold text-[var(--text-muted)] transition-colors hover:text-[var(--accent)] dark:text-[var(--text-muted-light)]" href="/contact">Talk to an engineer <ArrowIcon /></Link>
      </nav>
    </div>
  );
}

function AIMegaMenu() {
  return (
    <div
      aria-label="AI Development menu"
      className="fixed top-[60px] right-0 left-0 z-40 hidden max-h-[calc(100vh-60px)] overflow-y-auto border-b border-[var(--border-light)] bg-white/[.98] bg-[linear-gradient(to_right,var(--grid-line-strong)_1px,transparent_1px)] bg-[length:8.333%_100%] px-[max(6vw,calc((100vw-1160px)/2))] pt-7 pb-5 shadow-[0_16px_28px_var(--shadow-menu)] group-hover/nav:block group-focus-within/nav:block dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] dark:bg-none max-[760px]:top-[96px] max-[760px]:max-h-[calc(100vh-110px)] max-[760px]:px-[6vw] max-[760px]:py-6"
      role="region"
    >
      <div className="mx-auto grid max-w-[1160px] grid-cols-[1fr_1fr_1fr_.86fr] gap-x-7 max-[900px]:grid-cols-3 max-[760px]:grid-cols-2 max-[760px]:gap-x-5 max-[760px]:gap-y-7">
        {aiMenuGroups.map((group) => (
          <section className="flex flex-col items-start gap-[8px]" key={group.heading}>
            <h2 className="mb-2 font-mono text-[9px] font-semibold tracking-[.15em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
              {group.heading}
            </h2>
            {group.links.map(([label, description, icon]) => (
              <a className="group/service grid grid-cols-[20px_1fr] items-start gap-x-[9px] text-left" href={pageHref(label)} key={label}>
                <ServiceIcon name={icon} />
                <span className="pt-px text-[10px] leading-[1.25] font-semibold tracking-[-.01em] text-[var(--text-primary)] transition-colors group-hover/service:text-[var(--accent)] dark:text-[var(--text-light)]">
                  {label}
                </span>
                <span className="col-start-2 mt-0.5 text-[9px] leading-[1.3] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                  {description}
                </span>
              </a>
            ))}
          </section>
        ))}

        <aside className="flex flex-col items-start border border-[var(--border-light)] bg-[var(--surface-hover)]/70 p-[17px] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] max-[900px]:col-span-3 max-[900px]:grid max-[900px]:grid-cols-[1fr_auto] max-[900px]:items-center max-[760px]:col-span-2 max-[760px]:grid-cols-1 max-[760px]:items-start">
          <span className="mb-3 font-mono text-[8px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase max-[900px]:mb-1">
            Ready to build?
          </span>
          <h2 className="mb-2 text-[17px] leading-[1.15] font-semibold tracking-[-.035em] text-[var(--text-primary)] dark:text-[var(--text-light)] max-[900px]:mb-1">
            AI that fits your work
          </h2>
          <p className="mb-4 text-[10px] leading-[1.5] text-[var(--text-muted)] dark:text-[var(--text-muted-light)] max-[900px]:mb-0 max-[900px]:max-w-[460px]">
            Bring AI agents, retrieval, and private models into the systems your team already relies on.
          </p>
          <Link className="inline-flex min-h-[34px] items-center justify-between gap-5 bg-[var(--accent)] px-3 text-[9px] font-semibold tracking-[.04em] text-white uppercase transition-colors hover:bg-[var(--accent-hover)] max-[900px]:row-span-3 max-[900px]:row-start-1 max-[900px]:col-start-2" href="/contact?topic=ai">
            Plan an AI project <ArrowIcon diagonal />
          </Link>
        </aside>
      </div>

      <nav className="mx-auto mt-6 flex max-w-[1160px] items-center justify-between border-t border-[var(--border-light)] pt-4 dark:border-[var(--border-dark)] max-[760px]:mt-5 max-[760px]:flex-wrap max-[760px]:gap-x-5 max-[760px]:gap-y-3">
        <a className="inline-flex items-center gap-2 text-[9px] font-semibold text-[var(--text-muted)] transition-colors hover:text-[var(--accent)] dark:text-[var(--text-muted-light)]" href={pageHref("AI Development")}>
          AI development services <ArrowIcon />
        </a>
        <Link className="inline-flex items-center gap-2 text-[9px] font-semibold text-[var(--text-muted)] transition-colors hover:text-[var(--accent)] dark:text-[var(--text-muted-light)]" href="/contact?topic=ai">
          Scope an AI project <ArrowIcon />
        </Link>
        <a className="inline-flex items-center gap-2 text-[9px] font-semibold text-[var(--text-muted)] transition-colors hover:text-[var(--accent)] dark:text-[var(--text-muted-light)]" href={pageHref("AI vs. Traditional Development")}>
          AI vs. traditional development <ArrowIcon />
        </a>
      </nav>
    </div>
  );
}

const openAiIcon: Pick<SimpleIcon, "hex" | "path"> = {
  hex: "0F172A",
  path: "M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z",
};

const technologyIcons: Record<string, Pick<SimpleIcon, "hex" | "path">> = {
  OpenAI: openAiIcon,
  "Anthropic Claude": siAnthropic,
  "Google Gemini": siGooglegemini,
  "Meta Llama": siMeta,
  Mistral: siMistralai,
  Qwen: siQwen,
  DeepSeek: siDeepseek,
  Python: siPython,
  PyTorch: siPytorch,
  "C# / .NET": siDotnet,
  TensorFlow: siTensorflow,
  Java: siOpenjdk,
  "Node.js": siNodedotjs,
  PHP: siPhp,
  Laravel: siLaravel,
  "Go (Golang)": siGo,
  JavaScript: siJavascript,
  React: siReact,
  Angular: siAngular,
  "Next.js": siNextdotjs,
  "Vue.js": siVuedotjs,
  iOS: siApple,
  Android: siAndroid,
  "React Native": siReact,
  Flutter: siFlutter,
  Databases: siPostgresql,
  PostgreSQL: siPostgresql,
  Supabase: siSupabase,
  MongoDB: siMongodb,
  Redis: siRedis,
  MySQL: siMysql,
  "Google Cloud": siGooglecloud,
  Databricks: siDatabricks,
  Kubernetes: siKubernetes,
};

function TechnologyMark({ label, mark }: { label: string; mark: string }) {
  const icon = technologyIcons[label];

  return (
    <span
      aria-hidden="true"
      className={`grid h-[18px] w-[18px] shrink-0 place-items-center ${icon ? "" : "border border-[var(--border-light)] bg-[var(--surface-hover)] font-mono text-[7px] font-semibold text-[var(--text-primary)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-light)]"}`}
    >
      {icon ? (
        <svg aria-hidden="true" className="h-full w-full" viewBox="0 0 24 24" fill={`#${icon.hex}`}>
          <path d={icon.path} />
        </svg>
      ) : (
        mark
      )}
    </span>
  );
}

function TechnologiesMenu() {
  return (
    <div
      aria-label="Technologies menu"
      className="fixed top-[60px] right-0 left-0 z-40 hidden max-h-[calc(100vh-60px)] overflow-y-auto border-b border-[var(--border-light)] bg-white/[.98] bg-[linear-gradient(to_right,var(--grid-line-strong)_1px,transparent_1px)] bg-[length:25%_100%] px-[max(6vw,calc((100vw-1160px)/2))] pt-6 pb-5 shadow-[0_16px_28px_var(--shadow-menu)] group-hover/nav:block group-focus-within/nav:block dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] dark:bg-none max-[760px]:top-[96px] max-[760px]:max-h-[calc(100vh-110px)] max-[760px]:px-[6vw] max-[760px]:py-6"
      role="region"
    >
      <div className="mx-auto grid max-w-[1160px] grid-cols-4 gap-x-5 max-[900px]:grid-cols-3 max-[760px]:grid-cols-2 max-[760px]:gap-x-4 max-[760px]:gap-y-6">
        {technologyMenuColumns.map((column, columnIndex) => (
          <div
            className={`min-w-0 ${columnIndex < technologyMenuColumns.length - 1 ? "border-r border-[var(--border-light)] pr-4 dark:border-[var(--border-dark)]" : ""}`}
            key={column.sections[0].heading}
          >
            <div className="flex flex-col gap-5">
              {column.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="mb-2 font-mono text-[9px] font-semibold tracking-[.15em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
                    {section.heading}
                  </h2>
                  <div className={section.compact ? "grid grid-cols-2 gap-x-2 gap-y-2" : "flex flex-col gap-[9px]"}>
                    {section.links.map((item) => (
                      <a
                        className="group/technology flex min-w-0 items-start gap-[7px] text-left"
                        href={pageHref(item.label)}
                        key={item.label}
                      >
                        <TechnologyMark label={item.label} mark={item.mark} />
                        <span className="flex min-w-0 flex-col pt-px">
                          <span className="text-[10px] leading-[1.2] font-semibold text-[var(--text-primary)] transition-colors group-hover/technology:text-[var(--accent)] dark:text-[var(--text-light)]">
                            {item.label}
                          </span>
                          {item.description && (
                            <span className="mt-0.5 text-[8px] leading-[1.3] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                              {item.description}
                            </span>
                          )}
                        </span>
                      </a>
                    ))}
                  </div>
                </section>
              ))}
            </div>
            {column.footer && (
              <a
                className="mt-4 flex items-center justify-between border-t border-[var(--border-light)] pt-3 font-mono text-[8px] font-semibold tracking-[.1em] text-[var(--text-muted)] uppercase transition-colors hover:text-[var(--accent)] dark:border-[var(--border-dark)] dark:text-[var(--text-muted-light)]"
                href={pageHref(column.footer.path)}
              >
                {column.footer.label}
                <ArrowIcon diagonal />
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function MenuItem({ label }: { label: MenuName }) {
  return (
    <div className="group/nav relative flex h-full items-center">
      <a className="inline-flex items-center gap-[7px] whitespace-nowrap text-[12px] font-semibold text-[var(--text-nav)] hover:text-[var(--accent)] dark:text-[var(--text-light)] max-[1050px]:gap-1 max-[1050px]:text-[10px]" href={pageHref(label)}>
        {label}<span className="translate-y-[-2px] text-sm font-normal text-[var(--text-muted)]" aria-hidden="true">⌄</span>
      </a>
      {label === "Services" ? (
        <ServicesMenu />
      ) : label === "AI Development" ? (
        <AIMegaMenu />
      ) : label === "Technologies" ? (
        <TechnologiesMenu />
      ) : (
        <MegaMenu name={label} />
      )}
    </div>
  );
}

export function SiteHeader() {
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const updateScrollState = () => setHasScrolled(window.scrollY > 24);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  const backgroundClass = hasScrolled
    ? "bg-white/[.94] dark:bg-[var(--surface-dark)]/[.94]"
    : "bg-white/[.48] dark:bg-[var(--surface-dark)]/[.52]";

  return (
    <header className={`sticky top-0 z-50 w-full border-b border-[var(--border-light)] backdrop-blur-sm transition-colors duration-200 dark:border-[var(--border-dark)] ${backgroundClass}`}>
      <div className="mx-auto flex h-[60px] w-[min(1160px,calc(100%-48px))] items-center gap-[clamp(20px,3vw,44px)] max-[1050px]:w-[calc(100%-32px)] max-[1050px]:gap-5 max-[760px]:h-auto max-[760px]:min-h-[59px] max-[760px]:w-[calc(100%-28px)] max-[760px]:flex-wrap max-[760px]:gap-3 max-[760px]:py-[9px]">
        <Link className="flex h-15 w-[138px] flex-none items-center overflow-hidden max-[1050px]:w-[120px] max-[760px]:order-1 max-[760px]:w-[132px]" href="/" aria-label="Sagmetic home">
          <img
            className="block h-auto max-h-14 w-full object-contain object-left"
            src="https://Sagmetic.com/v2/public/website_frontend/images/sagmetic.svg"
            alt="Sagmetic"
          />
        </Link>
        <nav className="flex h-full flex-1 items-center justify-start gap-[21px] max-[1050px]:gap-[10px] max-[760px]:order-3 max-[760px]:min-h-7 max-[760px]:w-full max-[760px]:flex-none max-[760px]:justify-start max-[760px]:gap-[23px] max-[760px]:overflow-x-auto max-[760px]:scrollbar-none">
          <MenuItem label="Services" />
          <MenuItem label="AI Development" />
          <MenuItem label="Technologies" />
          <MenuItem label="Industries" />
          <a className="whitespace-nowrap text-xs font-semibold text-[var(--text-nav)] hover:text-[var(--accent)] dark:text-[var(--text-light)] max-[1050px]:text-[10px]" href={pageHref("Work")}>Work</a>
          <MenuItem label="About" />
          <a className="whitespace-nowrap text-xs font-semibold text-[var(--text-nav)] hover:text-[var(--accent)] dark:text-[var(--text-light)] max-[1050px]:text-[10px]" href={pageHref("Contact")}>Contact</a>
        </nav>
        <div className="ml-auto flex items-center gap-2 max-[760px]:ml-auto">
          <Link className="inline-flex min-h-10 items-center justify-center gap-3 border border-[var(--accent)] bg-[var(--accent)] px-[18px] text-[10px] font-semibold whitespace-nowrap text-white hover:bg-[var(--accent-hover)] max-[1050px]:min-h-9 max-[1050px]:px-[11px] max-[1050px]:text-[9px] max-[760px]:min-h-[34px]" href="/contact?topic=callback">Request a call</Link>
        </div>
      </div>
    </header>
  );
}
