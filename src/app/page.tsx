import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { HeroSection } from "@/components/sections/HeroSection";
import { GlobalPartnershipsSection } from "@/components/sections/GlobalPartnershipsSection";
import { ServicesEcosystemSection } from "@/components/sections/ServicesEcosystemSection";
import { FeaturedPortfolioSection } from "@/components/sections/FeaturedPortfolioSection";
import { GrowthProofSection } from "@/components/sections/GrowthProofSection";
import { TechEcosystemSection } from "@/components/sections/TechEcosystemSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { StartupPartnershipsSection } from "@/components/sections/StartupPartnershipsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import { LazyCtaVortexFieldScene } from "@/components/three/LazyScenes";
import { HalftoneDivider } from "@/components/motion/HalftoneDivider";
import { ScrollRevealHeading } from "@/components/motion/ScrollRevealHeading";
import { CLIENT_SEGMENTS, SITE } from "@/content/site";
import { articles } from "@/lib/store";
export const dynamic = "force-dynamic";
import { FAQS } from "@/content/faqs";
import { getWhatsAppUrl } from "@/lib/utils";

const PILLAR_VISUALS = [
  {
    title: "Enterprise Systems",
    tag: "ERP · CRM · HRMS",
    img: "/visuals/service-erp.jpg",
    href: "/services/enterprise-solutions",
  },
  {
    title: "Mobile Applications",
    tag: "iOS · Android · Flutter",
    img: "/visuals/service-mobile.jpg",
    href: "/services/mobile-applications",
  },
  {
    title: "UI/UX & Brand Studio",
    tag: "Systems · Motion · Design",
    img: "/visuals/service-design.jpg",
    href: "/services/ui-ux-creative-design",
  },
  {
    title: "Cloud & Infrastructure",
    tag: "AWS · Docker · K8s",
    img: "/visuals/service-cloud.jpg",
    href: "/services/cloud-devops",
  },
];

export default async function HomePage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="bg-obsidian text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* 01 · IMMERSIVE 3D HERO */}
      <HeroSection />

      {/* 02 · GLOBAL PARTNERSHIPS + INTERACTIVE 3D GLOBE */}
      <GlobalPartnershipsSection />

      {/* Kinetic capability marquee */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-y border-white/8 bg-graphite py-3.5 text-zinc-300"
      >
        <div className="animate-vc-marquee flex items-center gap-10 font-mono text-[11px] tracking-[0.2em] uppercase">
          {Array.from({ length: 2 }).map((_, dup) => (
            <div key={dup} className="flex items-center gap-10 pr-10">
              {[
                "Custom Software",
                "SaaS Platforms",
                "AI Agents",
                "Mobile Apps",
                "ERP · CRM · HRMS",
                "Cloud & DevOps",
                "UI/UX Systems",
                "Digital Growth",
                "White-Label Pods",
              ].map((item) => (
                <span key={item} className="inline-flex items-center gap-10 whitespace-nowrap">
                  <span>{item}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-vortex" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 03 · VISUAL PILLAR BENTO + WHO WE SERVE */}
      <section className="relative bg-obsidian py-20 text-white sm:py-28">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10">
          <span className="font-mono-label text-vortex">
            [ 03 / What We Build ]
          </span>
          <ScrollRevealHeading
            theme="dark"
            text="Design, engineering, AI & growth — delivered as one visual-first product studio."
            className="mt-4 max-w-4xl text-[clamp(1.9rem,3.6vw,3.2rem)] leading-[1.1] text-white"
          />

          {/* 4-Card Dark Mockup Showcase Bento */}
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PILLAR_VISUALS.map((p) => (
              <Link
                key={p.title}
                href={p.href}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-graphite transition-all hover:-translate-y-1 hover:border-vortex/50"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-obsidian">
                  <Image
                    src={p.img}
                    alt={p.title}
                    fill
                    sizes="(max-width: 1024px) 50vw, 310px"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-graphite/90 via-transparent to-transparent" />
                </div>
                <div className="flex items-end justify-between p-5 pt-2">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-vortex-soft">
                      {p.tag}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-semibold text-white">
                      {p.title}
                    </h3>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-colors group-hover:text-vortex" />
                </div>
              </Link>
            ))}
          </div>

          {/* Compact Who We Serve row */}
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {CLIENT_SEGMENTS.map((seg) => (
              <Link
                key={seg.title}
                href={seg.href}
                className="group flex items-center justify-between rounded-2xl border border-white/8 bg-graphite/60 px-5 py-4 transition-colors hover:border-vortex/40"
              >
                <div>
                  <span className="font-mono text-[10px] text-vortex">{seg.index}</span>
                  <p className="font-display text-base font-semibold text-white">
                    {seg.title}
                  </p>
                  <p className="text-[11px] text-zinc-500">{seg.subtitle}</p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-zinc-500 group-hover:text-vortex" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <HalftoneDivider />

      {/* 04 · SERVICES ECOSYSTEM (VISUAL MOCKUP SWITCHER) */}
      <ServicesEcosystemSection />

      <HalftoneDivider />

      {/* 05 · FEATURED PORTFOLIO (3D DEVICE FRAMES) */}
      <FeaturedPortfolioSection />

      <HalftoneDivider />

      {/* 06 · VERIFIED GROWTH & CREATIVE PROOF */}
      <GrowthProofSection />

      <HalftoneDivider />

      {/* 07 · ANIMATED ORBITAL TECHNOLOGY HUB (REAL OFFICIAL ICONS) */}
      <TechEcosystemSection />

      <HalftoneDivider />

      {/* 08 · INTERACTIVE 12 INDUSTRIES */}
      <IndustriesSection />

      <HalftoneDivider />

      {/* 09 · INTERACTIVE 7-STEP DEVELOPMENT PROCESS */}
      <ProcessSection />

      <HalftoneDivider />

      {/* 09B · WHY CHOOSE VORTEXCUBES */}
      <WhyChooseSection />

      <HalftoneDivider />

      {/* 10 · STARTUPS, WHITE-LABEL & PARTNERSHIPS */}
      <StartupPartnershipsSection />

      <HalftoneDivider />

      {/* 12 · VERIFIED TESTIMONIALS SLOT */}
      <TestimonialsSection />

      {/* 13 · INSIGHTS */}
      <section className="relative bg-obsidian py-20 text-white sm:py-24">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10">
          <div className="flex flex-col justify-between gap-4 pb-10 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono-label text-vortex">[ 13 / Insights ]</span>
              <h2 className="mt-2 font-display text-4xl font-semibold tracking-[-0.035em] text-white sm:text-5xl">
                Playbooks & engineering notes.
              </h2>
            </div>
            <Link
              href="/insights"
              className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/14 bg-graphite px-4 py-2 text-xs font-medium text-zinc-200 hover:border-vortex hover:text-vortex"
            >
              All articles
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {(await articles()).slice(0,4).map(item=>item.article).map((article) => (
              <Link
                key={article.slug}
                href={`/insights/${article.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-graphite/75 p-5 transition-all hover:border-vortex/50"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500">
                    <span className="text-vortex-soft">{article.category}</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="mt-3 font-display text-base font-semibold leading-snug text-white group-hover:text-vortex-soft transition-colors">
                    {article.title}
                  </h3>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-zinc-300 group-hover:text-vortex">
                  Read
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <HalftoneDivider />

      {/* 14 · FAQ */}
      <FaqSection />

      {/* 14B · FUNCTIONAL NEWSLETTER */}
      <NewsletterSection />

      {/* 15 · FINAL CTA WITH LIVE 3D PARTICLE & PRISM CENTERPIECE */}
      <section className="relative overflow-hidden bg-obsidian py-28 text-white sm:py-36">
        <LazyCtaVortexFieldScene />
        <div className="relative z-10 mx-auto max-w-[960px] px-6 text-center sm:px-10">
          <span className="font-mono-label text-vortex">
            [ 15 / Let&apos;s Engineer What&apos;s Next ]
          </span>
          <h2 className="mt-4 font-display text-[clamp(2.3rem,4.9vw,4.15rem)] font-semibold leading-[1.04] tracking-[-0.04em] text-white">
            Have an Idea? Let&apos;s Engineer Something Extraordinary.
          </h2>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-vortex px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_36px_rgba(255,116,31,0.42)] hover:bg-vortex-hover"
            >
              Start a Project
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/book-consultation"
              className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-obsidian/70 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md hover:border-vortex hover:text-vortex"
            >
              Book a Consultation
            </Link>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-950/35 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md hover:border-emerald-400"
            >
              <MessageCircle className="h-4 w-4 text-emerald-400" />
              Contact Our Team
            </a>
          </div>
          <p className="mt-6 font-mono text-xs text-zinc-400">
            {SITE.email} · Mgmt: {SITE.managementPhone} · WhatsApp: {SITE.directorWhatsApp}
          </p>
        </div>
      </section>
    </div>
  );
}
