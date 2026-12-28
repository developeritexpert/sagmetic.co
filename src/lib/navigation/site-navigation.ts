export const servicesMenuGroups = [
  {
    heading: "Build",
    links: [
      ["Custom Software Development", "Systems built to your process", "code"],
      ["Web Application Development", "React, Next.js, Rails, Django", "browser"],
      ["Mobile App Development", "iOS, Android, React Native", "mobile"],
      ["SaaS Product Development", "Multi-tenant from day one", "layers"],
      ["MVP Development", "First release in 6–10 weeks", "launch"],
      ["Enterprise Software", "SSO, audit trails, scale", "building"],
    ],
  },
  {
    heading: "Connect & operate",
    links: [
      ["API Development & Integration", "REST, GraphQL, webhooks", "link"],
      ["Cloud & DevOps Engineering", "AWS, GCP, Azure, Terraform", "cloud"],
      ["QA & Software Testing", "Automated suites, load, E2E", "check"],
      ["Legacy Modernization", "Strangler-fig migrations", "refresh"],
      ["Cybersecurity Engineering", "Hardening and remediation", "shield"],
      ["Data Engineering", "Pipelines, warehouses, reporting", "database"],
    ],
  },
  {
    heading: "Design & teams",
    links: [
      ["UI/UX Design", "Interfaces people finish tasks in", "cursor"],
      ["Prototyping & Discovery", "Scope before you spend", "compass"],
      ["Staff Augmentation", "Senior engineers on your team", "person"],
      ["Dedicated Dev Teams", "A full pod, one contract", "team"],
      ["Technology Architecture", "Decide once, correctly", "blueprint"],
      ["Project Management", "Delivery you can audit", "checklist"],
    ],
  },
] as const;

export const aiMenuGroups = [
  {
    heading: "AI software",
    links: [
      ["AI Application Development", "Purpose-built AI products", "apps"],
      ["AI Agent Development", "Agents for multi-step work", "launch"],
      ["AI SaaS Development", "SaaS products with AI built in", "layers"],
      ["Workflow Automation", "Reduce repetitive operations", "refresh"],
      ["Custom LLM Apps", "Assistants tailored to your team", "cursor"],
    ],
  },
  {
    heading: "LLM & data systems",
    links: [
      ["Private LLM Development", "Models hosted in your environment", "shield"],
      ["RAG Development", "Ground answers in your data", "database"],
      ["MCP & WebMCP", "Connect models to your tools", "link"],
      ["Vector Database Setup", "Build search and retrieval systems", "database"],
      ["Document Intelligence", "Extract useful data from documents", "blueprint"],
    ],
  },
  {
    heading: "Vibe coding",
    links: [
      ["AI-Assisted Builds", "Ship faster with engineer oversight", "code"],
      ["Rapid Prototyping", "Test ideas with working prototypes", "compass"],
      ["Concept to Code", "Move from idea to product", "launch"],
      ["Code Review & Cleanup", "Refine and strengthen your code", "check"],
      ["Fractional AI Team", "Add AI expertise as you need it", "team"],
    ],
  },
] as const;

type TechnologyMenuColumn = {
  sections: {
    heading: string;
    compact?: boolean;
    links: { label: string; mark: string; description?: string }[];
  }[];
  footer?: { label: string; path: string };
};

export const technologyMenuColumns: TechnologyMenuColumn[] = [
  {
    sections: [
      {
        heading: "AI platforms",
        links: [
          { label: "OpenAI", mark: "O", description: "Models and assistant integrations" },
          { label: "Anthropic Claude", mark: "A", description: "Language models and agents" },
          { label: "Google Gemini", mark: "G", description: "Multimodal model tooling" },
          { label: "Meta Llama", mark: "M", description: "Open-weight language models" },
          { label: "Mistral", mark: "Mi", description: "Models for private deployments" },
          { label: "Qwen", mark: "Q", description: "Open models and tooling" },
          { label: "DeepSeek", mark: "D", description: "Reasoning and coding models" },
        ],
      },
    ],
    footer: { label: "AI development", path: "AI Development" },
  },
  {
    sections: [
      {
        heading: "Languages & frameworks",
        compact: true,
        links: [
          { label: "Python", mark: "Py" },
          { label: "PyTorch", mark: "Pt" },
          { label: "C# / .NET", mark: "C#" },
          { label: "TensorFlow", mark: "Tf" },
          { label: "Java", mark: "Jv" },
          { label: "Node.js", mark: "N" },
          { label: "PHP", mark: "Ph" },
          { label: "Laravel", mark: "La" },
          { label: "JavaScript", mark: "JS" },
          { label: "Go (Golang)", mark: "Go" },
        ],
      },
      {
        heading: "Frontend",
        compact: true,
        links: [
          { label: "React", mark: "R" },
          { label: "Angular", mark: "A" },
          { label: "Next.js", mark: "N" },
          { label: "Vue.js", mark: "V" },
        ],
      },
    ],
    footer: { label: "AI frameworks", path: "AI Frameworks" },
  },
  {
    sections: [
      {
        heading: "Mobile & game",
        links: [
          { label: "iOS", mark: "iOS", description: "Native Apple applications" },
          { label: "Android", mark: "An", description: "Native Android applications" },
          { label: "React Native", mark: "RN", description: "Shared iOS and Android apps" },
          { label: "Flutter", mark: "Fl", description: "Cross-platform applications" },
        ],
      },
      {
        heading: "Data & DevOps",
        links: [
          { label: "Databricks", mark: "Db", description: "Analytics and ML workloads" },
          { label: "Kubernetes", mark: "K8", description: "Container orchestration" },
        ],
      },
    ],
    footer: { label: "Mobile development", path: "Mobile Development" },
  },
  {
    sections: [
      {
        heading: "Cloud platforms",
        links: [
          { label: "AWS", mark: "A", description: "Amazon cloud infrastructure" },
          { label: "Azure", mark: "Az", description: "Microsoft cloud services" },
          { label: "Google Cloud", mark: "G", description: "GCP and data services" },
        ],
      },
      {
        heading: "Databases",
        links: [
          {
            label: "Databases",
            mark: "DB",
            description: "PostgreSQL, Supabase, NoSQL & Time-Series",
          },
        ],
      },
    ],
  },
] as const;

export const menuGroups = {
  Industries: [
    { heading: "Commercial", links: ["Financial Services", "eCommerce & Retail", "Marketing Agencies", "Real Estate", "Automotive"] },
    { heading: "Regulated", links: ["Healthcare & HIPAA", "Legal", "Government", "Education", "Banking"] },
    { heading: "By company size", links: ["Startups & MVPs", "Small Business", "Enterprise", "Agriculture"] },
  ],
  About: [
    { heading: "Sagmetic.co", links: ["About", "Work Portfolio", "Careers", "Locations", "Contact"] },
    { heading: "Tools & reading", links: ["Software Cost Calculator", "Project Scope Template", "Engineering Blog", "Statistics", "Open Source"] },
    { heading: "Compare", links: ["Custom Software vs. SaaS", "In-House vs. Outsourced", "MVP vs. Full Product", "AI vs. Traditional Development"] },
  ],
} as const;

const exactPaths: Record<string, string> = {
  Services: "/services",
  "Custom Software Development": "/services",
  "Web Application Development": "/web",
  "Mobile App Development": "/mobile",
  "SaaS Product Development": "/saas",
  "MVP Development": "/mvp",
  "Enterprise Software": "/enterprise",
  "Enterprise Software Development": "/enterprise",
  "API Development & Integration": "/api",
  "Cloud & DevOps Engineering": "/devops",
  "QA & Software Testing": "/testing",
  "Legacy Modernization": "/software-modernization",
  "Cybersecurity Engineering": "/cybersecurity",
  "Data Engineering": "/databases",
  "UI/UX Design": "/ux-ui",
  "Prototyping & Discovery": "/prototyping",
  "Staff Augmentation": "/staffing",
  "Dedicated Dev Teams": "/dedicated-teams",
  "Technology Architecture": "/technology-architecture",
  "Project Management": "/project-management",
  "AI Development": "/ai",
  "AI Application Development": "/ai/application-development",
  "AI Agent Development": "/ai/agent-development",
  "AI SaaS Development": "/ai/saas",
  "Workflow Automation": "/ai/workflow-automation",
  "Custom LLM Apps": "/ai/custom-llm-apps",
  "Private LLM Development": "/ai/private-llm",
  "RAG Development": "/ai/rag",
  "MCP & WebMCP": "/ai/mcp",
  "Vector Database Setup": "/ai/vector-database",
  "Document Intelligence": "/ai/document-intelligence",
  "AI-Assisted Builds": "/vibe-coding",
  "Rapid Prototyping": "/rapid-prototype-development",
  "Concept to Code": "/concept-to-code",
  "Code Review & Cleanup": "/code-review-cleanup",
  "Fractional AI Team": "/fractional-ai-team",
  Work: "/portfolio",
  "Work Portfolio": "/portfolio",
  About: "/about",
  Careers: "/careers",
  Locations: "/locations",
  Contact: "/contact",
  "Financial Services": "/finance",
  "eCommerce & Retail": "/ecommerce",
  "Marketing Agencies": "/marketing-agencies",
  "Startups & MVPs": "/mvp",
  "Small Business": "/small-business",
  Enterprise: "/enterprise",
  Agriculture: "/industries",
  Statistics: "/about",
  "Real Estate": "/real-estate",
  Automotive: "/automotive",
  "Healthcare & HIPAA": "/healthcare",
  Legal: "/law",
  Government: "/government",
  Education: "/education",
  Banking: "/banks",
  "Software Cost Calculator": "/calculator",
  "Project Scope Template": "/project-scope-template",
  "Engineering Blog": "/blog",
  Graphics: "/graphics",
  "Open Source": "/open-source",
  "Custom Software vs. SaaS": "/custom-software-vs-saas",
  "In-House vs. Outsourced": "/in-house-vs-outsourced",
  "MVP vs. Full Product": "/mvp-vs-full-product",
  "AI vs. Traditional Development": "/ai-vs-traditional-development",
  OpenAI: "/ai/openai",
  "Anthropic Claude": "/ai/anthropic",
  "Google Gemini": "/ai/gemini",
  "Meta Llama": "/ai/llama",
  Mistral: "/ai/mistral",
  Qwen: "/ai/qwen",
  DeepSeek: "/ai/deepseek",
  PyTorch: "/ai/pytorch",
  "C# / .NET": "/c-sharp-dot-net",
  TensorFlow: "/ai/tensorflow",
  "Node.js": "/nodejs",
  Laravel: "/laravel",
  "Go (Golang)": "/golang",
  React: "/react",
  Angular: "/angular",
  "Next.js": "/next-js",
  "Vue.js": "/vue-js",
  "AI Frameworks": "/ai/frameworks",
  iOS: "/ios",
  Android: "/android",
  "React Native": "/react-native",
  Flutter: "/flutter",
  "Mobile Development": "/mobile",
  AWS: "/aws",
  Azure: "/azure",
  "Google Cloud": "/google-cloud",
  Databricks: "/databricks",
  Kubernetes: "/kubernetes",
  Databases: "/databases",
};

export function pageHref(label: string) {
  return exactPaths[label] ?? `/${label.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`;
}
