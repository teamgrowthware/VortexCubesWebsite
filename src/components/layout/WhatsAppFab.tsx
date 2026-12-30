"use client";

import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/utils";
import { SITE } from "@/content/site";

export function WhatsAppFab() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with Vortexcubes Director on WhatsApp (${SITE.directorWhatsApp})`}
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-obsidian/90 px-4 py-2.5 text-xs font-semibold text-white shadow-[0_12px_32px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-all duration-200 hover:border-emerald-400/60 hover:bg-emerald-950/90 hover:scale-[1.03]"
    >
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
      </span>
      <MessageCircle className="h-4 w-4 text-emerald-400" />
      <span className="hidden sm:inline">WhatsApp Director</span>
    </a>
  );
}

