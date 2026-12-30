"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { useWebGLReady } from "@/components/three/useWebGLReady";

interface CubeData {
  basePos: [number, number, number];
  isGlass: boolean;
  isCore: boolean;
  dir: THREE.Vector3;
  phase: number;
}

function VortexCoreAssembly({ scrollProgress }: { scrollProgress: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const cubesRef = useRef<(THREE.Mesh | null)[]>([]);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const pointer = useRef({ x: 0, y: 0 });

  const cubes = useMemo<CubeData[]>(() => {
    const list: CubeData[] = [];
    const gap = 0.72;
    const glassSet = new Set(["1,1,1", "-1,1,1", "1,-1,1", "1,1,-1", "-1,-1,1", "0,1,0", "1,0,0"]);
    for (let x = -1; x <= 1; x++) {
      for (let y = -1; y <= 1; y++) {
        for (let z = -1; z <= 1; z++) {
          const isCore = x === 0 && y === 0 && z === 0;
          const isGlass = !isCore && glassSet.has(`${x},${y},${z}`);
          const basePos: [number, number, number] = [x * gap, y * gap, z * gap];
          const dir = new THREE.Vector3(x, y, z).normalize();
          if (dir.lengthSq() === 0) dir.set(0, 0, 0);
          list.push({
            basePos,
            isGlass,
            isCore,
            dir,
            phase: (x * 1.7 + y * 2.3 + z * 3.1) * 0.6,
          });
        }
      }
    }
    return list;
  }, []);

  const roundedGeo = useMemo(() => new THREE.BoxGeometry(0.62, 0.62, 0.62), []);
  const edgeGeo = useMemo(() => new THREE.EdgesGeometry(roundedGeo), [roundedGeo]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const g = groupRef.current;
    if (!g) return;

    pointer.current.x = THREE.MathUtils.lerp(pointer.current.x, state.pointer.x, 0.05);
    pointer.current.y = THREE.MathUtils.lerp(pointer.current.y, state.pointer.y, 0.05);

    g.rotation.y += delta * 0.16;
    g.rotation.x = THREE.MathUtils.lerp(
      g.rotation.x,
      0.42 + pointer.current.y * 0.22,
      0.06
    );
    g.rotation.z = THREE.MathUtils.lerp(
      g.rotation.z,
      -0.18 - pointer.current.x * 0.18,
      0.06
    );

    // Subtle breathing + scroll-based architectural expansion
    const scrollExpand = Math.min(scrollProgress * 0.55, 0.45);
    cubesRef.current.forEach((mesh, i) => {
      if (!mesh) return;
      const d = cubes[i];
      if (d.isCore) {
        const s = 0.85 + Math.sin(t * 2.4) * 0.06;
        mesh.scale.setScalar(s);
        return;
      }
      const breathe = Math.sin(t * 1.1 + d.phase) * 0.028;
      const dist = Math.max(0, breathe + scrollExpand * 0.9);
      mesh.position.set(
        d.basePos[0] + d.dir.x * dist,
        d.basePos[1] + d.dir.y * dist,
        d.basePos[2] + d.dir.z * dist
      );
    });

    if (ringARef.current) {
      ringARef.current.rotation.z = t * 0.12;
      ringARef.current.rotation.x = 1.15 + pointer.current.y * 0.15;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z = -t * 0.09;
      ringBRef.current.rotation.y = 0.85 + pointer.current.x * 0.15;
    }
  });

  return (
    <Float speed={1.2} rotationIntensity={0.08} floatIntensity={0.22}>
      <group ref={groupRef} scale={0.96}>
        {cubes.map((c, idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              cubesRef.current[idx] = el;
            }}
            position={c.basePos}
            geometry={roundedGeo}
          >
            {c.isCore ? (
              <meshStandardMaterial
                color="#FF741F"
                emissive="#FF741F"
                emissiveIntensity={2.8}
                roughness={0.2}
                metalness={0.1}
              />
            ) : c.isGlass ? (
              <meshPhysicalMaterial
                color="#261f1c"
                transmission={0.55}
                transparent
                opacity={0.78}
                thickness={0.7}
                roughness={0.14}
                metalness={0.18}
                emissive="#FF741F"
                emissiveIntensity={0.18}
              />
            ) : (
              <meshStandardMaterial
                color="#1f1f27"
                roughness={0.28}
                metalness={0.76}
              />
            )}
            {!c.isCore && (
              <lineSegments geometry={edgeGeo}>
                <lineBasicMaterial
                  color={c.isGlass ? "#FF9A4D" : "#52525b"}
                  transparent
                  opacity={c.isGlass ? 0.72 : 0.45}
                />
              </lineSegments>
            )}
          </mesh>
        ))}

        {/* Orbiting architectural rings */}
        <mesh ref={ringARef} rotation={[1.15, 0.25, 0]}>
          <torusGeometry args={[2.35, 0.006, 12, 128]} />
          <meshBasicMaterial color="#FF741F" transparent opacity={0.38} />
        </mesh>
        <mesh ref={ringBRef} rotation={[0.55, 0.85, 0]}>
          <torusGeometry args={[2.72, 0.004, 12, 128]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.16} />
        </mesh>

        {/* Warm internal point light */}
        <pointLight color="#FF741F" intensity={18} distance={7} decay={2} />
      </group>
    </Float>
  );
}

import { VortexCoreFallback } from "./Fallbacks";

export default function VortexCoreScene() {
  const { supported, reducedMotion } = useWebGLReady();
  const containerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(el);

    const onScroll = () => {
      const p = Math.min(Math.max(window.scrollY / (window.innerHeight * 0.9), 0), 1);
      setScrollProgress(p);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      obs.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  if (!supported || reducedMotion) {
    return (
      <div ref={containerRef} className="h-full w-full">
        <VortexCoreFallback />
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative h-full w-full">
      <div className="pointer-events-none absolute inset-0 m-auto h-[340px] w-[340px] rounded-full bg-vortex/16 blur-[100px]" />
      <Canvas
        camera={{ position: [0, 0.3, 6.2], fov: 36 }}
        dpr={[1, 1.5]}
        frameloop={visible ? "always" : "never"}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        className="h-full w-full"
      >
        <ambientLight intensity={0.62} />
        <directionalLight position={[5, 6, 4]} intensity={2.2} color="#fff5eb" />
        <directionalLight position={[-5, -2, -3]} intensity={1.6} color="#FF741F" />
        <Environment resolution={128} frames={1}>
          <Lightformer
            intensity={2}
            color="#ff9a4d"
            position={[4, 3, 2]}
            scale={[6, 6, 1]}
          />
          <Lightformer
            intensity={1.2}
            color="#ffffff"
            position={[-4, 4, 4]}
            scale={[5, 5, 1]}
          />
        </Environment>
        <VortexCoreAssembly scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  );
}

