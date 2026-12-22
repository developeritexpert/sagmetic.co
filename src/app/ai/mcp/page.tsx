import type { Metadata } from "next";
import { SitePageShell } from "@/components/site/site-page-shell";
import { McpPageSections } from "@/features/ai-mcp/sections/mcp-page-sections";

export const metadata: Metadata = {
  title: "MCP & WebMCP Development | Sagmetic.co",
  description:
    "Build production Model Context Protocol (MCP) servers and WebMCP browser integrations with scoped OAuth permissions, schema validation, and audit trails.",
};

export default function McpPage() {
  return (
    <SitePageShell>
      <McpPageSections />
    </SitePageShell>
  );
}
