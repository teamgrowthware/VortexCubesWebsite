export interface ServiceItem {
  slug: string;
  artwork: "code" | "chip" | "storefront" | "phone" | "layers" | "design" | "cloud" | "growth" | "people";
  index: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  summary: string;
  businessOutcome: string;
  description: string;
  capabilities: string[];
  useCases: string[];
  deliverables: string[];
  recommendedStack: string[];
  icon: "code" | "sparkles" | "globe" | "smartphone" | "layers" | "palette" | "cloud" | "trending" | "users";
  accentHex: string;
  faqs: { q: string; a: string }[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "software-product-engineering",
    artwork: "code",
    index: "01",
    title: "Software & Product Engineering",
    shortTitle: "Product Engineering",
    eyebrow: "CUSTOM SYSTEMS & SAAS",
    summary: "End-to-end engineering for custom software, scalable SaaS products, MVPs, APIs, and legacy modernization.",
    businessOutcome: "Ship reliable, maintainable software products engineered to scale without costly rewrites.",
    description:
      "We partner with founders and engineering leaders to turn ambitious product specs into production-ready digital platforms. From multi-tenant SaaS architectures and robust REST/GraphQL APIs to modernizing aging legacy systems, every layer is built for performance, security, and long-term extensibility.",
    capabilities: [
      "Custom Software Development",
      "Web Application Development",
      "Mobile Application Development",
      "SaaS Product Development",
      "Enterprise Application Development",
      "MVP Development",
      "API Development & Integrations",
      "Legacy System Modernization",
    ],
    useCases: [
      "Launching a multi-tenant B2B SaaS platform from concept to paying customers",
      "Re-architecting monolithic internal software into modular cloud services",
      "Building custom client portals, workflow engines, and billing platforms",
      "Connecting disparate ERP, CRM, and payment APIs into one reliable backbone",
    ],
    deliverables: [
      "Technical architecture & database schema specification",
      "Modular, version-controlled TypeScript / Python / Node.js codebase",
      "Automated QA coverage & API documentation",
      "Production deployment, handover docs, and post-launch support",
    ],
    recommendedStack: ["Next.js", "React.js", "TypeScript", "Node.js", "NestJS", "PostgreSQL", "AWS"],
    icon: "code",
    accentHex: "#FF741F",
    faqs: [
      {
        q: "Can you take an existing codebase and modernize it?",
        a: "Yes. We audit architecture, bottlenecks, security gaps, and technical debt first, then execute a phased modernization plan that minimizes business disruption.",
      },
      {
        q: "Do we own the full source code and IP?",
        a: "Always. Upon completion and milestone settlement, 100% of custom source code, repositories, and documentation belong to your organization.",
      },
    ],
  },
  {
    slug: "ai-emerging-technologies",
    artwork: "chip",
    index: "02",
    title: "AI & Emerging Technologies",
    shortTitle: "AI & Automation",
    eyebrow: "GENERATIVE AI & AGENTS",
    summary: "Practical generative AI solutions, intelligent chatbots, autonomous agents, ML integration, and workflow automation.",
    businessOutcome: "Eliminate repetitive manual work and unlock faster decisions powered by your real business data.",
    description:
      "We cut through AI hype to deploy measurable automation directly inside your products and operations. From RAG-powered internal knowledge assistants and customer-facing chatbots to AI agents that qualify leads, summarize documents, and surface analytics, our builds are grounded, observable, and secure.",
    capabilities: [
      "Generative AI Solutions",
      "AI-Powered Web & Mobile Applications",
      "Custom AI Chatbots & Assistants",
      "AI Agents & Workflow Automation",
      "Machine Learning & Computer Vision Integration",
      "Intelligent Business Automation",
      "AI-Powered Analytics & Reporting",
    ],
    useCases: [
      "24/7 support and lead-qualification assistants connected to your CRM",
      "Internal document Q&A and policy search using retrieval-augmented generation (RAG)",
      "Automated invoice parsing, ticket routing, and exception flagging",
      "Embedding LLM copilots directly inside SaaS workflows to increase retention",
    ],
    deliverables: [
      "AI feasibility & data readiness assessment",
      "Prompt/RAG pipeline with evaluation guardrails",
      "API & workflow orchestration integrated into existing tools",
      "Usage telemetry, latency tuning, and cost guardrails",
    ],
    recommendedStack: ["OpenAI", "Claude", "Python", "LangChain", "TensorFlow", "PostgreSQL", "Redis"],
    icon: "sparkles",
    accentHex: "#FF9A4D",
    faqs: [
      {
        q: "Will our private company data stay secure?",
        a: "Yes. We design architectures using isolated vector stores, strict access controls, and enterprise API configurations that prevent unauthorized data reuse.",
      },
      {
        q: "How do you pick between OpenAI, Claude, or custom ML models?",
        a: "We benchmark accuracy, latency, privacy posture, and token cost against your actual use cases rather than locking you into one provider.",
      },
    ],
  },
  {
    slug: "web-ecommerce",
    artwork: "storefront",
    index: "03",
    title: "Web & E-commerce",
    shortTitle: "Web & E-commerce",
    eyebrow: "HIGH-CONVERTING STOREFRONTS",
    summary: "Blazing-fast corporate websites, Next.js/React applications, WordPress, Shopify, WooCommerce, and custom e-commerce.",
    businessOutcome: "Turn visitors into qualified inquiries and paying buyers with fast, trustworthy digital storefronts.",
    description:
      "Your website and storefront are often your highest-leverage revenue engine. We engineer responsive, SEO-ready corporate sites and conversion-tuned commerce platforms—combining crisp visual storytelling with rock-solid checkout flows, CMS flexibility, and Core Web Vitals optimization.",
    capabilities: [
      "Corporate Website Development",
      "Next.js & React.js Development",
      "WordPress Development",
      "Shopify Development & Custom Themes",
      "WooCommerce Development",
      "Custom E-commerce Platforms",
      "Payment Gateway & Fulfillment Integrations",
    ],
    useCases: [
      "Redesigning a flagship corporate site to win international enterprise clients",
      "Launching a custom Shopify or headless commerce store with high mobile conversion",
      "Building multi-region product catalogs with complex pricing and local repair/service lookups",
      "Migrating slow legacy templates into fast Next.js + headless CMS stacks",
    ],
    deliverables: [
      "Responsive design implementation across mobile, tablet, and desktop",
      "CMS-managed content sections for non-technical teams",
      "Technical SEO foundation (metadata, schema, sitemap, OG tags)",
      "Analytics, conversion tracking, and speed optimization",
    ],
    recommendedStack: ["Next.js", "React.js", "Tailwind CSS", "Shopify", "WordPress", "WooCommerce", "Vercel"],
    icon: "globe",
    accentHex: "#FF741F",
    faqs: [
      {
        q: "Should we choose custom Next.js or Shopify/WordPress?",
        a: "Shopify excels for fast-moving D2C catalogs; WordPress fits content-heavy marketing teams; Next.js shines for bespoke experiences, SaaS marketing sites, and peak performance.",
      },
    ],
  },
  {
    slug: "mobile-applications",
    artwork: "phone",
    index: "04",
    title: "Mobile Applications",
    shortTitle: "Mobile Apps",
    eyebrow: "IOS, ANDROID & CROSS-PLATFORM",
    summary: "Fluid, native-feel mobile apps built with React Native, Flutter, Swift, and Kotlin for consumers and enterprises.",
    businessOutcome: "Deliver pocket-sized product experiences users actually open, trust, and return to daily.",
    description:
      "We design and ship mobile applications engineered for tactile responsiveness, offline resilience, and seamless cloud sync. Whether validating an MVP on both stores quickly with React Native/Flutter or crafting platform-native Swift/Kotlin apps, we manage the full cycle through App Store and Play Store launch.",
    capabilities: [
      "Android Application Development",
      "iOS Application Development",
      "React Native Development",
      "Flutter Development",
      "Cross-Platform Applications",
      "Push Notifications, Maps & Realtime Sync",
      "App Store & Play Store Release Management",
    ],
    useCases: [
      "Consumer apps with subscriptions, social sharing, and rich animations",
      "Field-service, delivery, and workforce apps with offline-first sync",
      "Companion mobile apps for existing SaaS and ERP platforms",
      "Booking, hospitality, and commerce apps built for high repeat orders",
    ],
    deliverables: [
      "Interactive mobile UI/UX & navigation flows",
      "API integration, auth, analytics, and crash reporting",
      "Device testing across iOS & Android screen sizes",
      "Store listing submission, rollout, and maintenance support",
    ],
    recommendedStack: ["React Native", "Flutter", "Swift", "Kotlin", "Firebase", "Node.js", "PostgreSQL"],
    icon: "smartphone",
    accentHex: "#FF8B42",
    faqs: [
      {
        q: "React Native vs. Flutter — how do you decide?",
        a: "If your team already uses React/TypeScript web code, React Native maximizes reuse. For highly bespoke visual UI parity across platforms, Flutter is an outstanding choice.",
      },
    ],
  },
  {
    slug: "enterprise-solutions",
    artwork: "layers",
    index: "05",
    title: "Enterprise Solutions",
    shortTitle: "ERP, CRM & HRMS",
    eyebrow: "OPERATIONAL BACKBONES",
    summary: "Custom ERP, CRM, HRMS, hospital & school management systems, business process automation, and Odoo integration.",
    businessOutcome: "Unify siloed departments into one transparent operational system that cuts overhead and error rates.",
    description:
      "Growing organizations outgrow generic spreadsheets quickly. We architect tailored internal platforms—ERP, CRM, HRMS, hospital and school management suites, and Odoo integrations—fitted precisely around your real approval flows, reporting needs, and team roles.",
    capabilities: [
      "ERP Development",
      "CRM Development",
      "HRMS & Payroll Workflows",
      "Hospital Management Systems",
      "School & Education Management Systems",
      "Business Process Automation",
      "Odoo Integration & Customization",
    ],
    useCases: [
      "Replacing manual inventory, procurement, and invoicing workflows with a unified ERP",
      "Equipping sales teams with custom pipeline tracking, reminders, and executive dashboards",
      "Automating attendance, leave approvals, onboarding, and role-based HR records",
      "Integrating Odoo modules with custom storefronts and third-party logistics APIs",
    ],
    deliverables: [
      "Role-based access control & audit-ready data architecture",
      "Custom operational dashboards & exportable reports",
      "Legacy data migration & team onboarding documentation",
      "Long-term SLA maintenance and module expansion roadmap",
    ],
    recommendedStack: ["Next.js", "NestJS", "PostgreSQL", "Python", "Laravel", "Redis", "Docker"],
    icon: "layers",
    accentHex: "#FF741F",
    faqs: [
      {
        q: "Can we roll out ERP/CRM modules in phases?",
        a: "Absolutely. Phased rollouts (starting with your highest-friction module) let teams adopt the system smoothly and deliver ROI before expanding.",
      },
    ],
  },
  {
    slug: "ui-ux-creative-design",
    artwork: "design",
    index: "06",
    title: "UI/UX & Creative Design",
    shortTitle: "UI/UX & Brand",
    eyebrow: "PRODUCT DESIGN & CONTENT",
    summary: "Product UI/UX, SaaS dashboards, design systems, branding, motion design, and performance creative production.",
    businessOutcome: "Elevate perceived brand value, shorten onboarding curves, and improve conversion at every touchpoint.",
    description:
      "Great engineering deserves unmistakable craft. Our design and content studio builds cohesive digital product interfaces, scalable Figma design systems, bold brand identities, motion graphics, and high-converting visual campaigns—from SaaS analytics screens to hospitality and social creative suites.",
    capabilities: [
      "Product UI/UX Design",
      "Web & Landing Page Design",
      "Mobile App UI/UX Design",
      "SaaS Dashboard Design",
      "Design Systems & Component Libraries",
      "Brand Identity & Graphic Design",
      "Motion Design & Video Editing",
      "Social Media & Ad Creatives",
    ],
    useCases: [
      "Turning a rough founder wireframe into an investor-ready interactive prototype",
      "Designing a complex B2B SaaS dashboard that feels effortless to navigate",
      "Refreshing a corporate identity and visual language for international markets",
      "Producing thumb-stopping ad creatives, reels, YouTube thumbnails, and restaurant campaigns",
    ],
    deliverables: [
      "Information architecture, wireframes & clickable Figma prototypes",
      "Tokenized design system (color, typography, spacing, states)",
      "Developer-ready specs, SVG assets, and motion choreography notes",
      "Campaign creative packs adapted across social and ad formats",
    ],
    recommendedStack: ["Figma", "Adobe Photoshop", "Adobe Illustrator", "After Effects", "Premiere Pro"],
    icon: "palette",
    accentHex: "#FF9A4D",
    faqs: [
      {
        q: "Can you design a product even if we have an internal dev team?",
        a: "Yes. We frequently deliver complete Figma design systems, interactive prototypes, and developer handoff specs for client engineering teams.",
      },
    ],
  },
  {
    slug: "cloud-devops",
    artwork: "cloud",
    index: "07",
    title: "Cloud & DevOps",
    shortTitle: "Cloud & DevOps",
    eyebrow: "INFRASTRUCTURE & RELIABILITY",
    summary: "AWS cloud solutions, Docker, Kubernetes, CI/CD automation, cloud migrations, and zero-downtime deployment.",
    businessOutcome: "Deploy faster with confidence while keeping infrastructure resilient, observable, and cost-controlled.",
    description:
      "Shipping great software is only half the battle—keeping it fast, secure, and affordable under real demand is where reliability wins. We set up automated CI/CD pipelines, containerized cloud infrastructure, migration paths, monitoring, and backup strategies tailored to your scale.",
    capabilities: [
      "AWS Cloud Solutions",
      "Cloud Infrastructure Architecture",
      "Docker & Containerization",
      "Kubernetes Orchestration",
      "CI/CD Pipeline Automation",
      "DevOps Automation",
      "Cloud Migration & Optimization",
      "Application Deployment & Monitoring",
    ],
    useCases: [
      "Eliminating manual server deployments with automated GitHub Actions pipelines",
      "Migrating on-premise or aging VPS workloads smoothly onto AWS or containerized stacks",
      "Right-sizing cloud spend and caching layers before scaling user traffic",
      "Hardening SSL, Nginx reverse proxies, automated backups, and staging environments",
    ],
    deliverables: [
      "Containerized Docker setups & environment parity across dev/staging/prod",
      "Automated CI/CD build, test, and deployment workflows",
      "Infrastructure topology docs & security baseline checklist",
      "Monitoring alerts, logging, and rollback procedures",
    ],
    recommendedStack: ["AWS", "Docker", "Kubernetes", "Nginx", "GitHub Actions", "Vercel", "Redis"],
    icon: "cloud",
    accentHex: "#FF741F",
    faqs: [
      {
        q: "Do you work with clouds beyond AWS?",
        a: "AWS is our primary specialization, and our team also works across Vercel, Azure, and Google Cloud Platform depending on project requirements.",
      },
    ],
  },
  {
    slug: "digital-growth",
    artwork: "growth",
    index: "08",
    title: "Digital Growth",
    shortTitle: "Digital Growth",
    eyebrow: "SEO, ADS & CONTENT ENGINE",
    summary: "Technical SEO, performance marketing (Meta & Google Ads), social media growth, video reels, and lead generation.",
    businessOutcome: "Build predictable organic and paid acquisition funnels backed by transparent, plain-language reporting.",
    description:
      "We pair technical execution with sharp creative production—handling the entire growth loop from brief and scripting to filming, editing, ad execution, and clear dashboard reporting. Our verified campaigns across Meta Ads, Google Ads, PMax, and Instagram Reels prove the power of craft plus data.",
    capabilities: [
      "Search Engine Optimization (SEO)",
      "Technical SEO & Schema Architecture",
      "Performance Marketing (Meta Ads & Google Ads)",
      "Social Media Marketing & Reels Production",
      "Lead Generation Funnels",
      "Online Branding & Content Strategy",
      "Transparent Analytics & Reporting",
    ],
    useCases: [
      "Scaling e-commerce store traffic with low-CPC Meta acquisition campaigns",
      "Capturing high-intent search leads for real estate and local service brands",
      "Building organic brand reach via scripted, shot, and edited Instagram Reels",
      "Improving organic rankings with clean Core Web Vitals and technical SEO fixes",
    ],
    deliverables: [
      "Technical SEO audit, keyword map, and on-page implementation",
      "Campaign architecture, ad creatives, and landing-page alignment",
      "Scripted short-form video reels, thumbnails, and social packs",
      "Plain-language monthly performance reporting with real dashboard screenshots",
    ],
    recommendedStack: ["Google Ads", "Meta Ads", "GA4", "Technical SEO", "After Effects", "Figma"],
    icon: "trending",
    accentHex: "#FF8B42",
    faqs: [
      {
        q: "How do you report marketing performance?",
        a: "Clearly and honestly—with original Meta Ads, Google Ads, and Instagram dashboard metrics translated into plain-language reach, clicks, cost per lead, and conversions.",
      },
    ],
  },
  {
    slug: "staffing-hiring-solutions",
    artwork: "people",
    index: "09",
    title: "Staffing & Hiring Solutions",
    shortTitle: "Staffing & Bench",
    eyebrow: "TALENT & TEAM EXTENSION",
    summary: "Dedicated bench resources, staff augmentation, and end-to-end permanent hiring solutions for growing teams.",
    businessOutcome: "Access vetted engineers, designers, and key hires faster without slowing down delivery.",
    description:
      "As highlighted in our company profile, Vortexcubes connects organizations with skilled, reliable talent across two models: agile staff augmentation to accelerate active roadmaps, and end-to-end permanent hiring solutions—from sourcing and technical screening to interview coordination and final selection.",
    capabilities: [
      "Dedicated Developer Bench Resources",
      "Staff Augmentation for Product Teams",
      "End-to-End Permanent Hiring Solutions",
      "Technical Screening & Candidate Shortlisting",
      "White-Label Agency Delivery Pods",
      "Flexible Monthly & Project-Based Engagement",
    ],
    useCases: [
      "Adding senior React, Next.js, Node.js, or mobile engineers to clear a backlog quickly",
      "Hiring full-time technical or growth talent aligned to culture and goals",
      "Spinning up a dedicated white-label pod for international digital agencies",
    ],
    deliverables: [
      "Role alignment brief & skill matrix",
      "Vetted shortlists with transparent availability",
      "Structured onboarding & sprint communication cadence",
    ],
    recommendedStack: ["React.js", "Next.js", "Node.js", "Python", "Flutter", "AWS", "Figma"],
    icon: "users",
    accentHex: "#FF741F",
    faqs: [
      {
        q: "Can we start with one specialist and scale up later?",
        a: "Yes. Many partners start with a single engineer or designer and expand into a dedicated multi-disciplinary pod as milestones grow.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string) {
  return SERVICES.find((s) => s.slug === slug);
}

