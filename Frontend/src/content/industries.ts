export interface IndustryItem {
  id: string;
  index: string;
  name: string;
  headline: string;
  description: string;
  solutions: string[];
  outcomes: string;
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: "healthcare",
    index: "01",
    name: "Healthcare",
    headline: "Streamlined care operations & digital patient experiences",
    description:
      "Secure digital workflows connecting hospitals, clinics, diagnostic labs, and patients with clean scheduling, records, and administrative clarity.",
    solutions: [
      "Hospital Management Systems (HMS)",
      "Patient Appointment & Telehealth Portals",
      "Role-Based Clinical Dashboards",
      "Automated Billing & Compliance Workflows",
    ],
    outcomes: "Lower administrative friction and faster patient intake across departments.",
  },
  {
    id: "fintech",
    index: "02",
    name: "FinTech",
    headline: "Trust-engineered platforms for payments, leads & financial ops",
    description:
      "Reliable web and mobile interfaces for financial products, automated onboarding, analytics dashboards, and high-efficiency lead acquisition funnels.",
    solutions: [
      "Secure Financial Web Applications",
      "KYC / Onboarding Workflow Automation",
      "Credit & Insurance Lead Funnels",
      "Executive Analytics & Audit Reporting",
    ],
    outcomes: "Clear user trust signals paired with resilient API-first engineering.",
  },
  {
    id: "education",
    index: "03",
    name: "Education",
    headline: "Connected campuses & engaging digital learning platforms",
    description:
      "End-to-end school management systems, editorial learning platforms, and interactive content hubs built for students, faculty, and parents.",
    solutions: [
      "School & Institute Management Systems",
      "LMS & Interactive Learning Web Apps",
      "Attendance, Fee & Parent Communication Portals",
      "AI Study & Content Assistance",
    ],
    outcomes: "Less manual administration and higher learner engagement on every screen.",
  },
  {
    id: "ecommerce",
    index: "04",
    name: "E-commerce",
    headline: "Conversion-focused storefronts built to scale demand",
    description:
      "Custom Shopify, WooCommerce, and headless Next.js stores combined with Meta & Google acquisition campaigns designed to turn traffic into repeat orders.",
    solutions: [
      "Custom Shopify & WooCommerce Builds",
      "Headless Next.js Storefronts",
      "Payment, Inventory & Fulfillment Integrations",
      "Meta Ads & Performance Creative Packs",
    ],
    outcomes: "Faster mobile checkouts and measurable cost-per-click acquisition efficiency.",
  },
  {
    id: "retail",
    index: "05",
    name: "Retail",
    headline: "Unified multi-outlet inventory, service & customer growth",
    description:
      "Software bridging physical stores, local service centers, POS catalogs, and digital discovery so teams stay synchronized across every branch.",
    solutions: [
      "Multi-Location Inventory & ERP Sync",
      "Store Locator & Repair Booking Portals",
      "Customer Loyalty & CRM Automation",
      "Local Google Business & PMax Campaigns",
    ],
    outcomes: "Real-time stock visibility paired with stronger local store footfall.",
  },
  {
    id: "logistics",
    index: "06",
    name: "Logistics",
    headline: "Real-time operational visibility across fleets & supply chains",
    description:
      "High-clarity tracking dashboards, dispatch workflows, and API integrations that keep operations teams, partners, and customers aligned.",
    solutions: [
      "Shipment & Fleet Tracking Dashboards",
      "Dispatch & Vendor Management Portals",
      "Automated Notifications & Exception Alerts",
      "Odoo / ERP Warehouse Integrations",
    ],
    outcomes: "Reduced manual status checks and faster cross-team coordination.",
  },
  {
    id: "real-estate",
    index: "07",
    name: "Real Estate",
    headline: "High-intent property discovery & qualified buyer funnels",
    description:
      "Interactive property showcase websites, ADU/housing configurators, CRM lead tracking, and targeted Google/Meta search campaigns.",
    solutions: [
      "Property Showcase & Listing Platforms",
      "Broker & Sales CRM Automation",
      "Google Search & Lead Gen Campaigns",
      "Interactive Inquiry & Site-Visit Flows",
    ],
    outcomes: "Stronger inquiry quality across domestic and international markets (including Dubai search ads).",
  },
  {
    id: "manufacturing",
    index: "08",
    name: "Manufacturing",
    headline: "Digital shop floors, ERP control & automation readiness",
    description:
      "Custom internal software, procurement pipelines, and verified IoT/robotics automation capabilities bridging factory operations with leadership reporting.",
    solutions: [
      "Custom ERP & Production Tracking",
      "Vendor, PO & Inventory Systems",
      "IoT Monitoring (ESP32 / MQTT)",
      "PLC / HMI / Industrial Automation Integration",
    ],
    outcomes: "Clearer operational visibility from raw material planning through dispatch.",
  },
  {
    id: "saas",
    index: "09",
    name: "SaaS",
    headline: "Multi-tenant product engineering from MVP to global scale",
    description:
      "Our core wheelhouse—designing, architecting, shipping, and iterating B2B and B2C SaaS platforms with clean UX, billing, AI copilots, and DevOps.",
    solutions: [
      "MVP & Full SaaS Platform Builds",
      "Multi-Tenant Architecture & Auth",
      "Interactive SaaS Dashboards & Design Systems",
      "Subscription Billing, CI/CD & Cloud Scaling",
    ],
    outcomes: "Faster time to market with architecture ready for enterprise customers.",
  },
  {
    id: "hospitality",
    index: "10",
    name: "Hospitality",
    headline: "Elevated digital presence, booking flows & social growth",
    description:
      "From boutique cafés and catering brands to multi-location restaurant campaigns across India and Europe, we blend taste-first visuals with measurable reach.",
    solutions: [
      "Restaurant, Café & Catering Websites",
      "Menu, Order & Table Inquiry Flows",
      "Brand Visuals & Social Media Creatives",
      "Offer-Led Paid Campaigns & Reels",
    ],
    outcomes: "Memorable brand storytelling that drives bookings, orders, and local loyalty.",
  },
  {
    id: "entertainment",
    index: "11",
    name: "Entertainment",
    headline: "Interactive fan platforms, creator brands & video production",
    description:
      "Digital platforms for authors, creators, and media brands—paired with YouTube packaging, motion graphics, and end-to-end reel production.",
    solutions: [
      "Author, Creator & Media Web Platforms",
      "YouTube Thumbnails, Banners & Branding",
      "Brief → Script → Shoot → Edit Video Reels",
      "Audience Funnel & Newsletter Capture",
    ],
    outcomes: "Cohesive cross-platform creative output engineered for retention and discovery.",
  },
  {
    id: "professional-services",
    index: "12",
    name: "Professional Services",
    headline: "Authoritative web platforms & automated client operations",
    description:
      "Digital ecosystems for consultancies, agencies, legal/finance teams, and B2B providers looking to modernize branding, intake, and delivery workflows.",
    solutions: [
      "Corporate Redesigns & Case-Study Sites",
      "Client Portals & Proposal Workflows",
      "CRM, Billing & Document Automation",
      "Technical SEO & B2B Lead Generation",
    ],
    outcomes: "Stronger credibility with international prospects and smoother client onboarding.",
  },
];

