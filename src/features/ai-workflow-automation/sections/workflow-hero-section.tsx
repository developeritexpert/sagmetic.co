import Image from "next/image";
import Link from "next/link";

export function WorkflowHeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--border-light)] bg-[var(--surface-hero)]/45 bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line)_1px,transparent_1px)] bg-[length:64px_64px] pt-14 pb-12 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:pt-10 max-[560px]:pb-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 55% at 50% 45%, color-mix(in srgb, var(--accent) 8%, transparent), transparent 68%)",
        }}
      />

      <div className="relative mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <div className="mx-auto max-w-[700px] text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-light)] bg-white px-3.5 py-1 font-mono text-[10px] font-semibold tracking-[.08em] text-[var(--text-muted)] uppercase shadow-2xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-muted-light)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            01 / PRODUCTION AGENTIC AUTOMATION
          </div>

          <h1 className="mt-5 mb-4 font-sans text-[clamp(36px,4.8vw,60px)] font-bold leading-[1.06] tracking-[-.04em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            <span className="text-[var(--accent)]">Automate</span> the work,
            <br />
            not the demo.
          </h1>

          <p className="mx-auto m-0 max-w-[560px] text-[15.5px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            We help companies build and deploy specialized agentic workflows that solve real
            operational bottlenecks — resilient, stateful, and production-ready.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact?topic=workflow-automation"
              className="inline-flex min-h-10 items-center justify-center rounded-md bg-[var(--accent)] px-5 text-[12.5px] font-semibold text-white shadow-sm transition-colors hover:bg-[var(--accent-hover)]"
            >
              Book a Project Scope
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-10 items-center justify-center rounded-md border border-[var(--border-light)] bg-white px-5 text-[12.5px] font-semibold text-[var(--text-primary)] shadow-2xs transition-colors hover:bg-[var(--surface-hover)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-light)]"
            >
              Schedule a Call
            </Link>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-[880px]">
          <Image
            src="/workflow-automation/hero-automation.webp"
            alt="Production Agentic Workflow Automation Architecture"
            width={1000}
            height={571}
            className="h-auto w-full object-contain mix-blend-multiply drop-shadow-[0_24px_48px_rgba(15,23,42,0.1)] dark:mix-blend-normal"
            priority
          />
        </div>
      </div>
    </section>
  );
}
