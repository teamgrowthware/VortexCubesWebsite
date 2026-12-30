"use client";
import { useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce), (max-width: 767px)";
let webgl: boolean | undefined;
function subscribe(callback: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}
export function useLightweight() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => true,
  );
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
