import Link from "next/link";
import Image from "next/image";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import { ViewportAnimation } from "@/components/viewport-animation";
import {
  DesignPrinciplesCarousel,
  ProjectCarousel,
} from "./ux-ui-carousels";

const clientLogos = [
  { name: "Salesforce", src: "/clients/salesforce.svg" },
  { name: "Pepsi", src: "/clients/pepsi.svg" },
  { name: "Groupon", src: "/clients/groupon.svg" },
  { name: "Oracle", src: "/clients/oracle.png" },
  { name: "Staples", src: "/clients/staples.svg" },
  { name: "Monumetric", src: "/clients/monumetric.svg" },
];

const outcomes = [
  {
    number: "01",
    title: "Make the next step obvious",
    description:
      "Clear hierarchy and helpful interactions guide people through a task without making them stop to figure out the interface.",
  },
  {
    number: "02",
    title: "Build confidence at every turn",
    description:
      "Consistent patterns, useful feedback, and accessible details make a product feel dependable from the first visit.",
  },
  {
    number: "03",
    title: "Give your brand a real presence",
    description:
      "A distinctive visual system carries your brand into the moments where customers actually use your product.",
  },
  {
    number: "04",
    title: "Design for the whole journey",
    description:
      "We connect discovery, onboarding, core workflows, and return visits into one coherent customer experience.",
  },
];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 16 16" fill="none">
      <path
        d="M2.5 8h10m-4-4 4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ProductPreview() {
  return (
    <div
      aria-label="Illustration of a thoughtfully designed product dashboard"
      className="relative mx-auto w-full max-w-[530px] px-4 pb-8 pt-5 max-[760px]:max-w-[570px] max-[560px]:px-0"
      role="img"
    >
      <div className="absolute top-[15%] left-[5%] h-[72%] w-[90%] rotate-[-5deg] rounded-[26px] bg-[#f1d8d5]" />
      <div className="relative overflow-hidden rounded-[18px] border border-[#e4e6e5] bg-white shadow-[0_26px_75px_rgba(29,35,36,.13)]">
        <div className="flex h-12 items-center justify-between border-b border-[#eceeed] px-5">
          <div className="flex items-center gap-2">
            <span className="grid h-6 w-6 place-items-center rounded-md bg-[var(--accent)] text-[11px] font-semibold text-white">S</span>
            <span className="text-[11px] font-semibold text-[#303638]">Studio</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-14 rounded-full bg-[#f0f1f0]" />
            <span className="grid h-6 w-6 place-items-center rounded-full bg-[#f2e7e4] text-[8px] font-semibold text-[#8d4a42]">AM</span>
          </div>
        </div>
        <div className="grid min-h-[330px] grid-cols-[128px_1fr] max-[560px]:min-h-[280px] max-[560px]:grid-cols-[84px_1fr]">
          <div className="border-r border-[#eceeed] bg-[#fbfbfa] p-4 max-[560px]:px-2.5">
            <span className="mb-5 block h-2 w-14 rounded-full bg-[#dfe2e1]" />
            <div className="space-y-3">
              {["Overview", "Projects", "Insights", "Settings"].map((item, index) => (
                <div
                  className={`flex items-center gap-2 rounded-md px-2 py-2 ${index === 0 ? "bg-[#fcecea] text-[var(--accent)]" : "text-[#92999a]"}`}
                  key={item}
                >
                  <span className={`h-2.5 w-2.5 rounded-[3px] ${index === 0 ? "bg-[var(--accent)]" : "bg-[#d8dcdb]"}`} />
                  <span className="text-[8px] font-medium max-[560px]:text-[7px]">{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-14 rounded-lg bg-[#f1f3f2] p-2.5 max-[560px]:mt-8 max-[560px]:px-1.5">
              <span className="mb-2 block h-1.5 w-12 rounded-full bg-[#d7dcda]" />
              <span className="block h-1.5 w-16 rounded-full bg-[#e1e4e3]" />
            </div>
          </div>
          <div className="p-5 max-[560px]:p-3.5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="block text-[8px] text-[#92999a]">MONDAY, OCTOBER 21</span>
                <span className="mt-1.5 block text-[17px] font-semibold tracking-[-.04em] text-[#202728] max-[560px]:text-[14px]">Good morning, Alex</span>
              </div>
              <span className="rounded-md border border-[#e8eae9] px-2 py-1 text-[7px] text-[#697071]">Last 30 days⌄</span>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-2 max-[560px]:mt-4">
              {[
                ["Active users", "24.8k", "+12.4%"],
                ["Engagement", "68.2%", "+8.1%"],
                ["Conversions", "3,420", "+5.6%"],
              ].map(([label, value, change]) => (
                <div className="rounded-lg border border-[#eceeed] p-2.5 max-[560px]:p-2" key={label}>
                  <span className="block text-[7px] text-[#878f90] max-[560px]:text-[6px]">{label}</span>
                  <span className="mt-1.5 block text-[14px] font-semibold tracking-[-.04em] text-[#282f30] max-[560px]:text-[11px]">{value}</span>
                  <span className="mt-1 block text-[7px] text-[#43896c]">{change}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 rounded-lg border border-[#eceeed] p-3">
              <div className="flex items-center justify-between">
                <span className="text-[8px] font-semibold text-[#363d3e]">Usage over time</span>
                <span className="text-[7px] text-[#92999a]">This month</span>
              </div>
              <svg aria-hidden="true" className="mt-3 h-[118px] w-full max-[560px]:h-[88px]" viewBox="0 0 300 118" fill="none" preserveAspectRatio="none">
                <path d="M0 94H300M0 64H300M0 34H300" stroke="#eef0ef" strokeDasharray="3 4" />
                <path d="M0 87C22 83 26 70 48 73S75 84 96 62 126 71 148 47s31 9 52-8 29 6 50-7 29-8 50-24" stroke="#dc2e27" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M0 87C22 83 26 70 48 73S75 84 96 62 126 71 148 47s31 9 52-8 29 6 50-7 29-8 50-24V118H0V87Z" fill="url(#chart-fill)" />
                <defs>
                  <linearGradient id="chart-fill" x1="150" y1="18" x2="150" y2="118" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#dc2e27" stopOpacity=".16" />
                    <stop offset="1" stopColor="#dc2e27" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute right-0 bottom-2 flex items-center gap-2 rounded-full border border-[#e8eae9] bg-white px-3 py-2 shadow-[0_8px_24px_rgba(29,35,36,.1)] max-[560px]:right-[-4px]">
        <span className="h-2 w-2 rounded-full bg-[#56a67a]" />
        <span className="text-[9px] font-medium text-[#424a4b]">Designed around people</span>
      </div>
    </div>
  );
}

function UxUiHero() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--border-light)] bg-[#fbfaf8] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
      <img
        src="/UI-Ux/hero%20bg.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#fbfaf8] via-[#fbfaf8]/80 to-transparent max-[900px]:from-[#fbfaf8]/95 max-[900px]:via-[#fbfaf8]/85"
      />
      <div className="relative mx-auto flex min-h-[650px] w-[min(1160px,calc(100%-48px))] items-center py-16 max-[900px]:min-h-0 max-[900px]:py-14 max-[560px]:w-[calc(100%-32px)] max-[560px]:py-11">
        <div className="relative z-10 max-w-[535px]">
          <p className="mb-6 flex items-center gap-2 font-mono text-[9px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase max-[560px]:mb-4">
            <span className="h-px w-7 bg-[var(--accent)]" />
            UX/UI design · Product thinking
          </p>
          <h1 className="m-0 font-sans text-[clamp(43px,6.1vw,76px)] leading-[.99] font-semibold tracking-[-.065em] text-[var(--text-hero)] dark:text-[var(--text-light-hero)]">
            Great products
            <br />
            feel <span className="text-[var(--accent)]">effortless.</span>
          </h1>
          <p className="mt-6 mb-0 max-w-[475px] text-[14px] leading-[1.75] text-[var(--text-body)] dark:text-[var(--text-light-muted)] max-[560px]:mt-4 max-[560px]:text-[13px]">
            We turn complex ideas into clear, useful digital experiences. From
            the first sketch to the final interaction, every detail has a
            purpose—and every screen feels like it belongs to your brand.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              className="inline-flex min-h-11 items-center gap-3 bg-[var(--accent)] px-5 text-[11px] font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
              href="/contact?topic=design"
            >
              Talk through your project <ArrowIcon />
            </Link>
            <a className="inline-flex min-h-11 items-center gap-2 px-3 text-[11px] font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent)] dark:text-[var(--text-light)]" href="#work">
              Explore our work <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-[var(--border-light)] pt-4 dark:border-[var(--border-dark)]">
            {["Research-led", "Made for real users", "Ready to build"].map((item) => (
              <span className="flex items-center gap-2 text-[9px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]" key={item}>
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function JourneySection() {
  return (
    <section className="bg-white py-24 dark:bg-[var(--surface-dark)] max-[760px]:py-16 max-[560px]:py-12">
      <ViewportAnimation className="ux-ui-reveal">
        <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-[.92fr_1.08fr] items-center gap-16 max-[900px]:grid-cols-1 max-[900px]:gap-9 max-[560px]:w-[calc(100%-32px)]">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--border-light)] bg-[#f7f6f3] shadow-sm dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
            <Image
              alt="Customer journey and UX architecture"
              className="object-cover"
              fill
              sizes="(max-width: 900px) calc(100vw - 32px), 520px"
              src="/UI-Ux/2.webp"
            />
          </div>
          <div>
            <p className="mb-3 font-mono text-[9px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
              Designed around the customer
            </p>
            <h2 className="m-0 max-w-[560px] text-[clamp(34px,4.2vw,54px)] leading-[1.03] font-semibold tracking-[-.055em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              Create a journey that feels natural at every step.
            </h2>
            <p className="mt-5 mb-0 text-[13px] leading-[1.8] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              A digital product can meet people at many different points: a
              first introduction, a quick question, or a task they return to
              every day. Thoughtful UX helps each person understand where they
              are and what they can do next.
            </p>
            <p className="mt-4 mb-0 text-[13px] leading-[1.8] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              We bring those moments together with clear information,
              consistent interactions, and interfaces that feel unmistakably
              yours.
            </p>
          </div>
        </div>
      </ViewportAnimation>
    </section>
  );
}

function QuickReplySection() {
  return (
    <section className="relative overflow-hidden border-y border-[var(--border-light)] bg-[#f5f1ee] py-12 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] max-[560px]:py-9">
      <ViewportAnimation className="ux-ui-reveal">
        <div className="mx-auto flex w-[min(1160px,calc(100%-48px))] items-center justify-between gap-8 max-[700px]:items-start max-[700px]:flex-col max-[560px]:w-[calc(100%-32px)]">
          <div>
            <p className="mb-2 font-mono text-[9px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
              A good place to start
            </p>
            <h2 className="m-0 text-[clamp(24px,3vw,34px)] leading-[1.1] font-semibold tracking-[-.04em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              Let&apos;s talk about the experience you want to create.
            </h2>
            <p className="mt-2 mb-0 text-[11px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              Tell us what your customers need. We&apos;ll help you shape a
              practical first step.
            </p>
          </div>
          <Link
            className="inline-flex min-h-11 shrink-0 items-center gap-3 bg-[var(--accent)] px-5 text-[11px] font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
            href="/contact?topic=design"
          >
            Contact our team <ArrowIcon />
          </Link>
        </div>
      </ViewportAnimation>
    </section>
  );
}

function RoiSection() {
  return (
    <section className="bg-white py-20 dark:bg-[var(--surface-dark)] max-[760px]:py-14 max-[560px]:py-11">
      <ViewportAnimation className="ux-ui-reveal">
        <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-[.82fr_1.18fr] gap-16 max-[900px]:grid-cols-1 max-[900px]:gap-7 max-[560px]:w-[calc(100%-32px)]">
          <div>
            <p className="mb-3 font-mono text-[9px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
              Design with intent
            </p>
            <h2 className="m-0 text-[clamp(34px,4.2vw,52px)] leading-[1.03] font-semibold tracking-[-.055em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              Better experiences can move your business forward.
            </h2>
          </div>
          <div className="space-y-4">
            <p className="m-0 text-[13px] leading-[1.8] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              A useful product still has to be easy to navigate. When customers
              meet confusing flows, inconsistent patterns, or avoidable
              friction, they may choose another way to get the job done.
            </p>
            <p className="m-0 text-[13px] leading-[1.8] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              Investing in UX and UI gives every interaction a reason to be
              there. We combine practical research, clear structure, and a
              distinctive visual system to help your product work harder for
              the people who use it.
            </p>
          </div>
        </div>
      </ViewportAnimation>
    </section>
  );
}

function OutcomesSection() {
  return (
    <section className="border-y border-[var(--border-light)] bg-[#f7f7f5] py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] max-[760px]:py-14 max-[560px]:py-11">
      <ViewportAnimation className="ux-ui-reveal">
        <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-[.72fr_1.28fr] gap-14 max-[900px]:grid-cols-1 max-[900px]:gap-8 max-[560px]:w-[calc(100%-32px)]">
          <div>
            <p className="mb-3 font-mono text-[9px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
              Why invest in UX/UI?
            </p>
            <h2 className="m-0 text-[clamp(34px,4vw,50px)] leading-[1.03] font-semibold tracking-[-.055em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              Make every detail work for your audience.
            </h2>
            <div className="relative mt-7 flex h-[112px] items-center gap-3 overflow-hidden border border-[var(--border-light)] bg-white p-4 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
              <span className="grid h-12 w-12 place-items-center rounded-full border border-[var(--accent)]/30 bg-[var(--accent-soft)] text-[var(--accent)]">
                <svg aria-hidden="true" className="h-6 w-6" viewBox="0 0 24 24" fill="none">
                  <path d="M4 12h5l2-7 3 14 2-7h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <div className="flex-1">
                <span className="block h-2 w-24 rounded bg-[#e6e8e7]" />
                <span className="mt-2 block h-2 w-40 max-w-full rounded bg-[#eff0ef]" />
                <span className="mt-2 block h-2 w-32 max-w-[80%] rounded bg-[#eff0ef]" />
              </div>
              <span className="absolute right-4 top-4 h-2 w-2 rounded-full bg-[#56a67a] animate-pulse" />
            </div>
          </div>
          <div className="grid grid-cols-2 border-t border-l border-[var(--border-light)] dark:border-[var(--border-dark)] max-[560px]:grid-cols-1">
            {outcomes.map((outcome) => (
              <article className="min-h-[180px] border-r border-b border-[var(--border-light)] p-5 dark:border-[var(--border-dark)] max-[560px]:min-h-0" key={outcome.number}>
                <span className="font-mono text-[9px] font-semibold tracking-[.1em] text-[var(--accent)]">{outcome.number}</span>
                <h3 className="mt-4 mb-2 text-[14px] font-semibold tracking-[-.03em] text-[var(--text-heading)] dark:text-[var(--text-light)]">{outcome.title}</h3>
                <p className="m-0 max-w-[350px] text-[10px] leading-[1.7] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">{outcome.description}</p>
              </article>
            ))}
          </div>
        </div>
      </ViewportAnimation>
    </section>
  );
}

export function UxUiPageSections() {
  return (
    <>
      <UxUiHero />
      <JourneySection />
      <ViewportAnimation className="ux-ui-reveal">
        <ProjectCarousel />
      </ViewportAnimation>
      <QuickReplySection />
      <RoiSection />
      <OutcomesSection />
      <ViewportAnimation className="ux-ui-reveal">
        <DesignPrinciplesCarousel />
      </ViewportAnimation>
      <BottomCtaSection
        bottomCta={{
          heading: "Let's make it feel right.",
          description:
            "Share what you're working on and what your customers need. We'll help you find a clear, useful direction for the next step.",
          primaryCta: { label: "Contact us", href: "/contact?topic=design" },
          secondaryCta: { label: "Explore Services", href: "/services" },
        }}
      />
    </>
  );
}
