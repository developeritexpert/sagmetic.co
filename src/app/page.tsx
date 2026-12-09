import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { DeferredHomeSections } from "@/features/home/sections/deferred-home-sections";
import { HeroIntroSection } from "@/features/home/sections/hero-intro-section";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroIntroSection />
        <DeferredHomeSections />
      </main>
      <SiteFooter />
    </>
  );
}
