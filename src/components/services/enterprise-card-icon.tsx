import type { EnterpriseIconCard } from "@/components/services/service-page.types";

const iconPaths: Record<EnterpriseIconCard["icon"], string> = {
  operations: "M4 7h16M4 12h10M4 17h13M18 14l2 2-2 2",
  experience: "M4 5h16v10H4zM8 19h8M12 15v4",
  connectivity: "M8 12h8M6 8a2 2 0 1 0 0 8M18 8a2 2 0 1 1 0 8",
  insight: "M4 19h16M7 15v-4M12 15V7M17 15v-6",
  trust: "M12 3l7 3v5c0 4.5-3 8.3-7 9.8C8 19.3 5 15.5 5 11V6l7-3z",
  continuity: "M4 12a8 8 0 0 1 14-5l2-2v5h-5l2-2a6 6 0 1 0 1 6",
  usability: "M5 6h14v12H5zM9 10h6M9 14h4",
  performance: "M13 3L4 14h7l-1 7 9-11h-7l1-7z",
  scalability: "M4 16l5-5 4 4 7-7M15 8h5v5",
  integration: "M6 6h5v5H6zM13 13h5v5h-5zM11 8.5h4.5V13M8.5 11v4.5H13",
  roi: "M12 3v18M16 7.5c0-1.7-1.8-3-4-3s-4 1.3-4 3 1.8 2.7 4 3 4 1.3 4 3-1.8 3-4 3-4-1.3-4-3",
  governance:
    "M9 12l2 2 4-4M12 3l7 3v5c0 4.5-3 8.3-7 9.8C8 19.3 5 15.5 5 11V6l7-3z",
};

export function EnterpriseCardIcon({
  icon,
}: {
  icon: EnterpriseIconCard["icon"];
}) {
  return (
    <span className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-[var(--accent)]/25 bg-[var(--accent-soft)]/70 text-[var(--accent)] dark:border-[var(--accent)]/35 dark:bg-[var(--accent)]/15 dark:text-[var(--accent-soft)]">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <path d={iconPaths[icon]} />
      </svg>
    </span>
  );
}
