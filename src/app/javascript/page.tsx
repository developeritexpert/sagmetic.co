import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { JavascriptPageSections } from "@/features/backend-languages/javascript-page-sections";

export const metadata: Metadata = {
  title: "JavaScript & TypeScript Development | Next.js & Node.js | Sagmetic.co",
  description:
    "Full-stack JavaScript and TypeScript engineering: Next.js, React 19, Node.js 22 LTS, Bun, Fastify, NestJS, and Turborepo monorepos.",
};

export default function JavascriptPage() {
  return (
    <SitePageShell>
      <JavascriptPageSections />
    </SitePageShell>
  );
}
