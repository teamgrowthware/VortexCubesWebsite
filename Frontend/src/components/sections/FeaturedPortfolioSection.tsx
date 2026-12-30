"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
} from "@/content/projects";
import { DeviceMockupFrame } from "@/components/portfolio/DeviceMockupFrame";
import { cn } from "@/lib/utils";

export function FeaturedPortfolioSection({
  showAll = false,
}: {
  showAll?: boolean;
}) {
  const [category, setCategory] = useState<ProjectCategory>("All");

  const baseList = showAll ? PROJECTS : PROJECTS.filter((p) => p.featured);
  const visibleProjects =
    category === "All"
      ? baseList
      : PROJECTS.filter((p) => p.category === category);

  const tabs = PROJECT_CATEGORIES.filter((c) => c !== "Digital Growth");

  return (
    <section className="relative bg-obsidian py-20 text-white sm:py-28">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10">
        <div className="flex flex-col justify-between gap-6 pb-10 lg:flex-row lg:items-end">
          <div className="space-y-2">
            <h2 className="font-display text-4xl font-semibold tracking-[-0.035em] text-white sm:text-5xl">
              Project case studies
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const active = category === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(tab)}
                  className={cn(
                    "relative rounded-full border px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer sm:text-sm",
                    active
                      ? "border-vortex text-black"
                      : "border-white/12 bg-graphite text-zinc-300 hover:border-white/30"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId={showAll ? "work-filter-pill" : "home-work-filter-pill"}
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-0 rounded-full bg-vortex"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Visual-First Dark Glass Mockup Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, idx) => (
            <motion.article
              key={project.slug}
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-graphite/80 p-3 transition-all duration-300 hover:-translate-y-1 hover:border-vortex/50 hover:shadow-[0_24px_60px_rgba(0,0,0,0.5)]"
            >
              <Link href={`/work/${project.slug}`} className="block">
                <DeviceMockupFrame project={project} />
              </Link>

              <div className="flex items-center justify-between gap-3 px-2.5 pb-2 pt-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2 w-2 rounded-full shrink-0"
                      style={{ backgroundColor: project.accentHex }}
                    />
                    <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="mt-1 truncate font-display text-lg font-semibold text-white group-hover:text-vortex transition-colors">
                    <Link href={`/work/${project.slug}`}>{project.title}</Link>
                  </h3>
                </div>
                <Link
                  href={`/work/${project.slug}`}
                  aria-label={`View ${project.title}`}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/12 bg-obsidian text-white transition-all group-hover:border-vortex group-hover:bg-vortex"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="mx-2.5 mt-2 flex items-center justify-between gap-2 border-t border-white/10 py-3 text-sm">
                <Link className="text-vortex-soft hover:underline" href={`/work/${project.slug}`}>Explore screens</Link>
                {project.liveUrl && <a target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-zinc-200 hover:text-vortex" href={project.liveUrl}>Live site <ArrowUpRight size={15}/></a>}
              </div>
            </motion.article>
          ))}
        </div>

        {!showAll && (
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-white/10 bg-graphite/70 px-6 py-5">
            <p className="font-display text-lg font-semibold text-white">
              Have a similar idea? <span className="text-vortex">Let&apos;s build it.</span>
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/work"
                className="inline-flex items-center gap-2 rounded-full bg-vortex px-5 py-2.5 text-sm font-semibold text-white hover:bg-vortex-hover"
              >
                Explore All {PROJECTS.length} Projects
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/14 px-5 py-2.5 text-sm font-medium text-zinc-200 hover:border-white/30"
              >
                Start a Project
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
