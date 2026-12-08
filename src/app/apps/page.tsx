import type { Metadata } from "next";
import { ServicePageView } from "@/app/services/_components/service-page-view";
import { appsPageData } from "@/app/services/apps-page-data";

export const metadata: Metadata = {
  title: appsPageData.metadata.title,
  description: appsPageData.metadata.description,
};

export default function AppsPage() {
  return <ServicePageView data={appsPageData} />;
}
