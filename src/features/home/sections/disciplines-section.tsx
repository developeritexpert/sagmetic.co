import Link from "next/link";

const disciplines = [
  {
    number: "01",
    title: "Custom Software & Application Development",
    description:
      "Purpose-built software, web and mobile applications designed around your business workflows, requirements and long-term goals.",
    action: "Custom software solutions",
    href: "/services",
  },
  {
    number: "02",
    title: "AI Development & Intelligent Automation",
    description:
      "AI-powered applications, intelligent agents, chatbots and automated workflows that help businesses reduce manual work and improve efficiency.",
    action: "AI development services",
    href: "/ai",
  },
  {
    number: "03",
    title: "CRM, ERP & Business Automation",
    description:
      "Connected CRM, ERP and business automation solutions that streamline customer management, sales processes and everyday operations.",
    action: "CRM and business automation",
    href: "/enterprise",
  },
  {
    number: "04",
    title: "UI/UX & Digital Product Design",
    description:
      "User-focused digital experiences, intuitive interfaces and interactive prototypes designed to make products easier to use.",
    action: "UI/UX design services",
    href: "/ux-ui",
  },
  {
    number: "05",
    title: "API Development & System Integration",
    description:
      "Custom APIs and third-party integrations that connect business applications, synchronize data and simplify complex workflows.",
    action: "API integration solutions",
    href: "/api",
  },
  {
    number: "06",
    title: "Cloud, DevOps & Infrastructure",
    description:
      "Cloud application development, infrastructure management and DevOps solutions that support reliable application deployment and performance.",
    action: "Cloud and DevOps services",
    href: "/devops",
  },
  {
    number: "07",
    title: "Software Testing & Quality Assurance",
    description:
      "Functional, manual, automated, performance and API testing to identify issues and improve software quality before release.",
    action: "Software testing services",
    href: "/testing",
  },
  {
    number: "08",
    title: "Software Modernization & IT Consulting",
    description:
      "Modernize legacy applications, improve existing systems and make informed technology decisions with practical software consulting.",
    action: "Modernization and consulting",
    href: "/software-modernization",
  },
  {
    number: "09",
    title: "Dedicated Development Teams & Staff Augmentation",
    description:
      "Extend your in-house capabilities with dedicated developers and technical professionals aligned with your project requirements.",
    action: "Dedicated development teams",
    href: "/dedicated-teams",
  },
  {
    number: "10",
    title: "Digital Marketing & Growth",
    description:
      "SEO, paid advertising, social media, content and email marketing strategies that help businesses attract audiences and generate leads.",
    action: "Digital marketing services",
    href: "/marketing-agencies",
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
          <div className="mt-4 font-mono text-xs font-bold tracking-[.08em] text-[var(--text-primary)] uppercase dark:text-white max-[560px]:hidden">Our Services</div>
          <div className="mt-1 font-mono text-[11px] leading-[1.4] font-medium tracking-[.08em] text-[var(--text-secondary)] uppercase dark:text-zinc-300 max-[560px]:mt-2 max-[560px]:text-[8px]">10 ways to build &amp; grow</div>
        </div>
        <div className="pt-1">
          <h2 className="m-0 max-w-[850px] text-[clamp(42px,5vw,68px)] leading-[.98] font-medium tracking-[-.058em] text-[var(--text-heading)] dark:text-[var(--text-light)] max-[560px]:text-[35px]">
            10 ways to build, innovate and grow with technology
          </h2>
          <p className="mt-6 mb-0 max-w-[760px] text-[clamp(16px,1.7vw,21px)] leading-[1.45] tracking-[-.015em] text-[var(--text-body)] dark:text-[var(--text-muted-light)] max-[560px]:mt-4 max-[560px]:text-[14px] max-[560px]:leading-[1.5]">
            Each organization presents distinct technological requirements. Whether engineering tailor-made software solutions, incorporating artificial intelligence, updating legacy platforms, or expanding your engineering capacity, we leverage technical mastery to translate intricate business goals into robust digital systems.
          </p>
          <p className="mt-4 mb-0 max-w-[760px] text-[clamp(14px,1.35vw,17px)] leading-[1.5] text-[var(--text-muted)] dark:text-[var(--text-muted-light)] max-[560px]:text-[13px]">
            Discover our suite of <Link className="text-[var(--accent-deep)] underline decoration-[var(--accent-deep)]/40 underline-offset-4 transition-colors hover:text-[var(--accent-strong)] dark:text-[var(--tone-aaa6ff)] dark:hover:text-white" href="/services">software development and technology services</Link>, architected to accelerate digital transformation, optimize enterprise workflows, and scale with certainty.
          </p>
        </div>
      </div>

      <div className="border-b border-[var(--tone-171b1d)] dark:border-[var(--border-dark)]">
        {disciplines.map((discipline) => (
          <Link
            className="group grid min-h-[122px] grid-cols-[7.2%_41.3%_41.5%_10%] items-start border-b border-[var(--border-light)] px-[14px] py-[25px] transition-colors duration-200 hover:bg-[var(--surface-hover)] focus-visible:bg-[var(--surface-hover)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent)] dark:border-[var(--border-dark)] dark:hover:bg-[var(--tone-182023)] dark:focus-visible:bg-[var(--tone-182023)] max-[760px]:min-h-[112px] max-[760px]:grid-cols-[7%_38%_43%_12%] max-[760px]:py-5 max-[560px]:min-h-0 max-[560px]:grid-cols-[42px_1fr_auto] max-[560px]:gap-x-3 max-[560px]:gap-y-2 max-[560px]:px-[9px] max-[560px]:py-4"
            href={discipline.href}
            key={discipline.number}
          >
            <span className="pt-1 font-mono text-[10px] tracking-[.08em] text-[var(--text-muted)] transition-colors group-hover:text-[var(--accent)] dark:text-[var(--text-muted-light)]">{discipline.number}</span>
            <h3 className="m-0 pr-5 text-[clamp(17px,1.8vw,25px)] leading-[1.2] font-medium tracking-[-.035em] text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-hover)] dark:text-[var(--text-light)] dark:group-hover:text-[var(--tone-aaa6ff)] max-[560px]:pr-1 max-[560px]:text-[16px]">
              {discipline.title}
            </h3>
            <p className="m-0 max-w-[390px] text-[clamp(13px,1.25vw,17px)] leading-[1.5] text-[var(--text-muted)] dark:text-[var(--text-muted-light)] max-[560px]:col-start-2 max-[560px]:row-start-2 max-[560px]:text-[12px]">{discipline.description}</p>
            <span className="justify-self-end pt-1 font-mono text-[10px] text-[var(--accent-deep)] transition-transform duration-200 group-hover:translate-x-1 dark:text-[var(--tone-aaa6ff)] max-[560px]:col-start-3 max-[560px]:row-start-1" aria-hidden="true">{discipline.action} <span className="ml-1">→</span></span>
          </Link>
        ))}
      </div>
    </section>
  );
}
