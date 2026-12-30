import { z } from "zod";

export const PROJECT_TYPES = [
  "Custom Software / SaaS Product",
  "Web Application / Corporate Website",
  "Mobile App (iOS / Android / Cross-Platform)",
  "AI Solutions, Chatbots & Automation",
  "ERP / CRM / HRMS / Odoo",
  "E-commerce (Shopify / WooCommerce / Custom)",
  "UI/UX Design & Brand Identity",
  "Cloud & DevOps",
  "Digital Growth (SEO, Meta & Google Ads, Reels)",
  "White-Label / Dedicated Team / Hiring",
] as const;

export const BUDGET_RANGES = [
  "Under $5,000 / ₹4L",
  "$5,000 – $15,000 / ₹4L – ₹12L",
  "$15,000 – $35,000 / ₹12L – ₹30L",
  "$35,000 – $75,000+ / ₹30L+",
  "Flexible / Monthly Retainer",
] as const;

export const ENGAGEMENT_MODELS = [
  "Fixed-Scope Project / MVP",
  "Dedicated Monthly Team / Pod",
  "White-Label Agency Partnership",
  "Staff Augmentation / Bench",
  "Permanent Hiring Support",
  "Discovery / Technical Consultation",
] as const;

export const inquirySchema = z.object({
  name: z
    .string()
    .trim()
    .max(120)
    .regex(/^[^\r\n]+$/)
    .min(2, "Please enter your full name."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid work email address.")
    .max(160),
  phone: z.string().trim().max(40).optional(),
  company: z.string().trim().max(120).optional(),
  projectType: z
    .string()
    .trim()
    .max(120)
    .regex(/^[^\r\n]+$/)
    .min(2, "Please select a project type."),
  budgetRange: z
    .string()
    .trim()
    .max(120)
    .regex(/^[^\r\n]+$/)
    .min(2, "Please select an estimated budget range."),
  engagementModel: z
    .string()
    .trim()
    .max(120)
    .regex(/^[^\r\n]+$/)
    .min(2, "Please select a preferred engagement model."),
  description: z
    .string()
    .trim()
    .min(20, "Please share at least 20 characters about your project or goal.")
    .max(4000),
  // Honeypot spam field (must remain empty)
  website: z.string().max(0).optional(),
});

export type InquiryInput = z.infer<typeof inquirySchema>;
