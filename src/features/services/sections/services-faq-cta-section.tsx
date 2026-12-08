import type { ServicePageData } from "@/components/services/service-page.types";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import { BottomCtaSection } from "@/components/services/process-and-faq";

const faq: ServicePageData["faq"] = {
  eyebrow: "QUESTIONS",
  heading: "Buying software development services",
  description: "What prospective clients ask before a first call.",
  items: [
    {
      question: "What software development services does DEV.co offer?",
      paragraphs: [
        "Full-cycle: discovery and product strategy, UI and UX design, web and mobile application development, SaaS and enterprise platforms, API and integration work, cloud and DevOps engineering, QA and testing, security, data engineering, and AI development.",
        "The reason to buy them together is that the seams between disciplines are where outsourced projects usually fail. A design approved without reference to the data model, or a build handed to a separate QA vendor, creates a gap that somebody has to pay to close later.",
      ],
    },
    {
      question: "Can I hire you for one service rather than a whole project?",
      paragraphs: [
        "Yes. You can engage us for a standalone discovery sprint, a security or architecture audit, dedicated QA automation, or embedded senior engineers alongside your existing team.",
      ],
    },
    {
      question: "How do you decide which technology to use?",
      paragraphs: [
        "We choose boring, well-supported stacks that match your hiring market and operational constraints — unless your problem genuinely demands something specialized. Every architectural choice is documented with trade-offs before build begins.",
      ],
    },
    {
      question: "What does the engagement actually look like week to week?",
      paragraphs: [
        "You work directly in a shared repository and issue tracker, with two-week sprint increments, written acceptance criteria, and a clickable staging build every second week.",
      ],
    },
    {
      question: "Do you work with our existing engineering team?",
      paragraphs: [
        "Frequently. Either as an embedded pod taking a defined surface area, or as senior specialists pairing inside your existing sprints, pull-request workflow, and CI/CD pipeline.",
      ],
    },
    {
      question: "What happens when the project ends?",
      paragraphs: [
        "Everything — source code, Terraform/infrastructure-as-code, CI/CD pipelines, runbooks, and documentation — is already in your repositories from day one. You can transition to internal maintenance, retain us on a light SLA, or scale down with zero lock-in.",
      ],
    },
    {
      question: "How much do software development services cost?",
      paragraphs: [
        "Every engagement is scoped against your requirements, timeline, and team shape. Discovery sprints typically run 2–4 weeks, MVPs 6–10 weeks, and full builds 3–9 months — with fixed-scope or monthly pod pricing agreed before work begins.",
      ],
    },
    {
      question:
        "What is the difference between custom software development and off-the-shelf?",
      paragraphs: [
        "Off-the-shelf tools work well when your workflow matches the vendor's assumptions. Custom software is worth the investment when the workflow itself is your competitive advantage, or when stitching together SaaS tools costs more in manual workarounds than owning the system.",
      ],
    },
    {
      question: "How long does a software development project take?",
      paragraphs: [
        "Clickable prototypes and technical scopes take 2–4 weeks. Focused MVPs ship in 6–10 weeks. Multi-role production platforms typically take 3–9 months depending on integration complexity and compliance requirements.",
      ],
    },
  ],
};

const bottomCta: ServicePageData["bottomCta"] = {
  heading: "Not sure which service you need?",
  description:
    "That is what discovery is for. Thirty minutes with an engineer who has built this before, and you leave with a technical direction — whether you hire DEV.co or not.",
  primaryCta: { label: "Request a scoping call", href: "/contact" },
  secondaryCta: { label: "Send project details", href: "/contact?offer=details" },
};

export function ServicesFaqCtaSection() {
  return (
    <>
      <FaqAccordionSection faq={faq} />
      <BottomCtaSection bottomCta={bottomCta} />
    </>
  );
}
