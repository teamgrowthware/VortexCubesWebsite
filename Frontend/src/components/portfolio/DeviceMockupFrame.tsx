"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import type { ProjectItem } from "@/content/projects";

export function DeviceMockupFrame({
  project,
  className,
  priority = false,
}: {
  project: ProjectItem;
  className?: string;
  priority?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 5, ry: x * 6 });
  };

  const reset = () => setTilt({ rx: 0, ry: 0 });

  const isTallPhone = project.device === "phone";

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      className={cn(
        "perspective-stage relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-2xl border border-white/8 p-4 sm:p-5",
        className
      )}
      style={{
        background: `radial-gradient(circle at 50% 0%, ${project.accentHex}2e, #0c0c10 74%)`,
      }}
    >
      <div
        className="preserve-3d relative w-full transition-transform duration-300 ease-out"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(0)`,
        }}
      >
        {isTallPhone ? (
          <div className="mx-auto w-[46%] max-w-[148px] overflow-hidden rounded-[20px] border-[3px] border-zinc-800 bg-zinc-950 shadow-[0_20px_48px_rgba(0,0,0,0.65)]">
            <div className="mx-auto my-1 h-1 w-8 rounded-full bg-zinc-700" />
            <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[15px] bg-white">
              <Image
                src={project.image}
                alt={`${project.title} mobile preview`}
                fill
                priority={priority}
                sizes="160px"
                className="object-cover object-top"
              />
            </div>
          </div>
        ) : (
          <div className="mx-auto w-full overflow-hidden rounded-xl border border-white/14 bg-zinc-950 shadow-[0_20px_48px_rgba(0,0,0,0.6)]">
            {/* Uniform minimal browser chrome */}
            <div className="flex items-center justify-between border-b border-white/8 bg-[#141418] px-3 py-1.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-zinc-700" />
                <span className="h-2 w-2 rounded-full bg-zinc-700" />
                <span className="h-2 w-2 rounded-full bg-zinc-700" />
              </div>
              <span className="truncate font-mono text-[9px] text-zinc-500">
                {project.slug}
              </span>
              <span className="w-6" />
            </div>
            {/* Exact 4:3 image viewport matching our native 1.30-1.35 landscape crops */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-obsidian">
              <Image
                src={project.image}
                alt={`${project.title} interface mockup`}
                fill
                priority={priority}
                sizes="(max-width: 768px) 90vw, (max-width: 1200px) 45vw, 380px"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
