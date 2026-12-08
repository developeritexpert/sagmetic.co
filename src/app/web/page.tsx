import type { Metadata } from "next";
import { ServicePageView } from "@/app/services/_components/service-page-view";
import { webPageData } from "@/app/services/web-page-data";

export const metadata: Metadata = {
  title: webPageData.metadata.title,
  description: webPageData.metadata.description,
};

export default function WebPage() {
  return <ServicePageView data={webPageData} />;
}
