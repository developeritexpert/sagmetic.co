import Link from "next/link";
import { BottomCtaSection } from "@/components/services/process-and-faq";

const colorTokens = [
  { name: "Accent Crimson", token: "--accent", hex: "#DC2E27", usage: "Primary CTAs, active states & highlights" },
  { name: "Surface Dark", token: "--surface-dark", hex: "#111719", usage: "Dark mode canvas & contrast panels" },
  { name: "Warm Stone", token: "--surface-hero", hex: "#FAF9F7", usage: "Editorial hero & light section bands" },
  { name: "Border Light", token: "--border-light", hex: "#D7DADA", usage: "Architectural grid lines & card borders" },
];

export function GraphicsPageSections() {
  return (
    <div className="bg-white text-[var(--text-primary)] dark:bg-[var(--surface-dark)] dark:text-[var(--text-light)]">
      <section className="relative overflow-hidden border-b border-[var(--border-light)] bg-[#FAF9F7] pt-16 pb-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:pt-24 lg:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 65% 50% at 50% 0%, rgba(220, 46, 39, 0.1), transparent 70%), linear-gradient(to right, rgba(9,9,11,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(9,9,11,0.04) 1px, transparent 1px)",
            backgroundSize: "100% 100%, 48px 48px, 48px 48px",
          }}
        />
        <div className="relative z-10 mx-auto w-[min(1280px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-200 bg-[#FEF2F2] px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--accent)] dark:border-red-900/50 dark:bg-red-950/40">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              <span>BRAND &amp; DESIGN SYSTEM &bull; GRAPHICS</span>
            </div>
            <h1 className="text-4xl font-extrabold leading-[1.03] tracking-tight text-[var(--text-hero)] dark:text-[var(--text-light-hero)] sm:text-6xl lg:text-[64px]">
              Sagmetic.co{" "}
              <span className="text-[var(--accent)]">Visual Identity</span>.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-body)] dark:text-[var(--text-muted-light)] sm:text-lg">
              Core brand marks, color tokens, and typographic hierarchy powering Sagmetic.co&apos;s engineering interfaces and documentation.
            </p>
          </div>
        </div>
      </section>

      {/* LOGO & TYPOGRAPHY */}
      <section className="border-b border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:py-20">
        <div className="mx-auto grid w-[min(1280px,calc(100%-48px))] gap-6 max-[560px]:w-[calc(100%-32px)] md:grid-cols-2">
          <div className="rounded-2xl border border-[#E4E4E2] bg-[#FAF9F7] p-8 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--accent)]">
              PRIMARY WORDMARK
            </div>
            <div className="mt-6 flex h-28 items-center justify-center rounded-xl border border-[#E4E4E2] bg-white px-6 dark:border-[var(--border-dark)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://Sagmetic.com/v2/public/website_frontend/images/sagmetic.svg"
                alt="Sagmetic.co Logo"
                className="h-12 w-auto object-contain"
              />
            </div>
            <p className="mt-4 text-xs text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              Use on clean light or high-contrast surfaces with generous clear space around the emblem.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E4E4E2] bg-[#FAF9F7] p-8 dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--accent)]">
              TYPOGRAPHY PAIR
            </div>
            <div className="mt-6 space-y-3 rounded-xl border border-[#E4E4E2] bg-white p-6 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
              <div className="font-sans text-2xl font-extrabold tracking-tight text-[var(--text-primary)] dark:text-white">
                Schibsted Grotesk — Display &amp; UI
              </div>
              <div className="font-mono text-sm font-semibold text-[var(--accent)]">
                IBM Plex Mono — Eyebrows, Telemetry &amp; Code
              </div>
            </div>
            <p className="mt-4 text-xs text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
              Tight display tracking paired with uppercase monospace labels for technical clarity.
            </p>
          </div>
        </div>
      </section>

      {/* COLOR TOKENS */}
      <section className="border-b border-[var(--border-light)] bg-[#FAF9F7] py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] lg:py-20">
        <div className="mx-auto w-[min(1280px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div className="mb-8">
            <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              COLOR PALETTE
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-heading)] dark:text-white">
              Core design tokens.
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {colorTokens.map((c) => (
              <div
                key={c.token}
                className="overflow-hidden rounded-2xl border border-[#E4E4E2] bg-white dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]"
              >
                <div className="h-24 w-full border-b border-[#E4E4E2] dark:border-[var(--border-dark)]" style={{ backgroundColor: c.hex }} />
                <div className="p-5">
                  <div className="text-sm font-extrabold text-[var(--text-primary)] dark:text-white">{c.name}</div>
                  <div className="mt-1 font-mono text-xs font-semibold text-[var(--accent)]">{c.hex}</div>
                  <div className="mt-0.5 font-mono text-[10px] text-[var(--text-muted)]">{c.token}</div>
                  <p className="mt-2 text-xs text-[var(--text-body)] dark:text-[var(--text-muted-light)]">{c.usage}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link href="/ux-ui" className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)] hover:underline">
              Explore our UI/UX Design practice &rarr;
            </Link>
          </div>
        </div>
      </section>

      <BottomCtaSection
        bottomCta={{
          heading: "Need a design system for your product?",
          description:
            "Our UI/UX team builds accessible component libraries and Figma tokens ready for production React.",
          primaryCta: { label: "Explore UI/UX Design", href: "/ux-ui" },
          secondaryCta: { label: "Talk to a designer", href: "/contact" },
        }}
      />
    </div>
  );
}

