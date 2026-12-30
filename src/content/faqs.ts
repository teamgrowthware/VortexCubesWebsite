export interface FaqItem {
  q: string;
  a: string;
  category: "General" | "Engagement" | "Technical" | "Partnerships";
}

export const FAQS: FaqItem[] = [
  {
    category: "General",
    q: "What services does Vortexcubes provide?",
    a: "We deliver custom web & mobile apps, SaaS product development, AI & generative AI automation, ERP/CRM/HRMS systems, e-commerce (Shopify, WooCommerce, custom), UI/UX design systems, Cloud & DevOps, API integrations, digital growth (SEO, Meta & Google Ads, reels), and staffing/bench resources.",
  },
  {
    category: "Engagement",
    q: "Does Vortexcubes work with startups?",
    a: "Yes. Startups are a core part of our work—we support idea validation, technical consulting, lean MVP builds, scalable product engineering, investor-readiness demos, and ongoing post-launch iteration (without guaranteeing funding outcomes).",
  },
  {
    category: "Engagement",
    q: "Can you build an MVP?",
    a: "Absolutely. We scope focused, high-impact version-one MVPs built on clean, scalable architecture (Next.js, React Native/Flutter, Node/Python, PostgreSQL) so you validate with real users quickly without forcing a costly rewrite later.",
  },
  {
    category: "Partnerships",
    q: "Do you provide dedicated development teams?",
    a: "Yes. We offer monthly dedicated engineering pods, white-label agency teams under strict NDA, staff augmentation/bench resources, and permanent hiring support.",
  },
  {
    category: "Technical",
    q: "Which technologies do you work with?",
    a: "Our core stack includes React.js, Next.js, TypeScript, Tailwind CSS, Node.js, NestJS, Python, PHP/Laravel, React Native, Flutter, Expo, Swift, Kotlin, PostgreSQL, MongoDB, MySQL, Redis, Firebase, OpenAI, Claude, LangChain, RAG/AI Agents, AWS, Docker, Kubernetes, Vercel, Cloudflare, Shopify, WooCommerce, WordPress, and Figma.",
  },
  {
    category: "General",
    q: "Do you work with international clients?",
    a: "Yes. Headquartered in Indore, India, we collaborate remotely with clients and agencies across India, the USA, the UK, Australia, Canada, and the UAE—with structured async workflows and overlapping call windows.",
  },
  {
    category: "Technical",
    q: "How does your development process work?",
    a: "Every project follows 7 disciplined phases: Discovery & Strategy, Requirement Analysis, UI/UX & Prototyping, Architecture & Development, Testing & QA, Deployment, and Maintenance & Scaling—with transparent sprint demos throughout.",
  },
  {
    category: "Technical",
    q: "Can you take over existing projects?",
    a: "Yes. We perform a technical audit covering architecture, bugs, security gaps, and performance bottlenecks before taking over maintenance, refactoring, or new feature development cleanly.",
  },
  {
    category: "Engagement",
    q: "Do you provide ongoing maintenance?",
    a: "Yes. After launch we offer flexible support retainers covering bug fixes, security updates, cloud monitoring, performance tuning, and continuous roadmap delivery.",
  },
  {
    category: "General",
    q: "How can someone start a project?",
    a: "Submit the brief on our Contact page, schedule a slot on Book a Consultation, email info@vortexcubes.com, call management at +91 79749 94741, or message the director on WhatsApp at +91 70498 20057.",
  },
];
