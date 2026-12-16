import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ViewportAnimation } from "@/components/viewport-animation";

const capabilities = [
  {
    number: "01",
    title: "Product flows",
    description:
      "Map the key moments from first use to the task that matters, and uncover awkward steps before they become expensive code.",
    icon: "flow",
  },
  {
    number: "02",
    title: "Interface concepts",
    description:
      "Explore visual directions and reusable patterns that make the experience feel clear, consistent, and true to your product.",
    icon: "layers",
  },
  {
    number: "03",
    title: "Clickable prototypes",
    description:
      "Connect realistic screens into a hands-on model your team can share, review, and use to make decisions together.",
    icon: "cursor",
  },
  {
    number: "04",
    title: "User validation",
    description:
      "Put the concept in front of representative users, learn where they hesitate, and refine the parts that need more clarity.",
    icon: "check",
  },
];

const stages = [
  {
    number: "01",
    label: "Frame",
    title: "Find the question worth answering.",
    text: "Align on the audience, the job they need to do, and the assumptions that matter most.",
  },
  {
    number: "02",
    label: "Explore",
    title: "Make the idea tangible.",
    text: "Sketch the structure, compare directions, and build just enough fidelity to show the experience.",
  },
  {
    number: "03",
    label: "Test",
    title: "Watch real people use it.",
    text: "Gather useful reactions, spot friction, and understand what people expect to happen next.",
  },
  {
    number: "04",
    label: "Refine",
    title: "Turn learning into a clear plan.",
    text: "Update the prototype and capture the product decisions your build team needs to move forward.",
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

function CapabilityIcon({ name }: { name: keyof typeof iconPaths }) {
  const paths = iconPaths;

  return (
    <span className="grid h-11 w-11 place-items-center border border-[var(--border-light)] bg-white text-[var(--accent)] transition-colors duration-300 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-white dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
      <svg
        aria-hidden="true"
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {paths[name]}
      </svg>
    </span>
  );
}

const iconPaths: Record<string, ReactNode> = {
    flow: (
      <>
        <circle cx="5" cy="6" r="2" />
        <circle cx="19" cy="18" r="2" />
        <path d="M7 6h5a3 3 0 0 1 3 3v6a3 3 0 0 0 3 3h1M5 8v7a3 3 0 0 0 3 3h9" />
      </>
    ),
    layers: (
      <>
        <path d="m12 3 9 5-9 5-9-5 9-5Z" />
        <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
      </>
    ),
    cursor: (
      <>
        <path d="m5 3 14 10-7 1-3 7L5 3Z" />
        <path d="m12 14 5 6" />
      </>
    ),
    check: (
      <>
        <path d="M12 3a9 9 0 1 0 9 9" />
        <path d="m8 12 3 3 9-10" />
      </>
    ),
};

function PrototypeCanvas() {
  return (
    <div
      aria-label="Animated preview of a clickable product prototype"
      className="prototype-scene relative mx-auto w-full max-w-[610px]"
      role="img"
    >
      <div aria-hidden="true" className="prototype-halo absolute inset-[8%] rounded-full" />
      <div aria-hidden="true" className="prototype-orbit absolute inset-[4%] rounded-full border border-white/10">
        <span className="prototype-orbit-dot absolute left-[14%] top-[20%] h-2.5 w-2.5 rounded-full bg-[#ff8178]" />
        <span className="prototype-orbit-dot prototype-orbit-dot--second absolute right-[16%] bottom-[15%] h-2 w-2 rounded-full bg-[#a7c7ff]" />
      </div>
      <div className="prototype-browser relative z-10 overflow-hidden rounded-[14px] border border-white/15 bg-[#fbfbfa] shadow-[0_35px_90px_rgba(0,0,0,.4)]">
        <div className="flex h-11 items-center gap-2 border-b border-[#e9ebea] bg-white px-4">
          <span className="h-2 w-2 rounded-full bg-[#ef8178]" />
          <span className="h-2 w-2 rounded-full bg-[#f0c86c]" />
          <span className="h-2 w-2 rounded-full bg-[#7ac59a]" />
          <div className="mx-auto flex h-6 w-[42%] items-center justify-center rounded-full bg-[#f3f4f3] font-mono text-[7px] text-[#949b9c]">
            preview.yourproduct.com
          </div>
        </div>
        <div className="grid min-h-[330px] grid-cols-[116px_1fr] max-[560px]:min-h-[255px] max-[560px]:grid-cols-[72px_1fr]">
          <aside className="border-r border-[#e9ebea] bg-white p-3 max-[560px]:px-2">
            <div className="mb-5 flex items-center gap-1.5">
              <span className="grid h-5 w-5 place-items-center rounded-md bg-[#171b1d] text-[8px] font-semibold text-white">N</span>
              <span className="text-[8px] font-semibold text-[#343b3c] max-[560px]:hidden">Northstar</span>
            </div>
            {["Overview", "Planning", "Research", "Settings"].map((item, index) => (
              <div
                className={`mb-1 flex items-center gap-2 rounded-md px-2 py-2 ${index === 1 ? "bg-[#fcecea] text-[#c33b34]" : "text-[#81898a]"}`}
                key={item}
              >
                <span className={`h-2 w-2 rounded-[2px] ${index === 1 ? "bg-[#dc2e27]" : "bg-[#d9dddc]"}`} />
                <span className="text-[7px] font-medium max-[560px]:hidden">{item}</span>
              </div>
            ))}
            <div className="mt-10 rounded-md bg-[#f2f3f2] p-2 max-[560px]:mt-6">
              <span className="block h-1 w-12 max-w-full rounded-full bg-[#dce0df]" />
              <span className="mt-1.5 block h-1 w-8 rounded-full bg-[#e6e8e7]" />
            </div>
          </aside>
          <div className="p-5 max-[560px]:p-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="block font-mono text-[7px] tracking-[.12em] text-[#969d9e] uppercase">Your workspace</span>
                <span className="mt-1 block text-[16px] font-semibold tracking-[-.04em] text-[#252b2c] max-[560px]:text-[12px]">A better way to plan</span>
              </div>
              <span className="rounded-full bg-[#e7f2eb] px-2 py-1 text-[7px] font-medium text-[#478263]">Prototype</span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <div className="rounded-lg border border-[#e9ebea] bg-white p-3 max-[560px]:p-2">
                <span className="block text-[7px] text-[#909798]">Project progress</span>
                <span className="mt-1 block text-[18px] font-semibold tracking-[-.04em] text-[#282f30] max-[560px]:text-[13px]">72%</span>
                <div className="mt-2 h-1 overflow-hidden rounded-full bg-[#eef0ef]">
                  <span className="prototype-progress block h-full w-[72%] rounded-full bg-[#dc2e27]" />
                </div>
              </div>
              <div className="rounded-lg border border-[#e9ebea] bg-white p-3 max-[560px]:p-2">
                <span className="block text-[7px] text-[#909798]">Next milestone</span>
                <span className="mt-2 block text-[11px] font-semibold text-[#282f30] max-[560px]:text-[8px]">Prototype review</span>
                <span className="mt-1 block text-[7px] text-[#909798]">Thursday · 10:30</span>
              </div>
            </div>
            <div className="mt-2 rounded-lg border border-[#e9ebea] bg-white p-3 max-[560px]:p-2">
              <div className="flex items-center justify-between">
                <span className="text-[8px] font-semibold text-[#353c3d]">Your next steps</span>
                <span className="text-[7px] text-[#909798]">View all</span>
              </div>
              {["Review the onboarding flow", "Share a note with your team", "Explore the new dashboard"].map((item, index) => (
                <div className="mt-2 flex items-center gap-2 border-t border-[#f0f1f0] pt-2" key={item}>
                  <span className={`grid h-3.5 w-3.5 place-items-center rounded-full border ${index === 0 ? "border-[#dc2e27] bg-[#dc2e27] text-white" : "border-[#dfe2e1]"}`}>
                    {index === 0 ? <span className="text-[7px]">✓</span> : null}
                  </span>
                  <span className="text-[7px] text-[#596162]">{item}</span>
                  {index === 0 ? <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#dc2e27] animate-pulse" /> : null}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="prototype-float absolute -left-5 top-[24%] z-20 rounded-lg border border-white/15 bg-[#20282b] px-3 py-2.5 shadow-xl max-[560px]:-left-2">
        <span className="block font-mono text-[7px] tracking-[.12em] text-white/50 uppercase">Flow step</span>
        <span className="mt-1 block text-[9px] font-medium text-white">Choose a plan <span className="ml-1 text-[#ff938b]">↗</span></span>
      </div>
      <div className="prototype-float prototype-float--slow absolute -right-3 bottom-[13%] z-20 rounded-lg border border-white/15 bg-[#20282b] px-3 py-2.5 shadow-xl max-[560px]:right-[-6px]">
        <div className="flex items-center gap-2">
          <span className="grid h-5 w-5 place-items-center rounded-full bg-[#d9e6ff] text-[7px] font-semibold text-[#43577e]">UX</span>
          <span>
            <span className="block text-[8px] font-medium text-white">New insight</span>
            <span className="mt-0.5 block text-[7px] text-white/50">Test a shorter signup</span>
          </span>
        </div>
      </div>
      <div className="absolute -bottom-5 left-[16%] z-20 flex items-center gap-2 rounded-full border border-white/10 bg-[#20282b] px-3 py-2 shadow-lg">
        <span className="prototype-status-dot h-1.5 w-1.5 rounded-full bg-[#79d3a0]" />
        <span className="font-mono text-[7px] tracking-[.08em] text-white/80 uppercase">Ready to test</span>
      </div>
    </div>
  );
}

function PrototypeHero() {
  return (
    <section
      aria-labelledby="prototyping-heading"
      className="relative isolate overflow-hidden border-b border-[var(--border-light)]  text-[var(--text-heading)]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(24,30,32,.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(24,30,32,.035)_1px,transparent_1px)] bg-[size:58px_58px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div aria-hidden="true" className="prototype-hero-glow pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid min-h-[680px] w-[min(1160px,calc(100%-48px))] grid-cols-[.9fr_1.1fr] items-center gap-10 py-16 max-[900px]:min-h-0 max-[900px]:grid-cols-1 max-[900px]:gap-7 max-[900px]:py-16 max-[560px]:w-[calc(100%-32px)] max-[560px]:py-12">
        <div className="relative z-10">
          <p className="prototype-hero-copy mb-6 flex items-center gap-2 font-mono text-[9px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
            <span className="h-px w-8 bg-[var(--accent)]" />
            Product prototyping · UX validation
          </p>
          <h1
            className="prototype-hero-copy prototype-hero-copy--delay m-0 max-w-[590px] text-[clamp(44px,6.2vw,78px)] leading-[.98] font-semibold tracking-[-.065em]"
            id="prototyping-heading"
          >
            Make the idea
            <br />
            <span className="prototype-title-glow text-[var(--accent)]">real enough</span>
            <br />
            to try.
          </h1>
          <p className="prototype-hero-copy prototype-hero-copy--later mt-6 mb-0 max-w-[480px] text-[14px] leading-[1.75] text-[var(--text-body)] max-[560px]:text-[13px]">
            Turn a promising concept into a testable product experience. We
            help your team explore the important decisions, hear from users,
            and move into development with a clearer direction.
          </p>
          <div className="prototype-hero-copy prototype-hero-copy--later mt-7 flex flex-wrap items-center gap-3">
            <Link
              className="inline-flex min-h-11 items-center gap-3 bg-[var(--accent)] px-5 text-[11px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--accent-deep)] hover:shadow-[0_10px_28px_rgba(220,46,39,.25)]"
              href="/contact?topic=prototyping"
            >
              Plan a prototype <ArrowIcon />
            </Link>
            <a className="inline-flex min-h-11 items-center gap-2 px-3 text-[11px] font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]" href="#process">
              See how it works <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="prototype-hero-copy prototype-hero-copy--later mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-[var(--border-light)] pt-4">
            {["A clear product question", "A testable flow", "A build-ready direction"].map((item) => (
              <span className="flex items-center gap-2 text-[9px] text-[var(--text-muted)]" key={item}>
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                {item}
              </span>
            ))}
          </div>
        </div>
        <div className="prototype-hero-visual relative px-3 py-7 max-[560px]:px-1">
          <PrototypeCanvas />
        </div>
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#ff8178]/70 to-transparent" />
    </section>
  );
}

function LoopMarquee() {
  const words = ["Listen", "Sketch", "Prototype", "Test", "Learn", "Refine"];

  return (
    <div className="group/marquee overflow-hidden border-b border-[var(--border-light)] bg-white py-4 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
      <div className="prototype-marquee flex w-max items-center group-hover/marquee:[animation-play-state:paused]">
        {[0, 1].map((copy) => (
          <div aria-hidden={copy === 1} className="flex shrink-0 items-center gap-7 px-3" key={copy}>
            {words.map((word, index) => (
              <span className="flex items-center gap-7" key={word}>
                <span className="font-mono text-[9px] font-semibold tracking-[.16em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">{word}</span>
                <span className="text-[var(--accent)]" aria-hidden="true">{index % 2 ? "✳" : "＋"}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function ValidateSection() {
  return (
    <section className="bg-white py-24 dark:bg-[var(--surface-dark)] max-[760px]:py-16 max-[560px]:py-12">
      <ViewportAnimation className="prototype-reveal">
        <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-[.86fr_1.14fr] items-center gap-16 max-[900px]:grid-cols-1 max-[900px]:gap-9 max-[560px]:w-[calc(100%-32px)]">
          <div>
            <p className="mb-3 font-mono text-[9px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">
              The useful middle ground
            </p>
            <h2 className="m-0 max-w-[470px] text-[clamp(34px,4.2vw,54px)] leading-[1.03] font-semibold tracking-[-.055em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              Test the experience before you commit to the build.
            </h2>
            <p className="mt-5 mb-0 text-[13px] leading-[1.8] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              A prototype makes a product idea concrete without asking your
              team to build every feature first. People can click through the
              flow, react to the details, and tell you where the concept needs
              another pass.
            </p>
            <p className="mt-4 mb-0 text-[13px] leading-[1.8] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              That feedback helps teams make choices with more context—before
              those choices are buried in production code.
            </p>
            <Link
              className="mt-6 inline-flex items-center gap-2 text-[11px] font-semibold text-[var(--accent)] transition-colors hover:text-[var(--accent-deep)]"
              href="/contact?topic=prototyping"
            >
              Talk through an idea <ArrowIcon />
            </Link>
          </div>
          <div className="prototype-validation-board relative min-h-[390px] overflow-hidden border border-[var(--border-light)] bg-[#f6f5f2] p-7 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] max-[560px]:min-h-[300px] max-[560px]:p-4">
            <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_right,rgba(24,30,32,.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(24,30,32,.045)_1px,transparent_1px)] bg-[size:28px_28px]" />
            <div className="relative mx-auto max-w-[440px]">
              <div className="prototype-wireframe-card prototype-wireframe-card--back absolute top-9 left-0 w-[43%] border border-[#dedfdb] bg-white p-3 shadow-lg">
                <span className="block h-2 w-14 rounded-full bg-[#e8e9e6]" />
                <span className="mt-3 block h-16 rounded bg-[#f2f3f0]" />
                <span className="mt-2 block h-2 w-full rounded-full bg-[#e8e9e6]" />
                <span className="mt-1.5 block h-2 w-3/4 rounded-full bg-[#eef0ed]" />
              </div>
              <div className="prototype-wireframe-card prototype-wireframe-card--front relative mx-auto w-[54%] border border-[#dedfdb] bg-white p-3 shadow-[0_18px_45px_rgba(18,23,24,.14)]">
                <div className="flex items-center justify-between">
                  <span className="h-2 w-12 rounded-full bg-[#313a3b]" />
                  <span className="h-5 w-5 rounded-full bg-[#f5e1df]" />
                </div>
                <span className="mt-5 block h-2.5 w-[78%] rounded-full bg-[#333b3c]" />
                <span className="mt-2 block h-2 w-full rounded-full bg-[#e8e9e6]" />
                <span className="mt-1.5 block h-2 w-[82%] rounded-full bg-[#eef0ed]" />
                <span className="mt-4 block h-24 rounded-md bg-[linear-gradient(135deg,#f5d9d5,#e8ece8)]" />
                <span className="mt-3 block h-7 rounded bg-[var(--accent)]" />
              </div>
              <div className="prototype-wireframe-card prototype-wireframe-card--float absolute right-0 bottom-[-18px] w-[42%] border border-[#dedfdb] bg-white p-3 shadow-lg">
                <div className="flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-[#e8eeff] text-[7px] font-semibold text-[#566891]">UX</span>
                  <div className="flex-1">
                    <span className="block h-2 w-16 max-w-full rounded-full bg-[#dce0df]" />
                    <span className="mt-1.5 block h-1.5 w-12 rounded-full bg-[#eef0ed]" />
                  </div>
                </div>
                <div className="mt-3 flex gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#d9dddc]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#d9dddc]" />
                  <span className="ml-1 h-1.5 flex-1 rounded-full bg-[#edf0ee]" />
                </div>
              </div>
            </div>
            <div className="absolute right-5 bottom-5 flex items-center gap-2 rounded-full border border-white bg-white/90 px-3 py-2 shadow-sm dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
              <span className="prototype-status-dot h-1.5 w-1.5 rounded-full bg-[#69a982]" />
              <span className="font-mono text-[7px] font-semibold tracking-[.1em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">Feedback in progress</span>
            </div>
          </div>
        </div>
      </ViewportAnimation>
    </section>
  );
}

function CapabilitySection() {
  return (
    <section className="border-y border-[var(--border-light)] bg-[#f7f7f5] py-20 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] max-[760px]:py-14 max-[560px]:py-11">
      <ViewportAnimation className="prototype-reveal">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-9 flex items-end justify-between gap-8 max-[700px]:items-start max-[700px]:flex-col">
            <div className="max-w-[660px]">
              <p className="mb-2 font-mono text-[9px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">What we prototype</p>
              <h2 className="m-0 text-[clamp(32px,4vw,48px)] leading-[1.05] font-semibold tracking-[-.05em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
                The right amount of detail to make a decision.
              </h2>
            </div>
            <p className="m-0 max-w-[340px] text-[11px] leading-[1.7] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              Focus the prototype on the experience you need to understand—not
              on polishing screens no one has tested yet.
            </p>
          </div>
          <div className="grid grid-cols-4 border-t border-l border-[var(--border-light)] dark:border-[var(--border-dark)] max-[900px]:grid-cols-2 max-[560px]:grid-cols-1">
            {capabilities.map((item) => (
              <article
                className="group min-h-[250px] border-r border-b border-[var(--border-light)] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_35px_rgba(22,25,27,.07)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:min-h-0 max-[560px]:p-5"
                key={item.number}
              >
                <div className="flex items-start justify-between">
                  <CapabilityIcon name={item.icon} />
                  <span className="font-mono text-[8px] tracking-[.12em] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">{item.number}</span>
                </div>
                <h3 className="mt-6 mb-2 text-[14px] font-semibold tracking-[-.03em] text-[var(--text-heading)] dark:text-[var(--text-light)] max-[560px]:mt-4">{item.title}</h3>
                <p className="m-0 text-[10px] leading-[1.75] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">{item.description}</p>
                <span aria-hidden="true" className="mt-5 block h-px w-8 origin-left bg-[var(--accent)] transition-transform duration-300 group-hover:scale-x-[2.4]" />
              </article>
            ))}
          </div>
        </div>
      </ViewportAnimation>
    </section>
  );
}

function ProcessSection() {
  return (
    <section
      className="relative overflow-hidden bg-[#151b1d] py-24 text-white max-[760px]:py-16 max-[560px]:py-12"
      id="process"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(220,46,39,.12),transparent_58%)]" />
      <ViewportAnimation className="prototype-reveal">
        <div className="relative mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="max-w-[670px]">
            <p className="mb-2 font-mono text-[9px] font-semibold tracking-[.15em] text-[#ff938b] uppercase">A small loop with a big payoff</p>
            <h2 className="m-0 text-[clamp(34px,4.4vw,54px)] leading-[1.03] font-semibold tracking-[-.055em]">
              Make, learn, and make it clearer.
            </h2>
            <p className="mt-4 mb-0 max-w-[570px] text-[12px] leading-[1.75] text-[#bbc4c5]">
              Prototyping isn&apos;t a straight line. We keep the work focused
              and bring new evidence into each pass.
            </p>
          </div>
          <div className="prototype-process-track relative mt-12 grid grid-cols-4 gap-5 max-[800px]:grid-cols-2 max-[560px]:grid-cols-1">
            {stages.map((stage, index) => (
              <article className="prototype-process-step relative border-t border-white/20 pt-5 max-[560px]:pt-4" key={stage.number} style={{ "--step-index": index } as CSSProperties}>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[8px] font-semibold tracking-[.12em] text-[#ff938b]">STEP {stage.number}</span>
                  <span className="font-mono text-[8px] tracking-[.12em] text-white/45 uppercase">{stage.label}</span>
                </div>
                <h3 className="mt-6 mb-2 text-[14px] font-semibold tracking-[-.025em] text-white max-[560px]:mt-3">{stage.title}</h3>
                <p className="m-0 max-w-[250px] text-[10px] leading-[1.75] text-[#b7c0c1]">{stage.text}</p>
              </article>
            ))}
          </div>
        </div>
      </ViewportAnimation>
    </section>
  );
}

function PrototypeExamplesSection() {
  return (
    <section className="bg-white py-24 dark:bg-[var(--surface-dark)] max-[760px]:py-16 max-[560px]:py-12">
      <ViewportAnimation className="prototype-reveal">
        <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-[1fr_1fr] items-center gap-14 max-[900px]:grid-cols-1 max-[900px]:gap-8 max-[560px]:w-[calc(100%-32px)]">
          <div className="relative grid min-h-[360px] grid-cols-2 gap-3 max-[560px]:min-h-[260px]">
            <div className="prototype-example-image prototype-example-image--one relative mt-8 overflow-hidden bg-[#e7ecec]">
              <Image alt="A digital analytics product screen" className="object-cover" fill sizes="(max-width: 900px) 45vw, 260px" src="/projects/analytics.webp" />
            </div>
            <div className="prototype-example-image prototype-example-image--two relative mb-8 overflow-hidden bg-[#f4ece5]">
              <Image alt="A real estate web experience" className="object-cover" fill sizes="(max-width: 900px) 45vw, 260px" src="/projects/real-estate.webp" />
            </div>
            <span className="absolute top-0 left-[38%] rounded-full border border-[var(--border-light)] bg-white px-3 py-2 font-mono text-[7px] tracking-[.1em] text-[var(--text-muted)] uppercase shadow-sm dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-muted-light)]">Explore the idea</span>
            <span className="absolute bottom-0 left-[13%] rounded-full border border-[var(--border-light)] bg-white px-3 py-2 font-mono text-[7px] tracking-[.1em] text-[var(--text-muted)] uppercase shadow-sm dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-muted-light)]">Try a new flow</span>
          </div>
          <div>
            <p className="mb-3 font-mono text-[9px] font-semibold tracking-[.15em] text-[var(--accent)] uppercase">Useful by design</p>
            <h2 className="m-0 text-[clamp(34px,4.1vw,50px)] leading-[1.04] font-semibold tracking-[-.055em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
              One shared picture before the build begins.
            </h2>
            <p className="mt-5 mb-0 text-[12px] leading-[1.8] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              A prototype gives product, design, and engineering a common
              reference. It makes open questions easier to see and turns
              opinions into specific choices the team can review.
            </p>
            <ul className="mt-6 space-y-3 p-0">
              {[
                "Flows and edge cases that are easy to discuss",
                "Visual direction that can be tested with users",
                "Clear notes for the next design or engineering step",
              ].map((item) => (
                <li className="flex items-start gap-3 text-[10px] leading-[1.65] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]" key={item}>
                  <span className="mt-0.5 text-[var(--accent)]" aria-hidden="true">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </ViewportAnimation>
    </section>
  );
}

function StartCtaSection() {
  return (
    <section className="relative isolate overflow-hidden border-t border-[#303a3d] bg-[#111719] py-20 text-white max-[760px]:py-14 max-[560px]:py-11">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_90%_at_78%_50%,rgba(220,46,39,.17),transparent_70%),linear-gradient(to_right,rgba(255,255,255,.035)_1px,transparent_1px)] bg-[size:auto,58px_100%]" />
      <ViewportAnimation className="prototype-reveal">
        <div className="relative mx-auto flex w-[min(1160px,calc(100%-48px))] items-end justify-between gap-10 max-[760px]:items-start max-[760px]:flex-col max-[760px]:gap-6 max-[560px]:w-[calc(100%-32px)]">
          <div className="max-w-[730px]">
            <p className="mb-3 font-mono text-[9px] font-semibold tracking-[.15em] text-[#ff938b] uppercase">Ready to explore the idea?</p>
            <h2 className="m-0 text-[clamp(36px,5.2vw,62px)] leading-[1.02] font-semibold tracking-[-.06em]">
              Give your next product a first draft.
            </h2>
            <p className="mt-4 mb-0 max-w-[590px] text-[12px] leading-[1.75] text-[#c3cccc]">
              Bring a question, a sketch, or a product flow that needs a fresh
              look. We&apos;ll help you shape a prototype that makes the next
              decision easier.
            </p>
          </div>
          <Link
            className="inline-flex min-h-12 shrink-0 items-center gap-4 bg-[var(--accent)] px-5 text-[11px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--accent-deep)] hover:shadow-[0_10px_30px_rgba(220,46,39,.25)]"
            href="/contact?topic=prototyping"
          >
            Start a conversation <ArrowIcon />
          </Link>
        </div>
      </ViewportAnimation>
    </section>
  );
}

export function PrototypingPageSections() {
  return (
    <>
      <PrototypeHero />
      <LoopMarquee />
      <ValidateSection />
      <CapabilitySection />
      <ProcessSection />
      <PrototypeExamplesSection />
      <StartCtaSection />
    </>
  );
}
