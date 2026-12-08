import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { HeroIntroSection } from "@/components/hero-intro-section";
import { BuildNeedsSection } from "@/components/build-needs-section";
import { DisciplinesSection } from "@/components/disciplines-section";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroIntroSection />
        <BuildNeedsSection />
        <DisciplinesSection />
      </main>
      <SiteFooter />
    </>
  );
}
