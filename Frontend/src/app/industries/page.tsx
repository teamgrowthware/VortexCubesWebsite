import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { HalftoneDivider } from "@/components/motion/HalftoneDivider";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { INDUSTRIES } from "@/content/industries";
import { CheckCircle2 } from "lucide-react";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Industries We Serve — 12 Sectors | Vortexcubes",
  description:
    "Custom software, SaaS, AI automation, ERP/CRM, and digital growth across Healthcare, FinTech, Education, E-commerce, Retail, Logistics, Real Estate, Manufacturing, SaaS, Hospitality, Entertainment & Professional Services.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        artwork="globe"
        title="Technology tailored to real workflows across 12 industries."
        description="We pair cross-industry engineering rigor with practical solutions built around the actual bottlenecks of each sector."
        primaryCta={{ label: "Start a Conversation", href: "/contact" }}
      />
      <HalftoneDivider direction="dark-to-light" />
      <IndustriesSection />
      <section className="border-t border-hairline-light bg-obsidian py-20 text-white">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10">
          <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-white">
            Complete Sector Solution Matrix
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((ind) => (
              <div
                key={ind.id}
                className="rounded-3xl border border-hairline-light bg-graphite/80 p-6"
              >
                <p className="font-mono text-xs font-semibold text-vortex">
                  {ind.index} · {ind.name}
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold text-white">
                  {ind.headline}
                </h3>
                <ul className="mt-4 space-y-1.5">
                  {ind.solutions.map((s) => (
                    <li key={s} className="flex items-start gap-2 text-xs text-zinc-300">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-vortex" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
                <Link className="mt-5 inline-block text-sm text-vortex hover:underline" href={`/industries/${ind.id}`}>Explore {ind.name} &rarr;</Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

