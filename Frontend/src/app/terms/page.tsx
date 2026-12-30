import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { HalftoneDivider } from "@/components/motion/HalftoneDivider";
import { SITE } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Terms & Conditions | Vortexcubes",
  description: "Terms governing use of the Vortexcubes website and engagement inquiries.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="[ LEGAL ]"
        title="Terms & Conditions"
        description="Effective date: December 2026. Guidelines governing use of this website and service inquiries."
      />
      <HalftoneDivider direction="dark-to-light" />
      <section className="bg-alabaster py-20 text-white">
        <div className="mx-auto max-w-[820px] space-y-8 px-6 sm:px-10 text-sm leading-relaxed text-zinc-300">
          <div>
            <h2 className="font-display text-2xl font-semibold text-white">1. Website Content</h2>
            <p className="mt-2">
              All text, design systems, graphics, and brand marks on {SITE.website} are owned by or licensed to {SITE.name}. Unauthorized reproduction or commercial redistribution is prohibited.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-white">2. Service Engagements & Proposals</h2>
            <p className="mt-2">
              Submitting a contact form does not constitute a binding contract. Project scope, pricing, timelines, intellectual property transfer, and confidentiality terms are governed exclusively by a mutually signed Statement of Work (SOW) or Master Services Agreement (MSA).
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-white">3. Startup & Advisory Disclaimer</h2>
            <p className="mt-2">
              While {SITE.name} supports investor-readiness preparation through technical execution and product prototyping, we do not provide regulated investment advice and do not guarantee fundraising or investment outcomes.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-white">4. Contact</h2>
            <p className="mt-2">
              Questions regarding these terms may be sent to{" "}
              <a href={`mailto:${SITE.email}`} className="font-semibold text-vortex hover:underline">
                {SITE.email}
              </a>{" "}
              or mailed to {SITE.address.full}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

