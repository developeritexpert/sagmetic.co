import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { DigitalOceanPageSections } from "@/features/cloud-data/digitalocean-page-sections";

export const metadata: Metadata = {
  title: "DigitalOcean Cloud & Managed Infrastructure | Sagmetic Infotech",
  description:
    "Production DigitalOcean architectures with DOKS Kubernetes, App Platform, GPU Droplets, Managed PostgreSQL, Spaces CDN, and OpenTofu/Terraform IaC.",
};

export default function DigitalOceanPage() {
  return (
    <SitePageShell>
      <DigitalOceanPageSections />
    </SitePageShell>
  );
}
