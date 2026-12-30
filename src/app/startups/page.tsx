import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Rocket } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { HalftoneDivider } from "@/components/motion/HalftoneDivider";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Startup Support & MVP Enablement | Vortexcubes",
  description:
    "Partner with Vortexcubes for idea validation, MVP development, scalable product engineering, investor-readiness support, and long-term startup technology collaboration.",
  path: "/startups",
});

export default function StartupsPage() {
  return (
    <>
      <PageHero
        eyebrow="[ STARTUP SUPPORT & COLLABORATION ]"
        title="Your Vision Deserves More Than Just Development."
        description="We partner with ambitious founders and growing businesses to transform raw ideas into scalable digital products built for real customers and sustainable momentum."
        primaryCta={{ label: "Let's Build Your Startup", href: "/contact" }}
        secondaryCta={{ label: "View SaaS Work", href: "/work" }}
      />
      <HalftoneDivider direction="dark-to-light" />

      <section className="bg-alabaster py-20 text-white sm:py-28">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                index: "01",
                title: "Idea Validation & Technical Consultation",
                desc: "Stress-test scope, user journeys, core risks, and build-vs-buy choices before committing full budget.",
              },
              {
                index: "02",
                title: "Lean MVP Development",
                desc: "Ship focused, real-world version-one products quickly using clean TypeScript, Next.js, Node/Python, and mobile stacks.",
              },
              {
                index: "03",
                title: "Full Product Engineering",
                desc: "Scale seamlessly beyond MVP with multi-tenant architecture, billing, role-based access, analytics, and automated QA.",
              },
              {
                index: "04",
                title: "Flexible Engagement Models",
                desc: "Start with a fixed-scope MVP sprint, evolve into a dedicated monthly pod, or extend an existing founding team.",
              },
              {
                index: "05",
                title: "Investor-Readiness Support",
                desc: "Prepare compelling clickable prototypes, polished product demos, technical architecture docs, and scalable roadmaps.",
              },
              {
                index: "06",
                title: "Long-Term Tech Partnership",
                desc: "Stay supported post-launch with ongoing iteration, DevOps reliability, hiring support, and growth campaigns.",
              },
            ].map((item) => (
              <div
                key={item.index}
                className="rounded-3xl border border-hairline-light bg-graphite/80 p-7"
              >
                <span className="font-mono text-xs font-semibold text-vortex">
                  {item.index}
                </span>
                <h2 className="mt-3 font-display text-xl font-semibold text-white">
                  {item.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-3xl border border-vortex/30 bg-graphite p-8 text-white sm:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-3">
                <div className="inline-flex items-center gap-2 font-mono text-xs text-vortex-soft">
                  <Rocket className="h-4 w-4" />
                  HONEST FOUNDER COMMITMENT
                </div>
                <h2 className="font-display text-2xl font-semibold sm:text-3xl">
                  Built for investor-ready quality — with realistic transparency.
                </h2>
                <p className="text-sm leading-relaxed text-zinc-300">
                  Where relevant and available, we share connections to potential
                  funding and business opportunities.{" "}
                  <strong className="text-white">
                    We do not guarantee funding or investment outcomes
                  </strong>
                  — instead, we focus relentlessly on engineering products worth
                  backing.
                </p>
                <ul className="grid gap-2 pt-2 text-xs text-zinc-300 sm:grid-cols-2">
                  {[
                    "100% IP & source-code ownership",
                    "NDA protection from first call",
                    "Clear milestone pricing & sprint demos",
                    "Direct leadership access",
                  ].map((p) => (
                    <li key={p} className="flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-vortex" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/contact"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-vortex px-7 py-3.5 text-sm font-semibold text-white hover:bg-vortex-hover"
              >
                Let&apos;s Build Your Startup
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

