"use client";

import { useLightweight } from "./useWebGLReady";
import { useRef } from "react";
import { useInView } from "motion/react";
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
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { once: true, margin: "400px" });
  const light = useLightweight();
  return (
    <div ref={ref} className="pointer-events-none absolute inset-0">
      {near && !light && <CtaVortexFieldScene />}
    </div>
  );
}
export function LazyInnovationNexusScene() {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { once: true, margin: "400px" });
  return (
    <div ref={ref} className="h-full">
      {useLightweight() || !near ? (
        <InnovationNexusFallback />
      ) : (
        <InnovationNexusScene />
      )}
    </div>
  );
}
