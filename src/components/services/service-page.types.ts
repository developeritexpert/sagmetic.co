import type { SimpleIcon } from "simple-icons";
import type { DesignTeamsVisualVariant } from "./design-teams-hero-visual";

export interface HeroTitleSegment {
  text: string;
  tone?: "default" | "muted" | "accent";
}

export interface HeroTechTile {
  label: string;
  short: string;
  accent?: string;
  iconSrc?: string;
  brandIcon?: SimpleIcon;
}

export interface StatItem {
  value: string;
  label: string;
  note: string;
}

export interface CoverageItem {
  title: string;
  description: string;
}

export interface CatalogueItem {
  title: string;
  description: string;
  href: string;
  icon: string;
}

export interface CatalogueCategory {
  title: string;
  subtitle: string;
  dotColor?: "accent" | "sky" | "emerald" | "amber";
  items: CatalogueItem[];
  fillerImage?: {
    src: string;
    alt: string;
  };
}

export interface EngagementModel {
  title: string;
  subtitle: string;
  eyebrow: string;
  description: string;
  bullets: string[];
  ctaLabel: string;
  ctaHref: string;
  featured?: boolean;
  badge?: string;
}

export interface PricingRow {
  engagement: string;
  range: string;
  timeline: string;
  whatItBuys: string;
}

export interface EvaluationQuestion {
  question: string;
  answer: string;
}

export interface TimelinePhase {
  week: string;
  title: string;
  description: string;
  tone?: "neutral" | "accent" | "amber" | "emerald";
  highlighted?: boolean;
}

export interface PipelineStep {
  label: string;
  tone?: "default" | "teal" | "amber" | "emerald" | "accent";
  highlighted?: boolean;
}

export interface StandardPillar {
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  paragraphs: string[];
}

export interface GridCardItem {
  title: string;
  description: string;
  linkLabel?: string;
  href?: string;
}

export interface GridCardsSectionData {
  eyebrow: string;
  heading: string;
  description?: string;
  columns?: 3 | 4;
  items: GridCardItem[];
  fillerVariant?: "grid" | "code";
  footnote?: string;
}

export interface NumberedStandardItem {
  number: string;
  title: string;
  description: string;
  bullets: string[];
}

export interface NumberedStandardsSectionData {
  eyebrow: string;
  heading: string;
  description: string;
  items: NumberedStandardItem[];
}

export interface ProcessCardStep {
  number: string;
  title: string;
  timing: string;
  description: string;
}

export interface ProcessCardsSectionData {
  eyebrow: string;
  heading: string;
  steps: ProcessCardStep[];
}

export interface TableSectionData {
  eyebrow: string;
  heading: string;
  description?: string;
  headers: string[];
  rows: string[][];
  footnote?: string;
  goDeeperLinks?: { label: string; href: string }[];
}

export interface FeaturedProjectItem {
  name: string;
  logoText: string;
  description: string;
  accentBg: string;
  href: string;
  imageSrc?: string;
}

export interface FeaturedProjectsSectionData {
  eyebrow: string;
  heading: string;
  items: FeaturedProjectItem[];
  ctaLabel: string;
  ctaHref: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  company: string;
  imageSrc?: string;
  metric?: string;
  href?: string;
}

export interface TestimonialsSectionData {
  eyebrow: string;
  heading: string;
  items: TestimonialItem[];
}

export interface TextGridSectionData {
  eyebrow: string;
  heading: string;
  description?: string;
  columns?: 3 | 4;
  items: { title: string; description: string }[];
  footnote?: string;
}

export interface EnterpriseIconCard {
  eyebrow: string;
  title: string;
  description: string;
  icon:
    | "operations"
    | "experience"
    | "connectivity"
    | "insight"
    | "trust"
    | "continuity"
    | "usability"
    | "performance"
    | "scalability"
    | "integration"
    | "roi"
    | "governance";
}

export interface EnterprisePageData {
  hero: {
    badge: string;
    title: string;
    description: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    meta: string[];
  };
  stats: { value: string; label: string }[];
  characteristics: {
    heading: string;
    paragraphs: string[];
    cardEyebrow: string;
    cardHeading: string;
    cardItems: { title: string; description: string }[];
  };
  whatWeBuild: {
    heading: string;
    description: string;
    items: EnterpriseIconCard[];
  };
  architecture: {
    eyebrow: string;
    heading: string;
    description: string;
    layers: {
      number: string;
      title: string;
      description: string;
      tags: string[];
    }[];
  };
  benefits: {
    heading: string;
    description: string;
    items: EnterpriseIconCard[];
  };
  integrationFirst: {
    eyebrow: string;
    heading: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
    diagramNodes: string[];
  };
  showDontTell: {
    eyebrow: string;
    heading: string;
    description: string;
    filename: string;
    codeLines: string[];
    resultLabel: string;
    resultLines: { key: string; value: string; accent?: boolean }[];
  };
  process: {
    heading: string;
    description: string;
    steps: {
      number: string;
      title: string;
      description: string;
    }[];
  };
  comparison: {
    heading: string;
    description: string;
    headers: [string, string, string];
    rows: [string, string, string][];
  };
  outsourcing: {
    heading: string;
    paragraphs: string[];
    cardEyebrow: string;
    cardHeading: string;
    cardItems: { title: string; description: string }[];
  };
  securityBanner: {
    eyebrow: string;
    heading: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
  };
  whatYouGet: {
    heading: string;
    description: string;
    items: { title: string; description: string }[];
  };
  waysToEngage: {
    heading: string;
    description: string;
    cards: {
      eyebrow: string;
      title: string;
      description: string;
      bullets: string[];
      ctaLabel: string;
      ctaHref: string;
      featured?: boolean;
    }[];
    bottomLineEyebrow: string;
    bottomLineQuote: string;
  };
}

export interface ServicePageData {
  slug: string;
  metadata: {
    title: string;
    description: string;
  };
  hero: {
    badge: string;
    titleSegments: HeroTitleSegment[];
    description: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    highlights: string[];
    visual:
      | {
          type: "tech-grid";
          tiles: HeroTechTile[];
        }
      | {
          type: "image";
          src: string;
          alt: string;
        }
      | {
          type: "design-teams";
          variant: DesignTeamsVisualVariant;
        };
  };
  stats: StatItem[];
  coverage?: {
    eyebrow: string;
    heading: string;
    description: string;
    items: CoverageItem[];
  };
  catalogue?: {
    eyebrow: string;
    heading: string;
    description: string;
    categories: CatalogueCategory[];
  };
  engagements?: {
    eyebrow: string;
    heading: string;
    description: string;
    models: EngagementModel[];
  };
  pricing?: {
    eyebrow: string;
    heading: string;
    description: string;
    rows: PricingRow[];
    footnote: string;
  };
  evaluation?: {
    eyebrow: string;
    heading: string;
    description: string;
    questions: EvaluationQuestion[];
    guideNotePrefix: string;
    guideLinkLabel: string;
    guideLinkHref: string;
  };
  timeline?: {
    eyebrow: string;
    heading: string;
    description: string;
    phases: TimelinePhase[];
  };
  standards?: {
    eyebrow: string;
    heading: string;
    description: string;
    pipeline: PipelineStep[];
    pillars: StandardPillar[];
  };
  gridSections?: GridCardsSectionData[];
  numberedStandards?: NumberedStandardsSectionData;
  processCards?: ProcessCardsSectionData;
  prePricingTable?: TableSectionData;
  comparisonTable?: TableSectionData;
  featuredProjects?: FeaturedProjectsSectionData;
  testimonials?: TestimonialsSectionData;
  textGridTop?: TextGridSectionData;
  textGridBottom?: TextGridSectionData;
  relatedGrid?: GridCardsSectionData;
  enterprise?: EnterprisePageData;
  faq: {
    eyebrow: string;
    heading: string;
    description: string;
    defaultOpenIndex?: number | null;
    items: FaqItem[];
  };
  bottomCta: {
    heading: string;
    description: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
  };
}
