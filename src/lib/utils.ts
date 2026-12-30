import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getWhatsAppUrl(message?: string) {
  const num = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "917049820057").replace(/\D/g, "");
  const text = encodeURIComponent(
    message || "Hi Vortexcubes, I'd like to discuss a technology project with your team."
  );
  return `https://wa.me/${num}?text=${text}`;
}

export function getSiteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL || "https://www.vortexcubes.com").replace(/\/$/, "");
}

