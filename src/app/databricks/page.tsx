import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { DatabricksPageSections } from "@/features/cloud-data/databricks-page-sections";

export const metadata: Metadata = {
  title: "Databricks Lakehouse & AI Engineering | Sagmetic Infotech",
  description:
    "Medallion Delta Lake pipelines, Unity Catalog governance, Photon SQL tuning, Delta Live Tables, and Mosaic AI Vector Search on Databricks.",
};

export default function DatabricksPage() {
  return (
    <SitePageShell>
      <DatabricksPageSections />
    </SitePageShell>
  );
}
