export interface TechNode {
  name: string;
  role: string;
  shortCode: string;
  connectsTo: string[];
  highlight?: boolean;
}

export interface TechDomain {
  id: string;
  label: string;
  index: string;
  summary: string;
  source: "core" | "extended";
  items: TechNode[];
}

export const TECH_DOMAINS: TechDomain[] = [
  {
    id: "frontend",
    label: "Frontend",
    index: "01",
    summary: "Fast, accessible, motion-rich web interfaces engineered for Core Web Vitals.",
    source: "core",
    items: [
      { name: "React.js", role: "Component UI Library", shortCode: "Re", connectsTo: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js"], highlight: true },
      { name: "Next.js", role: "Full-Stack React Framework", shortCode: "Nx", connectsTo: ["React.js", "TypeScript", "Vercel", "PostgreSQL"], highlight: true },
      { name: "TypeScript", role: "Type-Safe Engineering", shortCode: "TS", connectsTo: ["React.js", "Next.js", "NestJS", "Node.js"], highlight: true },
      { name: "JavaScript", role: "Web Runtime Standard", shortCode: "JS", connectsTo: ["React.js", "Node.js", "HTML5", "CSS3"] },
      { name: "HTML5", role: "Semantic Markup", shortCode: "H5", connectsTo: ["CSS3", "Tailwind CSS", "Next.js"] },
      { name: "CSS3", role: "Layout & GPU Motion", shortCode: "C3", connectsTo: ["HTML5", "Tailwind CSS", "Figma"] },
      { name: "Tailwind CSS", role: "Design Token Styling", shortCode: "TW", connectsTo: ["Next.js", "React.js", "Figma"], highlight: true },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    index: "02",
    summary: "Resilient APIs, microservices, and enterprise business logic built to scale.",
    source: "core",
    items: [
      { name: "Node.js", role: "Event-Driven Runtime", shortCode: "No", connectsTo: ["NestJS", "Express.js", "TypeScript", "MongoDB"], highlight: true },
      { name: "NestJS", role: "Structured Enterprise APIs", shortCode: "Ne", connectsTo: ["Node.js", "TypeScript", "PostgreSQL", "Docker"], highlight: true },
      { name: "Express.js", role: "Lightweight REST Services", shortCode: "Ex", connectsTo: ["Node.js", "MongoDB", "Redis"] },
      { name: "Python", role: "APIs, Data & AI Services", shortCode: "Py", connectsTo: ["OpenAI", "LangChain", "TensorFlow", "PostgreSQL"], highlight: true },
      { name: "PHP", role: "Web & CMS Backends", shortCode: "PH", connectsTo: ["Laravel", "WordPress", "MySQL"] },
      { name: "Laravel", role: "Rapid Enterprise MVC", shortCode: "Lv", connectsTo: ["PHP", "MySQL", "Redis"] },
      { name: "GraphQL", role: "Typed API Query Layer", shortCode: "GQ", connectsTo: ["NestJS", "Next.js", "TypeScript", "PostgreSQL"], highlight: true },
    ],
  },
  {
    id: "mobile",
    label: "Mobile",
    index: "03",
    summary: "Native and cross-platform iOS/Android experiences with fluid 60fps UI.",
    source: "core",
    items: [
      { name: "React Native", role: "Cross-Platform Mobile", shortCode: "RN", connectsTo: ["React.js", "Expo", "TypeScript", "Firebase"], highlight: true },
      { name: "Expo", role: "Mobile Build & OTA Platform", shortCode: "Ex", connectsTo: ["React Native", "TypeScript", "Firebase"] },
      { name: "Flutter", role: "Multi-Platform UI Toolkit", shortCode: "Fl", connectsTo: ["Firebase", "Node.js", "PostgreSQL"], highlight: true },
      { name: "Swift", role: "Native iOS Engineering", shortCode: "Sw", connectsTo: ["Firebase", "AWS"] },
      { name: "Kotlin", role: "Native Android Engineering", shortCode: "Kt", connectsTo: ["Firebase", "AWS"] },
    ],
  },
  {
    id: "ai-ml",
    label: "AI & ML",
    index: "04",
    summary: "Production LLM applications, autonomous agents, RAG pipelines, and applied ML.",
    source: "core",
    items: [
      { name: "OpenAI", role: "Frontier LLM & Reasoning", shortCode: "OA", connectsTo: ["LangChain", "Python", "Next.js"], highlight: true },
      { name: "Claude", role: "Long-Context AI Agents", shortCode: "Cl", connectsTo: ["LangChain", "Python", "TypeScript"], highlight: true },
      { name: "Python", role: "ML & Pipeline Backbone", shortCode: "Py", connectsTo: ["TensorFlow", "LangChain", "OpenAI"] },
      { name: "TensorFlow", role: "Deep Learning & Vision", shortCode: "TF", connectsTo: ["Python", "AWS"] },
      { name: "LangChain", role: "Agent & RAG Orchestration", shortCode: "LC", connectsTo: ["OpenAI", "Claude", "PostgreSQL"], highlight: true },
    ],
  },
  {
    id: "databases",
    label: "Databases",
    index: "05",
    summary: "Transactional SQL integrity, flexible document stores, and ultra-fast caching.",
    source: "core",
    items: [
      { name: "PostgreSQL", role: "Relational & Vector Store", shortCode: "PG", connectsTo: ["NestJS", "Next.js", "LangChain", "AWS"], highlight: true },
      { name: "MongoDB", role: "Document Database", shortCode: "MG", connectsTo: ["Node.js", "Express.js", "Docker"] },
      { name: "MySQL", role: "Proven Relational Store", shortCode: "MS", connectsTo: ["Laravel", "PHP", "WordPress"] },
      { name: "Redis", role: "In-Memory Cache & Queues", shortCode: "Rd", connectsTo: ["Node.js", "NestJS", "Kubernetes"], highlight: true },
      { name: "Firebase", role: "Realtime Sync & Auth", shortCode: "Fb", connectsTo: ["React Native", "Flutter", "Swift", "Kotlin"] },
    ],
  },
  {
    id: "cloud-devops",
    label: "Cloud & DevOps",
    index: "06",
    summary: "Automated CI/CD pipelines, container orchestration, and scalable cloud ops.",
    source: "core",
    items: [
      { name: "AWS", role: "Cloud Infrastructure", shortCode: "AW", connectsTo: ["Docker", "Kubernetes", "PostgreSQL"], highlight: true },
      { name: "Docker", role: "Containerized Parity", shortCode: "Dk", connectsTo: ["Kubernetes", "AWS", "GitHub Actions"], highlight: true },
      { name: "Kubernetes", role: "Container Orchestration", shortCode: "K8", connectsTo: ["Docker", "AWS", "Nginx"] },
      { name: "Nginx", role: "Reverse Proxy & Edge", shortCode: "Nx", connectsTo: ["Docker", "Kubernetes", "AWS"] },
      { name: "GitHub Actions", role: "Automated CI/CD", shortCode: "GA", connectsTo: ["Docker", "Vercel", "AWS"], highlight: true },
      { name: "Git", role: "Version Control & Workflows", shortCode: "Gt", connectsTo: ["GitHub Actions", "Docker", "Vercel"] },
      { name: "Vercel", role: "Edge Web Deployment", shortCode: "Vc", connectsTo: ["Next.js", "Cloudflare", "GitHub Actions"], highlight: true },
      { name: "Cloudflare", role: "CDN, DNS & Edge Security", shortCode: "CF", connectsTo: ["Vercel", "Nginx", "AWS"] },
    ],
  },
  {
    id: "cms-ecommerce",
    label: "CMS & E-commerce",
    index: "07",
    summary: "Flexible publishing platforms and high-conversion global online stores.",
    source: "core",
    items: [
      { name: "WordPress", role: "Flexible Content Platform", shortCode: "WP", connectsTo: ["PHP", "MySQL", "WooCommerce"] },
      { name: "Shopify", role: "Global D2C Commerce", shortCode: "Sh", connectsTo: ["Next.js", "React.js", "Figma"], highlight: true },
      { name: "WooCommerce", role: "Customizable Storefronts", shortCode: "WC", connectsTo: ["WordPress", "PHP", "MySQL"] },
      { name: "Webflow", role: "Visual Marketing Sites", shortCode: "Wf", connectsTo: ["Figma", "CSS3"] },
    ],
  },
  {
    id: "design",
    label: "Design",
    index: "08",
    summary: "Product design systems, brand identity craft, and motion storytelling.",
    source: "core",
    items: [
      { name: "Figma", role: "UI/UX & Design Systems", shortCode: "Fg", connectsTo: ["Tailwind CSS", "Next.js", "React.js"], highlight: true },
      { name: "Adobe Photoshop", role: "Visual Direction & Art", shortCode: "Ps", connectsTo: ["Adobe Illustrator", "After Effects"] },
      { name: "Adobe Illustrator", role: "Brand Marks & Vectors", shortCode: "Ai", connectsTo: ["Figma", "Adobe Photoshop"] },
      { name: "After Effects", role: "Motion & Video VFX", shortCode: "Ae", connectsTo: ["Adobe Photoshop", "Figma"], highlight: true },
    ],
  },
  {
    id: "extended-labs",
    label: "3D, QA & IoT Labs",
    index: "09",
    summary: "Additional verified capabilities from our Company Profile across WebGL, QA automation, IoT & robotics.",
    source: "extended",
    items: [
      { name: "Three.js / WebGL", role: "Interactive 3D Experiences", shortCode: "3D", connectsTo: ["React.js", "Next.js"], highlight: true },
      { name: "PixiJS & Fabric.js", role: "Canvas Graphics Engines", shortCode: "Px", connectsTo: ["JavaScript", "TypeScript"] },
      { name: "Playwright & Cypress", role: "Automated E2E Testing", shortCode: "QA", connectsTo: ["GitHub Actions", "Next.js"], highlight: true },
      { name: "Selenium & Appium", role: "Cross-Device QA Suites", shortCode: "Se", connectsTo: ["React Native", "Flutter"] },
      { name: "ESP32 & Arduino", role: "IoT Hardware Prototyping", shortCode: "Io", connectsTo: ["Python", "AWS"] },
      { name: "ROS / ROS2 & PLC", role: "Robotics & Automation", shortCode: "Ro", connectsTo: ["Python", "AWS"] },
    ],
  },
];

