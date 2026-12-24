import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { DotnetPageSections } from "@/features/backend-languages/dotnet-page-sections";

export const metadata: Metadata = {
  title: "C# / .NET Development | ASP.NET Core & Native AOT | Sagmetic.co",
  description:
    "Enterprise C# 13 and .NET 9 engineering: high-throughput ASP.NET Core APIs, Native AOT microservices, EF Core + Dapper, Blazor, and legacy migrations.",
};

export default function CSharpDotNetPage() {
  return (
    <SitePageShell>
      <DotnetPageSections />
    </SitePageShell>
  );
}
