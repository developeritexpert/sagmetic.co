import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { MOBILE_GAME_PAGES } from "@/features/mobile-game/mobile-game-data";
import { ReactNativePageSections } from "@/features/mobile-game/react-native-page-sections";

const config = MOBILE_GAME_PAGES["react-native"];

export const metadata: Metadata = {
  title: config.metaTitle,
  description: config.metaDescription,
};

export default function ReactNativePage() {
  return (
    <SitePageShell>
      <ReactNativePageSections config={config} />
    </SitePageShell>
  );
}
