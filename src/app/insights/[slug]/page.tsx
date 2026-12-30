import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { articles } from "@/lib/store";
export const dynamic = "force-dynamic";
import { HalftoneDivider } from "@/components/motion/HalftoneDivider";
import { buildMetadata } from "@/lib/seo";
import { getSiteUrl } from "@/lib/utils";


export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = (await articles()).find(item => item.article.slug === slug)?.article;
  if (!article) return buildMetadata({ title: "Article Not Found", description: "", noIndex: true });
  return buildMetadata({
    title: `${article.title} | Vortexcubes Insights`,
    description: article.excerpt,
    path: `/insights/${article.slug}`,
  });
}

export default async function InsightDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = (await articles()).find(item => item.article.slug === slug)?.article;
  if (!article) notFound();

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    author: { "@type": "Organization", name: article.author },
    publisher: { "@type": "Organization", name: "Vortexcubes", url: getSiteUrl() },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <section className="relative bg-obsidian pb-16 pt-36 text-white sm:pt-44">
        <div className="mx-auto max-w-[820px] px-6 sm:px-10">
          <Link
            href="/insights"
            className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-vortex"
          >
            <ArrowLeft className="h-4 w-4" />
            All Insights
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-3 font-mono text-[11px] text-zinc-400">
            <span className="text-vortex-soft">{article.category}</span>
            <span>·</span>
            <span>{article.publishedAt}</span>
            <span>·</span>
            <span>{article.readTime}</span>
          </div>
          <h1 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-white">
            {article.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
            {article.excerpt}
          </p>
          <p className="mt-4 font-mono text-xs text-zinc-500">By {article.author}</p>
        </div>
      </section>
      <HalftoneDivider direction="dark-to-light" />

      <article className="bg-alabaster py-16 text-white sm:py-24">
        <div className="mx-auto max-w-[780px] space-y-10 px-6 sm:px-10">
          {article.sections.map((sec) => (
            <section key={sec.heading} className="space-y-4">
              <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-white">
                {sec.heading}
              </h2>
              {sec.body.map((p, i) => (
                <p key={i} className="text-base leading-relaxed text-zinc-300">
                  {p}
                </p>
              ))}
              {sec.bullets && (
                <ul className="space-y-2.5 rounded-2xl border border-hairline-light bg-graphite/80 p-6">
                  {sec.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm text-white">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-vortex" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <div className="rounded-3xl border border-hairline-light bg-graphite p-8 text-white">
            <h3 className="font-display text-2xl font-semibold">
              Need help applying this to your product?
            </h3>
            <p className="mt-2 text-sm text-zinc-400">
              Speak directly with the Vortexcubes engineering and growth team.
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-vortex px-6 py-3 text-sm font-semibold text-white hover:bg-vortex-hover"
            >
              Start a Project
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}

