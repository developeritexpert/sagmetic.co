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
    <section className="mx-auto mt-[150px] w-[calc(100%-48px)] max-w-[1160px] border-t border-[#171b1d] bg-white bg-[linear-gradient(to_right,rgba(24,30,32,.045)_1px,transparent_1px)] bg-[length:8.333%_100%] dark:border-[#596266] dark:bg-[#111719] max-[560px]:mt-8 max-[560px]:w-[calc(100%-32px)]">
      <div className="grid grid-cols-[26%_74%] border-b border-[#d7dada] px-[14px] py-5 dark:border-[#394245] max-[760px]:grid-cols-[100px_1fr] max-[560px]:grid-cols-[58px_1fr] max-[560px]:px-[9px] max-[560px]:py-4">
        <div className="pr-4 max-[760px]:pr-3">
          <div className="font-sans text-[clamp(82px,10.2vw,136px)] leading-[.82] font-medium tracking-[-.09em] text-[#4c5bff] max-[560px]:text-[66px]">01</div>
          <div className="mt-5 font-mono text-[9px] leading-[1.4] font-medium tracking-[.12em] text-[#555d60] uppercase dark:text-[#aab4b6] max-[560px]:mt-3 max-[560px]:text-[7px]">Software development services</div>
        </div>
        <div className="pt-1">
          <h2 className="m-0 max-w-[850px] text-[clamp(42px,5vw,68px)] leading-[.98] font-medium tracking-[-.058em] text-[#0d1011] dark:text-[#f4f5f4] max-[560px]:text-[35px]">
            Twelve disciplines, one accountable team
          </h2>
          <p className="mt-6 mb-0 max-w-[700px] text-[clamp(16px,1.8vw,23px)] leading-[1.42] tracking-[-.015em] text-[#454b4d] dark:text-[#b7c0c1] max-[560px]:mt-4 max-[560px]:text-[14px] max-[560px]:leading-[1.5]">
            Most projects need more than one of these, and the seams between them are where outsourced builds usually fail. As a full-cycle software development company, we staff the whole path — discovery through production support — so nothing falls into a gap between vendors. See the full range of our <a className="text-[#3732d8] underline decoration-[#3732d8]/40 underline-offset-4 transition-colors hover:text-[#1711b8] dark:text-[#aaa6ff] dark:hover:text-white" href="/services">software development services</a>.
          </p>
        </div>
      </div>

      <div className="border-b border-[#171b1d] dark:border-[#596266]">
        {disciplines.map((discipline) => (
          <a
            className="group grid min-h-[122px] grid-cols-[7.2%_41.3%_41.5%_10%] items-start border-b border-[#d7dada] px-[14px] py-[25px] transition-colors duration-200 hover:bg-[#f4f4f1] focus-visible:bg-[#f4f4f1] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#4c45f5] dark:border-[#394245] dark:hover:bg-[#182023] dark:focus-visible:bg-[#182023] max-[760px]:min-h-[112px] max-[760px]:grid-cols-[7%_38%_43%_12%] max-[760px]:py-5 max-[560px]:min-h-0 max-[560px]:grid-cols-[42px_1fr_auto] max-[560px]:gap-x-3 max-[560px]:gap-y-2 max-[560px]:px-[9px] max-[560px]:py-4"
            href={discipline.href}
            key={discipline.number}
          >
            <span className="pt-1 font-mono text-[10px] tracking-[.08em] text-[#727a7c] transition-colors group-hover:text-[#4c45f5] dark:text-[#aab4b6]">{discipline.number}</span>
            <h3 className="m-0 pr-5 text-[clamp(17px,1.8vw,25px)] leading-[1.2] font-medium tracking-[-.035em] text-[#171a1b] transition-colors group-hover:text-[#3933de] dark:text-[#f4f5f4] dark:group-hover:text-[#aaa6ff] max-[560px]:pr-1 max-[560px]:text-[16px]">
              {discipline.title}
            </h3>
            <p className="m-0 max-w-[390px] text-[clamp(13px,1.25vw,17px)] leading-[1.5] text-[#555d60] dark:text-[#adb6b7] max-[560px]:col-start-2 max-[560px]:row-start-2 max-[560px]:text-[12px]">{discipline.description}</p>
            <span className="justify-self-end pt-1 font-mono text-[10px] text-[#4942c9] transition-transform duration-200 group-hover:translate-x-1 dark:text-[#aaa6ff] max-[560px]:col-start-3 max-[560px]:row-start-1" aria-hidden="true">{discipline.href} <span className="ml-1">→</span></span>
          </a>
        ))}
      </div>
    </section>
  );
}
