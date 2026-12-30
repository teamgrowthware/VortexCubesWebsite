import { GLOBAL_MARKETS } from "@/content/site";
import { marketPath } from "@/content/delivery";
import { INDUSTRIES } from "@/content/industries";
import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/utils";
import { SERVICES } from "@/content/services";
import { GROWTH_CASES, PROJECTS } from "@/content/projects";
import { articles } from "@/lib/store";
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getSiteUrl();

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/technologies",
    "/industries",
    "/work",
    "/startups",
    "/partnerships",
    "/insights",
    "/contact",
    "/book-consultation",
    "/privacy-policy",
    "/terms",
  ].map((path) => ({
    url: `${base}${path}`,
    changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
    priority:
      path === "" ? 1 : path === "/work" || path === "/services" ? 0.9 : 0.75,
  }));

  const serviceRoutes = SERVICES.map((s) => ({
    url: `${base}/services/${s.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const projectRoutes = PROJECTS.map((p) => ({
    url: `${base}/work/${p.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const insightRoutes = (await articles())
    .map((item) => item.article)
    .map((a) => ({
      url: `${base}/insights/${a.slug}`,
      lastModified: new Date(a.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  const campaigns = GROWTH_CASES.map(({ id }) => ({
    url: base + "/work/campaigns/" + id,
  }));
  const sectors = INDUSTRIES.map(({ id }) => ({
    url: base + "/industries/" + id,
  }));
  const regions = GLOBAL_MARKETS.map(({ code }) => ({
    url: base + marketPath(code),
  }));
  return [
    ...staticRoutes,
    ...sectors,
    ...regions,
    ...serviceRoutes,
    ...projectRoutes,
    ...campaigns,
    ...insightRoutes,
  ];
}
