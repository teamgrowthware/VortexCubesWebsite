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
        eyebrow="[ OUR WORK / PORTFOLIO ]"
        title="Real interfaces, shipped products & verified campaign growth."
        description="Every project screenshot below is extracted directly from our supplied Company Profile, and every marketing metric comes straight from our Agency Portfolio report."
        primaryCta={{ label: "Have a Similar Idea? Let's Build It", href: "/contact" }}
      />
      <HalftoneDivider direction="dark-to-light" />
      <div className="pt-8 bg-alabaster">
        <FeaturedPortfolioSection showAll />
      </div>
      <HalftoneDivider direction="light-to-dark" />
      <GrowthProofSection />
    </>
  );
}

