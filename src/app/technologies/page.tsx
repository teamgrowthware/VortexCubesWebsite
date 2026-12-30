import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { TechEcosystemSection } from "@/components/sections/TechEcosystemSection";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Technology Ecosystem — Modern Stack, AI, Cloud & Labs | Vortexcubes",
  description:
    "Explore Vortexcubes' technology capabilities across Frontend, Backend, Mobile, AI & Machine Learning, Databases, Cloud & DevOps, CMS & E-commerce, Design, plus 3D/WebGL, QA & IoT.",
  path: "/technologies",
});

export default function TechnologiesPage() {
  return (
    <>
      <PageHero
        eyebrow="[ TECHNOLOGY ECOSYSTEM ]"
        title="Proven tools chosen for performance, security, and maintainability."
        description="Click any technology node below to inspect how layers connect across web, mobile, AI, data, cloud infrastructure, and extended R&D labs."
        primaryCta={{ label: "Discuss Your Architecture", href: "/contact" }}
      />
      <TechEcosystemSection expanded />
    </>
  );
}

