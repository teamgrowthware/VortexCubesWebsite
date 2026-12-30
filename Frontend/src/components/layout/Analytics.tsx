"use client";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { measurementId as id, readConsent, trackEvent } from "@/lib/analytics";
import { useEffect, useState, useSyncExternalStore } from "react";

const subscribe = () => () => {};
export function Analytics() {
  const path = usePathname();
  const saved = useSyncExternalStore(
    subscribe,
    () => (window.self === window.top ? readConsent() : "embedded"),
    () => null,
  );
  const [choice, setChoice] = useState<string>();
  const value = choice ?? saved;
  const enabled =
    !!id &&
    /^G-[A-Z0-9]+$/.test(id) &&
    !path.startsWith("/admin") &&
    saved !== "embedded";
  useEffect(() => {
    if (!id) return;
    const active = enabled && value === "yes";
    Object.assign(window, { ["ga-disable-" + id]: !active });
    if (!active) return;
    function click(e: MouseEvent) {
      const link = e.target instanceof Element ? e.target.closest("a") : null;
      if (!link) return;
      if (link.hostname === "wa.me") trackEvent("contact_click", "whatsapp");
      else if (link.protocol === "tel:") trackEvent("contact_click", "phone");
      else if (link.protocol === "mailto:")
        trackEvent("contact_click", "email");
    }
    document.addEventListener("click", click, true);
    return () => document.removeEventListener("click", click, true);
  }, [enabled, value]);
  if (!enabled) return null;
  function choose(v: string) {
    try {
      localStorage.setItem("vc-analytics", v);
    } catch {
      v = "no";
    }
    setChoice(v);
    if (v === "no" && value === "yes") window.location.reload();
  }
  return (
    <>
      {value === "yes" && (
        <>
          <Script src={"https://www.googletagmanager.com/gtag/js?id=" + id} />
          <Script id="vc-ga">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${id}');`}</Script>
        </>
      )}
      {(!value || path === "/privacy-policy") && (
        <div className="bg-graphite p-5 text-sm text-center border-t border-white/15 pb-24">
          Allow Google Analytics to measure visits, contact clicks and
          successful form submissions?{" "}
          <button className="p-3 text-vortex" onClick={() => choose("yes")}>
            Allow
          </button>
          <button className="p-3" onClick={() => choose("no")}>
            Decline
          </button>{" "}
          {value && "Saved: " + value}
        </div>
      )}
    </>
  );
}
