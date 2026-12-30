import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { HalftoneDivider } from "@/components/motion/HalftoneDivider";
import { ProjectInquiryForm } from "@/components/forms/ProjectInquiryForm";
import { SITE } from "@/content/site";
import { buildMetadata } from "@/lib/seo";
import { getWhatsAppUrl } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us — Start a Project | Vortexcubes",
  description:
    "Reach Vortexcubes for custom software, SaaS, AI automation, mobile apps, ERP/CRM, white-label partnerships, or digital growth. Indore HQ serving clients worldwide.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="[ CONTACT & LEAD INQUIRY ]"
        title="Let's build something extraordinary together."
        description="Share your product goals, timeline, or partnership model. Our leadership team responds promptly with practical recommendations."
      />
      <HalftoneDivider direction="dark-to-light" />

      <section className="bg-alabaster py-20 text-white sm:py-28">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Direct Contact Cards */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-3xl border border-hairline-light bg-graphite p-7 text-white space-y-6">
                <p className="font-mono-label text-vortex">Direct Channels</p>

                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-colors hover:border-vortex"
                >
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-vortex" />
                  <div>
                    <p className="text-xs text-zinc-400">Official Email</p>
                    <p className="font-display text-base font-semibold text-white">
                      {SITE.email}
                    </p>
                  </div>
                </a>

                <a
                  href={SITE.managementPhoneHref}
                  className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-colors hover:border-vortex"
                >
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-vortex" />
                  <div>
                    <p className="text-xs text-zinc-400">Management Contact</p>
                    <p className="font-display text-base font-semibold text-white">
                      {SITE.managementPhone}
                    </p>
                  </div>
                </a>

                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3.5 rounded-2xl border border-emerald-400/30 bg-emerald-950/30 p-4 transition-colors hover:border-emerald-400"
                >
                  <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  <div>
                    <p className="text-xs text-emerald-300/90">
                      Director Contact (WhatsApp Only)
                    </p>
                    <p className="font-display text-base font-semibold text-white">
                      {SITE.directorWhatsApp}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 border-t border-white/10 pt-5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-vortex" />
                  <div className="text-sm leading-relaxed text-zinc-300">
                    <p className="font-semibold text-white">Indore Office</p>
                    <p>{SITE.address.line1}</p>
                    <p>{SITE.address.line2}</p>
                    <p>{SITE.address.line3}</p>
                  </div>
                </div>
              </div>

              {/* Embedded Interactive Indore Map */}
              <div className="overflow-hidden rounded-3xl border border-hairline-light bg-graphite/80 shadow-sm">
                <iframe
                  title="Vortexcubes Office — Mahalaxmi Nagar, Indore"
                  src="https://maps.google.com/maps?q=Mbience%20Cafe%20Mahalaxmi%20Nagar%20Indore%20452010&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  className="h-[260px] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Right Functional Inquiry Form */}
            <div className="lg:col-span-7">
              <ProjectInquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

