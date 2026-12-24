const disciplines = [
  {
    number: "01",
    title: "Custom Software Development",
    description:
      "Line-of-business systems modeled on how your company actually works, instead of the way an off-the-shelf tool assumes you do.",
    href: "/services",
  },
  {
    number: "02",
    title: "Web Application Development",
    description:
      "Fast, accessible web apps in React, Next.js, Rails, and Django, server-rendered where it matters for SEO and speed.",
    href: "/web",
  },
  {
    number: "03",
    title: "Mobile App Development",
    description:
      "Native iOS and Android, or one React Native codebase when the roadmap doesn't justify two. Store submission included.",
    href: "/mobile",
  },
  {
    number: "04",
    title: "SaaS Product Development",
    description:
      "Multi-tenant architecture, billing, roles, and usage metering built in from the first sprint rather than retrofitted later.",
    href: "/saas",
  },
  {
    number: "05",
    title: "MVP Development",
    description:
      "A narrow, genuinely usable first release in six to ten weeks — enough product to put in front of real users and learn something.",
    href: "/mvp",
  },
  {
    number: "06",
    title: "Enterprise Software Development",
    description:
      "SSO, granular permissions, audit trails, and procurement-grade documentation for software that has to pass a security review.",
    href: "/enterprise",
  },
  {
    number: "07",
    title: "API Development & Integration",
    description:
      "REST and GraphQL APIs, webhook infrastructure, and the unglamorous integration work that makes two systems agree on the truth.",
    href: "/api",
  },
  {
    number: "08",
    title: "Cloud & DevOps Engineering",
    description:
      "AWS, GCP, and Azure environments defined in Terraform, with CI/CD, staged rollouts, and alerting that reaches a human.",
    href: "/devops",
  },
  {
    number: "09",
    title: "QA & Software Testing",
    description:
      "Automated unit, integration, and end-to-end suites, plus load and regression testing, so a release stops being a gamble.",
    href: "/testing",
  },
  {
    number: "10",
    title: "Legacy Modernization",
    description:
      "Incremental migrations off aging stacks — route by route, table by table — while the old system keeps serving customers.",
    href: "/software-modernization",
  },
  {
    number: "11",
    title: "AI & Machine Learning",
    description:
      "Agents, retrieval pipelines, and private LLM deployments wired into your existing data, with evaluation harnesses to prove they work.",
    href: "/ai",
  },
  {
    number: "12",
    title: "Staff Augmentation",
    description:
      "Senior engineers embedded in your team, your sprints, and your repo — with a defined ramp-off instead of an indefinite invoice.",
    href: "/staffing",
  },
];

export function DisciplinesSection() {
  return (
    <section className="mx-auto mt-[150px] w-[calc(100%-48px)] max-w-[1160px] border-t border-[var(--tone-171b1d)] bg-white bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px)] bg-[length:8.333%_100%] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:mt-8 max-[560px]:w-[calc(100%-32px)]">
      <div className="grid grid-cols-[26%_74%] border-b border-[var(--border-light)] px-[14px] py-5 dark:border-[var(--border-dark)] max-[760px]:grid-cols-[100px_1fr] max-[560px]:grid-cols-[58px_1fr] max-[560px]:px-[9px] max-[560px]:py-4">
        <div className="pr-4 pt-2 max-[760px]:pr-3">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent)] text-white shadow-sm max-[560px]:h-10 max-[560px]:w-10">
            <svg className="h-6 w-6 max-[560px]:h-4 max-[560px]:w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="3" width="7" height="7" rx="1.5" />
              <rect x="14" y="3" width="7" height="7" rx="1.5" />
              <rect x="3" y="14" width="7" height="7" rx="1.5" />
              <rect x="14" y="14" width="7" height="7" rx="1.5" />
            </svg>
          </div>
          <div className="mt-4 font-mono text-xs font-bold tracking-[.08em] text-[var(--text-primary)] uppercase dark:text-white max-[560px]:hidden">12 Disciplines</div>
          <div className="mt-1 font-mono text-[11px] leading-[1.4] font-medium tracking-[.08em] text-[var(--text-secondary)] uppercase dark:text-zinc-300 max-[560px]:mt-2 max-[560px]:text-[8px]">Software development services</div>
        </div>
        <div className="pt-1">
          <h2 className="m-0 max-w-[850px] text-[clamp(42px,5vw,68px)] leading-[.98] font-medium tracking-[-.058em] text-[var(--text-heading)] dark:text-[var(--text-light)] max-[560px]:text-[35px]">
            Twelve disciplines, one accountable team
          </h2>
          <p className="mt-6 mb-0 max-w-[700px] text-[clamp(16px,1.8vw,23px)] leading-[1.42] tracking-[-.015em] text-[var(--text-body)] dark:text-[var(--text-muted-light)] max-[560px]:mt-4 max-[560px]:text-[14px] max-[560px]:leading-[1.5]">
            Most projects need more than one of these, and the seams between them are where outsourced builds usually fail. As a full-cycle software development company, we staff the whole path — discovery through production support — so nothing falls into a gap between vendors. See the full range of our <a className="text-[var(--accent-deep)] underline decoration-[var(--accent-deep)]/40 underline-offset-4 transition-colors hover:text-[var(--accent-strong)] dark:text-[var(--tone-aaa6ff)] dark:hover:text-white" href="/services">software development services</a>.
          </p>
        </div>
      </div>

      <div className="border-b border-[var(--tone-171b1d)] dark:border-[var(--border-dark)]">
        {disciplines.map((discipline) => (
          <a
            className="group grid min-h-[122px] grid-cols-[7.2%_41.3%_41.5%_10%] items-start border-b border-[var(--border-light)] px-[14px] py-[25px] transition-colors duration-200 hover:bg-[var(--surface-hover)] focus-visible:bg-[var(--surface-hover)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent)] dark:border-[var(--border-dark)] dark:hover:bg-[var(--tone-182023)] dark:focus-visible:bg-[var(--tone-182023)] max-[760px]:min-h-[112px] max-[760px]:grid-cols-[7%_38%_43%_12%] max-[760px]:py-5 max-[560px]:min-h-0 max-[560px]:grid-cols-[42px_1fr_auto] max-[560px]:gap-x-3 max-[560px]:gap-y-2 max-[560px]:px-[9px] max-[560px]:py-4"
            href={discipline.href}
            key={discipline.number}
          >
            <span className="pt-1 font-mono text-[10px] tracking-[.08em] text-[var(--text-muted)] transition-colors group-hover:text-[var(--accent)] dark:text-[var(--text-muted-light)]">{discipline.number}</span>
            <h3 className="m-0 pr-5 text-[clamp(17px,1.8vw,25px)] leading-[1.2] font-medium tracking-[-.035em] text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-hover)] dark:text-[var(--text-light)] dark:group-hover:text-[var(--tone-aaa6ff)] max-[560px]:pr-1 max-[560px]:text-[16px]">
              {discipline.title}
            </h3>
            <p className="m-0 max-w-[390px] text-[clamp(13px,1.25vw,17px)] leading-[1.5] text-[var(--text-muted)] dark:text-[var(--text-muted-light)] max-[560px]:col-start-2 max-[560px]:row-start-2 max-[560px]:text-[12px]">{discipline.description}</p>
            <span className="justify-self-end pt-1 font-mono text-[10px] text-[var(--tone-4942c9)] transition-transform duration-200 group-hover:translate-x-1 dark:text-[var(--tone-aaa6ff)] max-[560px]:col-start-3 max-[560px]:row-start-1" aria-hidden="true">{discipline.href} <span className="ml-1">→</span></span>
          </a>
        ))}
      </div>
    </section>
  );
}
