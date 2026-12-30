import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { HalftoneDivider } from "@/components/motion/HalftoneDivider";
import { articles } from "@/lib/store";
export const dynamic = "force-dynamic";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Insights & Playbooks — Engineering, AI & Growth | Vortexcubes",
  description:
    "Practical articles on SaaS architecture, AI automation for SMEs, Core Web Vitals for 3D web experiences, and combining paid ads with short-form video.",
  path: "/insights",
});

export default async function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="[ INSIGHTS & ARTICLES ]"
        title="Practical thinking on software, AI & digital growth."
        description="Notes from our engineering, design, and growth teams on building reliable digital products that convert and scale."
      />
      <HalftoneDivider direction="dark-to-light" />

      <section className="bg-alabaster py-20 text-white sm:py-28">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10">
          <div className="grid gap-6 md:grid-cols-2">
            {(await articles()).map(item => item.article).map((article) => (
              <Link
                key={article.slug}
                href={`/insights/${article.slug}`}
                className="group flex flex-col justify-between rounded-3xl border border-hairline-light bg-graphite/80 p-8 transition-all hover:-translate-y-1 hover:border-vortex/50 hover:shadow-[0_20px_50px_rgba(17,17,19,0.07)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-zinc-500">
                    <span className="text-vortex font-semibold">
                      {article.category}
                    </span>
                    <span>
                      {article.publishedAt} · {article.readTime}
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-semibold leading-snug text-white group-hover:text-vortex transition-colors">
                    {article.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {article.excerpt}
                  </p>
                </div>
                <div className="mt-8 flex items-center justify-between border-t border-hairline-light pt-4 text-sm">
                  <span className="text-xs text-zinc-500">{article.author}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-white group-hover:text-vortex">
                    Read article
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

