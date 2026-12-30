"use client";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
const id = process.env.NEXT_PUBLIC_GA_ID;
const subscribe = () => () => {};
export function Analytics() {
  const path = usePathname();
  const saved = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem("vc-analytics"),
    () => null,
  );
  const [choice, setChoice] = useState<string>();
  const value = choice ?? saved;
  if (!id || !/^G-[A-Z0-9]+$/.test(id) || path.startsWith("/admin"))
    return null;
  function choose(v: string) {
    localStorage.setItem("vc-analytics", v);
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
          Allow Google Analytics to measure site visits?{" "}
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
