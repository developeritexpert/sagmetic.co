import Link from "next/link";

export interface LlmSystemsHeroProps {
  headingId: string;
  badge: string;
  title: {
    first: string;
    second: string;
  };
  description: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
  highlights: string[];
  tone?: "indigo" | "red";
}

/**
 * Centered grid hero shared across all "LLM & data systems" service pages.
 */
export function LlmSystemsHero({
  headingId,
  badge,
  title,
  description,
  primaryCta,
  secondaryCta,
  highlights,
  tone = "red",
}: LlmSystemsHeroProps) {
  const isRed = tone === "red";
  const strokeColor = isRed ? "var(--accent)" : "var(--tone-4942c9)";

  return (
    <section
      aria-labelledby={headingId}
      className={`relative isolate overflow-hidden border-b border-[var(--border-light)] dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] ${
        isRed ? "bg-[#fff4f4]" : "bg-[#f0f1ff]"
      }`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-[size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent)] ${
          isRed
            ? "bg-[linear-gradient(to_right,rgba(220,38,38,.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(220,38,38,.055)_1px,transparent_1px)]"
            : "bg-[linear-gradient(to_right,rgba(73,66,201,.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(73,66,201,.055)_1px,transparent_1px)]"
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${
          isRed
            ? "bg-[radial-gradient(ellipse_62%_72%_at_50%_0%,rgba(220,38,38,.10),transparent_72%)]"
            : "bg-[radial-gradient(ellipse_62%_72%_at_50%_0%,rgba(73,66,201,.12),transparent_72%)]"
        }`}
      />
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-50 dark:opacity-30"
        viewBox="0 0 1440 560"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <path
          d="M-40 390C130 330 210 430 360 380S585 275 730 325s214 106 357 44 227-129 397-55"
          stroke={strokeColor}
          strokeOpacity=".22"
          strokeWidth="1.5"
        />
        <path
          d="M-35 435C135 375 230 475 375 425s216-103 359-53 211 107 357 45 226-129 392-55"
          stroke={strokeColor}
          strokeOpacity=".12"
          strokeWidth="1"
        />
        <circle cx="360" cy="380" r="4" fill={strokeColor} fillOpacity=".42" />
        <circle cx="730" cy="325" r="5" fill={strokeColor} fillOpacity=".55" />
        <circle cx="1087" cy="369" r="4" fill={strokeColor} fillOpacity=".4" />
      </svg>
      <div className="relative mx-auto flex min-h-[520px] w-[min(1160px,calc(100%-48px))] flex-col items-center justify-center py-20 text-center max-[560px]:min-h-[500px] max-[560px]:w-[calc(100%-32px)] max-[560px]:py-16">
        <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border-light)] bg-white/80 px-3 py-1 font-mono text-[9px] font-semibold tracking-[.14em] text-[var(--text-muted)] uppercase dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-muted-light)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
          {badge}
        </p>
        <h1
          className="m-0 max-w-[920px] font-sans text-[clamp(44px,7vw,82px)] font-semibold leading-[.99] tracking-[-.055em] text-[var(--text-hero)] dark:text-[var(--text-light-hero)]"
          id={headingId}
        >
          {title.first}
          <br />
          <span className={isRed ? "text-[var(--accent)]" : "text-[var(--tone-4942c9)]"}>
            {title.second}
          </span>
        </h1>
        <p className="mt-6 mb-0 max-w-[680px] text-[15px] leading-[1.7] text-[var(--text-body)] dark:text-[var(--text-light-muted)] max-[560px]:text-[13px]">
          {description}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            className="inline-flex min-h-11 items-center gap-2 rounded-[5px] bg-[var(--accent)] px-5 text-[12px] font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
            href={primaryCta.href}
          >
            {primaryCta.label} <span aria-hidden="true">→</span>
          </Link>
          <Link
            className="inline-flex min-h-11 items-center rounded-[5px] border border-[var(--border-light)] bg-white/80 px-5 text-[12px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-white dark:border-[var(--border-dark)] dark:bg-[var(--surface-raised-dark)] dark:text-[var(--text-light)]"
            href={secondaryCta.href}
          >
            {secondaryCta.label}
          </Link>
        </div>
        <ul className="mt-8 mb-0 flex flex-wrap justify-center gap-x-6 gap-y-2 p-0 text-[10px] text-[var(--text-muted)] dark:text-[var(--text-muted-light)]">
          {highlights.map((item) => (
            <li className="flex items-center gap-1.5" key={item}>
              <span className="text-[var(--accent)]" aria-hidden="true">
                ✓
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
