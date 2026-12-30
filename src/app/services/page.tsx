import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { HalftoneDivider } from "@/components/motion/HalftoneDivider";
import { SERVICES } from "@/content/services";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Services — Software Engineering, AI, SaaS, Design, Cloud & Growth | Vortexcubes",
  description:
    "Explore Vortexcubes' 9 integrated capabilities: Software & Product Engineering, AI & Automation, Web & E-commerce, Mobile Apps, ERP/CRM/HRMS, UI/UX & Creative, Cloud & DevOps, Digital Growth, and Staffing.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="[ SERVICES ECOSYSTEM ]"
        title="Full-spectrum technology services built around measurable business outcomes."
        description="Every service integrates seamlessly under one accountable engineering, design, staffing, and growth roof."
        primaryCta={{ label: "Start a Project", href: "/contact" }}
        secondaryCta={{ label: "Explore Our Work", href: "/work" }}
      />
      <HalftoneDivider direction="dark-to-light" />

      <section className="bg-alabaster py-20 text-white sm:py-28">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group flex flex-col justify-between rounded-3xl border border-hairline-light bg-graphite/80 p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-vortex/50 hover:shadow-[0_20px_50px_rgba(17,17,19,0.08)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-vortex">
                      {s.index}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                      {s.eyebrow}
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-semibold text-white group-hover:text-vortex transition-colors">
                    {s.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {s.summary}
                  </p>
                  <ul className="mt-5 space-y-1.5 border-t border-hairline-light pt-4">
                    {s.capabilities.slice(0, 4).map((c) => (
                      <li key={c} className="flex items-center gap-2 text-xs text-zinc-300">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-vortex" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between pt-2 text-sm font-semibold text-white group-hover:text-vortex">
                  <span>Explore service</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

