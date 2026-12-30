"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useWebGLReady } from "@/components/three/useWebGLReady";

function FloatingParticleField() {
  const pointsRef = useRef<THREE.Points>(null);
  const prismRef = useRef<THREE.Group>(null);

  const particleGeo = useMemo(() => {
    const count = 420;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random distribution (SSR-safe)
      const s = Math.sin(i * 12.9898) * 43758.5453;
      const r1 = s - Math.floor(s);
      const s2 = Math.sin(i * 78.233) * 19642.349;
      const r2 = s2 - Math.floor(s2);
      const s3 = Math.sin(i * 45.164) * 28461.123;
      const r3 = s3 - Math.floor(s3);
      pos[i * 3] = (r1 - 0.5) * 12;
      pos[i * 3 + 1] = (r2 - 0.5) * 6.5;
      pos[i * 3 + 2] = (r3 - 0.5) * 5;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return geo;
  }, []);

  const octEdges = useMemo(
    () => new THREE.EdgesGeometry(new THREE.OctahedronGeometry(1.55, 0)),
    []
  );
  const innerEdges = useMemo(
    () => new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.95, 0)),
    []
  );

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.03;
      pointsRef.current.rotation.x = THREE.MathUtils.lerp(
        pointsRef.current.rotation.x,
        state.pointer.y * 0.14,
        0.04
      );
    }
    if (prismRef.current) {
      prismRef.current.rotation.y += delta * 0.14;
      prismRef.current.rotation.x = THREE.MathUtils.lerp(
        prismRef.current.rotation.x,
        state.pointer.y * 0.28,
        0.05
      );
      prismRef.current.rotation.z = THREE.MathUtils.lerp(
        prismRef.current.rotation.z,
        -state.pointer.x * 0.22,
        0.05
      );
    }
  });

  return (
    <>
      <points ref={pointsRef} geometry={particleGeo}>
        <pointsMaterial
          color="#FF9A4D"
          size={0.038}
          transparent
          opacity={0.45}
          sizeAttenuation
        />
      </points>
      <group ref={prismRef}>
        <lineSegments geometry={octEdges}>
          <lineBasicMaterial color="#FF741F" transparent opacity={0.42} />
        </lineSegments>
        <lineSegments geometry={innerEdges}>
          <lineBasicMaterial color="#ffffff" transparent opacity={0.18} />
        </lineSegments>
        <mesh>
          <sphereGeometry args={[0.26, 20, 20]} />
          <meshBasicMaterial color="#FF741F" transparent opacity={0.85} />
        </mesh>
      </group>
    </>
  );
}

export default function CtaVortexFieldScene() {
  const { supported, reducedMotion } = useWebGLReady();
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  if (!supported || reducedMotion) {
    return (
      <div
        ref={ref}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,116,31,0.18)_0%,transparent_58%)]"
      />
    );
  }

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,116,31,0.16)_0%,transparent_58%)]" />
      <Canvas
        camera={{ position: [0, 0, 5.2], fov: 46 }}
        dpr={[1, 1.5]}
        frameloop={visible ? "always" : "never"}
        gl={{ antialias: true, alpha: true }}
        className="h-full w-full opacity-80"
      >
        <FloatingParticleField />
      </Canvas>
    </div>
  );
}

