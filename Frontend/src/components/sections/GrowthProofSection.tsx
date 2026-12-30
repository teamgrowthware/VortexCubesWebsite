import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BarChart3 } from "lucide-react";
import { GROWTH_CASES, RESTAURANT_CREATIVE_CLIENTS } from "@/content/projects";

export function GrowthProofSection() {
  return (
    <section id="campaigns" className="scroll-mt-24 relative overflow-hidden bg-obsidian py-20 text-white sm:py-28">
      <div className="bg-arch-grid-dark pointer-events-none absolute inset-0 opacity-35" />
      <div className="relative mx-auto max-w-[1280px] px-6 sm:px-10">
        <div className="flex flex-col justify-between gap-4 pb-10 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-4xl font-semibold tracking-[-0.035em] text-white sm:text-5xl">
              We design it. Shoot it. Grow it.
            </h2>
          </div>
          <Link
            href="/services/digital-growth"
            className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/14 bg-graphite px-4 py-2 text-xs font-medium text-zinc-200 hover:border-vortex hover:text-vortex"
          >
            Growth Studio
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Full-width properly proportioned widescreen visual banner (ZERO vertical crop distortion!) */}
        <div className="grid items-center gap-6 overflow-hidden rounded-3xl border border-white/10 bg-graphite/80 p-5 sm:p-8 lg:grid-cols-12">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10 bg-obsidian lg:col-span-7">
            <Image
              src="/visuals/service-growth.jpg"
              alt="Digital growth, Meta/Google Ads and short-form video reels studio visual"
              fill
              sizes="(max-width: 1024px) 100vw, 720px"
              className="object-cover object-center"
            />
          </div>
          <div className="space-y-5 lg:col-span-5">
            <p className="font-mono-label text-vortex-soft">
              Verified Agency Portfolio Highlights
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-white/10 bg-obsidian/70 p-4">
                <p className="font-display text-2xl font-semibold tabular-nums text-white sm:text-3xl">
                  2.99M+
                </p>
                <p className="mt-1 text-xs text-zinc-400">Reel views (90 days)</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-obsidian/70 p-4">
                <p className="font-display text-2xl font-semibold tabular-nums text-white sm:text-3xl">
                  941K+
                </p>
                <p className="mt-1 text-xs text-zinc-400">Meta Ads reach</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-obsidian/70 p-4">
                <p className="font-display text-2xl font-semibold tabular-nums text-vortex sm:text-3xl">
                  1.28K
                </p>
                <p className="mt-1 text-xs text-zinc-400">Google PMax conv.</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-obsidian/70 p-4">
                <p className="font-display text-2xl font-semibold tabular-nums text-white sm:text-3xl">
                  2,308
                </p>
                <p className="mt-1 text-xs text-zinc-400">Meta lead enquiries</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {RESTAURANT_CREATIVE_CLIENTS.map((name) => (
                <span
                  key={name}
                  className="rounded-full border border-white/10 bg-obsidian px-2.5 py-1 text-[10px] text-zinc-300"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Perfectly symmetrical 3x2 verified case study metric cards */}
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {GROWTH_CASES.map((gc) => (
            <article
              key={gc.id}
              className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-graphite/75 p-5 transition-colors hover:border-vortex/40"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-vortex-soft">
                    <BarChart3 className="h-3 w-3" />
                    {gc.platform}
                  </span>
                  <span className="truncate font-mono text-[10px] text-zinc-500">
                    {gc.period}
                  </span>
                </div>
                <h3 className="mt-2.5 font-display text-lg font-semibold text-white">
                  {gc.client}
                </h3>
                <p className="text-[11px] text-zinc-500">{gc.category}</p>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/8 pt-3.5">
                {gc.metrics.slice(0, 2).map((m) => (
                  <div key={m.label}>
                    <p className="font-display text-xl font-semibold tabular-nums text-white">
                      {m.value}
                    </p>
                    <p className="text-[11px] text-zinc-500">{m.label}</p>
                  </div>
                ))}
              </div>
              <Link href={"/work/campaigns/"+gc.id} className="mt-6 inline-flex items-center gap-2 text-sm text-vortex-soft hover:underline" aria-label={"View results for "+gc.client}>View results <ArrowUpRight size={16}/></Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
