"use client";
import { useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce), (max-width: 767px)";
let webgl: boolean | undefined;
function subscribe(callback: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}
function preferLightweight() {
  const { connection } = navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string };
  };
  return (
    window.matchMedia(query).matches ||
    Boolean(connection?.saveData) ||
    ["slow-2g", "2g"].includes(connection?.effectiveType ?? "") ||
    !supportsGL()
  );
}

export function useLightweight() {
  return useSyncExternalStore(subscribe, preferLightweight, () => true);
}
function supportsGL() {
  if (webgl === undefined) {
    const gl = document.createElement("canvas").getContext("webgl2");
    webgl = Boolean(gl);
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  }
  return webgl;
}
export function useWebGLReady() {
  const reducedMotion = useLightweight();
  return { reducedMotion, supported: !reducedMotion && supportsGL() };
}
