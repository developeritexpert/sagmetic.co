import { LlmSystemsHero } from "@/components/services/llm-systems-hero";

export function McpHeroSection() {
  return (
    <LlmSystemsHero
      headingId="mcp-heading"
      badge="MCP & WebMCP Engineering"
      title={{
        first: "Connect models to your internal APIs and tools",
        second: "safely and cleanly.",
      }}
      description="We build production Model Context Protocol (MCP) servers and browser-native WebMCP interfaces so AI agents can read live data and execute actions with strict OAuth scopes, schema validation, and audit logs."
      primaryCta={{ label: "Scope an MCP integration", href: "/contact?topic=mcp" }}
      secondaryCta={{ label: "Explore AI services", href: "/ai" }}
      highlights={[
        "Scoped OAuth & RBAC",
        "Strict JSON schema validation",
        "Browser-native WebMCP support",
      ]}
    />
  );
}
