import type { Metadata } from "next";
import type { ComponentType } from "react";
import { AppsSections } from "@/features/apps/sections/apps-sections";
import { EnterprisePageSections } from "@/features/enterprise/sections/enterprise-sections";
import { MobileSections } from "@/features/mobile/sections/mobile-sections";
import { MvpSections } from "@/features/mvp/sections/mvp-sections";
import { SaasSections } from "@/features/saas/sections/saas-sections";
import { WebSections } from "@/features/web/sections/web-sections";

export interface ServiceSubPageEntry {
  metadata: Metadata;
  Component: ComponentType;
}

export const serviceSubPagesBySlug: Record<string, ServiceSubPageEntry> = {
  web: {
    metadata: {
      title: "Web Development Company & Agency | DEV.co",
      description:
        "DEV.co designs and builds custom websites, web applications, and online stores that load fast, rank well, and turn visitors into customers.",
    },
    Component: WebSections,
  },
  mobile: {
    metadata: {
      title: "Mobile App Development Company & Agency | DEV.co",
      description:
        "Native iOS and Android, React Native, or mobile web — senior US mobile engineers with fixed scope and full code and store account ownership.",
    },
    Component: MobileSections,
  },
  mvp: {
    metadata: {
      title: "MVP Development Services | Sagmetic",
      description:
        "MVP development that ships something real in 6–10 weeks: fixed scope, production infrastructure, and full code ownership from commit one.",
    },
    Component: MvpSections,
  },
  apps: {
    metadata: {
      title: "Custom App Development Services | Sagmetic",
      description:
        "Custom app development services built around how the work actually happens: customer-facing web apps, internal tools, portals, and line-of-business systems.",
    },
    Component: AppsSections,
  },
  saas: {
    metadata: {
      title: "SaaS Product Development | Sagmetic",
      description:
        "Multi-tenant SaaS development with row-level isolation, Stripe Billing, accurate usage metering, RBAC, and production infrastructure you own.",
    },
    Component: SaasSections,
  },
  enterprise: {
    metadata: {
      title: "Enterprise Software Development | Sagmetic",
      description:
        "Software built for how the enterprise actually runs: senior in-house teams, SSO/RBAC, SOC 2-ready architecture, and deep ERP and legacy integration.",
    },
    Component: EnterprisePageSections,
  },
};

export const serviceSubPageSlugs = Object.keys(serviceSubPagesBySlug);
