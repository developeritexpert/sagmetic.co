import Image from "next/image";
import Link from "next/link";
import { StatCounter } from "@/components/stat-counter";
import { ViewportAnimation } from "@/components/viewport-animation";

const projectOptions = [
  { number: "01", title: "Build a new software product", description: "Have an idea worth building? We turn business concepts into custom software, web applications, mobile apps and scalable SaaS products.", action: "Explore Custom Software Development", href: "/services" },
  { number: "02", title: "Upgrade your existing technology", description: "Outdated systems shouldn't hold your business back. Modernize applications, connect disconnected platforms and improve the way your technology works.", action: "Explore Software Modernization", href: "/software-modernization" },
  { number: "03", title: "Make AI work for your business", description: "Move beyond AI experimentation. Build intelligent applications, AI agents and automated workflows that solve real business problems.", action: "Explore AI Development Services", href: "/ai" },
  { number: "04", title: "Scale your development team", description: "Get the technical expertise your projects need. Extend your capabilities with dedicated developers and flexible development teams.", action: "Explore Dedicated Development Teams", href: "/dedicated-teams" },
];

const clients = [
  { name: "eLiving Furniture", src: "/home-page/eliving-furniture.webp" },
  { name: "HLTH Code", src: "/home-page/hlth-code.webp" },
  { name: "MAJC AI", src: "/home-page/majc-ai.webp" },
  { name: "INSTORE Mag", src: "/home-page/instore-mag.webp" },
  { name: "Vertiqo Group", src: "/home-page/vertiqo-group.webp", showLabel: true },
  { name: "In Memory Of You", src: "/home-page/in-memory-of-you.webp", darkPill: true },
  { name: "Elysia Retreats", src: "/home-page/elysia-retreats.webp", showLabel: true },
];

const companyStats = [
  { value: "13+", count: 13, suffix: "+", duration: 900, label: "Years of Experience", note: "Software engineering" },
  { value: "50+", count: 50, suffix: "+", duration: 1200, label: "Skilled Professionals", note: "Senior engineers & leads" },
  { value: "5,500+", count: 5500, suffix: "+", duration: 1600, label: "Projects Delivered Worldwide", note: "Web, mobile, SaaS, AI" },
  { value: "97%", count: 97, suffix: "%", duration: 1900, label: "Client Retention Rate", note: "Long-term partnerships" },
  { value: "99%", count: 99, suffix: "%", duration: 2200, label: "Client Satisfaction Rate", note: "Verified delivery" },
  { value: "99.9%", count: 99, suffix: ".9%", duration: 2500, label: "On-Time Delivery Rate", note: "Predictable sprints" },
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
            <Link className="flex min-h-[178px] flex-col rounded-[5px] border border-[var(--border-light)] bg-white/[.88] p-4 transition hover:-translate-y-[3px] hover:border-[var(--accent-soft)] hover:shadow-[0_9px_24px_var(--shadow-accent)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]/90 max-[560px]:min-h-[155px]" href={option.href} key={option.number}>
              <div className="flex items-center justify-between font-mono text-[8px] font-medium text-[var(--text-muted)]">
                <span>{option.number}</span><span className="font-sans text-[13px] text-[var(--accent)]" aria-hidden="true">↗</span>
              </div>
              <h3 className="mt-[18px] mb-[7px] font-sans text-sm leading-[1.25] font-semibold tracking-[-.025em] text-[var(--text-primary)] dark:text-[var(--text-light)]">{option.title}</h3>
              <p className="m-0 text-[10px] leading-[1.55] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">{option.description}</p>
              <span className="mt-auto flex items-center gap-[7px] pt-[15px] text-[9px] font-semibold text-[var(--accent-deep)]">{option.action}<b className="text-xs font-normal" aria-hidden="true">→</b></span>
            </Link>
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
                    <li
                      className="clients-marquee-item group/logo relative flex min-h-[76px] shrink-0 items-center justify-center border-r border-[var(--border-light)] bg-white/80 px-7 py-3 dark:border-[var(--border-dark)] dark:bg-zinc-900/60"
                      key={client.name}
                      title={client.name}
                    >
                      <div
                        className={`flex items-center gap-2.5 transition-transform duration-200 group-hover/logo:scale-105 ${
                          "darkPill" in client && client.darkPill
                            ? "rounded-lg bg-[#18181B] px-3.5 py-1.5 shadow-xs"
                            : ""
                        }`}
                      >
                        <Image
                          className={`w-auto object-contain ${
                            "showLabel" in client && client.showLabel
                              ? "h-[32px] max-w-[36px] rounded-md"
                              : "h-[30px] max-w-[130px]"
                          }`}
                          src={client.src}
                          alt={isDuplicate ? "" : client.name}
                          width={160}
                          height={50}
                        />
                        {"showLabel" in client && client.showLabel ? (
                          <span className="font-sans text-sm font-bold tracking-tight whitespace-nowrap text-[#09090B] dark:text-white">
                            {client.name}
                          </span>
                        ) : null}
                      </div>
                      <span className="pointer-events-none absolute bottom-1 left-1/2 z-10 -translate-x-1/2 rounded bg-[#09090B] px-2 py-0.5 font-mono text-[9px] font-semibold whitespace-nowrap text-white opacity-0 shadow-xs transition-opacity duration-200 group-hover/logo:opacity-100">
                        {client.name}
                      </span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </ViewportAnimation>
        </div>

        <div className="grid grid-cols-6 border-b border-[var(--tone-171b1d)] py-8 dark:border-[var(--border-dark)] max-[1024px]:grid-cols-3 max-[1024px]:gap-y-6 max-[560px]:grid-cols-2 max-[560px]:gap-y-5">
          {companyStats.map((stat, index) => (
            <div
              className={`min-w-0 border-r border-[var(--border-light)] px-3.5 last:border-r-0 dark:border-[var(--border-dark)] ${
                index === 0 ? "pl-3" : ""
              } max-[1024px]:nth-[3]:border-r-0 max-[560px]:nth-[2n]:border-r-0 max-[560px]:nth-[3]:border-r`}
              key={stat.label}
            >
              <StatCounter
                target={stat.count}
                duration={stat.duration}
                prefix={"prefix" in stat && typeof stat.prefix === "string" ? stat.prefix : undefined}
                suffix={"suffix" in stat && typeof stat.suffix === "string" ? stat.suffix : undefined}
                finalValue={stat.value}
                className="!text-[clamp(24px,2.7vw,38px)]"
              />
              <div className="mt-1 font-mono text-[8px] leading-[1.45] font-semibold tracking-[.08em] text-[var(--text-label)] uppercase dark:text-[var(--text-light)]">
                {stat.label}
              </div>
              <p className="mt-1.5 mb-0 text-[10px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                {stat.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
