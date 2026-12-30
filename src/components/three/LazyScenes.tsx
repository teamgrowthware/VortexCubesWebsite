"use client";

import { useLightweight } from "./useWebGLReady";
import dynamic from "next/dynamic";
import { InnovationNexusFallback } from "@/components/three/Fallbacks";

const CtaVortexFieldScene = dynamic(
  () => import("@/components/three/CtaVortexFieldScene"),
  { ssr: false },
);

const InnovationNexusScene = dynamic(
  () => import("@/components/three/InnovationNexusScene"),
  { ssr: false, loading: () => <InnovationNexusFallback /> },
);

export function LazyCtaVortexFieldScene() {
  return useLightweight() ? null : <CtaVortexFieldScene />;
}
export function LazyInnovationNexusScene() {
  return useLightweight() ? (
    <InnovationNexusFallback />
  ) : (
    <InnovationNexusScene />
  );
}
