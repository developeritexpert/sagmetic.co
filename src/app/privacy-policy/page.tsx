import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { LegalPageSections } from "@/features/company/legal-page-sections";

export const metadata: Metadata = {
  title: "Privacy Policy | Sagmetic.co",
  description:
    "How Sagmetic.co collects, uses, and protects your contact and project inquiry information.",
};

export default function PrivacyPolicyPage() {
  return (
    <SitePageShell>
      <LegalPageSections
        config={{
          eyebrow: "LEGAL & PRIVACY",
          title: "Privacy Policy",
          updatedAt: "December 2026",
          summary:
            "How Sagmetic.co collects, handles, and protects information submitted through our website and project inquiry forms.",
          sections: [
            {
              id: "information-we-collect",
              heading: "1. Information We Collect",
              paragraphs: [
                "When you submit a contact form, request a callback, or use our project chat assistant, we collect the details you voluntarily provide—such as your name, email address, phone number, company name, and project description.",
                "We also store your cookie consent preference locally in your browser via localStorage so we do not repeatedly prompt you.",
              ],
            },
            {
              id: "how-we-use-information",
              heading: "2. How We Use Information",
              paragraphs: [
                "We use your contact and project details strictly to respond to your inquiry, scope potential engineering engagements, and communicate with you regarding requested services.",
                "We never sell, rent, or trade your personal information or project briefs to third-party marketers.",
              ],
            },
            {
              id: "confidentiality",
              heading: "3. Project Confidentiality & Security",
              paragraphs: [
                "All technical specifications, architecture notes, and business requirements shared during discovery are treated as confidential. Mutual NDAs are available prior to sharing sensitive documentation.",
              ],
            },
            {
              id: "your-rights",
              heading: "4. Your Rights & Contact",
              paragraphs: [
                "You may request access to, correction of, or deletion of your contact information at any time by reaching out via our Contact page or emailing ankushthakur472@gmail.com.",
              ],
            },
          ],
        }}
      />
    </SitePageShell>
  );
}

