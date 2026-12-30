import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { getServiceBySlug, SERVICES } from "@/content/services";
import { PageHero } from "@/components/sections/PageHero";
import { HalftoneDivider } from "@/components/motion/HalftoneDivider";
import { buildMetadata } from "@/lib/seo";
import { getSiteUrl } from "@/lib/utils";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return buildMetadata({ title: "Service Not Found", description: "", noIndex: true });
  return buildMetadata({
    title: `${service.title} | Vortexcubes`,
    description: service.summary,
    path: `/services/${service.slug}`,
    keywords: service.capabilities.slice(0, 6),
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    provider: {
      "@type": "Organization",
      name: "Vortexcubes",
      url: getSiteUrl(),
    },
    areaServed: ["IN", "US", "GB", "AU", "CA", "AE"],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <PageHero
        eyebrow={`[ SERVICE ${service.index} / ${service.eyebrow} ]`}
        title={service.title}
        description={service.description}
        primaryCta={{ label: `Discuss ${service.shortTitle}`, href: "/contact" }}
        secondaryCta={{ label: "Explore Our Work", href: "/work" }}
      />
      <HalftoneDivider direction="dark-to-light" />

      <section className="bg-alabaster py-20 text-white sm:py-24">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-400 hover:text-vortex"
          >
            <ArrowLeft className="h-4 w-4" />
            All Services
          </Link>

          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-8">
              <div className="rounded-3xl border border-vortex/25 bg-graphite/80 p-7">
                <p className="font-mono-label text-vortex">Business Outcome</p>
                <p className="mt-2 font-display text-2xl font-semibold text-white">
                  {service.businessOutcome}
                </p>
              </div>

              <div className="rounded-3xl border border-hairline-light bg-graphite/80 p-7">
                <h2 className="font-display text-2xl font-semibold text-white">
                  Core Capabilities
                </h2>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {service.capabilities.map((c) => (
                    <div key={c} className="flex items-start gap-2.5 text-sm text-zinc-300">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-vortex" />
                      <span>{c}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-hairline-light bg-graphite/80 p-7">
                <h2 className="font-display text-2xl font-semibold text-white">
                  Common Use Cases
                </h2>
                <ul className="mt-4 space-y-3">
                  {service.useCases.map((u, idx) => (
                    <li
                      key={u}
                      className="flex gap-3 border-b border-hairline-light pb-3 last:border-0 last:pb-0 text-sm text-zinc-300"
                    >
                      <span className="font-mono text-xs font-semibold text-vortex">
                        0{idx + 1}
                      </span>
                      <span>{u}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl border border-hairline-light bg-graphite p-7 text-white">
                <p className="font-mono-label text-vortex">What You Receive</p>
                <ul className="mt-4 space-y-3 text-sm text-zinc-300">
                  {service.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-vortex" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="font-mono-label mb-3 text-zinc-400">
                    Recommended Technologies
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {service.recommendedStack.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/12 bg-white/[0.06] px-3 py-1 text-xs text-zinc-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <Link
                  href="/contact"
                  className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-vortex px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-vortex-hover"
                >
                  Request a Proposal
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              {service.faqs.length > 0 && (
                <div className="rounded-3xl border border-hairline-light bg-graphite/80 p-7 space-y-4">
                  <p className="font-mono-label text-zinc-500">Service FAQ</p>
                  {service.faqs.map((f) => (
                    <div key={f.q} className="space-y-1">
                      <p className="font-display text-sm font-semibold text-white">
                        {f.q}
                      </p>
                      <p className="text-xs leading-relaxed text-zinc-400">{f.a}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

