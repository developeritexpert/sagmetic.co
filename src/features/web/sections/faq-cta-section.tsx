import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { BottomCtaSection } from "@/components/services/process-and-faq";
import type { ServicePageData } from "@/components/services/service-page.types";

const faq: ServicePageData["faq"] = {
  eyebrow: "FAQ",
  heading: "Web development questions, answered.",
  description: "What businesses ask us before they start a website project.",
  defaultOpenIndex: 6,
  items: [
    {
      question: "What does a web development company do?",
      paragraphs: [
        "A web development company designs, architects, builds, tests, and maintains websites and web applications — covering front-end UX, back-end APIs, CMS or e-commerce integration, performance, accessibility, and hosting.",
      ],
    },
    {
      question: "What web development services do you offer?",
      paragraphs: [
        "Custom marketing sites, Next.js and React web applications, e-commerce storefronts, WordPress and headless CMS builds, full website redesigns, design-to-code, and ongoing managed hosting.",
      ],
    },
    {
      question: "How long does it take to build a website?",
      paragraphs: [
        "Most custom marketing websites launch in 4 to 8 weeks. Larger web applications, portals, or multi-integration builds typically take 8 to 12 weeks from kickoff.",
      ],
    },
    {
      question: "How much does a custom website cost?",
      paragraphs: [
        "Pricing is fixed up front based on page count, design scope, CMS requirements, and third-party integrations. After a 30-minute scoping call, you receive a written quote and timeline.",
      ],
    },
    {
      question: "Should I use WordPress or a custom-built website?",
      paragraphs: [
        "WordPress is ideal when your editorial team already works inside it daily. A custom Next.js build is better when Core Web Vitals, custom interactivity, security, or multi-channel content matter most.",
      ],
    },
    {
      question: "Will my new website rank in Google?",
      paragraphs: [
        "Yes — we build technical SEO into every template: server-rendered HTML, clean semantic markup, schema.org structured data, fast Core Web Vitals, and complete XML sitemaps.",
      ],
    },
    {
      question: "Can you redesign my site without losing SEO traffic?",
      paragraphs: [
        "Yes. Before launch we crawl the old site, map every URL to its new home, carry over titles, metadata, and structured data, and test the redirects. After launch we monitor Search Console for crawl errors and fix them quickly. Most traffic loss after a redesign comes from skipped redirects, and that step is never skipped.",
      ],
    },
    {
      question: "Do you build e-commerce websites?",
      paragraphs: [
        "Yes — including Shopify, headless Shopify storefronts, and custom checkout/catalog integrations tuned for speed and conversion.",
      ],
    },
    {
      question: "Are your websites accessible and ADA-friendly?",
      paragraphs: [
        "Yes. We build to WCAG 2.2 AA standards with semantic HTML, keyboard navigation, verified contrast ratios, and screen-reader testing on primary user flows.",
      ],
    },
    {
      question: "Who owns the website code and content?",
      paragraphs: [
        "You do, 100%. Repositories, infrastructure configs, design files, and CMS content belong to you from the first commit.",
      ],
    },
    {
      question: "Do you offer hosting and maintenance after launch?",
      paragraphs: [
        "Yes — either on a monthly support and hosting plan with monitoring and backups, or via a clean handover to your internal team.",
      ],
    },
    {
      question: "Can you work with our in-house designers or agency?",
      paragraphs: [
        "Frequently. We regularly take Figma design systems from internal teams or partner agencies and deliver production-ready front-end code.",
      ],
    },
    {
      question: "What technologies do you use for web development?",
      paragraphs: [
        "Primarily Next.js, React, TypeScript, Node.js, Python/Django, Rails, WordPress, Shopify, and headless CMS platforms deployed on AWS, Vercel, or GCP.",
      ],
    },
    {
      question: "How involved will I be in the process?",
      paragraphs: [
        "You review Figma designs, clickable staging previews every sprint, and written acceptance criteria — without needing to manage day-to-day engineering.",
      ],
    },
    {
      question: "Do you provide references and case studies?",
      paragraphs: [
        "Yes. We can share relevant production work and put you in touch with past clients on request during scoping.",
      ],
    },
  ],
};

const bottomCta: ServicePageData["bottomCta"] = {
  heading: "Tell us about the website you need.",
  description:
    "A senior engineer will reply within one business day with questions, a recommended platform, and a realistic timeline — not a sales sequence.",
  primaryCta: { label: "Start your project", href: "/contact?offer=web" },
  secondaryCta: { label: "All software development services", href: "/services" },
};

export function WebFaqCtaSection() {
  return (
    <>
      <FaqAccordionSection faq={faq} />
      <BottomCtaSection bottomCta={bottomCta} />
    </>
  );
}
