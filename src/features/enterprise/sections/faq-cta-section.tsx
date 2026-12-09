import Link from "next/link";
import { FaqAccordionSection } from "@/components/services/faq-accordion";
import type { ServicePageData } from "@/components/services/service-page.types";

const faq: ServicePageData["faq"] = {
  eyebrow: "Questions",
  heading: "Enterprise development questions.",
  description:
    "Answers on security, legacy integration, engagement structure, and team handoff.",
  defaultOpenIndex: null,
  items: [
    {
      question: "How do you handle security, SOC 2, and compliance requirements?",
      paragraphs: [
        "We build inside your cloud and repository boundaries, enforce SSO/SAML and least-privilege RBAC, maintain immutable audit logs, and follow documented SDLC and code-review controls aligned with SOC 2.",
      ],
    },
    {
      question: "Can you integrate with on-premise ERPs or legacy databases?",
      paragraphs: [
        "Yes. We design secure bridge services, VPN/PrivateLink connectors, and idempotent sync queues so modern web platforms work reliably alongside legacy systems.",
      ],
    },
    {
      question: "How quickly can an enterprise team start?",
      paragraphs: [
        "Discovery engagements typically kick off within 10 business days, with senior engineers already assigned to your domain.",
      ],
    },
    {
      question: "Do you work alongside our internal IT and engineering teams?",
      paragraphs: [
        "Yes. Most enterprise engagements run jointly with your internal architects, security leads, and DevOps engineers inside your existing tooling.",
      ],
    },
    {
      question: "How do you prevent vendor lock-in?",
      paragraphs: [
        "All code, Terraform infrastructure, documentation, and CI/CD pipelines live in your accounts using mainstream open-source technologies.",
      ],
    },
    {
      question: "What happens after the initial platform launches?",
      paragraphs: [
        "We either execute a structured handoff to your internal team with runbooks and training, or continue on a scoped retainer for new modules and SLA support.",
      ],
    },
  ],
};

const bottomCta: ServicePageData["bottomCta"] = {
  heading: "Let's build your enterprise platform.",
  description:
    "Tell us what systems need to connect, who needs access, and what your timeline looks like.",
  primaryCta: { label: "Tell Us About Your Project", href: "/contact" },
  secondaryCta: { label: "Talk to an Engineer", href: "/contact" },
};

export function EnterpriseFaqCtaSection() {
  return (
    <>
      <FaqAccordionSection faq={faq} />
      <section className="border-t border-[var(--border-light)] bg-white py-16 dark:border-[var(--border-dark)] dark:bg-[var(--surface-dark)] max-[560px]:py-12">
        <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[560px]:w-[calc(100%-32px)]">
          <div
            className="rounded-2xl border border-[var(--border-light)] px-10 py-16 dark:border-[var(--border-dark)] max-[560px]:px-6 max-[560px]:py-12"
            style={{
              background:
                "radial-gradient(ellipse 65% 85% at 15% 20%, color-mix(in srgb, var(--accent) 10%, transparent), transparent 65%), linear-gradient(135deg, var(--surface-hero) 0%, #ffffff 100%)",
            }}
          >
            <div className="mx-auto max-w-[540px]">
              <h2 className="m-0 font-sans text-[clamp(26px,3.2vw,36px)] font-semibold leading-[1.12] tracking-[-.035em] text-[var(--text-heading)] dark:text-[var(--text-light)]">
                {bottomCta.heading}
              </h2>
              <p className="mt-3.5 mb-0 text-[13.5px] leading-[1.65] text-[var(--text-body)] dark:text-[var(--text-muted-light)]">
                {bottomCta.description}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href={bottomCta.primaryCta.href}
                  className="inline-flex min-h-10 items-center rounded-[6px] bg-[var(--accent)] px-5 text-[12.5px] font-semibold text-white shadow-xs transition hover:bg-[var(--accent-hover)]"
                >
                  {bottomCta.primaryCta.label}
                </Link>
                {bottomCta.secondaryCta ? (
                  <Link
                    href={bottomCta.secondaryCta.href}
                    className="inline-flex min-h-10 items-center rounded-[6px] border border-[var(--border-light)] bg-white px-5 text-[12.5px] font-semibold text-[var(--text-primary)] transition hover:bg-[var(--surface-hover)]"
                  >
                    {bottomCta.secondaryCta.label}
                  </Link>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
