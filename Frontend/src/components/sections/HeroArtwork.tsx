"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import {
  SiReact,
  SiNodedotjs,
  SiPython,
  SiDocker,
  SiFigma,
  SiPostgresql,
  SiNextdotjs,
} from "react-icons/si";
import { drawScene, type Scene } from "./heroScenes";
import styles from "./HeroArtwork.module.css";
export type { Scene };

const logos = [
  SiReact,
  SiNodedotjs,
  SiPython,
  SiDocker,
  SiFigma,
  SiPostgresql,
  SiNextdotjs,
];
const previews = ["cloudpages-main", "levy-main", "summoner-main"];

export function HeroArtwork({ scene }: { scene: Scene }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = matchMedia("(max-width: 767px)");
    let frame = 0,
      time = 0,
      last = 0,
      visible = false;
    let x = 0,
      y = 0,
      targetX = 0,
      targetY = 0;
    function paint() {
      if (!ctx || !canvas) return;
      const size = canvas.width;
      ctx.setTransform(size / 540, 0, 0, size / 540, size / 2, size / 2);
      ctx.clearRect(-270, -270, 540, 540);
      drawScene(ctx, scene, time, x, y, mobile.matches);
    }
    function animate(now: number) {
      if (now - last >= 1000 / (mobile.matches ? 20 : 30) - 1) {
        time += Math.min(65, now - last) / 1000;
        last = now;
        x += (targetX - x) * 0.065;
        y += (targetY - y) * 0.065;
        paint();
      }
      frame = requestAnimationFrame(animate);
    }
    function sync() {
      cancelAnimationFrame(frame);
      const active = visible && !document.hidden && !reduced.matches;
      if (canvas?.parentElement)
        canvas.parentElement.dataset.playing = String(active);
      if (!active) {
        x = y = 0;
        paint();
        return;
      }
      last = performance.now();
      frame = requestAnimationFrame(animate);
    }
    const resize = new ResizeObserver(() => {
      const size = Math.max(
        1,
        Math.round(
          canvas.clientWidth *
            Math.min(devicePixelRatio, mobile.matches ? 1.5 : 2),
        ),
      );
      canvas.width = canvas.height = size;
      paint();
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    function move(e: PointerEvent) {
      if (!visible || mobile.matches || reduced.matches) return;
      targetX = (2 * e.clientX) / innerWidth - 1;
      targetY = (2 * e.clientY) / innerHeight - 1;
    }
    resize.observe(canvas);
    observer.observe(canvas);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      resize.disconnect();
      observer.disconnect();
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
      window.removeEventListener("pointermove", move);
    };
  }, [scene]);
  return (
    <div aria-hidden="true" className={styles.art} data-scene={scene}>
      <canvas ref={ref} />
      {scene === "tech" &&
        logos.map((Icon, i) => {
          const angle = ((i - 1) * Math.PI) / 3;
          return (
            <span
              className={styles.node}
              key={i}
              style={{
                left: Number((50 + (i ? 32 * Math.cos(angle) : 0)).toFixed(2)) + "%",
                top: Number((50 + (i ? 32 * Math.sin(angle) : 0)).toFixed(2)) + "%",
              }}
            >
              <Icon />
            </span>
          );
        })}
      {scene === "work" &&
        previews.map((name) => (
          <div key={name} className={styles.preview}>
            <Image
              src={"/projects/" + name + ".webp"}
              alt=""
              fill
              unoptimized
              loading="eager"
            />
          </div>
        ))}
    </div>
  );
}
