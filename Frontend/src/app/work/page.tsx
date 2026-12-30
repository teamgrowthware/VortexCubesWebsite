import { RedesignComparison } from "@/components/portfolio/ProjectViewer";
import { ClientVideos } from "@/components/portfolio/ClientVideos";
import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { HalftoneDivider } from "@/components/motion/HalftoneDivider";
import { FeaturedPortfolioSection } from "@/components/sections/FeaturedPortfolioSection";
import { GrowthProofSection } from "@/components/sections/GrowthProofSection";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Our Work & Case Studies — Portfolio | Vortexcubes",
  description:
    "Explore Vortexcubes' verified portfolio of SaaS platforms, Web4 interfaces, e-commerce storefronts, editorial sites, and real Meta Ads, Google Ads & Instagram Reels growth proof.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageHero
        artwork="work"
        title="Explore the work behind each launch."
        description="Browse product screens, compare our homepage redesign and see what individual campaigns delivered."
        primaryCta={{ label: "Compare the redesign", href: "#redesign" }}
        secondaryCta={{ label: "Campaign results", href: "#campaigns" }}
      />
      <HalftoneDivider direction="dark-to-light" />
      <div className="pt-8 bg-alabaster">
        <FeaturedPortfolioSection showAll />
      </div>
      <HalftoneDivider direction="light-to-dark" />
      <RedesignComparison />
      <ClientVideos />
      <GrowthProofSection />
    </>
  );
}
