import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { LegalPageSections } from "@/features/company/legal-page-sections";

export const metadata: Metadata = {
  title: "Terms of Service | Sagmetic.co",
  description:
    "Terms governing the use of Sagmetic.co's website, interactive tools, and software engineering services.",
};

export default function TermsPage() {
  return (
    <SitePageShell>
      <LegalPageSections
        config={{
          eyebrow: "LEGAL & TERMS",
          title: "Terms of Service",
          updatedAt: "December 2026",
          summary:
            "General terms governing the use of Sagmetic.co's website, interactive planning tools, and engineering engagements.",
          sections: [
            {
              id: "website-and-tools",
              heading: "1. Website & Interactive Tools",
              paragraphs: [
                "The Software Cost Calculator, Project Scope Template, and Statistics pages are provided for informational planning purposes. Final project pricing, timelines, and deliverables are governed exclusively by a signed Master Services Agreement (MSA) and Statement of Work (SOW).",
              ],
            },
            {
              id: "intellectual-property",
              heading: "2. Client Intellectual Property",
              paragraphs: [
                "For paid client engagements, all custom source code, database schemas, and infrastructure configurations produced under an executed SOW belong 100% to the client upon milestone payment, as specified in the governing agreement.",
              ],
            },
            {
              id: "acceptable-use",
              heading: "3. Acceptable Use",
              paragraphs: [
                "You agree not to misuse this website, attempt unauthorized access to its endpoints, or submit automated spam through our inquiry forms.",
              ],
            },
            {
              id: "limitation-of-liability",
              heading: "4. Limitation of Liability",
              paragraphs: [
                "This website is provided 'as is' without warranties of any kind. Specific service-level agreements (SLAs) and warranties apply only where explicitly stated in a signed client contract.",
              ],
            },
          ],
        }}
      />
    </SitePageShell>
  );
}

