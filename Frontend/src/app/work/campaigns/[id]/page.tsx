import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { GROWTH_CASES } from "@/content/projects";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ id: string }> };
export function generateStaticParams() {
  return GROWTH_CASES.map(({ id }) => ({ id }));
}
async function campaign({ params }: Props) {
  const { id } = await params;
  return GROWTH_CASES.find((item) => item.id === id) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const item = await campaign(props);
  return buildMetadata({
    title: item.client + " campaign results | Vortexcubes",
    description: item.plainSummary,
    path: "/work/campaigns/" + item.id,
  });
}
export default async function CampaignPage(props: Props) {
  const item = await campaign(props);
  const next =
    GROWTH_CASES[(GROWTH_CASES.indexOf(item) + 1) % GROWTH_CASES.length];
  return (
    <section className="bg-arch-grid-dark pt-36 pb-24 sm:pt-44">
      <div className="mx-auto max-w-5xl px-6">
        <Link
          href="/work#campaigns"
          className="inline-flex gap-2 items-center text-sm text-zinc-400 hover:text-vortex"
        >
          <ArrowLeft size={16} />
          All campaigns
        </Link>
        <p className="mt-12 text-vortex-soft">
          {item.platform} · {item.category}
        </p>
        <h1 className="mt-4 font-display font-semibold text-5xl tracking-tight md:text-7xl">
          {item.client}
        </h1>
        <p className="mt-4 text-sm text-zinc-400">{item.period}</p>
        <h2 className="mt-14 text-2xl font-display">Campaign results</h2>
        <p className="mt-3 text-zinc-300 leading-relaxed text-lg max-w-3xl">
          {item.plainSummary}
        </p>
        <dl className="my-8 grid grid-cols-1 min-[390px]:grid-cols-2 lg:grid-cols-4 gap-3">
          {item.metrics.map(({ label, value }) => (
            <div
              key={label}
              className="rounded-2xl border border-white/10 bg-graphite p-5"
            >
              <dt className="text-sm text-zinc-400">{label}</dt>
              <dd className="mt-2 text-2xl font-semibold text-vortex-soft tabular-nums">
                {value}
              </dd>
            </div>
          ))}
        </dl>
        <p className="text-sm text-zinc-400">
          Source · Vortexcubes campaign portfolio
        </p>
        <div className="mt-12 border-t border-white/10 pt-8 flex justify-between items-center flex-wrap gap-6">
          <Link
            href="/contact"
            className="rounded-full bg-vortex px-5 py-3 text-sm font-semibold text-black"
          >
            Discuss your campaign
          </Link>
          <Link
            href={"/work/campaigns/" + next.id}
            className="inline-flex gap-2 items-center text-sm hover:text-vortex"
          >
            Next · {next.client}
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
