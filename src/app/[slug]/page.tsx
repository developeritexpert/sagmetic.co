import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import {
  serviceSubPageSlugs,
  serviceSubPagesBySlug,
} from "@/features/services/service-pages-registry";

export function generateStaticParams() {
  return serviceSubPageSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = serviceSubPagesBySlug[slug];

  return entry ? entry.metadata : {};
}

export default async function ServiceSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = serviceSubPagesBySlug[slug];

  if (!entry) {
    notFound();
  }

  const SectionComponent = entry.Component;

  return (
    <>
      <SiteHeader />
      <main className="bg-white dark:bg-[var(--surface-dark)]">
        <SectionComponent />
      </main>
      <SiteFooter />
    </>
  );
}
