"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Quote, ShieldCheck } from "lucide-react";
import { TESTIMONIALS } from "@/content/testimonials";

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);

  if (TESTIMONIALS.length > 0) {
    const active = TESTIMONIALS[index % TESTIMONIALS.length];
    const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);
    const prev = () => setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

    return (
      <section className="relative bg-obsidian py-20 text-white sm:py-24">
        <div className="mx-auto max-w-[960px] px-6 sm:px-10">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <span className="font-mono-label text-vortex">[ 12 / Testimonials ]</span>
              <h2 className="mt-2 font-display text-3xl font-semibold text-white sm:text-4xl">
                Client Voices
              </h2>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-graphite text-white hover:border-vortex cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-graphite text-white hover:border-vortex cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.figure
              key={active.id}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.26 }}
              className="rounded-3xl border border-white/10 bg-graphite/80 p-8 sm:p-10"
            >
              <Quote className="h-8 w-8 text-vortex/70" />
              <blockquote className="mt-5 font-display text-xl leading-relaxed text-white sm:text-2xl">
                &ldquo;{active.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                <div>
                  <p className="font-display text-base font-semibold text-white">
                    {active.clientName}
                  </p>
                  <p className="text-xs text-zinc-400">
                    {active.designation} · {active.company}
                  </p>
                </div>
                <div className="flex gap-1.5">
                  {TESTIMONIALS.map((t, i) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setIndex(i)}
                      aria-label={`View testimonial ${i + 1}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        i === index ? "w-6 bg-vortex" : "w-2 bg-white/25"
                      }`}
                    />
                  ))}
                </div>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
      </section>
    );
  }

  return (
    <section className="relative bg-obsidian py-16 text-white sm:py-20">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10">
        <div className="flex flex-col items-start justify-between gap-5 rounded-3xl border border-white/10 bg-graphite/75 p-7 sm:flex-row sm:items-center sm:p-9">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-vortex-soft">
              <ShieldCheck className="h-4 w-4" />
              Selected projects
            </span>
            <h2 className="font-display text-2xl font-semibold text-white">
              Explore our client work.
            </h2>
            <p className="text-sm text-zinc-400">
              See the design decisions and technology behind each project.
            </p>
          </div>
          <Link
            href="/work"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/14 bg-obsidian px-5 py-2.5 text-sm font-medium text-white hover:border-vortex hover:text-vortex"
          >
            View projects
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
