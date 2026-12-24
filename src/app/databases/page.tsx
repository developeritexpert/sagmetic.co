import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { DatabasesPageSections } from "@/features/cloud-data/databases-page-sections";

export const metadata: Metadata = {
  title: "Database Engineering Services | Sagmetic Infotech",
  description:
    "Build a dependable data foundation across PostgreSQL, Supabase, MongoDB, Redis, and TimescaleDB with zero-downtime migrations and query tuning.",
};

export default function DatabasesPage() {
  return (
    <SitePageShell>
      <DatabasesPageSections />
    </SitePageShell>
  );
}
