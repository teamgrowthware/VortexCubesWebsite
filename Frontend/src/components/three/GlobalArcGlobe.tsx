"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { GLOBAL_MARKETS, type GlobalMarket } from "@/content/site";
import { useWebGLReady } from "@/components/three/useWebGLReady";

const GLOBE_RADIUS = 2.0;

function latLngToVec3(lat: number, lng: number, radius = GLOBE_RADIUS) {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lng + 180) * Math.PI) / 180;
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

function buildArcPoints(from: THREE.Vector3, to: THREE.Vector3, segments = 48) {
  const mid = from.clone().add(to).multiplyScalar(0.5);
  const dist = from.distanceTo(to);
  mid.normalize().multiplyScalar(GLOBE_RADIUS + 0.32 + dist * 0.16);
  const curve = new THREE.QuadraticBezierCurve3(from, mid, to);
  return curve.getPoints(segments);
}

function GlobeParticles({ activeCode }: { activeCode: string }) {
  const groupRef = useRef<THREE.Group>(null);
  const packetRefs = useRef<(THREE.Mesh | null)[]>([]);

  // Fibonacci sphere dot matrix for sleek architectural world globe
  const dotGeometry = useMemo(() => {
    const count = 1650;
    const positions = new Float32Array(count * 3);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = golden * i;
      const x = Math.cos(theta) * radius;
      const z = Math.sin(theta) * radius;
      positions[i * 3] = x * GLOBE_RADIUS;
      positions[i * 3 + 1] = y * GLOBE_RADIUS;
      positions[i * 3 + 2] = z * GLOBE_RADIUS;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  const indorePos = useMemo(() => latLngToVec3(22.7196, 75.8577, GLOBE_RADIUS + 0.03), []);

  const arcs = useMemo(() => {
    return GLOBAL_MARKETS.filter((m) => m.code !== "IN").map((m) => {
      const target = latLngToVec3(m.lat, m.lng, GLOBE_RADIUS + 0.03);
      const pts = buildArcPoints(indorePos, target, 48);
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      return {
        code: m.code,
        target,
        pts,
        geo,
      };
    });
  }, [indorePos]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.08;
    }
    arcs.forEach((arc, i) => {
      const mesh = packetRefs.current[i];
      if (!mesh) return;
      const progress = (t * 0.28 + i * 0.19) % 1;
      const idx = Math.min(
        Math.floor(progress * (arc.pts.length - 1)),
        arc.pts.length - 1
      );
      mesh.position.copy(arc.pts[idx]);
    });
  });

  return (
    // Orient sphere so India faces the viewer cleanly on first paint
    <group ref={groupRef} rotation={[0.28, -2.55, 0]}>
      {/* Solid dark inner core occluding rear dots subtly */}
      <mesh>
        <sphereGeometry args={[GLOBE_RADIUS - 0.03, 48, 48]} />
        <meshStandardMaterial
          color="#101016"
          roughness={0.78}
          metalness={0.22}
        />
      </mesh>

      {/* Latitude/longitude hairline grid */}
      <mesh>
        <sphereGeometry args={[GLOBE_RADIUS - 0.005, 24, 16]} />
        <meshBasicMaterial
          color="#ffffff"
          wireframe
          transparent
          opacity={0.07}
        />
      </mesh>

      {/* Dotted matrix surface */}
      <points geometry={dotGeometry}>
        <pointsMaterial
          color="#e4e4e7"
          size={0.038}
          transparent
          opacity={0.68}
          sizeAttenuation
        />
      </points>

      {/* Indore HQ Beacon */}
      <mesh position={indorePos}>
        <sphereGeometry args={[0.068, 16, 16]} />
        <meshBasicMaterial color="#FF741F" />
      </mesh>
      <mesh position={indorePos}>
        <sphereGeometry args={[0.13, 16, 16]} />
        <meshBasicMaterial color="#FF741F" transparent opacity={0.28} />
      </mesh>

      {/* Partner markers & glowing trajectories */}
      {arcs.map((arc, i) => {
        const isHighlighted = activeCode === arc.code || activeCode === "IN";
        return (
          <group key={arc.code}>
            <line>
              <primitive object={arc.geo} attach="geometry" />
              <lineBasicMaterial
                color={isHighlighted ? "#FF741F" : "#FF9A4D"}
                transparent
                opacity={isHighlighted ? 0.95 : 0.36}
              />
            </line>
            {/* Glowing traveling pulse packet */}
            <mesh
              ref={(el) => {
                packetRefs.current[i] = el;
              }}
            >
              <sphereGeometry args={[isHighlighted ? 0.048 : 0.032, 12, 12]} />
              <meshBasicMaterial color={isHighlighted ? "#ffffff" : "#FF9A4D"} />
            </mesh>
            {/* Destination pin */}
            <mesh position={arc.target}>
              <sphereGeometry args={[isHighlighted ? 0.056 : 0.038, 14, 14]} />
              <meshBasicMaterial color={isHighlighted ? "#FF741F" : "#ff9a4d"} />
            </mesh>
            {isHighlighted && (
              <mesh position={arc.target}>
                <sphereGeometry args={[0.11, 14, 14]} />
                <meshBasicMaterial color="#FF741F" transparent opacity={0.25} />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
}

import { GlobeFallback } from "./Fallbacks";

export default function GlobalArcGlobe({
  activeMarket,
}: {
  activeMarket: GlobalMarket;
}) {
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
      <div ref={ref} className="h-[340px] w-full sm:h-[440px]">
        <GlobeFallback activeMarket={activeMarket} />
      </div>
    );
  }

  return (
    <div ref={ref} className="relative h-[340px] w-full sm:h-[460px] cursor-grab active:cursor-grabbing">
      <div className="pointer-events-none absolute inset-0 m-auto h-72 w-72 rounded-full bg-vortex/12 blur-[110px]" />
      <Canvas
        camera={{ position: [0, 0.35, 5.4], fov: 40 }}
        dpr={[1, 1.5]}
        frameloop={visible ? "always" : "never"}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.7} />
        <pointLight position={[5, 4, 5]} intensity={10} color="#FF9A4D" />
        <GlobeParticles activeCode={activeMarket.code} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          rotateSpeed={0.55}
          minPolarAngle={Math.PI * 0.25}
          maxPolarAngle={Math.PI * 0.78}
        />
      </Canvas>
    </div>
  );
}

