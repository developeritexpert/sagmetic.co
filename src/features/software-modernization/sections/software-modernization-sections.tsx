import Link from "next/link";
import { ModernizationHeroNetwork } from "./modernization-hero-network";

const modernizationContact = "/contact?topic=modernization";

const processSteps = [
  ["01", "Assess", "Map the legacy system, its risks, dependencies, and the highest-value slices to migrate first."],
  ["02", "Strangler layer", "Stand up a routing layer so new and old can run side by side safely."],
  ["03", "Migrate by slice", "Rebuild one capability at a time on a modern stack, with tests and canary rollout."],
  ["04", "Cut over", "Shift traffic gradually with instant fallback; decommission the legacy piece once proven."],
  ["05", "Repeat to done", "Continue until the monolith is gone — value delivered the entire way."],
];

const engagementOptions = [
  {
    name: "Modernization Audit", term: "1–2 weeks", price: "from $12,000",
    bullets: ["Legacy + risk assessment", "Migration roadmap by slice", "Effort + cost estimate"], action: "Start an Audit",
  },
  {
    name: "Incremental Migration", term: "ongoing", price: "from $40,000", featured: true,
    bullets: ["Strangler-fig migration", "Slice-by-slice delivery", "Zero-downtime cutovers"], action: "Start Migrating",
  },
  {
    name: "Re-Platform", term: "project", price: "custom",
    bullets: ["Move to a modern stack/cloud", "Data migration + parity tests", "Decommission legacy"], action: "Discuss Re-Platform",
  },
];

const questions = [
  ["Why not just rewrite it?", "Big-bang rewrites carry enormous risk: long periods with no delivered value and a do-or-die cutover. Incremental migration delivers value continuously and keeps every step reversible."],
  ["Can you migrate while we keep shipping?", "Yes — that's the entire point of the approach. New and legacy run side by side, so feature work continues during the migration."],
  ["What about our data?", "Data migration with parity tests is part of the plan; we validate the new system against the old before cutting traffic over."],
  ["Which stacks do you modernize?", "Most common legacy stacks and clouds. The audit identifies the target architecture and the safest migration order."],
];

function ModernizationHero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-[var(--border-light)] bg-[var(--surface-hero)] px-6 py-[clamp(66px,8vw,104px)]">
      <ModernizationHeroNetwork />
      <div className="mx-auto max-w-[980px]">
        <p className="mb-5 flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[.18em] text-[var(--accent)] uppercase"><span className="h-2 w-2 rounded-full bg-[var(--accent)]" />Software Modernization</p>
        <h1 className="mb-6 max-w-[900px] text-[clamp(42px,5vw,60px)] leading-[1.04] font-semibold tracking-[-.055em] text-[var(--text-hero)]">Escape the legacy system — without a big-bang rewrite.</h1>
        <p className="mb-8 max-w-[690px] text-[17px] leading-[1.8] text-[var(--text-body)]">We modernize and re-platform aging software incrementally, so you keep shipping and stay live the whole way. No 18-month freeze, no all-or-nothing cutover.</p>
        <div className="flex flex-wrap gap-3">
          <Link className="inline-flex min-h-12 items-center rounded-md bg-[var(--accent)] px-6 text-[13px] font-semibold text-white shadow-sm transition-colors hover:bg-[var(--accent-hover)]" href={modernizationContact}>Plan a Modernization</Link>
          <Link className="inline-flex min-h-12 items-center rounded-md border border-[var(--accent)] bg-white/75 px-6 text-[13px] font-semibold text-[var(--text-body)] transition-colors hover:bg-white" href="/contact">Talk to an Architect</Link>
        </div>
        <p className="mt-8 text-[12px] tracking-[.01em] text-[var(--text-muted)]">Strangler-fig migration · zero-downtime cutovers · incremental delivery · risk-first</p>
      </div>
    </section>
  );
}

function RoutingLayerSection() {
  return (
    <section className="border-b border-[var(--border-light)] bg-[var(--surface-hero)] px-6 py-20">
      <div className="mx-auto max-w-[1116px]">
        <p className="mb-3 flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[.16em] text-[var(--accent)] uppercase"><span className="h-2 w-2 rounded-full bg-[var(--accent)]" />Show, don’t tell</p>
        <h2 className="mb-4 max-w-[1116px] text-[clamp(30px,3vw,40px)] leading-[1.08] font-semibold tracking-[-.04em] text-[var(--text-heading)]">Migrate behind a routing layer — one slice at a time.</h2>
        <p className="mb-9 max-w-[720px] text-[16px] leading-[1.7] text-[var(--text-body)]">Traffic shifts to the new service gradually; the legacy path stays as a fallback until the new one is proven.</p>
        <div className="grid grid-cols-[1.15fr_.85fr] overflow-hidden rounded-xl border border-[var(--border-light)] bg-white shadow-[0_12px_36px_rgba(21,25,27,.07)] max-[760px]:grid-cols-1">
          <div className="min-w-0 bg-[#111719] text-[#f4f5f4]">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-full bg-[#fb7185]"/><i className="h-2.5 w-2.5 rounded-full bg-[#fbbf24]"/><i className="h-2.5 w-2.5 rounded-full bg-[#4ade80]"/><span className="ml-3 font-mono text-[11px] text-white/65">gateway.ts</span></span>
              <span className="font-mono text-[9px] font-semibold tracking-[.14em] text-[#ff9a78] uppercase">TypeScript</span>
            </div>
            <pre className="overflow-x-auto px-6 py-6 font-mono text-[11px] leading-[2] text-[#d7d9e3]"><code><span className="text-[#8991a6]">{"1  // Strangler-fig: route each capability to new or legacy"}</span>{"\n"}<span className="text-[#ff9a78]">2  gateway</span>.route(<span className="text-emerald-300">&quot;/orders&quot;</span>, newOrdersService) <span className="text-[#8991a6]">{"// migrated ✓"}</span>{"\n"}<span className="text-[#ff9a78]">3  gateway</span>.route(<span className="text-emerald-300">&quot;/billing&quot;</span>, &#123; canary: 0.1, to: newBilling, fallback: legacy &#125;){"\n"}<span className="text-[#ff9a78]">4  gateway</span>.route(<span className="text-emerald-300">&quot;*&quot;</span>, legacyMonolith) <span className="text-[#8991a6]">{"// not yet migrated"}</span>{"\n\n"}<span className="text-[#8991a6]">{"6  // roll the canary 10% → 100% as metrics stay green"}</span></code></pre>
          </div>
          <div className="bg-[var(--accent-soft)] p-6 sm:p-8">
            <p className="mb-5 font-mono text-[10px] font-bold tracking-[.16em] text-[var(--accent)] uppercase">Cutover status</p>
            <div className="space-y-0 divide-y divide-[var(--border-light)] border-y border-[var(--border-light)] text-[13px]">
              <div className="flex items-center justify-between gap-3 py-4"><span className="font-medium text-[var(--text-primary)]">orders → new service</span><span className="font-mono text-[11px] text-emerald-700">100% ✓</span></div>
              <div className="flex items-center justify-between gap-3 py-4"><span className="font-medium text-[var(--text-primary)]">billing → canary</span><span className="font-mono text-[11px] text-[var(--accent)]">10% · errors flat ✓</span></div>
              <div className="flex items-center justify-between gap-3 py-4"><span className="font-medium text-[var(--text-primary)]">rest → legacy</span><span className="font-mono text-[11px] text-[var(--text-muted)]">scheduled next</span></div>
            </div>
            <p className="mt-5 text-[12px] leading-[1.7] text-[var(--text-body)]">Every slice is reversible. If a migrated capability misbehaves, traffic falls back to legacy instantly — no heroic rollback.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section className="border-b border-[var(--border-light)] bg-white px-6 py-20">
      <div className="mx-auto max-w-[1116px]">
        <h2 className="mb-10 text-[clamp(30px,4vw,42px)] font-semibold tracking-[-.04em] text-[var(--text-heading)]">How a modernization runs.</h2>
        <div className="grid grid-cols-5 gap-5 max-[900px]:grid-cols-2 max-[560px]:grid-cols-1">
          {processSteps.map(([number, title, description]) => <article className="border-t-2 border-[var(--border-light)] pt-5" key={number}>
            <span className="font-mono text-[11px] font-bold text-[var(--accent)]">{number}</span>
            <h3 className="mt-3 mb-2 text-[16px] font-semibold text-[var(--text-primary)]">{title}</h3>
            <p className="m-0 text-[13px] leading-[1.7] text-[var(--text-muted)]">{description}</p>
          </article>)}
        </div>
      </div>
    </section>
  );
}

function ContinuitySection() {
  return (
    <section className="border-b border-[var(--border-light)] bg-[var(--surface-hero)] px-6 py-20">
      <div className="mx-auto grid max-w-[1116px] grid-cols-[1fr_auto] items-center gap-8 max-[700px]:grid-cols-1">
        <div>
          <p className="mb-3 font-mono text-[10px] font-semibold tracking-[.16em] text-[var(--accent)] uppercase">Live the whole time</p>
          <h2 className="mb-4 text-[clamp(30px,4vw,42px)] font-semibold tracking-[-.04em] text-[var(--text-heading)]">You never go dark to modernize.</h2>
          <p className="mb-3 max-w-[770px] text-[15px] leading-[1.75] text-[var(--text-body)]">Because the new system grows alongside the old, your product stays live and your team keeps shipping features throughout the migration.</p>
          <p className="m-0 max-w-[770px] text-[15px] leading-[1.75] text-[var(--text-body)]">Risk is spread across many small, reversible steps instead of concentrated into one terrifying launch night.</p>
        </div>
        <Link className="inline-flex min-h-11 items-center justify-center rounded-md bg-[var(--accent)] px-5 text-[12px] font-semibold text-white hover:bg-[var(--accent-hover)]" href={modernizationContact}>Plan a modernization <span className="ml-2" aria-hidden="true">↗</span></Link>
      </div>
    </section>
  );
}

function EngagementSection() {
  return (
    <section className="border-b border-[var(--border-light)] bg-white px-6 py-20">
      <div className="mx-auto max-w-[1116px]">
        <h2 className="mb-9 text-[clamp(30px,4vw,42px)] font-semibold tracking-[-.04em] text-[var(--text-heading)]">Ways to engage.</h2>
        <div className="grid grid-cols-3 overflow-hidden rounded-xl border border-[var(--border-light)] max-[820px]:grid-cols-1">
          {engagementOptions.map((option, index) => <article key={option.name} className={`relative flex min-h-[360px] flex-col p-7 ${option.featured ? "bg-[var(--accent-soft)] ring-1 ring-inset ring-[var(--accent)]" : "bg-white"} ${index > 0 ? "border-l border-[var(--border-light)] max-[820px]:border-t max-[820px]:border-l-0" : ""}`}>
            <h3 className="mb-2 text-[17px] font-semibold text-[var(--text-primary)]">{option.name}</h3>
            <p className="mb-1 text-[14px] text-[var(--text-body)]">{option.term}</p>
            <p className="mb-6 font-mono text-[11px] font-semibold tracking-[.08em] text-[var(--accent)] uppercase">{option.price}</p>
            <ul className="mb-7 space-y-3 border-t border-[var(--border-light)] pt-5 text-[12px] text-[var(--text-body)]">
              {option.bullets.map((bullet) => <li className="flex gap-2" key={bullet}><span className="text-[var(--accent)]">✓</span>{bullet}</li>)}
            </ul>
            <Link href={modernizationContact} className={`mt-auto inline-flex min-h-10 items-center justify-center rounded-md border px-4 text-[11px] font-semibold ${option.featured ? "border-[var(--accent)] bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)]" : "border-[var(--border-light)] bg-white text-[var(--text-primary)] hover:bg-[var(--surface-hover)]"}`}>{option.action}<span className="ml-2" aria-hidden="true">→</span></Link>
          </article>)}
        </div>
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section className="bg-[var(--surface-hero)] px-6 py-20">
      <div className="mx-auto max-w-[1116px]">
        <h2 className="mb-8 text-[clamp(30px,4vw,42px)] font-semibold tracking-[-.04em] text-[var(--text-heading)]">Common questions.</h2>
        <div className="divide-y divide-[var(--border-light)] border-y border-[var(--border-light)]">
          {questions.map(([question, answer]) => <details className="group py-5" key={question}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[14px] font-semibold text-[var(--text-primary)]">{question}<span className="font-mono text-lg font-normal text-[var(--text-muted)] group-open:rotate-45">+</span></summary>
            <p className="mb-0 mt-4 max-w-[760px] text-[13px] leading-[1.75] text-[var(--text-body)]">{answer}</p>
          </details>)}
        </div>
      </div>
    </section>
  );
}

function ClosingCta() {
  return (
    <section className="border-t border-[var(--border-light)] bg-white px-6 py-20">
      <div className="mx-auto max-w-[900px] border-y border-[var(--tone-171b1d)] bg-white px-8 py-14 text-center">
        <h2 className="mb-3 text-[clamp(28px,4vw,40px)] font-semibold tracking-[-.04em] text-[var(--text-heading)]">Get off the legacy treadmill.</h2>
        <p className="mx-auto mb-7 max-w-[590px] text-[14px] leading-[1.7] text-[var(--text-body)]">Tell us about the system that&apos;s holding you back. We&apos;ll map a migration that keeps you live and shipping.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link className="inline-flex min-h-11 items-center rounded-md bg-[var(--accent)] px-5 text-[12px] font-semibold text-white hover:bg-[var(--accent-hover)]" href={modernizationContact}>Plan a Modernization</Link>
          <Link className="inline-flex min-h-11 items-center rounded-md border border-[var(--accent)] bg-white/75 px-5 text-[12px] font-semibold text-[var(--text-body)] hover:bg-white" href="/contact">Talk to an Architect</Link>
        </div>
      </div>
    </section>
  );
}

export function SoftwareModernizationSections() {
  return <><ModernizationHero /><RoutingLayerSection /><ProcessSection /><ContinuitySection /><EngagementSection /><FaqSection /><ClosingCta /></>;
}
