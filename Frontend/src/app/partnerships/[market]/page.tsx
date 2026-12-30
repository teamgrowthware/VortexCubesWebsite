import { notFound } from "next/navigation";
import { GLOBAL_MARKETS } from "@/content/site";
import { handoffs, marketLanguages, marketPath } from "@/content/delivery";
import { buildMetadata } from "@/lib/seo";
import { getSiteUrl } from "@/lib/utils";
import { DeliveryPage } from "@/components/sections/DeliveryPage";

type Props = { params: Promise<{ market: string }> };
export function generateStaticParams() {
  return GLOBAL_MARKETS.map(({ code }) => ({ market: code.toLowerCase() }));
}

async function region({ params }: Props) {
  const { market } = await params;
  const m =
    GLOBAL_MARKETS.find((x) => x.code.toLowerCase() === market) ?? notFound();
  const location = ["US", "GB", "AE"].includes(m.code)
    ? "the " + m.name
    : m.name;
  return {
    ...m,
    path: marketPath(m.code),
    title: "Software development partner for teams in " + location,
    description:
      "Work with Vortexcubes in Indore, India on " +
      m.focusAreas.join(", ") +
      ". See how we coordinate delivery with teams in " +
      location +
      ".",
  };
}

export async function generateMetadata(props: Props) {
  const { title, path, description, code } = await region(props);
  const meta = buildMetadata({
    title: title + " | Vortexcubes",
    path,
    description,
  });
  return {
    ...meta,
    alternates: {
      canonical: getSiteUrl() + path,
      languages: marketLanguages(getSiteUrl()),
    },
    openGraph: { ...meta.openGraph, locale: "en_" + code },
  };
}

export default async function Page(props: Props) {
  const m = await region(props);
  return (
    <DeliveryPage
      title={m.title}
      path={m.path}
      summary={m.description}
      region={m.name}
      items={m.focusAreas}
      question="How could our teams work together?"
      answer={handoffs[m.code]}
      label="Working hours with Indore"
      detail={m.timezoneOverlap}
    />
  );
}
