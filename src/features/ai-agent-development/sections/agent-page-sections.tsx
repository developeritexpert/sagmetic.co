import { AgentArchitectureSections } from "./agent-architecture-sections";
import { AgentBentoSection } from "./agent-bento-section";
import { AgentHeroSection } from "./agent-hero-section";

export function AiAgentDevelopmentPageSections() {
  return (
    <>
      <AgentHeroSection />
      <AgentBentoSection />
      <AgentArchitectureSections />
    </>
  );
}
