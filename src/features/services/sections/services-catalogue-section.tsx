"use client";

import Link from "next/link";
import { useState } from "react";
import { pageHref } from "@/lib/navigation/site-navigation";
import type { CatalogueCategory } from "@/components/services/service-page.types";
import { CatalogueIcon } from "@/components/services/service-icons";

const categories: CatalogueCategory[] = [
  {
    title: "BUILD",
    subtitle:
      "Net-new software, from a first release to a platform that carries the business.",
    dotColor: "accent",
    items: [
      {
        title: "Custom Software Development",
        description:
          "Line-of-business systems modeled on how your company actually works, including the exceptions people currently handle by hand.",
        href: pageHref("Custom Software Development"),
        icon: "code",
      },
      {
        title: "Web Application Development",
        description:
          "React, Next.js, Rails and Django applications, server-rendered where it matters for speed and search visibility.",
        href: pageHref("Web Application Development"),
        icon: "browser",
      },
      {
        title: "Mobile App Development",
        description:
          "Native iOS and Android, or a single React Native codebase when the roadmap does not justify maintaining two.",
        href: pageHref("Mobile App Development"),
        icon: "mobile",
      },
      {
        title: "SaaS Product Development",
        description:
          "Multi-tenant architecture, billing, roles and usage metering built in from the first sprint rather than retrofitted later.",
        href: pageHref("SaaS Product Development"),
        icon: "layers",
      },
      {
        title: "MVP Development",
        description:
          "A narrow, genuinely usable first release in six to ten weeks — enough product to put in front of real users.",
        href: pageHref("MVP Development"),
        icon: "launch",
      },
      {
        title: "Enterprise Software",
        description:
          "SSO, granular permissions, audit trails and the documentation a procurement and security review will ask for.",
        href: pageHref("Enterprise Software"),
        icon: "building",
      },
    ],
  },
  {
    title: "CONNECT AND OPERATE",
    subtitle:
      "The work that decides whether software survives contact with production.",
    dotColor: "sky",
    items: [
      {
        title: "API Development & Integration",
        description:
          "REST and GraphQL APIs, webhook infrastructure, and the integration work that makes two systems agree on one version of the truth.",
        href: pageHref("API Development & Integration"),
        icon: "link",
      },
      {
        title: "Cloud & DevOps Engineering",
        description:
          "AWS, GCP and Azure environments defined in Terraform, with CI/CD, staged rollouts and alerting that reaches a human.",
        href: pageHref("Cloud & DevOps Engineering"),
        icon: "cloud",
      },
      {
        title: "QA & Software Testing",
        description:
          "Automated unit, integration and end-to-end suites plus load and regression testing, so a release stops being a gamble.",
        href: pageHref("QA & Software Testing"),
        icon: "check",
      },
      {
        title: "Legacy Modernization",
        description:
          "Incremental migrations off aging stacks, route by route, table by table, while the old system keeps serving customers.",
        href: pageHref("Legacy Modernization"),
        icon: "refresh",
      },
      {
        title: "Cybersecurity Engineering",
        description:
          "Hardening, dependency and access audits, and remediation work scoped against real findings rather than a checklist.",
        href: pageHref("Cybersecurity Engineering"),
        icon: "shield",
      },
      {
        title: "Data Engineering",
        description:
          "Pipelines, warehouses and reporting layers that make the numbers in two systems stop disagreeing.",
        href: pageHref("Data Engineering"),
        icon: "database",
      },
    ],
  },
  {
    title: "DESIGN AND TEAMS",
    subtitle: "Deciding what to build, and staffing the people who build it.",
    dotColor: "emerald",
    items: [
      {
        title: "UI/UX Design",
        description:
          "Interfaces drawn against the real data model, so what gets approved in design is something engineering can actually build.",
        href: pageHref("UI/UX Design"),
        icon: "cursor",
      },
      {
        title: "Prototyping & Discovery",
        description:
          "A clickable prototype and a written scope before the budget is committed, so the expensive decisions are made cheaply.",
        href: pageHref("Prototyping & Discovery"),
        icon: "compass",
      },
      {
        title: "Technology Architecture",
        description:
          "The decisions that are expensive to undo: data modeling, service boundaries, tenancy and build-versus-buy, documented.",
        href: pageHref("Technology Architecture"),
        icon: "blueprint",
      },
      {
        title: "Staff Augmentation",
        description:
          "Senior engineers embedded in your team, your sprints and your repository, with a defined ramp-off rather than an open invoice.",
        href: pageHref("Staff Augmentation"),
        icon: "person",
      },
      {
        title: "Dedicated Dev Teams",
        description:
          "A standing pod — engineers, a lead, QA and design as needed — working your backlog under one contract.",
        href: pageHref("Dedicated Dev Teams"),
        icon: "team",
      },
      {
        title: "Project Management",
        description:
          "Delivery you can audit: written acceptance criteria, two-week increments, and a working build at the end of each.",
        href: pageHref("Project Management"),
        icon: "checklist",
      },
      {
        title: "White-Label Development",
        description:
          "Engineering delivered under an agency's brand, invisible to their client — a large share of what we do and, until now, almost impossible to find from here.",
        href: pageHref("White-Label Development"),
        icon: "tag",
      },
    ],
  },
  {
    title: "AI ENGINEERING",
    subtitle:
      "AI wired into the systems you already run, with a way to prove it works.",
    dotColor: "amber",
    items: [
      {
        title: "AI Application Development",
        description:
          "Full-stack AI products, evaluated against a fixed test set rather than shipped on a convincing demo.",
        href: pageHref("AI Application Development"),
        icon: "spark",
      },
      {
        title: "AI Agent Development",
        description:
          "Multi-step agents with tool access, guardrails and an audit trail of what they did and why.",
        href: pageHref("AI Agent Development"),
        icon: "bot",
      },
      {
        title: "Private LLM Deployment",
        description:
          "Self-hosted Llama, Mistral and Qwen for data that cannot leave your perimeter.",
        href: pageHref("Private LLM Deployment"),
        icon: "shield",
      },
      {
        title: "RAG & Document Intelligence",
        description:
          "Cited answers over your own documents, with extraction pipelines for the formats nobody wants to parse by hand.",
        href: pageHref("RAG & Document Intelligence"),
        icon: "doc",
      },
    ],
  },
];

const dotColorClass: Record<
  NonNullable<CatalogueCategory["dotColor"]>,
  string
> = {
  accent: "bg-[var(--accent)]",
  sky: "bg-sky-500",
  emerald: "bg-emerald-500",
  amber: "bg-amber-500",
};

export function ServicesCatalogueSection() {
  const [activeCategory, setActiveCategory] = useState<string>("BUILD");

  const selected =
    categories.find((category) => category.title === activeCategory) ??
    categories[0];

  return (
    <section
      id="catalogue"
      className="border-t border-[var(--border-light)] bg-[var(--surface-hero)]/45 py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12"
    >
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <div className="grid grid-cols-[0.85fr_1.15fr] items-start gap-14 max-[960px]:grid-cols-1 max-[960px]:gap-8">
          <div className="lg:sticky lg:top-24">
            <span className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
              THE CATALOGUE
            </span>
            <h2 className="mt-2.5 mb-3 font-sans text-[clamp(28px,3.2vw,36px)] font-semibold leading-[1.12] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              Every discipline a production system needs
            </h2>
            <p className="m-0 text-[13px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              Most projects need several of these at once. Pick a track to
              explore how each discipline fits together — no gaps between
              vendors.
            </p>

            <div className="mt-8 divide-y divide-[var(--border-light)] border-y border-[var(--border-light)] dark:divide-[var(--border-dark)] dark:border-[var(--border-dark)]">
              {categories.map((category) => {
                const isActive = category.title === selected.title;
                const dotClass = dotColorClass[category.dotColor ?? "accent"];
                return (
                  <button
                    key={category.title}
                    type="button"
                    onClick={() => setActiveCategory(category.title)}
                    className={`flex w-full cursor-pointer items-center justify-between gap-4 py-3.5 text-left transition-colors ${
                      isActive
                        ? "text-[var(--text-heading)] dark:text-[var(--text-light)]"
                        : "text-[var(--text-muted)] hover:text-[var(--text-primary)] dark:text-[var(--text-muted-light)]"
                    }`}
                  >
                    <span className="flex items-center gap-2.5 font-mono text-[11px] font-semibold tracking-[.12em] uppercase">
                      <span
                        className={`h-2 w-2 rounded-full transition-transform ${dotClass} ${
                          isActive ? "scale-125" : "opacity-50"
                        }`}
                        aria-hidden="true"
                      />
                      <span>{category.title}</span>
                    </span>
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      {category.items.length} →
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-[var(--border-light)] pb-4 dark:border-[var(--border-dark)]">
              <div>
                <div className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase">
                  {selected.title}
                </div>
                <p className="mt-1 mb-0 text-[12.5px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                  {selected.subtitle}
                </p>
              </div>
              <span className="font-mono text-[10.5px] text-[var(--text-muted)]">
                {selected.items.length} disciplines
              </span>
            </div>

            <div className="divide-y divide-[var(--border-light)] dark:divide-[var(--border-dark)]">
              {selected.items.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group flex items-start justify-between gap-5 py-5 transition-colors hover:pl-2"
                >
                  <div className="flex items-start gap-4">
                    <div className="mt-0.5 shrink-0">
                      <CatalogueIcon name={item.icon} />
                    </div>
                    <div>
                      <h3 className="m-0 font-sans text-[15px] font-semibold tracking-[-.015em] text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)] dark:text-[var(--text-light)] dark:group-hover:text-[var(--accent-soft)]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 mb-0 text-[12px] leading-[1.65] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className="mt-1 shrink-0 font-sans text-[14px] text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--accent)]"
                  >
                    ↗
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
