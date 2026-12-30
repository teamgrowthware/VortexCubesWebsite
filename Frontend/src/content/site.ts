export const SITE = {
  name: "Vortexcubes",
  wordmarkTop: "VORTEX",
  wordmarkAccent: "CUBES",
  tagline: "Building Ideas, Delivering Impacts.",
  positioning: "Global Client Partnerships | 10X Business Growth Through Technology",
  heroHeadline: "Turning Ambitious Ideas Into Powerful Digital Experiences.",
  heroSubcopy:
    "We design, engineer, and scale digital products, SaaS platforms, and AI systems that help businesses move faster, operate smarter, and grow globally.",
  globalHeadline: "Building Technology Without Borders.",
  website: "https://www.vortexcubes.com",
  email: "info@vortexcubes.com",
  managementPhone: "+91 79749 94741",
  managementPhoneHref: "tel:+917974994741",
  directorWhatsApp: "+91 70498 20057",
  directorWhatsAppDigits: "917049820057",
  socialHandle: "@vortexcubes",
  instagramUrl: "https://www.instagram.com/vortexcubes/",
  address: {
    line1: "675/A, 3rd Floor, Mbience Cafe,",
    line2: "Mahalaxmi Nagar, Indore,",
    line3: "Madhya Pradesh 452010, India.",
    full: "675/A, 3rd Floor, Mbience Cafe, Mahalaxmi Nagar, Indore, Madhya Pradesh 452010, India.",
    coordinates: "22.7196° N, 75.8577° E",
  },
  verifiedStats: [
    {
      value: "93+",
      label: "International Projects",
      detail: "Global client engagements",
    },
    {
      value: "133+",
      label: "Domestic Projects",
      detail: "Delivered across India",
    },
  ],
} as const;

export interface GlobalMarket {
  code: "IN" | "US" | "GB" | "AU" | "CA" | "AE";
  name: string;
  flag: string;
  lat: number;
  lng: number;
  hubLabel: string;
  partnershipNote: string;
  timezoneOverlap: string;
  focusAreas: string[];
}

export const GLOBAL_MARKETS: GlobalMarket[] = [
  {
    code: "IN",
    name: "India",
    flag: "🇮🇳",
    lat: 22.7196,
    lng: 75.8577,
    hubLabel: "Indore, MP · Delivery HQ",
    partnershipNote:
      "Home engineering hub and creative studio delivering custom software, enterprise systems, and growth campaigns for 133+ domestic projects.",
    timezoneOverlap: "IST (UTC +5:30)",
    focusAreas: ["Product Engineering", "ERP/CRM Systems", "Content & Growth"],
  },
  {
    code: "US",
    name: "United States",
    flag: "🇺🇸",
    lat: 37.0902,
    lng: -95.7129,
    hubLabel: "Client Partnerships · North America",
    partnershipNote:
      "Remote technology partnerships supporting US founders, SaaS teams, and e-commerce brands with dedicated product engineering and rapid MVP execution.",
    timezoneOverlap: "Async + EST/PST overlap",
    focusAreas: ["SaaS Platforms", "AI Automation", "Dedicated Teams"],
  },
  {
    code: "GB",
    name: "United Kingdom",
    flag: "🇬🇧",
    lat: 51.5072,
    lng: -0.1276,
    hubLabel: "Client Partnerships · UK & Europe",
    partnershipNote:
      "Long-term white-label engineering, web platforms, and digital growth partnerships supporting UK businesses and European hospitality brands.",
    timezoneOverlap: "4–5 hrs daily overlap",
    focusAreas: ["White-Label Dev", "Web Platforms", "Creative Growth"],
  },
  {
    code: "AU",
    name: "Australia",
    flag: "🇦🇺",
    lat: -33.8688,
    lng: 151.2093,
    hubLabel: "Client Partnerships · ANZ",
    partnershipNote:
      "Full-cycle custom web, mobile, and SaaS product partnerships for growing Australian startups, service companies, and digital agencies.",
    timezoneOverlap: "4.5–5.5 hrs daily overlap",
    focusAreas: ["Mobile Apps", "Cloud & DevOps", "Agency Support"],
  },
  {
    code: "CA",
    name: "Canada",
    flag: "🇨🇦",
    lat: 43.6532,
    lng: -79.3832,
    hubLabel: "Client Partnerships · Canada",
    partnershipNote:
      "Scalable engineering capacity and technical consulting helping Canadian founders and agencies ship production software faster.",
    timezoneOverlap: "Async + EST overlap",
    focusAreas: ["MVP Builds", "UI/UX Systems", "Staff Augmentation"],
  },
  {
    code: "AE",
    name: "UAE",
    flag: "🇦🇪",
    lat: 25.2048,
    lng: 55.2708,
    hubLabel: "Client Partnerships · Middle East",
    partnershipNote:
      "Enterprise digitization, real estate lead generation, and custom web/mobile delivery aligned closely with Gulf business hours.",
    timezoneOverlap: "7+ hrs daily overlap",
    focusAreas: ["Enterprise Software", "Google & Meta Ads", "Digital Transformation"],
  },
];

export const MAIN_NAV = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Tech", href: "/technologies" },
  { label: "Industries", href: "/industries" },
  { label: "Partnerships", href: "/partnerships" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
] as const;

export const CLIENT_SEGMENTS = [
  {
    index: "01",
    title: "Startups",
    subtitle: "MVPs · Apps · SaaS Products · Websites",
    description:
      "Get to market faster with lean, scalable architecture, founder-friendly roadmaps, and product engineering built to evolve beyond version one.",
    cta: "Explore Startup Support",
    href: "/startups",
  },
  {
    index: "02",
    title: "SMEs",
    subtitle: "CRM · ERP · Automation · Lead Generation",
    description:
      "Replace disconnected spreadsheets and manual follow-ups with custom operations software and measurable digital acquisition pipelines.",
    cta: "See Enterprise Solutions",
    href: "/services/enterprise-solutions",
  },
  {
    index: "03",
    title: "Enterprises",
    subtitle: "Dashboards · Internal Systems · Cloud Infra",
    description:
      "Modernize legacy software, harden cloud infrastructure, and unify executive reporting across departments without disrupting operations.",
    cta: "Talk to Architects",
    href: "/contact",
  },
  {
    index: "04",
    title: "Agencies & Partners",
    subtitle: "White-Label Dev · Staffing · Content Studio",
    description:
      "Extend your agency's engineering, design, hiring, and production capacity quietly under your brand with reliable sprint execution.",
    cta: "Partner With Us",
    href: "/partnerships",
  },
] as const;

export const APPROACH_STEPS = [
  {
    step: "01",
    title: "Discover & Architect",
    outcome: "Shared technical clarity before a single line of code",
    description:
      "We align on business goals, user journeys, core risks, data models, and system architecture so every build decision drives ROI.",
  },
  {
    step: "02",
    title: "Design & Prototype",
    outcome: "Validated interfaces that reduce engineering rework",
    description:
      "Interactive Figma prototypes, design systems, and SaaS dashboards bring the product to life early for stakeholder and user feedback.",
  },
  {
    step: "03",
    title: "Engineer & Integrate",
    outcome: "Production-grade code shipped in transparent sprints",
    description:
      "Modular frontend, resilient APIs, AI integrations, and automated QA pipelines delivered with regular demos and clean documentation.",
  },
  {
    step: "04",
    title: "Deploy & Harden",
    outcome: "Reliable cloud launches built for real traffic",
    description:
      "Containerized CI/CD pipelines, monitoring, security reviews, performance tuning, and smooth zero-downtime cloud rollouts.",
  },
  {
    step: "05",
    title: "Scale & Grow",
    outcome: "Sustained product velocity & measurable demand",
    description:
      "Ongoing maintenance, feature evolution, technical SEO, paid acquisition, and content production aligned directly to business growth.",
  },
] as const;

