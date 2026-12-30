"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Cloud,
  Code2,
  Globe,
  Layers,
  Palette,
  Smartphone,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import { SERVICES, type ServiceItem } from "@/content/services";
import { TechIcon } from "@/components/ui/TechIcon";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<ServiceItem["icon"], React.ComponentType<{ className?: string }>> = {
  code: Code2,
  sparkles: Sparkles,
  globe: Globe,
  smartphone: Smartphone,
  layers: Layers,
  palette: Palette,
  cloud: Cloud,
  trending: TrendingUp,
  users: Users,
};

const VISUAL_MAP: Record<string, { src: string; alt: string; badge: string }> = {
  "software-product-engineering": {
    src: "/visuals/service-saas.jpg",
    alt: "Custom SaaS & software dashboard showcase",
    badge: "SaaS & Product UI",
  },
  "ai-emerging-technologies": {
    src: "/visuals/service-ai.jpg",
    alt: "AI agents and automation workflow architecture",
    badge: "AI Agents & RAG",
  },
  "web-ecommerce": {
    src: "/projects/levy-main.webp",
    alt: "Levy Electric Scooters real e-commerce storefront mockup",
    badge: "Real Client Build · E-commerce",
  },
  "mobile-applications": {
    src: "/visuals/service-mobile.jpg",
    alt: "Dual frameless mobile app UI showcase",
    badge: "iOS & Android UI",
  },
  "enterprise-solutions": {
    src: "/visuals/service-erp.jpg",
    alt: "Enterprise ERP and CRM dark dashboard showcase",
    badge: "ERP · CRM · HRMS",
  },
  "ui-ux-creative-design": {
    src: "/visuals/service-design.jpg",
    alt: "UI/UX design system and brand studio workspace",
    badge: "Design Systems",
  },
  "cloud-devops": {
    src: "/visuals/service-cloud.jpg",
    alt: "Cloud infrastructure and Docker/Kubernetes glass cluster",
    badge: "Cloud & DevOps",
  },
  "digital-growth": {
    src: "/visuals/service-growth.jpg",
    alt: "Performance analytics & digital growth dashboard",
    badge: "Ads · SEO · Reels",
  },
  "staffing-hiring-solutions": {
    src: "/visuals/service-erp.jpg",
    alt: "Dedicated teams and hiring pipeline showcase",
    badge: "Pods & Hiring",
  },
};

export function ServicesEcosystemSection() {
  const [activeSlug, setActiveSlug] = useState(SERVICES[0].slug);
  const active = SERVICES.find((s) => s.slug === activeSlug) ?? SERVICES[0];
  const ActiveIcon = ICON_MAP[active.icon];
  const visual = VISUAL_MAP[active.slug] ?? VISUAL_MAP["software-product-engineering"];

  return (
    <section className="relative bg-obsidian py-20 text-white sm:py-28">
      <div className="bg-arch-grid-dark pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-[1280px] px-6 sm:px-10">
        <div className="flex flex-col justify-between gap-4 pb-8 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono-label text-vortex">
              [ 04 / Capabilities ]
            </span>
            <h2 className="mt-2 font-display text-4xl font-semibold tracking-[-0.035em] text-white sm:text-5xl">
              Built end-to-end.
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/14 bg-graphite px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-vortex hover:text-vortex"
          >
            All 9 Services
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Clean visual service pills */}
        <div className="flex flex-wrap gap-2 pb-7">
          {SERVICES.map((svc) => {
            const Icon = ICON_MAP[svc.icon];
            const isActive = svc.slug === active.slug;
            return (
              <button
                key={svc.slug}
                type="button"
                onClick={() => setActiveSlug(svc.slug)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all cursor-pointer",
                  isActive
                    ? "border-vortex bg-vortex text-white shadow-[0_6px_24px_rgba(255,116,31,0.34)]"
                    : "border-white/10 bg-graphite text-zinc-300 hover:border-white/25 hover:text-white"
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{svc.shortTitle}</span>
              </button>
            );
          })}
        </div>

        {/* Visual-First Stage: Huge dark-mode product mockup on right, tight copy on left */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.slug}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="grid items-center gap-8 overflow-hidden rounded-3xl border border-white/10 bg-graphite/75 p-5 sm:p-8 lg:grid-cols-12"
          >
            {/* Compact scannable left column */}
            <div className="space-y-5 lg:col-span-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-vortex/16 text-vortex">
                  <ActiveIcon className="h-5 w-5" />
                </span>
                <span className="font-mono-label text-zinc-400">
                  {active.index} · {active.eyebrow}
                </span>
              </div>

              <h3 className="font-display text-3xl font-semibold tracking-[-0.03em] text-white">
                {active.title}
              </h3>

              <p className="text-sm font-medium leading-relaxed text-zinc-300 sm:text-base">
                {active.businessOutcome}
              </p>

              {/* Short visual chips instead of bullet walls */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {active.capabilities.slice(0, 6).map((c) => (
                  <span
                    key={c}
                    className="rounded-lg border border-white/10 bg-obsidian/70 px-2.5 py-1.5 text-[11px] font-medium text-zinc-300"
                  >
                    {c}
                  </span>
                ))}
              </div>

              {/* Real tech icons */}
              <div className="flex flex-wrap items-center gap-2 border-t border-white/8 pt-4">
                {active.recommendedStack.slice(0, 6).map((t) => (
                  <span
                    key={t}
                    title={t}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-obsidian"
                  >
                    <TechIcon name={t} className="h-4 w-4" />
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href={`/services/${active.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-vortex px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-vortex-hover"
                >
                  Explore Service
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/14 px-5 py-2.5 text-sm font-medium text-zinc-200 hover:border-white/30"
                >
                  Get Scope
                </Link>
              </div>
            </div>

            {/* Huge bespoke visual mockup frame */}
            <div className="relative lg:col-span-7">
              <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-obsidian shadow-[0_24px_70px_rgba(0,0,0,0.55)]">
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <Image
                    src={visual.src}
                    alt={visual.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 720px"
                    className={cn(
                      "transition-transform duration-500 hover:scale-[1.03]",
                      active.slug === "web-ecommerce"
                        ? "object-cover object-top"
                        : "object-cover object-center"
                    )}
                  />
                </div>
                <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-obsidian/80 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-200 backdrop-blur-md">
                  {visual.badge}
                </span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
