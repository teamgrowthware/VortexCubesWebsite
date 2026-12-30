import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { getSiteUrl } from "@/lib/utils";
import { GLOBAL_MARKETS } from "@/content/site";
import { marketPath } from "@/content/delivery";

export function MarketLinks() {
  return (
    <nav
      aria-label="Regional partnerships"
      className="mx-auto flex max-w-7xl flex-wrap gap-3 px-6 pb-16"
    >
      {GLOBAL_MARKETS.map((m) => (
        <Link
          key={m.code}
          href={marketPath(m.code)}
          className="rounded-full border border-white/20 px-4 py-2 text-sm hover:border-vortex"
        >
          {m.name}
        </Link>
      ))}
    </nav>
  );
}

type Props = {
  title: string;
  summary: string;
  path: string;
  region?: string;
  items: string[];
  question: string;
  answer: string;
  label: string;
  detail: string;
};

export function DeliveryPage({
  title,
  summary,
  path,
  region,
  items,
  question,
  answer,
  label,
  detail,
}: Props) {
  const base = getSiteUrl();
  const parent = region ? "/partnerships" : "/industries";
  const category = region ? "Partnerships" : "Industries";
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: title,
        description: summary,
        url: base + path,
        provider: { "@id": base + "/#organization" },
        areaServed: region || GLOBAL_MARKETS.map((m) => m.name),
        serviceType: items,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          ["Home", "/"],
          [category, parent],
          [title, path],
        ].map(([name, url], i) => ({
          "@type": "ListItem",
          position: i + 1,
          name,
          item: base + url,
        })),
      },
    ],
  };
  return (
    <article className="bg-obsidian text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <div className="bg-[radial-gradient(ellipse_at_85%_40%,#392011,transparent_52%)]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 pt-36 pb-20 lg:grid-cols-[1.35fr_1fr] lg:pt-48">
          <div>
            <Link href={parent} className="text-sm text-vortex hover:underline">
              ← All {category.toLowerCase()}
            </Link>
            <h1 className="mt-7 font-display text-4xl leading-[1.07] font-semibold tracking-tight text-balance sm:text-6xl">
              {title}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-300">
              {summary}
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-vortex px-6 py-3 font-semibold text-black"
            >
              Discuss a project <ArrowUpRight size={18} />
            </Link>
          </div>
          <section className="rounded-3xl border border-white/15 bg-black/40 p-7 sm:p-10">
            <h2 className="mb-4 font-display text-2xl font-semibold">
              {region ? "Partnership options" : "What we build"}
            </h2>
            <ul>
              {items.map((item) => (
                <li
                  key={item}
                  className="flex gap-4 border-t border-white/10 py-4 text-zinc-200"
                >
                  <Check size={18} className="mt-1 shrink-0 text-vortex" />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/services"
              className="text-sm text-vortex hover:underline"
            >
              Explore services →
            </Link>
          </section>
        </div>
      </div>
      <section className="mx-auto grid max-w-7xl gap-10 border-t border-white/10 px-6 py-16 lg:grid-cols-[1.35fr_1fr]">
        <div>
          <h2 className="font-display text-3xl font-semibold">{question}</h2>
          <p className="mt-4 max-w-2xl leading-7 text-zinc-300">{answer}</p>
        </div>
        <div className="border-l-2 border-vortex pl-6">
          <h3 className="font-medium text-vortex">{label}</h3>
          <p className="mt-2 text-xl">{detail}</p>
          <Link
            className="mt-5 inline-block underline underline-offset-4"
            href="/work"
          >
            See our work
          </Link>
        </div>
      </section>
      {region && <MarketLinks />}
    </article>
  );
}
