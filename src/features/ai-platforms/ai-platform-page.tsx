import {
  ComparisonTableSection,
  GridCardsSection,
} from "@/components/services/extra-sections";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { ServiceStatsBar } from "@/components/services/hero-and-stats";
import { LlmSystemsHero } from "@/components/services/llm-systems-hero";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { AiPlatformConfig } from "./ai-platform-data";
import { AnthropicApiSection } from "./anthropic-api-section";
import { AnthropicFaqSection } from "./anthropic-faq-section";
import { AnthropicHeroSection } from "./anthropic-hero-section";
import { AnthropicModelMatrixSection } from "./anthropic-model-matrix-section";
import { DeepSeekPageSections } from "./deepseek-page-sections";
import { GeminiPageSections } from "./gemini-page-sections";
import { LlamaPageSections } from "./llama-page-sections";
import { MistralPageSections } from "./mistral-page-sections";
import { OpenAiFaqSection } from "./openai-faq-section";
import { OpenAiHeroSection } from "./openai-hero-section";
import { OpenAiModelEvalSection } from "./openai-model-eval-section";
import { OpenAiTimelineSection } from "./openai-timeline-section";
import { QwenPageSections } from "./qwen-page-sections";

export function AiPlatformPageSections({ config }: { config: AiPlatformConfig }) {
  if (config.slug === "gemini") {
    return <GeminiPageSections />;
  }
  if (config.slug === "llama") {
    return <LlamaPageSections />;
  }
  if (config.slug === "mistral") {
    return <MistralPageSections />;
  }
  if (config.slug === "qwen") {
    return <QwenPageSections />;
  }
  if (config.slug === "deepseek") {
    return <DeepSeekPageSections />;
  }

  const isOpenAi = config.slug === "openai";
  const isAnthropic = config.slug === "anthropic";

  return (
    <>
      {isOpenAi ? (
        <OpenAiHeroSection />
      ) : isAnthropic ? (
        <AnthropicHeroSection />
      ) : (
        <LlmSystemsHero headingId={`${config.slug}-heading`} {...config.hero} />
      )}
      <ServiceStatsBar stats={config.stats} />
      {isOpenAi ? (
        <>
          <OpenAiModelEvalSection />
          <OpenAiTimelineSection />
          <OpenAiFaqSection />
        </>
      ) : isAnthropic ? (
        <>
          <AnthropicApiSection />
          <AnthropicModelMatrixSection />
          <AnthropicFaqSection />
        </>
      ) : (
        <>
          <GridCardsSection data={config.capabilities} />
          <ComparisonTableSection data={config.modelMatrix} />
          <FaqAccordionSection faq={config.faq} variant="split" />
        </>
      )}
      <BottomCtaSection bottomCta={config.bottomCta} />
    </>
  );
}
