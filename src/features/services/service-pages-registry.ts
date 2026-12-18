import type { Metadata } from "next";
import type { ComponentType } from "react";
import { ApiSections } from "@/features/api/sections/api-sections";
import { CybersecuritySections } from "@/features/cybersecurity/sections/cybersecurity-sections";
import { DedicatedTeamsPageSections } from "@/features/dedicated-teams/sections/dedicated-teams-page-sections";
import { DevopsPageSections } from "@/features/devops/sections/devops-page-sections";
import { EnterprisePageSections } from "@/features/enterprise/sections/enterprise-sections";
import { MobileSections } from "@/features/mobile/sections/mobile-sections";
import { MvpSections } from "@/features/mvp/sections/mvp-sections";
import { ProjectManagementPageSections } from "@/features/project-management/sections/project-management-page-sections";
import { SaasSections } from "@/features/saas/sections/saas-sections";
import { SoftwareModernizationSections } from "@/features/software-modernization/sections/software-modernization-sections";
import { StaffingPageSections } from "@/features/staffing/sections/staffing-page-sections";
import { TechnologyArchitecturePageSections } from "@/features/technology-architecture/sections/technology-architecture-page-sections";
import { TestingPageSections } from "@/features/testing/sections/testing-page-sections";
import { WebSections } from "@/features/web/sections/web-sections";

export interface ServiceSubPageEntry {
  metadata: Metadata;
  Component: ComponentType;
}

export const serviceSubPagesBySlug: Record<string, ServiceSubPageEntry> = {
  devops: {
    metadata: {
      title: "DevOps Consulting Services for AWS, GCP & Azure | DEV.co",
      description:
        "Terraform infrastructure, staged CI/CD rollouts, actionable on-call, cloud cost reduction, and DevOps systems your engineers can own.",
    },
    Component: DevopsPageSections,
  },
  api: {
    metadata: {
      title: "API Development & Integration Services | DEV.co",
      description:
        "API development and integration built for reliability: OpenAPI, idempotency, rate limits, retries, monitoring, and documentation from day one.",
    },
    Component: ApiSections,
  },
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
  "software-modernization": {
    metadata: {
      title: "Software Modernization & Re-Platforming | DEV.co",
      description:
        "Modernize and re-platform legacy software incrementally with strangler-fig migration, reversible cutovers, and a roadmap built around your business risks.",
    },
    Component: SoftwareModernizationSections,
  },
  cybersecurity: {
    metadata: {
      title: "Cybersecurity Development Services | DEV.co",
      description:
        "Build cybersecurity into your software lifecycle with risk assessments, secure development practices, penetration testing, and managed monitoring.",
    },
    Component: CybersecuritySections,
  },
  testing: {
    metadata: {
      title: "QA & Software Testing Services | Sagmetic",
      description:
        "Unit, integration, end-to-end, load, and exploratory testing built around real product risk, wired into CI, and handed to your team.",
    },
    Component: TestingPageSections,
  },
  staffing: {
    metadata: {
      title: "IT Staff Augmentation & Senior Engineers | Sagmetic",
      description:
        "Embed vetted senior full-stack, mobile, cloud, QA, and AI engineers into your team with US-hours overlap, your tools, and flexible ramp-off.",
    },
    Component: StaffingPageSections,
  },
  "dedicated-teams": {
    metadata: {
      title: "Dedicated Development Teams | Sagmetic",
      description:
        "Cross-functional engineering pods — tech lead, senior engineers, QA, and DevOps — working in your repo under one predictable monthly contract.",
    },
    Component: DedicatedTeamsPageSections,
  },
  "technology-architecture": {
    metadata: {
      title: "Technology Architecture & System Blueprints | Sagmetic",
      description:
        "Principal-level architecture blueprints, database & multi-tenancy modeling, integration contracts, and cloud topology before you commit build budget.",
    },
    Component: TechnologyArchitecturePageSections,
  },
  "project-management": {
    metadata: {
      title: "Technical Project Management & Delivery | Sagmetic",
      description:
        "Technical delivery leads who keep scope, dependencies, and working staging builds aligned every two weeks in your Linear or Jira.",
    },
    Component: ProjectManagementPageSections,
  },
};

export const serviceSubPageSlugs = Object.keys(serviceSubPagesBySlug);
