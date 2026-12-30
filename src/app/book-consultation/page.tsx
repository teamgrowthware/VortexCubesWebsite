import type { Metadata } from "next";
import { CheckCircle2, Mail, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { HalftoneDivider } from "@/components/motion/HalftoneDivider";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { SITE } from "@/content/site";
import { buildMetadata } from "@/lib/seo";
import { getWhatsAppUrl } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "Book a Consultation | Vortexcubes",
  description:
    "Schedule a 30-minute technical discovery call with Vortexcubes to discuss your SaaS product, MVP, AI automation, enterprise software, or white-label partnership.",
  path: "/book-consultation",
});

export default function BookConsultationPage() {
  return (
    <>
      <PageHero
        eyebrow="[ BOOK A CONSULTATION ]"
        title="Schedule a focused 30-minute discovery call."
        description="Speak directly with our technical & product leadership to validate scope, architecture, timeline, and recommended engagement model."
      />
      <HalftoneDivider />

      <section className="bg-obsidian py-16 text-white sm:py-24">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl border border-white/10 bg-graphite/80 p-7 space-y-4">
                <p className="font-mono-label text-vortex">What We&apos;ll Cover</p>
                {[
                  "Product vision, core users & priority milestones",
                  "Recommended technology stack & architecture",
                  "Realistic timeline, team shape & budget range",
                  "MVP, white-label, or dedicated pod fit",
                ].map((pt) => (
                  <div key={pt} className="flex items-start gap-2.5 text-sm text-zinc-300">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-vortex" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>

              <div className="rounded-3xl border border-white/10 bg-graphite/80 p-7 space-y-4 text-sm">
                <p className="font-mono-label text-zinc-400">Prefer Direct Contact?</p>
                <a href={`mailto:${SITE.email}`} className="flex items-center gap-2.5 text-zinc-200 hover:text-vortex">
                  <Mail className="h-4 w-4 text-vortex" />
                  {SITE.email}
                </a>
                <a href={SITE.managementPhoneHref} className="flex items-center gap-2.5 text-zinc-200 hover:text-vortex">
                  <Phone className="h-4 w-4 text-vortex" />
                  {SITE.managementPhone} (Management)
                </a>
                <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-emerald-300 hover:text-emerald-200">
                  <MessageCircle className="h-4 w-4" />
                  {SITE.directorWhatsApp} (Director WhatsApp)
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ConsultationForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

