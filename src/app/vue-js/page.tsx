import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { VuePageSections } from "@/features/frontend-frameworks/vue-page-sections";

export const metadata: Metadata = {
  title: "Vue.js 3.5 & Nuxt Engineering | Sagmetic Infotech",
  description:
    "Progressive Vue 3 SPAs, Nuxt 3/4 SSR platforms, Pinia stores, Vue 2-to-3 migrations, and strict TypeScript component libraries.",
};

export default function VueJsPage() {
  return (
    <SitePageShell>
      <VuePageSections />
    </SitePageShell>
  );
}
