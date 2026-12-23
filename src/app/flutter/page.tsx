import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { MOBILE_GAME_PAGES } from "@/features/mobile-game/mobile-game-data";
import { FlutterPageSections } from "@/features/mobile-game/flutter-page-sections";

const config = MOBILE_GAME_PAGES.flutter;

export const metadata: Metadata = {
  title: config.metaTitle,
  description: config.metaDescription,
};

export default function FlutterPage() {
  return (
    <SitePageShell>
      <FlutterPageSections config={config} />
    </SitePageShell>
  );
}
