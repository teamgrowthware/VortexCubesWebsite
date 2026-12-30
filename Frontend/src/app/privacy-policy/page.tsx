import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { HalftoneDivider } from "@/components/motion/HalftoneDivider";
import { SITE } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy | Vortexcubes",
  description: "How Vortexcubes collects, uses, and protects personal information submitted through our website.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        title="Privacy Policy"
        description="Effective date: December 2026. Transparency regarding how Vortexcubes handles inquiry data and website analytics."
      />
      <HalftoneDivider direction="dark-to-light" />
      <section className="bg-alabaster py-20 text-white">
        <div className="mx-auto max-w-[820px] space-y-8 px-6 sm:px-10 text-sm leading-relaxed text-zinc-300">
          <div>
            <h2 className="font-display text-2xl font-semibold text-white">1. Information We Collect</h2>
            <p className="mt-2">
              When you submit a project inquiry on {SITE.website}, we collect the information you provide voluntarily: your name, work email, optional phone number, company name, project category, budget range, engagement model, and project description.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-white">2. How We Use Information</h2>
            <p className="mt-2">
              Submitted details are used strictly to evaluate your project inquiry, respond with relevant consultation or proposals, and communicate regarding requested services. We do not sell or rent personal contact details to third parties.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-white">3. Data Security & Retention</h2>
            <p className="mt-2">
              We store your inquiry and any consultation preferences in our database. Our email provider may process inquiry notifications. If you subscribe, we store your email and signup time. Contact us to unsubscribe. With your permission, Google Analytics measures page visits, contact link clicks and successful form submissions. Our custom events report the contact method without the contents of your form. You can change your choice below. The FAQ assistant matches questions in your browser. If you opt into AI answers, your question is sent to our model provider. Information is retained only as long as necessary to fulfill business inquiries, contractual obligations, or legal requirements.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-white">4. Your Rights & Contact</h2>
            <p className="mt-2">
              To request access, correction, or deletion of your personal information, email{" "}
              <a href={`mailto:${SITE.email}`} className="font-semibold text-vortex hover:underline">
                {SITE.email}
              </a>{" "}
              or write to {SITE.name}, {SITE.address.full}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

