import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { MOBILE_GAME_PAGES } from "@/features/mobile-game/mobile-game-data";
import { AndroidPageSections } from "@/features/mobile-game/android-page-sections";

const config = MOBILE_GAME_PAGES.android;

export const metadata: Metadata = {
  title: config.metaTitle,
  description: config.metaDescription,
};

export default function AndroidPage() {
  return (
    <SitePageShell>
      <AndroidPageSections config={config} />
    </SitePageShell>
  );
}
