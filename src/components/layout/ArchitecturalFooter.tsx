import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { GLOBAL_MARKETS, SITE } from "@/content/site";
import { SERVICES } from "@/content/services";
import { getWhatsAppUrl } from "@/lib/utils";

export function ArchitecturalFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-obsidian text-zinc-300">
      <div className="bg-arch-grid-dark pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-[1280px] px-6 pb-24 pt-20 sm:px-10 sm:pb-12">
        <div className="grid gap-12 border-b border-white/10 pb-14 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex">
              <BrandLogo variant="dark" showTagline />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
              {SITE.positioning}. End-to-end software engineering, SaaS product
              development, AI automation, design, and digital growth delivered from
              Indore, India to ambitious organizations worldwide.
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {GLOBAL_MARKETS.map((m) => (
                <span
                  key={m.code}
                  className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-zinc-300"
                >
                  <span>{m.flag}</span>
                  <span>{m.code}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2">
            <p className="font-mono-label mb-4 text-zinc-500">Company</p>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "About Us", href: "/about" },
                { label: "Our Work", href: "/work" },
                { label: "Technologies", href: "/technologies" },
                { label: "Industries", href: "/industries" },
                { label: "Startup Support", href: "/startups" },
                { label: "Partnerships", href: "/partnerships" },
                { label: "Insights", href: "/insights" },
                { label: "Book Consultation", href: "/book-consultation" },
                { label: "Contact", href: "/contact" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-zinc-400 transition-colors hover:text-vortex"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <p className="font-mono-label mb-4 text-zinc-500">Capabilities</p>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.slice(0, 7).map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-zinc-400 transition-colors hover:text-vortex"
                  >
                    {s.shortTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1 font-medium text-vortex hover:text-vortex-soft"
                >
                  View all 9 services
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-4">
            <p className="font-mono-label text-zinc-500">Connect</p>
            <div className="space-y-3 text-sm">
              <a
                href={`mailto:${SITE.email}`}
                className="flex items-start gap-2.5 text-zinc-300 transition-colors hover:text-vortex"
              >
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-vortex" />
                <span>{SITE.email}</span>
              </a>
              <a
                href={SITE.managementPhoneHref}
                className="flex items-start gap-2.5 text-zinc-300 transition-colors hover:text-vortex"
              >
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-vortex" />
                <span>
                  {SITE.managementPhone}
                  <span className="block text-[11px] text-zinc-500">
                    Management Contact
                  </span>
                </span>
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 text-zinc-300 transition-colors hover:text-emerald-400"
              >
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>
                  {SITE.directorWhatsApp}
                  <span className="block text-[11px] text-zinc-500">
                    Director · WhatsApp Only
                  </span>
                </span>
              </a>
              <div className="flex items-start gap-2.5 text-zinc-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-vortex" />
                <span className="leading-relaxed">
                  {SITE.address.line1}
                  <br />
                  {SITE.address.line2}
                  <br />
                  {SITE.address.line3}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar (padded right so floating WhatsApp button never overlaps legal links) */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-zinc-500 sm:flex-row sm:items-center sm:pr-44">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>© {year} {SITE.name}. All rights reserved.</span>
            <span className="hidden text-zinc-700 sm:inline">|</span>
            <span className="font-mono text-[11px] text-zinc-500">
              {SITE.address.coordinates} · INDORE, IN
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              Instagram ({SITE.socialHandle})
            </a>
            <Link href="/privacy-policy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

