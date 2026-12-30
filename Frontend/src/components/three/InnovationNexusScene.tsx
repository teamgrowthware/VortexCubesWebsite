"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useWebGLReady } from "@/components/three/useWebGLReady";

function NexusNodes() {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  const nodes = useMemo(() => {
    const pts: [number, number, number][] = [
      [0, 0, 0],
      [1.45, 0.55, 0.4],
      [-1.4, -0.45, 0.5],
      [0.65, -1.35, -0.4],
      [-0.7, 1.3, -0.45],
      [0.15, 0.35, 1.45],
      [-0.25, -0.25, -1.45],
    ];
    return pts;
  }, []);

  const lineGeo = useMemo(() => {
    const verts: number[] = [];
    for (let i = 1; i < nodes.length; i++) {
      verts.push(...nodes[0], ...nodes[i]);
      const next = (i % (nodes.length - 1)) + 1;
      verts.push(...nodes[i], ...nodes[next]);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
    return geo;
  }, [nodes]);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.16;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0.18 + state.pointer.y * 0.2,
        0.05
      );
    }
    if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.12;
    if (ring2Ref.current) ring2Ref.current.rotation.z -= delta * 0.09;
  });

  return (
    <group ref={groupRef}>
      <lineSegments geometry={lineGeo}>
        <lineBasicMaterial color="#FF741F" transparent opacity={0.45} />
      </lineSegments>

      {nodes.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[i === 0 ? 0.24 : 0.12, 20, 20]} />
          <meshStandardMaterial
            color={i === 0 ? "#FF741F" : "#f4f4f5"}
            emissive={i === 0 ? "#FF741F" : "#ff9a4d"}
            emissiveIntensity={i === 0 ? 2.2 : 0.55}
            roughness={0.25}
            metalness={0.6}
          />
        </mesh>
      ))}

      <mesh ref={ring1Ref} rotation={[1.2, 0.3, 0]}>
        <torusGeometry args={[1.95, 0.008, 12, 100]} />
        <meshBasicMaterial color="#FF741F" transparent opacity={0.35} />
      </mesh>
      <mesh ref={ring2Ref} rotation={[0.4, 1.1, 0]}>
        <torusGeometry args={[2.2, 0.005, 12, 100]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.14} />
      </mesh>

      <pointLight color="#FF741F" intensity={16} distance={7} decay={2} />
    </group>
  );
}

import { InnovationNexusFallback } from "./Fallbacks";

export default function InnovationNexusScene() {
  const { supported, reducedMotion } = useWebGLReady();
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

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
      <div ref={ref} className="h-[300px] w-full sm:h-[360px]">
        <InnovationNexusFallback />
      </div>
    );
  }

  return (
    <div ref={ref} className="relative h-[300px] w-full sm:h-[380px]">
      <div className="pointer-events-none absolute inset-0 m-auto h-56 w-56 rounded-full bg-vortex/16 blur-[80px]" />
      <Canvas
        camera={{ position: [0, 0, 5.4], fov: 40 }}
        dpr={[1, 1.5]}
        frameloop={visible ? "always" : "never"}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[4, 4, 4]} intensity={1.6} />
        <NexusNodes />
      </Canvas>
    </div>
  );
}

