"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { TECH_DOMAINS } from "@/content/technologies";
import { TechIcon } from "@/components/ui/TechIcon";
import { cn } from "@/lib/utils";

const INNER_ORBIT = [
  "React.js",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Python",
  "OpenAI",
];

const OUTER_ORBIT = [
  "Claude",
  "PostgreSQL",
  "AWS",
  "Docker",
  "Kubernetes",
  "Flutter",
  "Figma",
  "Shopify",
  "Tailwind CSS",
  "Vercel",
];

export function TechEcosystemSection({ expanded = false }: { expanded?: boolean }) {
  const [domainId, setDomainId] = useState("all");
  const [selectedTech, setSelectedTech] = useState("Next.js");

  const allUnique = Array.from(
    new Map(
      TECH_DOMAINS.flatMap((d) =>
        d.items.map((item) => [item.name, { ...item, domainId: d.id, domainLabel: d.label }])
      )
    ).values()
  );

  const visibleItems =
    domainId === "all"
      ? allUnique
      : TECH_DOMAINS.find((d) => d.id === domainId)?.items.map((item) => ({
          ...item,
          domainId,
          domainLabel: TECH_DOMAINS.find((d) => d.id === domainId)?.label ?? "",
        })) ?? [];

  const selectedObj = allUnique.find((n) => n.name === selectedTech);
  const connectedSet = new Set(selectedObj?.connectsTo ?? []);

  return (
    <section className="relative overflow-hidden bg-obsidian py-20 text-white sm:py-28">
      <div className="bg-arch-grid-dark pointer-events-none absolute inset-0 opacity-50" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[560px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,116,31,0.12)_0%,transparent_65%)] blur-2xl"
      />

      <div className="relative mx-auto max-w-[1280px] px-6 sm:px-10">
        {/* Top split: compact heading + Animated Orbital Technology Hub */}
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <span className="font-mono-label text-vortex">
              [ 07 / Technology Hub ]
            </span>
            <h2 className="font-display text-4xl font-semibold leading-[1.04] tracking-[-0.035em] text-white sm:text-5xl">
              One connected stack. Every modern layer.
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-zinc-400">
              Click any icon on the hub or filter by domain to inspect how our
              technologies work together.
            </p>

            {/* Active selected node pill */}
            {selectedObj && (
              <div className="rounded-2xl border border-vortex/30 bg-graphite/90 p-4 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-obsidian">
                    <TechIcon name={selectedObj.name} className="h-6 w-6" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-base font-semibold text-white">
                      {selectedObj.name}
                    </p>
                    <p className="text-xs text-zinc-400">{selectedObj.role}</p>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-white/8 pt-3">
                  <span className="mr-1 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Links:
                  </span>
                  {selectedObj.connectsTo.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setSelectedTech(c)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-zinc-200 transition-colors hover:border-vortex cursor-pointer"
                    >
                      <TechIcon name={c} className="h-3.5 w-3.5" />
                      <span>{c}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Animated Radial Orbital Icon Hub */}
          <div className="relative flex h-[310px] items-center justify-center sm:h-[460px] lg:col-span-7 overflow-hidden">
            <div className="relative h-[240px] w-[240px] sm:h-[400px] sm:w-[400px]">
              {/* Glow aura */}
              <div className="absolute inset-0 m-auto h-44 w-44 rounded-full bg-vortex/22 blur-[70px]" />

              {/* Static guide rings */}
              <div className="absolute inset-0 rounded-full border border-dashed border-white/10" />
              <div className="absolute inset-[16%] rounded-full border border-white/10" />
              <div className="absolute inset-[34%] rounded-full border border-vortex/25" />

              {/* Central VC Core Hub */}
              <div className="absolute left-1/2 top-1/2 z-20 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-2xl border border-vortex/50 bg-graphite shadow-[0_0_50px_rgba(255,116,31,0.38)] sm:h-24 sm:w-24">
                <span className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  <span className="text-vortex">V</span>C
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-400">
                  HUB
                </span>
              </div>

              {/* Inner Rotating Orbit Ring */}
              <div className="animate-vc-orbit absolute inset-[16%]">
                {INNER_ORBIT.map((name, i) => {
                  const angle = (i / INNER_ORBIT.length) * Math.PI * 2;
                  const x = (50 + 50 * Math.cos(angle)).toFixed(2);
                  const y = (50 + 50 * Math.sin(angle)).toFixed(2);
                  const active = selectedTech === name;
                  return (
                    <button
                      key={name}
                      type="button"
                      onClick={() => setSelectedTech(name)}
                      title={name}
                      style={{ left: `${x}%`, top: `${y}%` }}
                      className={cn(
                        "absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                      )}
                    >
                      <span
                        className={cn(
                          "animate-vc-orbit-reverse flex h-11 w-11 items-center justify-center rounded-xl border bg-graphite/95 shadow-lg backdrop-blur-md transition-all sm:h-12 sm:w-12",
                          active
                            ? "border-vortex scale-110 shadow-[0_0_24px_rgba(255,116,31,0.5)]"
                            : "border-white/14 hover:border-vortex/70"
                        )}
                      >
                        <TechIcon name={name} className="h-5 w-5 sm:h-6 sm:w-6" />
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Outer Slow Reverse Orbit Ring */}
              <div className="animate-vc-orbit-reverse absolute inset-0">
                {OUTER_ORBIT.map((name, i) => {
                  const angle = (i / OUTER_ORBIT.length) * Math.PI * 2;
                  const x = (50 + 50 * Math.cos(angle)).toFixed(2);
                  const y = (50 + 50 * Math.sin(angle)).toFixed(2);
                  const active = selectedTech === name;
                  return (
                    <button
                      key={name}
                      type="button"
                      onClick={() => setSelectedTech(name)}
                      title={name}
                      style={{ left: `${x}%`, top: `${y}%` }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                    >
                      <span
                        className={cn(
                          "animate-vc-orbit flex h-9 w-9 items-center justify-center rounded-xl border bg-obsidian/95 shadow-md backdrop-blur-md transition-all sm:h-11 sm:w-11",
                          active
                            ? "border-vortex scale-110 shadow-[0_0_20px_rgba(255,116,31,0.45)]"
                            : "border-white/12 hover:border-vortex/60"
                        )}
                      >
                        <TechIcon name={name} className="h-4 w-4 sm:h-5 sm:w-5" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Domain Filter Chips */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setDomainId("all")}
            className={cn(
              "rounded-full border px-4 py-1.5 text-xs font-medium transition-all cursor-pointer",
              domainId === "all"
                ? "border-vortex bg-vortex text-white"
                : "border-white/12 bg-graphite text-zinc-300 hover:border-white/30"
            )}
          >
            All ({allUnique.length})
          </button>
          {TECH_DOMAINS.map((d) => {
            const active = domainId === d.id;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => setDomainId(d.id)}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-xs font-medium transition-all cursor-pointer",
                  active
                    ? "border-vortex bg-vortex text-white"
                    : "border-white/12 bg-graphite text-zinc-300 hover:border-white/30"
                )}
              >
                {d.label}
              </button>
            );
          })}
        </div>

        {/* Real-Icon Grid Hub — symmetrical 5x10 desktop = 50 technologies, zero orphans! */}
        <motion.div
          layout
          className={cn(
            "mt-8 grid gap-3",
            expanded
              ? "grid-cols-2 sm:grid-cols-5 lg:grid-cols-10"
              : "grid-cols-2 sm:grid-cols-5 lg:grid-cols-10"
          )}
        >
          <AnimatePresence mode="popLayout">
            {visibleItems.map((tech) => {
              const isSelected = tech.name === selectedTech;
              const isConnected = connectedSet.has(tech.name);
              return (
                <motion.button
                  key={`${domainId}-${tech.name}`}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.2 }}
                  type="button"
                  onClick={() => setSelectedTech(tech.name)}
                  onMouseEnter={() => setSelectedTech(tech.name)}
                  className={cn(
                    "group flex flex-col items-center justify-center gap-2.5 rounded-2xl border p-4 text-center transition-all cursor-pointer",
                    isSelected
                      ? "border-vortex bg-vortex/14 shadow-[0_0_24px_rgba(255,116,31,0.2)]"
                      : isConnected
                        ? "border-vortex/40 bg-white/[0.06]"
                        : "border-white/8 bg-graphite/75 hover:border-white/25 hover:bg-graphite-elevated"
                  )}
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-obsidian transition-transform group-hover:scale-110">
                    <TechIcon name={tech.name} className="h-6 w-6" />
                  </span>
                  <span className="text-xs font-medium text-zinc-200 leading-tight">
                    {tech.name}
                  </span>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
