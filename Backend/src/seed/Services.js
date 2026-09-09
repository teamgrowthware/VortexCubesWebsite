import 'dotenv/config';
import Service from '../models/Service.js';
import { connectDB } from '../config/db.js';

const initialServices = [
  {
    title: 'Website & Application Development',
    subtitle: 'Custom Scalable Platforms',
    description: 'Build custom scalable web applications, business systems and platforms optimized for top-tier performance and user engagement.',
    price: 'Starts at ₹49,999',
    pricingType: 'Fixed',
    iconType: 'Code',
    link: '/portfolio',
    features: 'Custom UI/UX Integration\nSecure Backend APIs\nResponsive Mobile Layout',
    deliverables: 'Source Code Repository\nDeployment Script & Guide\n3 Months Free Maintenance',
    status: 'Active',
    featured: true,
  },
  {
    title: 'SaaS & ERP Development',
    subtitle: 'Enterprise Solutions',
    description: 'Develop robust SaaS platforms and comprehensive ERP solutions tailored to streamline operations and drive enterprise growth.',
    price: 'Starts at ₹89,999',
    pricingType: 'Fixed',
    iconType: 'Server',
    link: '/portfolio',
    features: 'Multi-tenant Architecture\nRole-based Access Control\nAdvanced Analytics Dashboard',
    deliverables: 'Complete SaaS Product\nAPI Documentation\nCloud Setup & CI/CD Pipeline',
    status: 'Active',
    featured: true,
  },
  {
    title: 'AI Automation & Integration',
    subtitle: 'Intelligent Workflows',
    description: 'Integrate intelligent automation workflows, AI features, and APIs to enhance productivity, efficiency, and business intelligence.',
    price: 'Starts at ₹39,999',
    pricingType: 'Fixed',
    iconType: 'Cpu',
    link: '/portfolio',
    features: 'OpenAI / Claude API Integration\nAutomated Customer Support Bots\nCustom LLM Fine-tuning',
    deliverables: 'Automated Pipelines\nIntegration Scripts\nUsage Metrics Dashboard',
    status: 'Active',
    featured: true,
  },
  {
    title: 'Performance Marketing & SMM',
    subtitle: 'ROI-Focused Growth',
    description: 'Drive visibility and conversions with ROI-focused marketing strategies, paid campaigns, and engaging social media management.',
    price: '₹29,999 / month',
    pricingType: 'Custom',
    iconType: 'Layout',
    link: '/portfolio',
    features: 'Paid Ad Campaigns (Meta/Google)\nContent Strategy & Scheduling\nConversion Rate Optimization',
    deliverables: 'Monthly Analytics Report\nAd Creatives & Copy\nGrowth Roadmap',
    status: 'Active',
    featured: false,
  },
  {
    title: 'UI/UX & Graphic Designing',
    subtitle: 'User-Centric Visuals',
    description: 'Craft stunning, user-centric interfaces and captivating brand visuals that leave a lasting impression and improve user experience.',
    price: 'Starts at ₹24,999',
    pricingType: 'Fixed',
    iconType: 'Layout',
    link: '/portfolio',
    features: 'Figma Design Systems\nInteractive Prototypes\nBrand Identity Guidelines',
    deliverables: 'Figma Source Files\nDesign Assets Package\nUI Component Library',
    status: 'Active',
    featured: false,
  },
  {
    title: 'CI/CD & DevOps Services',
    subtitle: 'Secure Cloud Infrastructure',
    description: 'Set up secure, automated cloud infrastructure, CI/CD pipelines, and robust deployment systems to accelerate software delivery.',
    price: 'Starts at ₹34,999',
    pricingType: 'Fixed',
    iconType: 'Shield',
    link: '/portfolio',
    features: 'Docker & Kubernetes Setup\nGitHub Actions CI/CD\nNginx & SSL Configuration',
    deliverables: 'Infrastructure as Code\nAutomated Deployment Workflows\nSecurity Hardening Report',
    status: 'Active',
    featured: false,
  },
  {
    title: 'Staff Augmentation',
    subtitle: 'Top-Tier Tech Talent',
    description: "Scale your team with top-tier tech talent and dedicated professionals tailored to meet your project's specific needs and deadlines.",
    price: '$45 / hour',
    pricingType: 'Hourly',
    iconType: 'Users',
    link: '/portfolio',
    features: 'Pre-vetted Senior Engineers\nFlexible Part-time/Full-time Hiring\nDirect Team Integration',
    deliverables: 'Dedicated Developer\nWeekly Progress Reports\nDirect Communication Channel',
    status: 'Active',
    featured: false,
  },
];

export async function seedServices() {
  try {
    await Service.deleteMany({});
    await Service.insertMany(initialServices);
    console.log('Database successfully refreshed and seeded with real services.');
  } catch (error) {
    console.error('Error seeding services:', error.message);
  }
}

if (process.argv[1] === import.meta.filename) {
  connectDB().then(async () => {
    await seedServices();
    process.exit(0);
  });
}