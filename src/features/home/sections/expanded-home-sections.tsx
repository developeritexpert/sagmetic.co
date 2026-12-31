"use client";

import { useState } from "react";
import Link from "next/link";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import { HomeTestimonialsShowcase } from "./home-testimonials-showcase";
import {
  WORKFLOW_POINTS,
  WorkflowCompareCard,
  type FocusGroup,
} from "./workflow-compare-card";

const WEEKLY_TIMELINE = [
  {
    phase: "Discovery & Planning",
    weeks: "Week 1",
    barLeft: "0%",
    barWidth: "18%",
    detail:
      "Requirements gathering, project scope, technical assessment, and milestone planning.",
  },
  {
    phase: "Architecture & Design",
    weeks: "Week 2",
    barLeft: "14%",
    barWidth: "20%",
    detail:
      "Application architecture, database planning, UI/UX design, and technical specifications.",
  },
  {
    phase: "Core Development",
    weeks: "Weeks 3–5",
    barLeft: "30%",
    barWidth: "36%",
    detail:
      "Frontend and backend development, core features, and application functionality.",
  },
  {
    phase: "Integrations & Automation",
    weeks: "Weeks 5–7",
    barLeft: "56%",
    barWidth: "24%",
    detail:
      "API integrations, CRM/ERP connections, payment gateways, and automated workflows.",
  },
  {
    phase: "Testing & Refinement",
    weeks: "Weeks 7–8",
    barLeft: "72%",
    barWidth: "16%",
    detail:
      "Functional testing, API testing, bug fixes, and performance optimization.",
  },
  {
    phase: "Launch & Handover",
    weeks: "Week 8+",
    barLeft: "85%",
    barWidth: "15%",
    detail:
      "Production deployment, final checks, documentation, and project handover.",
  },
];

const RELEASE_GATES = [
  {
    step: "01",
    name: "Code Validation",
    desc: "Review code structure, consistency, and development standards.",
  },
  {
    step: "02",
    name: "Code Quality",
    desc: "Identify code issues and maintain clean, maintainable software.",
  },
  {
    step: "03",
    name: "Unit Testing",
    desc: "Validate individual components, functions, and application logic.",
  },
  {
    step: "04",
    name: "Integration Testing",
    desc: "Verify APIs, connected systems, and data exchange.",
  },
  {
    step: "05",
    name: "Security Review",
    desc: "Review authentication, access controls, and application security.",
  },
  {
    step: "06",
    name: "Functional Testing",
    desc: "Check application features, workflows, and user interactions.",
  },
  {
    step: "07",
    name: "Performance Testing",
    desc: "Evaluate application responsiveness, stability, and performance.",
  },
  {
    step: "08",
    name: "Integration Testing",
    desc: "Monitor application health, errors, and performance after deployment.",
  },
];

const HIRING_MODELS = [
  {
    tag: "FIXED MILESTONE",
    title: "Scoped Product Build",
    desc: "Best for MVPs, v1 platforms, and well-defined integrations with a clear launch window and fixed milestone pricing.",
    bullets: [
      "48-hour architecture & milestone blueprint",
      "Weekly staging demos with the senior lead",
      "30-day post-launch warranty included",
    ],
    featured: false,
    cta: "Scope a Project",
    href: "/contact?model=fixed",
  },
  {
    tag: "MOST POPULAR",
    title: "Dedicated Engineering Team",
    desc: "Extend your development capacity with dedicated professionals working on your product, platform or ongoing technology roadmap.",
    bullets: [
      "Senior engineers only—zero junior handoffs",
      "Predictable monthly cadence, scale up or down",
      "100% Git, cloud, and IP ownership",
    ],
    featured: true,
    cta: "Build Your Team",
    href: "/contact?model=pod",
  },
  {
    tag: "ADVISORY",
    title: "AI & Architecture Advisory",
    desc: "Turn complex technical requirements into a practical plan for software architecture, system integration, and AI-powered solutions.",
    bullets: [
      "Software architecture and technical guidance",
      "AI, LLM, and RAG solution planning",
      "Integration and modernization recommendations",
    ],
    featured: false,
    cta: "Discuss Your Requirements",
    href: "/contact?model=advisory",
  },
];

const HARD_DOMAINS = [
  {
    domain: "SaaS & Digital Products",
    constraint:
      "Multi-feature platforms, subscription-based applications, user management, and scalable product architecture.",
  },
  {
    domain: "E-commerce & Commerce Platforms",
    constraint:
      "Custom storefronts, payment integrations, inventory workflows, and connected commerce systems.",
  },
  {
    domain: "CRM, ERP & Business Platforms",
    constraint:
      "Connected business applications, customer management systems, and automated operational workflows.",
  },
  {
    domain: "AI & Intelligent Applications",
    constraint:
      "AI agents, LLM-powered applications, RAG systems, and intelligent workflow automation.",
  },
  {
    domain: "Data-Driven Applications",
    constraint:
      "Database-backed platforms, analytics dashboards, reporting systems, and data integrations.",
  },
  {
    domain: "Cloud & Connected Systems",
    constraint:
      "Cloud applications, API integrations, infrastructure management, and application monitoring.",
  },
];

const COMPARISON_ROWS = [
  {
    criteria: "Team Availability",
    sagmetic: "Access to 50+ skilled professionals",
    offshore: "Depends on team capacity",
    inhouse: "Requires recruitment",
  },
  {
    criteria: "Technical Expertise",
    sagmetic: "Multiple technology and development capabilities",
    offshore: "Depends on agency specializations",
    inhouse: "Depends on hired talent",
  },
  {
    criteria: "Engagement Flexibility",
    sagmetic: "Project-based, dedicated teams and staff augmentation",
    offshore: "Varies by provider",
    inhouse: "Primarily permanent employment",
  },
  {
    criteria: "IP & Repository Ownership",
    sagmetic: "100% client-owned from day one",
    offshore: "Depends on contract terms",
    inhouse: "Managed internally",
  },
  {
    criteria: "Development Capacity",
    sagmetic: "Scale resources based on project requirements",
    offshore: "Depends on available resources",
    inhouse: "Limited by internal team size",
  },
  {
    criteria: "Cost Structure",
    sagmetic: "Based on project scope or team engagement",
    offshore: "Varies by pricing model",
    inhouse: "Salaries, benefits, and overhead",
  },
];

const HOME_FAQS = [
  {
    q: "1. How quickly can Sagmetic start a new software project?",
    a: "We can get your project started within 48 working hours after the initial requirements and necessary details are confirmed. Our team aligns on the project scope, priorities, and next steps so development can move forward without unnecessary delays.",
  },
  {
    q: "2. Who owns the source code and intellectual property after development?",
    a: "You own 100% of the source code and intellectual property from day one. All project code, deliverables, and associated rights are yours, giving you full ownership and control over your software.",
  },
  {
    q: "3. Can Sagmetic work alongside our existing development team?",
    a: "Yes. Through dedicated development teams and IT staff augmentation, you can extend your existing technical capabilities with developers who work on your project requirements and development priorities.",
  },
  {
    q: "4. How does Sagmetic maintain software quality during development?",
    a: "We use appropriate testing approaches, including functional, manual, automated, performance, and API testing, to validate application functionality, integrations, and overall software quality.",
  },
  {
    q: "5. Does Sagmetic provide post-launch software support and maintenance?",
    a: "Yes. Software maintenance and support are among Sagmetic's services. This can include bug fixes, application improvements, performance optimization, and ongoing technical updates, depending on the agreed scope.",
  },
];

export function ExpandedHomeSections() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [workflowSplit, setWorkflowSplit] = useState<number>(38);
  const [activeWorkflowGroup, setActiveWorkflowGroup] =
    useState<FocusGroup | null>(null);

  return (
    <>
      {/* 1. BUILT AROUND YOUR PROCESS, NOT A TEMPLATE */}
      <section className="border-t border-[#E4E4E2] bg-white py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                ENGINEERING WORKFLOW
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                No rigid playbooks. Just the right way to build.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Every product comes with different challenges. We adapt our
                engineering approach to your requirements, bringing together the
                right expertise, technologies, and development practices to move
                your project forward.
              </p>

              <ul className="mt-7 space-y-2 text-sm text-[var(--text-primary)]">
                {WORKFLOW_POINTS.map((point) => {
                  const isActive = activeWorkflowGroup === point.id;
                  return (
                    <li
                      key={point.id}
                      onMouseEnter={() => setActiveWorkflowGroup(point.id)}
                      onMouseLeave={() => setActiveWorkflowGroup(null)}
                      className={`flex cursor-default items-start gap-3 rounded-lg px-2.5 py-1.5 transition-colors duration-150 ${
                        isActive ? "bg-[#FEF2F2]" : "hover:bg-[#FAF9F7]"
                      }`}
                    >
                      <span
                        className={`mt-1.5 h-2 w-2 shrink-0 rounded-full transition-transform duration-150 ${
                          isActive
                            ? "scale-125 bg-[var(--accent)]"
                            : "bg-[var(--accent)]"
                        }`}
                      />
                      <span>{point.text}</span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <WorkflowCompareCard
                split={workflowSplit}
                onChangeSplit={setWorkflowSplit}
                activeGroup={activeWorkflowGroup}
                onHoverGroup={setActiveWorkflowGroup}
                onResetSplit={() => setWorkflowSplit(38)}
                isDefaultSplit={workflowSplit === 38}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. WEEKLY AUDITABLE TIMELINE */}
      <section className="border-t border-[#E4E4E2] bg-[#FAF9F7] py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              PROJECT TRANSPARENCY
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Stay in the loop. Know what&apos;s moving.
            </h2>
            <p className="mt-3 text-sm text-[var(--text-secondary)] sm:text-base">
              Software development shouldn&apos;t feel like a black box. We keep
              you connected to the work through clear communication, visible
              progress, and regular opportunities to review what&apos;s being
              built.
            </p>
          </div>

          <div className="divide-y divide-[#E4E4E2] overflow-hidden rounded-2xl border border-[#E4E4E2] bg-white">
            {WEEKLY_TIMELINE.map((row) => (
              <div
                key={row.phase}
                className="grid grid-cols-1 items-center gap-4 px-6 py-4 transition-colors hover:bg-[#FAF9F7] lg:grid-cols-12"
              >
                <div className="lg:col-span-3">
                  <div className="text-sm font-bold text-[var(--text-primary)]">
                    {row.phase}
                  </div>
                  <div className="font-mono text-[11px] font-semibold text-[var(--accent)]">
                    {row.weeks}
                  </div>
                </div>
                <div className="lg:col-span-5">
                  <div className="relative h-3 w-full overflow-hidden rounded-full bg-[#F3F3F1]">
                    <div
                      className="absolute inset-y-0 rounded-full bg-[var(--accent)]"
                      style={{ left: row.barLeft, width: row.barWidth }}
                    />
                  </div>
                </div>
                <div className="text-xs text-[var(--text-secondary)] lg:col-span-4">
                  {row.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. EIGHT GATES BETWEEN WRITTEN AND DEPLOYED */}
      <section className="border-t border-[#E4E4E2] bg-white py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              RELEASE DISCIPLINE
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Eight quality checks before your product goes live
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {RELEASE_GATES.map((gate) => (
              <div
                key={gate.step}
                className="group rounded-xl border border-[#E4E4E2] bg-[#FAF9F7] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-white hover:shadow-sm"
              >
                <div className="font-mono text-[10px] font-bold text-[var(--accent)]">
                  GATE {gate.step}
                </div>
                <div className="mt-1.5 text-sm font-extrabold text-[var(--text-primary)]">
                  {gate.name}
                </div>
                <p className="mt-1 text-[11px] leading-snug text-[var(--text-secondary)]">
                  {gate.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. THREE WAYS TO HIRE SAGMETIC */}
      <section className="border-t border-[#E4E4E2] bg-[#F8F8F7] py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              ENGAGEMENT MODELS
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Three ways to work with our engineering team
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {HIRING_MODELS.map((model) => (
              <div
                key={model.title}
                className={`flex flex-col justify-between rounded-2xl border p-7 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
                  model.featured
                    ? "border-[var(--accent)] bg-white ring-1 ring-[var(--accent)]/20"
                    : "border-[#E4E4E2] bg-white"
                }`}
              >
                <div>
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${
                      model.featured
                        ? "bg-[var(--accent)] text-white"
                        : "bg-[#F3F3F1] text-[var(--text-muted)]"
                    }`}
                  >
                    {model.tag}
                  </span>
                  <h3 className="mt-4 text-xl font-extrabold text-[var(--text-primary)]">
                    {model.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {model.desc}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-[#E4E4E2] pt-5 text-xs font-medium text-[var(--text-primary)]">
                    {model.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={model.href}
                  className={`mt-7 inline-flex min-h-10 items-center justify-center rounded-[6px] px-4 text-xs font-semibold transition-colors ${
                    model.featured
                      ? "bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)]"
                      : "border border-[#E4E4E2] bg-[#FAF9F7] text-[var(--text-primary)] hover:bg-[#F3F3F1]"
                  }`}
                >
                  {model.cta} &rarr;
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. DOMAINS WHERE CONSTRAINTS ARE THE HARD PART */}
      <section className="border-t border-[#E4E4E2] bg-white py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              DOMAIN EXPERTISE
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Technology challenges need more than off-the-shelf solutions
            </h2>
            <p className="mt-3 text-sm text-[var(--text-secondary)] sm:text-base">
              From connected business platforms to AI-powered applications,
              Sagmetic brings software engineering, integrations, and
              infrastructure capabilities together to solve complex technical
              requirements.
            </p>
          </div>

          <div className="divide-y divide-[#E4E4E2] overflow-hidden rounded-2xl border border-[#E4E4E2]">
            {HARD_DOMAINS.map((d) => (
              <div
                key={d.domain}
                className="grid grid-cols-1 gap-2 bg-white px-6 py-4 transition-colors hover:bg-[#FAF9F7] sm:grid-cols-12 sm:items-center"
              >
                <div className="text-sm font-extrabold text-[var(--text-primary)] sm:col-span-5">
                  {d.domain}
                </div>
                <div className="text-xs leading-relaxed text-[var(--text-secondary)] sm:col-span-7 sm:text-sm">
                  {d.constraint}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. COMPARISON TABLE */}
      <section className="border-t border-[#E4E4E2] bg-[#FAF9F7] py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              CHOOSING THE RIGHT DEVELOPMENT PARTNER
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Sagmetic vs. an Offshore Agency vs. an In-House Team
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#E4E4E2] bg-white">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E4E4E2] bg-[#F8F8F7] font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  <th className="px-6 py-4 font-semibold">Criteria</th>
                  <th className="px-6 py-4 font-bold text-[var(--accent)]">
                    Sagmetic Infotech
                  </th>
                  <th className="px-6 py-4 font-semibold">
                    Typical Offshore Agency
                  </th>
                  <th className="px-6 py-4 font-semibold">In-House Hiring</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4E4E2] text-xs sm:text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.criteria} className="hover:bg-[#FAF9F7]">
                    <td className="px-6 py-4 font-bold text-[var(--text-primary)]">
                      {row.criteria}
                    </td>
                    <td className="px-6 py-4 font-semibold text-[var(--accent)]">
                      {row.sagmetic}
                    </td>
                    <td className="px-6 py-4 text-[var(--text-secondary)]">
                      {row.offshore}
                    </td>
                    <td className="px-6 py-4 text-[var(--text-secondary)]">
                      {row.inhouse}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <HomeTestimonialsShowcase />

      {/* 7. FAQ ACCORDION */}
      <section className="border-t border-[#E4E4E2] bg-white py-16 lg:py-24">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-10 max-w-2xl">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              COMMON QUESTIONS
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Hiring a Software Development Partner
            </h2>
          </div>

          <div className="divide-y divide-[#E4E4E2] rounded-2xl border border-[#E4E4E2] bg-white">
            {HOME_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="px-6 py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm font-bold text-[var(--text-primary)] sm:text-base">
                      {item.q}
                    </span>
                    <span className="font-mono text-lg font-bold text-[var(--accent)]">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-3 max-w-3xl text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. LEGACY BOTTOM CTA */}
      <BottomCtaSection
        bottomCta={{
          heading: "Bring us the problem, not the spec.",
          description:
            "Share your constraints, timeline, or existing codebase. A senior architect replies within one business day.",
          primaryCta: { label: "Start a Conversation", href: "/contact" },
          secondaryCta: { label: "View Case Studies", href: "/portfolio" },
        }}
      />
    </>
  );
}
