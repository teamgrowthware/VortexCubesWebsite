import { MarketLinks } from "@/components/sections/DeliveryPage";
import { marketLanguages } from "@/content/delivery";
import { getSiteUrl } from "@/lib/utils";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Handshake } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { HalftoneDivider } from "@/components/motion/HalftoneDivider";
import { GlobalPartnershipsSection } from "@/components/sections/GlobalPartnershipsSection";
import { buildMetadata } from "@/lib/seo";

const meta = buildMetadata({
  title: "Partnerships & White-Label Development | Vortexcubes",
  description:
    "Scale your agency or business with Vortexcubes' NDA-protected white-label development, dedicated engineering pods, staff augmentation, and global technology partnerships.",
  path: "/partnerships",
});

export const metadata: Metadata = { ...meta, alternates: { ...meta.alternates, languages: marketLanguages(getSiteUrl()) } };

export default function PartnershipsPage() {
  return (
    <>
      <PageHero
        artwork="trails"
        title="A quiet, dependable engineering backbone for agencies & growing teams."
        description="Extend your delivery bandwidth across SaaS, web, mobile, AI, design, and digital growth—without increasing fixed overhead."
        primaryCta={{ label: "Discuss a Partnership", href: "/contact" }}
      />
      <HalftoneDivider direction="dark-to-light" />

      <section className="bg-alabaster py-20 text-white sm:py-28">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10">
          <div className="grid gap-6 lg:grid-cols-3">
            {[
              {
                tag: "AGENCIES",
                title: "White-Label Development",
                summary:
                  "Deliver under your own brand with strict NDAs, client-safe communication, and reliable milestone turnaround.",
                points: [
                  "Complete NDA & non-solicitation commitment",
                  "Plug directly into Slack, Linear, Jira, or Notion",
                  "Frontend, backend, mobile, Shopify & WordPress delivery",
                ],
              },
              {
                tag: "ENTERPRISES & SMES",
                title: "Dedicated Engineering Pods",
                summary:
                  "Spin up cross-functional product squads aligned directly to your quarterly roadmap and internal tech leads.",
                points: [
                  "Predictable monthly capacity with ramp flexibility",
                  "Senior oversight across architecture & QA",
                  "Direct collaboration across IST, UK, EU, US, AU & UAE windows",
                ],
              },
              {
                tag: "TALENT & HIRING",
                title: "Bench & Permanent Hiring",
                summary:
                  "Rapidly fill critical roles through vetted staff augmentation or end-to-end permanent hiring solutions.",
                points: [
                  "Role calibration & technical screening included",
                  "Engineers, UI/UX designers, QA & growth talent",
                  "Smooth onboarding & retention focus",
                ],
              },
            ].map((card) => (
              <div
                key={card.title}
                className="flex flex-col justify-between rounded-3xl border border-hairline-light bg-graphite/80 p-8"
              >
                <div>
                  <span className="font-mono-label text-vortex">{card.tag}</span>
                  <h2 className="mt-3 font-display text-2xl font-semibold text-white">
                    {card.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {card.summary}
                  </p>
                  <ul className="mt-6 space-y-2.5 text-sm text-white">
                    {card.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-vortex" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/contact"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-vortex"
                >
                  <Handshake className="h-4 w-4 text-vortex" />
                  Start a partner conversation
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <HalftoneDivider direction="light-to-dark" />
      <GlobalPartnershipsSection />
      <MarketLinks />
    </>
  );
}

