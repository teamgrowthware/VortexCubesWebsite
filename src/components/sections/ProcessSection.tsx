"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery & Strategy",
    outcome: "Aligned vision & measurable goals",
    details:
      "We clarify your target users, business model, core risks, and success criteria before scoping engineering effort.",
    outputs: ["Project goals brief", "Scope & priority map"],
  },
  {
    step: "02",
    title: "Requirement Analysis",
    outcome: "Clear functional & technical blueprint",
    details:
      "Translate ideas into structured user stories, data flows, integrations, and phased milestone plans.",
    outputs: ["Feature specs", "Milestone timeline"],
  },
  {
    step: "03",
    title: "UI/UX & Prototyping",
    outcome: "Validated design before development",
    details:
      "Interactive Figma prototypes, reusable design tokens, and responsive screens tested early with stakeholders.",
    outputs: ["Clickable prototype", "Design system"],
  },
  {
    step: "04",
    title: "Architecture & Development",
    outcome: "Clean, modular production code",
    details:
      "Full-stack engineering in transparent sprints covering frontend, APIs, databases, AI modules, and cloud foundations.",
    outputs: ["Versioned codebase", "Sprint demos"],
  },
  {
    step: "05",
    title: "Testing & Quality Assurance",
    outcome: "Reliable performance across devices",
    details:
      "Functional QA, responsive viewport checks, API validation, and security/performance hardening prior to launch.",
    outputs: ["QA pass report", "Bug-free release build"],
  },
  {
    step: "06",
    title: "Deployment",
    outcome: "Smooth zero-downtime rollout",
    details:
      "Automated CI/CD pipelines, domain/SSL setup, environment parity, analytics tracking, and live monitoring.",
    outputs: ["Production launch", "Handover docs"],
  },
  {
    step: "07",
    title: "Maintenance & Scaling",
    outcome: "Sustained velocity & growth",
    details:
      "Ongoing improvements, SLA support, infrastructure optimization, and digital growth campaigns aligned to KPIs.",
    outputs: ["Iteration roadmap", "Ongoing support"],
  },
];

export function ProcessSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = PROCESS_STEPS[activeIdx];
  const progressPct = ((activeIdx + 1) / PROCESS_STEPS.length) * 100;

  return (
    <section className="relative bg-obsidian py-20 text-white sm:py-28">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10">
        <div className="flex flex-col justify-between gap-4 pb-10 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono-label text-vortex">
              [ 09 / Development Process ]
            </span>
            <h2 className="mt-2 font-display text-4xl font-semibold tracking-[-0.035em] text-white sm:text-5xl">
              7 disciplined steps. Zero guesswork.
            </h2>
          </div>
          <span className="font-mono text-xs text-zinc-400">
            STEP {current.step} OF 07
          </span>
        </div>

        {/* Animated progress track */}
        <div className="mb-6 h-1 w-full overflow-hidden rounded-full bg-white/10">
          <motion.div
            animate={{ width: `${progressPct}%` }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            className="h-full rounded-full bg-gradient-to-r from-vortex to-vortex-soft"
          />
        </div>

        {/* Interactive 7-step selector strip */}
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
          {PROCESS_STEPS.map((s, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={s.step}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={cn(
                  "flex flex-col items-start rounded-2xl border p-4 text-left transition-all cursor-pointer",
                  active
                    ? "border-vortex bg-vortex/16 text-white shadow-[0_0_24px_rgba(255,116,31,0.2)]"
                    : "border-white/10 bg-graphite/75 text-zinc-300 hover:border-white/25"
                )}
              >
                <span
                  className={cn(
                    "font-mono text-[11px] font-semibold",
                    active ? "text-vortex" : "text-zinc-500"
                  )}
                >
                  {s.step}
                </span>
                <span className="mt-3 font-display text-xs font-semibold leading-snug sm:text-sm">
                  {s.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active step detail bar */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.step}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="mt-5 grid items-center gap-6 rounded-3xl border border-white/10 bg-graphite/80 p-6 sm:p-8 lg:grid-cols-12"
          >
            <div className="lg:col-span-8">
              <p className="font-mono-label text-vortex-soft">
                Phase {current.step} · {current.outcome}
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                {current.title}
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-300">
                {current.details}
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 lg:col-span-4 lg:justify-end">
              {current.outputs.map((out) => (
                <span
                  key={out}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-obsidian px-4 py-2 text-xs font-medium text-zinc-200"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-vortex" />
                  {out}
                </span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

