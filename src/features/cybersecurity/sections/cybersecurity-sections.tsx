import Link from "next/link";
import { StatCounter } from "@/components/stat-counter";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { PricingTableSection } from "@/components/services/engagements-and-pricing";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { ServicePageData, GridCardsSectionData } from "@/components/services/service-page.types";

const securityContact = "/contact?offer=enterprise";

const capabilityCards = [
  {
    title: "Risk assessments and audits",
    description: "Review the application, infrastructure, and data practices, then rank findings by what could realistically be exploited.",
  },
  {
    title: "Cybersecurity strategy",
    description: "Set security priorities around the product, its sensitive data, and the real ways users and services reach it.",
  },
  {
    title: "Secure software development",
    description: "Add dependency scanning, secrets management, access control, and code review to the delivery pipeline before release.",
  },
  {
    title: "Simulated-attack testing",
    description: "Test the application and infrastructure within an agreed scope to find weaknesses an attacker could use, then report verified findings.",
  },
  {
    title: "Secure data storage",
    description: "Protect sensitive information with encryption, least-privilege access, and recovery plans that have been tested.",
  },
  {
    title: "Managed monitoring and support",
    description: "Maintain log review, alerting, and patch work for teams that need ongoing security operations support.",
  },
];

const securityEngagements: NonNullable<ServicePageData["pricing"]> = {
  eyebrow: "What's involved",
  heading: "Cybersecurity engagement types",
  description:
    "The right scope depends on the size of your attack surface and how well it is documented. Start with the environment you have, then prioritize the work that will reduce real exposure.",
  rows: [
    {
      engagement: "Security risk assessment",
      range: "Fixed scope",
      timeline: "1–3 weeks",
      whatItBuys: "An application and infrastructure review, ranked findings, and a practical remediation plan.",
    },
    {
      engagement: "Secure SDLC hardening",
      range: "Fixed scope",
      timeline: "3–6 weeks",
      whatItBuys: "Dependency checks, secrets handling, access controls, and review gates wired into your delivery pipeline.",
    },
    {
      engagement: "Penetration testing",
      range: "Fixed scope",
      timeline: "2–5 weeks",
      whatItBuys: "A controlled test, documented findings, and a follow-up retest after the agreed fixes are in place.",
    },
    {
      engagement: "Cloud security hardening",
      range: "Fixed scope",
      timeline: "3–8 weeks",
      whatItBuys: "Access review, network controls, encryption checks, and validated backup and recovery practices.",
    },
    {
      engagement: "Managed monitoring",
      range: "Ongoing retainer",
      timeline: "Ongoing",
      whatItBuys: "Log review, alerting, and patch management matched to your systems and operating needs.",
    },
  ],
  footnote:
    "Timelines vary with the size of the environment and the information available at kickoff. Each assessment includes written findings and remediation guidance, so you can decide what to address next.",
};

const securePractices = [
  {
    title: "Dependency checks",
    description: "Scan packages during builds and surface known vulnerabilities while a change is still easy to review and fix.",
  },
  {
    title: "Secrets handling",
    description: "Keep credentials in a managed vault instead of source code, shared documents, or committed environment files.",
  },
  {
    title: "Least-privilege access",
    description: "Give each person and service only the permissions it needs, and review those permissions as the product changes.",
  },
  {
    title: "Architecture review",
    description: "Consider how a component could be misused or compromised before major features become production dependencies.",
  },
  {
    title: "Useful audit trails",
    description: "Record key changes and access events in a way that helps your team understand what happened during an incident.",
  },
  {
    title: "Incident readiness",
    description: "Document roles and response steps in advance, then make sure the people involved know how to use the plan.",
  },
];

const relatedServices: GridCardsSectionData = {
  eyebrow: "Related",
  heading: "Security work connects to the rest of your stack.",
  description: "The controls work best when they fit the systems your team builds and operates.",
  columns: 3,
  items: [
    { title: "Software development services", description: "Product engineering across custom software, web applications, mobile, SaaS, and integrations.", href: "/services", linkLabel: "View services" },
    { title: "Enterprise software development", description: "Engineering for products where access controls, audit trails, and integration boundaries shape the architecture.", href: "/enterprise", linkLabel: "Explore enterprise" },
    { title: "DevOps consulting", description: "Infrastructure as code, safer releases, and observability for systems that need reliable operations.", href: "/devops", linkLabel: "Explore DevOps" },
    { title: "Software modernization", description: "Incremental modernization that strengthens legacy systems while keeping delivery moving.", href: "/software-modernization", linkLabel: "Explore modernization" },
    { title: "API development and integration", description: "Authentication, rate limiting, and permission checks at the boundaries between systems.", href: "/api", linkLabel: "Explore APIs" },
    { title: "Software development case studies", description: "Examples of production systems delivered across regulated, enterprise, and consumer products.", href: "/portfolio", linkLabel: "View portfolio" },
  ],
};

const cybersecurityFaq: ServicePageData["faq"] = {
  eyebrow: "Questions",
  heading: "Common questions about cybersecurity development",
  description: "What teams usually want to know before starting a security engagement.",
  defaultOpenIndex: 0,
  items: [
    {
      question: "What can a cybersecurity development engagement include?",
      paragraphs: [
        "It may cover a risk review, secure development practices in your pipeline, penetration testing, data-protection architecture, or ongoing monitoring. Most teams begin with an assessment to identify which work will have the most impact.",
        "You receive written findings and prioritized next steps as part of the engagement.",
      ],
    },
    {
      question: "Are you SOC 2 or ISO 27001 certified?",
      paragraphs: [
        "Those attestations apply to an organization's controls and are issued by an independent auditor. We help build the access, logging, change-management, and encryption controls that your own review may examine.",
      ],
    },
    {
      question: "What does a security risk assessment cover?",
      paragraphs: [
        "We review the agreed application, infrastructure, and data-handling practices, then rank findings by practical exposure and provide a remediation plan. The timeline depends on how much of the environment is already documented.",
      ],
    },
    {
      question: "Can you build for HIPAA or PCI DSS requirements?",
      paragraphs: [
        "Yes. We can design around controls such as restricted access, encryption, and audit logging. For payment systems, we also look for ways to reduce the amount of cardholder data your system handles.",
        "Your organization still owns its compliance process and any required agreements or audits.",
      ],
    },
    {
      question: "How do you secure the development process?",
      paragraphs: [
        "We can add dependency scanning, managed secrets, least-privilege access, and code-review gates to your existing delivery process, so checks run as part of ordinary engineering work.",
      ],
    },
    {
      question: "What happens after a vulnerability is found?",
      paragraphs: [
        "You receive a written report that prioritizes findings and recommends remediation. Once fixes are deployed, we can retest them to confirm the specific issue is closed. The findings and report belong to you.",
      ],
    },
    {
      question: "Do you provide ongoing security monitoring?",
      paragraphs: [
        "We can support log review, alerting, and patch management as an ongoing engagement. The scope is based on your environment and can follow an initial assessment.",
      ],
    },
    {
      question: "Who owns the findings, reports, and code?",
      paragraphs: [
        "You do. Reports, assessment findings, and remediation code are delivered to you, and infrastructure work takes place in your cloud account.",
      ],
    },
  ],
};

const securityCta: ServicePageData["bottomCta"] = {
  heading: "Find out what a real assessment would turn up.",
  description:
    "Share your architecture, or map it with us if it is not documented yet. We will help separate exploitable issues from lower-priority work and explain the practical next step.",
  primaryCta: { label: "Get a security assessment", href: securityContact },
  secondaryCta: { label: "All software development services", href: "/services" },
};

export interface CybersecurityHeroContent {
  badge: string;
  title: string;
  accentTitle: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  highlights: string[];
}

const cybersecurityHeroContent: CybersecurityHeroContent = {
  badge: "Risk assessment · Secure SDLC · Managed monitoring",
  title: "Cybersecurity development services",
  accentTitle: "built into the software, not bolted on after.",
  description:
    "Risk assessments, secure software practices, penetration testing, and managed monitoring help teams find weaknesses in a planned engagement, with clear findings and practical next steps.",
  primaryCta: { label: "Get a security assessment", href: securityContact },
  secondaryCta: { label: "How engagements work", href: "#pricing" },
  highlights: [
    "Risk assessments scoped to what your team actually runs",
    "Secure delivery checks built into the engineering process",
    "Findings and reports delivered to your team",
  ],
};

export function CybersecurityHero({
  content = cybersecurityHeroContent,
}: {
  content?: CybersecurityHeroContent;
}) {
  return (
    <section className="relative isolate overflow-hidden border-b border-[var(--border-light)] bg-[var(--surface-hero)] px-6 py-[clamp(72px,8vw,106px)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
      <div aria-hidden="true" className="cybersecurity-hero-grid pointer-events-none absolute inset-0 -z-10">
        {Array.from({ length: 20 }, (_, index) => (
          <span
            className={`cybersecurity-hero-trace cybersecurity-hero-trace--${index + 1}`}
            key={index}
          />
        ))}
        {Array.from({ length: 14 }, (_, index) => (
          <span
            className={`cybersecurity-hero-node cybersecurity-hero-node--${index + 1}`}
            key={`node-${index}`}
          />
        ))}
      </div>
      <div className="relative mx-auto max-w-[1160px]">
        <p className="mb-5 inline-flex items-center gap-2 border border-[var(--border-light)] bg-white/80 px-3 py-1.5 font-mono text-[10px] tracking-[.06em] text-[var(--text-muted)] backdrop-blur-[2px] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-muted-light)]">
          <span aria-hidden="true" className="cybersecurity-hero-beacon h-2 w-2 bg-[var(--accent)]" />
          {content.badge}
        </p>
        <h1 className="mb-6 max-w-[1160px] text-[clamp(42px,4.6vw,62px)] leading-[1.06] font-semibold tracking-[-.055em] text-[var(--text-hero)] dark:text-[var(--text-light-hero)]">
          {content.title}<br className="max-[720px]:hidden" />{" "}
          <span className="text-[var(--accent)]">{content.accentTitle}</span>
        </h1>
        <p className="mb-8 max-w-[640px] text-[15px] leading-[1.8] text-[var(--text-body)] dark:text-[var(--text-light-muted)]">
          {content.description}
        </p>
        <div className="flex flex-wrap gap-3">
          <Link className="inline-flex min-h-11 items-center gap-3 border border-[var(--accent)] bg-[var(--accent)] px-5 text-[11px] font-semibold tracking-[.03em] text-white transition-colors hover:bg-[var(--accent-hover)]" href={content.primaryCta.href}>{content.primaryCta.label} <span aria-hidden="true">→</span></Link>
          <Link className="inline-flex min-h-11 items-center border border-[var(--border-light)] bg-white/80 px-5 text-[11px] font-semibold tracking-[.03em] text-[var(--text-body)] transition-colors hover:bg-white dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark-translucent)] dark:text-[var(--text-light)]" href={content.secondaryCta.href}>{content.secondaryCta.label}</Link>
        </div>
        <ul className="mt-8 grid max-w-[950px] grid-cols-2 gap-x-8 gap-y-3 text-[11px] leading-[1.55] text-[var(--text-muted)] dark:text-[var(--text-muted-light)] max-[700px]:grid-cols-1">
          {content.highlights.map((highlight) => (
            <li className="flex items-start gap-2" key={highlight}>
              <span aria-hidden="true" className="text-[var(--accent)]">✓</span>
              {highlight}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function SecurityStats() {
  const stats = [
    { value: "10 business days", target: 10, suffix: " business days", label: "To start a security engagement", note: "Assessment through first findings" },
    { value: "100%", target: 100, suffix: "%", label: "Senior engineers, US-based", note: "On every security engagement" },
    { value: "Every sprint", label: "Working software on a preview URL", note: "For remediation and build work alike" },
    { value: "100%", target: 100, suffix: "%", label: "Code, reports, and findings you own", note: "From the first commit" },
  ];
  return (
    <section className="border-b border-[var(--border-light)] bg-white px-6 py-8 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
      <div className="mx-auto grid max-w-[1160px] grid-cols-4 divide-x divide-[var(--border-light)] overflow-hidden rounded-[4px] border border-[var(--border-light)] bg-[var(--surface-hero)] dark:divide-[var(--border-dark)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] max-[850px]:grid-cols-2 max-[560px]:grid-cols-1">
        {stats.map((stat) => <div className="min-w-0 px-6 py-6 max-[850px]:border-b max-[850px]:border-[var(--border-light)] max-[560px]:last:border-b-0 dark:max-[850px]:border-[var(--border-dark)]" key={stat.label}>
          {stat.target !== undefined ? (
            <StatCounter
              target={stat.target}
              duration={1400}
              suffix={stat.suffix}
              finalValue={stat.value}
              className="block whitespace-nowrap font-sans text-[clamp(25px,2.5vw,36px)] font-semibold leading-none tracking-[-.045em] text-[var(--text-heading)] dark:text-[var(--text-light)]"
            />
          ) : (
            <strong className="block whitespace-nowrap font-sans text-[clamp(25px,2.5vw,36px)] font-semibold leading-none tracking-[-.045em] text-[var(--text-heading)] dark:text-[var(--text-light)]">{stat.value}</strong>
          )}
          <span className="mt-2 block font-mono text-[9px] font-semibold tracking-[.12em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">{stat.label}</span>
          <span className="mt-2 block text-[10px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">{stat.note}</span>
        </div>)}
      </div>
    </section>
  );
}

function CapabilitySection() {
  return (
    <section className="border-b border-[var(--border-light)] bg-white px-6 py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
      <div className="mx-auto max-w-[1160px]">
        <p className="mb-3 font-mono text-[9px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">Where cybersecurity work shows up</p>
        <h2 className="mb-3 max-w-[760px] text-[clamp(30px,4vw,48px)] leading-[1.06] font-semibold tracking-[-.05em] text-[var(--text-heading)] dark:text-[var(--text-light)]">The services behind “cybersecurity development,” specifically.</h2>
        <p className="mb-9 max-w-[760px] text-[14px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">The term covers several different types of security work. Here is what each engagement can include.</p>
        <div className="grid grid-cols-4 gap-px overflow-hidden border border-[var(--border-light)] bg-[var(--border-light)] dark:border-[var(--border-dark)] dark:bg-[var(--border-dark)] max-[850px]:grid-cols-2 max-[600px]:grid-cols-1">
          {capabilityCards.map((card, index) => <article className="relative min-h-[185px] bg-white p-6 dark:bg-[var(--surface-dark)]" key={card.title}>
            <span className="font-mono text-[9px] font-semibold text-[var(--accent)]">0{index + 1}</span>
            <h3 className="mt-4 mb-2 text-[16px] font-semibold tracking-[-.02em] text-[var(--text-primary)] dark:text-[var(--text-light)]">{card.title}</h3>
            <p className="m-0 text-[12px] leading-[1.65] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">{card.description}</p>
          </article>)}
          <div aria-hidden="true" className="relative col-span-2 min-h-[185px] overflow-hidden bg-[#171b1d] p-6 max-[600px]:hidden dark:bg-[#0b0f10]">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(220,46,39,.22),transparent_55%)]" />
            <div className="relative flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[9px] tracking-[.12em] text-white/50 uppercase">
              <span>security review · pipeline.yml</span>
              <span className="flex items-center gap-1.5"><i className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" /> live checks</span>
            </div>
            <pre className="relative mt-5 space-y-2 font-mono text-[11px] leading-[1.5] text-white/60"><span className="block"><i className="mr-4 not-italic text-white/25">01</i><b className="font-normal text-[#e7a59f]">scan</b> dependencies <em className="not-italic text-white/35">--on every build</em></span><span className="block"><i className="mr-4 not-italic text-white/25">02</i><b className="font-normal text-[#e7a59f]">check</b> secrets <em className="not-italic text-white/35">--before commit</em></span><span className="block"><i className="mr-4 not-italic text-white/25">03</i><b className="font-normal text-[#e7a59f]">review</b> access_policy <em className="not-italic text-white/35">--least privilege</em></span><span className="block"><i className="mr-4 not-italic text-white/25">04</i><b className="font-normal text-[#e7a59f]">publish</b> findings <em className="not-italic text-white/35">--team owned</em><span className="ml-1 inline-block h-3 w-[2px] animate-pulse bg-[var(--accent)] align-middle" /></span></pre>
          </div>
        </div>
      </div>
    </section>
  );
}

function SecureDevelopmentSection() {
  return (
    <section className="border-b border-[var(--border-light)] bg-[var(--surface-hero)] px-6 py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
      <div className="mx-auto max-w-[1160px]">
        <p className="mb-3 font-mono text-[9px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">Secure development</p>
        <h2 className="mb-3 max-w-[760px] text-[clamp(30px,4vw,46px)] leading-[1.08] font-semibold tracking-[-.05em] text-[var(--text-heading)] dark:text-[var(--text-light)]">Put security checks inside the delivery process.</h2>
        <p className="mb-9 max-w-[740px] text-[14px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">Security practices are most useful when they are part of the engineering routine from the first sprint.</p>
        <div className="grid grid-cols-3 gap-6 max-[850px]:grid-cols-2 max-[600px]:grid-cols-1">
          {securePractices.map((practice, index) => <article className="border-t border-[var(--border-light)] pt-5 dark:border-[var(--border-dark)]" key={practice.title}>
            <span className="font-mono text-[10px] font-semibold text-[var(--accent)]">{String(index + 1).padStart(2, "0")}</span>
            <h3 className="mt-3 mb-2 text-[15px] font-semibold text-[var(--text-primary)] dark:text-[var(--text-light)]">{practice.title}</h3>
            <p className="m-0 text-[12px] leading-[1.7] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">{practice.description}</p>
          </article>)}
        </div>
      </div>
    </section>
  );
}

function RelatedSection() {
  return (
    <section className="border-y border-[var(--border-light)] bg-white px-6 py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
      <div className="mx-auto max-w-[1160px]">
        <p className="mb-2 font-mono text-[9px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">Related</p>
        <h2 className="mb-2 text-[clamp(26px,3.5vw,38px)] font-semibold tracking-[-.04em] text-[var(--text-heading)] dark:text-[var(--text-light)]">Security touches the rest of your stack.</h2>
        <p className="mb-8 text-[13px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">Related services for the systems you build and operate.</p>
        <div className="grid grid-cols-3 gap-3 max-[850px]:grid-cols-2 max-[560px]:grid-cols-1">
          {relatedServices.items.map((service) => <Link className="group border border-[var(--border-light)] bg-white p-5 transition-colors hover:border-[var(--accent)] hover:bg-[var(--surface-hover)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:hover:bg-[var(--surface-hover-dark)]" href={service.href ?? "/services"} key={service.title}>
            <h3 className="mb-2 text-[14px] font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)] dark:text-[var(--text-light)]">{service.title}</h3>
            <p className="mb-4 text-[11px] leading-[1.6] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">{service.description}</p>
            <span className="text-[10px] font-semibold text-[var(--accent)]">{service.linkLabel} →</span>
          </Link>)}
        </div>
      </div>
    </section>
  );
}

export function CybersecuritySections() {
  return (
    <>
      <CybersecurityHero />
      <SecurityStats />
      <CapabilitySection />
      <div id="pricing"><PricingTableSection pricing={securityEngagements} /></div>
      <SecureDevelopmentSection />
      <RelatedSection />
      <FaqAccordionSection faq={cybersecurityFaq} />
      <BottomCtaSection bottomCta={securityCta} />
    </>
  );
}
