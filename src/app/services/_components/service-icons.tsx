import type { ReactNode } from "react";

const iconShapes: Record<string, ReactNode> = {
  code: <path d="m7 6-4 6 4 6M17 6l4 6-4 6M14 4l-4 16" />,
  browser: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="1.5" />
      <path d="M3 8h18M6 6h.01M9 6h.01" />
    </>
  ),
  mobile: (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="1.5" />
      <path d="M10 5h4M11 18.5h2" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
    </>
  ),
  launch: (
    <>
      <path d="M12 20c4-2 6-6 6-12-6 0-10 2-12 6l6 6Z" />
      <path d="m9 15-4 1-2 4 5-1M14 9h.01M7 18l-2 2" />
    </>
  ),
  building: (
    <path d="M4 21V4l8-2v19M12 8h8v13M2 21h20M7 7h2M7 11h2M7 15h2M15 12h2M15 16h2" />
  ),
  link: (
    <>
      <path d="M9.5 14.5 14.5 9.5" />
      <path d="M7.5 16.5H6a4 4 0 0 1 0-8h4M16.5 7.5H18a4 4 0 0 1 0 8h-4" />
    </>
  ),
  cloud: (
    <>
      <path d="M6 18h12a4 4 0 0 0 .5-8A6.5 6.5 0 0 0 6 9a4.5 4.5 0 0 0 0 9Z" />
      <path d="m9 14 3 3 3-3M12 17v-6" />
    </>
  ),
  check: <path d="M5 3h14v18H5zM8 8l1.5 1.5L12 7M14 9h2M8 14l1.5 1.5L12 13M14 15h2" />,
  refresh: (
    <>
      <path d="M20 7v5h-5M4 17v-5h5" />
      <path d="M5.5 9A7 7 0 0 1 18 6l2 2M4 16l2 2a7 7 0 0 0 12.5-3" />
    </>
  ),
  shield: (
    <>
      <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
    </>
  ),
  cursor: (
    <>
      <path d="m5 3 14 10-7 1-3 7L5 3Z" />
      <path d="m12 14 5 6" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
    </>
  ),
  blueprint: <path d="M4 3h12l4 4v14H4zM16 3v5h4M8 12h8M8 16h8M8 8h2" />,
  person: (
    <>
      <circle cx="12" cy="7" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  team: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20a6 6 0 0 1 12 0M16 5a3 3 0 0 1 0 6M17 14a5 5 0 0 1 4 5" />
    </>
  ),
  checklist: <path d="M13 4h7v17H4V4h3M9 4h4v3H9zM8 12l1.5 1.5L12 11M14 13h3M8 17l1.5 1.5L12 16M14 18h3" />,
  tag: (
    <>
      <path d="M3 12V4h8l10 10-7 7L3 12Z" />
      <circle cx="8" cy="8" r="1" />
    </>
  ),
  spark: (
    <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z" />
  ),
  bot: (
    <>
      <rect x="4" y="6" width="16" height="12" rx="2" />
      <path d="M12 3v3M9 11h.01M15 11h.01M9 15h6" />
    </>
  ),
  doc: (
    <>
      <path d="M6 3h9l5 5v13H6z" />
      <path d="M15 3v5h5M9 13h6M9 17h4" />
    </>
  ),
};

export function CatalogueIcon({ name }: { name: string }) {
  return (
    <span
      className="grid h-8 w-8 place-items-center rounded-[6px] border border-[var(--border-light)] bg-[var(--surface-hero)] text-[var(--accent)] transition-colors group-hover:border-[var(--accent-soft)] group-hover:bg-[var(--accent)]/8 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] dark:text-[var(--accent-soft)]"
      aria-hidden="true"
    >
      <svg
        className="h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {iconShapes[name] ?? iconShapes.code}
      </svg>
    </span>
  );
}
