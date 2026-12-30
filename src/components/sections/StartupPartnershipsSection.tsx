import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

export function StartupPartnershipsSection() {
  return (
    <section className="relative overflow-hidden bg-obsidian py-20 text-white sm:py-28">
      <div className="bg-arch-grid-dark pointer-events-none absolute inset-0 opacity-35" />
      <div className="relative mx-auto max-w-[1280px] px-6 sm:px-10">
        <div className="mx-auto max-w-2xl text-center space-y-3">
          <span className="font-mono-label text-vortex">
            [ 10 / Startups & Partnerships ]
          </span>
          <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-white sm:text-5xl">
            More Than Just Development.
          </h2>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {/* Model A */}
          <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-graphite/80 p-7">
            <div>
              <p className="font-mono-label text-zinc-500">MODEL A · AGENCIES</p>
              <h3 className="mt-3 font-display text-2xl font-semibold text-white">
                White-Label Partner
              </h3>
              <ul className="mt-5 space-y-2.5 text-sm text-zinc-300">
                {[
                  "Strict NDA & client protection",
                  "Slack / Jira / Linear sprint sync",
                  "Web, SaaS, Mobile & Growth pods",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-vortex" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href="/partnerships"
              className="mt-8 inline-flex items-center justify-between rounded-full border border-white/14 px-5 py-3 text-sm font-medium text-white hover:border-vortex hover:text-vortex"
            >
              <span>Partnerships</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Model B — Highlighted dark-orange signature card */}
          <div className="relative flex flex-col justify-between rounded-3xl border border-vortex/55 bg-gradient-to-b from-[#1a120d] to-graphite p-7 shadow-[0_0_60px_rgba(255,116,31,0.16)] lg:-translate-y-3">
            <div>
              <div className="flex items-center justify-between">
                <p className="font-mono-label text-vortex">MODEL B · FOUNDERS</p>
                <span className="rounded-full bg-vortex px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-white">
                  Flagship
                </span>
              </div>
              <h3 className="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl">
                Startup & MVP Studio
              </h3>
              <ul className="mt-5 space-y-2.5 text-sm text-zinc-200">
                {[
                  "Validation & architecture blueprint",
                  "Fast MVP engineered to scale",
                  "Investor-ready demos & support",
                  "Opportunity intros where available*",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-vortex" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8 space-y-2.5">
              <Link
                href="/startups"
                className="flex w-full items-center justify-between rounded-full bg-vortex px-6 py-3.5 text-sm font-semibold text-white hover:bg-vortex-hover"
              >
                <span>Let&apos;s Build Your Startup</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <p className="text-[11px] text-zinc-500">
                *No funding or investment outcomes are guaranteed.
              </p>
            </div>
          </div>

          {/* Model C */}
          <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-graphite/80 p-7">
            <div>
              <p className="font-mono-label text-zinc-500">MODEL C · SCALE</p>
              <h3 className="mt-3 font-display text-2xl font-semibold text-white">
                Dedicated Pods & Hiring
              </h3>
              <ul className="mt-5 space-y-2.5 text-sm text-zinc-300">
                {[
                  "Monthly engineers & designers",
                  "Permanent hiring solutions",
                  "Direct leadership accountability",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-vortex" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href="/services/staffing-hiring-solutions"
              className="mt-8 inline-flex items-center justify-between rounded-full border border-white/14 px-5 py-3 text-sm font-medium text-white hover:border-vortex hover:text-vortex"
            >
              <span>Bench & Hiring</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
