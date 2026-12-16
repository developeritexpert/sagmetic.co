import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { UxUiPageSections } from "@/features/ux-ui/sections/ux-ui-page-sections";

export const metadata: Metadata = {
  title: "UX/UI Design Services | Sagmetic.co",
  description:
    "Create thoughtful digital experiences with product strategy, user experience design, and polished interfaces built around your customers.",
};

export default function UxUiPage() {
  return (
    <SitePageShell>
      <UxUiPageSections />
    </SitePageShell>
  );
}
