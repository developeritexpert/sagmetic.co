import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { PythonPageSections } from "@/features/backend-languages/python-page-sections";

export const metadata: Metadata = {
  title: "Python Development | FastAPI, Django & AI Systems | Sagmetic.co",
  description:
    "Production Python engineering with FastAPI, Django, PyTorch, Celery, and PostgreSQL—typed, async, and built for scale.",
};

export default function PythonPage() {
  return (
    <SitePageShell>
      <PythonPageSections />
    </SitePageShell>
  );
}
