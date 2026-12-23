import Image from "next/image";
import Link from "next/link";

export function OpenAiHeroSection() {
  return (
    <section
      aria-labelledby="openai-heading"
      className="relative isolate overflow-hidden border-b border-[var(--border-light)] bg-white dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]"
    >
      {/* Right Ambient 3D Emblem — adjust w-[46%] / max-w-[560px] to resize */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-[46%] max-w-[560px] pb-8 max-[960px]:w-full max-[960px]:max-w-none max-[960px]:opacity-25"
      >
        {/* Outward emerald/teal aura for OpenAI */}
        <div className="absolute -inset-12 bg-[radial-gradient(circle_at_62%_48%,rgba(16,185,129,0.28),rgba(20,184,166,0.15)_42%,rgba(100,116,139,0.10)_64%,transparent_78%)] blur-2xl" />
        <Image
          src="/openai-page/openai.webp"
          alt=""
          fill
          priority
          sizes="(max-width: 960px) 100vw, 46vw"
          className="object-contain object-right mix-blend-multiply [mask-image:linear-gradient(to_left,black_76%,transparent_100%)] dark:mix-blend-normal"
        />
        {/* Soft fade into white on bottom */}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white/75 to-transparent dark:from-[var(--surface-dark)]" />
      </div>

      {/* Left Ambient Text Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-[62%] bg-[radial-gradient(ellipse_75%_65%_at_28%_48%,rgba(16,185,129,0.07),rgba(220,38,38,0.055)_48%,transparent_76%)] blur-2xl"
      />

      {/* Left Content Column */}
      <div className="relative mx-auto flex min-h-[540px] w-[min(1160px,calc(100%-48px))] items-center py-20 max-[960px]:min-h-[480px] max-[560px]:w-[calc(100%-32px)] max-[560px]:py-14">
        <div className="w-[min(640px,100%)]">
          {/* Eyebrow */}
          <div className="mb-4 flex items-center gap-3">
            <span className="font-mono text-[10.5px] font-semibold tracking-[.16em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
              OPENAI ENGINEERING
            </span>
            <span className="h-[2px] w-8 bg-[var(--accent)]" aria-hidden="true" />
          </div>

          {/* Display Title */}
          <h1
            id="openai-heading"
            className="m-0 font-sans text-[clamp(34px,4.1vw,48px)] font-bold leading-[1.06] tracking-[-.04em] text-[var(--text-hero)] dark:text-[var(--text-light-hero)]"
          >
            <span className="block md:whitespace-nowrap">Production OpenAI systems</span>
            <span className="block md:whitespace-nowrap">engineered for real-world</span>
            <span className="mt-1 block text-[var(--accent)] md:whitespace-nowrap">
              enterprise scale.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-5 mb-0 max-w-[540px] text-[15px] leading-[1.68] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            From structured JSON outputs and multi-step tool calling to Realtime API
            voice workflows and Azure OpenAI private deployments—we engineer
            dependable OpenAI products.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/contact?topic=openai"
              className="inline-flex min-h-10 items-center justify-center rounded-[6px] bg-[var(--accent)] px-5 text-[12.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
            >
              Scope an OpenAI build →
            </Link>
            <Link
              href="/ai"
              className="inline-flex min-h-10 items-center justify-center rounded-[6px] border border-[var(--border-light)] bg-white px-5 text-[12.5px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-light)]"
            >
              Explore AI services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
