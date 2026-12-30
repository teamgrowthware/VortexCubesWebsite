import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function PageHero({
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
}: {
  eyebrow: string;
  title: string;
  description: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}) {
  return (
    <section className="relative overflow-hidden bg-obsidian pb-20 pt-36 text-white sm:pb-24 sm:pt-44">
      <div className="bg-arch-grid-dark pointer-events-none absolute inset-0 opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-6%] top-12 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(255,116,31,0.16)_0%,transparent_70%)] blur-2xl"
      />
      <div className="relative mx-auto max-w-[1280px] px-6 sm:px-10">
        <span className="font-mono-label text-vortex">{eyebrow}</span>
        <h1 className="mt-4 max-w-4xl font-display text-[clamp(2.4rem,5vw,4.25rem)] font-semibold leading-[1.04] tracking-[-0.04em] text-white">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
          {description}
        </p>
        {(primaryCta || secondaryCta) && (
          <div className="mt-8 flex flex-wrap gap-3">
            {primaryCta && (
              <Link
                href={primaryCta.href}
                className="inline-flex items-center gap-2 rounded-full bg-vortex px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-vortex-hover"
              >
                {primaryCta.label}
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
            {secondaryCta && (
              <Link
                href={secondaryCta.href}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-medium text-white transition-colors hover:border-white/30"
              >
                {secondaryCta.label}
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

