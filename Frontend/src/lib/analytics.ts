export const measurementId = process.env.NEXT_PUBLIC_GA_ID?.trim();

type EventName = "generate_lead" | "newsletter_signup" | "contact_click";
type Source =
  "project" | "consultation" | "newsletter" | "whatsapp" | "phone" | "email";

export function readConsent() {
  try {
    return localStorage.getItem("vc-analytics");
  } catch {
    return null;
  }
}

export function trackEvent(event: EventName, source: Source) {
  if (
    !measurementId ||
    window.self !== window.top ||
    location.pathname.startsWith("/admin") ||
    readConsent() !== "yes"
  )
    return;
  const ga = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
  ga?.("event", event, { contact_method: source });
}
