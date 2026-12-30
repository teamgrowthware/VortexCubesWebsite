import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[82vh] flex-col items-center justify-center bg-obsidian px-6 text-center text-white">
      <p className="font-mono-label text-vortex">[ 404 / Route Not Found ]</p>
      <h1 className="mt-4 font-display text-5xl font-semibold tracking-[-0.04em] sm:text-6xl">
        This page stepped out of orbit.
      </h1>
      <p className="mt-4 max-w-md text-sm text-zinc-400">
        The link you followed may have moved. Head back home or explore our
        services and portfolio.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-vortex px-6 py-3 text-sm font-semibold text-white hover:bg-vortex-hover"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
        <Link
          href="/contact"
          className="rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white hover:border-white/35"
        >
          Contact Us
        </Link>
      </div>
    </section>
  );
}

