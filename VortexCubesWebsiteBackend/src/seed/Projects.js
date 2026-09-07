import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Project from '../models/Project.js';

dotenv.config();

const DUMMY_PROJECTS = [
  {
    name: 'VortexCart',
    client: 'Internal Project',
    status: 'Completed',
    progress: 100,
    description: 'AI-powered ecommerce platform with smart recommendations and neural search.',
    details: 'VortexCart is a full-featured ecommerce platform powered by AI-driven product recommendations and neural search capabilities. Built on Node.js, it delivers personalized shopping experiences with real-time inventory management and intelligent customer insights.',
    image: '/Neonspark_files/vortexCart.png',
    technologies: 'Ecommerce, AI, Node.js',
    featured: true,
  },
  {
    name: 'Lumina Marketplace',
    client: 'Lumina Global',
    status: 'Completed',
    progress: 100,
    description: 'High-scale multi-vendor platform for luxury sustainable goods.',
    details: 'Lumina Marketplace is a high-scale multi-vendor platform connecting luxury sustainable brands with conscious consumers. Built with React and AWS, it features vendor dashboards, escrow payments, and carbon footprint tracking.',
    image: '/Neonspark_files/LuminaMarketplace.png',
    technologies: 'Ecommerce, React, AWS',
    featured: true,
  },
  {
    name: 'Zenith D2C',
    client: 'Zenith Electronics',
    status: 'Completed',
    progress: 100,
    description: 'Premium direct-to-consumer store for high-end lifestyle electronics.',
    details: 'Zenith D2C is a premium direct-to-consumer storefront for high-end lifestyle electronics. Leveraging Next.js and Stripe, it provides a seamless shopping experience with custom product configurators, subscription management, and real-time order tracking.',
    image: '/Neonspark_files/ZenithD2C.png',
    projectLink: 'https://zenithd2c.example.com',
    technologies: 'Ecommerce, Next.js, Stripe',
    featured: true,
  },
  {
    name: 'Samriddhi',
    client: 'Agro Tech Solutions',
    status: 'Completed',
    progress: 100,
    description: 'Agricultural product registration and online inventory management.',
    details: 'Samriddhi is an agricultural technology platform for product registration, inventory management, and supply chain tracking. Built with Python and PostgreSQL, it helps farmers and distributors manage stock levels, certifications, and order fulfillment.',
    image: '/Neonspark_files/Samriddhi.png',
    technologies: 'Agro Tech, Python, PostgreSQL',
    featured: false,
  },
  {
    name: 'Chartmind',
    client: 'FinTech Capital',
    status: 'Completed',
    progress: 100,
    description: 'AI-powered analytics and data visualization for financial markets.',
    details: 'Chartmind is an AI-powered analytics platform delivering real-time data visualization for financial markets. Using D3.js for interactive charts and Python-based ML models for predictive insights, it helps traders and analysts make data-driven decisions.',
    image: '/Neonspark_files/chartmindai.png',
    projectLink: 'https://chartmind.example.com',
    technologies: 'AI / Analytics, D3.js, FinTech',
    featured: true,
  },
  {
    name: 'ConsultAdmin',
    client: 'Consult Corp',
    status: 'Completed',
    progress: 100,
    description: 'Comprehensive administrative platform for business management.',
    details: 'ConsultAdmin is a comprehensive SaaS platform for business management and administrative workflows. Built with TypeScript and modern dashboard architecture, it streamlines client management, project tracking, invoicing, and team collaboration.',
    image: '/Neonspark_files/consultAdmin.png',
    technologies: 'SaaS / Enterprise, TypeScript, Dashboard',
    featured: false,
  },
  {
    name: 'Night Club',
    client: 'Nightlife Entertainment',
    status: 'Completed',
    progress: 100,
    description: 'Premium nightlife booking and event management platform.',
    details: 'Night Club is a premium nightlife booking platform featuring real-time table reservations, event ticketing, and guest list management. Built with real-time technologies, it offers venue owners a complete solution for event promotion and crowd management.',
    image: '/Neonspark_files/nightclub.png',
    technologies: 'Media / Creative Tech, Booking, Real-time',
    featured: false,
  },
  {
    name: 'Velocity',
    client: 'Velocity Training Institute',
    status: 'Completed',
    progress: 100,
    description: 'Complete corporate training center website with Student Portal.',
    details: 'Velocity is a complete corporate training center platform featuring a student portal, course management, and progress tracking. Built with React, it enables organizations to create, distribute, and track training programs with detailed analytics and reporting.',
    image: '/Neonspark_files/velocity.png',
    projectLink: 'https://velocity.example.com',
    technologies: 'EdTech, LMS, React',
    featured: true,
  },
];

async function seedProjects() {
  try {
    const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI;
    if (!mongoUri) {
      throw new Error('MONGODB_URI is not defined in .env');
    }

    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB successfully.');

    for (const project of DUMMY_PROJECTS) {
      const exists = await Project.findOne({ name: project.name });
      if (!exists) {
        await Project.create(project);
        console.log(`✓ Inserted: ${project.name}`);
      } else {
        console.log(`- Skipped (already exists): ${project.name}`);
      }
    }

    console.log('Project seeding completed!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding projects:', error);
    process.exit(1);
  }
}

seedProjects();