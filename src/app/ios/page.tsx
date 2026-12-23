import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { MOBILE_GAME_PAGES } from "@/features/mobile-game/mobile-game-data";
import { IosPageSections } from "@/features/mobile-game/ios-page-sections";

const config = MOBILE_GAME_PAGES.ios;

export const metadata: Metadata = {
  title: config.metaTitle,
  description: config.metaDescription,
};

export default function IosPage() {
  return (
    <SitePageShell>
      <IosPageSections config={config} />
    </SitePageShell>
  );
}
