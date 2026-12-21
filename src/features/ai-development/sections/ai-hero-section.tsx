import Image from "next/image";
import Link from "next/link";

export function AiHeroSection() {
  return (
    <section className="relative overflow-hidden bg-white dark:bg-[var(--surface-dark)]">
      {/* Full-viewport centered hero intro with top-right & bottom-left silky waves */}
      <div className="relative mx-auto flex min-h-[calc(100vh-76px)] w-full flex-col items-center justify-center overflow-hidden px-6 py-16 text-center max-[560px]:min-h-[calc(100vh-64px)] max-[560px]:px-4 max-[560px]:py-12">
        {/* Top-right wave */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 h-[440px] w-[660px] overflow-hidden select-none dark:opacity-20"
          style={{
            maskImage:
              "radial-gradient(ellipse 90% 90% at 100% 0%, black 0%, rgba(0,0,0,0.75) 55%, transparent 82%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 90% 90% at 100% 0%, black 0%, rgba(0,0,0,0.75) 55%, transparent 82%)",
          }}
        >
          <Image
            src="/ai-page/cta-background.png"
            alt=""
            fill
            className="object-cover object-right-top opacity-95"
            priority
          />
        </div>

        {/* Bottom-left wave (rotated 180deg, smoothly blended into bottom edge) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-[440px] w-[660px] rotate-180 overflow-hidden select-none dark:opacity-20"
          style={{
            maskImage:
              "radial-gradient(ellipse 80% 78% at 100% 18%, black 0%, rgba(0,0,0,0.65) 45%, transparent 78%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 78% at 100% 18%, black 0%, rgba(0,0,0,0.65) 45%, transparent 78%)",
          }}
        >
          <Image
            src="/ai-page/cta-background.png"
            alt=""
            fill
            className="object-cover object-right-top opacity-95"
            priority
          />
        </div>

        {/* Bottom seamless fade into next section */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent via-white/70 to-white dark:via-[var(--surface-dark)]/70 dark:to-[var(--surface-dark)]"
        />

        <div className="relative mx-auto max-w-[760px]">
          <div className="inline-flex items-center gap-2 rounded-full border border-[color-mix(in_srgb,var(--accent)_28%,transparent)] bg-white px-3.5 py-1 font-mono text-[10px] font-semibold tracking-[.08em] text-[var(--accent)] uppercase shadow-2xs dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
            01 / ENTERPRISE PRODUCTION AI
          </div>

          <h1 className="mt-6 mb-5 font-sans text-[clamp(38px,5vw,62px)] font-bold leading-[1.06] tracking-[-.04em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            Production AI systems,
            <br />
            <span className="text-[var(--accent)]">engineered to ship</span> and scale.
          </h1>

          <p className="mx-auto m-0 max-w-[580px] text-[15.5px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            Deploy resilient, production-ready AI agents and custom multi-modal workflows trained
            on your enterprise documentation — stateless, secure, and fully auditable.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact?topic=ai"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-[var(--accent)] px-6 text-[13px] font-semibold text-white shadow-sm transition-colors hover:bg-[var(--accent-hover)]"
            >
              Deploy an Agent
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--border-light)] bg-white px-6 text-[13px] font-semibold text-[var(--text-primary)] shadow-2xs transition-colors hover:bg-[var(--surface-hover)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-light)]"
            >
              Schedule Scoping Call
            </Link>
          </div>
        </div>
      </div>

    </section>
  );
}
