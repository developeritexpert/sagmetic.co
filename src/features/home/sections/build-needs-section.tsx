import Image from "next/image";
import { StatCounter } from "@/components/stat-counter";
import { ViewportAnimation } from "@/components/viewport-animation";

const projectOptions = [
  { number: "01", title: "Build a new software product", description: "Turn your idea, requirements, or prototype into a working software application.", action: "Scope My Build", href: "/contact?offer=project" },
  { number: "02", title: "Modernize an existing system", description: "Replace aging infrastructure, eliminate technical debt, or improve an existing application.", action: "Discuss Modernization", href: "/contact?offer=modernization" },
  { number: "03", title: "Add AI to my business", description: "Explore AI agents, document intelligence, automation, or custom AI-powered applications.", action: "Assess My AI Opportunity", href: "/contact?offer=ai" },
  { number: "04", title: "Hire development capacity", description: "Add dedicated engineers or a complete development team to your existing roadmap.", action: "Explore Engineering Capacity", href: "/contact?offer=team" },
];

const clients = [
  { name: "Pepsi", src: "/clients/pepsi.svg" },
  { name: "Groupon", src: "/clients/groupon.svg" },
  { name: "Staples", src: "/clients/staples.svg" },
  { name: "Salesforce", src: "/clients/salesforce.svg" },
  { name: "Oracle", src: "/clients/oracle.png" },
  { name: "Monumetric", src: "/clients/monumetric.svg" },
  { name: "emoov", src: "/clients/emoov.svg" },
  { name: "LAW.co", src: "/clients/lawco.svg" },
];

const companyStats = [
  { value: "10+", count: 10, duration: 900, label: "Years building software", note: "Founded 2017" },
  { value: "300+", count: 300, duration: 1300, label: "Projects shipped", note: "Web, mobile, SaaS, AI" },
  { value: "2M+", count: 2, suffix: "M+", duration: 1700, label: "App downloads delivered", note: "Across client apps" },
  { value: "$10M+", count: 10, prefix: "$", suffix: "M+", duration: 2100, label: "Client revenue powered", note: "Systems in production" },
  { value: "100%", count: 100, suffix: "%", duration: 2500, label: "Code ownership to you", note: "From the first commit" },
];

export function BuildNeedsSection() {
  return (
    <section className="mx-auto w-[calc(100%-48px)] max-w-[1160px] border-t border-[var(--tone-121719)] bg-white bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px)] bg-[length:8.333%_100%] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:w-[calc(100%-32px)]">
      <div className="pt-[37px] max-[560px]:pt-7">
        <div className="flex flex-col items-start gap-2 pb-5 max-[560px]:gap-[9px] max-[560px]:pb-[17px]">
          <span className="font-mono text-[9px] font-semibold tracking-[.14em] text-[var(--accent)] uppercase">A GOOD PLACE TO START</span>
          <h2 className="m-0 font-sans text-[clamp(35px,4.2vw,54px)] font-medium leading-[1.05] tracking-[-.055em] text-[var(--text-primary)] dark:text-[var(--text-light)] max-[560px]:text-4xl">What do you need to <em className="font-medium text-[var(--accent)]">build?</em></h2>
        </div>

        <div className="grid grid-cols-4 gap-3 max-[850px]:grid-cols-2 max-[560px]:grid-cols-1 max-[560px]:gap-[9px]">
          {projectOptions.map((option) => (
            <a className="flex min-h-[178px] flex-col rounded-[5px] border border-[var(--border-light)] bg-white/[.88] p-4 transition hover:-translate-y-[3px] hover:border-[var(--accent-soft)] hover:shadow-[0_9px_24px_var(--shadow-accent)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]/90 max-[560px]:min-h-[155px]" href={option.href} key={option.number}>
              <div className="flex items-center justify-between font-mono text-[8px] font-medium text-[var(--text-muted)]">
                <span>{option.number}</span><span className="font-sans text-[13px] text-[var(--accent)]" aria-hidden="true">↗</span>
              </div>
              <h3 className="mt-[18px] mb-[7px] font-sans text-sm leading-[1.25] font-semibold tracking-[-.025em] text-[var(--text-primary)] dark:text-[var(--text-light)]">{option.title}</h3>
              <p className="m-0 text-[10px] leading-[1.55] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">{option.description}</p>
              <span className="mt-auto flex items-center gap-[7px] pt-[15px] text-[9px] font-semibold text-[var(--accent-deep)]">{option.action}<b className="text-xs font-normal" aria-hidden="true">→</b></span>
            </a>
          ))}
        </div>

        <div className="mt-[17px] border-y border-[var(--tone-171b1d)] dark:border-[var(--border-dark)]">
          <div className="px-[11px] pt-[10px] pb-2 font-mono text-[8px] font-medium tracking-[.12em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">Software delivered for</div>
          <ViewportAnimation className="clients-marquee overflow-hidden border-t border-[var(--border-light)] dark:border-[var(--border-dark)]">
            <div className="clients-marquee-track flex w-max">
              {[false, true].map((isDuplicate) => (
                <ul
                  aria-hidden={isDuplicate || undefined}
                  aria-label={isDuplicate ? undefined : "Client logos"}
                  className="clients-marquee-group m-0 flex list-none p-0"
                  key={String(isDuplicate)}
                >
                  {clients.map((client) => (
                    <li className="clients-marquee-item grid min-h-[63px] shrink-0 place-items-center border-r border-[var(--border-light)] p-2 dark:border-[var(--border-dark)]" key={client.name}>
                      <Image className="h-[25px] w-auto max-w-[94%] object-contain brightness-0 opacity-[.82] dark:invert" src={client.src} alt={isDuplicate ? "" : client.name} width={160} height={50} />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </ViewportAnimation>
        </div>

        <div className="grid grid-cols-5 border-b border-[var(--tone-171b1d)] py-[25px] pt-[50px] pb-[35px] max-[850px]:grid-cols-3 max-[850px]:gap-y-[23px] max-[560px]:grid-cols-2 max-[560px]:gap-y-[21px] dark:border-[var(--border-dark)]">
          {companyStats.map((stat, index) => (
            <div className={`min-w-0 border-r border-[var(--border-light)] px-[15px] last:border-r-0 dark:border-[var(--border-dark)] ${index === 0 ? "pl-3" : ""} max-[850px]:nth-[3]:border-r-0 max-[850px]:nth-[4]:pl-3 max-[560px]:nth-[2n]:border-r-0 max-[560px]:nth-[3]:border-r dark:max-[560px]:nth-[3]:border-[var(--border-dark)]`} key={stat.label}>
              <StatCounter
                target={stat.count}
                duration={stat.duration}
                prefix={"prefix" in stat ? stat.prefix : undefined}
                suffix={"suffix" in stat ? stat.suffix : undefined}
                finalValue={stat.value}
              />
              <div className="font-mono text-[8px] leading-[1.5] font-semibold tracking-[.1em] text-[var(--text-label)] uppercase dark:text-[var(--text-light)]">{stat.label}</div>
              <p className="mt-[6px] mb-0 text-[10px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">{stat.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
