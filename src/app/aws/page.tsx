import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { AwsPageSections } from "@/features/cloud-data/aws-page-sections";

export const metadata: Metadata = {
  title: "AWS Cloud & Infrastructure Engineering | Sagmetic Infotech",
  description:
    "Multi-AZ AWS architectures, Terraform & CDK Infrastructure as Code, EKS, ECS Fargate, AWS Lambda, Zero-Trust security, and Graviton4 FinOps optimization.",
};

export default function AwsPage() {
  return (
    <SitePageShell>
      <AwsPageSections />
    </SitePageShell>
  );
}
