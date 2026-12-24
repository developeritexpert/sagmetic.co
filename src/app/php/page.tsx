import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { PhpPageSections } from "@/features/backend-languages/php-page-sections";

export const metadata: Metadata = {
  title: "PHP & Laravel Development | PHP 8.4 & Octane | Sagmetic.co",
  description:
    "Modern PHP 8.4 engineering: Laravel 11, Symfony 7, Octane with FrankenPHP/Swoole, Horizon queues, and zero-downtime PHP 7 to 8.4 upgrades.",
};

export default function PhpPage() {
  return (
    <SitePageShell>
      <PhpPageSections />
    </SitePageShell>
  );
}
