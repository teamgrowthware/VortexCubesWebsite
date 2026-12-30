import { notFound } from "next/navigation";
import { INDUSTRIES } from "@/content/industries";
import { pilots } from "@/content/delivery";
import { buildMetadata } from "@/lib/seo";
import { DeliveryPage } from "@/components/sections/DeliveryPage";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return INDUSTRIES.map(({ id }) => ({ slug: id }));
}

async function industry({ params }: Props) {
  const { slug } = await params;
  const item = INDUSTRIES.find((i) => i.id === slug) ?? notFound();
  return {
    ...item,
    path: "/industries/" + slug,
    title: item.name + " software development",
  };
}

export async function generateMetadata(props: Props) {
  const { title, path, description } = await industry(props);
  return buildMetadata({ title: title + " | Vortexcubes", path, description });
}

export default async function Page(props: Props) {
  const item = await industry(props);
  const [workflow, answer, metric] = pilots[item.id];
  return (
    <DeliveryPage
      title={item.title}
      path={item.path}
      summary={item.description}
      items={item.solutions}
      question={"Pilot project: " + workflow}
      answer={answer}
      label="What to measure"
      detail={metric}
    />
  );
}
