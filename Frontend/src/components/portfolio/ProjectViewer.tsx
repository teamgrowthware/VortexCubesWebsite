"use client";

import Image from "next/image";
import { useState, useRef } from "react";
import {
  ArrowUpRight,
  Laptop,
  Smartphone,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  ChevronsLeftRight,
  RotateCcw,
} from "lucide-react";
import type { ProjectItem } from "@/content/projects";
import styles from "./Viewer.module.css";

export function ProjectViewer({ project }: { project: ProjectItem }) {
  const [phone, setPhone] = useState(
    project.device === "phone" ||
      project.slug === "landscaping-floral-botanical",
  );
  const [current, setCurrent] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const images = [
    project.image,
    project.secondaryImage,
    ...(project.gallery ?? []),
  ].filter((url): url is string => !!url);
  const src = images[current];
  const showStory =
    phone &&
    project.device !== "phone" &&
    project.slug !== "landscaping-floral-botanical";
  function move(step: number) {
    setCurrent((i) => (i + step + images.length) % images.length);
  }
  const controls = images.length > 1 && (
    <div className={styles.controls}>
      <button aria-label="Previous screenshot" onClick={() => move(-1)}>
        <ChevronLeft />
      </button>
      <span aria-live="polite">
        {current + 1} / {images.length}
      </span>
      <button aria-label="Next screenshot" onClick={() => move(1)}>
        <ChevronRight />
      </button>
    </div>
  );
  return (
    <section
      className={styles.viewer}
      aria-label={project.title + " project gallery"}
      style={{
        background:
          "radial-gradient(ellipse at center," +
          project.accentHex +
          "32,transparent 76%),#111114",
      }}
    >
      <div className={styles.bar}>
        <div
          className={styles.controls}
          role="group"
          aria-label="Device preview"
        >
          <button aria-pressed={!phone} onClick={() => setPhone(false)}>
            <Laptop />
            Laptop
          </button>
          <button aria-pressed={phone} onClick={() => setPhone(true)}>
            <Smartphone />
            Mobile
          </button>
        </div>
        <button
          className={styles.action}
          onClick={() => dialog.current?.showModal()}
        >
          <Maximize2 />
          Enlarge
        </button>
      </div>
      <div className={styles.stage}>
        <div className={phone ? styles.phone : styles.laptop}>
          <div
            key={src + phone}
            className={styles.screen}
            tabIndex={0}
            data-lenis-prevent
            aria-label="Scroll project capture"
            role="region"
          >
            {showStory && (
              <div className={styles.story}>
                <span>{project.category}</span>
                <strong>{project.title}</strong>
              </div>
            )}
            <Image
              alt={project.title + " screen " + (current + 1)}
              src={src}
              unoptimized
              loading="eager"
              width={700}
              height={530}
              style={{ width: "100%", height: "auto" }}
            />
            {showStory && (
              <div className={styles.story}>
                <p>{current === 0 ? project.summary : project.outcome}</p>
                {images.length > 1 && (
                  <button onClick={() => move(1)}>
                    {current === 0 ? "See next screen" : "Back to overview"}{" "}
                    <ChevronRight size={14} />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      <div className={styles.bar}>
        {controls}
        <span className="text-xs text-zinc-400">
          Archived screenshots · Scroll inside the frame
        </span>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            className={styles.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit live site <ArrowUpRight />
          </a>
        )}
      </div>
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-label={project.title + " full-size screenshots"}
        data-lenis-prevent
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
      >
        <div className={styles.bar}>
          {controls}
          <button
            className={styles.action}
            onClick={() => dialog.current?.close()}
          >
            <X />
            Close
          </button>
        </div>
        <Image
          alt={project.title + " screen " + (current + 1)}
          src={src}
          width={1000}
          height={740}
          unoptimized
          style={{ width: "100%", height: "auto" }}
        />
      </dialog>
    </section>
  );
}

export function RedesignComparison() {
  const [mode, setMode] = useState<"compare" | "laptop" | "mobile">("compare");
  const [split, setSplit] = useState(50);
  return (
    <section
      id="redesign"
      className="scroll-mt-28 mx-auto max-w-[1280px] px-6 pb-16 sm:px-10 sm:pb-24"
    >
      <div className="mb-7 flex flex-wrap justify-between items-end gap-4">
        <div>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight">
            Vortexcubes, before and after
          </h2>
          <p className="mt-3 text-zinc-400">
            {mode === "compare"
              ? "Drag the divider to compare our original homepage with the redesign."
              : "Scroll and explore the current homepage inside the preview."}
          </p>
        </div>
        <div
          className={styles.controls}
          role="group"
          aria-label="Homepage preview"
        >
          <button
            aria-pressed={mode === "compare"}
            onClick={() => setMode("compare")}
          >
            Compare
          </button>
          <button
            aria-pressed={mode === "laptop"}
            onClick={() => setMode("laptop")}
          >
            <Laptop />
            Live
          </button>
          <button
            aria-pressed={mode === "mobile"}
            onClick={() => setMode("mobile")}
          >
            <Smartphone />
            Mobile
          </button>
        </div>
      </div>
      {mode === "compare" ? (
        <>
          <div className={styles.compare}>
            <Image
              src="/projects/vortexcubes-after.webp"
              alt="Redesigned Vortexcubes homepage with a 3D cube"
              fill
              sizes="(max-width:1280px) 100vw, 1200px"
              unoptimized
            />
            <Image
              src="/projects/vortexcubes-before.webp"
              alt="Original Vortexcubes homepage with a centered headline"
              fill
              sizes="(max-width:1280px) 100vw, 1200px"
              unoptimized
              style={{ clipPath: "inset(0 " + (100 - split) + "% 0 0)" }}
            />
            <span style={{ left: split + "%" }}>
              <ChevronsLeftRight size={22} />
            </span>
            <input
              aria-label="Before and after comparison"
              aria-valuetext={split + " percent original homepage"}
              type="range"
              value={split}
              onChange={(e) => setSplit(Number(e.target.value))}
              min={0}
              max={100}
            />
          </div>
          <div className={styles.bar}>
            <button className={styles.action} onClick={() => setSplit(100)}>
              Before
            </button>
            <button className={styles.action} onClick={() => setSplit(50)}>
              <RotateCcw />
              Reset
            </button>
            <button className={styles.action} onClick={() => setSplit(0)}>
              After
            </button>
          </div>
        </>
      ) : (
        <div className={styles.live}>
          <iframe
            key={mode}
            title="Explore the Vortexcubes homepage"
            data-lenis-prevent
            className={mode === "mobile" ? styles.narrow : styles.wide}
            src="/"
          />
          <a className={styles.link} href="/" target="_blank" rel="noopener">
            Open homepage <ArrowUpRight />
          </a>
        </div>
      )}
    </section>
  );
}
