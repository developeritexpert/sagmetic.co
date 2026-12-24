import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { LaravelPageSections } from "@/features/backend-languages/laravel-page-sections";

export const metadata: Metadata = {
  title: "Laravel 11/12 & Octane SaaS Engineering | Sagmetic Infotech",
  description:
    "Resilient Laravel 11/12 platforms with Octane FrankenPHP workers, Horizon queues, Reverb WebSockets, Filament admin, and multi-tenant SaaS architecture.",
};

export default function LaravelPage() {
  return (
    <SitePageShell>
      <LaravelPageSections />
    </SitePageShell>
  );
}
