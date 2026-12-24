import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { AngularPageSections } from "@/features/frontend-frameworks/angular-page-sections";

export const metadata: Metadata = {
  title: "Angular 19+ & Enterprise Engineering | Sagmetic Infotech",
  description:
    "Enterprise Angular 19+ platforms with Standalone Components, Signals, Zoneless change detection, NgRx SignalStore, incremental SSR hydration, and Nx monorepos.",
};

export default function AngularPage() {
  return (
    <SitePageShell>
      <AngularPageSections />
    </SitePageShell>
  );
}
