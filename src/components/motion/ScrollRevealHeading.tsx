"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealHeadingProps {
  text: string;
  theme?: "light" | "dark";
  className?: string;
  as?: "h2" | "p";
}

/**
 * United Carriers-inspired progressive word-by-word contrast reveal tied to scroll position.
 */
export function ScrollRevealHeading({
  text,
  theme = "light",
  className,
  as = "h2",
}: ScrollRevealHeadingProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const spans = el.querySelectorAll("[data-word]");
    if (prefersReduced) {
      spans.forEach((s) => ((s as HTMLElement).style.opacity = "1"));
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        spans,
        { opacity: theme === "light" ? 0.25 : 0.42 },
        {
          opacity: 1,
          stagger: 0.04,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 96%",
            end: "top 68%",
            scrub: 0.4,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [theme]);

  const Tag = as;

  return (
    <div ref={containerRef}>
      <Tag className={cn("font-display font-semibold tracking-[-0.035em]", className)}>
        {words.map((word, idx) => (
          <span key={`${word}-${idx}`} data-word className="inline-block mr-[0.26em]">
            {word}
          </span>
        ))}
      </Tag>
    </div>
  );
}

