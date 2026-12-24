import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { GoogleCloudPageSections } from "@/features/cloud-data/google-cloud-page-sections";

export const metadata: Metadata = {
  title: "Google Cloud Platform (GCP) Engineering | Sagmetic Infotech",
  description:
    "Multi-region GCP architectures, GKE Autopilot, Cloud Run, BigQuery, Cloud Spanner, Vertex AI Pipelines, VPC Service Controls, and Terraform IaC.",
};

export default function GoogleCloudPage() {
  return (
    <SitePageShell>
      <GoogleCloudPageSections />
    </SitePageShell>
  );
}
