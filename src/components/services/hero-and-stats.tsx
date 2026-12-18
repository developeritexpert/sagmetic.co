import Image from "next/image";
import Link from "next/link";
import { StatCounter } from "@/components/stat-counter";
import { ViewportAnimation } from "@/components/viewport-animation";
import { DesignTeamsHeroVisual } from "./design-teams-hero-visual";
import type { ServicePageData } from "./service-page.types";

export const defaultHeroTechVisual: ServicePageData["hero"]["visual"] = {
  type: "tech-grid",
  tiles: [
    { label: "React", short: "⚛", iconSrc: "/icons-svg/react.svg" },
    { label: "Next.js", short: "N", iconSrc: "/icons-svg/nextjs.svg" },
    { label: "C#", short: "C#", iconSrc: "/icons-svg/csharp.svg" },
    { label: "AWS", short: "AWS", iconSrc: "/icons-svg/aws.svg" },
    { label: "Android", short: "AND", iconSrc: "/icons-svg/android.svg" },
    { label: "GraphQL", short: "GQL", iconSrc: "/icons-svg/graphql.svg" },
    { label: "TypeScript", short: "TS", iconSrc: "/icons-svg/typescript.svg" },
    { label: "Docker", short: "DOC", iconSrc: "/icons-svg/docker.svg" },
    { label: "Kubernetes", short: "K8S", iconSrc: "/icons-svg/kubernetes.svg" },
    { label: "PostgreSQL", short: "SQL", iconSrc: "/icons-svg/postgresql.svg" },
    { label: "MongoDB", short: "MDB", iconSrc: "/icons-svg/mongodb-icon-light.svg" },
    { label: "Google Cloud", short: "GCP", iconSrc: "/icons-svg/google-cloud.svg" },
    { label: "Python", short: "PY", iconSrc: "/icons-svg/python.svg" },
    { label: "Node.js", short: "JS", iconSrc: "/icons-svg/nodejs.svg" },
    { label: "Terraform", short: "TF", iconSrc: "/icons-svg/terraform.svg" },
    { label: "Go", short: "GO", iconSrc: "/icons-svg/golang.svg" },
    { label: "Azure", short: "AZ", iconSrc: "/icons-svg/azure.svg" },
    { label: "OpenAI", short: "AI", iconSrc: "/icons-svg/openai.svg" },
    { label: "PHP", short: "PHP", iconSrc: "/icons-svg/php.svg" },
    { label: "Figma", short: "FIG", iconSrc: "/icons-svg/figma.svg" },
    { label: "Shopify", short: "SHP", iconSrc: "/icons-svg/shopify.svg" },
    { label: "WordPress", short: "WP", iconSrc: "/icons-svg/wordpress.svg" },
    { label: "n8n", short: "n8n", iconSrc: "/icons-svg/n8n.svg" },
    { label: "GitHub Actions", short: "GHA", iconSrc: "/icons-svg/githubactions.svg" },
  ],
};

export function ServiceHeroSection({ hero }: { hero: ServicePageData["hero"] }) {
  const techTiles = hero.visual.type === "tech-grid" ? hero.visual.tiles : null;

  return (
    <section className="relative overflow-hidden border-b border-[var(--border-light)] bg-white bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line)_1px,transparent_1px)] bg-[length:64px_64px] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
      <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-[1.05fr_.95fr] items-center gap-8 py-14 max-[960px]:grid-cols-1 max-[960px]:py-10 max-[560px]:w-[calc(100%-32px)]">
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

        <div className="relative min-w-0 flex items-center justify-start overflow-visible max-[960px]:hidden">
          {techTiles ? (
            <div className="relative w-[calc(100%+max(24px,calc((100vw-1160px)/2)))] max-w-none">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-4 left-12 right-0 rounded-full bg-[radial-gradient(ellipse_65%_55%_at_55%_50%,rgba(212,109,123,0.09),transparent_75%)] blur-2xl"
              />
              <ViewportAnimation
                className="group/marquee relative w-full space-y-3 overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent_0%,black_18%,black_90%,transparent_100%)]"
                aria-hidden="true"
              >
                {[0, 1, 2, 3].map((rowIndex) => {
                  const rowSize = Math.ceil(techTiles.length / 4);
                  const rowTiles = techTiles.slice(rowIndex * rowSize, (rowIndex + 1) * rowSize);
                  const isReverse = rowIndex % 2 === 1;
                  const loopedTiles = [...rowTiles, ...rowTiles, ...rowTiles];

                  return (
                    <div
                      className={`flex w-max gap-3 will-change-transform group-hover/marquee:[animation-play-state:paused] ${
                        isReverse ? "animate-hero-marquee-right pl-8" : "animate-hero-marquee-left"
                      }`}
                      key={rowIndex}
                    >
                      {loopedTiles.map((tile, index) => (
                        <div
                          className="group/tile relative grid h-[72px] w-[72px] shrink-0 place-items-center rounded-[12px] border border-[var(--border-light)] bg-white/95 shadow-[0_4px_14px_rgba(17,23,25,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]/60 hover:shadow-[0_8px_20px_rgba(212,109,123,0.12)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]/95"
                          key={`${tile.label}-${rowIndex}-${index}`}
                          title={tile.label}
                        >
                          {/* {tile.accent ? (
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 rounded-[inherit]"
                              style={{
                                backgroundColor: `color-mix(in srgb, ${tile.accent} 12%, transparent)`,
                              }}
                            />
                          ) : hero.visual.type === "design-teams" ? (
            <DesignTeamsHeroVisual variant={hero.visual.variant} />
          ) : null} */}
                          {tile.brandIcon ? (
                            <svg
                              aria-hidden="true"
                              className="relative  z-10 h-[30px] w-[30px] object-contain transition-transform duration-200 group-hover/tile:scale-110"
                              viewBox="0 0 24 24"
                              fill={`#${tile.brandIcon.hex}`}
                            >
                              <path d={tile.brandIcon.path} />
                            </svg>
                          ) : tile.iconSrc ? (
                            <Image
                              src={tile.iconSrc}
                              alt={tile.label}
                              width={30}
                              height={30}
                              className="relative z-10 h-[30px] w-[30px] object-contain transition-transform duration-200 group-hover/tile:scale-110"
                            />
                          ) : (
                            <span
                              className="relative z-10 grid h-8 w-8 place-items-center rounded-[7px] font-mono text-[10px] font-bold tracking-tight"
                              style={{
                                color: tile.accent ?? "var(--text-primary)",
                                backgroundColor: "color-mix(in srgb, currentColor 10%, transparent)",
                              }}
                            >
                              {tile.short}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  );
                })}
              </ViewportAnimation>
            </div>
          ) : hero.visual.type === "image" ? (
            <div className="relative w-full">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-3xl bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,color-mix(in_srgb,var(--accent)_11%,transparent),transparent_75%)] blur-xl"
              />
              <div className="relative overflow-hidden rounded-2xl border border-[var(--border-light)] bg-[var(--surface-hero)] shadow-sm dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)]">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={hero.visual.src}
                    alt={hero.visual.alt}
                    fill
                    priority
                    sizes="(max-width: 960px) 100vw, 540px"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent"
                  />
                </div>
              </div>
            </div>
          ) : hero.visual.type === "design-teams" ? (
            <DesignTeamsHeroVisual variant={hero.visual.variant} />
          ) : null}
        </div>
      </div>
    </section>
  );
}

function parseStatValue(value: string) {
  const match = value.trim().match(/^([^\d]*)(\d+)([^\d]*)$/);
  if (!match) return null;
  const target = Number.parseInt(match[2], 10);
  if (Number.isNaN(target)) return null;
  return {
    prefix: match[1],
    target,
    suffix: match[3],
  };
}

export type StatsBarVariant = "default" | "cards" | "dark-band" | "minimal";

function StatValue({
  value,
  className,
}: {
  value: string;
  className: string;
}) {
  const parsed = parseStatValue(value);
  if (parsed) {
    return (
      <StatCounter
        target={parsed.target}
        duration={950}
        prefix={parsed.prefix}
        suffix={parsed.suffix}
        finalValue={value}
        className={className}
      />
    );
  }
  return <strong className={className}>{value}</strong>;
}

export function ServiceStatsBar({
  stats,
  variant = "default",
}: {
  stats: ServicePageData["stats"];
  variant?: StatsBarVariant;
}) {
  if (variant === "cards") {
    return (
      <section className="border-b border-[var(--border-light)] bg-[var(--surface-hover)]/45 py-10 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
        <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-4 gap-4 max-[900px]:grid-cols-2 max-[560px]:w-[calc(100%-32px)] max-[560px]:grid-cols-1">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-[var(--border-light)] border-l-[3px] border-l-[var(--accent)] bg-white p-5 shadow-[0_10px_28px_-18px_rgba(15,23,42,0.16)] transition-transform duration-200 hover:-translate-y-0.5 dark:border-[var(--border-dark)] dark:border-l-[var(--accent)] dark:bg-[var(--surface-raised-dark)]"
            >
              <StatValue
                value={stat.value}
                className="block whitespace-nowrap font-sans text-[clamp(28px,3vw,38px)] font-semibold leading-none tracking-[-.04em] text-[var(--text-heading)] dark:text-[var(--text-light)]"
              />
              <div className="mt-2.5 text-[12px] font-semibold text-[var(--text-primary)] dark:text-[var(--text-light)]">
                {stat.label}
              </div>
              <p className="mt-1 mb-0 font-mono text-[10px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
                {stat.note}
              </p>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (variant === "dark-band") {
    return (
      <section className="relative overflow-hidden border-y border-slate-800 bg-slate-950 py-11 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(148,163,184,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.22) 1px, transparent 1px)",
            backgroundSize: "36px 36px",
          }}
        />
        <div className="relative mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-4 gap-6 max-[850px]:grid-cols-2 max-[560px]:w-[calc(100%-32px)]">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="rounded-xl border border-slate-800/90 bg-slate-900/75 p-5 backdrop-blur-xs"
            >
              <div className="flex items-center justify-between font-mono text-[9.5px] text-slate-400">
                <span>METRIC 0{index + 1}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              </div>
              <StatValue
                value={stat.value}
                className="mt-3 block whitespace-nowrap font-sans text-[clamp(28px,3.2vw,40px)] font-semibold leading-none tracking-[-.04em] text-white"
              />
              <div className="mt-2.5 text-[12px] font-medium text-slate-200">
                {stat.label}
              </div>
              <div className="mt-1 font-mono text-[10px] text-slate-400">
                {stat.note}
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (variant === "minimal") {
    return (
      <section className="border-b border-[var(--border-light)] bg-white py-10 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
        <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-4 gap-6 text-center max-[850px]:grid-cols-2 max-[560px]:w-[calc(100%-32px)]">
          {stats.map((stat) => (
            <div key={stat.label} className="px-2">
              <StatValue
                value={stat.value}
                className="block whitespace-nowrap font-sans text-[clamp(30px,3.4vw,42px)] font-bold leading-none tracking-[-.04em] text-[var(--accent)]"
              />
              <div className="mt-2 text-[12.5px] font-semibold text-[var(--text-heading)] dark:text-[var(--text-light)]">
                {stat.label}
              </div>
              <span className="mt-1.5 inline-block rounded-full border border-[var(--border-light)] bg-[var(--surface-hover)] px-2.5 py-0.5 font-mono text-[9.5px] text-[var(--text-muted)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-muted-light)]">
                {stat.note}
              </span>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="border-b border-[var(--border-light)] bg-[var(--surface-hero)]/45 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)]">
      <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-4 divide-x divide-[var(--border-light)] dark:divide-[var(--border-dark)] max-[850px]:grid-cols-2 max-[850px]:divide-x-0 max-[850px]:divide-y max-[560px]:w-[calc(100%-32px)]">
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className="group relative px-7 py-9 transition-colors hover:bg-white/75 dark:hover:bg-[var(--surface-raised-dark)]/60 first:pl-0 last:pr-0 max-[850px]:px-0 max-[850px]:py-6"
          >
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[2px] scale-x-0 bg-[var(--accent)] transition-transform duration-300 origin-left group-hover:scale-x-100"
            />

            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[9.5px] font-semibold tracking-[.14em] text-[var(--text-muted)]/70 dark:text-[var(--text-muted-light)]/60">
                0{index + 1}
              </span>
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]/40 transition-colors group-hover:bg-[var(--accent)]"
              />
            </div>

            <StatValue
              value={stat.value}
              className="mt-4 block whitespace-nowrap font-sans text-[clamp(34px,3.6vw,46px)] font-semibold leading-none tracking-[-.045em] text-[var(--text-hero)] dark:text-[var(--text-light)]"
            />

            <div className="mt-3 font-mono text-[9.5px] font-semibold tracking-[.12em] text-[var(--accent)] uppercase">
              {stat.label}
            </div>
            <p className="mt-1 mb-0 text-[11.5px] leading-[1.5] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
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
