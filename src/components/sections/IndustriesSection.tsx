"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { INDUSTRIES } from "@/content/industries";
import { cn } from "@/lib/utils";

export function IndustriesSection() {
  const [selectedId, setSelectedId] = useState(INDUSTRIES[8].id);
  const active = INDUSTRIES.find((i) => i.id === selectedId) ?? INDUSTRIES[0];

  return (
    <section className="relative bg-obsidian py-20 text-white sm:py-28">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10">
        <div className="flex flex-col justify-between gap-4 pb-10 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono-label text-vortex">
              [ 08 / Industries ]
            </span>
            <h2 className="mt-2 font-display text-4xl font-semibold tracking-[-0.035em] text-white sm:text-5xl">
              Built for 12 sectors.
            </h2>
          </div>
          <Link
            href="/industries"
            className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/14 bg-graphite px-4 py-2 text-xs font-medium text-zinc-200 hover:border-vortex hover:text-vortex"
          >
            All 12 Industries
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:col-span-7">
            {INDUSTRIES.map((ind) => {
              const isActive = ind.id === active.id;
              return (
                <button
                  key={ind.id}
                  type="button"
                  onClick={() => setSelectedId(ind.id)}
                  onMouseEnter={() => setSelectedId(ind.id)}
                  className={cn(
                    "flex flex-col justify-between rounded-2xl border p-4 text-left transition-all cursor-pointer",
                    isActive
                      ? "border-vortex bg-vortex/14 text-white shadow-[0_0_24px_rgba(255,116,31,0.16)]"
                      : "border-white/10 bg-graphite/75 text-zinc-200 hover:border-white/25"
                  )}
                >
                  <span
                    className={cn(
                      "font-mono text-[10px]",
                      isActive ? "text-vortex" : "text-zinc-500"
                    )}
                  >
                    {ind.index}
                  </span>
                  <span className="mt-4 font-display text-sm font-semibold sm:text-base">
                    {ind.name}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-graphite/85 p-7"
              >
                <div>
                  <p className="font-mono-label text-vortex">
                    {active.index} · {active.name}
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-white">
                    {active.headline}
                  </h3>
                  <ul className="mt-5 space-y-2.5">
                    {active.solutions.map((sol) => (
                      <li key={sol} className="flex items-start gap-2 text-sm text-zinc-300">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-vortex" />
                        <span>{sol}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/contact"
                  className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-vortex px-5 py-2.5 text-sm font-semibold text-white hover:bg-vortex-hover"
                >
                  Build for {active.name}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
