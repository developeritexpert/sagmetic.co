import Link from "next/link";

const outsourcing = {
  heading: "Why enterprises outsource software development.",
  paragraphs: [
    "Internal engineering teams are usually fully committed to keeping revenue-critical systems running. Pulling them onto a multi-quarter platform build stalls both initiatives.",
    "Partnering with a dedicated senior delivery team lets you ship strategic platforms on schedule while your internal leaders retain full architectural oversight and ownership.",
  ],
  cardEyebrow: "The case for a partner",
  cardHeading: "What you gain by outsourcing.",
  cardItems: [
    {
      title: "Speed",
      description:
        "Start with a cohesive team that already has CI/CD, testing, and security patterns dialed in.",
    },
    {
      title: "Support",
      description:
        "Continuity across vacations, turnover, and post-launch operational windows.",
    },
    {
      title: "Creativity",
      description:
        "Cross-industry architectural perspective on workflows your team has lived inside for years.",
    },
    {
      title: "Cost",
      description:
        "Predictable project or retainer spend without long-term recruiting and fixed headcount risk.",
    },
  ],
};

const securityBanner = {
  eyebrow: "Security & Governance",
  heading: "Enterprise data carries enterprise obligations. We build to them.",
  description:
    "From SSO/SAML and least-privilege RBAC to encryption at rest, audit logging, and SOC 2-aligned SDLC controls, security is engineered into the architecture from commit one.",
  ctaLabel: "Review Your Requirements",
  ctaHref: "/contact",
};

export function EnterpriseOutsourcingSecuritySection() {
  return (
    <>
      <section className="border-t border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
        <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-[1.05fr_0.95fr] items-start gap-12 max-[900px]:grid-cols-1 max-[560px]:w-[calc(100%-32px)]">
          <div>
            <h2 className="m-0 max-w-[420px] font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              {outsourcing.heading}
            </h2>
            <div className="mt-5 space-y-4 text-[13px] leading-[1.7] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              {outsourcing.paragraphs.map((paragraph) => (
                <p className="m-0" key={paragraph.slice(0, 32)}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-[var(--border-light)] bg-white p-7 shadow-xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
            <span className="font-mono text-[9.5px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase">
              {outsourcing.cardEyebrow}
            </span>
            <h3 className="mt-2 mb-0 font-sans text-[18px] font-semibold tracking-[-.02em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              {outsourcing.cardHeading}
            </h3>
            <div className="mt-5 divide-y divide-[var(--border-light)] dark:divide-[var(--border-dark)]">
              {outsourcing.cardItems.map((item) => (
                <div className="py-3.5 first:pt-0 last:pb-0" key={item.title}>
                  <div className="font-sans text-[12.5px] font-semibold text-[var(--text-primary)] dark:text-[var(--text-light)]">
                    {item.title}
                  </div>
                  <p className="mt-1 mb-0 text-[11.5px] leading-[1.6] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--border-light)] bg-[var(--surface-hero)] py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
        <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-[0.85fr_1.15fr] items-center gap-12 max-[900px]:grid-cols-1 max-[560px]:w-[calc(100%-32px)]">
          <div className="relative flex items-center justify-center py-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-52 w-52 rounded-full opacity-55 blur-2xl"
              style={{
                background: "radial-gradient(circle, color-mix(in srgb, var(--accent) 22%, transparent), transparent 70%)",
              }}
            />
            <svg
              viewBox="0 0 120 132"
              fill="none"
              className="relative h-36 w-36"
              aria-hidden="true"
            >
              <path
                d="M60 10L104 28V62C104 91 85.2 114.6 60 123C34.8 114.6 16 91 16 62V28L60 10Z"
                fill="var(--accent-soft)"
                stroke="var(--accent)"
                strokeWidth="2.2"
              />
              <path
                d="M44 66L55 77L78 54"
                stroke="var(--accent)"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              <span>{securityBanner.eyebrow}</span>
            </div>
            <h2 className="mt-3 mb-0 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              {securityBanner.heading}
            </h2>
            <p className="mt-4 mb-0 max-w-[540px] text-[13.5px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              {securityBanner.description}
            </p>
            <Link
              href={securityBanner.ctaHref}
              className="mt-6 inline-flex min-h-10 items-center rounded-[6px] bg-[var(--accent)] px-5 text-[12.5px] font-semibold text-white shadow-xs transition hover:bg-[var(--accent-hover)]"
            >
              {securityBanner.ctaLabel}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
