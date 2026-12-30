export type ProjectCategory =
  | "All"
  | "SaaS"
  | "Web & E-commerce"
  | "Web4"
  | "Editorial & Brand"
  | "Digital Growth";

export interface ProjectItem {
  slug: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  industry: string;
  device: "browser" | "laptop" | "phone" | "dual" | "dashboard";
  accentHex: string;
  surfaceTint: string;
  image: string;
  secondaryImage?: string;
  gallery?: string[];
  outcome: string;
  summary: string;
  overview: string;
  problem: string;
  solution: string;
  designApproach: string;
  developmentApproach: string;
  features: string[];
  techStack?: string[];
  results?: { label: string; value: string; note?: string }[];
  featured?: boolean;
  liveUrl?: string;
  sourceNote: string;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "SaaS",
  "Web & E-commerce",
  "Web4",
  "Editorial & Brand",
  "Digital Growth",
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "cloudpages",
    outcome: "Agencies can compare hosting features and find Git, migration and PHP controls from one product overview.",
    liveUrl: "https://cloudpages.cloud/",
    title: "CloudPages",
    category: "SaaS",
    industry: "Cloud Hosting & DevOps",
    device: "browser",
    accentHex: "#15803D",
    surfaceTint: "#ECFDF5",
    image: "/projects/cloudpages-main.webp",
    secondaryImage: "/projects/cloudpages-sub.webp",
    summary: "All-in-one managed WordPress hosting SaaS platform showcase and feature architecture.",
    overview:
      "CloudPages positions managed cloud hosting with clarity for developers and agencies—highlighting Git workflows, LiteSpeed performance, data migration, and multi-PHP management in a calm, high-trust interface.",
    problem:
      "Developer-facing hosting platforms often bury core technical differentiators behind dense tables and cluttered sales pages, hurting trial sign-ups.",
    solution:
      "We crafted a crisp emerald-and-white visual presentation pairing custom isometric server illustrations with modular feature cards that communicate speed, security, and simplicity immediately.",
    designApproach:
      "Clean generous spacing, high-contrast typography, technical iconography for WordPress Manager, Data Migration, Bubblewrap LiteSpeed, Git Manager, and Multiple PHPs.",
    developmentApproach:
      "Modular responsive frontend engineered for fast rendering, structured feature blocks, and clear trial/sign-up conversion paths.",
    features: [
      "Clear value-first hero with dual conversion CTAs",
      "Isometric server & cloud visual storytelling",
      "Modular capability matrix (Git, Migration, Multi-PHP, LiteSpeed)",
      "Developer-friendly onboarding narrative",
    ],
    featured: true,
    sourceNote: "Extracted from Vortexcubes Company Profile PDF (p. 11).",
  },
  {
    slug: "prospectss",
    outcome: "Marketers can compare plans and review which outreach tools and extensions each tier includes.",
    title: "Prospectss",
    category: "SaaS",
    industry: "Growth & Marketing SaaS",
    device: "laptop",
    accentHex: "#4F46E5",
    surfaceTint: "#EEF2FF",
    image: "/projects/prospectss-main.webp",
    secondaryImage: "/projects/prospectss-pricing.webp",
    summary: "Growth marketing toolkit interface built for emails, leads, data, and outreach workflows.",
    overview:
      "Prospectss brings multi-channel lead generation, email discovery, and outreach extensions under one accessible SaaS platform with structured pricing tiers and FAQ clarity.",
    problem:
      "Marketers evaluating outreach tools face overwhelming dashboards and unclear extension pricing before ever trying the product.",
    solution:
      "We designed a bright, approachable SaaS product site showcasing live workflow previews, clear tier comparisons, and frictionless account creation.",
    designApproach:
      "Soft indigo-lavender gradients, crisp floating UI previews simulating real outreach cards, high-contrast pricing cards, and clean FAQ hierarchy.",
    developmentApproach:
      "Component-driven responsive layout structured for dynamic plan toggles, extension directories, and clear lead-capture funnels.",
    features: [
      "Floating product UI composition communicating workflow breadth",
      "Transparent plan comparison & extension pricing cards",
      "Structured onboarding FAQ & roadmap navigation",
      "Responsive layout tuned for SaaS trial conversion",
    ],
    featured: true,
    sourceNote: "Extracted from Vortexcubes Company Profile PDF (p. 11).",
  },
  {
    slug: "summoner-web4",
    outcome: "Visitors can explore the DAO, inspect token trends and open editorial insights from a single product page.",
    title: "Summoner",
    category: "Web4",
    industry: "Web3 / Web4 & DAO",
    device: "dual",
    accentHex: "#8B5CF6",
    surfaceTint: "#1E1B4B",
    image: "/projects/summoner-main.webp",
    secondaryImage: "/projects/summoner-sub.webp",
    summary: "Futuristic Web4 & DAO platform presentation with isometric 3D visuals and asset insight cards.",
    overview:
      "Summoner DAO explores decentralized autonomous organization strategies across digital assets—demanding a bold, technologically credible dark-mode web presence.",
    problem:
      "Emerging Web4 initiatives struggle to look trustworthy and legible while conveying complex decentralized asset mechanisms.",
    solution:
      "A deep-indigo futuristic visual system featuring isometric city/node illustrations, clean token sparkline preview cards, and editorial insight navigation.",
    designApproach:
      "Controlled high-contrast violet/cyan lighting against deep navy-indigo planes, clear typographic hierarchy, and structured insight/education cards.",
    developmentApproach:
      "Responsive dark-theme interface structured for modular strategy cards, educational articles, and multi-screen clarity.",
    features: [
      "Custom isometric 3D visual centerpiece",
      "Token & strategy preview card modules",
      "Structured editorial insights section",
      "High-contrast dark-mode navigation architecture",
    ],
    featured: true,
    sourceNote: "Extracted from Vortexcubes Company Profile PDF (p. 11).",
  },
  {
    slug: "levy-electric-scooters",
    outcome: "Shoppers can configure a scooter and find repair support without leaving the store.",
    liveUrl: "https://www.levyelectric.com/",
    title: "Levy Electric Scooters",
    category: "Web & E-commerce",
    industry: "Mobility & E-commerce",
    device: "browser",
    accentHex: "#0EA5A4",
    surfaceTint: "#F0FDFA",
    image: "/projects/levy-main.webp",
    secondaryImage: "/projects/levy-repair.webp",
    summary: "Direct-to-consumer e-commerce storefront, scooter configurator, and local repair shop portal.",
    overview:
      "Levy combines electric scooter retail, on-demand rentals, and dedicated repair services—requiring an e-commerce experience that balances lifestyle excitement with clear technical variant selection.",
    problem:
      "Hardware buyers need fast confidence around tire options, battery capacities, color choices, pricing, and post-purchase repair availability.",
    solution:
      "We structured a clean product configurator directly beneath a full-bleed urban mobility hero, paired with dedicated repair-shop service discovery.",
    designApproach:
      "Lifestyle hero photography transitioning cleanly to a high-clarity white product stage with tactile variant chips and uncluttered buy CTAs.",
    developmentApproach:
      "E-commerce storefront architecture engineered for multi-variant SKU selection, fast gallery switching, and mobile checkout usability.",
    features: [
      "Interactive variant selector (color, tires, battery)",
      "Dual Buy / Rent / Repair navigation journeys",
      "Dedicated electric scooter repair service portal",
      "High-clarity product imagery & comparison details",
    ],
    featured: true,
    sourceNote: "Extracted from Vortexcubes Company Profile PDF (p. 10).",
  },
  {
    slug: "mindful-alive",
    outcome: "Readers can follow a numbered path through brain-training topics and choose a lesson from the editorial grid.",
    title: "Mindful Alive",
    category: "Editorial & Brand",
    industry: "Education & Wellness",
    device: "browser",
    accentHex: "#2563EB",
    surfaceTint: "#0F172A",
    image: "/projects/mindful-alive-main.webp",
    secondaryImage: "/projects/mindful-alive-sub.webp",
    summary: "Bold editorial brain-training platform blending classical art direction with electric-blue contrast.",
    overview:
      "Mindful Alive reframes cognitive training as sharp, engaging editorial storytelling—breaking completely away from generic pastel wellness templates.",
    problem:
      "Most brain-training and learning sites look indistinguishable and fail to hold reader curiosity past the headline.",
    solution:
      "A high-impact dark editorial grid pairing numbered storytelling rails, surreal sculpture-art visuals, and electric-blue typographic accents.",
    designApproach:
      "Vertical hairline column grid, asymmetric numbered sections, bold sans-serif display copy, and dramatic dark/cobalt visual rhythm.",
    developmentApproach:
      "Responsive editorial layout designed for long-form readability, structured learning pathways, and smooth section navigation.",
    features: [
      "Distinctive brutalist-editorial numbered column grid",
      "Bold high-contrast dark & electric-blue visual language",
      "Article & cognitive-learning topic navigation",
      "Mobile-adapted typographic hierarchy",
    ],
    featured: true,
    sourceNote: "Extracted from Vortexcubes Company Profile PDF (p. 9).",
  },
  {
    slug: "chocolate-brown-warkworth",
    outcome: "Guests can go straight to dining, catering, cake orders or corporate gifts from the homepage.",
    liveUrl: "https://chocolatebrown.nz/",
    title: "Chocolate Brown",
    category: "Web & E-commerce",
    industry: "Hospitality & Café",
    device: "laptop",
    accentHex: "#92400E",
    surfaceTint: "#FFFBEB",
    image: "/projects/chocolate-brown-main.webp",
    secondaryImage: "/projects/chocolate-brown-menu.webp",
    summary: "Warm hospitality website for café dining, catering & events, custom cakes, and corporate gifts.",
    overview:
      "Chocolate Brown in Warkworth needed a digital flagship as inviting and decadent as its physical café, catering, and artisanal chocolate offering.",
    problem:
      "Hospitality guests often navigate separate channels to book tables, explore catering, order cakes, or inquire about corporate gifting.",
    solution:
      "A rich photography-led website organizing dining bookings, catering, cakes-to-order, and corporate gifts into intuitive, appetizing entry points.",
    designApproach:
      "Warm espresso-and-cream palette letting culinary photography carry emotion, anchored by crisp circular service highlights and clean booking actions.",
    developmentApproach:
      "Responsive hospitality site built for quick menu exploration, catering inquiries, and mobile-first reservation clicks.",
    features: [
      "Immediate table booking & direct call CTAs",
      "Dedicated Catering, Cakes & Corporate Gifts pathways",
      "Rich gallery & menu storytelling sections",
      "Warm artisanal brand alignment",
    ],
    featured: true,
    sourceNote: "Extracted from Vortexcubes Company Profile PDF (p. 10).",
  },
  {
    slug: "echoes-of-angels",
    outcome: "Readers can discover the book and sign up for the starter library from the same launch experience.",
    liveUrl: "https://www.jsmorin.com/short-story/echoes-of-angels/",
    title: "Echoes of Angels · J.S. Morin",
    category: "Editorial & Brand",
    industry: "Publishing & Entertainment",
    device: "browser",
    accentHex: "#7E22CE",
    surfaceTint: "#1E1030",
    image: "/projects/echoes-angels-main.webp",
    secondaryImage: "/projects/echoes-angels-lib.webp",
    summary: "Immersive sci-fi/fantasy book launch & starter library portal for author J.S. Morin.",
    overview:
      "An atmospheric promotional hub built to convert readers into newsletter subscribers through a curated multi-book sci-fi and fantasy starter library.",
    problem:
      "Series authors need a cohesive, genre-authentic landing experience that showcases cover art dramatically while driving direct reader sign-ups.",
    solution:
      "A cosmic dark-themed launch page showcasing book artwork, social proof quotes, series lore, and a frictionless email signup funnel.",
    designApproach:
      "Deep nebula atmosphere, crisp readable book synopses, prominent cover showcase grid, and focused single-field conversion UX.",
    developmentApproach:
      "Fast, mobile-friendly landing experience structured around reader library discovery and email capture.",
    features: [
      "Atmospheric genre-aligned hero & bonus story hook",
      "Interactive starter library book grid",
      "Frictionless reader newsletter signup",
      "Series synopsis & praise showcase",
    ],
    sourceNote: "Extracted from Vortexcubes Company Profile PDF (p. 10).",
  },
  {
    slug: "small-homes-big-living",
    outcome: "Homeowners can review the design, permit and construction stages before requesting a consultation.",
    title: "Small Homes. Big Living.",
    category: "Web & E-commerce",
    industry: "Real Estate & Housing",
    device: "phone",
    accentHex: "#0F766E",
    surfaceTint: "#F0FDFA",
    image: "/projects/small-homes-main.webp",
    summary: "Modern real estate & Accessory Dwelling Unit (ADU) web platform explaining end-to-end build value.",
    overview:
      "An approachable, clear web experience guiding homeowners through designing, permitting, and building Accessory Dwelling Units (ADUs).",
    problem:
      "Homeowners considering ADUs face unfamiliar terminology, timelines, and investment steps that stall inquiries.",
    solution:
      "A calm step-by-step web flow translating complex architectural and permitting steps into clean visual cards and friendly educational sections.",
    designApproach:
      "Architectural teal-and-cream tones paired with sunlit home photography and structured icon-based process cards.",
    developmentApproach:
      "Responsive lead-generation web layout tailored for mobile homeowners researching options on the go.",
    features: [
      "Clear 'How We Work' step-by-step homeowner guide",
      "ADU educational explainer cards",
      "High-trust architectural photography framing",
      "Streamlined consultation capture",
    ],
    sourceNote: "Extracted from Vortexcubes Company Profile PDF (p. 8).",
  },
  {
    slug: "landscaping-floral-botanical",
    outcome: "The collection gives visitors a direct path to request a landscaping quote, explore floral events or browse plants.",
    title: "Service & Lifestyle Web Collection",
    category: "Web & E-commerce",
    industry: "Home Services, Events & Retail",
    device: "dual",
    accentHex: "#15803D",
    surfaceTint: "#F7FEE7",
    image: "/projects/landscaping-main.webp",
    secondaryImage: "/projects/floral-events-main.webp",
    gallery: ["/projects/botanical-store-main.webp"],
    summary: "Bespoke web experiences across landscaping services, floral events, and botanical retail.",
    overview:
      "A collection of industry-specific digital storefronts and local service sites crafted for clean visual trust, quick catalog browsing, and direct inquiries.",
    problem:
      "Local service and lifestyle brands often rely on outdated templates that fail to convey craftsmanship or convert mobile traffic.",
    solution:
      "Tailored visual systems matching each brand's palette and audience—from earthy botanical greens to soft editorial floral compositions.",
    designApproach:
      "Distinct brand palettes, crisp service cards, high-resolution product/work galleries, and clear quote/shop CTAs.",
    developmentApproach:
      "Responsive CMS-ready layouts designed for effortless ongoing updates by business owners.",
    features: [
      "Tailored vertical aesthetics (landscaping, events, botanical retail)",
      "Mobile-first inquiry & product browsing journeys",
      "SEO-structured service & catalog architecture",
    ],
    sourceNote: "Extracted from Vortexcubes Company Profile PDF (p. 8).",
  },
];

export interface GrowthCaseStudy {
  id: string;
  platform: "Meta Ads" | "Google Ads" | "Instagram Reels" | "Social & Creatives";
  client: string;
  category: string;
  period: string;
  plainSummary: string;
  metrics: { label: string; value: string }[];
}

export const GROWTH_CASES: GrowthCaseStudy[] = [
  {
    id: "hemish-lifestyle",
    platform: "Meta Ads",
    client: "Hemish Lifestyle",
    category: "Fashion E-commerce",
    period: "1 May – 31 Aug 2026",
    plainSummary:
      "₹12,688 of ad spend reached nearly 9.4 lakh people and drove 15,681 visits to the store link—around ₹0.81 per click.",
    metrics: [
      { label: "People Reached", value: "941,619" },
      { label: "Link Clicks", value: "15,681" },
      { label: "Impressions", value: "1,057,503" },
      { label: "Ad Spend", value: "₹12,688.03" },
    ],
  },
  {
    id: "instagram-reels-growth",
    platform: "Instagram Reels",
    client: "Organic Reels Engine",
    category: "Content Studio · 90 Days",
    period: "Last 90 days (PDF report)",
    plainSummary:
      "Most views came from non-followers (2.05M vs 17.3K follower views), demonstrating strong organic discovery powered by scripted reels.",
    metrics: [
      { label: "Views", value: "2,991,669" },
      { label: "Unique Viewers", value: "1,030,796" },
      { label: "Non-Follower Views", value: "2,049,291" },
      { label: "View Growth", value: "+15.4%" },
    ],
  },
  {
    id: "tricity-google-ads",
    platform: "Google Ads",
    client: "Tricity Campaigns",
    category: "Local Services · PMax & GMB",
    period: "Annual campaign snapshot",
    plainSummary:
      "Performance Max generated 1.28K conversions at ~₹25.89 each (5.55% CVR), GMB added 338 conversions at ₹32.61, and Search delivered 1.43K clicks at ₹14.90.",
    metrics: [
      { label: "PMax Conversions", value: "1.28K" },
      { label: "Cost / Conversion", value: "₹25.89" },
      { label: "Conversion Rate", value: "5.55%" },
      { label: "GMB Conversions", value: "338" },
    ],
  },
  {
    id: "credit-card-insurance",
    platform: "Meta Ads",
    client: "Credit Card & Insurance",
    category: "Lead Generation",
    period: "Historical campaign report",
    plainSummary:
      "Collected 2,308 qualified enquiries with an average cost per lead of approximately ₹10.81 across 333,808 impressions.",
    metrics: [
      { label: "Leads Collected", value: "2,308" },
      { label: "Cost Per Lead", value: "₹10.81" },
      { label: "Impressions", value: "333,808" },
      { label: "Channel", value: "Meta Lead" },
    ],
  },
  {
    id: "udaipur-heights",
    platform: "Meta Ads",
    client: "Udaipur Heights",
    category: "Local Business",
    period: "1 Jan – 31 Jul 2026",
    plainSummary:
      "With ₹4,236 of ad spend, campaigns reached over 2.2 lakh people and brought 2,610 clicks (~₹1.62 per click).",
    metrics: [
      { label: "People Reached", value: "223,658" },
      { label: "Link Clicks", value: "2,610" },
      { label: "Impressions", value: "326,558" },
      { label: "Ad Spend", value: "₹4,236.26" },
    ],
  },
  {
    id: "dubai-property-ads",
    platform: "Google Ads",
    client: "Dubai Property Search Ads",
    category: "International Real Estate",
    period: "Campaign snapshot (PDF)",
    plainSummary:
      "High-intent search campaign showing 12,455 impressions and driving 333 targeted visits to the property landing page at 2.67% CTR.",
    metrics: [
      { label: "Impressions", value: "12,455" },
      { label: "Clicks", value: "333" },
      { label: "CTR", value: "2.67%" },
      { label: "Market", value: "Dubai, UAE" },
    ],
  },
];

export const RESTAURANT_CREATIVE_CLIENTS = [
  "Holi Almere",
  "Annapurna Kitchen",
  "Royal Thai Amsterdam",
  "Gandhi Indian Restaurant",
  "Lumbini Restaurant",
  "Samrat",
];

export function getProjectBySlug(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}

