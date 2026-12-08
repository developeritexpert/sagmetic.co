import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { ServicePageData } from "@/components/services/service-page.types";

const faq: ServicePageData["faq"] = {
  eyebrow: "QUESTIONS",
  heading: "Questions",
  description: "What teams ask before a first call.",
  defaultOpenIndex: 0,
  items: [
    {
      question: "How much does it cost to build a mobile app?",
      paragraphs: [
        "A single-platform MVP is the smallest of these, a cross-platform React Native build covering both stores sits in the middle, and a fully native iOS and Android build is the largest. None of them assume you already have designs, since design is usually the missing piece when someone asks.",
        "Integration count and whether the app works offline are what move a mobile quote most. A scoping call produces a figure faster than any range on a page would.",
      ],
    },
    {
      question: "Should we build native, React Native, or Flutter?",
      paragraphs: [
        "Choose React Native when you want one team shipping to both stores and your product doesn't depend on bleeding-edge OS or GPU pipelines. Choose native Swift and Kotlin when hardware APIs, background execution, or platform-level polish are the product itself. Choose Flutter when you want custom cross-platform rendering and are comfortable staffing Dart.",
      ],
    },
    {
      question: "Do we actually need an app, or would a mobile website work?",
      paragraphs: [
        "If your app mostly displays information or collects forms without offline sync, camera pipelines, or push notifications, a responsive web app or PWA skips store review, deploys instantly, and costs significantly less.",
      ],
    },
    {
      question: "How long does App Store review take, and can it delay launch?",
      paragraphs: [
        "Apple review typically takes 24–48 hours per submission, and rejections reset the clock. Google Play clears faster but scrutinizes data safety declarations closely. We always budget a buffer week and handle resubmissions end to end.",
      ],
    },
    {
      question: "What does mobile app maintenance cost after launch?",
      paragraphs: [
        "Plan for yearly iOS and Android SDK updates, deprecated API replacements, crash monitoring, and third-party dependency bumps. Roughly half of an app's lifetime engineering cost happens after v1 ships.",
      ],
    },
    {
      question: "Do we own the code and the app store accounts?",
      paragraphs: [
        "Yes, 100%. Both the Apple Developer and Google Play Console accounts stay under your company's ownership, and all source code and CI/CD pipelines live in your repositories from commit one.",
      ],
    },
  ],
};

const bottomCta: ServicePageData["bottomCta"] = {
  heading: "Not sure whether this needs to be an app yet?",
  description:
    "Thirty minutes with a mobile engineer, before anything is scoped. You will leave knowing whether native, React Native, or a mobile website is the honest answer for your product, what App Store review is likely to flag before it flags it, and roughly what a real build and its first maintenance year cost — whether or not you build it with us.",
  primaryCta: { label: "Talk to a mobile engineer", href: "/contact?offer=mobile" },
  secondaryCta: { label: "All software development services", href: "/services" },
};

export function MobileFaqCtaSection() {
  return (
    <>
      <FaqAccordionSection faq={faq} />
      <BottomCtaSection bottomCta={bottomCta} />
    </>
  );
}
