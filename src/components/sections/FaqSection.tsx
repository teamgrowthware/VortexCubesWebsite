"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { FAQS, type FaqItem } from "@/content/faqs";
import { cn } from "@/lib/utils";

export function FaqSection({ items = FAQS }: { items?: FaqItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="relative bg-obsidian py-20 text-white sm:py-24">
      <div className="mx-auto max-w-[960px] px-6 sm:px-10">
        <div className="mb-10 space-y-2 text-center">
          <span className="font-mono-label text-vortex">[ 14 / FAQ ]</span>
          <h2 className="font-display text-4xl font-semibold tracking-[-0.035em] text-white sm:text-5xl">
            Quick answers.
          </h2>
        </div>

        <div className="divide-y divide-white/10 rounded-3xl border border-white/10 bg-graphite/75 px-6 sm:px-8">
          {items.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-display text-base font-semibold text-white sm:text-lg">
                    {item.q}
                  </span>
                  <span
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-white transition-transform duration-200",
                      isOpen && "rotate-45 border-vortex bg-vortex text-white"
                    )}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 pr-10 text-sm leading-relaxed text-zinc-400">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
