import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Globe2, MapPin } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { HalftoneDivider } from "@/components/motion/HalftoneDivider";
import { GlobalPartnershipsSection } from "@/components/sections/GlobalPartnershipsSection";
import { LazyInnovationNexusScene } from "@/components/three/LazyScenes";
import { APPROACH_STEPS, SITE } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About Us — Technology Partner in Indore Serving Global Markets | Vortexcubes",
  description:
    "Learn about Vortexcubes' mission, vision, four integrated pillars (Development, Marketing, Content Creation, Staffing), verified delivery metrics, and global client partnerships.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="[ ABOUT VORTEXCUBES ]"
        title="A technology partner built for execution, clarity & long-term impact."
        description="Based in Indore, Madhya Pradesh, India, Vortexcubes unites software engineering, product design, digital growth, content creation, and staffing under one accountable roof."
        primaryCta={{ label: "Start a Project", href: "/contact" }}
        secondaryCta={{ label: "Explore Our Work", href: "/work" }}
      />
      <HalftoneDivider direction="dark-to-light" />

      <section className="bg-alabaster py-20 text-white sm:py-28">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <span className="font-mono-label text-vortex">Who We Are</span>
              <h2 className="font-display text-3xl font-semibold leading-tight tracking-[-0.03em] sm:text-4xl">
                Cost-effective, execution-focused engineering for global growth.
              </h2>
              <p className="text-base leading-relaxed text-zinc-300">
                We don&apos;t position ourselves as an outsourced ticket factory.
                Vortexcubes partners directly with founders, SMEs, enterprises,
                and international agencies to transform ideas into scalable digital
                products, automate operations, and grow customer demand.
              </p>
              <div className="flex items-start gap-2.5 rounded-2xl border border-hairline-light bg-graphite/80 p-5 text-sm text-zinc-300">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-vortex" />
                <span>
                  <strong className="text-white">Indore Headquarters:</strong>{" "}
                  {SITE.address.full}
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-white/10 bg-graphite/60 p-4">
                <div className="mb-1 flex items-center justify-between px-2 font-mono text-[10px] text-zinc-500">
                  <span>INNOVATION & TEAMWORK NEXUS</span>
                  <span>INTERACTIVE 3D</span>
                </div>
                <LazyInnovationNexusScene />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-12">
              <div className="rounded-3xl border border-hairline-light bg-graphite/80 p-7">
                <p className="font-mono-label text-vortex">Our Mission</p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  Empower ambitious startups and businesses with dependable
                  engineering, sharp design, practical AI, and transparent digital
                  growth that turns complex technology into real business leverage.
                </p>
              </div>
              <div className="rounded-3xl border border-hairline-light bg-graphite/80 p-7">
                <p className="font-mono-label text-vortex">Our Vision</p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  Build technology without borders—earning trust as a long-term
                  global digital transformation and product engineering partner
                  recognized for craft, honesty, and execution speed.
                </p>
              </div>
              <div className="sm:col-span-2 rounded-3xl border border-hairline-light bg-graphite p-7 text-white">
                <div className="flex flex-wrap items-center justify-between gap-6">
                  {SITE.verifiedStats.map((s) => (
                    <div key={s.label}>
                      <p className="font-display text-4xl font-semibold text-white">
                        {s.value.replace("+", "")}
                        <span className="text-vortex">+</span>
                      </p>
                      <p className="text-sm text-zinc-300">{s.label}</p>
                      <p className="text-xs text-zinc-500">{s.detail}</p>
                    </div>
                  ))}
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <Globe2 className="h-4 w-4 text-vortex" />
                    <span>Remote partnerships · 6 markets</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Why choose Vortexcubes */}
          <div className="mt-20 border-t border-hairline-light pt-16">
            <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-white">
              Why Businesses Choose Vortexcubes
            </h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: "Four Pillars Unified",
                  desc: "Development, Marketing, Content Creation, and Staffing work as one aligned team.",
                },
                {
                  title: "Transparent Ownership",
                  desc: "100% custom IP ownership, clean Git workflows, and plain-language reporting.",
                },
                {
                  title: "Global Collaboration",
                  desc: "Structured async rituals and timezone overlaps supporting US, UK, AU, CA & UAE.",
                },
                {
                  title: "Outcome-Driven Builds",
                  desc: "Every architecture and design choice serves business growth—not vanity complexity.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-3xl border border-hairline-light bg-graphite/80 p-6"
                >
                  <CheckCircle2 className="h-5 w-5 text-vortex" />
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Delivery Methodology */}
          <div className="mt-20 border-t border-hairline-light pt-16">
            <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-white">
              How We Work
            </h2>
            <div className="mt-8 grid gap-4 md:grid-cols-5">
              {APPROACH_STEPS.map((s) => (
                <div
                  key={s.step}
                  className="rounded-2xl border border-hairline-light bg-graphite/80 p-5"
                >
                  <span className="font-mono text-xs font-semibold text-vortex">
                    {s.step}
                  </span>
                  <h3 className="mt-2 font-display text-base font-semibold text-white">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                    {s.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Team section note (no fake bios) */}
          <div className="mt-16 flex flex-col items-start justify-between gap-4 rounded-3xl border border-hairline-light bg-graphite/80 p-8 sm:flex-row sm:items-center">
            <div className="max-w-2xl">
              <p className="font-mono-label text-vortex">Our Team & Leadership</p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                Multidisciplinary engineers, designers, marketers & producers.
              </h3>
              <p className="mt-2 text-sm text-zinc-400">
                Work directly with our leadership team via Management (+91 79749
                94741) or Director WhatsApp (+91 70498 20057) from kickoff through
                post-launch scale.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-vortex px-6 py-3 text-sm font-semibold text-white hover:bg-vortex-hover"
            >
              Meet With Us
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <HalftoneDivider direction="light-to-dark" />
      <GlobalPartnershipsSection />
    </>
  );
}

