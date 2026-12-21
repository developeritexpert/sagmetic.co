import { AiAppBentoSections } from "./ai-app-bento-sections";
import { AiAppHeroSection } from "./ai-app-hero";
import { AiAppMetricsAndStack } from "./ai-app-metrics-and-stack";

export function AiApplicationDevelopmentPageSections() {
  return (
    <>
      <AiAppHeroSection />
      <AiAppBentoSections />
      <AiAppMetricsAndStack />
    </>
  );
}
