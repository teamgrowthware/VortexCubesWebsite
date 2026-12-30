import {
  Globe2,
  Handshake,
  Layers,
  MessageSquare,
  Palette,
  Rocket,
  ShieldCheck,
  Users,
} from "lucide-react";
import { SITE } from "@/content/site";

const REASONS = [
  {
    icon: Users,
    title: "Dedicated In-house Team",
    desc: "Multidisciplinary engineers, designers, QA, and marketers aligned in one Indore studio.",
  },
  {
    icon: Layers,
    title: "End-to-End Product Dev",
    desc: "From discovery and Figma systems to production cloud deployment and growth.",
  },
  {
    icon: Rocket,
    title: "Startup-Friendly Collaboration",
    desc: "Lean MVP sprints, pragmatic trade-offs, and flexible founder engagement models.",
  },
  {
    icon: ShieldCheck,
    title: "Scalable Architecture",
    desc: "Clean TypeScript, API-first backends, and cloud setups built beyond version one.",
  },
  {
    icon: MessageSquare,
    title: "Transparent Communication",
    desc: "Clear sprint demos, direct leadership access, and honest plain-language reporting.",
  },
  {
    icon: Handshake,
    title: "Long-Term Partnerships",
    desc: "Post-launch retainers, white-label pods, and ongoing feature velocity you can trust.",
  },
  {
    icon: Palette,
    title: "UI/UX-First Engineering",
    desc: "Every screen engineered for visual clarity, motion craft, and conversion outcomes.",
  },
  {
    icon: Globe2,
    title: "Global Client Collaboration",
    desc: "Proven delivery cadence across India, USA, UK, Australia, Canada, and UAE.",
  },
];

export function WhyChooseSection() {
  return (
    <section className="relative bg-obsidian py-20 text-white sm:py-28">
      <div className="bg-arch-grid-dark pointer-events-none absolute inset-0 opacity-35" />
      <div className="relative mx-auto max-w-[1280px] px-6 sm:px-10">
        <div className="flex flex-col justify-between gap-6 pb-10 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono-label text-vortex">
              [ Why Vortexcubes ]
            </span>
            <h2 className="mt-2 font-display text-4xl font-semibold tracking-[-0.035em] text-white sm:text-5xl">
              Built like a product partner.
            </h2>
          </div>

          <div className="flex items-center gap-8 border-t border-white/10 pt-4 lg:border-0 lg:pt-0">
            {SITE.verifiedStats.map((s) => (
              <div key={s.label}>
                <p className="font-display text-3xl font-semibold tabular-nums text-white">
                  {s.value.replace("+", "")}
                  <span className="text-vortex">+</span>
                </p>
                <p className="text-xs text-zinc-400">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((r) => {
            const Icon = r.icon;
            return (
              <div
                key={r.title}
                className="group rounded-2xl border border-white/10 bg-graphite/75 p-5 transition-all hover:-translate-y-0.5 hover:border-vortex/45"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-vortex/14 text-vortex transition-colors group-hover:bg-vortex group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold text-white">
                  {r.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  {r.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

