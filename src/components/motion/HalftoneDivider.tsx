import { cn } from "@/lib/utils";

/**
 * Unified dark-theme architectural divider with subtle Vortex Orange pulse node.
 * Keeps the entire site on one cohesive Obsidian (#09090B) primary background.
 */
export function HalftoneDivider({
  className,
}: {
  direction?: "dark-to-light" | "light-to-dark";
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative flex h-12 w-full items-center justify-center bg-obsidian",
        className
      )}
    >
      <div className="h-px w-full max-w-[1280px] bg-gradient-to-r from-transparent via-white/12 to-transparent" />
      <span className="absolute h-1.5 w-1.5 rounded-full bg-vortex shadow-[0_0_16px_rgba(255,116,31,0.9)]" />
    </div>
  );
}
