import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { getProjectBySlug, PROJECTS } from "@/content/projects";
import { HalftoneDivider } from "@/components/motion/HalftoneDivider";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return buildMetadata({ title: "Project Not Found", description: "", noIndex: true });
  return buildMetadata({
    title: `${project.title} — Case Study | Vortexcubes`,
    description: project.summary,
    path: `/work/${project.slug}`,
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const related = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden bg-obsidian pb-16 pt-36 text-white sm:pt-44">
        <div className="bg-arch-grid-dark pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative mx-auto max-w-[1280px] px-6 sm:px-10">
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-vortex"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Portfolio
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-vortex/16 px-3 py-1 font-mono text-[11px] text-vortex-soft">
              {project.category}
            </span>
            <span className="rounded-full border border-white/12 px-3 py-1 font-mono text-[11px] text-zinc-300">
              {project.industry}
            </span>
          </div>

          <h1 className="mt-4 font-display text-[clamp(2.5rem,5vw,4.5rem)] font-semibold tracking-[-0.04em] text-white">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            {project.overview}
          </p>

          {/* Hero visual frame */}
          <div
            className="mt-12 overflow-hidden rounded-3xl border border-white/12 p-5 sm:p-10"
            style={{
              background: `radial-gradient(circle at 50% 0%, ${project.accentHex}30, #121216)`,
            }}
          >
            <div className="mx-auto max-w-[920px] overflow-hidden rounded-2xl border border-white/10 bg-graphite/80 shadow-[0_30px_90px_rgba(0,0,0,0.5)]">
              <div className="flex items-center gap-1.5 border-b border-white/10 bg-zinc-900 px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                <span className="ml-3 font-mono text-[11px] text-zinc-400">
                  {project.title} — verified project capture
                </span>
              </div>
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-graphite/80">
                <Image
                  src={project.image}
                  alt={`${project.title} interface screenshot`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 920px"
                  className="object-cover object-top"
                />
              </div>
            </div>
            <p className="mt-4 text-center font-mono text-[11px] text-zinc-500">
              {project.sourceNote}
            </p>
          </div>
        </div>
      </section>

      <HalftoneDivider direction="dark-to-light" />

      <section className="bg-alabaster py-20 text-white sm:py-24">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-6">
              {[
                { label: "01 · Client Problem", text: project.problem },
                { label: "02 · Our Solution", text: project.solution },
                { label: "03 · Design Approach", text: project.designApproach },
                { label: "04 · Development Approach", text: project.developmentApproach },
              ].map((block) => (
                <div
                  key={block.label}
                  className="rounded-3xl border border-hairline-light bg-graphite/80 p-7"
                >
                  <p className="font-mono-label text-vortex">{block.label}</p>
                  <p className="mt-3 text-base leading-relaxed text-zinc-300">
                    {block.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="lg:col-span-4 space-y-6">
              <div className="rounded-3xl border border-hairline-light bg-graphite/80 p-7">
                <p className="font-mono-label text-zinc-500">Key Features</p>
                <ul className="mt-4 space-y-3 text-sm text-white">
                  {project.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-vortex" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                {project.secondaryImage && (
                  <div className="mt-6 overflow-hidden rounded-2xl border border-hairline-light">
                    <div className="relative aspect-[4/3] w-full">
                      <Image
                        src={project.secondaryImage}
                        alt={`${project.title} additional view`}
                        fill
                        sizes="360px"
                        className="object-cover object-top"
                      />
                    </div>
                  </div>
                )}
                <Link
                  href="/contact"
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-vortex px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-vortex-hover"
                >
                  Have a Similar Idea? Let&apos;s Build It
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-16 border-t border-hairline-light pt-12">
            <h2 className="font-display text-2xl font-semibold text-white">
              More Case Studies
            </h2>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/work/${r.slug}`}
                  className="rounded-2xl border border-hairline-light bg-graphite/80 p-5 transition-colors hover:border-vortex"
                >
                  <p className="font-mono text-[10px] text-vortex">{r.category}</p>
                  <p className="mt-1.5 font-display text-lg font-semibold text-white">
                    {r.title}
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">{r.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

