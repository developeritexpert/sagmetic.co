import Image from "next/image";
import Link from "next/link";

export function CustomLlmHeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--border-light)] bg-[var(--surface-hero)]/45 bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line)_1px,transparent_1px)] bg-[length:64px_64px] py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 70% at 85% 40%, color-mix(in srgb, var(--accent) 7%, transparent), transparent 65%)",
        }}
      />

      <div className="relative mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-[0.95fr_1.05fr] items-center gap-10 max-[960px]:grid-cols-1 max-[560px]:w-[calc(100%-32px)]">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-light)] bg-white px-3 py-1 font-mono text-[10px] font-semibold tracking-[.08em] text-[var(--text-muted)] uppercase dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-muted-light)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            01 / ENTERPRISE BRANDED AI ASSISTANTS
          </div>

          <h1 className="mt-5 mb-4 font-sans text-[clamp(38px,4.6vw,56px)] font-bold leading-[1.06] tracking-[-.04em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            A branded AI assistant that{" "}
            <span className="text-[var(--accent)]">knows your business.</span>
          </h1>

          <p className="m-0 max-w-[500px] text-[15px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            Build an enterprise AI assistant trained on your custom documentation, brand
            guidelines, and knowledge base — ready for customer support, internal tools, and
            specialized workflows.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/contact?topic=custom-llm"
              className="inline-flex min-h-10 items-center justify-center rounded-md bg-[var(--accent)] px-5 text-[12.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
            >
              Demo &amp; Talk to Us
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-10 items-center justify-center rounded-md border border-[var(--border-light)] bg-white px-5 text-[12.5px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-light)]"
            >
              Request a Call
            </Link>
          </div>
        </div>

        <div className="relative flex justify-center">
          <Image
            src="/coustom-llm/automated-workflow-to-human-approval.webp"
            alt="Custom LLM Assistant from Automated Workflow to Human Approval"
            width={750}
            height={420}
            className="animate-float-slow h-auto w-full max-w-[540px] object-contain mix-blend-multiply drop-shadow-[0_18px_36px_rgba(15,23,42,0.08)] dark:mix-blend-normal"
            priority
          />
        </div>
      </div>
    </section>
  );
}
