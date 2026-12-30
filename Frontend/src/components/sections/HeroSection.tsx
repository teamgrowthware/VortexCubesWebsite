"use client";

import { useLightweight } from "../three/useWebGLReady";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowDown, ArrowRight, Code2, Cpu, Layers } from "lucide-react";
import { GLOBAL_MARKETS, SITE } from "@/content/site";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { VortexCoreFallback } from "@/components/three/Fallbacks";

const VortexCoreScene = dynamic(() => import("@/components/three/VortexCoreScene"), {
  ssr: false,
  loading: () => <VortexCoreFallback />,
});

export function HeroSection() {
  const lightweight = useLightweight();
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (lightweight || ready) return;
    const start = () => setReady(true);
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(start, { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = window.setTimeout(start, 350);
    return () => window.clearTimeout(timer);
  }, [lightweight, ready]);
  const light = lightweight || !ready;
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-obsidian pt-24 text-white sm:pt-28">
      {/* Subtle architectural hairline grid & ambient glow */}
      <div className="bg-arch-grid-dark pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-[8%] h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(255,116,31,0.18)_0%,rgba(255,116,31,0.03)_42%,transparent_70%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-obsidian to-transparent"
      />

      <div className="relative mx-auto grid w-full max-w-[1280px] flex-1 items-center gap-1 sm:gap-8 px-6 py-4 sm:px-10 lg:grid-cols-12 lg:gap-6">
        {/* Left editorial typography (renders immediately for crisp LCP) */}
        <div className="relative z-10 lg:col-span-6 xl:col-span-6">
          <h1 className="font-display text-[clamp(2.15rem,4.6vw,4.15rem)] font-semibold leading-[1.03] tracking-[-0.04em] text-white"
          >
            Turning Ambitious{" "}
            <span className="bg-gradient-to-r from-white via-white to-vortex-soft bg-clip-text text-transparent">
              Ideas Into Powerful
            </span>{" "}
            Digital Experiences.
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-[17px]"
          >
            {SITE.heroSubcopy}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22 }}
            className="mt-7 flex flex-wrap items-center gap-2 sm:gap-3.5"
          >
            <MagneticButton>
              <Link
                href="/work"
                className="group inline-flex items-center gap-2 rounded-full bg-vortex px-4 sm:px-7 py-3.5 text-[13px] sm:text-sm font-semibold text-obsidian shadow-[0_10px_34px_rgba(255,116,31,0.38)] transition-all hover:bg-vortex-hover hover:shadow-[0_14px_40px_rgba(255,116,31,0.5)]"
              >
                Explore Our Work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </MagneticButton>
            <MagneticButton strength={0.14}>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/16 bg-white/[0.04] px-4 sm:px-7 py-3.5 text-[13px] sm:text-sm font-medium text-white backdrop-blur-sm transition-colors hover:border-white/30 hover:bg-white/[0.09]"
              >
                Start a Project
              </Link>
            </MagneticButton>
          </motion.div>

          {/* Compact verified proof row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.34 }}
            className="mt-7 grid grid-cols-3 sm:flex sm:flex-wrap items-start gap-x-2 sm:gap-x-8 gap-y-4 border-t border-white/10 pt-5"
          >
            {SITE.verifiedStats.map((s) => (
              <div key={s.label}>
                <p className="font-display text-xl sm:text-2xl font-semibold tabular-nums text-white sm:text-3xl">
                  {s.value}
                </p>
                <p className="text-xs text-zinc-400">{s.label}</p>
              </div>
            ))}
            <div>
              <p className="font-display text-xl sm:text-2xl font-semibold text-vortex sm:text-3xl">
                6 Markets
              </p>
              <p className="text-xs text-zinc-400">Global client partnerships</p>
            </div>
          </motion.div>
        </div>

        {/* Right 3D interactive Vortex Core centerpiece */}
        <div className="relative flex h-[255px] items-center justify-center sm:h-[480px] lg:col-span-6 lg:h-[560px]">
          {light ? <VortexCoreFallback /> : <VortexCoreScene />}

          {/* Floating architectural glass UI nodes orbiting the 3D core */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="pointer-events-none absolute right-2 top-8 hidden rounded-2xl border border-white/12 bg-graphite/78 px-3.5 py-2.5 backdrop-blur-xl sm:flex sm:items-center sm:gap-2.5 shadow-[0_12px_32px_rgba(0,0,0,0.4)]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-vortex/16 text-vortex">
              <Code2 className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-semibold text-white">SaaS & Product Eng</p>
              <p className="font-mono text-[10px] text-zinc-400">Next.js · Node · AWS</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.52, duration: 0.5 }}
            className="pointer-events-none absolute bottom-16 left-0 hidden rounded-2xl border border-white/12 bg-graphite/78 px-3.5 py-2.5 backdrop-blur-xl sm:flex sm:items-center sm:gap-2.5 shadow-[0_12px_32px_rgba(0,0,0,0.4)]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-vortex/16 text-vortex">
              <Cpu className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-semibold text-white">AI & Automation</p>
              <p className="font-mono text-[10px] text-zinc-400">Agents · RAG · Workflows</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.64, duration: 0.5 }}
            className="pointer-events-none absolute bottom-4 right-4 hidden rounded-2xl border border-white/12 bg-graphite/78 px-3.5 py-2.5 backdrop-blur-xl sm:flex sm:items-center sm:gap-2.5 shadow-[0_12px_32px_rgba(0,0,0,0.4)]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white">
              <Layers className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-semibold text-white">Design → Scale</p>
              <p className="font-mono text-[10px] text-zinc-400">UI/UX · Cloud · Growth</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom global strip */}
      <div className="relative border-t border-white/10 bg-obsidian/70 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-6 py-4 text-xs sm:px-10 xl:px-40">
          <div className="flex flex-wrap items-center gap-3 text-zinc-400">
            <span className="font-medium text-zinc-200">{SITE.globalHeadline}</span>
            <span className="hidden text-zinc-700 sm:inline">·</span>
            <span className="inline-flex flex-wrap items-center gap-2.5 text-[11px] font-medium text-zinc-300">
              {GLOBAL_MARKETS.map((m) => (
                <span key={m.code} className="inline-flex items-center gap-1">
                  <span>{m.flag}</span>
                  <span className="font-mono">{m.code}</span>
                </span>
              ))}
            </span>
          </div>
          <a
            href="#global-partnerships"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-400 transition-colors hover:text-vortex"
          >
            Scroll to explore
            <ArrowDown className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}

