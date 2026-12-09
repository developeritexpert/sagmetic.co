import Image from "next/image";
import Link from "next/link";
import { ViewportAnimation } from "@/components/viewport-animation";
import type { ServicePageData } from "./service-page.types";

export const defaultHeroTechVisual: ServicePageData["hero"]["visual"] = {
  type: "tech-grid",
  tiles: [
    { label: "React", short: "⚛", accent: "#38bdf8" },
    { label: "Next.js", short: "N", accent: "#111827" },
    { label: "C#", short: "C#", accent: "#6d28d9" },
    { label: "AWS", short: "AWS", accent: "#f59e0b" },
    { label: "Android", short: "AND", accent: "#10b981" },
    { label: "GraphQL", short: "GQL", accent: "#ec4899" },
    { label: "TypeScript", short: "TS", accent: "#2563eb" },
    { label: "Docker", short: "DOC", accent: "#0ea5e9" },
    { label: "Kubernetes", short: "K8S", accent: "#3b82f6" },
    { label: "PostgreSQL", short: "SQL", accent: "#1d4ed8" },
    { label: "SAP", short: "SAP", accent: "#0284c7" },
    { label: "Google Cloud", short: "GCP", accent: "#ef4444" },
    { label: "Python", short: "PY", accent: "#eab308" },
    { label: "Node.js", short: "JS", accent: "#16a34a" },
    { label: "Terraform", short: "TF", accent: "#7c3aed" },
    { label: "Go", short: "GO", accent: "#06b6d4" },
    { label: "Azure", short: "AZ", accent: "#2563eb" },
    { label: "OpenAI", short: "AI", accent: "#111827" },
    { label: "C#", short: "C#", accent: "#6d28d9" },
    { label: "AWS", short: "AWS", accent: "#f59e0b" },
    { label: "Android", short: "AND", accent: "#10b981" },
    { label: "Docker", short: "DOC", accent: "#0ea5e9" },
    { label: "SAP", short: "SAP", accent: "#0284c7" },
    { label: "Python", short: "PY", accent: "#eab308" },
  ],
};

export function ServiceHeroSection({ hero }: { hero: ServicePageData["hero"] }) {
  const techTiles = hero.visual.type === "tech-grid" ? hero.visual.tiles : null;

  return (
    <section className="relative overflow-hidden border-b border-[var(--border-light)] bg-white bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line)_1px,transparent_1px)] bg-[length:64px_64px] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
      <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-[1.15fr_.85fr] items-center gap-10 py-14 max-[960px]:grid-cols-1 max-[960px]:py-10 max-[560px]:w-[calc(100%-32px)]">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-light)] bg-white px-3 py-1 font-mono text-[10px] font-medium tracking-[.04em] text-[var(--text-muted)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-muted-light)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
            <span>{hero.badge}</span>
          </div>

          <h1 className="mt-6 mb-5 whitespace-pre-line font-sans text-[clamp(38px,4.5vw,56px)] font-semibold leading-[1.06] tracking-[-.04em] text-[var(--text-hero)] dark:text-[var(--text-light-hero)]">
            {hero.titleSegments.map((segment, index) => {
              const toneClass =
                segment.tone === "accent"
                  ? "text-[var(--accent)]"
                  : segment.tone === "muted"
                    ? "text-[var(--text-muted)] dark:text-[var(--text-muted-light)]"
                    : "";
              return (
                <span className={toneClass} key={index}>
                  {segment.text}
                </span>
              );
            })}
          </h1>

          <p className="m-0 max-w-[540px] text-[15px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-light-muted)]">
            {hero.description}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              className="inline-flex min-h-10 items-center justify-center gap-2 rounded-[5px] border border-[var(--accent)] bg-[var(--accent)] px-5 text-[12px] font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
              href={hero.primaryCta.href}
            >
              {hero.primaryCta.label} <span aria-hidden="true">→</span>
            </Link>
            <Link
              className="inline-flex min-h-10 items-center justify-center rounded-[5px] border border-[var(--border-light)] bg-white px-5 text-[12px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-light)] dark:hover:bg-[var(--surface-hover-dark)]"
              href={hero.secondaryCta.href}
            >
              {hero.secondaryCta.label}
            </Link>
          </div>

          <ul className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 p-0 text-[11px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
            {hero.highlights.map((item) => (
              <li className="flex items-center gap-1.5" key={item}>
                <span className="text-[var(--accent)]" aria-hidden="true">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative flex justify-end overflow-hidden max-[960px]:hidden">
          {techTiles ? (
            <ViewportAnimation
              className="group/marquee relative w-full max-w-[480px] space-y-2.5 overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent_0%,black_26%,black_94%,transparent_100%)]"
              aria-hidden="true"
            >
              {[0, 1, 2, 3].map((rowIndex) => {
                const rowSize = Math.ceil(techTiles.length / 4);
                const rowTiles = techTiles.slice(rowIndex * rowSize, (rowIndex + 1) * rowSize);
                const isReverse = rowIndex % 2 === 1;
                const loopedTiles = [...rowTiles, ...rowTiles];

                return (
                  <div
                    className={`flex w-max gap-2.5 will-change-transform group-hover/marquee:[animation-play-state:paused] ${
                      isReverse ? "animate-hero-marquee-right" : "animate-hero-marquee-left"
                    }`}
                    key={rowIndex}
                  >
                    {loopedTiles.map((tile, index) => (
                      <div
                        className="grid h-[64px] w-[64px] shrink-0 place-items-center rounded-[10px] border border-[var(--border-light)] bg-white/90 shadow-[0_2px_8px_rgba(15,23,42,.04)] transition-transform duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-soft)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]/90"
                        key={`${tile.label}-${rowIndex}-${index}`}
                        title={tile.label}
                      >
                        <span
                          className="grid h-7 w-7 place-items-center rounded-[6px] font-mono text-[10px] font-bold tracking-tight"
                          style={{
                            color: tile.accent ?? "var(--text-primary)",
                            backgroundColor: "color-mix(in srgb, currentColor 10%, transparent)",
                          }}
                        >
                          {tile.short}
                        </span>
                      </div>
                    ))}
                  </div>
                );
              })}
            </ViewportAnimation>
          ) : hero.visual.type === "image" ? (
            <div className="relative h-[320px] w-full overflow-hidden rounded-[8px] border border-[var(--border-light)] dark:border-[var(--border-dark)]">
              <Image
                src={hero.visual.src}
                alt={hero.visual.alt}
                fill
                className="object-cover"
              />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export function ServiceStatsBar({ stats }: { stats: ServicePageData["stats"] }) {
  return (
    <section className="border-b border-[var(--border-light)] bg-white py-10 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
      <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-4 gap-8 max-[850px]:grid-cols-2 max-[560px]:w-[calc(100%-32px)] max-[560px]:gap-6">
        {stats.map((stat) => (
          <div key={stat.label}>
            <strong className="block font-sans text-[32px] font-semibold leading-none tracking-[-.04em] text-[var(--text-hero)] dark:text-[var(--text-light)]">
              {stat.value}
            </strong>
            <div className="mt-2.5 font-mono text-[9.5px] font-semibold tracking-[.12em] text-[var(--accent)] uppercase">
              {stat.label}
            </div>
            <p className="mt-1 mb-0 text-[11.5px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
              {stat.note}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ServiceCoverageSection({ coverage }: { coverage: NonNullable<ServicePageData["coverage"]> }) {
  return (
    <section className="border-y border-[var(--border-light)] bg-[var(--surface-hero)]/55 bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line)_1px,transparent_1px)] bg-[length:64px_64px] py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
        <div className="max-w-[540px]">
          <span className="font-mono text-[10px] font-semibold tracking-[.14em] text-[var(--text-muted)] uppercase dark:text-[var(--text-muted-light)]">
            {coverage.eyebrow}
          </span>
          <h2 className="mt-2.5 mb-3 font-sans text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
            {coverage.heading}
          </h2>
          <p className="m-0 text-[13px] leading-[1.6] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
            {coverage.description}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-4 divide-x divide-[var(--border-light)] rounded-[6px] border border-[var(--border-light)] bg-white dark:divide-[var(--border-dark)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] max-[960px]:grid-cols-2 max-[960px]:divide-x-0 max-[960px]:divide-y max-[560px]:grid-cols-1">
          {coverage.items.map((item) => (
            <div className="p-6" key={item.title}>
              <h3 className="m-0 font-sans text-[13px] font-semibold tracking-[-.015em] text-[var(--text-primary)] dark:text-[var(--text-light)]">
                {item.title}
              </h3>
              <p className="mt-2.5 mb-0 text-[11.5px] leading-[1.65] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
