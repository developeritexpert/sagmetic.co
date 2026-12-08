import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { ServicePageData } from "@/components/services/service-page.types";

const faq: ServicePageData["faq"] = {
  eyebrow: "Questions",
  heading: "Buying MVP development",
  description:
    "Direct answers on scope, ownership, stack choices, and what happens after launch.",
  defaultOpenIndex: 0,
  items: [
    {
      question: "How narrow does an MVP really need to be?",
      paragraphs: [
        "Narrow enough that one type of user can complete one valuable job from start to finish in six to ten weeks without workarounds. Everything else waits until real users confirm that the core loop works.",
      ],
    },
    {
      question: "Do we own the code, infrastructure, and design files?",
      paragraphs: [
        "Yes, from commit one. We work inside your GitHub repository and deploy into your cloud account, so there is no IP transfer step at the end.",
      ],
    },
    {
      question: "Can we start with discovery before committing to the full build?",
      paragraphs: [
        "Yes. A two-to-four-week discovery engagement produces a concrete specification, architecture plan, and fixed-scope build quote that you own regardless of who builds it.",
      ],
    },
    {
      question: "Will we have to throw the MVP away to scale?",
      paragraphs: [
        "No. You may replace or simplify specific product experiments, which is healthy, but the underlying auth, database schema, deployment pipeline, and test suite are production grade.",
      ],
    },
    {
      question: "What if we already have designs or a partial codebase?",
      paragraphs: [
        "We audit what exists during scoping, keep everything that is solid, and focus build weeks only on the missing engineering work.",
      ],
    },
    {
      question: "What happens after the first release ships?",
      paragraphs: [
        "You can transition cleanly to your in-house team with full documentation, or keep us on a smaller cadence for v1 iteration and production support.",
      ],
    },
  ],
};

const bottomCta: ServicePageData["bottomCta"] = {
  heading: "Not sure the idea is ready to build?",
  description:
    "Bring the workflow you want to validate. We will help you cut it down to a first release worth shipping.",
  primaryCta: { label: "Request a scoping call", href: "/contact" },
  secondaryCta: { label: "See every service", href: "/services" },
};

export function MvpFaqCtaSection() {
  return (
    <>
      <FaqAccordionSection faq={faq} />
      <BottomCtaSection bottomCta={bottomCta} />
    </>
  );
}
