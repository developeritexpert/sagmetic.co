import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { ArchitectureSection } from "@/features/home/sections/architecture-section";
import { BuildNeedsSection } from "@/features/home/sections/build-needs-section";
import { DisciplinesSection } from "@/features/home/sections/disciplines-section";
import { HeroIntroSection } from "@/features/home/sections/hero-intro-section";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroIntroSection />
        <BuildNeedsSection />
        <DisciplinesSection />
        <ArchitectureSection />
      </main>
      <SiteFooter />
    </>
  );
}
