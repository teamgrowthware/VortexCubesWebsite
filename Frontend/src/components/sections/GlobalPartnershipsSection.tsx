"use client";

import { useRef, useState } from "react";
import { useLightweight } from "../three/useWebGLReady";
import dynamic from "next/dynamic";
import { useInView, AnimatePresence, motion } from "motion/react";
import { Globe2, Clock3, MapPin } from "lucide-react";
import { GLOBAL_MARKETS, SITE } from "@/content/site";
import { cn } from "@/lib/utils";
import { GlobeFallback } from "@/components/three/Fallbacks";

const GlobalArcGlobe = dynamic(() => import("@/components/three/GlobalArcGlobe"), {
  ssr: false,
  loading: () => <GlobeFallback activeMarket={GLOBAL_MARKETS[0]} />,
});

export function GlobalPartnershipsSection() {
  const light = useLightweight();
  const globe = useRef<HTMLDivElement>(null);
  const near = useInView(globe, { once: true, margin: "400px" });
  const [selectedCode, setSelectedCode] = useState(GLOBAL_MARKETS[0].code);
  const active =
    GLOBAL_MARKETS.find((m) => m.code === selectedCode) ?? GLOBAL_MARKETS[0];

  return (
    <section
      id="global-partnerships"
      className="relative overflow-hidden border-t border-white/8 bg-obsidian py-24 text-white sm:py-32"
    >
      <div className="bg-arch-grid-dark pointer-events-none absolute inset-0 opacity-50" />
      <div className="relative mx-auto max-w-[1280px] px-6 sm:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial narrative & interactive market selector */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-display text-4xl font-semibold leading-[1.06] tracking-[-0.035em] text-white sm:text-5xl">
              {SITE.globalHeadline}
            </h2>
            <p className="text-base font-medium text-vortex-soft sm:text-lg">
              {SITE.positioning}
            </p>
            <p className="max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              Headquartered in Indore, India, Vortexcubes collaborates seamlessly
              with founders, SMEs, enterprises, and agencies across six key markets
              through remote international partnerships—never overstated, always
              accountable.
            </p>

            {/* Interactive country pills */}
            <div
              role="tablist"
              aria-label="Global client partnership markets"
              className="flex flex-wrap gap-2 pt-2"
            >
              {GLOBAL_MARKETS.map((m) => {
                const isActive = m.code === active.code;
                return (
                  <button
                    key={m.code}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCode(m.code)}
                    onMouseEnter={() => setSelectedCode(m.code)}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-all duration-200 cursor-pointer",
                      isActive
                        ? "border-vortex bg-vortex/16 text-white shadow-[0_0_24px_rgba(255,116,31,0.22)]"
                        : "border-white/12 bg-white/[0.03] text-zinc-300 hover:border-white/28 hover:text-white"
                    )}
                  >
                    <span className="text-sm">{m.flag}</span>
                    <span>{m.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Active corridor card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={active.code}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
                className="rounded-2xl border border-white/10 bg-graphite/80 p-5 backdrop-blur-md"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/8">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{active.flag}</span>
                    <span className="font-display text-base font-semibold text-white">
                      {active.name}
                    </span>
                    <span className="rounded-full bg-vortex/14 px-2 py-0.5 font-mono text-[10px] text-vortex-soft">
                      {active.hubLabel}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
                    <Clock3 className="h-3.5 w-3.5 text-vortex" />
                    {active.timezoneOverlap}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  {active.partnershipNote}
                </p>
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {active.focusAreas.map((f) => (
                    <span
                      key={f}
                      className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-zinc-300"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Verified company stats stack */}
            <div className="grid grid-cols-2 gap-6 border-t border-white/10 pt-6">
              {SITE.verifiedStats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-4xl font-semibold tabular-nums text-white sm:text-5xl">
                    {stat.value.replace("+", "")}
                    <span className="text-vortex">+</span>
                  </p>
                  <p className="mt-1 text-sm font-medium text-zinc-200">{stat.label}</p>
                  <p className="mt-0.5 text-xs text-zinc-500">{stat.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right interactive 3D Dotted Globe */}
          <div ref={globe} className="relative lg:col-span-6">
            <div className="relative rounded-3xl border border-white/10 bg-gradient-to-b from-graphite/50 to-obsidian p-4 sm:p-6">
              <div className="mb-2 flex items-center justify-between text-[11px] font-mono text-zinc-500">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3 w-3 text-vortex" />
                  {SITE.address.coordinates} · INDORE HQ
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Globe2 className="h-3 w-3 text-vortex" />
                  Drag to rotate
                </span>
              </div>
              {light || !near ? <GlobeFallback activeMarket={active} /> : <GlobalArcGlobe activeMarket={active} />}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

