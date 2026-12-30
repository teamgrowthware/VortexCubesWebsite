"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, MessageCircle, X } from "lucide-react";
import { MAIN_NAV, SITE } from "@/content/site";
import { SERVICES } from "@/content/services";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { cn, getWhatsAppUrl } from "@/lib/utils";

export function FloatingPillNav() {
  const pathname = usePathname();
  return <Navigation key={pathname} pathname={pathname} />;
}
function Navigation({pathname}:{pathname:string}){
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(()=>{
    function close(e:KeyboardEvent){if(e.key==="Escape"){setMobileOpen(false);setServicesOpen(false)}}
    document.addEventListener("keydown",close);
    return ()=>document.removeEventListener("keydown",close)
  },[]);

  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-4 sm:px-6 sm:pt-5 pointer-events-none">
        <nav
          aria-label="Primary"
          onMouseLeave={() => setServicesOpen(false)}
          className={cn(
            "pointer-events-auto relative flex w-full max-w-[1180px] items-center justify-between rounded-full border px-3 py-2 transition-all duration-300 sm:px-5",
            scrolled
              ? "border-white/14 bg-obsidian/90 shadow-[0_16px_48px_rgba(0,0,0,0.52)] backdrop-blur-xl"
              : "border-white/10 bg-graphite/76 shadow-[0_8px_32px_rgba(0,0,0,0.34)] backdrop-blur-md"
          )}
        >
          <Link
            href="/"
            className="flex items-center rounded-full px-1.5 py-1 transition-opacity hover:opacity-90"
            aria-label="Vortexcubes Home"
          >
            <BrandLogo variant="dark" compact />
          </Link>

          <div className="hidden items-center gap-0.5 lg:flex">
            {MAIN_NAV.map((item) => {
              const active =
                pathname === item.href ||
                pathname.startsWith(item.href + "/");
              if (item.label === "Services") {
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                  >
                    <Link
                      href={item.href}
                      onFocus={() => setServicesOpen(true)}
                      className={cn(
                        "relative inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors duration-200",
                        active ? "text-white" : "text-zinc-300 hover:text-white"
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="nav-active-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 -z-10 rounded-full border border-white/12 bg-white/10"
                        />
                      )}
                      <span>Services</span>
                      <ChevronDown className={cn("h-3 w-3 transition-transform", servicesOpen && "rotate-180")} />
                    </Link>

                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.98 }}
                          transition={{ duration: 0.18 }}
                          className="absolute left-1/2 top-full z-50 mt-3 w-[560px] -translate-x-1/2 rounded-3xl border border-white/12 bg-obsidian/96 p-4 shadow-[0_24px_80px_rgba(0,0,0,0.75)] backdrop-blur-2xl"
                        >
                          <div className="grid grid-cols-2 gap-1.5">
                            {SERVICES.slice(0, 8).map((s) => (
                              <Link
                                key={s.slug}
                                href={`/services/${s.slug}`}
                                className="group rounded-2xl border border-transparent p-3 transition-colors hover:border-white/10 hover:bg-graphite"
                              >
                                <p className="font-display text-sm font-semibold text-white group-hover:text-vortex transition-colors">
                                  {s.shortTitle}
                                </p>
                                <p className="mt-0.5 line-clamp-1 text-[11px] text-zinc-400">
                                  {s.eyebrow}
                                </p>
                              </Link>
                            ))}
                          </div>
                          <div className="mt-3 flex items-center justify-between border-t border-white/10 px-2 pt-3 text-xs">
                            <Link
                              href="/services"
                              className="inline-flex items-center gap-1 font-semibold text-vortex hover:text-vortex-soft"
                            >
                              View all {SERVICES.length} services
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </Link>
                            <Link
                              href="/book-consultation"
                              className="text-zinc-300 hover:text-white"
                            >
                              Book a Consultation →
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors duration-200",
                    active ? "text-white" : "text-zinc-300 hover:text-white"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-white/12 bg-white/10"
                    />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="group hidden items-center gap-1.5 rounded-full bg-vortex px-4 py-2 text-[13px] font-semibold text-white shadow-[0_4px_20px_rgba(255,116,31,0.35)] transition-all duration-200 hover:bg-vortex-hover sm:inline-flex"
            >
              Start a Project
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/6 text-white transition-colors hover:bg-white/12 lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-obsidian/98 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex min-h-full flex-col justify-between px-6 pb-8 pt-28">
              <div className="flex flex-col gap-1">
                <span className="font-mono-label mb-3 text-vortex">[ NAVIGATION ]</span>
                {[
                  { label: "Home", href: "/" },
                  ...MAIN_NAV,
                  { label: "Startup Support", href: "/startups" },
                  { label: "Book a Consultation", href: "/book-consultation" },
                ].map((item, idx) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.025 * idx }}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center justify-between border-b border-white/8 py-2.5 font-display text-xl font-medium",
                        pathname === item.href ? "text-vortex" : "text-white hover:text-vortex"
                      )}
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="h-4 w-4 opacity-50" />
                    </Link>
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 space-y-3">
                <div className="flex gap-3">
                  <Link href="/contact" className="flex flex-1 items-center justify-center gap-2 rounded-full bg-vortex px-5 py-3 text-sm font-semibold text-white">
                    Start a Project <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/6 px-5 py-3 text-sm font-medium text-white">
                    <MessageCircle className="h-4 w-4 text-emerald-400" /> WhatsApp
                  </a>
                </div>
                <p className="text-center text-xs text-zinc-400">
                  {SITE.email} · {SITE.managementPhone}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
