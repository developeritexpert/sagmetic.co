import { NumberedStandardsSection } from "@/components/services/extra-sections";
import type { NumberedStandardsSectionData } from "@/components/services/service-page.types";

const data: NumberedStandardsSectionData = {
  eyebrow: "WHAT EVERY SITE WE BUILD GETS RIGHT",
  heading: "Five standards, on every project.",
  description:
    "A website is judged in seconds and ranked on signals most visitors never see. These are the standards every DEV.co build is held to before it ships.",
  items: [
    {
      number: "01",
      title: "Built to rank",
      description:
        "Search visibility is decided long before launch — by how pages render, how they are structured, and how fast they load. We build it in rather than bolting it on.",
      bullets: [
        "Server-rendered HTML that search engines and AI crawlers can read without running JavaScript",
        "Clean URL structure, XML sitemaps, canonical tags, and structured data (schema.org) on every template",
        "Redirect maps and parity checks on every migration, so a redesign never costs you rankings",
        "Search Console and analytics wired up before launch day, not after",
      ],
    },
    {
      number: "02",
      title: "Fast on every device",
      description:
        "Most of your traffic is on a phone, and Google ranks the mobile version of your site. We set performance budgets against Core Web Vitals and test against them on real devices.",
      bullets: [
        "Targets of LCP under 2.5s, INP under 200ms, and CLS under 0.1 — Google's own \"good\" thresholds",
        "Responsive layouts designed mobile-first, then scaled up",
        "Modern image formats, responsive sizes, and lazy loading below the fold",
        "Edge caching and a CDN so pages are served close to every visitor",
      ],
    },
    {
      number: "03",
      title: "Accessible by default",
      description:
        "An accessible site reaches more people, converts better, and lowers legal risk. We build to WCAG 2.2 AA and test with the tools assistive-technology users actually rely on.",
      bullets: [
        "Semantic HTML, keyboard navigation, and visible focus states on every interactive element",
        "Colour contrast checked in both light and dark themes",
        "Screen-reader testing on key flows — navigation, forms, and checkout",
      ],
    },
    {
      number: "04",
      title: "Secure from the first commit",
      description:
        "Websites are the front door to your data. We design against the OWASP Top 10 and treat security as part of the build, not a pre-launch scan.",
      bullets: [
        "Protection against injection, cross-site scripting, and request forgery by construction",
        "HTTPS everywhere, security headers, and least-privilege access to every system",
        "Dependency monitoring and patching, with SSO and audit logging where you need them",
      ],
    },
    {
      number: "05",
      title: "Designed to convert",
      description:
        "A beautiful site that doesn't generate leads is a brochure. Every page has a job, and we measure whether it does it.",
      bullets: [
        "One clear primary action per page, with copy that says exactly what happens next",
        "Forms that are short, fast, and routed to your CRM",
        "Event tracking and A/B testing so decisions come from data, not opinion",
      ],
    },
  ],
};

export function WebStandardsSection() {
  return <NumberedStandardsSection data={data} />;
}
