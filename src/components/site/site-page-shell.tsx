import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

export function SitePageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="bg-white dark:bg-[var(--surface-dark)]">{children}</main>
      <SiteFooter />
    </>
  );
}
