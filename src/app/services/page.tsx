import type { Metadata } from "next";
import { ServicePageView } from "./_components/service-page-view";
import { servicesPageData } from "./service-pages-data";

export const metadata: Metadata = {
  title: servicesPageData.metadata.title,
  description: servicesPageData.metadata.description,
};

export default function ServicesPage() {
  return <ServicePageView data={servicesPageData} />;
}
