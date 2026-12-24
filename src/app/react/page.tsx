import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { ReactPageSections } from "@/features/frontend-frameworks/react-page-sections";

export const metadata: Metadata = {
  title: "React 19 & Next.js Engineering | Sagmetic Infotech",
  description:
    "Production React 19 interfaces, Next.js App Router platforms, Vite SPAs, and shared Storybook design systems built for Core Web Vitals and scale.",
};

export default function ReactPage() {
  return (
    <SitePageShell>
      <ReactPageSections />
    </SitePageShell>
  );
}
